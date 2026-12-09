import { NextRequest, NextResponse } from 'next/server';
import { validateContact } from '@/lib/contact';
import { supabaseAdmin } from '@/lib/supabase';

export const dynamic = 'force-dynamic';

const PER_EMAIL_PER_HOUR = 3;
const GLOBAL_PER_HOUR = 40;

export async function POST(req: NextRequest) {
  let body: unknown;
  try { body = await req.json(); } catch { return NextResponse.json({ error: 'Invalid request.' }, { status: 400 }); }

  // Honeypot: real visitors never fill this hidden field. Pretend success so bots move on.
  if (body && typeof body === 'object' && String((body as Record<string, unknown>).website || '').trim()) {
    return NextResponse.json({ ok: true });
  }

  const parsed = validateContact(body);
  if (!parsed.ok) return NextResponse.json({ error: parsed.error }, { status: 400 });
  const v = parsed.value;

  try {
    const since = new Date(Date.now() - 3600_000).toISOString();
    const [perEmail, global] = await Promise.all([
      supabaseAdmin.from('contact_messages').select('id', { count: 'exact', head: true }).eq('email', v.email).gte('created_at', since),
      supabaseAdmin.from('contact_messages').select('id', { count: 'exact', head: true }).gte('created_at', since),
    ]);
    if ((perEmail.count ?? 0) >= PER_EMAIL_PER_HOUR || (global.count ?? 0) >= GLOBAL_PER_HOUR) {
      return NextResponse.json({ error: 'Too many messages just now. Please try again later or email us.' }, { status: 429 });
    }

    const { data, error } = await supabaseAdmin
      .from('contact_messages')
      .insert({ name: v.name, email: v.email, topic: v.topic, page_url: v.pageUrl, message: v.message })
      .select('id')
      .single();
    if (error || !data) throw error || new Error('insert failed');

    // Ask the edge function to message the owner on Telegram. The message is already
    // saved, so a failure here never fails the form.
    try {
      const base = process.env.NEXT_PUBLIC_SUPABASE_URL;
      const key = process.env.SUPABASE_SERVICE_ROLE_KEY;
      await fetch(`${base}/functions/v1/notify-contact`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${key}` },
        body: JSON.stringify({ id: data.id }),
        signal: AbortSignal.timeout(8000),
      });
    } catch (err) {
      console.error('contact notify failed:', err instanceof Error ? err.message : err);
    }
    return NextResponse.json({ ok: true });
  } catch (err) {
    console.error('contact save failed:', err instanceof Error ? err.message : err);
    return NextResponse.json({ error: 'Could not send your message. Please email us instead.' }, { status: 500 });
  }
}
