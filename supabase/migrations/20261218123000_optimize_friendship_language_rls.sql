-- Performance-only RLS rewrite. Access semantics remain unchanged.
drop policy if exists "Users can view their own friendships" on public.friendships;
create policy "Users can view their own friendships" on public.friendships
 for select to authenticated using ((select auth.uid()) = user_id);

drop policy if exists "Users can insert their own language profile" on public.language_profiles;
create policy "Users can insert their own language profile" on public.language_profiles
 for insert to authenticated with check ((select auth.uid()) = user_id);

drop policy if exists "Users can read their own language profile" on public.language_profiles;
create policy "Users can read their own language profile" on public.language_profiles
 for select to authenticated using ((select auth.uid()) = user_id);

drop policy if exists "Users can update their own language profile" on public.language_profiles;
create policy "Users can update their own language profile" on public.language_profiles
 for update to authenticated using ((select auth.uid()) = user_id) with check ((select auth.uid()) = user_id);
