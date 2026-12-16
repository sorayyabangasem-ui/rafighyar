-- Keep the exposed RPC wrappers as SECURITY INVOKER.
-- The underlying private functions remain SECURITY DEFINER and validate auth.uid(),
-- while only authenticated users can execute either public wrapper.
grant execute on function private.get_daily_quiz() to authenticated;
grant execute on function private.submit_daily_quiz_answer(text, integer) to authenticated;

alter function public.get_daily_quiz() security invoker;
alter function public.submit_daily_quiz_answer(text, integer) security invoker;

revoke all on function public.get_daily_quiz() from public, anon;
revoke all on function public.submit_daily_quiz_answer(text, integer) from public, anon;
grant execute on function public.get_daily_quiz() to authenticated;
grant execute on function public.submit_daily_quiz_answer(text, integer) to authenticated;
