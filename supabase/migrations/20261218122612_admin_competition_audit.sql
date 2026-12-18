-- Audit all privileged wallet actions and add competition creation to the admin API.
create or replace function public.ry_admin_adjust_coins(p_user_id uuid,p_amount integer,p_reason text default 'تغییر توسط مدیر کل')
returns integer language plpgsql security definer set search_path=pg_catalog,public,private
as $$
declare old_balance integer:=0; new_balance integer; actual_delta integer;
begin
 if not public.ry_admin_is_owner() then raise exception 'admin access denied'; end if;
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
end; $$;

create or replace function public.ry_admin_unlock_all_avatars(p_user_id uuid)
returns integer language plpgsql security definer set search_path=pg_catalog,public,private
as $$
declare inserted_count integer;
begin
 if not public.ry_admin_is_owner() then raise exception 'admin access denied'; end if;
 if p_user_id is null then raise exception 'invalid user'; end if;
 insert into public.user_avatar_inventory(user_id,avatar_key)
 select p_user_id,avatar_key from public.avatar_catalog where is_active on conflict do nothing;
 get diagnostics inserted_count=row_count;
 perform private.ry_admin_audit('avatars_unlocked','user',p_user_id::text,jsonb_build_object('new_count',inserted_count));
 return inserted_count;
end; $$;

create or replace function public.ry_admin_create_competition(
 p_title text,p_description text default '',p_category_key text default 'general',p_difficulty smallint default 1,
 p_entry_fee integer default 0,p_prize_pool integer default 0,p_max_players integer default 100,
 p_starts_at timestamptz default null,p_ends_at timestamptz default null
)
returns uuid language plpgsql security definer set search_path=pg_catalog,public,private
as $$
declare new_id uuid;
begin
 if not private.ry_admin_has_permission('competitions_write') then raise exception 'admin access denied'; end if;
 if char_length(btrim(coalesce(p_title,''))) not between 3 and 100 or p_difficulty not between 1 and 5
  or p_entry_fee<0 or p_prize_pool<0 or p_max_players not between 2 and 10000 then raise exception 'invalid competition data'; end if;
 if p_starts_at is not null and p_ends_at is not null and p_ends_at<=p_starts_at then raise exception 'end time must be after start time'; end if;
 insert into public.ry_competitions(title,description,category_key,difficulty,entry_fee,prize_pool,max_players,starts_at,ends_at,status)
 values(btrim(p_title),left(coalesce(p_description,''),4000),left(coalesce(p_category_key,'general'),80),p_difficulty,p_entry_fee,p_prize_pool,p_max_players,p_starts_at,p_ends_at,'draft')
 returning id into new_id;
 perform private.ry_admin_audit('competition_created','competition',new_id::text,jsonb_build_object('title',left(p_title,100),'entry_fee',p_entry_fee,'prize_pool',p_prize_pool));
 return new_id;
end; $$;
revoke all on function public.ry_admin_create_competition(text,text,text,smallint,integer,integer,integer,timestamptz,timestamptz) from public,anon;
grant execute on function public.ry_admin_create_competition(text,text,text,smallint,integer,integer,integer,timestamptz,timestamptz) to authenticated;
