// Single source of truth for Premium pricing. Charged in US dollars through Paystack.
// Override at build time with NEXT_PUBLIC_PREMIUM_PRICE_USD / NEXT_PUBLIC_REFERRAL_REWARD_USD.
// (NEXT_PUBLIC_ so the dashboard, a client component, shows the same number as the server.)

function num(v: string | undefined, fallback: number): number {
  const n = Number(v);
  return Number.isFinite(n) && n > 0 ? n : fallback;
}

export const PREMIUM_PRICE_USD = num(process.env.NEXT_PUBLIC_PREMIUM_PRICE_USD, 3);
export const REFERRAL_REWARD_USD = num(process.env.NEXT_PUBLIC_REFERRAL_REWARD_USD, 1.5);

/** 3 -> "$3", 1.5 -> "$1.50", 1234.5 -> "$1,234.50" */
export function usd(n: number): string {
  const whole = Number.isInteger(n);
  return '$' + n.toLocaleString('en-US', { minimumFractionDigits: whole ? 0 : 2, maximumFractionDigits: 2 });
}

export const PREMIUM_PRICE = usd(PREMIUM_PRICE_USD);          // "$3"
export const PREMIUM_PRICE_PER_MONTH = `${PREMIUM_PRICE}/month`; // "$3/month"
export const REFERRAL_REWARD = usd(REFERRAL_REWARD_USD);       // "$1.50"
/** Amount in cents for Paystack. */
export const PREMIUM_PRICE_CENTS = Math.round(PREMIUM_PRICE_USD * 100);
export const BILLING_CURRENCY = 'USD';
