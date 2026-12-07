-- Increase rewards for future first subscription payments only. Existing rewards are unchanged.
BEGIN;
CREATE OR REPLACE FUNCTION public.apply_verified_subscription(uid uuid,payment_value text,order_value text,tier_value text,mode_value text,start_value timestamptz,expiry_value timestamptz) RETURNS jsonb LANGUAGE plpgsql SECURITY DEFINER SET search_path=public AS $$
DECLARE inviter uuid; reward bigint; old public.profiles%ROWTYPE; existing public.verified_subscription_payments%ROWTYPE; first_payment boolean; BEGIN
 SELECT * INTO old FROM public.profiles WHERE id=uid FOR UPDATE;
 IF NOT FOUND THEN RAISE EXCEPTION 'Profile missing'; END IF;
 SELECT * INTO existing FROM public.verified_subscription_payments WHERE payment_id=payment_value OR order_id=order_value;
 IF FOUND THEN
  IF existing.user_id<>uid OR existing.payment_id<>payment_value OR existing.order_id<>order_value OR existing.tier_id<>tier_value OR existing.mode<>mode_value THEN RAISE EXCEPTION 'Payment identity conflict'; END IF;
  RETURN jsonb_build_object('success',true,'replayed',true);
 END IF;
 reward:=CASE tier_value WHEN 'tier_49_daily' THEN 10000 WHEN 'tier_199' THEN 200000 WHEN 'tier_499' THEN 300000 WHEN 'tier_999' THEN 500000 ELSE NULL END;
 IF reward IS NULL OR mode_value NOT IN ('test','live') THEN RAISE EXCEPTION 'Invalid verified plan'; END IF;
 first_payment:=NOT EXISTS(SELECT 1 FROM public.verified_subscription_payments WHERE user_id=uid AND mode=mode_value);
 INSERT INTO public.verified_subscription_payments VALUES(payment_value,order_value,uid,tier_value,mode_value,now());
 UPDATE public.profiles SET subscription_tier=tier_value,subscription_start_date=start_value,subscription_expires_at=expiry_value,
 previous_tier=CASE WHEN tier_value='tier_49_daily' AND old.subscription_tier NOT IN ('free','tier_49_daily') THEN old.subscription_tier ELSE NULL END WHERE id=uid;
 SELECT inviter_id INTO inviter FROM public.referral_links WHERE invitee_id=uid;
 IF first_payment AND inviter IS NOT NULL THEN
  INSERT INTO public.referral_rewards(invitee_id,inviter_id,payment_id,credits,mode) VALUES(uid,inviter,payment_value,reward,mode_value);
  IF mode_value='live' THEN INSERT INTO public.referral_balances(user_id,remaining) VALUES(inviter,reward) ON CONFLICT(user_id) DO UPDATE SET remaining=referral_balances.remaining+excluded.remaining; END IF;
 END IF;
 RETURN jsonb_build_object('success',true);
END $$;
COMMIT;
