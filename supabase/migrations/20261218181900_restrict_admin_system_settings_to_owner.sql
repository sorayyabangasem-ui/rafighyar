-- Restrict system configuration reads to the owner/system manager permission.
create or replace function public.ry_admin_list_system_settings()
returns table(setting_key text, setting_value jsonb, updated_at timestamptz)
language plpgsql
stable
security definer
set search_path to 'pg_catalog', 'private'
as $function$
begin
  if not private.ry_admin_has_permission('system_manage') then
    raise exception 'admin access denied';
  end if;
  return query
    select s.setting_key, s.setting_value, s.updated_at
    from private.ry_system_settings s
    order by s.setting_key;
end;
$function$;
