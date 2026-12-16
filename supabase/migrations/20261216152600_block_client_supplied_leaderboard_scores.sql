-- Stop accepting browser-supplied leaderboard scores.
-- Existing leaderboard scores are preserved; new profiles start at zero.
-- Score progression will be re-enabled only through server-verified activity claims.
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
  if char_length(v_username) < 1 or char_length(v_username) > 20 then
    raise exception 'نام باید بین ۱ تا ۲۰ نویسه باشد';
  end if;

  insert into public.players(user_id, username, score, avatar)
  values (v_user, v_username, 0, v_avatar)
  on conflict (user_id) where user_id is not null
  do update set
    username = excluded.username,
    avatar = excluded.avatar;
  -- Deliberately never update score from client arguments.
end;
$function$;

revoke all on function public.save_my_score(text, integer, text) from public, anon;
grant execute on function public.save_my_score(text, integer, text) to authenticated;
