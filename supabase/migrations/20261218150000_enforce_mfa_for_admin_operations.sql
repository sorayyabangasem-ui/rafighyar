-- Require a verified TOTP assurance level (aal2) for all privileged admin operations.
-- Normal app use, Google sign-in and anonymous/guest access remain unchanged.

create or replace function private.ry_admin_mfa_verified()
returns boolean
language sql
stable
security invoker
set search_path = ''
as $function$
  select coalesce((select auth.jwt() ->> 'aal'), 'aal1') = 'aal2';
$function$;

revoke all on function private.ry_admin_mfa_verified() from public, anon;
grant execute on function private.ry_admin_mfa_verified() to authenticated;

create or replace function private.ry_admin_has_permission(p_permission text)
returns boolean
language sql
stable
security definer
set search_path to 'pg_catalog', 'private'
as $function$
  select private.ry_admin_mfa_verified() and (
    exists (select 1 from private.ry_admin_owners o where o.user_id=(select auth.uid()))
    or exists (
      select 1 from private.ry_admin_roles r
      where r.user_id=(select auth.uid()) and r.is_active
        and (
          (r.role='support' and p_permission in ('users_read','support_read','support_write','announcements_read'))
          or (r.role='content_manager' and p_permission in ('content_read','content_write','competitions_read','competitions_write','announcements_read','announcements_write'))
          or (r.role='accountant' and p_permission in ('finance_read','reports_read'))
          or (r.role='analyst' and p_permission in ('reports_read','users_read','finance_read'))
        )
    )
  );
$function$;

create or replace function public.ry_admin_adjust_coins(p_user_id uuid, p_amount integer, p_reason text default 'تغییر توسط مدیر کل')
returns integer language plpgsql security definer
set search_path to 'pg_catalog','public','private'
as $function$
declare old_balance integer:=0; new_balance integer; actual_delta integer;
begin
 if not private.ry_admin_mfa_verified() or not public.ry_admin_is_owner() then raise exception 'admin MFA required'; end if;
 if p_user_id is null or p_amount is null or p_amount=0 or abs(p_amount)>1000000 then raise exception 'invalid coin adjustment'; end if;
 select balance into old_balance from public.coin_wallets where user_id=p_user_id for update;
 old_balance:=coalesce(old_balance,0);new_balance:=greatest(0,old_balance+p_amount);
 insert into public.coin_wallets(user_id,balance,updated_at) values(p_user_id,new_balance,now())
 on conflict(user_id) do update set balance=excluded.balance,updated_at=now();
 actual_delta:=new_balance-old_balance;
 if actual_delta<>0 then
  insert into public.coin_transactions(user_id,amount,transaction_type,reason,reference_key)
  values(p_user_id,actual_delta,'admin_adjustment',left(coalesce(p_reason,'تغییر توسط مدیر کل'),180),'admin:'||gen_random_uuid()::text);
  perform private.ry_admin_audit('coin_balance_adjusted','user',p_user_id::text,jsonb_build_object('delta',actual_delta,'new_balance',new_balance,'reason',left(coalesce(p_reason,''),180)));
 end if;
 return new_balance;
end;
$function$;

create or replace function public.ry_admin_list_roles()
returns table(user_id uuid,email text,role text,is_active boolean,created_at timestamptz)
language plpgsql stable security definer
set search_path to 'pg_catalog','private','auth'
as $function$
begin
 if not private.ry_admin_mfa_verified() or not exists(select 1 from private.ry_admin_owners o where o.user_id=(select auth.uid())) then raise exception 'owner MFA required'; end if;
 return query select r.user_id,u.email::text,r.role,r.is_active,r.created_at from private.ry_admin_roles r join auth.users u on u.id=r.user_id order by r.created_at desc;
end;
$function$;

create or replace function public.ry_admin_set_role(p_user_id uuid,p_role text,p_active boolean default true)
returns boolean language plpgsql security definer
set search_path to 'pg_catalog','private'
as $function$
begin
 if not private.ry_admin_mfa_verified() or not exists(select 1 from private.ry_admin_owners where user_id=(select auth.uid())) then raise exception 'owner MFA required'; end if;
 if p_user_id is null or p_user_id=(select auth.uid()) or p_role not in ('support','content_manager','accountant','analyst') then raise exception 'invalid role assignment'; end if;
 insert into private.ry_admin_roles(user_id,role,is_active,updated_at) values(p_user_id,p_role,p_active,now())
 on conflict(user_id) do update set role=excluded.role,is_active=excluded.is_active,updated_at=now();
 perform private.ry_admin_audit('admin_role_assigned','admin_role',p_user_id::text,jsonb_build_object('role',p_role,'active',p_active));
 return true;
end;
$function$;

create or replace function public.ry_admin_summary()
returns jsonb language plpgsql security definer
set search_path to 'pg_catalog','public','private'
as $function$
declare result jsonb;
begin
 if not private.ry_admin_mfa_verified() or not public.ry_admin_is_owner() then raise exception 'owner MFA required'; end if;
 select jsonb_build_object(
  'users_total',(select count(*) from auth.users),
  'users_google',(select count(*) from auth.users u where exists(select 1 from auth.identities i where i.user_id=u.id and i.provider='google')),
  'coins_total',(select coalesce(sum(balance),0) from public.coin_wallets),
  'avatars_total',(select count(*) from public.avatar_catalog where is_active),
  'owner_user_id',(select auth.uid())
 ) into result;
 return result;
end;
$function$;

create or replace function public.ry_admin_unlock_all_avatars(p_user_id uuid)
returns integer language plpgsql security definer
set search_path to 'pg_catalog','public','private'
as $function$
declare inserted_count integer;
begin
 if not private.ry_admin_mfa_verified() or not public.ry_admin_is_owner() then raise exception 'owner MFA required'; end if;
 if p_user_id is null then raise exception 'invalid user'; end if;
 insert into public.user_avatar_inventory(user_id,avatar_key)
 select p_user_id,avatar_key from public.avatar_catalog where is_active
 on conflict do nothing;
 get diagnostics inserted_count=row_count;
 perform private.ry_admin_audit('avatars_unlocked','user',p_user_id::text,jsonb_build_object('new_count',inserted_count));
 return inserted_count;
end;
$function$;

grant execute on function public.ry_admin_adjust_coins(uuid,integer,text) to authenticated;
grant execute on function public.ry_admin_list_roles() to authenticated;
grant execute on function public.ry_admin_set_role(uuid,text,boolean) to authenticated;
grant execute on function public.ry_admin_summary() to authenticated;
grant execute on function public.ry_admin_unlock_all_avatars(uuid) to authenticated;
