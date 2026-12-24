(()=> {
 const $=id=>document.getElementById(id);
 let activeGroup=null, channel=null, loading=false, activeProfiles=new Map();
 const status=s=>{if($('ryStudyGroupsStatus'))$('ryStudyGroupsStatus').textContent=s;};
 const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
 const client=()=>typeof supabaseClient!=='undefined'?supabaseClient:null;
 const currentUser=()=>typeof user!=='undefined'?user:null;
 async function loadGroups(){
  const db=client(),me=currentUser();if(!db||!me){status('برای استفاده از گروه‌ها ابتدا وارد حساب رفیق‌یار شو.');return;}
  if(loading)return;loading=true;status('در حال دریافت گروه‌ها...');
  try{
   const {data,error}=await db.from('ry_study_groups').select('id,name,subject,grade,owner_id,created_at').order('created_at',{ascending:false});if(error)throw error;
   $('ryStudyGroupsList').innerHTML=(data||[]).map(g=>'<button type="button" class="ry-study-group-open" data-group="'+g.id+'" style="display:block;width:100%;text-align:right;margin:8px 0;padding:14px;background:#f4f3ff;color:#27234f;box-shadow:none;border:1px solid #e3e0ff"><b>👥 '+esc(g.name)+'</b><br><small>'+esc(g.subject)+' · پایه '+esc(g.grade)+'</small></button>').join('')||'<div class="note">هنوز گروهی نساخته‌ای؛ اولین گروه را بساز.</div>';
   status((data||[]).length?'گروه‌های تو آماده‌اند.':'گروهی برای نمایش وجود ندارد.');
  }catch(e){status('دریافت گروه‌ها ناموفق بود: '+(e.message||e));}finally{loading=false;}
 }
 async function createGroup(){
  const db=client();if(!db||!currentUser()){status('ابتدا وارد حساب رفیق‌یار شو.');return;}
  const name=$('ryStudyGroupName').value.trim();if(name.length<2){status('برای گروه یک نام حداقل دوحرفی بنویس.');return;}
  const btn=$('ryCreateStudyGroup');btn.disabled=true;
  try{const {data,error}=await db.rpc('ry_create_study_group',{p_name:name,p_subject:$('ryStudyGroupSubject').value,p_grade:Number($('ryStudyGroupGrade').value)});if(error)throw error;$('ryStudyGroupName').value='';await loadGroups();await openGroup(data);}
  catch(e){status('ساخت گروه انجام نشد: '+(e.message||e));}finally{btn.disabled=false;}
 }
 async function openGroup(id){
  const db=client();if(!db)return;
  try{
   const {data:g,error}=await db.from('ry_study_groups').select('*').eq('id',id).single();if(error)throw error;activeGroup=g;
   const {data:members,error:me}=await db.from('ry_study_group_members').select('user_id,role').eq('group_id',id);if(me)throw me;
   const ids=(members||[]).map(m=>m.user_id);const {data:profiles,error:pe}=await db.rpc('ry_study_group_member_profiles',{p_group_id:id});if(pe)throw pe;
   activeProfiles=new Map((profiles||[]).map(p=>[p.user_id,p]));
   const map=activeProfiles;
   $('ryStudyGroupRoomTitle').textContent='👥 '+g.name+' · '+g.subject;
   $('ryStudyGroupMembers').textContent='اعضا: '+(members||[]).map(m=>(map.get(m.user_id)?.username||'عضو')+(m.role==='owner'?' (سازنده)':'')).join('، ');
   $('ryStudyGroupInviteBox').hidden=false;$('ryStudyGroupsList').hidden=true;$('ryStudyGroupRoom').hidden=false;
   await loadMessages();if(channel)await db.removeChannel(channel);
   channel=db.channel('ry-study-group-'+id).on('postgres_changes',{event:'INSERT',schema:'public',table:'ry_study_group_messages',filter:'group_id=eq.'+id},payload=>{if(payload.new.sender_id!==currentUser()?.id)appendMessage(payload.new,activeProfiles.get(payload.new.sender_id)?.username||'عضو گروه');}).subscribe();
  }catch(e){status('باز کردن گروه ناموفق بود: '+(e.message||e));}
 }
 function appendMessage(row,name){
  const box=$('ryStudyGroupMessages');if(!box||box.querySelector('[data-message-id="'+row.id+'"]'))return;
  const mine=row.sender_id===currentUser()?.id,el=document.createElement('div');el.dataset.messageId=row.id;
  el.style.cssText='margin:8px 0;padding:9px 12px;border-radius:13px;max-width:90%;'+(mine?'margin-right:auto;background:#e8e5ff':'margin-left:auto;background:#edf2f7');
  el.innerHTML='<small>'+esc(mine?'من':name||'عضو گروه')+'</small><div style="white-space:pre-wrap;overflow-wrap:anywhere">'+esc(row.body)+'</div><small>'+new Date(row.created_at).toLocaleString()+'</small>';
  box.appendChild(el);box.scrollTop=box.scrollHeight;
 }
 async function loadMessages(){
  const db=client(),id=activeGroup?.id;if(!db||!id)return;
  const {data,error}=await db.from('ry_study_group_messages').select('id,sender_id,body,created_at').eq('group_id',id).order('created_at',{ascending:true}).limit(150);if(error)throw error;
  const {data:people,error:peopleError}=await db.rpc('ry_study_group_member_profiles',{p_group_id:id});if(peopleError)throw peopleError;
  activeProfiles=new Map((people||[]).map(p=>[p.user_id,p]));const names=new Map((people||[]).map(p=>[p.user_id,p.username]));$('ryStudyGroupMessages').innerHTML='';(data||[]).forEach(m=>appendMessage(m,names.get(m.sender_id)||'عضو گروه'));
 }
 async function sendMessage(){
  const db=client(),body=$('ryStudyGroupMessageInput').value.trim();if(!db||!activeGroup||!body)return;const btn=$('ryStudyGroupSend');btn.disabled=true;
  try{const {data,error}=await db.from('ry_study_group_messages').insert({group_id:activeGroup.id,sender_id:currentUser().id,body}).select('id,sender_id,body,created_at').single();if(error)throw error;appendMessage(data,'من');$('ryStudyGroupMessageInput').value='';}
  catch(e){status('ارسال پیام ناموفق بود: '+(e.message||e));}finally{btn.disabled=false;}
 }
 async function addMember(){
  const db=client(),code=$('ryStudyGroupFriendCode').value.trim().toUpperCase();if(!db||!activeGroup||!code)return;const btn=$('ryStudyGroupAddMember');btn.disabled=true;
  try{const {data,error}=await db.rpc('ry_add_study_group_member',{p_group_id:activeGroup.id,p_friend_code:code});if(error)throw error;$('ryStudyGroupFriendCode').value='';status(data||'دوست به گروه اضافه شد.');await openGroup(activeGroup.id);}
  catch(e){status('افزودن عضو ناموفق بود: '+(e.message||e));}finally{btn.disabled=false;}
 }
 async function back(){const db=client();if(channel&&db){await db.removeChannel(channel);channel=null;}activeGroup=null;activeProfiles=new Map();$('ryStudyGroupRoom').hidden=true;$('ryStudyGroupsList').hidden=false;loadGroups();}
 document.addEventListener('click',e=>{const b=e.target.closest('.ry-study-group-open');if(b)openGroup(b.dataset.group);});
 $('ryCreateStudyGroup')?.addEventListener('click',createGroup);$('ryStudyGroupSend')?.addEventListener('click',sendMessage);$('ryStudyGroupAddMember')?.addEventListener('click',addMember);$('ryStudyGroupBack')?.addEventListener('click',back);
 $('ryStudyGroupMessageInput')?.addEventListener('keydown',e=>{if(e.key==='Enter'&&!e.shiftKey){e.preventDefault();sendMessage();}});
 // بارگذاری خودکار هنگام ورود به صفحه؛ این حالت پس از رفرش هم اجرا می‌شود.
 const groupsPage=$('ryStudyGroupsPage');
 const isGroupsPageActive=()=>!!groupsPage?.classList.contains('ry-page-active');
 let authWaitAttempts=0,authWaitTimer=null;
 function loadGroupsWhenReady(){
  if(!isGroupsPageActive())return;
  if(currentUser()&&client()){authWaitAttempts=0;loadGroups();return;}
  if(authWaitAttempts++<40)authWaitTimer=setTimeout(loadGroupsWhenReady,250);
  else status('نشست حساب هنوز آماده نیست؛ یک‌بار دیگر وارد بخش گروه شو.');
 }
 const groupsPageObserver=groupsPage?new MutationObserver(()=>{
  if(isGroupsPageActive()){authWaitAttempts=0;clearTimeout(authWaitTimer);loadGroupsWhenReady();}
 }):null;
 if(groupsPageObserver)groupsPageObserver.observe(groupsPage,{attributes:true,attributeFilter:['class']});
 if(isGroupsPageActive())loadGroupsWhenReady();
 document.querySelector('.ry-bottom-nav [data-ry-go="study-groups"]')?.addEventListener('click',()=>{authWaitAttempts=0;clearTimeout(authWaitTimer);loadGroupsWhenReady();});
 const authClient=client();
 authClient?.auth.onAuthStateChange((_event,session)=>{
  if(session?.user&&isGroupsPageActive())setTimeout(()=>{if(currentUser())loadGroups();else loadGroupsWhenReady();},0);
 });
 document.addEventListener('visibilitychange',()=>{if(!document.hidden&&activeGroup)loadMessages().catch(()=>{});});
})();