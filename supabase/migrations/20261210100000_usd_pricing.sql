-- Premium is now billed in US dollars. Referral rewards are stored in dollars
-- (previously whole naira), so the column needs cents. user_payments.amount is the
-- amount Paystack reports, in the smallest unit of the charged currency (cents for USD).
ALTER TABLE referrals ALTER COLUMN payout_amount TYPE numeric(10,2);
ALTER TABLE referrals ALTER COLUMN payout_amount SET DEFAULT 1.50;
COMMENT ON COLUMN referrals.payout_amount IS 'US dollars per qualified referral';
COMMENT ON COLUMN user_payments.amount IS 'Smallest currency unit as reported by Paystack (cents for USD)';
