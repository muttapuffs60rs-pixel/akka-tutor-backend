-- Raise standard welcome credits; preserve spending and avoid duplicate grants.
BEGIN;
UPDATE public.learning_credit_policy
SET welcome_amount=50000, launch_bonus_amount=0
WHERE singleton;
-- The former opening-day bonus is now included in the standard grant.
-- Already granted 50000 and ineligible (zero allowance) accounts are unchanged.
UPDATE public.learning_credit_wallets
SET welcome_remaining=welcome_remaining+20000, welcome_allowance=50000
WHERE welcome_allowance=30000;
COMMIT;
