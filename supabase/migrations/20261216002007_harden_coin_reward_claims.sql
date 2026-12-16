create or replace function private.claim_coin_reward(p_reward_code text)
returns jsonb
language plpgsql
security definer
set search_path = ''
as $function$
declare
  v_user uuid := auth.uid();
  v_amount integer := 5;
  v_reason text := 'پاداش ورود روزانه';
  v_key text;
  v_balance integer;
begin
  if v_user is null then
    raise exception 'برای دریافت سکه باید وارد حساب شوی.';
  end if;

  -- Only login rewards are claimable from the client for now.
  -- Lesson, quiz, and mission rewards must wait for server-verified activity records.
  if p_reward_code is distinct from 'daily_login' then
    select balance into v_balance
    from public.coin_wallets
    where user_id = v_user;

    return jsonb_build_object(
      'success', false,
      'verified_activity_required', true,
      'balance', coalesce(v_balance, 0),
      'message', 'این پاداش پس از اتصال فعالیت آموزشیِ تأییدشده فعال می‌شود.'
    );
  end if;

  v_key := 'reward:daily_login:' || (now() at time zone 'utc')::date::text;

  insert into public.coin_wallets(user_id)
  values (v_user)
  on conflict (user_id) do nothing;

  insert into public.user_avatar_inventory(user_id, avatar_key)
  select v_user, avatar_key
  from public.avatar_catalog
  where price = 0 and is_active
  on conflict do nothing;

  insert into public.coin_transactions(user_id, amount, transaction_type, reason, reference_key)
  values (v_user, v_amount, 'reward', v_reason, v_key)
  on conflict (user_id, reference_key) do nothing;

  if not found then
    select balance into v_balance
    from public.coin_wallets
    where user_id = v_user;

    return jsonb_build_object(
      'success', false,
      'already_claimed', true,
      'balance', v_balance,
      'message', 'این پاداش را امروز قبلاً دریافت کرده‌ای.'
    );
  end if;

  update public.coin_wallets
  set balance = balance + v_amount, updated_at = now()
  where user_id = v_user
  returning balance into v_balance;

  return jsonb_build_object(
    'success', true,
    'amount', v_amount,
    'balance', v_balance,
    'message', '۵ سکه پاداش ورود روزانه دریافت کردی.'
  );
end;
$function$;

revoke all on function public.claim_coin_reward(text) from public, anon;
grant execute on function public.claim_coin_reward(text) to authenticated;
