(()=> {
 const $=id=>document.getElementById(id);
 const root=$('ryCompetitionPreview');
 if(!root)return;
 const list=$('ryCompetitionList'),status=$('ryCompetitionStatus'),game=$('ryCompetitionGame'),result=$('ryCompetitionResult');
 let activeEntry=null,activeCompetition=null,activeQuestion=null,locked=false;
 const say=(message,isError=false)=>{status.textContent=message;status.style.background=isError?'#fff0ef':'#fff8e9';status.style.color=isError?'#a23b35':'#85631b';};
 const rpc=async(name,args={})=>{const client=typeof supabaseClient!=='undefined'?supabaseClient:window.supabaseClient;if(!client)throw new Error('اتصال پایگاه داده آماده نیست.');const {data,error}=await client.rpc(name,args);if(error)throw error;return data;};
 const el=(tag,cls,txt)=>{const n=document.createElement(tag);if(cls)n.className=cls;if(txt!==undefined)n.textContent=txt;return n;};
 const showLeaderboard=async()=>{
  game.hidden=true;result.hidden=false;
  $('ryCompetitionFinalScore').textContent='امتیاز نهایی: '+($('ryCompetitionScore').dataset.score||'۰');
  const box=$('ryCompetitionLeaderboard');box.replaceChildren();
  try{
   const rows=await rpc('ry_competition_leaderboard',{p_competition_id:activeCompetition.id});
   if(!rows?.length){box.append(el('p','lang-muted','هنوز رتبه‌ای ثبت نشده است.'));return;}
   rows.forEach(row=>{const line=el('div','ry-competition-rank'+(row.is_me?' me':''));line.append(el('span','',row.rank_no+' . '+row.username+(row.is_me?' (شما)':'')),el('b','',row.score+' امتیاز'));box.append(line);});
  }catch(e){box.append(el('p','lang-muted','جدول رتبه‌بندی فعلاً بارگذاری نشد: '+e.message));}
 };
 const loadQuestion=async()=>{
  locked=false;$('ryCompetitionFeedback').hidden=true;$('ryCompetitionNext').hidden=true;
  const q=await rpc('ry_competition_next_question',{p_entry_id:activeEntry});
  if(!q){await showLeaderboard();return;}
  activeQuestion=q;
  $('ryCompetitionQuestion').textContent=q.question_text;
  $('ryCompetitionProgress').textContent='پرسش '+q.question_order+' از '+q.total;
  $('ryCompetitionScore').textContent='امتیاز: '+($('ryCompetitionScore').dataset.score||'۰');
  $('ryCompetitionProgressBar').style.width=Math.round(((q.question_order-1)/q.total)*100)+'%';
  const options=$('ryCompetitionOptions');options.replaceChildren();
  (q.options||[]).forEach((label,index)=>{
   const b=el('button','',String(index+1)+' ـ '+label);b.type='button';
   b.addEventListener('click',()=>submit(index,b));options.append(b);
  });
 };
 const submit=async(index,button)=>{
  if(locked)return;locked=true;
  [...$('ryCompetitionOptions').children].forEach(b=>b.disabled=true);
  try{
   const answer=await rpc('ry_competition_submit_answer',{p_entry_id:activeEntry,p_question_id:activeQuestion.id,p_selected_option:index});
   $('ryCompetitionScore').dataset.score=String(answer.score||0);
   $('ryCompetitionScore').textContent='امتیاز: '+(answer.score||0);
   $('ryCompetitionProgressBar').style.width=Math.round((answer.answered/answer.total)*100)+'%';
   const feedback=$('ryCompetitionFeedback');feedback.hidden=false;
   feedback.textContent=(answer.correct?'✅ آفرین! پاسخ درست بود. ':'❌ این پاسخ درست نبود. ')+(answer.explanation||'')+'  امتیاز: '+answer.score;
   button.style.borderColor=answer.correct?'#20a58f':'#d98b83';
   if(answer.finished){$('ryCompetitionNext').textContent='دیدن نتیجه و رتبه';$('ryCompetitionNext').onclick=showLeaderboard;}
   else{$('ryCompetitionNext').textContent='پرسش بعدی';$('ryCompetitionNext').onclick=loadQuestion;}
   $('ryCompetitionNext').hidden=false;
  }catch(e){locked=false;[...$('ryCompetitionOptions').children].forEach(b=>b.disabled=false);say('ثبت پاسخ ناموفق بود: '+e.message,true);}
 };
 const start=async comp=>{
  activeCompetition=comp;say('در حال ورود به مسابقه...');
  try{
   const entry=await rpc('ry_competition_join',{p_competition_id:comp.id});
   activeEntry=entry;list.hidden=true;result.hidden=true;game.hidden=false;
   $('ryCompetitionScore').dataset.score=String(comp.my_score||0);
   await loadQuestion();
  }catch(e){say('ورود به مسابقه انجام نشد: '+e.message,true);}
 };
 const load=async()=>{
  list.replaceChildren();game.hidden=true;result.hidden=true;list.hidden=false;
  say('در حال بارگذاری مسابقات...');
  try{
   const comps=await rpc('ry_competition_list');
   if(!comps?.length){say('فعلاً مسابقه فعالی وجود ندارد. بعداً دوباره سر بزن.');return;}
   say('مسابقات فعال؛ برای شروع روی دکمه شرکت در مسابقه بزن.');
   comps.forEach(comp=>{
    const card=el('article','ry-competition-card');
    card.append(el('h3','',comp.title),el('p','',comp.description||'در این چالش دانش خودت را محک بزن.'));
    const meta=el('div','ry-competition-meta');
    meta.append(el('span','',(comp.question_count||0)+' پرسش'),el('span','', (comp.players_count||0)+' شرکت‌کننده'),el('span','', 'ورود رایگان'),el('span','', 'سطح '+comp.difficulty+'/۵'));
    card.append(meta);
    const b=el('button','',comp.my_finished_at?'مشاهده جدول رتبه‌بندی':comp.my_entry_id?'ادامه مسابقه':'شرکت در مسابقه');b.type='button';
    b.addEventListener('click',async()=>{
     activeCompetition=comp;
     if(comp.my_finished_at){activeEntry=comp.my_entry_id;$('ryCompetitionScore').dataset.score=String(comp.my_score||0);await showLeaderboard();return;}
     await start(comp);
    });
    card.append(b);list.append(card);
   });
  }catch(e){say('بارگذاری مسابقات ناموفق بود: '+e.message,true);}
 };
 $('ryCompetitionRefresh')?.addEventListener('click',load);
 $('ryCompetitionBack')?.addEventListener('click',load);
 load();
})();
