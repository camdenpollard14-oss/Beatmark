/* ---------- accounts and friends feed (web build only, needs web/cloud.json) ---------- */
const CLOUD=/*CLOUD*/null;
if(CLOUD?.url&&!window.claude?.use&&!phone){
const AK='beatmark.account';let acc=null,st=null,feed=null,more=false,err='',mode='join',loading=false,friendCode='',half=null;
/* a reset survives leaving the app to read the email */
const RK='beatmark.reset';let mail='';try{const q=JSON.parse(localStorage.getItem(RK)||'null');if(q&&Date.now()-q.at<36e5){mail=String(q.mail);mode='code'}}catch{}
const pending=m=>{mail=m||'';half=null;try{m?localStorage.setItem(RK,JSON.stringify({mail:m,at:Date.now()})):localStorage.removeItem(RK)}catch{}};
try{acc=JSON.parse(localStorage.getItem(AK)||'null')}catch{}
const keep=a=>{acc=a;try{a?localStorage.setItem(AK,JSON.stringify(a)):localStorage.removeItem(AK)}catch{}};
const OFF='You are offline, or the friends service is not answering. Your own log still works.';
async function call(path,body,token,method='POST'){
  let r;const c=new AbortController(),t=setTimeout(()=>c.abort(),15000);
  try{r=await fetch(CLOUD.url+path,{method,signal:c.signal,headers:{apikey:CLOUD.key,'Content-Type':'application/json',...(token&&{Authorization:'Bearer '+token})},body:JSON.stringify(body||{})})}catch{throw Object.assign(new Error(OFF),{net:true})}finally{clearTimeout(t)}
  const j=await r.json().catch(()=>null);if(r.ok)return j;
  const code=j?.error_code||j?.code,known={invalid_credentials:'That email and password do not match.',user_already_exists:'That email already has an account. Choose Sign in.',email_exists:'That email already has an account. Choose Sign in.',weak_password:'Choose a longer password.',over_request_rate_limit:'Too many tries. Wait a few minutes.',email_address_invalid:'Check the email address.',otp_expired:'That code is wrong or has run out. Check it, or ask for a new one.',otp_disabled:'That code is wrong or has run out.',same_password:'That is your old password. Choose a new one.',over_email_send_rate_limit:'A code was sent a moment ago. Wait a minute, then try again.',email_address_not_authorized:'Reset emails are not set up yet. Ask the person who invited you.',signup_disabled:'New accounts are switched off right now.'};
  throw Object.assign(new Error(known[code]||(code==='P0001'&&j.message)||(r.status>=500?OFF:'Something went wrong. Try again.')),{status:r.status})}
const session=j=>keep({at:j.access_token,rt:j.refresh_token,exp:Date.now()+(j.expires_in||3600)*1e3});
let ref=null;const renew=()=>ref??=call('/auth/v1/token?grant_type=refresh_token',{refresh_token:acc.rt}).then(session,e=>{if(!e.net&&e.status<500)out();throw e}).finally(()=>ref=null);
const out=()=>{keep(null);st=feed=null};
async function rpc(name,args){if(!acc)throw new Error('Sign in first.');if(acc.exp<Date.now()+6e4)await renew();
  try{return await call('/rest/v1/rpc/bm_'+name,args,acc?.at)}catch(e){if(e.status!==401)throw e;await renew();return call('/rest/v1/rpc/bm_'+name,args,acc?.at)}}
/* what others see: finished sets only, never notes */
const forFriends=s=>{const ex=s.ex.map(e=>({...e,sets:doneSets(e)})).filter(e=>e.sets.length),pb=[];
  for(const q of pbs(s.id)){const o=s.ex.find(e=>e.id===q.e),i=doneSets(o).indexOf(o.sets[q.i]);if(i>=0&&!pb.includes(q.e+':'+i))pb.push(q.e+':'+i)}return{name:s.name,start:s.start,end:s.end,ex,pb}};
/* what arrives was written by someone else: rebuild it from known fields */
const fromFriend=p=>{try{const b=p.body,d={id:'x',...clean('s-x',{...b,ex:b.ex.slice(0,60)})};if(!isFinite(d.start))return null;d.pb=(Array.isArray(b.pb)?b.pb:[]).map(String).slice(0,200);return{id:String(p.id),by:String(p.by),mine:!!p.mine,at:p.at,s:d}}catch{return null}};
async function load(add){if(!acc||loading)return;loading=true;err='';
  try{const s=await rpc('state');if(s.me){const f=await rpc('feed',{before:add&&feed?.length?feed.at(-1).at:null});more=f.length===15;const n=f.map(fromFriend).filter(Boolean);feed=add?[...feed,...n]:n}st=s;if(s.me&&!add)checkBackup()}catch(e){err=e.message}
  loading=false;if(tab==='friends'||open)lazy()}
const fail=e=>{const o=$('q-er');if(o){o.textContent=e.message;o.hidden=false}else toast(e.message)};
const busyBtn=async(b,f)=>{if(b)b.disabled=true;try{await f()}catch(e){fail(e)}finally{if(b)b.disabled=false}};
const post=p=>{const s=p.s,t=sums(s),mins=s.end?Math.max(1,Math.round((s.end-s.start)/6e4)):0,g=graphData(s).sort((a,b)=>b.g.reduce((n,q)=>n+q.bars.length,0)-a.g.reduce((n,q)=>n+q.bars.length,0))[0];
  return`<article class="post"><header><b>${p.mine?'You':'@'+esc(p.by)}</b><span>${esc(day(s.start))}</span></header><div class="board"><h3>${esc(s.name)}</h3><div class="facts">${mins?`<span><b>${mins}</b>min</span>`:''}<span><b>${t.n}</b>${t.n===1?'set':'sets'}</span>${t.v?`<span><b>${Math.round(wOut(t.v)).toLocaleString()}</b>${W()} lifted</span>`:''}${t.d?`<span><b>${cut(dOut(t.d))}</b>${D()}</span>`:''}</div>${g?`<p class="ct">${g.title}</p>${plot(g.g)}<output class="read">Tap a point to see the set.${s.pb.length?' Yellow points are PBs.':''}</output>`:''}</div>
  <details><summary>Every set</summary>${s.ex.map(e=>`<p><b>${esc(e.name)}</b><br>${doneSets(e).map(x=>esc(setText(e.type,x))).join(', ')}</p>`).join('')}</details>
  ${p.mine?'':`<button class="text bad" data-a="fReport" data-id="${esc(p.id)}">Report</button>`}</article>`};
const pn='<p style="margin-bottom:12px"><a href="privacy.html" target="_blank" rel="noopener" style="color:var(--link);display:inline-block;padding:10px 0">Read the privacy notice</a></p>';
const er='<p class="bad" id="q-er" role="alert" hidden style="margin-bottom:12px"></p>';
const joinBits=`<label class="fld">Invite code<input name="code" required autocomplete="off" autocapitalize="none" spellcheck="false" value=""></label><label class="fld">Username<input name="user" required minlength="3" maxlength="20" pattern="[A-Za-z0-9_]{3,20}" title="3 to 20 letters, numbers or underscores" autocomplete="username" autocapitalize="none" spellcheck="false"></label>`;
function resetView(){const c=mode==='code';
  return board(top()+`<h1>${c?'Choose a new password':'Forgotten password'}</h1><p style="margin-top:6px">${c?`If ${esc(mail)} has an account, a code is on its way. Check your spam folder too.`:'We will email you a code to set a new one.'}</p>`)+`<main class="in"><section><form data-form="${mode}" style="max-width:520px">${c?`<input type="hidden" autocomplete="username" value="${esc(mail)}"><label class="fld">Code from the email<input name="otp" required inputmode="numeric" autocomplete="one-time-code" pattern="[0-9 ]{6,12}" title="The numbers from the email"></label><label class="fld">New password<input name="pass" type="password" required minlength="10" autocomplete="new-password"></label>`:`<label class="fld">Email<input name="email" type="email" required autocomplete="email" value="${esc(mail)}"></label>`}${er}<button class="main" id="q-go">${c?'Save new password':'Email me a code'}</button> <button type="button" class="text" data-a="fMode" data-v="${c?'reset':'in'}">${c?'Send a new code':'Back to sign in'}</button>${c?' <button type="button" class="text" data-a="fMode" data-v="in">Cancel</button>':''}</form></section></main>`}
function view(){
  if(!acc&&(mode==='reset'||mode==='code'))return resetView();
  if(!acc)return board(top()+'<h1>Train with friends</h1><p style="margin-top:6px">See the workouts your friends choose to share, and share yours.</p>')+`<main class="in"><section><div class="tabs" role="group" style="max-width:520px;margin:0 0 20px"><button class="soft" id="q-j" data-a="fMode" data-v="join" aria-pressed="${mode==='join'}">Join</button><button class="soft" id="q-i" data-a="fMode" data-v="in" aria-pressed="${mode==='in'}">Sign in</button></div>
   <form data-form="${mode}" style="max-width:520px">${mode==='join'?joinBits:''}<label class="fld">Email<input name="email" type="email" required autocomplete="email"></label><label class="fld">Password<input name="pass" type="password" required minlength="${mode==='join'?10:1}" autocomplete="${mode==='join'?'new-password':'current-password'}"></label>${mode==='join'?`<label class="chk"><input type="checkbox" name="age" required><span>I am 16 or over.</span></label>`:''}${mode==='join'?pn:''}${er}<button class="main" id="q-go">${mode==='join'?'Create account':'Sign in'}</button>
   <p class="empty">${mode==='join'?'Your account keeps your email, username, friends and only the workouts you choose to share. Only Beatmark’s owner can see your email, and your notes are never shared. Online backup is off unless you turn it on. You can delete it all at any time.':''}</p>${mode==='in'?'<button type="button" class="text" id="q-f" data-a="fMode" data-v="reset" style="padding:0">Forgotten your password?</button>':''}</form></section></main>`;
  if(!st)return board(top()+'<h1>Friends</h1>')+`<main class="in"><section><p class="empty" role="status">${err?esc(err):'Loading…'}</p>${err?'<button class="soft" style="margin-top:14px" data-a="fLoad">Try again</button> <button class="text" data-a="fOut">Sign out</button>':''}</section></main>`;
  if(!st.me)return board(top()+'<h1>One more step</h1>')+`<main class="in"><section><form data-form="finish" style="max-width:520px">${joinBits}${pn}${er}<button class="main">Finish joining</button> <button type="button" class="text" data-a="fOut">Sign out</button></form></section></main>`;
  const ok=st.friends.filter(f=>f.ok),ask=st.friends.filter(f=>!f.ok&&!f.mine);
  return board(top()+`<h1>Friends</h1><div class="facts"><span>@${esc(st.me)}</span><span><b>${ok.length}</b>${ok.length===1?'friend':'friends'}</span></div>`)+`<main class="in"><section><div class="row"><button class="main" id="q-p" data-a="fPeople">Friends and account${ask.length+st.reports.length?` (${ask.length+st.reports.length})`:''}</button><button class="soft" id="q-r" data-a="fLoad">Refresh</button></div>${err?`<p class="empty" role="status">${esc(err)}</p>`:''}
   ${feed?.length?`<div class="feed">${feed.map(post).join('')}</div>${more?'<button class="soft" style="margin-top:16px" id="q-m2" data-a="fMore">Show more</button>':''}`:`<p class="empty" style="margin-top:20px">Nothing shared yet. ${ok.length?'':'Add a friend by their username. '}To share one of yours, open it from History and choose Share with friends.</p>`}</section></main>`}
function people(){
  const f=st.friends,L=(h,l)=>l.length?`<h3 style="margin-top:20px">${h}</h3>${l.join('')}`:'',row=(n,b)=>`<div class="it"><div><b>@${esc(n)}</b></div><div class="row" style="flex:none">${b}</div></div>`,bt=(a,n,t,c='soft',x='')=>`<button class="${c}" data-a="${a}" data-n="${esc(n)}" ${x} aria-label="${t} ${esc(n)}">${t}</button>`;
  dlg.innerHTML=`<header><h2>Friends and account</h2><button class="soft" data-a="close">Close</button></header><form data-form="add" class="row" style="flex-wrap:nowrap"><input name="user" required maxlength="21" placeholder="Friend’s username" aria-label="Friend’s username" autocomplete="off" autocapitalize="none" spellcheck="false"><button class="main">Add</button></form>${er}
  ${L('Wants to be friends',f.filter(x=>!x.ok&&!x.mine).map(x=>row(x.name,bt('fAns',x.name,'Accept','main','data-y="1"')+bt('fAns',x.name,'Decline'))))}
  ${L('Your friends',f.filter(x=>x.ok).map(x=>row(x.name,bt('fAns',x.name,'Remove')+bt('fBlock',x.name,'Block','text bad','data-y="1"'))))}
  ${L('Waiting for an answer',f.filter(x=>!x.ok&&x.mine).map(x=>row(x.name,bt('fAns',x.name,'Cancel'))))}
  ${L('Blocked',st.blocked.map(n=>row(n,bt('fBlock',n,'Unblock'))))}
  ${st.owner?`<h3 style="margin-top:20px">Invite people</h3><p class="empty" style="margin-bottom:10px">One code lets up to 5 people join and lasts 14 days.</p>${friendCode?`<p class="num" style="text-align:start;user-select:all;margin-bottom:12px">${esc(friendCode)}</p>`:''}<button class="soft" data-a="fInvite">Make an invite code</button>
   ${L('Reported workouts',st.reports.map(r=>`<div class="it"><div><b>${esc(r.title||'Workout')} by @${esc(r.author)}</b><small>@${esc(r.by)} said: ${esc(r.reason)}</small><div class="row" style="margin-top:8px"><button class="soft" data-a="fMod" data-id="${esc(r.id)}" data-v="keep">Keep</button><button class="soft" data-a="fMod" data-id="${esc(r.id)}" data-v="post">Remove workout</button><button class="text bad" data-a="fMod" data-id="${esc(r.id)}" data-v="person">Remove person</button></div></div></div>`))}`:''}
  <h3 style="margin-top:24px">Your account</h3><p class="empty" style="margin-bottom:10px">Signed in as @${esc(st.me)}. Your workout log stays on this device either way.</p><div class="row"><button class="soft" data-a="fOut">Sign out</button><button class="text bad" data-a="fLeave">Delete account</button></div>`;
  if(!dlg.open)dlg.showModal()}
const again=async()=>{loading=false;await load();if(dlg.open&&st?.me)people()};
const act=(n,a)=>busyBtn(null,async()=>{await rpc(n,a);await again()});
const sharedNow=id=>st?.shared?.includes(id);
Object.assign(A,{
 fMode(d){if(d.v==='in')pending();mode=d.v;render()},fLoad(){st||render();load()},fMore(){load(true)},fPeople(){people()},
 fAns:d=>act('answer',{name:d.n,yes:!!d.y}),fBlock:d=>act('block',{name:d.n,on_:!!d.y}),fMod:d=>act('moderate',{report:d.id,act:d.v}),
 fInvite:()=>busyBtn(null,async()=>{friendCode=await rpc('invite');people()}),
 fOut(){const t=acc?.at;link(null);srv=null;out();if(t)call('/auth/v1/logout',{},t).catch(()=>{});dlg.close();render()},
 fLeave(){dlg.innerHTML=`<header><h2>Delete account?</h2><button class="soft" data-a="close">Close</button></header><p>This removes your login, friends and every workout you shared. It cannot be undone. The workouts on this device stay.</p>${er}<div class="row" style="margin-top:16px"><button class="soft bad" data-a="fGone">Delete my account</button><button class="soft" data-a="close">Keep it</button></div>`},
 fGone:()=>busyBtn(null,async()=>{await rpc('leave');link(null);srv=null;out();dlg.close();mode='join';render();toast('Account deleted.')}),
 fReport(d){dlg.innerHTML=`<header><h2>Report this workout</h2><button class="soft" data-a="close">Close</button></header><form data-form="report" data-id="${esc(d.id)}"><label class="fld">What is wrong with it?<input name="why" required maxlength="300"></label>${er}<button class="main">Send report</button><p class="empty">It goes to Beatmark’s owner, and you will not see this workout again. To stop seeing someone, block them under Friends and account.</p></form>`;dlg.showModal()},
 fShare:d=>busyBtn($('b-fr'),async()=>{const on=sharedNow(d.id);if(on)await rpc('unshare',{sid:d.id});else await rpc('share',{sid:d.id,body:forFriends({id:d.id,...docs[d.id]})});
   toast(on?'Friends can no longer see this workout.':'Shared with your friends.');loading=false;await load()})});
document.addEventListener('submit',e=>{const f=e.target.closest('[data-form]');if(!f)return;e.preventDefault();const v=k=>f.elements[k]?.value.trim(),k=f.dataset.form,user=()=>v('user').replace(/^@/,'');
  busyBtn(f.querySelector('button:not([type=button])'),async()=>{const o=$('q-er');if(o)o.hidden=true;
    if(k==='add'){const r=await rpc('request',{name:user()});toast(r==='friends'?'You are now friends.':'Request sent.');return again()}
    if(k==='report'){await rpc('report',{post:f.dataset.id,reason:v('why')});dlg.close();toast('Report sent.');return again()}
    if(k==='reset'){const m=v('email');await call('/auth/v1/recover',{email:m});pending(m);mode='code';return render()}
    if(k==='code'){ /* the code works once: keep what it unlocked if the new password is refused */
      half??=await call('/auth/v1/verify',{type:'recovery',email:mail,token:v('otp').replace(/\s/g,'')});
      await call('/auth/v1/user',{password:f.elements.pass.value},half.access_token,'PUT');
      session(half);pending();mode='in';call('/auth/v1/logout?scope=others',{},acc.at).catch(()=>{});toast('Password changed. You are signed in.')}
    else if(k!=='finish'){const j=await call('/auth/v1/'+(k==='in'?'token?grant_type=password':'signup'),{email:v('email'),password:f.elements.pass.value});
      if(!j?.access_token)throw new Error('Check your email to confirm the address, then sign in.');session(j)}
    if(k!=='in'&&k!=='code')try{await rpc('join',{code:v('code'),username:user()})}catch(x){if(k==='finish')throw x;st={me:null};render();throw x}
    document.activeElement?.blur();offered=true;st=null;loading=false;render();await load()})});
/* ---------- online backup: off until turned on, newest change to each workout wins ---------- */
const BK='beatmark.backup';let bk=null,srv=null,bErr='',bBusy=false,bT=0,stuck=0,offered=false;
try{bk=JSON.parse(localStorage.getItem(BK)||'null')}catch{}
const link=v=>{bk=v;bErr='';try{v?localStorage.setItem(BK,JSON.stringify(v)):localStorage.removeItem(BK)}catch{}status()};
const waiting=()=>Object.keys(dirty).filter(id=>docs[id]);
async function pull(){let r;do{r=await rpc('backup_pull',{gen:bk.gen,after:bk.cur});let ch=false;
  for(const q of r.docs)if(take(q.id,q.doc))ch=true;
  if(ch){cache=null;local();lazy()}link({...bk,cur:r.cursor})}while(r.more)}
async function push(){for(let ids;(ids=waiting().slice(0,40)).length;){const sent=ids.map(id=>[id,docs[id].u]),bad=await rpc('backup_push',{gen:bk.gen,docs:ids.map(id=>({id,doc:docs[id]}))});stuck+=bad.length;
  for(const[id,u]of sent)if(dirty[id]===undefined||docs[id]?.u===u)delete dirty[id];local()}}
async function sync(fetchToo){
  if(!bk||!acc)return status();if(bBusy)return;bBusy=true;status();
  try{if(fetchToo)await pull();await push();bErr='';link({...bk,ok:Date.now()})}
  catch(e){if(e.message==='backup_off'){link(null);srv={};toast('Online backup was turned off on another device.')}else{bErr=e.message;clearTimeout(bT);bT=setTimeout(()=>sync(true),60000)}}
  finally{bBusy=false;status()}
  if(bk&&!bErr&&waiting().length){clearTimeout(bT);bT=setTimeout(sync,3000)}}
/* joining a device to a backup merges both, so it only ever happens when the person asks */
async function joinBackup(gen){link({gen,cur:0});stuck=0;for(const id in docs)dirty[id]=docs[id].u;local();await sync(true);if(bErr)throw new Error(bErr)}
async function checkBackup(){try{srv=await rpc('backup_state')}catch(e){if(e.status===404)srv=null;return}
  if(bk&&bk.gen!==srv.gen)link(null);
  if(bk)sync(true);else if(srv.gen&&offered&&!dlg.open){offered=false;A.bAsk()}offered=false}
const keepBits=`<p class="empty">Your workouts, notes and settings are stored with Supabase. Friends cannot see them. Beatmark’s owner could, but only looks if you ask for help. <a href="privacy.html" target="_blank" rel="noopener" style="color:var(--link)">Privacy notice</a></p>`;
const backupSettings=()=>`<h3>Online backup</h3>${!acc||!st?.me?`<p class="empty" style="margin-bottom:22px">${bk?'Paused because you are signed out. Sign in under Friends to carry on.':'Join or sign in under Friends to keep a copy of your workouts online.'}</p>`:!srv?'<p class="empty" style="margin-bottom:22px">Not available right now.</p>':bk?`<p class="empty">On. ${bErr?esc(bErr)+' It will try again by itself.':waiting().length?'Some changes are still waiting to be backed up.':'Everything is backed up'+(bk.ok?', '+new Date(bk.ok).toLocaleString(undefined,{day:'numeric',month:'short',hour:'numeric',minute:'2-digit'}):'')+'.'}${stuck?' '+pl(stuck,'workout')+' could not be backed up because it is too big.':''}</p><div class="row" style="margin:10px 0 22px"><button class="soft" data-a="bNow">Back up now</button><button class="text bad" data-a="bOff">Turn off</button></div>`:`<p class="empty">${srv.gen?`Your account has a backup with ${pl(srv.count,'workout')}, but this device is not using it.`:'Off. Turn it on to get your workouts back if you lose or change your phone.'}</p><button class="soft" style="margin:10px 0 22px" data-a="bAsk">${srv.gen?'Use my backup on this device':'Turn on online backup'}</button>`}`;
const head=t=>`<header><h2>${t}</h2><button class="soft" data-a="close">Close</button></header>`,openDlg=()=>{if(!dlg.open)dlg.showModal()};
Object.assign(A,{
 bAsk(){const n=all().length;dlg.innerHTML=srv.gen?`${head('Get your workouts back?')}<p>Your online backup has ${pl(srv.count,'workout')}.${n?` The ${pl(n,'workout')} already on this device will be added to it, so only do this if they are yours.`:''}</p>${er}<div class="row" style="margin-top:16px"><button class="main" data-a="bGo">Use my backup here</button><button class="soft" data-a="close">Not now</button></div>`
   :`${head('Turn on online backup?')}<p>Every change is copied to your account. Sign in on another phone to get it all back.${n?` The ${pl(n,'workout')} on this device will be added, so only do this if they are yours.`:''}</p>${keepBits}${er}<div class="row" style="margin-top:16px"><button class="main" data-a="bGo">Turn on</button><button class="soft" data-a="close">Not now</button></div>`;openDlg()},
 bGo:()=>busyBtn(dlg.querySelector('[data-a=bGo]'),async()=>{const g=srv.gen||await rpc('backup_on');await joinBackup(g);srv=await rpc('backup_state');dlg.close();render();toast(`Online backup is on, with ${pl(srv.count,'workout')}.`)}),
 bNow:()=>busyBtn(dlg.querySelector('[data-a=bNow]'),async()=>{await sync(true);A.settings()}),
 bOff(){dlg.innerHTML=`${head('Turn off online backup?')}<p>This deletes the online copy for all your devices. The workouts on this device stay.</p>${er}<div class="row" style="margin-top:16px"><button class="soft bad" data-a="bGone">Turn off and delete copy</button><button class="soft" data-a="close">Keep it on</button></div>`;openDlg()},
 bGone:()=>busyBtn(dlg.querySelector('[data-a=bGone]'),async()=>{await rpc('backup_off');link(null);srv={};dlg.close();toast('Online backup is off and the copy is deleted.')})});
document.addEventListener('visibilitychange',()=>{if(!document.hidden)sync(true)});
const later=()=>{if(!bk)return;clearTimeout(bT);if(document.hidden)sync();else bT=setTimeout(sync,1200)};
/* a change to a shared workout reaches friends too */
const del=A.del,edt=A.edit;
A.del=d=>{const on=sharedNow(d.id);del(d);if(on)rpc('unshare',{sid:d.id}).then(()=>load()).catch(fail)};
A.edit=d=>{const was=edit===d.id;edt(d);if(was&&sharedNow(d.id))rpc('share',{sid:d.id,body:forFriends({id:d.id,...docs[d.id]})}).catch(fail)};
const nb=document.createElement('button');nb.id='n-friends';nb.dataset.a='tab';nb.dataset.v='friends';nb.textContent='Friends';document.querySelector('nav').append(nb);
Social={flush:later,settings:backupSettings,status:()=>!bk?'':!acc?'Sign in to back up':bErr?'Saved here, will back up later':waiting().length||bBusy?'Backing up…':'Backed up',view,enter:()=>load(),button:s=>st?.me?`<button class="soft" id="b-fr" data-a="fShare" data-id="${s.id}">${sharedNow(s.id)?'Stop sharing with friends':'Share with friends'}</button>`:''};
if(acc)load();
}

