(async function(){
"use strict";
const root=document.getElementById("ryClassroomApp");
if(!root||!window.supabaseClient&&!supabaseClient)return;
const client=window.supabaseClient||supabaseClient;
const esc=v=>String(v??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
try{
 const own=await client.rpc("ry_admin_is_owner");
 if(own.error||own.data!==true)return;
 const panel=document.createElement("section");
 panel.className="ryca-card";
 panel.innerHTML="<h3>🛡️ بررسی درخواست معلم‌ها (مدیر رفیق‌یار)</h3><div id='ryTeacherReviewList' class='ryca-status'>در حال بارگذاری…</div>";
 root.querySelector("#ryClassroomApp").appendChild(panel);
 const list=panel.querySelector("#ryTeacherReviewList");
 async function load(){
  const {data,error}=await client.rpc("ry_admin_list_teacher_applications");
  if(error){list.textContent="دریافت درخواست‌ها ناموفق بود: "+error.message;return;}
  list.innerHTML=(data||[]).map(a=>"<article class='ryca-card'><b>"+esc(a.display_name)+"</b><p>درس‌ها: "+esc((a.subjects||[]).join("، "))+" · پایه‌ها: "+esc((a.grades||[]).join("، "))+"</p><p>"+esc(a.bio)+"</p><small>وضعیت: "+esc(a.status)+"</small>"+(a.status==="pending"?"<div><button data-id='"+a.id+"' data-ok='1'>تأیید معلم</button><button class='secondary' data-id='"+a.id+"' data-ok='0'>رد درخواست</button></div>":"")+"</article>").join("")||"درخواستی ثبت نشده است.";
 }
 list.addEventListener("click",async e=>{
  const b=e.target.closest("button[data-id]");if(!b)return;
  b.disabled=true;
  const {error}=await client.rpc("ry_admin_review_teacher_application",{p_application_id:b.dataset.id,p_approve:b.dataset.ok==="1"});
  if(error){list.insertAdjacentText("afterbegin","خطا: "+error.message+" ");b.disabled=false;return;}
  await load();
 });
 await load();
}catch(e){console.warn("Teacher approval panel:",e);}
})();