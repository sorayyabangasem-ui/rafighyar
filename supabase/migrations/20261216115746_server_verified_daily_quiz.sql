
create table if not exists public.daily_quiz_questions (
 question_key text primary key, topic text not null, prompt text not null,
 options jsonb not null check(jsonb_typeof(options)='array' and jsonb_array_length(options)=3),
 correct_index smallint not null check(correct_index between 0 and 2),
 explanation text not null, is_active boolean not null default true
);
alter table public.daily_quiz_questions enable row level security;
revoke all on public.daily_quiz_questions from public,anon,authenticated;

insert into public.daily_quiz_questions(question_key,topic,prompt,options,correct_index,explanation) values
('q01','منطق و الگو','کدام عدد ادامه دنباله است؟ ۳، ۶، ۱۲، ۲۴، ؟','["۳۰","۳۶","۴۸"]',2,'هر عدد دو برابر عدد قبلی است؛ ۲۴ × ۲ = ۴۸.'),
('q02','واژگان انگلیسی','واژهٔ reliable به چه معناست؟','["قابل اعتماد","گران‌قیمت","فراموش‌شده"]',0,'Reliable یعنی قابل اعتماد یا مطمئن.'),
('q03','ترکی استانبولی','عبارت «Geçmiş olsun» معمولاً در چه موقعیتی گفته می‌شود؟','["هنگام خداحافظی","برای آرزوی سلامتی به فرد بیمار","هنگام معرفی خود"]',1,'این عبارت برای آرزوی بهبودی و سلامتی به کار می‌رود.'),
('q04','دستور زبان انگلیسی','جمله را کامل کن: She ___ to work every day.','["go","goes","going"]',1,'در زمان حال ساده، برای فاعل سوم‌شخص مفرد به فعل s اضافه می‌شود.'),
('q05','واژگان ترکی','معنی «Yarın» چیست؟','["دیروز","امروز","فردا"]',2,'Yarın در ترکی به معنی فردا است.'),
('q06','محاسبه ذهنی','حاصل ۷ × ۸ کدام است؟','["۵۴","۵۶","۶۴"]',1,'۷ ضربدر ۸ برابر ۵۶ است.'),
('q07','واژگان انگلیسی','معنی فعل improve چیست؟','["بهبود دادن","پنهان کردن","مقایسه کردن"]',0,'Improve یعنی بهتر کردن یا پیشرفت کردن.'),
('q08','ترکی روزمره','عبارت «Müsait misiniz?» چه مفهومی دارد؟','["کجا زندگی می‌کنید؟","آیا وقت دارید؟","چند سال دارید؟"]',1,'این عبارت مؤدبانه برای پرسیدن «آیا وقت دارید؟» به کار می‌رود.'),
('q09','محاسبه ذهنی','اگر ۴ دفتر هرکدام ۱۵ لیر باشند، مجموع قیمت چقدر است؟','["۴۵ لیر","۵۵ لیر","۶۰ لیر"]',2,'۴ × ۱۵ برابر ۶۰ لیر است.'),
('q10','واژگان انگلیسی','کدام واژه نزدیک‌ترین معنی را به careful دارد؟','["دقیق و محتاط","عصبانی","خسته"]',0,'Careful به معنی مراقب، دقیق یا محتاط است.'),
('q11','ترکی استانبولی','«Teşekkür ederim» یعنی چه؟','["متأسفم","ممنونم","لطفاً"]',1,'Teşekkür ederim یعنی متشکرم.'),
('q12','منطق','کدام گزینه با بقیه متفاوت است؟','["سیب","هویج","موز"]',1,'هویج سبزی ریشه‌ای است؛ سیب و موز میوه‌اند.')
on conflict(question_key) do nothing;

create table if not exists public.daily_quiz_sessions (
 user_id uuid not null references auth.users(id) on delete cascade,
 quiz_date date not null, question_keys text[] not null,
 current_index smallint not null default 0 check(current_index between 0 and 3),
 score smallint not null default 0 check(score between 0 and 3),
 completed boolean not null default false, passed boolean not null default false,
 coin_reward integer not null default 0 check(coin_reward>=0),
 created_at timestamptz not null default now(), completed_at timestamptz,
 primary key(user_id,quiz_date)
);
alter table public.daily_quiz_sessions enable row level security;
revoke all on public.daily_quiz_sessions from public,anon,authenticated;

create table if not exists public.daily_quiz_answers (
 user_id uuid not null, quiz_date date not null,
 question_key text not null references public.daily_quiz_questions(question_key),
 selected_index smallint not null check(selected_index between 0 and 2),
 is_correct boolean not null, answered_at timestamptz not null default now(),
 primary key(user_id,quiz_date,question_key),
 foreign key(user_id,quiz_date) references public.daily_quiz_sessions(user_id,quiz_date) on delete cascade
);
alter table public.daily_quiz_answers enable row level security;
revoke all on public.daily_quiz_answers from public,anon,authenticated;

create or replace function private.get_daily_quiz()
returns jsonb language plpgsql security definer set search_path=''
as $function$
declare
 v_user uuid:=auth.uid(); v_today date:=(now() at time zone 'utc')::date;
 v_offset integer; v_keys text[]; v_session public.daily_quiz_sessions%rowtype; v_questions jsonb;
begin
 if v_user is null then raise exception 'ابتدا وارد حساب شو.'; end if;
 v_offset:=(pg_catalog.abs(pg_catalog.hashtext(v_user::text||':'||v_today::text)::bigint)%12)::integer;
 select array_agg('q'||lpad((((v_offset+g.n)%12)+1)::text,2,'0') order by g.n) into v_keys
 from generate_series(0,2) as g(n);
 insert into public.daily_quiz_sessions(user_id,quiz_date,question_keys)
 values(v_user,v_today,v_keys) on conflict(user_id,quiz_date) do nothing;
 select * into v_session from public.daily_quiz_sessions where user_id=v_user and quiz_date=v_today;
 select jsonb_agg(jsonb_build_object('question_key',q.question_key,'topic',q.topic,'prompt',q.prompt,'options',q.options) order by x.ordinality)
 into v_questions
 from unnest(v_session.question_keys) with ordinality as x(question_key,ordinality)
 join public.daily_quiz_questions q on q.question_key=x.question_key and q.is_active;
 return jsonb_build_object('success',true,'quiz_date',v_today,'current_index',v_session.current_index,
  'score',v_session.score,'completed',v_session.completed,'passed',v_session.passed,
  'coin_reward',v_session.coin_reward,'questions',coalesce(v_questions,'[]'::jsonb));
end;
$function$;

create or replace function private.submit_daily_quiz_answer(p_question_key text,p_selected_index integer)
returns jsonb language plpgsql security definer set search_path=''
as $function$
declare
 v_user uuid:=auth.uid(); v_today date:=(now() at time zone 'utc')::date;
 v_session public.daily_quiz_sessions%rowtype; v_expected_key text;
 v_correct_index integer; v_explanation text; v_is_correct boolean;
 v_new_score integer; v_completed boolean; v_passed boolean;
 v_reward integer:=0; v_tx_id bigint; v_balance integer;
begin
 if v_user is null then raise exception 'ابتدا وارد حساب شو.'; end if;
 if p_selected_index is null or p_selected_index not between 0 and 2 then raise exception 'گزینه انتخاب‌شده معتبر نیست.'; end if;
 select * into v_session from public.daily_quiz_sessions
 where user_id=v_user and quiz_date=v_today for update;
 if not found then raise exception 'آزمون امروز را ابتدا بارگذاری کن.'; end if;
 if exists(select 1 from public.daily_quiz_answers where user_id=v_user and quiz_date=v_today and question_key=p_question_key) then
  return jsonb_build_object('success',false,'already_answered',true,'current_index',v_session.current_index,
   'score',v_session.score,'completed',v_session.completed,'passed',v_session.passed,'coin_reward',v_session.coin_reward);
 end if;
 if v_session.completed or v_session.current_index>=3 then
  return jsonb_build_object('success',false,'completed',true,'score',v_session.score,'passed',v_session.passed,'coin_reward',v_session.coin_reward);
 end if;
 v_expected_key:=v_session.question_keys[v_session.current_index+1];
 if p_question_key is distinct from v_expected_key then raise exception 'ترتیب سؤال‌ها معتبر نیست؛ آزمون را دوباره بارگذاری کن.'; end if;
 select correct_index,explanation into v_correct_index,v_explanation
 from public.daily_quiz_questions where question_key=v_expected_key and is_active;
 if not found then raise exception 'سؤال در دسترس نیست.'; end if;
 v_is_correct:=(p_selected_index=v_correct_index);
 insert into public.daily_quiz_answers(user_id,quiz_date,question_key,selected_index,is_correct)
 values(v_user,v_today,v_expected_key,p_selected_index,v_is_correct);
 v_new_score:=v_session.score+case when v_is_correct then 1 else 0 end;
 v_completed:=(v_session.current_index=2); v_passed:=v_completed and v_new_score>=2;
 update public.daily_quiz_sessions set current_index=current_index+1,score=v_new_score,
  completed=v_completed,passed=v_passed,completed_at=case when v_completed then now() else null end
 where user_id=v_user and quiz_date=v_today;
 if v_passed then
  insert into public.coin_wallets(user_id) values(v_user) on conflict(user_id) do nothing;
  insert into public.coin_transactions(user_id,amount,transaction_type,reason,reference_key)
  values(v_user,10,'reward','پاداش قبولی آزمون روزانه','reward:daily_quiz:'||v_today::text)
  on conflict(user_id,reference_key) do nothing returning id into v_tx_id;
  if v_tx_id is not null then
   update public.coin_wallets set balance=balance+10,updated_at=now()
   where user_id=v_user returning balance into v_balance;
   v_reward:=10;
  end if;
  update public.daily_quiz_sessions set coin_reward=v_reward where user_id=v_user and quiz_date=v_today;
 end if;
 return jsonb_build_object('success',true,'is_correct',v_is_correct,'explanation',v_explanation,
  'score',v_new_score,'current_index',v_session.current_index+1,'completed',v_completed,
  'passed',v_passed,'coin_reward',v_reward);
end;
$function$;

create or replace function public.get_daily_quiz()
returns jsonb language sql security definer set search_path=''
as $function$ select private.get_daily_quiz(); $function$;
create or replace function public.submit_daily_quiz_answer(p_question_key text,p_selected_index integer)
returns jsonb language sql security definer set search_path=''
as $function$ select private.submit_daily_quiz_answer(p_question_key,p_selected_index); $function$;

revoke all on function private.get_daily_quiz() from public,anon,authenticated;
revoke all on function private.submit_daily_quiz_answer(text,integer) from public,anon,authenticated;
revoke all on function public.get_daily_quiz() from public,anon;
revoke all on function public.submit_daily_quiz_answer(text,integer) from public,anon;
grant execute on function public.get_daily_quiz() to authenticated;
grant execute on function public.submit_daily_quiz_answer(text,integer) to authenticated;
