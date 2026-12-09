// Validation for the contact form. Pure, so it is easy to test.
export const CONTACT_TOPICS = ['correction', 'privacy', 'account', 'clinician', 'partnership', 'other'] as const;
export type ContactTopic = (typeof CONTACT_TOPICS)[number];

export const CONTACT_LIMITS = { name: 80, email: 254, message: 3000, minMessage: 10, pageUrl: 300 } as const;

export interface ContactInput {
  name: string | null;
  email: string;
  topic: ContactTopic;
  pageUrl: string | null;
  message: string;
}

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

function str(v: unknown): string {
  return typeof v === 'string' ? v.replace(/\u0000/g, '').trim() : '';
}

export function validateContact(raw: unknown): { ok: true; value: ContactInput } | { ok: false; error: string } {
  const b = (raw && typeof raw === 'object' ? raw : {}) as Record<string, unknown>;
  const name = str(b.name).slice(0, CONTACT_LIMITS.name);
  const email = str(b.email).toLowerCase();
  const message = str(b.message);
  const topic = str(b.topic) as ContactTopic;
  const pageUrl = str(b.pageUrl).slice(0, CONTACT_LIMITS.pageUrl);

  if (!email || email.length > CONTACT_LIMITS.email || !EMAIL_RE.test(email)) return { ok: false, error: 'Please enter a valid email address.' };
  if (!CONTACT_TOPICS.includes(topic)) return { ok: false, error: 'Please choose a topic.' };
  if (message.length < CONTACT_LIMITS.minMessage) return { ok: false, error: 'Please write a little more so we can help.' };
  if (message.length > CONTACT_LIMITS.message) return { ok: false, error: 'Your message is too long. Please keep it under 3,000 characters.' };
  return { ok: true, value: { name: name || null, email, topic, pageUrl: pageUrl || null, message } };
}
