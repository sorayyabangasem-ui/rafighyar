(()=> {
 const $=id=>document.getElementById(id);
 const root=$('ryCompetitionPreview'); if(!root)return;
 const status=$('ryCompetitionStatus'),setup=root.querySelector('.ry-game-setup'),game=$('ryCompetitionGame'),result=$('ryCompetitionResult');
 let runId=null,question=null,locked=false,currentMode='ranked';
 const say=(m,bad=false)=>{status.textContent=m;status.style.background=bad?'#fff0ef':'#f3f5ff';status.style.color=bad?'#a23b35':'#555b78';};
 const client=()=>typeof supabaseClient!=='undefined'?supabaseClient:window.supabaseClient;
 const rpc=async(name,args={})=>{const c=client();if(!c)throw new Error('اتصال پایگاه داده آماده نیست.');const {data,error}=await c.rpc(name,args);if(error)throw error;return data;};
 const el=(tag,cls,txt)=>{const n=document.createElement(tag);if(cls)n.className=cls;if(txt!==undefined)n.textContent=txt;return n;};
 const labels={all:'ترکیبی',science:'علم و فناوری',geography:'جغرافیا و جهان',history:'تاریخ',culture:'فرهنگ و هنر',general:'اطلاعات عمومی'};
 const refreshLeague=async targetId='ryCompetitionLeagueBoard',period='weekly'=> {
  const box=$(targetId);if(!box)return;box.replaceChildren(el('p','lang-muted','در حال دریافت رتبه‌ها...'));
  try{
   const rows=await rpc('ry_game_leaderboard',{p_period:period});box.replaceChildren();
   if(!rows?.length){box.append(el('p','lang-muted','هنوز امتیاز رتبه‌بندی ثبت نشده است. اولین نفر باش!'));return;}
   rows.slice(0,10).forEach(r=>{const line=el('div','ry-competition-rank'+(r.is_me?' me':''));line.append(el('span','',r.rank_no+' · '+r.user_name+(r.is_me?' (شما)':'')),el('b','',r.total_score+' امتیاز'));box.append(line);});
  }catch(e){box.replaceChildren(el('p','lang-muted','جدول رتبه‌بندی بارگذاری نشد: '+e.message));}
 };
 const showQuestion=async()=>{
  locked=false;$('ryCompetitionFeedback').hidden=true;$('ryCompetitionNext').hidden=true;
  const q=await rpc('ry_game_next_question',{p_run_id:runId});
  if(q.finished){await finish(q);return;}
  question=q;$('ryCompetitionQuestion').textContent=q.question_text;
  $('ryCompetitionProgress').textContent='پرسش '+q.question_order+' از '+q.total;
  $('ryCompetitionScore').textContent='امتیاز: '+(q.score||0);
  $('ryCompetitionProgressBar').style.width=Math.round(((q.question_order-1)/q.total)*100)+'%';
  $('ryGameTopicPill').textContent=labels[q.topic_key]||'چالش دانش';
  const options=$('ryCompetitionOptions');options.replaceChildren();
  (q.options||[]).forEach((label,i)=>{const b=el('button','',String(i+1)+' ـ '+label);b.type='button';b.addEventListener('click',()=>submit(i,b));options.append(b);});
 };
 const submit=async(index,button)=>{
  if(locked)return;locked=true;[...$('ryCompetitionOptions').children].forEach(b=>b.disabled=true);
  try{
   const a=await rpc('ry_game_submit_answer',{p_run_id:runId,p_question_id:question.id,p_selected_option:index});
   $('ryCompetitionScore').textContent='امتیاز: '+a.score;
   $('ryCompetitionProgressBar').style.width=Math.round((a.answered_count/a.total)*100)+'%';
   const fb=$('ryCompetitionFeedback');fb.hidden=false;
   fb.textContent=(a.correct?'✅ درست بود! ':'❌ پاسخ درست نبود. ')+(a.explanation||'')+' | امتیاز: '+a.score;
   button.style.borderColor=a.correct?'#20a58f':'#d98b83';
   const next=$('ryCompetitionNext');next.textContent=a.finished?'دیدن نتیجه نهایی 🏆':'سؤال بعدی ←';next.hidden=false;
   next.onclick=()=>a.finished?finish(a):showQuestion();
   if(a.finished)next.focus();
  }catch(e){locked=false;[...$('ryCompetitionOptions').children].forEach(b=>b.disabled=false);say('ثبت پاسخ ناموفق بود: '+e.message,true);}
 };
 const finish=async data=>{
  game.hidden=true;setup.hidden=true;result.hidden=false;
  $('ryCompetitionFinalScore').textContent='امتیاز نهایی شما: '+(data.score||0);
  const stats=$('ryGameResultStats');stats.replaceChildren();
  [[data.score||0,'امتیاز'],[data.correct_count||0,'پاسخ درست'],[Math.round(100*(data.correct_count||0)/Math.max(1,data.total||10))+'٪','دقت پاسخ']].forEach(([v,l])=>{const d=el('div');d.append(el('b','',String(v)),el('small','',l));stats.append(d);});
  await refreshLeague('ryCompetitionLeaderboard');
  if(currentMode==='practice')$('ryCompetitionFinalScore').textContent+=' · حالت تمرینی؛ در رتبه‌بندی حساب نمی‌شود.';
 };
 const start=async()=>{
  const btn=$('ryGameStart');btn.disabled=true;btn.textContent='در حال آماده‌سازی...';
  try{
   const topic=$('ryGameTopic').value,country=$('ryGameCountry').value||null,language=$('ryGameLanguage').value,limit=Number($('ryGameLength').value);
   currentMode=$('ryGameMode').value;
   if((topic!=='all'||country)&&limit>10)throw new Error('برای دسته یا کشور انتخابی فعلاً مسابقه ۱۰ سؤالی در دسترس است.');
   const data=await rpc('ry_game_start',{p_mode:currentMode,p_topic_key:topic,p_country_code:country,p_language_code:language,p_question_limit:limit});
   runId=data.run_id;setup.hidden=true;result.hidden=true;game.hidden=false;$('ryCompetitionScore').textContent='امتیاز: ۰';say('مسابقه شروع شد؛ موفق باشی!');
   await showQuestion();
  }catch(e){say('شروع مسابقه انجام نشد: '+e.message,true);}
  finally{btn.disabled=false;btn.textContent='شروع رقابت 🚀';}
 };
 const back=()=>{result.hidden=true;game.hidden=true;setup.hidden=false;runId=null;say('یک چالش تازه انتخاب کن.');refreshLeague();};
 $('ryGameStart')?.addEventListener('click',start);
 $('ryCompetitionBack')?.addEventListener('click',back);
 $('ryCompetitionRefresh')?.addEventListener('click',()=>refreshLeague());
 $('ryGameTopic')?.addEventListener('change',()=>{if($('ryGameTopic').value!=='all')$('ryGameLength').value='10';});
 $('ryGameCountry')?.addEventListener('change',()=>{if($('ryGameCountry').value)$('ryGameLength').value='10';});
 refreshLeague();
})();