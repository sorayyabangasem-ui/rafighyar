create table if not exists public.supported_countries (
  country_code text primary key check (country_code ~ '^[A-Z]{2}$'),
  country_name text not null,
  is_active boolean not null default true,
  created_at timestamptz not null default now()
);

create table if not exists public.supported_languages (
  language_code text primary key check (language_code ~ '^[a-z]{2}(-[A-Z]{2})?$'),
  native_name text not null,
  direction text not null default 'ltr' check (direction in ('ltr','rtl')),
  is_active boolean not null default true,
  created_at timestamptz not null default now()
);

create table if not exists public.country_languages (
  country_code text not null references public.supported_countries(country_code) on delete restrict,
  language_code text not null references public.supported_languages(language_code) on delete restrict,
  is_default boolean not null default false,
  is_enabled boolean not null default true,
  primary key (country_code, language_code)
);
create unique index if not exists country_languages_one_default
  on public.country_languages(country_code) where is_default and is_enabled;

create table if not exists public.user_preferences (
  user_id uuid primary key references auth.users(id) on delete cascade,
  country_code text references public.supported_countries(country_code),
  app_language_code text references public.supported_languages(language_code),
  learning_language_code text references public.supported_languages(language_code),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.knowledge_categories (
  id uuid primary key default gen_random_uuid(),
  country_code text references public.supported_countries(country_code),
  category_key text not null check (length(category_key) between 2 and 80),
  sort_order integer not null default 0,
  is_active boolean not null default true,
  created_at timestamptz not null default now()
);
create unique index if not exists knowledge_categories_scope_key
  on public.knowledge_categories(coalesce(country_code, 'GLOBAL'), category_key);

create table if not exists public.knowledge_questions (
  id uuid primary key default gen_random_uuid(),
  country_code text references public.supported_countries(country_code),
  category_id uuid not null references public.knowledge_categories(id) on delete restrict,
  difficulty smallint not null check (difficulty between 1 and 5),
  status text not null default 'draft' check (status in ('draft','review','approved','rejected')),
  source_note text not null,
  author_user_id uuid references auth.users(id) on delete set null,
  reviewed_at timestamptz,
  created_at timestamptz not null default now(),
  check (length(trim(source_note)) >= 4)
);

create table if not exists public.knowledge_question_translations (
  question_id uuid not null references public.knowledge_questions(id) on delete cascade,
  language_code text not null references public.supported_languages(language_code) on delete restrict,
  question_text text not null,
  option_a text not null,
  option_b text not null,
  option_c text not null,
  option_d text not null,
  correct_option char(1) not null check (correct_option in ('A','B','C','D')),
  explanation text not null,
  primary key (question_id, language_code),
  check (length(trim(question_text)) >= 8),
  check (length(trim(option_a)) > 0 and length(trim(option_b)) > 0 and length(trim(option_c)) > 0 and length(trim(option_d)) > 0),
  check (length(trim(explanation)) >= 8)
);
create index if not exists knowledge_questions_feed_idx
  on public.knowledge_questions(country_code, status, difficulty, category_id);

alter table public.supported_countries enable row level security;
alter table public.supported_languages enable row level security;
alter table public.country_languages enable row level security;
alter table public.user_preferences enable row level security;
alter table public.knowledge_categories enable row level security;
alter table public.knowledge_questions enable row level security;
alter table public.knowledge_question_translations enable row level security;

create policy "Active countries are readable" on public.supported_countries for select to anon, authenticated using (is_active);
create policy "Active languages are readable" on public.supported_languages for select to anon, authenticated using (is_active);
create policy "Enabled country languages are readable" on public.country_languages for select to anon, authenticated using (is_enabled);
create policy "Users read own preferences" on public.user_preferences for select to authenticated using ((select auth.uid()) = user_id);
create policy "Users insert own preferences" on public.user_preferences for insert to authenticated with check ((select auth.uid()) = user_id);
create policy "Users update own preferences" on public.user_preferences for update to authenticated using ((select auth.uid()) = user_id) with check ((select auth.uid()) = user_id);
create policy "Active knowledge categories are readable" on public.knowledge_categories for select to anon, authenticated using (is_active);
create policy "Approved knowledge questions are readable" on public.knowledge_questions for select to anon, authenticated using (status = 'approved');
create policy "Translations of approved questions are readable" on public.knowledge_question_translations for select to anon, authenticated using (
  exists (select 1 from public.knowledge_questions q where q.id = question_id and q.status = 'approved')
);

grant select on public.supported_countries, public.supported_languages, public.country_languages, public.knowledge_categories, public.knowledge_questions, public.knowledge_question_translations to anon, authenticated;
grant select, insert, update on public.user_preferences to authenticated;

insert into public.supported_countries(country_code,country_name) values
 ('IR','Iran'),('TR','Türkiye'),('GB','United Kingdom'),('DE','Germany')
on conflict(country_code) do update set country_name=excluded.country_name;
insert into public.supported_languages(language_code,native_name,direction) values
 ('fa','فارسی','rtl'),('tr','Türkçe','ltr'),('en','English','ltr')
on conflict(language_code) do update set native_name=excluded.native_name,direction=excluded.direction;
insert into public.country_languages(country_code,language_code,is_default,is_enabled) values
 ('IR','fa',true,true),('IR','en',false,true),('TR','tr',true,true),('TR','en',false,true),
 ('GB','en',true,true),('DE','en',false,true)
on conflict(country_code,language_code) do update set is_default=excluded.is_default,is_enabled=excluded.is_enabled;
insert into public.knowledge_categories(country_code,category_key,sort_order) values
 (null,'world',0),(null,'science',10),(null,'sports',20),(null,'arts',30),
 ('IR','history',10),('IR','geography',20),('IR','culture',30),
 ('TR','history',10),('TR','geography',20),('TR','culture',30),
 ('GB','history',10),('GB','geography',20),('DE','history',10),('DE','geography',20)
on conflict do nothing;
