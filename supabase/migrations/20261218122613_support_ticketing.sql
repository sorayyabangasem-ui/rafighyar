-- User support tickets and role-protected admin inbox.
create table if not exists private.ry_support_tickets(
 id uuid primary key default gen_random_uuid(),user_id uuid not null references auth.users(id) on delete cascade,
 subject text not null check(char_length(btrim(subject)) between 3 and 160),
 status text not null default 'open' check(status in ('open','in_progress','waiting_user','resolved','closed')),
 priority text not null default 'normal' check(priority in ('low','normal','high')),
 created_at timestamptz not null default now(),updated_at timestamptz not null default now()
);
create index if not exists ry_support_tickets_status_created_idx on private.ry_support_tickets(status,created_at desc);
create index if not exists ry_support_tickets_user_created_idx on private.ry_support_tickets(user_id,created_at desc);
create table if not exists private.ry_support_messages(
 id bigint generated always as identity primary key,ticket_id uuid not null references private.ry_support_tickets(id) on delete cascade,
 author_id uuid references auth.users(id) on delete set null,message text not null check(char_length(btrim(message)) between 1 and 4000),
 is_internal boolean not null default false,created_at timestamptz not null default now()
);
create index if not exists ry_support_messages_ticket_created_idx on private.ry_support_messages(ticket_id,created_at);
alter table private.ry_support_tickets enable row level security;
alter table private.ry_support_messages enable row level security;
revoke all on private.ry_support_tickets,private.ry_support_messages from public,anon,authenticated;

create or replace function public.ry_create_support_ticket(p_subject text,p_message text)
returns uuid language plpgsql security definer set search_path=pg_catalog,private,auth as $$
declare ticket_id uuid;
begin
 if (select auth.uid()) is null then raise exception 'sign in required'; end if;
 if char_length(btrim(coalesce(p_subject,''))) not between 3 and 160 or char_length(btrim(coalesce(p_message,''))) not between 1 and 4000 then raise exception 'invalid ticket content'; end if;
 insert into private.ry_support_tickets(user_id,subject) values((select auth.uid()),btrim(p_subject)) returning id into ticket_id;
 insert into private.ry_support_messages(ticket_id,author_id,message,is_internal) values(ticket_id,(select auth.uid()),btrim(p_message),false);
 return ticket_id;
end; $$;
create or replace function public.ry_my_support_tickets()
returns table(id uuid,subject text,status text,priority text,created_at timestamptz,updated_at timestamptz,last_message text)
language plpgsql stable security definer set search_path=pg_catalog,private as $$
begin
 if (select auth.uid()) is null then raise exception 'sign in required'; end if;
 return query select t.id,t.subject,t.status,t.priority,t.created_at,t.updated_at,
  (select m.message from private.ry_support_messages m where m.ticket_id=t.id and not m.is_internal order by m.created_at desc limit 1)
 from private.ry_support_tickets t where t.user_id=(select auth.uid()) order by t.updated_at desc limit 50;
end; $$;
create or replace function public.ry_support_ticket_messages(p_ticket_id uuid)
returns table(author_id uuid,message text,is_internal boolean,created_at timestamptz)
language plpgsql stable security definer set search_path=pg_catalog,private as $$
declare allowed boolean;
begin
 select exists(select 1 from private.ry_support_tickets t where t.id=p_ticket_id and t.user_id=(select auth.uid()))
  or private.ry_admin_has_permission('support_read') into allowed;
 if not allowed then raise exception 'ticket access denied'; end if;
 return query select m.author_id,m.message,m.is_internal,m.created_at from private.ry_support_messages m
 where m.ticket_id=p_ticket_id and (m.is_internal=false or private.ry_admin_has_permission('support_read')) order by m.created_at;
end; $$;
create or replace function public.ry_reply_support_ticket(p_ticket_id uuid,p_message text)
returns boolean language plpgsql security definer set search_path=pg_catalog,private as $$
begin
 if char_length(btrim(coalesce(p_message,''))) not between 1 and 4000 then raise exception 'invalid message'; end if;
 if not exists(select 1 from private.ry_support_tickets t where t.id=p_ticket_id and t.user_id=(select auth.uid()) and t.status not in ('closed','resolved')) then raise exception 'ticket unavailable'; end if;
 insert into private.ry_support_messages(ticket_id,author_id,message,is_internal) values(p_ticket_id,(select auth.uid()),btrim(p_message),false);
 update private.ry_support_tickets set status='open',updated_at=now() where id=p_ticket_id; return true;
end; $$;
create or replace function public.ry_admin_list_support_tickets(p_status text default null)
returns table(id uuid,user_id uuid,email text,username text,subject text,status text,priority text,created_at timestamptz,updated_at timestamptz,last_message text)
language plpgsql stable security definer set search_path=pg_catalog,public,private,auth as $$
begin
 if not private.ry_admin_has_permission('support_read') then raise exception 'admin access denied'; end if;
 return query select t.id,t.user_id,u.email::text,p.username::text,t.subject,t.status,t.priority,t.created_at,t.updated_at,
  (select m.message from private.ry_support_messages m where m.ticket_id=t.id and not m.is_internal order by m.created_at desc limit 1)
 from private.ry_support_tickets t join auth.users u on u.id=t.user_id left join public.players p on p.user_id=t.user_id
 where p_status is null or t.status=p_status order by t.updated_at desc limit 100;
end; $$;
create or replace function public.ry_admin_update_support_ticket(p_ticket_id uuid,p_status text,p_priority text,p_reply text default null)
returns boolean language plpgsql security definer set search_path=pg_catalog,private as $$
begin
 if not private.ry_admin_has_permission('support_write') then raise exception 'admin access denied'; end if;
 if p_status not in ('open','in_progress','waiting_user','resolved','closed') or p_priority not in ('low','normal','high') then raise exception 'invalid ticket status'; end if;
 update private.ry_support_tickets set status=p_status,priority=p_priority,updated_at=now() where id=p_ticket_id;
 if not found then raise exception 'ticket not found'; end if;
 if nullif(btrim(coalesce(p_reply,'')),'') is not null then insert into private.ry_support_messages(ticket_id,author_id,message,is_internal) values(p_ticket_id,(select auth.uid()),left(btrim(p_reply),4000),false); end if;
 perform private.ry_admin_audit('support_ticket_updated','support_ticket',p_ticket_id::text,jsonb_build_object('status',p_status,'priority',p_priority,'replied',nullif(btrim(coalesce(p_reply,'')),'') is not null));
 return true;
end; $$;
revoke all on function public.ry_create_support_ticket(text,text) from public,anon;
revoke all on function public.ry_my_support_tickets() from public,anon;
revoke all on function public.ry_support_ticket_messages(uuid) from public,anon;
revoke all on function public.ry_reply_support_ticket(uuid,text) from public,anon;
revoke all on function public.ry_admin_list_support_tickets(text) from public,anon;
revoke all on function public.ry_admin_update_support_ticket(uuid,text,text,text) from public,anon;
grant execute on function public.ry_create_support_ticket(text,text) to authenticated;
grant execute on function public.ry_my_support_tickets() to authenticated;
grant execute on function public.ry_support_ticket_messages(uuid) to authenticated;
grant execute on function public.ry_reply_support_ticket(uuid,text) to authenticated;
grant execute on function public.ry_admin_list_support_tickets(text) to authenticated;
grant execute on function public.ry_admin_update_support_ticket(uuid,text,text,text) to authenticated;
