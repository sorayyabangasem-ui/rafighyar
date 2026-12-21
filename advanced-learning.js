(()=>{'use strict';
const root=document.getElementById('ryOnlineClassesPage');if(!root||root.dataset.advancedLearning==='1')return;root.dataset.advancedLearning='1';
root.insertAdjacentHTML('afterbegin', `
 <div id="ryAdvancedLearningHome" class="ryal-home">
  <div class="ryal-hero"><div><span>🤖 دستیار آموزشی رفیق‌یار</span><h2>یادگیری پیشرفته</h2><p>بپرس، تمرین کن، عکس سؤال بفرست و قدم‌به‌قدم یاد بگیر.</p></div></div>
  <label class="ryal-grade-label">پایه تحصیلی
   <select id="ryAdvancedGrade"><option value="1">پایه اول</option><option value="2">پایه دوم</option><option value="3">پایه سوم</option><option value="4">پایه چهارم</option><option value="5">پایه پنجم</option><option value="6">پایه ششم</option><option value="7">پایه هفتم</option><option value="8">پایه هشتم</option><option value="9">پایه نهم</option></select>
  </label>
  <div class="ryal-grid">
   <button type="button" data-ryal-open="tutor"><b>💬 از من بپرس</b><small>پرسش و پاسخ درسی</small></button>
   <button type="button" data-ryal-open="image"><b>📷 حل سؤال با عکس</b><small>عکس سؤال را بفرست</small></button>
   <button type="button" data-ryal-open="homework"><b>✍️ کمک به تکالیف</b><small>حل مرحله‌به‌مرحله</small></button>
   <button type="button" data-ryal-open="topic"><b>📚 آموزش موضوعی</b><small>یادگیری یک مبحث</small></button>
   <button type="button" data-ryal-open="worksheet"><b>📝 ساخت کاربرگ</b><small>تمرین قابل چاپ</small></button>
   <button type="button" data-ryal-open="quiz"><b>🎯 آزمون هوشمند</b><small>آزمون چهارگزینه‌ای</small></button>
   <button type="button" data-ryal-open="library"><b>📚 کتابخانه درسی</b><small>کتاب‌ها و درس‌های پایه</small></button>
   <button type="button" data-ryal-open="classroom"><b>🏫 کلاس‌های آموزشی</b><small>کلاس‌ها و تکالیف</small></button>
  </div>
 </div>
 <section data-ryal-panel="tutor" hidden class="ryal-panel"><button type="button" data-ryal-home>← بازگشت</button><h3>از من بپرس</h3><div id="ryalTutorMount"></div></section>
 <section data-ryal-panel="image" hidden class="ryal-panel"><button type="button" data-ryal-home>← بازگشت</button><h3>حل سؤال با عکس</h3><p>یک عکس واضح از سؤال انتخاب کن.</p><textarea id="ryalImageNote" placeholder="اگر توضیحی داری اینجا بنویس…"></textarea><input id="ryalQuestionImage" type="file" accept="image/*"><div id="ryalImagePreview"></div><button type="button" id="ryalImageSend" disabled>بررسی عکس و توضیح سؤال</button><div id="ryalImageResult" aria-live="polite"></div></section>
 <section data-ryal-panel="homework" hidden class="ryal-panel"><button type="button" data-ryal-home>← بازگشت</button><h3>کمک به تکالیف</h3><select id="ryalHomeworkSubject"><option>ریاضی</option><option>علوم</option><option>فارسی</option><option>مطالعات اجتماعی</option><option>زبان انگلیسی</option></select><textarea id="ryalHomeworkQuestion" placeholder="صورت تکلیف را بنویس…"></textarea><button type="button" id="ryalHomeworkSend">راهنمایی کن</button><div id="ryalHomeworkResult" aria-live="polite"></div></section>
 <section data-ryal-panel="topic" hidden class="ryal-panel"><button type="button" data-ryal-home>← بازگشت</button><h3>آموزش موضوعی</h3><select id="ryalTopicSubject"><option>ریاضی</option><option>علوم</option><option>فارسی</option><option>مطالعات اجتماعی</option><option>زبان انگلیسی</option></select><textarea id="ryalTopic" placeholder="چه موضوعی را می‌خواهی یاد بگیری؟"></textarea><button type="button" id="ryalTopicSend">شروع آموزش</button><div id="ryalTopicResult" aria-live="polite"></div></section>
 <section data-ryal-panel="worksheet" hidden class="ryal-panel"><button type="button" data-ryal-home>← بازگشت</button><h3>ساخت کاربرگ</h3><select id="ryalWorksheetSubject"><option>ریاضی</option><option>علوم</option><option>فارسی</option><option>مطالعات اجتماعی</option><option>زبان انگلیسی</option></select><input id="ryalWorksheetTopic" placeholder="موضوع کاربرگ (اختیاری)"><label>تعداد سؤال <select id="ryalWorksheetCount"><option value="5">۵</option><option value="10">۱۰</option><option value="15">۱۵</option></select></label><button type="button" id="ryalWorksheetSend">ساخت کاربرگ</button><div id="ryalWorksheetResult" aria-live="polite"></div></section>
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
 #ryOnlineClassesPage .ryal-worksheet-content{white-space:pre-wrap;line-height:2}
 #ryOnlineClassesPage .ryal-worksheet-actions{display:flex;gap:8px;flex-wrap:wrap}
 @media(max-width:360px){#ryOnlineClassesPage .ryal-grid{grid-template-columns:1fr}}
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
function show(name){home.hidden=!!name;panels.forEach(p=>p.hidden=p.dataset.ryalPanel!==name);if(!name){window.scrollTo({top:0,behavior:'smooth'});return;}window.scrollTo({top:root.getBoundingClientRect().top+window.scrollY-12,behavior:'smooth'});if(name==='tutor'&&tutor){tutor.dataset.aiMode='tutor';const tg=tutor.querySelector('#ryTutorGrade');if(tg)tg.value=grade.value;}}
root.querySelectorAll('[data-ryal-open]').forEach(b=>b.addEventListener('click',()=>{const n=b.dataset.ryalOpen;show(n);if(n==='topic')$('ryalTopic').focus();if(n==='homework')$('ryalHomeworkQuestion').focus();if(n==='library'&&legacyGrade){legacyGrade.value=grade.value;legacyGrade.dispatchEvent(new Event('change',{bubbles:true}));}}));
root.querySelectorAll('[data-ryal-home]').forEach(b=>b.addEventListener('click',()=>show('')));
grade.addEventListener('change',()=>{if(legacyGrade)legacyGrade.value=grade.value;const tg=tutor?.querySelector('#ryTutorGrade');if(tg)tg.value=grade.value;});
if(legacyGrade){const saved=localStorage.getItem('ryAdvancedGrade');if(saved&&Number(saved)>=1&&Number(saved)<=9)grade.value=saved;legacyGrade.value=grade.value;grade.addEventListener('change',()=>localStorage.setItem('ryAdvancedGrade',grade.value));}
const client=window.supabaseClient||(typeof supabaseClient!=='undefined'?supabaseClient:null);
function renderInteractiveQuiz(out,raw){
 let quiz;try{const clean=String(raw).replace(/^\`\`\`(?:json)?\s*/i,'').replace(/\s*\`\`\`$/,'').trim();quiz=JSON.parse(clean);}catch(_){out.textContent=raw;return;}
 if(!Array.isArray(quiz.questions)||!quiz.questions.length){out.textContent=raw;return;}
 out.textContent='';const title=document.createElement('h4');title.textContent=quiz.title||'آزمون یادگیری پیشرفته';out.appendChild(title);
 const form=document.createElement('form');form.className='ryal-quiz-form';const valid=[];
 quiz.questions.forEach((q,i)=>{if(!Array.isArray(q.options)||q.options.length!==4||!Number.isInteger(Number(q.answer))||Number(q.answer)<0||Number(q.answer)>3)return;const block=document.createElement('fieldset');block.className='ryal-quiz-question';const legend=document.createElement('legend');legend.textContent=(i+1)+'. '+String(q.question||'سؤال');block.appendChild(legend);q.options.forEach((opt,k)=>{const label=document.createElement('label');label.className='ryal-quiz-option';const radio=document.createElement('input');radio.type='radio';radio.name='ryal-q-'+i;radio.value=String(k);radio.required=true;const span=document.createElement('span');span.textContent=String(opt);label.append(radio,span);block.appendChild(label);});form.appendChild(block);valid.push({index:i,answer:Number(q.answer),explanation:String(q.explanation||'')});});
 if(!valid.length){out.textContent=raw;return;}
 const submit=document.createElement('button');submit.type='submit';submit.textContent='ثبت پاسخ‌ها و دیدن نتیجه';form.appendChild(submit);
 const result=document.createElement('div');result.className='ryal-quiz-score';result.setAttribute('aria-live','polite');form.addEventListener('submit',e=>{e.preventDefault();let score=0;valid.forEach(q=>{const picked=form.querySelector('input[name="ryal-q-'+q.index+'"]:checked');const field=form.querySelectorAll('.ryal-quiz-question')[valid.findIndex(x=>x.index===q.index)];field.querySelectorAll('input').forEach(r=>r.disabled=true);const note=document.createElement('p');note.className='ryal-quiz-explanation';if(picked&&Number(picked.value)===q.answer){score++;note.textContent='✓ پاسخ درست است. '+q.explanation;}else{const correct=quiz.questions[q.index]?.options?.[q.answer];note.textContent='پاسخ درست: '+String(correct??'')+'. '+q.explanation;}field.appendChild(note);});submit.disabled=true;result.textContent='نتیجه تو: '+score+' از '+valid.length+' پاسخ درست';form.appendChild(result);});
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
async function callAI(mode,question,subject,resultId,extra={}){const out=$(resultId),button=extra.button;if(!out)return;if(!client){out.textContent='اتصال به سرویس رفیق‌یار برقرار نیست. صفحه را تازه‌سازی کن.';return;}if(!question.trim()){out.textContent='لطفاً موضوع یا سؤال را وارد کن.';return;}if(button){button.disabled=true;button.dataset.oldText=button.textContent;button.textContent='در حال آماده‌سازی…';}out.textContent='در حال دریافت راهنمایی از دستیار هوشمند…';try{const {data,error}=await client.functions.invoke('rafighyar-library-ai',{body:{mode,question,grade:Number(grade.value),subject,...extra.payload}});if(error)throw error;if(!data?.answer)throw new Error(data?.error||'پاسخی دریافت نشد.');
if(mode==='quiz'){renderInteractiveQuiz(out,data.answer);}else if(mode==='worksheet'){renderWorksheet(out,data.answer);}else{out.textContent=data.answer;}}catch(e){let msg=e?.message||'ارتباط برقرار نشد.';try{if(e?.context?.json){const d=await e.context.json();msg=d?.error||d?.message||msg;}}catch(_){}if(/AI_KEY_MISSING|کلید OpenRouter/.test(msg))msg='سرویس هوش مصنوعی هنوز کلید سرور فعال ندارد؛ باید تنظیم امن آن تکمیل شود.';else if(/429|rate limit|Too Many Requests/i.test(msg))msg='سهمیه مدل رایگان فعلاً محدود شده؛ کمی بعد دوباره تلاش کن.';else if(/401|JWT|auth/i.test(msg))msg='نشست کاربری معتبر نیست؛ از حساب خارج شو و دوباره وارد شو.';out.textContent='پاسخ دریافت نشد: '+msg;}finally{if(button){button.disabled=false;button.textContent=button.dataset.oldText||'ارسال';}}}
$('ryalTopicSend').addEventListener('click',()=>callAI('topic','موضوع آموزشی: '+$('ryalTopic').value,'درس '+$('ryalTopicSubject').value,'ryalTopicResult',{button:$('ryalTopicSend')}));
$('ryalHomeworkSend').addEventListener('click',()=>callAI('homework',$('ryalHomeworkQuestion').value,$('ryalHomeworkSubject').value,'ryalHomeworkResult',{button:$('ryalHomeworkSend')}));
$('ryalWorksheetSend').addEventListener('click',()=>{const topic=$('ryalWorksheetTopic').value.trim();callAI('worksheet','یک کاربرگ آموزشی درباره «'+(topic||'مباحث اصلی درس')+'» بساز. تعداد دقیق سؤال‌ها: '+$('ryalWorksheetCount').value+'. سطح دشواری متناسب با پایه. در پایان پاسخ‌نامه را جداگانه بیاور.',''+$('ryalWorksheetSubject').value,'ryalWorksheetResult',{button:$('ryalWorksheetSend')});});
$('ryalQuizSend').addEventListener('click',()=>{const topic=$('ryalQuizTopic').value.trim();callAI('quiz','یک آزمون چهارگزینه‌ای درباره «'+(topic||'مباحث اصلی درس')+'» بساز. دقیقاً '+$('ryalQuizCount').value+' سؤال. گزینه‌ها را بنویس اما پاسخ صحیح را تا انتهای آزمون مخفی نگه دار؛ سپس پاسخ‌نامه تشریحی جداگانه بده.',''+$('ryalQuizSubject').value,'ryalQuizResult',{button:$('ryalQuizSend')});});
const imageInput=$('ryalQuestionImage'),preview=$('ryalImagePreview'),imageSend=$('ryalImageSend');let imageData='';
async function compress(file){if(!file.type.startsWith('image/'))throw new Error('فقط فایل تصویری انتخاب کن.');const bitmap=await createImageBitmap(file);const scale=Math.min(1,1500/Math.max(bitmap.width,bitmap.height));const canvas=document.createElement('canvas');canvas.width=Math.round(bitmap.width*scale);canvas.height=Math.round(bitmap.height*scale);canvas.getContext('2d').drawImage(bitmap,0,0,canvas.width,canvas.height);return canvas.toDataURL('image/jpeg',0.78);}
imageInput.addEventListener('change',async()=>{imageData='';preview.textContent='';imageSend.disabled=true;const f=imageInput.files?.[0];if(!f)return;try{if(f.size>12*1024*1024)throw new Error('حجم عکس باید کمتر از ۱۲ مگابایت باشد.');imageData=await compress(f);const img=document.createElement('img');img.src=imageData;img.alt='پیش‌نمایش سؤال';preview.appendChild(img);imageSend.disabled=false;}catch(e){preview.textContent=e.message||'خواندن عکس ممکن نشد.';}});
imageSend.addEventListener('click',async()=>{if(!imageData)return;imageSend.disabled=true;imageSend.textContent='در حال بررسی عکس…';const out=$('ryalImageResult');out.textContent='در حال ارسال عکس و بررسی سؤال…';try{if(!client)throw new Error('اتصال به سرویس رفیق‌یار برقرار نیست.');const {data,error}=await client.functions.invoke('rafighyar-library-ai',{body:{mode:'image',question:$('ryalImageNote').value.trim()||'متن سؤال داخل تصویر را بخوان و آن را متناسب با پایه دانش‌آموز، مرحله‌به‌مرحله توضیح بده. اگر چند سؤال هست، از اولین سؤال شروع کن.',grade:Number(grade.value),subject:'درسی',imageData}});if(error)throw error;if(!data?.answer)throw new Error(data?.error||'پاسخی دریافت نشد.');out.textContent=data.answer;}catch(e){let msg=e?.message||'خطا در پردازش تصویر.';try{if(e?.context?.json){const d=await e.context.json();msg=d?.error||msg;}}catch(_){}out.textContent='عکس بررسی نشد: '+msg;}finally{imageSend.disabled=false;imageSend.textContent='بررسی عکس و توضیح سؤال';}});
})();