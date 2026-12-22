export const CONTACT_MESSAGE_MIN = 20;
export const CONTACT_MESSAGE_MAX = 2000;

export interface ContactFormValues {
  readonly fullName: string;
  readonly email: string;
  readonly subject: string;
  readonly message: string;
  readonly honeypot: string;
}

export type ContactFieldErrorCode =
  'required' | 'invalid_email' | 'message_too_short' | 'message_too_long';

export interface ContactValidationErrors {
  fullName?: ContactFieldErrorCode;
  email?: ContactFieldErrorCode;
  subject?: ContactFieldErrorCode;
  message?: ContactFieldErrorCode;
}

/**
 * Syntax-only email format check. Does not claim to verify mailbox existence.
 */
const EMAIL_SYNTAX_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export function isHoneypotTriggered(honeypotValue: string): boolean {
  return honeypotValue.trim().length > 0;
}

/**
 * Validates all 4 required contact fields.
 * - Full Name: accepts international Unicode (including Tamil); rejects empty/whitespace-only.
 * - Email: trimmed syntax validation.
 * - Subject: rejects empty/whitespace-only.
 * - Message: trimmed length strictly between 20 and 2,000 characters; never silently truncates.
 */
export function validateContactForm(values: ContactFormValues): ContactValidationErrors {
  const errors: ContactValidationErrors = {};

  const trimmedName = values.fullName.trim();
  if (trimmedName.length === 0) {
    errors.fullName = 'required';
  }

  const trimmedEmail = values.email.trim();
  if (trimmedEmail.length === 0) {
    errors.email = 'required';
  } else if (!EMAIL_SYNTAX_REGEX.test(trimmedEmail)) {
    errors.email = 'invalid_email';
  }

  const trimmedSubject = values.subject.trim();
  if (trimmedSubject.length === 0) {
    errors.subject = 'required';
  }

  const trimmedMessage = values.message.trim();
  if (trimmedMessage.length === 0) {
    errors.message = 'required';
  } else if (trimmedMessage.length < CONTACT_MESSAGE_MIN) {
    errors.message = 'message_too_short';
  } else if (trimmedMessage.length > CONTACT_MESSAGE_MAX) {
    errors.message = 'message_too_long';
  }

  return errors;
}

export function hasValidationErrors(errors: ContactValidationErrors): boolean {
  return Object.keys(errors).length > 0;
}
