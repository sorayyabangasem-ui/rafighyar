-- Restore role-based authorization for delegated RafighYar administrators.
-- Owners retain all permissions; staff receive only the permissions mapped to their active role.

create or replace function private.ry_admin_has_permission(p_permission text)
returns boolean
language sql
stable
security definer
set search_path = pg_catalog, private, public
as $function$
  select
    exists (
      select 1
      from private.ry_admin_owners o
      where o.user_id = (select auth.uid())
    )
    or coalesce(
      p_permission = any(public.ry_admin_my_permissions()),
      false
    );
$function$;
