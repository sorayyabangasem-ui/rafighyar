-- RafiqYar: English learning profile
-- Run once in Supabase SQL Editor.
create table if not exists public.language_profiles (
  user_id uuid primary key references auth.users(id) on delete cascade,
  level text not null default 'A0'
    check (level in ('A0','A1','A2','B1','B2','C1')),
  xp integer not null default 0 check (xp >= 0),
  lesson_index integer not null default 0 check (lesson_index >= 0),
  assessment_completed boolean not null default false,
  assessment_score integer not null default 0 check (assessment_score >= 0),
  updated_at timestamptz not null default now()
);

alter table public.language_profiles enable row level security;

grant select, insert, update on public.language_profiles to authenticated;

do $$
begin
  if not exists (
    select 1 from pg_policies
    where schemaname = 'public'
      and tablename = 'language_profiles'
      and policyname = 'Users can read their own language profile'
  ) then
    create policy "Users can read their own language profile"
      on public.language_profiles for select
      to authenticated
      using (auth.uid() = user_id);
  end if;

  if not exists (
    select 1 from pg_policies
    where schemaname = 'public'
      and tablename = 'language_profiles'
      and policyname = 'Users can create their own language profile'
  ) then
    create policy "Users can create their own language profile"
      on public.language_profiles for insert
      to authenticated
      with check (auth.uid() = user_id);
  end if;

  if not exists (
    select 1 from pg_policies
    where schemaname = 'public'
      and tablename = 'language_profiles'
      and policyname = 'Users can update their own language profile'
  ) then
    create policy "Users can update their own language profile"
      on public.language_profiles for update
      to authenticated
      using (auth.uid() = user_id)
      with check (auth.uid() = user_id);
  end if;
end
$$;
