(()=> {
 const $=id=>document.getElementById(id);
 const root=$('ryCompetitionPreview'); if(!root)return;
 const status=$('ryCompetitionStatus'),soloSetup=root.querySelector('.ry-game-setup:not(.ry-duel-setup)'),duelSetup=$('ryDuelSetup'),game=$('ryCompetitionGame'),result=$('ryCompetitionResult');
 let runId=null,duelId=null,question=null,locked=false,currentMode='ranked',duelPoll=null,duelOpponent='رقیب',duelMyFinished=false;
 const say=(m,bad=false)=>{status.textContent=m;status.style.background=bad?'#fff0ef':'#f3f5ff';status.style.color=bad?'#a23b35':'#555b78';};
 const client=()=>typeof supabaseClient!=='undefined'?supabaseClient:window.supabaseClient;
 const rpc=async(name,args={})=>{const c=client();if(!c)throw new Error('اتصال پایگاه داده آماده نیست.');const {data,error}=await c.rpc(name,args);if(error)throw error;return data;};
 const el=(tag,cls,txt)=>{const n=document.createElement(tag);if(cls)n.className=cls;if(txt!==undefined)n.textContent=txt;return n;};
 const labels={all:'ترکیبی',science:'علم و فناوری',geography:'جغرافیا و جهان',history:'تاریخ',culture:'فرهنگ و هنر',general:'اطلاعات عمومی'};
 const stopPoll=()=>{if(duelPoll){clearInterval(duelPoll);duelPoll=null;}};
 const refreshLeague=async(targetId='ryCompetitionLeagueBoard',period='weekly')=>{
  const box=$(targetId);if(!box)return;box.replaceChildren(el('p','lang-muted','در حال دریافت رتبه‌ها...'));
  try{const rows=await rpc('ry_game_leaderboard',{p_period:period});box.replaceChildren();
   if(!rows?.length){box.append(el('p','lang-muted','هنوز امتیاز رتبه‌بندی ثبت نشده است. اولین نفر باش!'));return;}
   rows.slice(0,10).forEach(r=>{const line=el('div','ry-competition-rank'+(r.is_me?' me':''));line.append(el('span','',r.rank_no+' · '+r.user_name+(r.is_me?' (شما)':'')),el('b','',r.total_score+' امتیاز'));box.append(line);});
  }catch(e){box.replaceChildren(el('p','lang-muted','جدول رتبه‌بندی بارگذاری نشد: '+e.message));}
 };
 const renderOptions=(q,submitFn)=>{
  question=q;$('ryCompetitionQuestion').textContent=q.question_text;
  $('ryCompetitionProgress').textContent='پرسش '+q.question_order+' از '+q.total;
  $('ryCompetitionScore').textContent='امتیاز: '+(q.score||0);
  $('ryCompetitionProgressBar').style.width=Math.round(((q.question_order-1)/q.total)*100)+'%';
  $('ryGameTopicPill').textContent=labels[q.topic_key]||'چالش دانش';
  const options=$('ryCompetitionOptions');options.replaceChildren();
  (q.options||[]).forEach((label,i)=>{const b=el('button','',String(i+1)+' ـ '+label);b.type='button';b.addEventListener('click',()=>submitFn(i,b));options.append(b);});
 };
 const showQuestion=async()=>{
  locked=false;$('ryCompetitionFeedback').hidden=true;$('ryCompetitionNext').hidden=true;
  const q=await rpc('ry_game_next_question',{p_run_id:runId});
  if(q.finished){await finishSolo(q);return;}
  renderOptions(q,submitSolo);
 };
 const submitSolo=async(index,button)=>{
  if(locked)return;locked=true;[...$('ryCompetitionOptions').children].forEach(b=>b.disabled=true);
  try{const a=await rpc('ry_game_submit_answer',{p_run_id:runId,p_question_id:question.id,p_selected_option:index});
   $('ryCompetitionScore').textContent='امتیاز: '+a.score;$('ryCompetitionProgressBar').style.width=Math.round((a.answered_count/a.total)*100)+'%';
   const fb=$('ryCompetitionFeedback');fb.hidden=false;fb.textContent=(a.correct?'✅ درست بود! ':'❌ پاسخ درست نبود. ')+(a.explanation||'')+' | امتیاز: '+a.score;
   button.style.borderColor=a.correct?'#20a58f':'#d98b83';
   const next=$('ryCompetitionNext');next.textContent=a.finished?'دیدن نتیجه نهایی 🏆':'سؤال بعدی ←';next.hidden=false;next.onclick=()=>a.finished?finishSolo(a):showQuestion();
  }catch(e){locked=false;[...$('ryCompetitionOptions').children].forEach(b=>b.disabled=false);say('ثبت پاسخ ناموفق بود: '+e.message,true);}
 };
 const finishSolo=async data=>{
  stopPoll();game.hidden=true;result.hidden=false;soloSetup.hidden=true;duelSetup.hidden=true;
  $('ryCompetitionFinalScore').textContent='امتیاز نهایی شما: '+(data.score||0);
  const stats=$('ryGameResultStats');stats.replaceChildren();
  [[data.score||0,'امتیاز'],[data.correct_count||0,'پاسخ درست'],[Math.round(100*(data.correct_count||0)/Math.max(1,data.total||10))+'٪','دقت پاسخ']].forEach(([v,l])=>{const d=el('div');d.append(el('b','',String(v)),el('small','',l));stats.append(d);});
  await refreshLeague('ryCompetitionLeaderboard');
  if(currentMode==='practice')$('ryCompetitionFinalScore').textContent+=' · تمرینی؛ در رتبه‌بندی حساب نمی‌شود.';
 };
 const startSolo=async()=>{
  const btn=$('ryGameStart');btn.disabled=true;btn.textContent='در حال آماده‌سازی...';
  try{const topic=$('ryGameTopic').value,country=$('ryGameCountry').value||null,language=$('ryGameLanguage').value,limit=Number($('ryGameLength').value);
   currentMode=$('ryGameMode').value;
   if((topic!=='all'||country)&&limit>10)throw new Error('برای دسته یا کشور انتخابی فعلاً مسابقه ۱۰ سؤالی در دسترس است.');
   const data=await rpc('ry_game_start',{p_mode:currentMode,p_topic_key:topic,p_country_code:country,p_language_code:language,p_question_limit:limit});
   runId=data.run_id;soloSetup.hidden=true;duelSetup.hidden=true;result.hidden=true;game.hidden=false;$('ryDuelScoreLine').hidden=true;$('ryCompetitionScore').textContent='امتیاز: ۰';say('مسابقه شروع شد؛ موفق باشی!');await showQuestion();
  }catch(e){say('شروع مسابقه انجام نشد: '+e.message,true);}
  finally{btn.disabled=false;btn.textContent='شروع رقابت 🚀';}
 };
 const duelStatus=async()=>{
  const d=await rpc('ry_game_duel_status',{p_duel_id:duelId});
  duelOpponent=d.opponent_name||'رقیب';
  $('ryDuelWaitStatus').textContent=d.status==='waiting'?'هنوز حریفی پیدا نشده؛ در صف جستجو هستی.':'حریف پیدا شد: '+duelOpponent;
  if(d.status==='active'&&!game.dataset.duelStarted){game.dataset.duelStarted='1';duelSetup.hidden=true;soloSetup.hidden=true;game.hidden=false;result.hidden=true;say('رقیب پیدا شد: '+duelOpponent+' · شروع کن!');$('ryDuelScoreLine').hidden=false;await showDuelQuestion();}
  if(game.dataset.duelStarted){$('ryDuelScoreLine').textContent='شما: '+d.my_score+' امتیاز  |  '+duelOpponent+': '+d.opponent_score+' امتیاز';}
  if(d.status==='completed'){stopPoll();await finishDuel(d);}
  else if(d.my_finished){duelMyFinished=true;say('پاسخ‌های تو ثبت شد؛ منتظر پایان بازی حریف هستیم.');}
  return d;
 };
 const showDuelQuestion=async()=>{
  locked=false;$('ryCompetitionFeedback').hidden=true;$('ryCompetitionNext').hidden=true;
  const q=await rpc('ry_game_duel_next_question',{p_duel_id:duelId});
  if(q.finished){duelMyFinished=true;say('همه پاسخ‌ها ثبت شد؛ منتظر حریف هستیم.');$('ryCompetitionQuestion').textContent='تو مسابقه را تمام کردی!';$('ryCompetitionOptions').replaceChildren();$('ryCompetitionNext').textContent='بررسی نتیجه حریف';$('ryCompetitionNext').hidden=false;$('ryCompetitionNext').onclick=duelStatus;await duelStatus();return;}
  renderOptions(q,submitDuel);
  await duelStatus();
 };
 const submitDuel=async(index,button)=>{
  if(locked)return;locked=true;[...$('ryCompetitionOptions').children].forEach(b=>b.disabled=true);
  try{const a=await rpc('ry_game_duel_submit_answer',{p_duel_id:duelId,p_question_id:question.id,p_selected_option:index});
   $('ryCompetitionScore').textContent='امتیاز: '+a.my_score;$('ryCompetitionProgressBar').style.width=Math.round((a.my_answered/a.total)*100)+'%';
   const fb=$('ryCompetitionFeedback');fb.hidden=false;fb.textContent=(a.correct?'✅ درست بود! ':'❌ پاسخ درست نبود. ')+(a.explanation||'')+' | امتیاز: '+a.my_score;
   button.style.borderColor=a.correct?'#20a58f':'#d98b83';
   const next=$('ryCompetitionNext');next.textContent=a.finished?'انتظار برای حریف…':'سؤال بعدی ←';next.hidden=false;
   next.onclick=async()=>{if(a.finished){duelMyFinished=true;$('ryCompetitionOptions').replaceChildren();$('ryCompetitionQuestion').textContent='پاسخ‌هایت ثبت شد؛ منتظر رقیب هستیم.';say('منتظر پایان مسابقه حریف هستیم.');await duelStatus();}else await showDuelQuestion();};
   await duelStatus();
  }catch(e){locked=false;[...$('ryCompetitionOptions').children].forEach(b=>b.disabled=false);say('ثبت پاسخ نبرد ناموفق بود: '+e.message,true);}
 };
 const finishDuel=async d=>{
  game.hidden=true;result.hidden=false;soloSetup.hidden=true;duelSetup.hidden=true;
  const mine=Number(d.my_score||0),theirs=Number(d.opponent_score||0);
  const verdict=mine>theirs?'🏆 پیروز شدی!':mine===theirs?'🤝 مساوی شد!':'این بار حریف برنده شد.';
  $('ryCompetitionFinalScore').textContent=verdict+' · '+duelOpponent+' · نتیجه '+mine+' به '+theirs;
  const stats=$('ryGameResultStats');stats.replaceChildren();
  [[mine,'امتیاز شما'],[theirs,'امتیاز حریف'],[d.my_answered||0,'سؤال‌های شما']].forEach(([v,l])=>{const box=el('div');box.append(el('b','',String(v)),el('small','',l));stats.append(box);});
  $('ryCompetitionLeaderboard').replaceChildren(el('p','lang-muted','نتیجه نبرد دونفره ثبت شد.'));
 };
 const findDuel=async()=>{
  const btn=$('ryDuelFind');btn.disabled=true;btn.textContent='در حال اتصال به صف...';
  try{const topic=$('ryDuelTopic').value,limit=Number($('ryDuelLength').value);
   if(topic!=='all'&&limit>10)throw new Error('برای این دسته فقط نبرد ۱۰ سؤالی موجود است.');
   const d=await rpc('ry_game_duel_queue',{p_topic_key:topic,p_question_limit:limit});
   duelId=d.duel_id;duelMyFinished=false;game.dataset.duelStarted='';duelSetup.hidden=false;soloSetup.hidden=true;result.hidden=true;game.hidden=true;
   $('ryDuelWaiting').hidden=d.status!=='waiting';$('ryDuelWaitStatus').textContent=d.status==='waiting'?'در صف جستجو هستی.':'حریف پیدا شد؛ در حال آماده‌سازی...';
   if(d.status==='active'){await duelStatus();}
   else{say('در صف جستجوی حریف قرار گرفتی.');stopPoll();duelPoll=setInterval(()=>duelStatus().catch(e=>say('بررسی صف انجام نشد: '+e.message,true)),3500);}
  }catch(e){say('ورود به صف نبرد انجام نشد: '+e.message,true);}
  finally{btn.disabled=false;btn.textContent='پیدا کردن حریف 🔎';}
 };
 const back=async()=>{stopPoll();if(duelId){try{await rpc('ry_game_duel_cancel',{p_duel_id:duelId});}catch(e){}}result.hidden=true;game.hidden=true;soloSetup.hidden=false;duelSetup.hidden=true;duelId=null;runId=null;game.dataset.duelStarted='';say('یک چالش تازه انتخاب کن.');refreshLeague();};
 $('ryGameStart')?.addEventListener('click',startSolo);
 $('ryDuelOpen')?.addEventListener('click',()=>{soloSetup.hidden=true;duelSetup.hidden=false;result.hidden=true;game.hidden=true;});
 $('ryDuelBack')?.addEventListener('click',async()=>{stopPoll();if(duelId){try{await rpc('ry_game_duel_cancel',{p_duel_id:duelId});}catch(e){}}duelId=null;duelSetup.hidden=true;soloSetup.hidden=false;});
 $('ryDuelFind')?.addEventListener('click',findDuel);
 $('ryCompetitionBack')?.addEventListener('click',back);
 $('ryCompetitionRefresh')?.addEventListener('click',()=>refreshLeague());
 $('ryGameTopic')?.addEventListener('change',()=>{if($('ryGameTopic').value!=='all')$('ryGameLength').value='10';});
 $('ryGameCountry')?.addEventListener('change',()=>{if($('ryGameCountry').value)$('ryGameLength').value='10';});
 $('ryDuelTopic')?.addEventListener('change',()=>{if($('ryDuelTopic').value!=='all')$('ryDuelLength').value='10';});
 refreshLeague();
})();