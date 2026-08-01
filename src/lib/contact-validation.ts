const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export const CONTACT_FIELD_LIMITS = {
  name: { min: 2, max: 100 },
  email: { max: 254 },
  organisation: { max: 150 },
  message: { min: 10, max: 5000 },
} as const;

export type ContactFieldErrors = Partial<
  Record<"name" | "email" | "organisation" | "message", string>
>;

export type ContactPayload = {
  name: string;
  email: string;
  organisation: string | null;
  message: string;
};

export type ContactValidationResult =
  | { ok: true; data: ContactPayload }
  | { ok: false; fieldErrors: ContactFieldErrors };

function asTrimmedString(value: unknown): string {
  return typeof value === "string" ? value.trim() : "";
}

/**
 * Pure validation for the contact form payload. Kept dependency-free (no
 * schema library) since the rule set is small and stable; a library would
 * add weight without adding safety here.
 */
export function validateContactPayload(
  input: unknown,
): ContactValidationResult {
  const body = input && typeof input === "object" ? (input as Record<string, unknown>) : {};

  const name = asTrimmedString(body.name);
  const email = asTrimmedString(body.email);
  const organisationRaw = asTrimmedString(body.organisation);
  const organisation = organisationRaw.length > 0 ? organisationRaw : null;
  const message = asTrimmedString(body.message);

  const fieldErrors: ContactFieldErrors = {};

  if (name.length < CONTACT_FIELD_LIMITS.name.min || name.length > CONTACT_FIELD_LIMITS.name.max) {
    fieldErrors.name = `Name must be between ${CONTACT_FIELD_LIMITS.name.min} and ${CONTACT_FIELD_LIMITS.name.max} characters.`;
  }

  if (email.length === 0) {
    fieldErrors.email = "Email is required.";
  } else if (email.length > CONTACT_FIELD_LIMITS.email.max) {
    fieldErrors.email = "Email is too long.";
  } else if (!EMAIL_PATTERN.test(email)) {
    fieldErrors.email = "Enter a valid email address.";
  }

  if (organisation && organisation.length > CONTACT_FIELD_LIMITS.organisation.max) {
    fieldErrors.organisation = `Organisation must be ${CONTACT_FIELD_LIMITS.organisation.max} characters or fewer.`;
  }

  if (message.length < CONTACT_FIELD_LIMITS.message.min || message.length > CONTACT_FIELD_LIMITS.message.max) {
    fieldErrors.message = `Message must be between ${CONTACT_FIELD_LIMITS.message.min} and ${CONTACT_FIELD_LIMITS.message.max} characters.`;
  }

  if (Object.keys(fieldErrors).length > 0) {
    return { ok: false, fieldErrors };
  }

  return { ok: true, data: { name, email, organisation, message } };
}

/** True when the hidden honeypot field was filled in — a real visitor never sees or fills it. */
export function isHoneypotTriggered(input: unknown): boolean {
  const body = input && typeof input === "object" ? (input as Record<string, unknown>) : {};
  return asTrimmedString(body.website).length > 0;
}

export function buildContactEmailBody(
  payload: ContactPayload,
  meta: { submittedAt: string; site: string },
): string {
  const lines = [
    `Name: ${payload.name}`,
    `Email: ${payload.email}`,
  ];

  if (payload.organisation) {
    lines.push(`Organisation: ${payload.organisation}`);
  }

  lines.push("", "Message:", payload.message, "", `Submitted: ${meta.submittedAt}`, `Site: ${meta.site}`);

  return lines.join("\n");
}
