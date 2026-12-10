import { describe, it, expect } from 'vitest';
import { TIERS, tierForCountryCode, tierForUser, userPricePerMonth, usd, userReferralReward, formatTotals, formatMoney } from '../pricing';

describe('pricing tiers', () => {
  it('has the agreed prices', () => {
    expect(TIERS.ng).toMatchObject({ currency: 'NGN', amount: 200000, display: '₦2,000' });
    expect(TIERS.africa).toMatchObject({ currency: 'USD', amount: 300, display: '$3' });
    expect(TIERS.global).toMatchObject({ currency: 'USD', amount: 500, display: '$5' });
  });
  it('maps ISO country codes', () => {
    expect(tierForCountryCode('NG')).toBe('ng');
    expect(tierForCountryCode('ng')).toBe('ng');
    for (const c of ['GH', 'KE', 'ZA', 'EG', 'MA', 'TZ']) expect(tierForCountryCode(c)).toBe('africa');
    for (const c of ['US', 'GB', 'IN', 'BR', 'AE', '', null, undefined, 'XX']) expect(tierForCountryCode(c as string)).toBe('global');
  });
  it('maps bot users by country, picked region or time zone', () => {
    expect(tierForUser({ country: 'Nigeria' })).toBe('ng');
    expect(tierForUser({ country: 'naija' })).toBe('ng');
    expect(tierForUser({ country: 'Ghana' })).toBe('africa');
    expect(tierForUser({ country: 'Egypt' })).toBe('africa');
    expect(tierForUser({ country: 'India' })).toBe('global');
    expect(tierForUser({ country: 'Atlantis', food_region: 'east-africa' })).toBe('africa');
    expect(tierForUser({ country: null, timezone: 'Africa/Nairobi' })).toBe('africa');
    expect(tierForUser({ country: null })).toBe('global');
    expect(tierForUser(null)).toBe('global');
  });
  it('formats labels', () => {
    expect(userPricePerMonth({ country: 'Nigeria' })).toBe('₦2,000/month');
    expect(userPricePerMonth({ country: 'Canada' })).toBe('$5/month');
    expect(usd(1.5)).toBe('$1.50');
  });
  it('pays referral rewards by the referrer region', () => {
    expect(userReferralReward({ country: 'Nigeria' })).toBe('₦1,000');
    expect(userReferralReward({ country: 'Kenya' })).toBe('$1.50');
    expect(userReferralReward({ country: 'France' })).toBe('$1.50');
  });
  it('totals mixed currencies', () => {
    expect(formatTotals([])).toBe('$0');
    expect(formatTotals([{ amount: 1000, currency: 'NGN' }, { amount: 1000, currency: 'NGN' }, { amount: 1.5, currency: 'USD' }])).toBe('₦2,000 + $1.50');
    expect(formatMoney(1.5, 'USD')).toBe('$1.50');
  });
});
