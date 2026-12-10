// Premium pricing by region. Three tiers, all billed monthly through Paystack:
//   ng      Nigeria            ₦2,000 (NGN)
//   africa  other Africa       $3     (USD)
//   global  everywhere else    $5     (USD)
// The tier comes from the user's country (bot) or from the visitor's country (website, via the
// hosting provider's geo header; nothing is stored). Pure data: safe to import in client code.
import { regionFor, resolveCountry } from './countries';

export type PriceTier = 'ng' | 'africa' | 'global';

export interface TierInfo {
  tier: PriceTier;
  currency: 'NGN' | 'USD';
  /** Smallest currency unit (kobo / cents), as Paystack expects. */
  amount: number;
  /** "₦2,000" / "$3" / "$5" */
  display: string;
  /** Short name of the region the price applies to. */
  region: string;
}

export const TIERS: Record<PriceTier, TierInfo> = {
  ng: { tier: 'ng', currency: 'NGN', amount: 200000, display: '₦2,000', region: 'Nigeria' },
  africa: { tier: 'africa', currency: 'USD', amount: 300, display: '$3', region: 'Africa' },
  global: { tier: 'global', currency: 'USD', amount: 500, display: '$5', region: 'worldwide' },
};

export const DEFAULT_TIER: PriceTier = 'global';

export const REFERRAL_REWARD_USD = 1.5;
export const REFERRAL_REWARD = '$1.50';

/** 3 -> "$3", 1.5 -> "$1.50", 1234.5 -> "$1,234.50" */
export function usd(n: number): string {
  const whole = Number.isInteger(n);
  return '$' + n.toLocaleString('en-US', { minimumFractionDigits: whole ? 0 : 2, maximumFractionDigits: 2 });
}

const AFRICA_ISO = new Set((
  'DZ AO BJ BW BF BI CV CM CF TD KM CG CD CI DJ EG GQ ER SZ ET GA GM GH GN GW KE LS LR LY MG MW ML MR MU MA MZ NA NE NG RW ST SN SC SL SO ZA SS SD TZ TG TN UG ZM ZW'
).split(' '));

/** Tier for an ISO 3166-1 alpha-2 country code (e.g. from the geo header). Unknown -> global. */
export function tierForCountryCode(code: string | null | undefined): PriceTier {
  const c = (code || '').trim().toUpperCase();
  if (c === 'NG') return 'ng';
  return AFRICA_ISO.has(c) ? 'africa' : DEFAULT_TIER;
}

const AFRICA_REGIONS = ['west-africa', 'east-africa', 'central-southern-africa', 'north-africa'];

/** Tier for a bot user: their country, else the region they picked, else an African time zone. */
export function tierForUser(user: { country?: string | null; food_region?: string | null; timezone?: string | null } | null | undefined): PriceTier {
  if (!user) return DEFAULT_TIER;
  if (resolveCountry(user.country)?.name === 'Nigeria') return 'ng';
  const region = regionFor(user.country, user.food_region);
  if (region) return AFRICA_REGIONS.includes(region) ? 'africa' : DEFAULT_TIER;
  if ((user.timezone || '').startsWith('Africa/')) return 'africa';
  return DEFAULT_TIER;
}

export const priceLabel = (tier: PriceTier) => TIERS[tier].display;
export const pricePerMonth = (tier: PriceTier) => `${TIERS[tier].display}/month`;
export const userPricePerMonth = (user: Parameters<typeof tierForUser>[0]) => pricePerMonth(tierForUser(user));

/** Optional Paystack plan code per tier (a plan fixes currency and amount itself). */
export function planCodeFor(tier: PriceTier): string | undefined {
  const key = { ng: 'PAYSTACK_PLAN_CODE_NG', africa: 'PAYSTACK_PLAN_CODE_AFRICA', global: 'PAYSTACK_PLAN_CODE_GLOBAL' }[tier];
  return process.env[key] || undefined;
}
