-- RafighYar Admin Control Center: owner tools, RBAC foundation, audit trail and MVP operations.
-- Safe to re-run: tables and functions are created idempotently.
create table if not exists private.ry_admin_roles (
 user_id uuid primary key references auth.users(id) on delete cascade,
 role text not null check(role in ('support','content_manager','accountant','analyst')),
 is_active boolean not null default true, created_at timestamptz not null default now(), updated_at timestamptz not null default now()
);
create table if not exists private.ry_admin_audit_logs (
 id bigint generated always as identity primary key, actor_id uuid, action text not null, target_type text not null,
 target_id text, details jsonb not null default '{}'::jsonb, created_at timestamptz not null default now()
);
create index if not exists ry_admin_audit_logs_created_idx on private.ry_admin_audit_logs(created_at desc);
create table if not exists private.ry_admin_announcements (
 id uuid primary key default gen_random_uuid(), title text not null check(char_length(btrim(title)) between 3 and 120),
 body text not null check(char_length(btrim(body)) between 3 and 4000),
 status text not null default 'draft' check(status in ('draft','published','scheduled','archived')),
 scheduled_at timestamptz, created_by uuid, created_at timestamptz not null default now(), updated_at timestamptz not null default now()
);
create table if not exists private.ry_system_settings (
 setting_key text primary key, setting_value jsonb not null, updated_by uuid, updated_at timestamptz not null default now()
);
alter table private.ry_admin_roles enable row level security;
alter table private.ry_admin_audit_logs enable row level security;
alter table private.ry_admin_announcements enable row level security;
alter table private.ry_system_settings enable row level security;
revoke all on private.ry_admin_roles,private.ry_admin_audit_logs,private.ry_admin_announcements,private.ry_system_settings from public,anon,authenticated;

create or replace function private.ry_admin_has_permission(p_permission text)
returns boolean language sql stable security definer set search_path=pg_catalog,private
as $$
 select exists(select 1 from private.ry_admin_owners o where o.user_id=(select auth.uid()))
 or exists(select 1 from private.ry_admin_roles r where r.user_id=(select auth.uid()) and r.is_active and (
  (r.role='support' and p_permission in ('users_read','support_read','support_write','announcements_read')) or
  (r.role='content_manager' and p_permission in ('content_read','content_write','competitions_read','competitions_write','announcements_read','announcements_write')) or
  (r.role='accountant' and p_permission in ('finance_read','reports_read')) or
  (r.role='analyst' and p_permission in ('reports_read','users_read','finance_read'))
 ));
$$;
revoke all on function private.ry_admin_has_permission(text) from public,anon,authenticated;

create or replace function private.ry_admin_audit(p_action text,p_target_type text,p_target_id text,p_details jsonb default '{}'::jsonb)
returns void language sql security definer set search_path=pg_catalog,private
as $$ insert into private.ry_admin_audit_logs(actor_id,action,target_type,target_id,details)
 values((select auth.uid()),left(p_action,80),left(p_target_type,80),left(p_target_id,160),coalesce(p_details,'{}'::jsonb)); $$;
revoke all on function private.ry_admin_audit(text,text,text,jsonb) from public,anon,authenticated;

create or replace function public.ry_admin_my_permissions()
returns text[] language plpgsql stable security definer set search_path=pg_catalog,private
as $$
declare r text;
begin
 if exists(select 1 from private.ry_admin_owners o where o.user_id=(select auth.uid())) then
  return array['reports_read','users_read','users_manage','finance_read','content_read','content_write','competitions_read','competitions_write','announcements_read','announcements_write','system_manage','support_read','support_write'];
 end if;
 select role into r from private.ry_admin_roles where user_id=(select auth.uid()) and is_active;
 if r='support' then return array['users_read','support_read','support_write','announcements_read']; end if;
 if r='content_manager' then return array['content_read','content_write','competitions_read','competitions_write','announcements_read','announcements_write']; end if;
 if r='accountant' then return array['finance_read','reports_read']; end if;
 if r='analyst' then return array['reports_read','users_read','finance_read']; end if;
 return array[]::text[];
end; $$;
create or replace function public.ry_admin_can_access()
returns boolean language sql stable security definer set search_path=pg_catalog,private
as $$ select cardinality(public.ry_admin_my_permissions())>0; $$;

create or replace function public.ry_admin_dashboard()
returns jsonb language plpgsql stable security definer set search_path=pg_catalog,public,private,auth
as $$
declare result jsonb;
begin
 if not private.ry_admin_has_permission('reports_read') then raise exception 'admin access denied'; end if;
 select jsonb_build_object(
  'users_total',(select count(*) from auth.users),
  'users_active_30d',(select count(*) from auth.users u where u.last_sign_in_at>=now()-interval '30 days'),
  'users_new_7d',(select count(*) from auth.users u where u.created_at>=now()-interval '7 days'),
  'users_google',(select count(*) from auth.users u where exists(select 1 from auth.identities i where i.user_id=u.id and i.provider='google')),
  'coins_total',(select coalesce(sum(balance),0) from public.coin_wallets),
  'transactions_total',(select count(*) from public.coin_transactions),
  'competitions_total',(select count(*) from public.ry_competitions),
  'competitions_open',(select count(*) from public.ry_competitions where status='open'),
  'knowledge_questions_total',(select count(*) from public.knowledge_questions),
  'daily_questions_active',(select count(*) from public.daily_quiz_questions where is_active),
  'real_revenue',0,'revenue_note','درگاه پرداخت واقعی هنوز متصل نیست؛ درآمد در این گزارش صفر و غیرقابل ادعاست.'
 ) into result; return result;
end; $$;

create or replace function public.ry_admin_list_users(p_search text default null,p_limit integer default 25,p_offset integer default 0)
returns table(user_id uuid,email text,username text,created_at timestamptz,last_sign_in_at timestamptz,banned_until timestamptz,provider text,score integer,coin_balance integer)
language plpgsql stable security definer set search_path=pg_catalog,public,private,auth
as $$
begin
 if not private.ry_admin_has_permission('users_read') then raise exception 'admin access denied'; end if;
 return query select u.id,u.email::text,p.username::text,u.created_at,u.last_sign_in_at,u.banned_until,
  coalesce(u.raw_app_meta_data->>'provider',(select i.provider::text from auth.identities i where i.user_id=u.id order by i.created_at limit 1),'anonymous')::text,
  coalesce(p.score,0),coalesce(w.balance,0)
 from auth.users u left join public.players p on p.user_id=u.id left join public.coin_wallets w on w.user_id=u.id
 where coalesce(p_search,'')='' or u.email ilike '%'||p_search||'%' or coalesce(p.username,'') ilike '%'||p_search||'%' or u.id::text ilike '%'||p_search||'%'
 order by u.created_at desc limit greatest(1,least(coalesce(p_limit,25),50)) offset greatest(0,coalesce(p_offset,0));
end; $$;

create or replace function public.ry_admin_set_user_ban(p_user_id uuid,p_banned boolean,p_reason text default '')
returns boolean language plpgsql security definer set search_path=pg_catalog,public,private,auth
as $$
begin
 if not private.ry_admin_has_permission('users_manage') then raise exception 'admin access denied'; end if;
 if p_user_id is null or p_user_id=(select auth.uid()) then raise exception 'invalid target user'; end if;
 update auth.users set banned_until=case when p_banned then now()+interval '100 years' else null end where id=p_user_id;
 if not found then raise exception 'user not found'; end if;
 perform private.ry_admin_audit(case when p_banned then 'user_banned' else 'user_unbanned' end,'user',p_user_id::text,jsonb_build_object('reason',left(coalesce(p_reason,''),300)));
 return true;
end; $$;

create or replace function public.ry_admin_list_transactions(p_limit integer default 30,p_offset integer default 0)
returns table(transaction_id bigint,user_id uuid,username text,amount integer,transaction_type text,reason text,created_at timestamptz)
language plpgsql stable security definer set search_path=pg_catalog,public,private
as $$
begin
 if not private.ry_admin_has_permission('finance_read') then raise exception 'admin access denied'; end if;
 return query select t.id,t.user_id,p.username,t.amount,t.transaction_type,t.reason,t.created_at
 from public.coin_transactions t left join public.players p on p.user_id=t.user_id
 order by t.created_at desc limit greatest(1,least(coalesce(p_limit,30),100)) offset greatest(0,coalesce(p_offset,0));
end; $$;

create or replace function public.ry_admin_list_audit_logs(p_limit integer default 50)
returns table(id bigint,actor_id uuid,action text,target_type text,target_id text,details jsonb,created_at timestamptz)
language plpgsql stable security definer set search_path=pg_catalog,private
as $$
begin
 if not private.ry_admin_has_permission('reports_read') then raise exception 'admin access denied'; end if;
 return query select l.id,l.actor_id,l.action,l.target_type,l.target_id,l.details,l.created_at from private.ry_admin_audit_logs l
 order by l.created_at desc limit greatest(1,least(coalesce(p_limit,50),100));
end; $$;

create or replace function public.ry_admin_save_announcement(p_title text,p_body text,p_status text default 'draft',p_scheduled_at timestamptz default null)
returns uuid language plpgsql security definer set search_path=pg_catalog,private
as $$
declare new_id uuid;
begin
 if not private.ry_admin_has_permission('announcements_write') then raise exception 'admin access denied'; end if;
 if char_length(btrim(coalesce(p_title,''))) not between 3 and 120 or char_length(btrim(coalesce(p_body,''))) not between 3 and 4000 then raise exception 'invalid announcement content'; end if;
 if p_status not in ('draft','published','scheduled') then raise exception 'invalid announcement status'; end if;
 if p_status='scheduled' and p_scheduled_at is null then raise exception 'scheduled time required'; end if;
 insert into private.ry_admin_announcements(title,body,status,scheduled_at,created_by)
 values(btrim(p_title),btrim(p_body),p_status,p_scheduled_at,(select auth.uid())) returning id into new_id;
 perform private.ry_admin_audit('announcement_created','announcement',new_id::text,jsonb_build_object('status',p_status,'title',left(p_title,120)));
 return new_id;
end; $$;
create or replace function public.ry_admin_list_announcements()
returns table(id uuid,title text,body text,status text,scheduled_at timestamptz,created_at timestamptz)
language plpgsql stable security definer set search_path=pg_catalog,private
as $$
begin
 if not private.ry_admin_has_permission('announcements_read') then raise exception 'admin access denied'; end if;
 return query select a.id,a.title,a.body,a.status,a.scheduled_at,a.created_at from private.ry_admin_announcements a order by a.created_at desc limit 100;
end; $$;

create or replace function public.ry_admin_set_system_setting(p_key text,p_value jsonb)
returns boolean language plpgsql security definer set search_path=pg_catalog,private
as $$
begin
 if not private.ry_admin_has_permission('system_manage') then raise exception 'admin access denied'; end if;
 if p_key not in ('maintenance_mode','maintenance_message','minimum_app_version','latest_app_version') then raise exception 'setting not allowed'; end if;
 insert into private.ry_system_settings(setting_key,setting_value,updated_by,updated_at) values(p_key,p_value,(select auth.uid()),now())
 on conflict(setting_key) do update set setting_value=excluded.setting_value,updated_by=excluded.updated_by,updated_at=now();
 perform private.ry_admin_audit('system_setting_updated','setting',p_key,jsonb_build_object('value',p_value)); return true;
end; $$;
create or replace function public.ry_admin_list_system_settings()
returns table(setting_key text,setting_value jsonb,updated_at timestamptz)
language plpgsql stable security definer set search_path=pg_catalog,private
as $$
begin
 if not private.ry_admin_has_permission('reports_read') then raise exception 'admin access denied'; end if;
 return query select s.setting_key,s.setting_value,s.updated_at from private.ry_system_settings s order by s.setting_key;
end; $$;

create or replace function public.ry_admin_list_competitions()
returns setof public.ry_competitions language plpgsql stable security definer set search_path=pg_catalog,public,private
as $$
begin
 if not private.ry_admin_has_permission('competitions_read') then raise exception 'admin access denied'; end if;
 return query select * from public.ry_competitions order by created_at desc limit 100;
end; $$;
create or replace function public.ry_admin_set_competition_status(p_competition_id uuid,p_status text)
returns boolean language plpgsql security definer set search_path=pg_catalog,public,private
as $$
begin
 if not private.ry_admin_has_permission('competitions_write') then raise exception 'admin access denied'; end if;
 if p_status not in ('draft','open','running','finished','cancelled') then raise exception 'invalid competition status'; end if;
 update public.ry_competitions set status=p_status,updated_at=now() where id=p_competition_id;
 if not found then raise exception 'competition not found'; end if;
 perform private.ry_admin_audit('competition_status_changed','competition',p_competition_id::text,jsonb_build_object('status',p_status)); return true;
end; $$;

create or replace function public.ry_admin_set_role(p_user_id uuid,p_role text,p_active boolean default true)
returns boolean language plpgsql security definer set search_path=pg_catalog,private
as $$
begin
 if not exists(select 1 from private.ry_admin_owners o where o.user_id=(select auth.uid())) then raise exception 'owner access required'; end if;
 if p_user_id is null or p_user_id=(select auth.uid()) or p_role not in ('support','content_manager','accountant','analyst') then raise exception 'invalid role assignment'; end if;
 insert into private.ry_admin_roles(user_id,role,is_active,updated_at) values(p_user_id,p_role,p_active,now())
 on conflict(user_id) do update set role=excluded.role,is_active=excluded.is_active,updated_at=now();
 perform private.ry_admin_audit('admin_role_assigned','admin_role',p_user_id::text,jsonb_build_object('role',p_role,'active',p_active)); return true;
end; $$;
create or replace function public.ry_admin_list_roles()
returns table(user_id uuid,email text,role text,is_active boolean,created_at timestamptz)
language plpgsql stable security definer set search_path=pg_catalog,private,auth
as $$
begin
 if not exists(select 1 from private.ry_admin_owners o where o.user_id=(select auth.uid())) then raise exception 'owner access required'; end if;
 return query select r.user_id,u.email::text,r.role,r.is_active,r.created_at from private.ry_admin_roles r join auth.users u on u.id=r.user_id order by r.created_at desc;
end; $$;

create or replace function public.ry_admin_list_daily_questions()
returns table(question_key text,topic text,prompt text,options jsonb,correct_index smallint,explanation text,is_active boolean)
language plpgsql stable security definer set search_path=pg_catalog,public,private
as $$
begin
 if not private.ry_admin_has_permission('content_read') then raise exception 'admin access denied'; end if;
 return query select q.question_key,q.topic,q.prompt,q.options,q.correct_index,q.explanation,q.is_active from public.daily_quiz_questions q order by q.topic,q.question_key limit 200;
end; $$;
create or replace function public.ry_admin_save_daily_question(p_question_key text,p_topic text,p_prompt text,p_options jsonb,p_correct_index smallint,p_explanation text default '',p_is_active boolean default true)
returns boolean language plpgsql security definer set search_path=pg_catalog,public,private
as $$
begin
 if not private.ry_admin_has_permission('content_write') then raise exception 'admin access denied'; end if;
 if char_length(btrim(coalesce(p_question_key,''))) not between 2 and 100 or char_length(btrim(coalesce(p_topic,''))) not between 2 and 100
  or char_length(btrim(coalesce(p_prompt,''))) not between 5 and 1000 or jsonb_typeof(p_options)<>'array' or jsonb_array_length(p_options)<>4
  or p_correct_index not between 0 and 3 then raise exception 'invalid question data'; end if;
 insert into public.daily_quiz_questions(question_key,topic,prompt,options,correct_index,explanation,is_active)
 values(btrim(p_question_key),btrim(p_topic),btrim(p_prompt),p_options,p_correct_index,left(coalesce(p_explanation,''),2000),coalesce(p_is_active,true))
 on conflict(question_key) do update set topic=excluded.topic,prompt=excluded.prompt,options=excluded.options,correct_index=excluded.correct_index,explanation=excluded.explanation,is_active=excluded.is_active;
 perform private.ry_admin_audit('daily_question_saved','daily_question',p_question_key,jsonb_build_object('active',p_is_active)); return true;
end; $$;

revoke all on function public.ry_admin_my_permissions() from public,anon;
revoke all on function public.ry_admin_can_access() from public,anon;
revoke all on function public.ry_admin_dashboard() from public,anon;
revoke all on function public.ry_admin_list_users(text,integer,integer) from public,anon;
revoke all on function public.ry_admin_set_user_ban(uuid,boolean,text) from public,anon;
revoke all on function public.ry_admin_list_transactions(integer,integer) from public,anon;
revoke all on function public.ry_admin_list_audit_logs(integer) from public,anon;
revoke all on function public.ry_admin_save_announcement(text,text,text,timestamptz) from public,anon;
revoke all on function public.ry_admin_list_announcements() from public,anon;
revoke all on function public.ry_admin_set_system_setting(text,jsonb) from public,anon;
revoke all on function public.ry_admin_list_system_settings() from public,anon;
revoke all on function public.ry_admin_list_competitions() from public,anon;
revoke all on function public.ry_admin_set_competition_status(uuid,text) from public,anon;
revoke all on function public.ry_admin_set_role(uuid,text,boolean) from public,anon;
revoke all on function public.ry_admin_list_roles() from public,anon;
revoke all on function public.ry_admin_list_daily_questions() from public,anon;
revoke all on function public.ry_admin_save_daily_question(text,text,text,jsonb,smallint,text,boolean) from public,anon;
grant execute on function public.ry_admin_my_permissions() to authenticated;
grant execute on function public.ry_admin_can_access() to authenticated;
grant execute on function public.ry_admin_dashboard() to authenticated;
grant execute on function public.ry_admin_list_users(text,integer,integer) to authenticated;
grant execute on function public.ry_admin_set_user_ban(uuid,boolean,text) to authenticated;
grant execute on function public.ry_admin_list_transactions(integer,integer) to authenticated;
grant execute on function public.ry_admin_list_audit_logs(integer) to authenticated;
grant execute on function public.ry_admin_save_announcement(text,text,text,timestamptz) to authenticated;
grant execute on function public.ry_admin_list_announcements() to authenticated;
grant execute on function public.ry_admin_set_system_setting(text,jsonb) to authenticated;
grant execute on function public.ry_admin_list_system_settings() to authenticated;
grant execute on function public.ry_admin_list_competitions() to authenticated;
grant execute on function public.ry_admin_set_competition_status(uuid,text) to authenticated;
grant execute on function public.ry_admin_set_role(uuid,text,boolean) to authenticated;
grant execute on function public.ry_admin_list_roles() to authenticated;
grant execute on function public.ry_admin_list_daily_questions() to authenticated;
grant execute on function public.ry_admin_save_daily_question(text,text,text,jsonb,smallint,text,boolean) to authenticated;
