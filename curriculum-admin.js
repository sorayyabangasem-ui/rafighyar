(()=> {
'use strict';
const $=id=>document.getElementById(id);
const grade=$('ryCurriculumGrade'),book=$('ryCurriculumBook'),file=$('ryCurriculumPdf'),upload=$('ryCurriculumUpload'),status=$('ryCurriculumUploadStatus');
if(!grade||!book||!file||!upload||!status)return;
let books=[];
const say=t=>{status.textContent=t;};
async function loadBooks(){
 book.replaceChildren();const pending=document.createElement('option');pending.value='';pending.textContent='در حال دریافت…';book.appendChild(pending);
 try{
  const {data,error}=await supabaseClient.from('ry_curriculum_books').select('id,grade_id,subject_id,official_title,status,is_official_verified,sort_order').eq('grade_id',Number(grade.value)).eq('curriculum_year','1405-1406').order('sort_order');
  if(error)throw error;books=data||[];book.replaceChildren();
  if(!books.length){const o=document.createElement('option');o.value='';o.textContent='برای این پایه کتابی ثبت نشده است';book.appendChild(o);return;}
  books.forEach(x=>{const o=document.createElement('option');o.value=x.id;o.textContent=x.official_title+' · '+(x.status==='published'?'منتشرشده':x.status==='file_uploaded'?'فایل بارگذاری‌شده':'در انتظار فایل');book.appendChild(o);});
 }catch(e){book.replaceChildren();const o=document.createElement('option');o.value='';o.textContent='خطا در دریافت فهرست کتاب‌ها';book.appendChild(o);say('دریافت فهرست کتاب‌ها انجام نشد: '+(e.message||e));}
}
grade.addEventListener('change',loadBooks);
upload.addEventListener('click',async()=>{
 const selected=books.find(x=>x.id===book.value),pdf=file.files&&file.files[0];
 if(!selected){say('ابتدا کتاب موردنظر را انتخاب کن.');return;}
 if(selected.status==='published'&&selected.is_official_verified){say('این کتاب قبلاً منتشر شده است؛ برای جایگزینی نسخه منتشرشده باید فرایند نسخه جدید انجام شود.');return;}
 if(!pdf){say('فایل PDF را انتخاب کن.');return;}
 if(pdf.type!=='application/pdf'&&!/\.pdf$/i.test(pdf.name)){say('فقط فایل PDF مجاز است.');return;}
 if(pdf.size<8||pdf.size>50*1024*1024){say('حجم فایل باید بیشتر از صفر و حداکثر ۵۰ مگابایت باشد.');return;}
 if(await pdf.slice(0,5).text()!=='%PDF-'){say('محتوای فایل معتبر نیست؛ فایل PDF اصلی را انتخاب کن.');return;}
 upload.disabled=true;grade.disabled=true;book.disabled=true;say('در حال بارگذاری امن فایل در فضای خصوصی رفیق‌یار…');
 const safeName=pdf.name.replace(/[^\w.\-\u0600-\u06FF]+/g,'_').slice(-90);
 const path='1405-1406/grade-'+String(selected.grade_id).padStart(2,'0')+'/'+selected.subject_id+'/'+selected.id+'/'+Date.now()+'-'+safeName;
 let uploaded=false;
 try{
  const {error:storageError}=await supabaseClient.storage.from('ry-curriculum').upload(path,pdf,{contentType:'application/pdf',cacheControl:'3600',upsert:false});
  if(storageError)throw storageError;uploaded=true;
  const {error:metaError}=await supabaseClient.from('ry_curriculum_files').insert({
   grade_id:selected.grade_id,subject_id:selected.subject_id,book_id:selected.id,
   file_kind:'official_book_pdf',title:selected.official_title,storage_bucket:'ry-curriculum',
   storage_path:path,mime_type:'application/pdf',file_size_bytes:pdf.size,
   is_official_verified:false,status:'uploaded',is_downloadable:true,is_available_offline:true
  });
  if(metaError)throw metaError;
  const {error:updateError}=await supabaseClient.from('ry_curriculum_books').update({status:'file_uploaded',is_official_verified:false,verification_note:'PDF uploaded; official edition review pending.'}).eq('id',selected.id);
  if(updateError)throw updateError;
  say('بارگذاری انجام شد. فایل در فضای خصوصی قرار دارد؛ هنوز برای دانش‌آموز منتشر نشده و باید نسخه و ترتیب آن بررسی شود.');
  file.value='';await loadBooks();
 }catch(e){
  if(uploaded){
   try{await supabaseClient.from('ry_curriculum_files').delete().eq('storage_path',path);}catch(_){}
   try{await supabaseClient.storage.from('ry-curriculum').remove([path]);}catch(_){}
  }
  say('بارگذاری کامل نشد: '+(e.message||e));
 }finally{upload.disabled=false;grade.disabled=false;book.disabled=false;}
});
loadBooks();
})();