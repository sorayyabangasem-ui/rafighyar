(()=>{'use strict';
const root=document.getElementById('ryOnlineClassesPage');if(!root||root.dataset.advancedLearning==='1')return;root.dataset.advancedLearning='1';
root.insertAdjacentHTML('afterbegin', `
 <div id="ryAdvancedLearningHome" class="ryal-home">
  <div class="ryal-hero"><div><span>🤖 دستیار آموزشی رفیق‌یار</span><h2>یادگیری پیشرفته</h2><p>بپرس، تمرین کن، عکس سؤال بفرست و قدم‌به‌قدم یاد بگیر.</p></div></div>
  <label class="ryal-grade-label">پایه تحصیلی
   <select id="ryAdvancedGrade"><option value="1">پایه اول</option><option value="2">پایه دوم</option><option value="3">پایه سوم</option><option value="4">پایه چهارم</option><option value="5">پایه پنجم</option><option value="6">پایه ششم</option><option value="7">پایه هفتم</option><option value="8">پایه هشتم</option><option value="9">پایه نهم</option></select>
  </label>
  <section class="ryal-student-card" aria-labelledby="ryalStudentTitle">
   <div class="ryal-student-head"><div><span class="ryal-student-kicker">فضای شخصی دانش‌آموز</span><h3 id="ryalStudentTitle">دفتر پیشرفت من</h3></div><span class="ryal-student-mark">🎓</span></div>
   <label class="ryal-student-name-label" for="ryalStudentName">نام دانش‌آموز</label>
   <input id="ryalStudentName" type="text" maxlength="40" autocomplete="name" placeholder="نامت را وارد کن">
   <div class="ryal-student-stats"><div><b id="ryalStudentActivities">۰</b><small>فعالیت ثبت‌شده</small></div><div><b id="ryalStudentQuizzes">۰</b><small>آزمون انجام‌شده</small></div><div><b id="ryalStudentAverage">—</b><small>میانگین آزمون</small></div></div>
   <div class="ryal-history-head"><b>آخرین فعالیت‌ها</b><button type="button" id="ryalHistoryClear">پاک‌کردن سابقه</button></div>
   <div id="ryalStudentHistory" class="ryal-student-history" aria-live="polite"><p>هنوز فعالیتی ثبت نشده است.</p></div>
   <p class="ryal-student-note">سابقه و نام دانش‌آموز فعلاً روی همین دستگاه ذخیره می‌شود.</p>
  </section>
  <div class="ryal-grid">
   <button type="button" data-ryal-open="tutor"><b>💬 از من بپرس</b><small>پرسش و پاسخ درسی</small></button>
   <button type="button" data-ryal-open="image"><b>📷 حل سؤال با عکس</b><small>عکس سؤال را بفرست</small></button>
   <button type="button" data-ryal-open="homework"><b>✍️ کمک به تکالیف</b><small>حل مرحله‌به‌مرحله</small></button>
   <button type="button" data-ryal-open="topic"><b>📚 آموزش موضوعی</b><small>یادگیری یک مبحث</small></button>
   <button type="button" data-ryal-open="worksheet"><b>📝 کاربرگ‌ساز هوشمند</b><small>تمرین قابل چاپ</small></button>
   <button type="button" data-ryal-open="quiz"><b>🎯 آزمون هوشمند</b><small>آزمون چهارگزینه‌ای</small></button>
   <button type="button" data-ryal-open="library"><b>📚 کتابخانه درسی</b><small>کتاب‌ها و درس‌های پایه</small></button>
   <button type="button" data-ryal-open="classroom"><b>🏫 کلاس‌های آموزشی</b><small>کلاس‌ها و تکالیف</small></button>
  </div>
 </div>
 <section data-ryal-panel="tutor" hidden class="ryal-panel"><button type="button" data-ryal-home>← بازگشت</button><h3>از من بپرس</h3><div id="ryalTutorMount"></div></section>
 <section data-ryal-panel="image" hidden class="ryal-panel"><button type="button" data-ryal-home>← بازگشت</button><h3>حل سؤال با عکس</h3><p>یک عکس واضح از سؤال انتخاب کن.</p><textarea id="ryalImageNote" placeholder="اگر توضیحی داری اینجا بنویس…"></textarea><input id="ryalQuestionImage" type="file" accept="image/*"><div id="ryalImagePreview"></div><button type="button" id="ryalImageSend" disabled>بررسی عکس و توضیح سؤال</button><div id="ryalImageResult" aria-live="polite"></div></section>
 <section data-ryal-panel="homework" hidden class="ryal-panel"><button type="button" data-ryal-home>← بازگشت</button><h3>کمک به تکالیف</h3><select id="ryalHomeworkSubject"><option>ریاضی</option><option>علوم</option><option>فارسی</option><option>مطالعات اجتماعی</option><option>زبان انگلیسی</option></select><textarea id="ryalHomeworkQuestion" placeholder="صورت تکلیف را بنویس…"></textarea><button type="button" id="ryalHomeworkSend">راهنمایی کن</button><div id="ryalHomeworkResult" aria-live="polite"></div></section>
 <section data-ryal-panel="topic" hidden class="ryal-panel"><button type="button" data-ryal-home>← بازگشت</button><h3>آموزش موضوعی</h3><select id="ryalTopicSubject"><option>ریاضی</option><option>علوم</option><option>فارسی</option><option>مطالعات اجتماعی</option><option>زبان انگلیسی</option></select><textarea id="ryalTopic" placeholder="چه موضوعی را می‌خواهی یاد بگیری؟"></textarea><button type="button" id="ryalTopicSend">شروع آموزش</button><div id="ryalTopicResult" aria-live="polite"></div></section>
 <section data-ryal-panel="worksheet" hidden class="ryal-panel"><button type="button" data-ryal-home>← بازگشت</button><h3>کاربرگ‌های آماده هر پایه</h3><p>پایه را از بالای صفحه انتخاب کن؛ سپس کاربرگ درس موردنظرت را انتخاب کن تا نسخه تمرینی با پاسخ‌نامه ساخته شود.</p><label>فیلتر درس <select id="ryalWorksheetFilter"><option value="">همه درس‌ها</option></select></label><label>فیلتر فصل <select id="ryalWorksheetChapterFilter"><option value="">همه فصل‌ها</option></select></label><div id="ryalWorksheetCatalog" aria-live="polite">در حال بارگذاری کاربرگ‌ها…</div><h4>طراحی کاربرگ اختصاصی</h4><select id="ryalWorksheetSubject"><option>ریاضی</option><option>علوم</option><option>فارسی</option><option>مطالعات اجتماعی</option><option>زبان انگلیسی</option></select><input id="ryalWorksheetTopic" placeholder="موضوع کاربرگ (اختیاری)"><label>تعداد سؤال <select id="ryalWorksheetCount"><option value="5">۵</option><option value="10">۱۰</option><option value="15">۱۵</option></select></label><button type="button" id="ryalWorksheetSend">ایجاد کاربرگ</button><div id="ryalWorksheetResult" aria-live="polite"></div></section>
 <section data-ryal-panel="quiz" hidden class="ryal-panel"><button type="button" data-ryal-home>← بازگشت</button><h3>آزمون هوشمند</h3><select id="ryalQuizSubject"><option>ریاضی</option><option>علوم</option><option>فارسی</option><option>مطالعات اجتماعی</option><option>زبان انگلیسی</option></select><input id="ryalQuizTopic" placeholder="موضوع آزمون (اختیاری)"><label>تعداد سؤال <select id="ryalQuizCount"><option value="5">۵</option><option value="10">۱۰</option><option value="15">۱۵</option></select></label><button type="button" id="ryalQuizSend">شروع آزمون</button><div id="ryalQuizResult" aria-live="polite"></div></section>
 <section data-ryal-panel="library" hidden class="ryal-panel"><button type="button" data-ryal-home>← بازگشت</button><h3>کتابخانه درسی</h3><p>پایه را انتخاب کن تا کتاب‌ها و درس‌های همان پایه نمایش داده شوند.</p><div id="ryalLibraryMount"></div></section>
 <section data-ryal-panel="classroom" hidden class="ryal-panel"><button type="button" data-ryal-home>← بازگشت</button><h3>کلاس‌های آموزشی</h3><div id="ryalClassroomMount"><p>در حال آماده‌سازی کلاس‌ها…</p></div></section>
 <style id="ryal-dynamic-style">
 #ryOnlineClassesPage .ryal-home,#ryOnlineClassesPage .ryal-panel{margin:12px 0;padding:16px;border:1px solid #e4e7f0;border-radius:18px;background:var(--card-bg,#fff);color:var(--text-color,inherit)}
 #ryOnlineClassesPage .ryal-hero{padding:18px;border-radius:15px;background:linear-gradient(135deg,#e8edff,#f1eaff);color:#222}
 #ryOnlineClassesPage .ryal-hero h2{margin:8px 0;font-size:22px}#ryOnlineClassesPage .ryal-hero p{margin:0;line-height:1.8}
 #ryOnlineClassesPage .ryal-grade-label{display:flex;align-items:center;gap:10px;margin:14px 0;font-weight:700}
 #ryOnlineClassesPage .ryal-grade-label select,#ryOnlineClassesPage .ryal-panel select,#ryOnlineClassesPage .ryal-panel input,#ryOnlineClassesPage .ryal-panel textarea{max-width:100%;padding:11px;border:1px solid #d9deea;border-radius:10px;background:var(--input-bg,#fff);color:inherit}
 #ryOnlineClassesPage .ryal-grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:10px}
 #ryOnlineClassesPage .ryal-grid button{padding:15px;text-align:right;border:1px solid #e1e5ef;border-radius:14px;background:var(--card-bg,#fff);color:inherit}
 #ryOnlineClassesPage .ryal-grid b,#ryOnlineClassesPage .ryal-grid small{display:block}#ryOnlineClassesPage .ryal-grid small{margin-top:6px;opacity:.7}
 #ryOnlineClassesPage .ryal-panel{display:grid;gap:12px}#ryOnlineClassesPage .ryal-panel textarea{min-height:90px;width:100%;box-sizing:border-box}
 #ryOnlineClassesPage .ryal-panel>button:not([data-ryal-home]){padding:12px;border:0;border-radius:10px;background:#5146c8;color:#fff}
 #ryOnlineClassesPage .ryal-panel [data-ryal-home]{justify-self:start;border:0;background:transparent;color:inherit}
 #ryOnlineClassesPage #ryalImagePreview img{max-width:100%;max-height:240px;border-radius:12px}
 #ryOnlineClassesPage .ryal-quiz-question{margin:12px 0;padding:12px;border:1px solid #ddd;border-radius:12px}
 #ryOnlineClassesPage .ryal-quiz-option{display:flex;gap:8px;padding:7px}
 #ryOnlineClassesPage .ryal-worksheet-catalog{display:grid;gap:9px} #ryOnlineClassesPage .ryal-worksheet-card{display:flex;flex-direction:column;gap:5px;width:100%;padding:12px;text-align:right;border:1px solid #dfe4f0;border-radius:12px;background:var(--card-bg,#fff);color:inherit} #ryOnlineClassesPage .ryal-worksheet-card b{font-size:13px} #ryOnlineClassesPage .ryal-worksheet-card small{opacity:.72;font-size:11px} #ryOnlineClassesPage #ryalWorksheetCatalog{display:grid;gap:8px}\n #ryOnlineClassesPage .ryal-worksheet-content{white-space:pre-wrap;line-height:2}
 #ryOnlineClassesPage .ryal-worksheet-actions{display:flex;gap:8px;flex-wrap:wrap}
 #ryOnlineClassesPage .ryal-ready-worksheet{padding:16px;border:1px solid #dfe4f0;border-radius:14px;background:#fff;color:#222;line-height:2}
 #ryOnlineClassesPage .ryal-ready-worksheet h3{text-align:center;margin:4px 0 10px}
 #ryOnlineClassesPage .ryal-ready-meta{font-size:12px;border-bottom:1px solid #ddd;padding-bottom:8px}
 #ryOnlineClassesPage .ryal-ready-question{padding:10px 0;border-bottom:1px solid #eee;break-inside:avoid}
 #ryOnlineClassesPage .ryal-ready-question p{margin:0 0 8px;font-weight:600}
 #ryOnlineClassesPage .ryal-ready-options{display:flex;gap:18px;flex-wrap:wrap;padding:4px 12px}
 #ryOnlineClassesPage .ryal-answer-lines{color:#999;min-height:32px}
 #ryOnlineClassesPage .ryal-draw-space{height:92px;border:1px dashed #bbb;border-radius:8px;margin:8px 0;padding:4px;color:#999}
 #ryOnlineClassesPage .ryal-ready-solutions{margin-top:12px;padding:10px;border:1px solid #e1e5ef;border-radius:10px;background:#f8f9fc}
 #ryOnlineClassesPage .ryal-ready-solutions summary{font-weight:700;cursor:pointer}
 @media print{body *{visibility:hidden!important}#ryWorksheetResult,#ryWorksheetResult *{visibility:visible!important}#ryWorksheetResult{position:absolute;inset:0;width:100%;margin:0!important;padding:0!important}#ryWorksheetResult .ryal-ready-solutions,#ryWorksheetResult .ryal-worksheet-actions{display:none!important}.ryal-ready-worksheet{border:0!important}}
 @media(max-width:360px){#ryOnlineClassesPage .ryal-grid{grid-template-columns:1fr}}
 #ryOnlineClassesPage .ryal-student-card{margin:14px 0;padding:16px;border:1px solid #e1e5f4;border-radius:17px;background:linear-gradient(145deg,#fbfbff,#f0f7ff)}
 #ryOnlineClassesPage .ryal-student-head{display:flex;align-items:center;justify-content:space-between;gap:12px}
 #ryOnlineClassesPage .ryal-student-head h3{margin:4px 0 12px;font-size:17px}
 #ryOnlineClassesPage .ryal-student-kicker{font-size:11px;color:#6257bd;font-weight:700}
 #ryOnlineClassesPage .ryal-student-mark{font-size:30px}
 #ryOnlineClassesPage .ryal-student-name-label{display:block;font-size:12px;font-weight:700;margin:5px 0}
 #ryOnlineClassesPage #ryalStudentName{width:100%;min-height:42px;padding:10px;border:1px solid #dce1ef;border-radius:10px;background:#fff;color:inherit;font:inherit}
 #ryOnlineClassesPage .ryal-student-stats{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:7px;margin:12px 0}
 #ryOnlineClassesPage .ryal-student-stats>div{padding:10px 5px;text-align:center;border-radius:12px;background:#fff;border:1px solid #e8ebf5}
 #ryOnlineClassesPage .ryal-student-stats b,#ryOnlineClassesPage .ryal-student-stats small{display:block}
 #ryOnlineClassesPage .ryal-student-stats b{font-size:18px;color:#5146c8}
 #ryOnlineClassesPage .ryal-student-stats small{font-size:10px;margin-top:3px}
 #ryOnlineClassesPage .ryal-history-head{display:flex;justify-content:space-between;align-items:center;gap:8px;margin:12px 0 6px;font-size:12px}
 #ryOnlineClassesPage .ryal-history-head button{min-height:32px;padding:5px 9px;background:#fff;color:#6b668d;border:1px solid #e1e3ee;font-size:10px;box-shadow:none}
 #ryOnlineClassesPage .ryal-student-history{display:grid;gap:6px;max-height:210px;overflow:auto}
 #ryOnlineClassesPage .ryal-history-item{display:flex;align-items:center;gap:8px;padding:9px;border-radius:10px;background:#fff;border:1px solid #edf0f7;font-size:11px}
 #ryOnlineClassesPage .ryal-history-item span{flex:1;min-width:0;line-height:1.7}
 #ryOnlineClassesPage .ryal-history-item time{color:#858ba1;font-size:10px;white-space:nowrap}
 #ryOnlineClassesPage .ryal-student-note{margin:8px 0 0;color:#7a8098;font-size:10px;line-height:1.8}
 @media(max-width:360px){#ryOnlineClassesPage .ryal-student-card{padding:12px}#ryOnlineClassesPage .ryal-student-stats{gap:4px}}
 #ryOnlineClassesPage .ryal-home[hidden],#ryOnlineClassesPage .ryal-panel[hidden]{display:none!important}
 #ryOnlineClassesPage>:not(.ryal-home):not(.ryal-panel):not(style){display:none!important}
 </style>`);
const $=id=>root.querySelector('#'+id),panels=[...root.querySelectorAll('[data-ryal-panel]')],home=$('ryAdvancedLearningHome');
const grade=$('ryAdvancedGrade'),legacyGrade=$('rySchoolGrade'),tutor=$('ryTutorCard'),mount=$('ryalTutorMount');
if(tutor&&mount)mount.appendChild(tutor);
const libraryMount=$('ryalLibraryMount'),classroomMount=$('ryalClassroomMount');
if(libraryMount){
 ['.ry-school-hero','.ry-school-picker','#ryGradeModal'].forEach(selector=>{const node=root.querySelector(selector);if(node)libraryMount.appendChild(node);});
}
const classroomApp=root.querySelector('#ryClassroomApp');if(classroomApp&&classroomMount)classroomMount.appendChild(classroomApp);
function show(name){home.hidden=!!name;panels.forEach(p=>p.hidden=p.dataset.ryalPanel!==name);try{if(name)localStorage.setItem('ryalLastPanelV1',name);else localStorage.removeItem('ryalLastPanelV1');}catch(_){}if(!name){window.scrollTo({top:0,behavior:'smooth'});return;}window.scrollTo({top:root.getBoundingClientRect().top+window.scrollY-12,behavior:'smooth'});if(name==='tutor'&&tutor){tutor.dataset.aiMode='tutor';const tg=tutor.querySelector('#ryTutorGrade');if(tg)tg.value=grade.value;}if(name==='worksheet')loadWorksheetCatalog();}
root.querySelectorAll('[data-ryal-open]').forEach(b=>b.addEventListener('click',()=>{const n=b.dataset.ryalOpen;show(n);if(n==='topic')$('ryalTopic').focus();if(n==='homework')$('ryalHomeworkQuestion').focus();if(n==='library'&&legacyGrade){legacyGrade.value=grade.value;legacyGrade.dispatchEvent(new Event('change',{bubbles:true}));}}));
root.querySelectorAll('[data-ryal-home]').forEach(b=>b.addEventListener('click',()=>show('')));
try{localStorage.removeItem('ryalLastPanelV1');}catch(_){}show('');
grade.addEventListener('change',()=>{if(legacyGrade)legacyGrade.value=grade.value;const tg=tutor?.querySelector('#ryTutorGrade');if(tg)tg.value=grade.value;});
try{const saved=localStorage.getItem('ryAdvancedGrade');if(saved&&Number(saved)>=1&&Number(saved)<=9)grade.value=saved;}catch(_){}if(legacyGrade)legacyGrade.value=grade.value;grade.addEventListener('change',()=>{try{localStorage.setItem('ryAdvancedGrade',grade.value);}catch(_){}if(!panels.find(p=>p.dataset.ryalPanel==='worksheet')?.hidden)loadWorksheetCatalog(); });
const client=window.supabaseClient||(typeof supabaseClient!=='undefined'?supabaseClient:null);
function renderReadyWorksheet(doc,item){
 const out=$('ryWorksheetResult');if(!out)return;out.textContent='';
 const data=doc.worksheet_content||{};
 const wrap=document.createElement('article');wrap.className='ryal-ready-worksheet';
 const heading=document.createElement('h3');heading.textContent=data.title||item.title;wrap.appendChild(heading);
 const meta=document.createElement('p');meta.className='ryal-ready-meta';meta.textContent='پایه اول · '+(data.subject||'')+' · '+(data.chapter||'')+' · نام دانش‌آموز: ........................ · تاریخ: ................';wrap.appendChild(meta);
 const questions=Array.isArray(data.questions)?data.questions:[];
 questions.forEach((q,i)=>{
  const block=document.createElement('section');block.className='ryal-ready-question';
  const p=document.createElement('p');p.textContent=(q.n||i+1)+') '+String(q.q||'');block.appendChild(p);
  if(Array.isArray(q.options)){const opts=document.createElement('div');opts.className='ryal-ready-options';q.options.forEach((v,k)=>{const span=document.createElement('span');span.textContent='□ '+String(v);opts.appendChild(span);});block.appendChild(opts);}
  if(q.type==='draw'){const space=document.createElement('div');space.className='ryal-draw-space';space.textContent='جای پاسخ / نقاشی';block.appendChild(space);}
  else{const line=document.createElement('div');line.className='ryal-answer-lines';line.textContent='........................................................................';block.appendChild(line);}
  wrap.appendChild(block);
 });
 const actions=document.createElement('div');actions.className='ryal-worksheet-actions';
 const print=document.createElement('button');print.type='button';print.textContent='چاپ کاربرگ';print.addEventListener('click',()=>window.print());actions.appendChild(print);
 wrap.appendChild(actions);
 const answers=document.createElement('details');answers.className='ryal-ready-solutions';const summary=document.createElement('summary');summary.textContent='پاسخ‌نامه تشریحی';answers.appendChild(summary);
 const answer=document.createElement('p');answer.textContent=doc.answer_key||'پاسخ‌نامه ثبت نشده است.';answers.appendChild(answer);wrap.appendChild(answers);
 const guide=document.createElement('details');guide.className='ryal-ready-solutions';const gs=document.createElement('summary');gs.textContent='اگر دانش‌آموز یاد نگرفت: آموزش قدم‌به‌قدم';guide.appendChild(gs);
 const gp=document.createElement('p');gp.textContent=doc.teaching_guide||'راهنمای آموزشی ثبت نشده است.';guide.appendChild(gp);wrap.appendChild(guide);
 out.appendChild(wrap);out.scrollIntoView({behavior:'smooth',block:'start'});
}
async function loadWorksheetCatalog(){
 const host=$('ryalWorksheetCatalog'),filter=$('ryalWorksheetFilter'),chapterFilter=$('ryalWorksheetChapterFilter');if(!host||!client)return;
 host.textContent='در حال دریافت فهرست کاربرگ‌های این پایه…';
 try{
  const [{data:rows,error},{data:subjects,error:subjectError},{data:chapters,error:chapterError}]=await Promise.all([
   client.from('ry_worksheet_catalog').select('id,grade_id,book_id,subject_id,chapter_id,title,focus,difficulty,question_count,generation_prompt').eq('grade_id',Number(grade.value)).eq('is_published',true).order('sort_order'),
   client.from('ry_curriculum_subjects').select('id,title').order('sort_order'),
   client.from('ry_curriculum_chapters').select('id,book_id,chapter_no,title').order('sort_order')
  ]);
  if(error)throw error;if(subjectError)throw subjectError;if(chapterError)throw chapterError;
  const names=new Map((subjects||[]).map(x=>[x.id,x.title]));
  const catalogIds=(rows||[]).map(x=>x.id);
  let readyDocs=[];
  if(catalogIds.length){
   const {data:docs,error:docsError}=await client.from('ry_worksheet_documents').select('catalog_id,worksheet_content,answer_key,teaching_guide').eq('status','published').in('catalog_id',catalogIds);
   if(docsError)throw docsError;
   readyDocs=docs||[];
  }
  const readyMap=new Map(readyDocs.map(x=>[x.catalog_id,x]));
  const bookIds=[...new Set((rows||[]).map(x=>x.book_id))];
  const relevantChapters=(chapters||[]).filter(x=>bookIds.includes(x.book_id));
  const chapterNames=new Map(relevantChapters.map(x=>[x.id,'فصل '+x.chapter_no+' · '+x.title]));
  const subjectIds=[...new Set((rows||[]).map(x=>x.subject_id))];
  const current=filter.value;filter.textContent='';const all=document.createElement('option');all.value='';all.textContent='همه درس‌ها';filter.appendChild(all);
  subjectIds.forEach(id=>{const o=document.createElement('option');o.value=id;o.textContent=names.get(id)||id;filter.appendChild(o);});
  if(subjectIds.includes(current))filter.value=current;
  const currentChapter=chapterFilter.value;chapterFilter.textContent='';const allChapters=document.createElement('option');allChapters.value='';allChapters.textContent='همه فصل‌ها';chapterFilter.appendChild(allChapters);
  relevantChapters.forEach(ch=>{const o=document.createElement('option');o.value=ch.id;o.textContent='فصل '+ch.chapter_no+' · '+ch.title;chapterFilter.appendChild(o);});
  if(relevantChapters.some(x=>x.id===currentChapter))chapterFilter.value=currentChapter;
  const paint=()=>{
   host.textContent='';const list=document.createElement('div');list.className='ryal-worksheet-catalog';
   const visible=(rows||[]).filter(x=>(!filter.value||x.subject_id===filter.value)&&(!chapterFilter.value||x.chapter_id===chapterFilter.value));
   if(!visible.length){host.textContent=chapterFilter.value?'برای این فصل هنوز کاربرگی ثبت نشده است.':'برای این درس هنوز کاربرگی ثبت نشده است.';return;}
   visible.forEach(item=>{
    const button=document.createElement('button');button.type='button';button.className='ryal-worksheet-card';
    const title=document.createElement('b');title.textContent=item.title;
    const chapter=chapterNames.get(item.chapter_id);
    const meta=document.createElement('small');meta.textContent=(names.get(item.subject_id)||item.subject_id)+(chapter?' · '+chapter:'')+' · '+item.difficulty+' · '+item.question_count+' سؤال';
    const focus=document.createElement('small');focus.textContent=item.focus;
    button.append(title,meta,focus);
    button.addEventListener('click',()=>{
     subjectForActivity=names.get(item.subject_id)||item.subject_id;
     const ready=readyMap.get(item.id);
     if(ready){renderReadyWorksheet(ready,item);return;}
     callAI('worksheet',item.generation_prompt,subjectForActivity,'ryWorksheetResult',{button});
    });
    list.appendChild(button);
   });
   host.appendChild(list);
  };
  if(!filter.dataset.bound){filter.addEventListener('change',paint);filter.dataset.bound='1';}
  if(!chapterFilter.dataset.bound){chapterFilter.addEventListener('change',paint);chapterFilter.dataset.bound='1';}
  paint();
 }catch(e){host.textContent='بارگذاری کاربرگ‌ها انجام نشد: '+(e?.message||'خطای ارتباط با پایگاه داده');}
}

const studentName=$('ryalStudentName'),historyBox=$('ryalStudentHistory');
const HISTORY_KEY='ryAdvancedStudentHistoryV1',NAME_KEY='ryAdvancedStudentNameV1';
let studentUserId=null,studentCloudReady=false,studentSyncInFlight=false;
function readHistory(){try{const value=JSON.parse(localStorage.getItem(HISTORY_KEY)||'[]');return Array.isArray(value)?value.slice(0,50):[];}catch(_){return[];}}
function writeHistory(items){try{localStorage.setItem(HISTORY_KEY,JSON.stringify(items.slice(0,50)));}catch(_){}}
function paintStudent(){if(!historyBox)return;const items=readHistory(),quizzes=items.filter(x=>x.type==='quiz'&&Number.isFinite(x.percent)),avg=quizzes.length?Math.round(quizzes.reduce((n,x)=>n+x.percent,0)/quizzes.length):null;$('ryalStudentActivities').textContent=String(items.length);$('ryalStudentQuizzes').textContent=String(quizzes.length);$('ryalStudentAverage').textContent=avg===null?'—':avg+'٪';historyBox.textContent='';if(!items.length){const p=document.createElement('p');p.textContent='هنوز فعالیتی ثبت نشده است.';historyBox.appendChild(p);return;}items.slice(0,8).forEach(item=>{const row=document.createElement('div');row.className='ryal-history-item';const icon=document.createElement('b');icon.textContent=item.icon||'📘';const label=document.createElement('span');label.textContent=item.title||'فعالیت آموزشی';const time=document.createElement('time');time.textContent=item.date||'';row.append(icon,label,time);historyBox.appendChild(row);});}
function localSaveActivity(item){const items=readHistory();items.unshift(item);writeHistory(items);paintStudent();}
let subjectForActivity='عمومی';
async function saveStudentActivity(type,title,percent,score,total){const item={localId:'ryal-'+Date.now()+'-'+Math.random().toString(36).slice(2),pending:true,type,title:String(title||'فعالیت آموزشی').slice(0,100),percent:Number.isFinite(percent)?percent:null,icon:type==='quiz'?'🎯':type==='image'?'📷':type==='worksheet'?'📝':'📚',date:new Date().toLocaleDateString('fa-IR')};localSaveActivity(item);if(!studentCloudReady||!studentUserId||!client)return;try{const {error}=await client.from('ry_learning_activity').insert({user_id:studentUserId,activity_type:type,title:item.title,grade:Number(grade.value),subject:String(subjectForActivity||'عمومی').slice(0,80),score:Number.isInteger(score)?score:null,total:Number.isInteger(total)?total:null,percent:Number.isFinite(percent)?percent:null});if(error)throw error;writeHistory(readHistory().filter(x=>x.localId!==item.localId));paintStudent();}catch(e){console.warn('Student activity cloud save failed; kept locally for retry',e?.message||e);}}
async function syncStudentHistory(){if(studentSyncInFlight||!client?.auth?.getUser)return;studentSyncInFlight=true;try{const {data,error}=await client.auth.getUser();if(error||!data?.user?.id)return;studentUserId=data.user.id;const {data:rows,error:readError}=await client.from('ry_learning_activity').select('activity_type,title,grade,subject,score,total,percent,created_at').eq('user_id',studentUserId).order('created_at',{ascending:false}).limit(50);if(readError)throw readError;const cloud=(rows||[]).map(x=>({type:x.activity_type,title:x.title,percent:Number.isFinite(Number(x.percent))?Number(x.percent):null,icon:x.activity_type==='quiz'?'🎯':x.activity_type==='image'?'📷':x.activity_type==='worksheet'?'📝':'📚',date:new Date(x.created_at).toLocaleDateString('fa-IR')}));const pending=readHistory().filter(x=>x.pending===true);writeHistory([...cloud,...pending].slice(0,50));studentCloudReady=true;paintStudent();const note=document.querySelector('#ryOnlineClassesPage .ryal-student-note');if(note)note.textContent='سابقه فعالیت‌ها با حساب کاربری همگام می‌شود؛ نام دانش‌آموز فقط روی همین دستگاه ذخیره می‌شود.';for(const item of pending){const {error:insertError}=await client.from('ry_learning_activity').insert({user_id:studentUserId,activity_type:item.type,title:item.title,grade:Number(grade.value),subject:String(subjectForActivity||'عمومی').slice(0,80),percent:Number.isFinite(item.percent)?item.percent:null});if(!insertError)writeHistory(readHistory().filter(x=>x.localId!==item.localId));}paintStudent();}catch(e){console.warn('Student history sync unavailable',e?.message||e);}finally{studentSyncInFlight=false;}}
try{if(studentName)studentName.value=localStorage.getItem(NAME_KEY)||'';}catch(_){}
if(studentName)studentName.addEventListener('change',()=>{try{localStorage.setItem(NAME_KEY,studentName.value.trim());}catch(_){}});
$('ryalHistoryClear').addEventListener('click',async()=>{try{localStorage.removeItem(HISTORY_KEY);}catch(_){}if(studentUserId&&client){const {error}=await client.from('ry_learning_activity').delete().eq('user_id',studentUserId);if(error){const note=document.querySelector('#ryOnlineClassesPage .ryal-student-note');if(note)note.textContent='سابقه این دستگاه پاک شد، اما پاک‌کردن نسخه حساب کاربری انجام نشد.';}}paintStudent();});
paintStudent();syncStudentHistory();if(client?.auth?.onAuthStateChange)client.auth.onAuthStateChange((event,session)=>{if(session?.user?.id)syncStudentHistory();else if(event==='SIGNED_OUT'){studentUserId=null;studentCloudReady=false;}});window.addEventListener('online',()=>{if(!studentCloudReady)syncStudentHistory();});
const tutorForm=$('ryTutorForm');if(tutorForm)tutorForm.addEventListener('submit',()=>{subjectForActivity=$('ryTutorSubject')?.value||'عمومی';const q=$('ryTutorQuestion')?.value?.trim();if(q)saveStudentActivity('tutor','پرسش درسی؛ '+q.slice(0,65));},true);
function renderInteractiveQuiz(out,raw){
 let quiz;try{const clean=String(raw).replace(/^\`\`\`(?:json)?\s*/i,'').replace(/\s*\`\`\`$/,'').trim();quiz=JSON.parse(clean);}catch(_){out.textContent=raw;return;}
 if(!Array.isArray(quiz.questions)||!quiz.questions.length){out.textContent=raw;return;}
 out.textContent='';const title=document.createElement('h4');title.textContent=quiz.title||'آزمون یادگیری پیشرفته';out.appendChild(title);
 const form=document.createElement('form');form.className='ryal-quiz-form';const valid=[];
 quiz.questions.forEach((q,i)=>{if(!Array.isArray(q.options)||q.options.length!==4||!Number.isInteger(Number(q.answer))||Number(q.answer)<0||Number(q.answer)>3)return;const block=document.createElement('fieldset');block.className='ryal-quiz-question';const legend=document.createElement('legend');legend.textContent=(i+1)+'. '+String(q.question||'سؤال');block.appendChild(legend);q.options.forEach((opt,k)=>{const label=document.createElement('label');label.className='ryal-quiz-option';const radio=document.createElement('input');radio.type='radio';radio.name='ryal-q-'+i;radio.value=String(k);radio.required=true;const span=document.createElement('span');span.textContent=String(opt);label.append(radio,span);block.appendChild(label);});form.appendChild(block);valid.push({index:i,answer:Number(q.answer),explanation:String(q.explanation||'')});});
 if(!valid.length){out.textContent=raw;return;}
 const submit=document.createElement('button');submit.type='submit';submit.textContent='ثبت پاسخ‌ها و دیدن نتیجه';form.appendChild(submit);
 const result=document.createElement('div');result.className='ryal-quiz-score';result.setAttribute('aria-live','polite');form.addEventListener('submit',e=>{e.preventDefault();let score=0;valid.forEach(q=>{const picked=form.querySelector('input[name="ryal-q-'+q.index+'"]:checked');const field=form.querySelectorAll('.ryal-quiz-question')[valid.findIndex(x=>x.index===q.index)];field.querySelectorAll('input').forEach(r=>r.disabled=true);const note=document.createElement('p');note.className='ryal-quiz-explanation';if(picked&&Number(picked.value)===q.answer){score++;note.textContent='✓ پاسخ درست است. '+q.explanation;}else{const correct=quiz.questions[q.index]?.options?.[q.answer];note.textContent='پاسخ درست: '+String(correct??'')+'. '+q.explanation;}field.appendChild(note);});submit.disabled=true;const percent=Math.round(score/valid.length*100);result.textContent='نتیجه تو: '+score+' از '+valid.length+' پاسخ درست ('+percent+'٪)';form.appendChild(result);saveStudentActivity('quiz',(quiz.title||'آزمون')+'؛ '+score+'/'+valid.length,percent,score,valid.length);});
 out.appendChild(form);
}

function renderWorksheet(out,raw){
 out.textContent='';const content=document.createElement('div');content.className='ryal-worksheet-content';content.textContent=raw;out.appendChild(content);
 const actions=document.createElement('div');actions.className='ryal-worksheet-actions';
 const copy=document.createElement('button');copy.type='button';copy.textContent='کپی کاربرگ';
 copy.addEventListener('click',async()=>{try{if(navigator.clipboard?.writeText)await navigator.clipboard.writeText(raw);else{const area=document.createElement('textarea');area.value=raw;document.body.appendChild(area);area.select();document.execCommand('copy');area.remove();}copy.textContent='کپی شد ✓';}catch(_){copy.textContent='کپی انجام نشد';}});
 const print=document.createElement('button');print.type='button';print.textContent='چاپ کاربرگ';
 print.addEventListener('click',()=>{const win=window.open('','_blank');if(!win){print.textContent='اجازه بازشدن پنجره چاپ را بده';return;}const style=win.document.createElement('style');style.textContent='body{font-family:Tahoma,Arial,sans-serif;direction:rtl;white-space:pre-wrap;line-height:2;padding:24px;color:#111}h2{font-size:20px}';const heading=win.document.createElement('h2');heading.textContent='کاربرگ آموزشی رفیق‌یار';const body=win.document.createElement('main');body.textContent=raw;win.document.head.appendChild(style);win.document.body.append(heading,body);win.focus();win.print();});
 actions.append(copy,print);out.appendChild(actions);
}
function renderFormattedAnswer(out,raw){out.textContent='';const box=document.createElement('div');box.className='ryal-formatted-answer';const lines=String(raw||'').replace(/\r/g,'').split('\n');for(const line of lines){const p=document.createElement(/^\s*[-•]\s+/.test(line)?'div':'p');p.className='ryal-answer-line';const clean=line.replace(/^\s*[-•]\s+/,'').replace(/^\s*\d+[.)]\s+/,'');const re=/\*\*(.+?)\*\*/g;let last=0,m;while((m=re.exec(clean))){if(m.index>last)p.appendChild(document.createTextNode(clean.slice(last,m.index)));const strong=document.createElement('strong');strong.textContent=m[1];p.appendChild(strong);last=re.lastIndex;}if(last<clean.length)p.appendChild(document.createTextNode(clean.slice(last)));if(!clean.trim())p.textContent=' ';box.appendChild(p);}out.appendChild(box);}
async function callAI(mode,question,subject,resultId,extra={}){const out=$(resultId),button=extra.button;if(!out)return;if(!client){out.textContent='اتصال به سرویس رفیق‌یار برقرار نیست. صفحه را تازه‌سازی کن.';return;}if(!question.trim()){out.textContent='لطفاً موضوع یا سؤال را وارد کن.';return;}if(button){button.disabled=true;button.dataset.oldText=button.textContent;button.textContent='در حال آماده‌سازی…';}out.textContent='در حال دریافت راهنمایی از دستیار هوشمند…';try{const {data,error}=await client.functions.invoke('rafighyar-library-ai',{body:{mode,question,grade:Number(grade.value),subject,...extra.payload}});if(error)throw error;if(!data?.answer)throw new Error(data?.error||'پاسخی دریافت نشد.');
if(mode==='quiz'){renderInteractiveQuiz(out,data.answer);}else if(mode==='worksheet'){renderWorksheet(out,data.answer);saveStudentActivity('worksheet','کاربرگ '+subject+' پایه '+grade.value);}else{renderFormattedAnswer(out,data.answer);saveStudentActivity(mode,({topic:'آموزش موضوعی',homework:'کمک به تکلیف',tutor:'پرسش درسی'}[mode]||'پاسخ دستیار')+'؛ '+subject+' پایه '+grade.value);}}catch(e){let msg=e?.message||'ارتباط برقرار نشد.';try{if(e?.context?.json){const d=await e.context.json();msg=d?.error||d?.message||msg;}}catch(_){}if(/AI_KEY_MISSING|کلید OpenRouter/.test(msg))msg='سرویس هوش مصنوعی هنوز کلید سرور فعال ندارد؛ باید تنظیم امن آن تکمیل شود.';else if(/429|rate limit|Too Many Requests/i.test(msg))msg='سهمیه مدل رایگان فعلاً محدود شده؛ کمی بعد دوباره تلاش کن.';else if(/401|JWT|auth/i.test(msg))msg='نشست کاربری معتبر نیست؛ از حساب خارج شو و دوباره وارد شو.';out.textContent='پاسخ دریافت نشد: '+msg;}finally{if(button){button.disabled=false;button.textContent=button.dataset.oldText||'ارسال';}}}
$('ryalTopicSend').addEventListener('click',()=>{subjectForActivity=$('ryalTopicSubject').value;callAI('topic','موضوع آموزشی: '+$('ryalTopic').value,'درس '+subjectForActivity,'ryalTopicResult',{button:$('ryalTopicSend')});});
$('ryalHomeworkSend').addEventListener('click',()=>{subjectForActivity=$('ryalHomeworkSubject').value;callAI('homework',$('ryalHomeworkQuestion').value,$('ryalHomeworkSubject').value,'ryalHomeworkResult',{button:$('ryalHomeworkSend')});});
$('ryalWorksheetSend').addEventListener('click',()=>{subjectForActivity=$('ryalWorksheetSubject').value;const topic=$('ryalWorksheetTopic').value.trim();callAI('worksheet','یک کاربرگ آموزشی درباره «'+(topic||'مباحث اصلی درس')+'» بساز. تعداد دقیق سؤال‌ها: '+$('ryalWorksheetCount').value+'. سطح دشواری متناسب با پایه. در پایان پاسخ‌نامه را جداگانه بیاور.',''+$('ryalWorksheetSubject').value,'ryalWorksheetResult',{button:$('ryalWorksheetSend')});});
$('ryalQuizSend').addEventListener('click',()=>{subjectForActivity=$('ryalQuizSubject').value;const topic=$('ryalQuizTopic').value.trim();callAI('quiz','یک آزمون چهارگزینه‌ای درباره «'+(topic||'مباحث اصلی درس')+'» بساز. دقیقاً '+$('ryalQuizCount').value+' سؤال. گزینه‌ها را بنویس اما پاسخ صحیح را تا انتهای آزمون مخفی نگه دار؛ سپس پاسخ‌نامه تشریحی جداگانه بده.',''+$('ryalQuizSubject').value,'ryalQuizResult',{button:$('ryalQuizSend')});});
const imageInput=$('ryalQuestionImage'),preview=$('ryalImagePreview'),imageSend=$('ryalImageSend');let imageData='';
async function compress(file){
 const imageLike=(file.type||'').startsWith('image/')||/\\.(jpe?g|png|webp|gif|bmp|heic|heif|avif)$/i.test(file.name||'');
 if(!imageLike)throw new Error('فقط یک فایل عکس با فرمت JPG، PNG یا WEBP انتخاب کن.');
 if(!file.size)throw new Error('فایل عکس خالی است؛ دوباره عکس را انتخاب کن.');
 let source=null,bitmap=null,objectUrl='';
 try{
  if(typeof createImageBitmap==='function'){
   try{bitmap=await createImageBitmap(file);source=bitmap;}catch(_){}
  }
  if(!source){
   objectUrl=URL.createObjectURL(file);
   const img=new Image();
   img.decoding='async';
   img.src=objectUrl;
   try{if(img.decode)await img.decode();else await new Promise((resolve,reject)=>{img.onload=resolve;img.onerror=()=>reject(new Error('decode'));});}
   catch(_){throw new Error('مرورگر نتوانست این عکس را باز کند. لطفاً آن را در گالری به JPG یا PNG تبدیل کن و دوباره بفرست.');}
   source=img;
  }
  const width=Number(source.width||source.naturalWidth),height=Number(source.height||source.naturalHeight);
  if(!width||!height)throw new Error('ابعاد عکس قابل تشخیص نیست؛ یک عکس دیگر انتخاب کن.');
  const scale=Math.min(1,1600/Math.max(width,height));
  const canvas=document.createElement('canvas');
  canvas.width=Math.max(1,Math.round(width*scale));canvas.height=Math.max(1,Math.round(height*scale));
  const ctx=canvas.getContext('2d');
  if(!ctx)throw new Error('آماده‌سازی تصویر در این مرورگر ممکن نشد.');
  ctx.fillStyle='#fff';ctx.fillRect(0,0,canvas.width,canvas.height);
  ctx.drawImage(source,0,0,canvas.width,canvas.height);
  const data=canvas.toDataURL('image/jpeg',0.82);
  if(!data||data==='data:,')throw new Error('تبدیل عکس ناموفق بود؛ لطفاً عکس دیگری انتخاب کن.');
  return data;
 }finally{
  if(bitmap&&typeof bitmap.close==='function')bitmap.close();
  if(objectUrl)URL.revokeObjectURL(objectUrl);
 }
}
imageInput.addEventListener('change',async()=>{imageData='';preview.textContent='';imageSend.disabled=true;const f=imageInput.files?.[0];if(!f)return;try{if(f.size>15*1024*1024)throw new Error('حجم عکس باید کمتر از ۱۵ مگابایت باشد.');imageData=await compress(f);const img=document.createElement('img');img.src=imageData;img.alt='پیش‌نمایش سؤال';preview.appendChild(img);imageSend.disabled=false;}catch(e){preview.textContent=e.message||'خواندن عکس ممکن نشد.';}});
imageSend.addEventListener('click',async()=>{subjectForActivity='درسی';if(!imageData)return;imageSend.disabled=true;imageSend.textContent='در حال بررسی عکس…';const out=$('ryalImageResult');out.textContent='در حال ارسال عکس و بررسی سؤال…';try{if(!client)throw new Error('اتصال به سرویس رفیق‌یار برقرار نیست.');const {data,error}=await client.functions.invoke('rafighyar-library-ai',{body:{mode:'image',question:$('ryalImageNote').value.trim()||'متن سؤال داخل تصویر را بخوان و آن را متناسب با پایه دانش‌آموز، مرحله‌به‌مرحله توضیح بده. اگر چند سؤال هست، از اولین سؤال شروع کن.',grade:Number(grade.value),subject:'درسی',imageData}});if(error)throw error;if(!data?.answer)throw new Error(data?.error||'پاسخی دریافت نشد.');renderFormattedAnswer(out,data.answer);saveStudentActivity('image','حل سؤال با عکس؛ پایه '+grade.value);}catch(e){let msg=e?.message||'خطا در پردازش تصویر.';try{if(e?.context?.json){const d=await e.context.json();msg=d?.error||msg;}}catch(_){}out.textContent='عکس بررسی نشد: '+msg;}finally{imageSend.disabled=false;imageSend.textContent='بررسی عکس و توضیح سؤال';}});
})();