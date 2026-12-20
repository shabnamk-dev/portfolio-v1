"use client";

import { useEffect, useRef, useState } from "react";
import {
  CONTACT_EMAIL,
  type ContactFieldErrors,
  INQUIRY_TYPES,
  type InquiryType,
  validateContactInput,
} from "@/lib/contact";

interface FormState {
  name: string;
  email: string;
  subject: string;
  inquiryType: InquiryType;
  message: string;
  website: string;
}

const INITIAL_FORM: FormState = {
  name: "",
  email: "",
  subject: "",
  inquiryType: INQUIRY_TYPES[0],
  message: "",
  website: "",
};

export default function InquiryForm() {
  const [form, setForm] = useState<FormState>(INITIAL_FORM);
  const [fieldErrors, setFieldErrors] = useState<ContactFieldErrors>({});
  const [submitting, setSubmitting] = useState(false);
  const [status, setStatus] = useState<{
    type: "success" | "error";
    message: string;
  } | null>(null);

  const startedAtRef = useRef<number | null>(null);

  useEffect(() => {
    startedAtRef.current = Date.now();
  }, []);

  function updateField<K extends keyof FormState>(key: K, value: FormState[K]) {
    setForm((prev) => ({ ...prev, [key]: value }));
    if (key in fieldErrors) {
      setFieldErrors((prev) => {
        const next = { ...prev };
        delete next[key as keyof ContactFieldErrors];
        return next;
      });
    }
    if (status) {
      setStatus(null);
    }
  }

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (submitting) return;

    const { errors, data } = validateContactInput(form);
    if (!data) {
      setFieldErrors(errors);
      setStatus({
        type: "error",
        message: "Please check the highlighted fields and try again.",
      });
      return;
    }

    setFieldErrors({});
    setStatus(null);
    setSubmitting(true);

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          ...data,
          website: form.website,
          startedAt: startedAtRef.current,
        }),
      });

      const payload = (await response.json().catch(() => null)) as {
        ok?: boolean;
        message?: string;
        error?: string;
        fieldErrors?: ContactFieldErrors;
      } | null;

      if (!response.ok || !payload?.ok) {
        if (payload?.fieldErrors) {
          setFieldErrors(payload.fieldErrors);
        }
        setStatus({
          type: "error",
          message:
            payload?.error ||
            `Could not send your message right now. Please email ${CONTACT_EMAIL} directly.`,
        });
        return;
      }

      setForm(INITIAL_FORM);
      startedAtRef.current = Date.now();
      setStatus({
        type: "success",
        message:
          payload.message || "Thanks for reaching out! Your message has been sent.",
      });
    } catch {
      setStatus({
        type: "error",
        message: `Network error while sending your message. Please email ${CONTACT_EMAIL} directly.`,
      });
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <div className="inquiry">
      <div className="inquiry-head">
        <h3>Send a note</h3>
        <p className="inquiry-sub">
          Prefer a quick form? Drop the details here and I&apos;ll get back to
          you.
        </p>
      </div>

      <form onSubmit={handleSubmit} noValidate aria-busy={submitting}>
        <div className="hp-field" aria-hidden="true">
          <label htmlFor="contact-website">Website</label>
          <input
            id="contact-website"
            name="website"
            type="text"
            tabIndex={-1}
            autoComplete="off"
            value={form.website}
            onChange={(e) => updateField("website", e.target.value)}
          />
        </div>

        <div className="field-row">
          <div className="field">
            <label htmlFor="contact-name">
              Name <span className="req" aria-hidden="true">*</span>
            </label>
            <input
              id="contact-name"
              name="name"
              type="text"
              autoComplete="name"
              required
              aria-invalid={Boolean(fieldErrors.name)}
              aria-describedby={fieldErrors.name ? "contact-name-err" : undefined}
              value={form.name}
              onChange={(e) => updateField("name", e.target.value)}
              disabled={submitting}
              placeholder="Your name"
            />
            {fieldErrors.name && (
              <p className="field-error" id="contact-name-err" role="alert">
                {fieldErrors.name}
              </p>
            )}
          </div>

          <div className="field">
            <label htmlFor="contact-email">
              Email address <span className="req" aria-hidden="true">*</span>
            </label>
            <input
              id="contact-email"
              name="email"
              type="email"
              autoComplete="email"
              required
              aria-invalid={Boolean(fieldErrors.email)}
              aria-describedby={
                fieldErrors.email ? "contact-email-err" : undefined
              }
              value={form.email}
              onChange={(e) => updateField("email", e.target.value)}
              disabled={submitting}
              placeholder="you@example.com"
            />
            {fieldErrors.email && (
              <p className="field-error" id="contact-email-err" role="alert">
                {fieldErrors.email}
              </p>
            )}
          </div>
        </div>

        <div className="field-row">
          <div className="field">
            <label htmlFor="contact-subject">
              Subject <span className="req" aria-hidden="true">*</span>
            </label>
            <input
              id="contact-subject"
              name="subject"
              type="text"
              required
              aria-invalid={Boolean(fieldErrors.subject)}
              aria-describedby={
                fieldErrors.subject ? "contact-subject-err" : undefined
              }
              value={form.subject}
              onChange={(e) => updateField("subject", e.target.value)}
              disabled={submitting}
              placeholder="What is this about?"
            />
            {fieldErrors.subject && (
              <p className="field-error" id="contact-subject-err" role="alert">
                {fieldErrors.subject}
              </p>
            )}
          </div>

          <div className="field">
            <label htmlFor="contact-type">
              Inquiry type <span className="req" aria-hidden="true">*</span>
            </label>
            <select
              id="contact-type"
              name="inquiryType"
              required
              aria-invalid={Boolean(fieldErrors.inquiryType)}
              aria-describedby={
                fieldErrors.inquiryType ? "contact-type-err" : undefined
              }
              value={form.inquiryType}
              onChange={(e) =>
                updateField("inquiryType", e.target.value as InquiryType)
              }
              disabled={submitting}
            >
              {INQUIRY_TYPES.map((type) => (
                <option key={type} value={type}>
                  {type}
                </option>
              ))}
            </select>
            {fieldErrors.inquiryType && (
              <p className="field-error" id="contact-type-err" role="alert">
                {fieldErrors.inquiryType}
              </p>
            )}
          </div>
        </div>

        <div className="field">
          <label htmlFor="contact-message">
            Message <span className="req" aria-hidden="true">*</span>
          </label>
          <textarea
            id="contact-message"
            name="message"
            rows={5}
            required
            aria-invalid={Boolean(fieldErrors.message)}
            aria-describedby={
              fieldErrors.message ? "contact-message-err" : undefined
            }
            value={form.message}
            onChange={(e) => updateField("message", e.target.value)}
            disabled={submitting}
            placeholder="Tell me a bit about your project, idea, or what you'd like to talk about."
          />
          {fieldErrors.message && (
            <p className="field-error" id="contact-message-err" role="alert">
              {fieldErrors.message}
            </p>
          )}
        </div>

        {status && (
          <div
            className={`form-status ${status.type}`}
            role={status.type === "error" ? "alert" : "status"}
            aria-live={status.type === "error" ? "assertive" : "polite"}
          >
            {status.message}
          </div>
        )}

        <div className="inquiry-actions">
          <button
            className="btn red"
            type="submit"
            disabled={submitting}
          >
            {submitting ? "Sending..." : "Send message"}
          </button>
        </div>
      </form>
    </div>
  );
}
