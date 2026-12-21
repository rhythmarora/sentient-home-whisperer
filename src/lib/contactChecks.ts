/**
 * Contact detail checks shared by every enquiry form (through submitLead).
 * The same rules are repeated in the notify-lead function and in the leads table trigger,
 * so a junk number is refused even when the browser check is bypassed.
 */
export class LeadValidationError extends Error {
  constructor(message: string) {
    super(message);
    this.name = "LeadValidationError";
  }
}

export const PHONE_MESSAGE = "Please enter a valid phone number with at least 10 digits.";
export const EMAIL_MESSAGE = "Please enter a valid email address.";
export const NAME_MESSAGE = "Please enter your name.";

const ASCENDING = "01234567890123456789";
const DESCENDING = "98765432109876543210";

/** Returns the problem with a phone number, or null when it looks like a real one. */
export function phoneProblem(value: string | null | undefined): string | null {
  const phone = (value ?? "").trim();
  if (!phone) return null;
  if (!/^[+\d\s().-]+$/.test(phone)) return PHONE_MESSAGE;
  const digits = phone.replace(/\D/g, "");
  if (digits.length < 10 || digits.length > 15) return PHONE_MESSAGE;
  // Compare the number without a leading 0 or the India country code.
  let national = digits.replace(/^0+/, "");
  if (national.length === 12 && national.startsWith("91")) national = national.slice(2);
  if (new Set(national).size < 3) return PHONE_MESSAGE;
  if (ASCENDING.includes(national) || DESCENDING.includes(national)) return PHONE_MESSAGE;
  return null;
}

export function emailProblem(value: string | null | undefined): string | null {
  const email = (value ?? "").trim();
  if (!email) return null;
  return /^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email) ? null : EMAIL_MESSAGE;
}

export function nameProblem(value: string | null | undefined): string | null {
  const name = (value ?? "").trim();
  if (!name) return null;
  return (name.match(/\p{L}/gu) ?? []).length >= 2 ? null : NAME_MESSAGE;
}

/** First problem with the contact details of an enquiry, or null. */
export function contactProblem(input: { name?: string | null; email?: string | null; phone?: string | null }): string | null {
  return nameProblem(input.name) ?? phoneProblem(input.phone) ?? emailProblem(input.email);
}
