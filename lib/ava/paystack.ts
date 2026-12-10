import crypto from 'crypto';
import { TIERS, planCodeFor, tierForUser, type PriceTier } from './pricing';
import { supabaseAdmin } from '@/lib/supabase';

const PAYSTACK_BASE = 'https://api.paystack.co';
const SECRET = process.env.PAYSTACK_SECRET_KEY!;

// ─── Create payment link ──────────────────────────────────────────────────────

export async function createPaymentLink(
  telegramId: number,
  name: string
): Promise<{ url: string; reference: string; tier: PriceTier } | null> {
  // Price depends on where the user lives (country on their profile).
  const { data: u } = await supabaseAdmin.from('users').select('country, food_region, timezone').eq('telegram_id', telegramId).single();
  const tier = tierForUser(u);
  const info = TIERS[tier];
  const plan = planCodeFor(tier);
  const email = `${telegramId}@ava.user`; // placeholder — Paystack requires email
  const reference = `ava_${telegramId}_${Date.now()}`;

  const res = await fetch(`${PAYSTACK_BASE}/transaction/initialize`, {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${SECRET}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      email,
      amount: info.amount, // kobo (NGN) or cents (USD)
      reference,
      currency: info.currency,
      plan, // optional recurring plan for this tier (it overrides amount and currency)
      metadata: {
        telegram_id: telegramId,
        tier,
        name,
        custom_fields: [
          { display_name: 'Name', variable_name: 'name', value: name },
          { display_name: 'Telegram ID', variable_name: 'telegram_id', value: String(telegramId) },
        ],
      },
      callback_url: `${process.env.NEXT_PUBLIC_SITE_URL}/premium/success`,
    }),
  });

  const data = await res.json();
  if (!data.status) {
    console.error('Paystack init error:', data);
    return null;
  }

  return { url: data.data.authorization_url, reference, tier };
}

// ─── Verify Paystack webhook signature ───────────────────────────────────────

export function verifyWebhookSignature(rawBody: string, signature: string): boolean {
  const hash = crypto
    .createHmac('sha512', SECRET)
    .update(rawBody)
    .digest('hex');
  return hash === signature;
}

// ─── Verify a transaction directly (double-check after webhook) ───────────────

export async function verifyTransaction(reference: string): Promise<boolean> {
  const res = await fetch(`${PAYSTACK_BASE}/transaction/verify/${reference}`, {
    headers: { Authorization: `Bearer ${SECRET}` },
  });
  const data = await res.json();
  return data?.data?.status === 'success';
}
