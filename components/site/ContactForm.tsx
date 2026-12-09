'use client';

import { useState } from 'react';
import { CONTACT_LIMITS } from '@/lib/contact';

const TOPICS: { value: string; label: string }[] = [
  { value: 'correction', label: 'A correction to a page' },
  { value: 'privacy', label: 'A privacy request' },
  { value: 'account', label: 'Account or Premium help' },
  { value: 'clinician', label: 'I am a clinician and can help review' },
  { value: 'partnership', label: 'Advertising or partnership' },
  { value: 'other', label: 'Something else' },
];

const field = 'mt-1 w-full rounded-xl border border-line bg-white px-3 py-2.5 text-base text-ink focus:border-primary focus:outline-none';

export function ContactForm() {
  const [state, setState] = useState<'idle' | 'sending' | 'sent'>('idle');
  const [error, setError] = useState('');

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (state === 'sending') return;
    const f = new FormData(e.currentTarget);
    setState('sending');
    setError('');
    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: f.get('name'), email: f.get('email'), topic: f.get('topic'),
          pageUrl: f.get('pageUrl'), message: f.get('message'), website: f.get('website'),
        }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) { setError(data.error || 'Something went wrong. Please try again.'); setState('idle'); return; }
      setState('sent');
    } catch {
      setError('Could not reach the server. Please check your connection and try again.');
      setState('idle');
    }
  }

  if (state === 'sent') {
    return (
      <div role="status" className="not-prose rounded-2xl border border-line bg-wash p-5">
        <p className="font-semibold">Thank you. Your message has been sent.</p>
        <p className="mt-1 text-sm">We read every message and reply to the email you gave us when a reply is needed.</p>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} className="not-prose space-y-4" noValidate>
      <div>
        <label htmlFor="cf-name" className="text-sm font-medium">Name <span className="text-muted-ink">(optional)</span></label>
        <input id="cf-name" name="name" type="text" autoComplete="name" maxLength={CONTACT_LIMITS.name} className={field} />
      </div>
      <div>
        <label htmlFor="cf-email" className="text-sm font-medium">Email</label>
        <input id="cf-email" name="email" type="email" required autoComplete="email" maxLength={CONTACT_LIMITS.email} className={field} />
      </div>
      <div>
        <label htmlFor="cf-topic" className="text-sm font-medium">What is this about?</label>
        <select id="cf-topic" name="topic" required defaultValue="" className={field}>
          <option value="" disabled>Choose a topic</option>
          {TOPICS.map(t => <option key={t.value} value={t.value}>{t.label}</option>)}
        </select>
      </div>
      <div>
        <label htmlFor="cf-page" className="text-sm font-medium">Page address <span className="text-muted-ink">(optional, for corrections)</span></label>
        <input id="cf-page" name="pageUrl" type="text" maxLength={CONTACT_LIMITS.pageUrl} className={field} />
      </div>
      <div>
        <label htmlFor="cf-message" className="text-sm font-medium">Message</label>
        <textarea id="cf-message" name="message" required rows={6} maxLength={CONTACT_LIMITS.message} className={field} />
      </div>
      {/* Honeypot: hidden from people, tempting to bots */}
      <div aria-hidden="true" className="absolute left-[-9999px] h-0 w-0 overflow-hidden">
        <label>Website<input name="website" type="text" tabIndex={-1} autoComplete="off" /></label>
      </div>
      <p className="text-sm text-muted-ink">Please do not include health records or test results. We cannot give personal medical advice. We use your email only to reply.</p>
      {error && <p role="alert" className="text-sm font-medium text-red-700">{error}</p>}
      <button type="submit" disabled={state === 'sending'} className="h-12 rounded-full bg-primary px-6 font-semibold text-white disabled:opacity-60">
        {state === 'sending' ? 'Sending…' : 'Send message'}
      </button>
    </form>
  );
}
