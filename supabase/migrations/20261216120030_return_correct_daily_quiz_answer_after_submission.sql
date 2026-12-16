create or replace function private.submit_daily_quiz_answer(p_question_key text,p_selected_index integer)
returns jsonb language plpgsql security definer set search_path=''
as $function$
declare
 v_user uuid:=auth.uid(); v_today date:=(now() at time zone 'utc')::date;
 v_session public.daily_quiz_sessions%rowtype; v_expected_key text;
 v_correct_index integer; v_options jsonb; v_correct_answer text; v_explanation text;
 v_is_correct boolean; v_new_score integer; v_completed boolean; v_passed boolean;
 v_reward integer:=0; v_tx_id bigint; v_balance integer;
begin
 if v_user is null then raise exception 'ابتدا وارد حساب شو.'; end if;
 if p_selected_index is null or p_selected_index not between 0 and 2 then raise exception 'گزینه انتخاب‌شده معتبر نیست.'; end if;
 select * into v_session from public.daily_quiz_sessions where user_id=v_user and quiz_date=v_today for update;
 if not found then raise exception 'آزمون امروز را ابتدا بارگذاری کن.'; end if;
 if exists(select 1 from public.daily_quiz_answers where user_id=v_user and quiz_date=v_today and question_key=p_question_key) then
  return jsonb_build_object('success',false,'already_answered',true,'current_index',v_session.current_index,'score',v_session.score,'completed',v_session.completed,'passed',v_session.passed,'coin_reward',v_session.coin_reward);
 end if;
 if v_session.completed or v_session.current_index>=3 then
  return jsonb_build_object('success',false,'completed',true,'score',v_session.score,'passed',v_session.passed,'coin_reward',v_session.coin_reward);
 end if;
 v_expected_key:=v_session.question_keys[v_session.current_index+1];
 if p_question_key is distinct from v_expected_key then raise exception 'ترتیب سؤال‌ها معتبر نیست؛ آزمون را دوباره بارگذاری کن.'; end if;
 select correct_index,options,explanation into v_correct_index,v_options,v_explanation from public.daily_quiz_questions where question_key=v_expected_key and is_active;
 if not found then raise exception 'سؤال در دسترس نیست.'; end if;
 v_correct_answer:=v_options->>v_correct_index;
 v_is_correct:=(p_selected_index=v_correct_index);
 insert into public.daily_quiz_answers(user_id,quiz_date,question_key,selected_index,is_correct) values(v_user,v_today,v_expected_key,p_selected_index,v_is_correct);
 v_new_score:=v_session.score+case when v_is_correct then 1 else 0 end;
 v_completed:=(v_session.current_index=2); v_passed:=v_completed and v_new_score>=2;
 update public.daily_quiz_sessions set current_index=current_index+1,score=v_new_score,completed=v_completed,passed=v_passed,completed_at=case when v_completed then now() else null end where user_id=v_user and quiz_date=v_today;
 if v_passed then
  insert into public.coin_wallets(user_id) values(v_user) on conflict(user_id) do nothing;
  insert into public.coin_transactions(user_id,amount,transaction_type,reason,reference_key) values(v_user,10,'reward','پاداش قبولی آزمون روزانه','reward:daily_quiz:'||v_today::text) on conflict(user_id,reference_key) do nothing returning id into v_tx_id;
  if v_tx_id is not null then
   update public.coin_wallets set balance=balance+10,updated_at=now() where user_id=v_user returning balance into v_balance;
   v_reward:=10;
  end if;
  update public.daily_quiz_sessions set coin_reward=v_reward where user_id=v_user and quiz_date=v_today;
 end if;
 return jsonb_build_object('success',true,'is_correct',v_is_correct,'correct_answer',v_correct_answer,'explanation',v_explanation,'score',v_new_score,'current_index',v_session.current_index+1,'completed',v_completed,'passed',v_passed,'coin_reward',v_reward);
end;
$function$;
revoke all on function private.submit_daily_quiz_answer(text,integer) from public,anon,authenticated;
