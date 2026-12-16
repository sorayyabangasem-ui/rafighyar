-- Harden leaderboard RPC against unsafe search_path resolution.
-- Note: score provenance is a separate follow-up; the current client score
-- must be replaced by server-verified activity totals before competitions.
create or replace function public.save_my_score(
  p_username text,
  p_score integer,
  p_avatar text
)
returns void
language plpgsql
security definer
set search_path = ''
as $function$
declare
  v_user uuid := auth.uid();
  v_username text := btrim(coalesce(p_username, ''));
  v_avatar text := left(coalesce(p_avatar, '😎'), 8);
begin
  if v_user is null then
    raise exception 'ابتدا باید وارد حساب ناشناس شوید';
  end if;

  if p_score is null or p_score < 0 or p_score > 100000 then
    raise exception 'امتیاز نامعتبر است';
  end if;

  if char_length(v_username) < 1 or char_length(v_username) > 20 then
    raise exception 'نام باید بین ۱ تا ۲۰ نویسه باشد';
  end if;

  insert into public.players(user_id, username, score, avatar)
  values (v_user, v_username, p_score, v_avatar)
  on conflict (user_id) where user_id is not null
  do update set
    username = excluded.username,
    score = excluded.score,
    avatar = excluded.avatar;
end;
$function$;

revoke all on function public.save_my_score(text, integer, text) from public, anon;
grant execute on function public.save_my_score(text, integer, text) to authenticated;
