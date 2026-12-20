import { NextResponse } from "next/server";
import { CONTACT_EMAIL, validateContactInput } from "@/lib/contact";

const MAX_BODY_BYTES = 20_000;
const MIN_FILL_TIME_MS = 1_500;
const RATE_LIMIT_WINDOW_MS = 10 * 60 * 1000;
const RATE_LIMIT_MAX_REQUESTS = 5;

const ipSubmissions = new Map<string, number[]>();

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function getClientIp(request: Request): string {
  const forwarded = request.headers.get("x-forwarded-for");
  if (forwarded) {
    return forwarded.split(",")[0].trim();
  }
  return request.headers.get("x-real-ip")?.trim() || "unknown";
}

function isRateLimited(ip: string, now: number): boolean {
  const windowStart = now - RATE_LIMIT_WINDOW_MS;
  const recent = (ipSubmissions.get(ip) ?? []).filter((ts) => ts > windowStart);

  if (recent.length >= RATE_LIMIT_MAX_REQUESTS) {
    ipSubmissions.set(ip, recent);
    return true;
  }

  recent.push(now);
  ipSubmissions.set(ip, recent);

  if (ipSubmissions.size > 500) {
    for (const [key, timestamps] of ipSubmissions) {
      const valid = timestamps.filter((ts) => ts > windowStart);
      if (valid.length === 0) {
        ipSubmissions.delete(key);
      } else {
        ipSubmissions.set(key, valid);
      }
    }
  }

  return false;
}

export async function POST(request: Request) {
  const contentType = request.headers.get("content-type") ?? "";
  if (!contentType.includes("application/json")) {
    return NextResponse.json(
      { ok: false, error: "Expected a JSON request body." },
      { status: 415 }
    );
  }

  let rawBody: string;
  try {
    rawBody = await request.text();
  } catch {
    return NextResponse.json(
      { ok: false, error: "Could not read the request body." },
      { status: 400 }
    );
  }

  if (rawBody.length > MAX_BODY_BYTES) {
    return NextResponse.json(
      { ok: false, error: "Request payload is too large." },
      { status: 413 }
    );
  }

  let parsed: Record<string, unknown>;
  try {
    const json = JSON.parse(rawBody) as unknown;
    if (!json || typeof json !== "object" || Array.isArray(json)) {
      return NextResponse.json(
        { ok: false, error: "Invalid request payload." },
        { status: 400 }
      );
    }
    parsed = json as Record<string, unknown>;
  } catch {
    return NextResponse.json(
      { ok: false, error: "Invalid JSON payload." },
      { status: 400 }
    );
  }

  // Silent honeypot trap for automated bots.
  if (typeof parsed.website === "string" && parsed.website.trim().length > 0) {
    return NextResponse.json({
      ok: true,
      message: "Thanks! Your message has been sent.",
    });
  }

  const now = Date.now();
  if (
    typeof parsed.startedAt === "number" &&
    Number.isFinite(parsed.startedAt) &&
    now - parsed.startedAt < MIN_FILL_TIME_MS
  ) {
    return NextResponse.json(
      {
        ok: false,
        error: "Please take a moment before submitting the form.",
      },
      { status: 429 }
    );
  }

  const { errors, data } = validateContactInput(parsed);
  if (!data) {
    return NextResponse.json(
      {
        ok: false,
        error: "Please check the highlighted fields and try again.",
        fieldErrors: errors,
      },
      { status: 400 }
    );
  }

  const clientIp = getClientIp(request);
  if (isRateLimited(clientIp, now)) {
    return NextResponse.json(
      {
        ok: false,
        error: `Too many messages sent recently. Please wait a bit or email ${CONTACT_EMAIL} directly.`,
      },
      { status: 429 }
    );
  }

  const apiKey = process.env.RESEND_API_KEY?.trim();
  const toEmail = process.env.CONTACT_TO_EMAIL?.trim();
  const fromEmail = process.env.CONTACT_FROM_EMAIL?.trim();

  if (!apiKey || !toEmail || !fromEmail) {
    return NextResponse.json(
      {
        ok: false,
        error: `The inquiry form isn't connected to an email provider yet. Please email ${CONTACT_EMAIL} directly for now.`,
      },
      { status: 503 }
    );
  }

  const emailSubject = `[Portfolio] ${data.inquiryType}: ${data.subject}`;
  const textBody = [
    `Name: ${data.name}`,
    `Email: ${data.email}`,
    `Inquiry type: ${data.inquiryType}`,
    `Subject: ${data.subject}`,
    "",
    data.message,
  ].join("\n");

  const htmlBody = `
    <div style="font-family: system-ui, -apple-system, sans-serif; line-height: 1.6; color: #1a1112;">
      <p><strong>Name:</strong> ${escapeHtml(data.name)}</p>
      <p><strong>Email:</strong> ${escapeHtml(data.email)}</p>
      <p><strong>Inquiry type:</strong> ${escapeHtml(data.inquiryType)}</p>
      <p><strong>Subject:</strong> ${escapeHtml(data.subject)}</p>
      <hr style="border: 0; border-top: 1px dashed #d6c9ca; margin: 16px 0;" />
      <p style="white-space: pre-wrap;">${escapeHtml(data.message)}</p>
    </div>
  `;

  try {
    const response = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from: fromEmail,
        to: [toEmail],
        reply_to: data.email,
        subject: emailSubject,
        text: textBody,
        html: htmlBody,
      }),
    });

    if (!response.ok) {
      return NextResponse.json(
        {
          ok: false,
          error: `Could not send your message right now. Please try again later or email ${CONTACT_EMAIL} directly.`,
        },
        { status: 502 }
      );
    }

    return NextResponse.json({
      ok: true,
      message: "Thanks for reaching out! Your message has been sent.",
    });
  } catch {
    return NextResponse.json(
      {
        ok: false,
        error: `Could not reach the email service right now. Please email ${CONTACT_EMAIL} directly.`,
      },
      { status: 502 }
    );
  }
}
