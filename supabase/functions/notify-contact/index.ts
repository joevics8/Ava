// Sends a Telegram message to the site owner when a contact-form message is saved.
// Secrets (Supabase > Edge Functions > Secrets): TELEGRAM_BOT_TOKEN, TELEGRAM_CHAT_ID.
// SUPABASE_URL and SUPABASE_SERVICE_ROLE_KEY are provided automatically.
// Called by the website's /api/contact route with the service-role key (JWT verified).
import { createClient } from 'jsr:@supabase/supabase-js@2';

const esc = (s: string) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

Deno.serve(async (req: Request) => {
  if (req.method !== 'POST') return new Response('Method not allowed', { status: 405 });
  const token = Deno.env.get('TELEGRAM_BOT_TOKEN');
  const chatId = Deno.env.get('TELEGRAM_CHAT_ID');
  if (!token || !chatId) return new Response('Telegram secrets are not set', { status: 500 });

  const { id } = await req.json().catch(() => ({}));
  if (!id || typeof id !== 'string') return new Response('Missing id', { status: 400 });

  const db = createClient(Deno.env.get('SUPABASE_URL')!, Deno.env.get('SUPABASE_SERVICE_ROLE_KEY')!);
  const { data: m, error } = await db.from('contact_messages').select('*').eq('id', id).single();
  if (error || !m) return new Response('Not found', { status: 404 });
  if (m.notified_at) return new Response('Already sent', { status: 200 });

  const text = [
    `<b>New Verm contact message</b>`,
    `<b>Topic:</b> ${esc(m.topic)}`,
    `<b>From:</b> ${esc(m.name || 'No name')} &lt;${esc(m.email)}&gt;`,
    m.page_url ? `<b>Page:</b> ${esc(m.page_url)}` : '',
    '',
    esc(String(m.message).slice(0, 3500)),
  ].filter((l, i) => l !== '' || i > 0).join('\n');

  const res = await fetch(`https://api.telegram.org/bot${token}/sendMessage`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ chat_id: chatId, text, parse_mode: 'HTML', disable_web_page_preview: true }),
  });

  if (!res.ok) {
    const detail = (await res.text()).slice(0, 300);
    await db.from('contact_messages').update({ notify_error: `telegram ${res.status}: ${detail}` }).eq('id', id);
    return new Response('Telegram error', { status: 502 });
  }
  await db.from('contact_messages').update({ notified_at: new Date().toISOString(), notify_error: null }).eq('id', id);
  return new Response('ok', { status: 200 });
});
