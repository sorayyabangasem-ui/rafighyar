create table if not exists public.user_custom_avatars (
  user_id uuid not null references auth.users(id) on delete cascade,
  avatar_code text not null,
  base_emoji text not null,
  accessory_emoji text not null,
  created_at timestamptz not null default now(),
  primary key (user_id, avatar_code),
  constraint user_custom_avatars_code_matches_parts
    check (avatar_code = base_emoji || accessory_emoji)
);

alter table public.user_custom_avatars enable row level security;
drop policy if exists "Users read own custom avatars" on public.user_custom_avatars;
create policy "Users read own custom avatars"
  on public.user_custom_avatars for select to authenticated
  using ((select auth.uid()) = user_id);
revoke all on public.user_custom_avatars from anon, authenticated;
grant select on public.user_custom_avatars to authenticated;

create or replace function private.create_custom_avatar(p_base text, p_accessory text)
returns jsonb
language plpgsql
security definer
set search_path = ''
as $function$
declare
  v_user uuid := auth.uid();
  v_avatar text;
  v_score integer := 0;
  v_balance integer := 0;
  v_exists boolean := false;
begin
  if v_user is null then raise exception 'ابتدا وارد حساب شو.'; end if;
  if p_base is null or p_base not in ('🧑‍🎤','👩‍🎤','🧑‍🚀','👩‍🚀','🧝','🧝‍♀️','🧙','🧙‍♀️') then
    raise exception 'چهره انتخاب‌شده معتبر نیست.';
  end if;
  if p_accessory is null or p_accessory not in ('👑','🕶️','🎧','✨','🔥','💎') then
    raise exception 'ویژگی انتخاب‌شده معتبر نیست.';
  end if;

  v_avatar := p_base || p_accessory;
  select exists(
    select 1 from public.user_custom_avatars
    where user_id = v_user and avatar_code = v_avatar
  ) into v_exists;
  if v_exists then
    select coalesce(balance,0) into v_balance from public.coin_wallets where user_id = v_user;
    return jsonb_build_object('success',true,'already_owned',true,'avatar',v_avatar,
      'avatar_key','custom:'||v_avatar,'balance',coalesce(v_balance,0));
  end if;

  select coalesce(score,0) into v_score from public.players where user_id = v_user;
  if v_score < 250 then raise exception 'ساخت آواتار اختصاصی از ۲۵۰ امتیاز به بالا فعال می‌شود.'; end if;

  insert into public.coin_wallets(user_id) values(v_user) on conflict(user_id) do nothing;
  select balance into v_balance from public.coin_wallets where user_id = v_user for update;

  select exists(
    select 1 from public.user_custom_avatars
    where user_id = v_user and avatar_code = v_avatar
  ) into v_exists;
  if v_exists then
    return jsonb_build_object('success',true,'already_owned',true,'avatar',v_avatar,
      'avatar_key','custom:'||v_avatar,'balance',v_balance);
  end if;
  if v_balance < 200 then raise exception 'برای ساخت آواتار اختصاصی به ۲۰۰ سکه نیاز داری.'; end if;

  update public.coin_wallets
  set balance = balance - 200, updated_at = now()
  where user_id = v_user
  returning balance into v_balance;

  insert into public.user_custom_avatars(user_id,avatar_code,base_emoji,accessory_emoji)
  values(v_user,v_avatar,p_base,p_accessory);

  insert into public.coin_transactions(user_id,amount,transaction_type,reason,reference_key)
  values(v_user,-200,'avatar_purchase','ساخت آواتار اختصاصی','custom_avatar:'||md5(v_avatar));

  update public.players set avatar = v_avatar where user_id = v_user;

  return jsonb_build_object('success',true,'avatar',v_avatar,
    'avatar_key','custom:'||v_avatar,'balance',v_balance,
    'message','آواتار اختصاصی ساخته و ذخیره شد.');
end;
$function$;

revoke all on function private.create_custom_avatar(text,text) from public, anon;
grant execute on function private.create_custom_avatar(text,text) to authenticated;

create or replace function private.equip_avatar(p_avatar_key text)
returns jsonb
language plpgsql
security definer
set search_path = ''
as $function$
declare
  v_user uuid := auth.uid();
  v_emoji text;
  v_custom_code text;
begin
  if v_user is null then raise exception 'ابتدا وارد حساب شو.'; end if;

  if left(coalesce(p_avatar_key,''),7) = 'custom:' then
    v_custom_code := substring(p_avatar_key from 8);
    select avatar_code into v_emoji
    from public.user_custom_avatars
    where user_id = v_user and avatar_code = v_custom_code;
  else
    select c.emoji into v_emoji
    from public.user_avatar_inventory i
    join public.avatar_catalog c using(avatar_key)
    where i.user_id = v_user and i.avatar_key = p_avatar_key and c.is_active;
  end if;

  if v_emoji is null then raise exception 'این آواتار در مجموعه تو نیست.'; end if;
  update public.players set avatar = v_emoji where user_id = v_user;
  return jsonb_build_object('success',true,'emoji',v_emoji);
end;
$function$;

revoke all on function private.equip_avatar(text) from public, anon;
grant execute on function private.equip_avatar(text) to authenticated;

create or replace function public.create_custom_avatar(p_base text, p_accessory text)
returns jsonb
language sql
set search_path = ''
as $function$
  select private.create_custom_avatar(p_base,p_accessory);
$function$;
revoke all on function public.create_custom_avatar(text,text) from public, anon;
grant execute on function public.create_custom_avatar(text,text) to authenticated;
