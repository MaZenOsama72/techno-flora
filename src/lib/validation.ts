export interface ContactFormData {
  fullName: string;
  phone: string;
  email: string;
  message: string;
  honeypot: string;
}

export type ContactFormErrors = Partial<Record<'fullName' | 'phone' | 'email' | 'message', string>>;

const EGYPT_LOCAL_MOBILE = /^01[0125]\d{8}$/;
const EGYPT_INTL_MOBILE = /^(?:\+20|0020)1[0125]\d{8}$/;
const EGYPT_LANDLINE = /^(?:0[2-9]\d{7,8}|(?:\+20|0020)[2-9]\d{7,8})$/;
const INTERNATIONAL_E164 = /^(?:\+|00)[1-9]\d{7,14}$/;
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

/**
 * Strips spaces, dashes, dots, and parentheses for consistent phone validation.
 */
export function normalizePhone(raw: string): string {
  return raw.replace(/[\s\-().]/g, '');
}

/**
 * Validates Egyptian mobile/landline numbers and standard international phone numbers.
 */
export function isValidPhoneNumber(raw: string): boolean {
  const cleaned = normalizePhone(raw.trim());
  if (!cleaned) return false;
  return (
    EGYPT_LOCAL_MOBILE.test(cleaned) ||
    EGYPT_INTL_MOBILE.test(cleaned) ||
    EGYPT_LANDLINE.test(cleaned) ||
    INTERNATIONAL_E164.test(cleaned)
  );
}

/**
 * Validates contact form fields and returns translation error keys.
 */
export function validateContactForm(data: ContactFormData): ContactFormErrors {
  const errors: ContactFormErrors = {};

  const trimmedName = data.fullName.trim();
  if (!trimmedName) {
    errors.fullName = 'contact.form.errors.nameRequired';
  } else if (trimmedName.length < 2) {
    errors.fullName = 'contact.form.errors.nameMin';
  }

  const trimmedPhone = data.phone.trim();
  if (!trimmedPhone) {
    errors.phone = 'contact.form.errors.phoneRequired';
  } else if (!isValidPhoneNumber(trimmedPhone)) {
    errors.phone = 'contact.form.errors.phoneInvalid';
  }

  const trimmedEmail = data.email.trim();
  if (trimmedEmail && !EMAIL_PATTERN.test(trimmedEmail)) {
    errors.email = 'contact.form.errors.emailInvalid';
  }

  const trimmedMessage = data.message.trim();
  if (!trimmedMessage) {
    errors.message = 'contact.form.errors.messageRequired';
  } else if (trimmedMessage.length < 10) {
    errors.message = 'contact.form.errors.messageMin';
  }

  return errors;
}
