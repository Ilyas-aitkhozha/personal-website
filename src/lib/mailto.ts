export const CONTACT_EMAIL = 'tsuk111akari@gmail.com';
export const MIN_MESSAGE_LENGTH = 10;

export type FormErrors = { name: boolean; message: boolean };

export function validateContact(name: string, message: string): FormErrors {
  return { name: !name.trim(), message: message.trim().length < MIN_MESSAGE_LENGTH };
}

/** Builds the mailto: URL; user input is only URL-encoded, never inserted as HTML. */
export function buildMailto(subject: string, name: string, message: string): string {
  const body = `${name.trim()}\n\n${message.trim()}`;
  return `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}
