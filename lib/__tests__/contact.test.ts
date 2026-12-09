import { describe, it, expect } from 'vitest';
import { validateContact } from '../contact';

const ok = { name: ' Ada ', email: 'Ada@Example.com', topic: 'correction', pageUrl: '', message: 'The page says the wrong thing.' };

describe('validateContact', () => {
  it('normalises a valid message', () => {
    const r = validateContact(ok);
    expect(r.ok).toBe(true);
    if (r.ok) expect(r.value).toMatchObject({ name: 'Ada', email: 'ada@example.com', pageUrl: null });
  });
  it('rejects bad email, topic, short and long messages', () => {
    expect(validateContact({ ...ok, email: 'nope' }).ok).toBe(false);
    expect(validateContact({ ...ok, topic: 'spam' }).ok).toBe(false);
    expect(validateContact({ ...ok, message: 'hi' }).ok).toBe(false);
    expect(validateContact({ ...ok, message: 'x'.repeat(3001) }).ok).toBe(false);
    expect(validateContact(null).ok).toBe(false);
  });
});
