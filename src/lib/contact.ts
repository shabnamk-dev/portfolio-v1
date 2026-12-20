export const CONTACT_EMAIL = "shabnamk1003@gmail.com";

export const INQUIRY_TYPES = [
  "Freelance / project inquiry",
  "Collaboration",
  "General conversation",
  "Something else",
] as const;

export type InquiryType = (typeof INQUIRY_TYPES)[number];

export interface ContactPayload {
  name: string;
  email: string;
  subject: string;
  inquiryType: InquiryType;
  message: string;
}

export type ContactFieldErrors = Partial<
  Record<keyof ContactPayload, string>
>;

export const CONTACT_LIMITS = {
  nameMin: 2,
  nameMax: 100,
  emailMax: 254,
  subjectMin: 2,
  subjectMax: 150,
  messageMin: 10,
  messageMax: 4000,
} as const;

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export function stripHeaderBreaks(value: string): string {
  return value.replace(/[\r\n]+/g, " ").trim();
}

export function isInquiryType(value: string): value is InquiryType {
  return (INQUIRY_TYPES as readonly string[]).includes(value);
}

export function validateContactInput(input: {
  name?: unknown;
  email?: unknown;
  subject?: unknown;
  inquiryType?: unknown;
  message?: unknown;
}): {
  errors: ContactFieldErrors;
  data: ContactPayload | null;
} {
  const rawName = typeof input.name === "string" ? stripHeaderBreaks(input.name) : "";
  const rawEmail = typeof input.email === "string" ? input.email.trim() : "";
  const rawSubject =
    typeof input.subject === "string" ? stripHeaderBreaks(input.subject) : "";
  const rawType =
    typeof input.inquiryType === "string" ? input.inquiryType.trim() : "";
  const rawMessage =
    typeof input.message === "string" ? input.message.trim() : "";

  const errors: ContactFieldErrors = {};

  if (!rawName) {
    errors.name = "Please enter your name.";
  } else if (rawName.length < CONTACT_LIMITS.nameMin) {
    errors.name = `Name should be at least ${CONTACT_LIMITS.nameMin} characters.`;
  } else if (rawName.length > CONTACT_LIMITS.nameMax) {
    errors.name = `Name should be under ${CONTACT_LIMITS.nameMax} characters.`;
  }

  if (!rawEmail) {
    errors.email = "Please enter your email address.";
  } else if (
    rawEmail.length > CONTACT_LIMITS.emailMax ||
    !EMAIL_PATTERN.test(rawEmail)
  ) {
    errors.email = "Please enter a valid email address.";
  }

  if (!rawSubject) {
    errors.subject = "Please add a short subject.";
  } else if (rawSubject.length < CONTACT_LIMITS.subjectMin) {
    errors.subject = `Subject should be at least ${CONTACT_LIMITS.subjectMin} characters.`;
  } else if (rawSubject.length > CONTACT_LIMITS.subjectMax) {
    errors.subject = `Subject should be under ${CONTACT_LIMITS.subjectMax} characters.`;
  }

  if (!rawType || !isInquiryType(rawType)) {
    errors.inquiryType = "Please choose an inquiry type.";
  }

  if (!rawMessage) {
    errors.message = "Please write a brief message.";
  } else if (rawMessage.length < CONTACT_LIMITS.messageMin) {
    errors.message = `Message should be at least ${CONTACT_LIMITS.messageMin} characters.`;
  } else if (rawMessage.length > CONTACT_LIMITS.messageMax) {
    errors.message = `Message should be under ${CONTACT_LIMITS.messageMax} characters.`;
  }

  if (Object.keys(errors).length > 0 || !isInquiryType(rawType)) {
    return { errors, data: null };
  }

  return {
    errors: {},
    data: {
      name: rawName,
      email: rawEmail,
      subject: rawSubject,
      inquiryType: rawType,
      message: rawMessage,
    },
  };
}
