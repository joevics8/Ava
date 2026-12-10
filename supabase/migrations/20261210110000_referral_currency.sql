-- Referral rewards follow the referrer's region: Nigeria is paid in naira (₦1,000), everyone else in dollars ($1.50).
ALTER TABLE referrals ADD COLUMN IF NOT EXISTS payout_currency text NOT NULL DEFAULT 'USD' CHECK (payout_currency IN ('USD','NGN'));
COMMENT ON COLUMN referrals.payout_amount IS 'Reward in payout_currency (NGN 1000 for Nigerian referrers, USD 1.50 otherwise)';
