/* ---------- online saves: a save with a name and a password can be opened on any computer ----------
   Every computer keeps its own saves. A save that is put online is also kept in a small online store, where it is found again
   by its name and password alone. The store never gets either of them: the record's address and its key are both worked out
   from name + password (PBKDF2-SHA-256, WSIT rounds), and the save is encrypted (AES-GCM) before it leaves this computer.
   So the store holds only scrambled records under scrambled addresses, and does not need to know who is asking.
   The store answers GET, PUT and DELETE on WSURL/s/<address>.json (a missing record reads as null). */
const wsOn=()=>!!WSURL&&typeof fetch==='function'&&typeof crypto==='object'&&!!crypto&&!!crypto.subtle&&!(window.claude&&typeof window.claude.use==='function');
const wsLinked=n=>!!(WSURL&&SLOTS.s[n]&&SLOTS.s[n].ol);   /* with online saves switched off, no save counts as online */
/* a name as renameSlot keeps it, and the form of it the address is made from (capital letters and extra spaces do not matter) */
const wsName=s=>String(s||'').replace(/[<>&"']/g,'').replace(/\s+/g,' ').trim().slice(0,18).trim(),wsNorm=s=>wsName(s).toLowerCase();
const wsB64=u=>{let s='';for(let i=0;i<u.length;i++)s+=String.fromCharCode(u[i]);return btoa(s)},wsU8=s=>{const b=atob(String(s||'')),u=new Uint8Array(b.length);for(let i=0;i<b.length;i++)u[i]=b.charCodeAt(i);return u};
/* a save with nothing in it and no password (one that was looked at and left again carries the line 'Empty') */
const wsFree=n=>{const s=slotSum(n);return(s.empty||s.text==='Empty')&&!slotLocked(n)};
const wsDocN=d=>({v:1,save:(d&&d.save)||{},run:(d&&d.run)||null,rt:(d&&+d.rt)||0});
/* name + password -> the record's address (43 letters) and the key that opens it */
async function wsDerive(name,pw){
 const e=new TextEncoder(),km=await crypto.subtle.importKey('raw',e.encode(String(pw)),'PBKDF2',false,['deriveBits']),
  b=new Uint8Array(await crypto.subtle.deriveBits({name:'PBKDF2',hash:'SHA-256',salt:e.encode('count-carmine online save 1|'+wsNorm(name)),iterations:WSIT},km,512));
 return{id:wsB64(b.subarray(0,32)).replace(/\+/g,'-').replace(/\//g,'_').replace(/=+$/,''),key:await crypto.subtle.importKey('raw',b.slice(32),'AES-GCM',false,['encrypt','decrypt'])}}
async function wsSeal(k,name,doc){
 const iv=crypto.getRandomValues(new Uint8Array(12)),ct=new Uint8Array(await crypto.subtle.encrypt({name:'AES-GCM',iv},k.key,new TextEncoder().encode(JSON.stringify({v:1,n:name,doc}))));
 return{v:1,t:Date.now(),iv:wsB64(iv),d:wsB64(ct)}}
async function wsOpen(k,rec){
 try{const o=JSON.parse(new TextDecoder().decode(await crypto.subtle.decrypt({name:'AES-GCM',iv:wsU8(rec.iv)},k.key,wsU8(rec.d))));if(o&&o.v===1&&o.doc&&typeof o.doc==='object')return o}catch(e){}
 throw{code:'bad'}}
async function wsReq(method,id,body){
 let r;try{r=await withTO(fetch(WSURL+'/s/'+id+'.json',{method,cache:'no-store',headers:body?{'Content-Type':'application/json'}:{},body:body?JSON.stringify(body):undefined}),12000)}catch(e){throw{code:'net'}}
 if(!r.ok)throw{code:'net',status:r.status};
 try{return await r.json()}catch(e){throw{code:'net'}}}
/* bring the open save and its online copy together: what another computer unlocked is added here, then this copy goes up.
   over = this copy replaces an online copy that cannot be read */
async function wsSync(over){
 const n=SLOT,k=WS.k[n];if(!wsOn()||!wsLinked(n)||!k||SLEEP)return;if(WS.busy){WS.again=true;return}
 WS.busy=true;WS.state='sync';if(menuOpen)render();
 const same=()=>n===SLOT&&wsLinked(n)&&WS.k[n]===k&&!SLEEP;
 try{
  const rec=await wsReq('GET',k.id);let o=null;
  if(rec){try{o=await wsOpen(k,rec)}catch(e){if(over!==true)throw e}}
  if(same()){
   if(!rec){const m=slotOf(n);delete m.ol;m.t=Date.now();delete WS.k[n];saveSlots();WS.state='';WS.note='gone'}   /* taken offline on another computer: it stays here, on this computer only */
   else{let ch=false;
    if(o&&stable(wsDocN(o.doc))!==stable(localDoc())){const d=o.doc,was=stable(localDoc());
     /* in the middle of a run the run on this computer stays: only the unlocks are taken in */
     if(mode==='play'){if((+d.rt||0)>RT)RT=Date.now();mergeDoc({save:d.save,rt:0})}else mergeDoc(d);
     ch=stable(localDoc())!==was}
    const doc=localDoc();
    if(!o||o.n!==slotName(n)||stable(wsDocN(o.doc))!==stable(doc))await wsReq('PUT',k.id,await wsSeal(k,slotName(n),doc));
    if(same()){WS.state='ok';WS.last=Date.now();WS.note=''}
    if(ch&&n===SLOT){touchSlot();cloudPush()}}}
 }catch(e){if(same())WS.state=e&&e.code==='bad'?'bad':'err'}
 WS.busy=false;if(WS.state==='sync')WS.state='';   /* the save was changed or closed meanwhile */
 if(WS.again){WS.again=false;wsPush()}
 TSIG='';if(menuOpen)render()}
function wsPush(){if(!WSURL||SLEEP||!wsLinked(SLOT)||!WS.k[SLOT])return;clearTimeout(WS.tm);WS.tm=setTimeout(wsSync,1500)}
/* the password of an online save was just typed: work out its address and key (kept in memory only), then sync */
async function wsArm(n,pw){
 if(!wsOn()||!wsLinked(n))return;
 try{if(!WS.k[n]){const k=await wsDerive(slotName(n),pw);if(wsLinked(n)&&!WS.k[n])WS.k[n]=k}if(n===SLOT)wsSync()}catch(e){}
 TSIG='';if(menuOpen)render()}
/* put the open save online under a name and a password. The answer is a short word for the menu */
async function wsPut(name,pw){
 const n=SLOT,lk=slotLocked(n);name=wsName(name);pw=String(pw||'');
 if(!wsOn())return'off';if(wsLinked(n))return'ok';
 if(wsNorm(name).length<3)return'name';if(lk&&!pwOk(n,pw))return'pw';if(pw.length<WSMIN)return'short';
 const k=await wsDerive(name,pw);if(await wsReq('GET',k.id))return'taken';
 if(n!==SLOT||SLEEP)return'err';
 await wsReq('PUT',k.id,await wsSeal(k,name,localDoc()));
 const m=slotOf(n);WS.mv=1;if(m.n!==name)renameSlot(n,pw,name);if(!lk)setPw(n,'',pw);WS.mv=0;
 m.ol=1;m.t=Date.now();saveSlots();WS.k[n]=k;WS.state='ok';WS.last=Date.now();WS.note='';return'ok'}
/* open an online save in an empty save of this computer. The copy is taken as it is (nothing is mixed), and stamped as new here */
async function wsFetch(n,name,pw){
 name=wsName(name);pw=String(pw||'');
 const free=()=>mode==='title'&&!menuOpen&&!SLEEP&&n>=1&&n<=4&&wsFree(n);
 if(!wsOn())return'off';if(!free())return'used';
 for(let q=1;q<=4;q++)if(wsLinked(q)&&wsNorm(slotName(q))===wsNorm(name)&&pwOk(q,pw))return'here';
 if(wsNorm(name).length<3||pw.length<WSMIN)return'none';
 const k=await wsDerive(name,pw),rec=await wsReq('GET',k.id);if(!rec)return'none';
 const o=await wsOpen(k,rec),now=Date.now(),sv=o.doc.save&&typeof o.doc.save==='object'?o.doc.save:{};if(!free())return'used';
 sv.t=now;
 try{localStorage.setItem(sKey(n),JSON.stringify(sv));localStorage.setItem(rKey(n),JSON.stringify({rt:now,run:o.doc.run||null}))}catch(e){return'err'}
 SLOTS.s[n]={n:wsNorm(o.n)===wsNorm(name)?wsName(o.n):name,t:now,ask:1,ol:1};
 WS.mv=1;setPw(n,'',pw);WS.mv=0;WS.k[n]=k;WS.state='ok';WS.last=now;WS.note='';
 if(n!==SLOT)openSlot(n,pw);else{loadSlot(n);LOCKED=false;if(CL.ref)cloudPush();wsSync()}
 touchSlot();return'ok'}
/* an online save's address comes from its name and password: changing either moves the online copy first, and only then changes it here.
   name or newPw is null when it stays as it is */
async function wsMove(n,oldPw,name,newPw){
 if(!wsOn())return'off';if(!wsLinked(n))return'err';if(!pwOk(n,oldPw))return'pw';
 name=name===null?slotName(n):wsName(name);const pw=newPw===null?String(oldPw||''):String(newPw||'');
 if(wsNorm(name).length<3)return'name';if(pw.length<WSMIN)return'short';
 const k0=WS.k[n]||await wsDerive(slotName(n),oldPw),k1=await wsDerive(name,pw);
 if(k1.id!==k0.id){
  if(await wsReq('GET',k1.id))return'taken';
  let doc=localSlotDoc(n);if(!doc){const rec=await wsReq('GET',k0.id);doc=rec?(await wsOpen(k0,rec)).doc:null}
  if(!doc||!wsLinked(n))return'err';
  await wsReq('PUT',k1.id,await wsSeal(k1,name,doc));
  try{await wsReq('DELETE',k0.id)}catch(e){}}   /* a copy left under the old name and password does no harm */
 WS.mv=1;if(slotName(n)!==name)renameSlot(n,oldPw,name);if(newPw!==null)setPw(n,oldPw,pw);WS.mv=0;
 WS.k[n]=k1;if(n===SLOT)wsPush();return'ok'}
/* take a save offline: its online copy is deleted, the save stays on this computer */
async function wsOff(n,pw){
 if(!wsOn())return'off';if(!wsLinked(n))return'ok';if(!pwOk(n,pw)||!slotLocked(n))return'pw';
 const k=WS.k[n]||await wsDerive(slotName(n),pw);await wsReq('DELETE',k.id);
 const m=slotOf(n);delete m.ol;m.t=Date.now();delete WS.k[n];saveSlots();WS.state='';WS.note='';return'ok'}
/* one online request for a menu: no second one starts meanwhile, and its answer goes to cb */
function wsUi(p,cb){
 WS.ui=1;TSIG='';if(menuOpen)render();
 p.then(r=>r,e=>e&&e.code==='bad'?'bad':'err').then(r=>{WS.ui=0;try{cb(r)}catch(e){}TSIG='';if(menuOpen)render();sched()})}
const WSERR='The online store could not be reached just now. Nothing was changed. Try again in a moment.',
 WSTX={off:'Online saves are not available here.',pw:'That password is not right.',name:'An online save needs a name of its own, 3 characters or more.',short:'An online save needs a password of '+WSMIN+' characters or more.',
  taken:'An online save with this name and password already exists. Pick another name or password.',bad:'The online copy was found, but it cannot be read.',err:WSERR};
/* the main menu's forms: true when the action was an online one and is taken care of here */
function wsTitleAct(n,a,pw,name,p2){
 const linked=wsLinked(n);if(a!=='web'&&!((a==='rename'||a==='pw')&&linked))return false;
 if(WS.ui)return true;
 const end=(r,okTx)=>{if(r==='ok'){sfx('ui_click');TS.act='';TS.msg=okTx}else{sfx('ui_deny');TS.msg=WSTX[r]||WSERR;TS.foc=1}};
 if(a==='web'){TS.msg='Looking for the save…';
  wsUi(wsFetch(n,name,pw),r=>{if(r==='ok'){sfx('ui_pick');TS.act='';TS.view='menu';TS.msg=''}
   else{sfx('ui_deny');TS.foc=1;TS.msg={none:'No online save has that name and password. Check both. In the password, capital and small letters are different.',used:'That save is not empty any more. Pick an empty one.',here:'That online save is already on this computer. Open it from this list.'}[r]||WSTX[r]||WSERR}})}
 else if(!wsOn()){sfx('ui_deny');TS.msg='This save is online, and the online store cannot be used here. Its name and password cannot be changed here.'}
 else if(a==='rename'){TS.msg='Moving the online copy…';wsUi(wsMove(n,pw,name,null),r=>end(r,'Renamed, online too. On other computers, open it with the new name.'))}
 else if(!p2){sfx('ui_deny');TS.foc=1;TS.msg='An online save needs its password: it is how other computers find it. To remove the password, take the save offline first (camp, Save tab).'}
 else{TS.msg='Moving the online copy…';wsUi(wsMove(n,pw,null,p2),r=>end(r,'Password changed, online too. On other computers, open it with the new password.'))}
 return true}
function wsMsg(t){$('ws-msg').textContent=t}
/* the camp's Save tab: put online, sync now, take offline, and the password buttons of a save that is online */
function wsCampAct(a,o,nw){
 if(WS.ui||!WSURL)return;const n=SLOT,pw=String($('ws-pw').value||''),clr=()=>{$('ws-pw').value='';$('ws-name').value=''};
 if(a==='sync'){if(WS.k[n])wsSync(WS.state==='bad');return}
 if(a==='put'){wsMsg('Putting it online…');wsUi(wsPut(SLOTS.s[n]&&SLOTS.s[n].n?SLOTS.s[n].n:$('ws-name').value,pw),r=>{if(r==='ok'){sfx('ui_click');clr();wsMsg('Done. This save is now online.')}
  else{sfx('ui_deny');wsMsg(r==='short'&&slotLocked(n)?WSTX.short+' Give this save a longer password first, above.':r==='taken'?'An online save with this name and password already exists. If it is yours, open it in an empty save from the main menu instead. Otherwise give this save another name or password first.':WSTX[r]||WSERR)}})}
 else if(a==='off'){wsMsg('Taking it offline…');wsUi(wsOff(n,pw),r=>{if(r==='ok'){sfx('ui_click');clr();wsMsg('The online copy was deleted. This save is now kept on this computer only.')}else{sfx('ui_deny');wsMsg(r==='pw'?'Type this save\'s password first.':WSTX[r]||WSERR)}})}
 else if(a==='pwoff'){sfx('ui_deny');slMsg('An online save needs its password: it is how other computers find it. Take the save offline first, below.')}
 else if(a==='pwset'){if(!nw){sfx('ui_deny');slMsg('Type the new password first.');return}
  slMsg('Moving the online copy…');wsUi(wsMove(n,o,null,nw),r=>{if(r==='ok'){sfx('ui_click');$('sl-old').value='';$('sl-new').value='';slMsg('Password changed, online too. On other computers, open this save with the new password.')}else{sfx('ui_deny');slMsg(r==='pw'?'The current password is not right.':WSTX[r]||WSERR)}})}}
function wsRender(){
 const box=$('ws-box');box.hidden=!WSURL;if(!WSURL)return;
 const n=SLOT,on=wsOn(),lk=wsLinked(n),named=!!(SLOTS.s[n]&&SLOTS.s[n].n),has=slotLocked(n),show=(id,v)=>{$(id).hidden=!v};
 $('ws-i').textContent=!on?'Online saves cannot be used in this view. Each save stays on the computer it is played on; the save code below works everywhere.'
  :lk?'This save is online as "'+slotName(n)+'". To open it on another computer: main menu, Saves, an empty save, "Open an online save", then this name and its password. '
   +(!WS.k[n]?'Getting ready…':{sync:'Sending…',ok:'The online copy was up to date at '+clock(WS.last)+'.',err:'The online store could not be reached just now. Your progress is safe on this computer, and the game tries again at the next save.',bad:'The online copy cannot be read. Your progress is safe on this computer. "Sync now" replaces the online copy with this one.'}[WS.state]||'')
   +' Every computer also keeps its own copy. The two are brought together whenever the game saves, and nothing unlocked is ever removed.'
  :(WS.note==='gone'?'This save was taken offline on another computer, so it is now kept on this computer only. ':'This save is kept on this computer only. ')
   +'Put it online and you can open it on any computer by typing its name and its password. It needs a name of its own (3 characters or more) and a password of '+WSMIN+' characters or more. The online store never gets the name or the password, and what it keeps is scrambled with them, so nobody can read it without both.';
 show('ws-name',on&&!lk&&!named);show('ws-pw',on);show('ws-put',on&&!lk);show('ws-sync',on&&lk);show('ws-off',on&&lk);
 $('ws-pw').placeholder=lk||has?'Password of this save':'New password ('+WSMIN+' characters or more)';$('ws-pw').setAttribute('aria-label',$('ws-pw').placeholder);
 for(const id of ['ws-put','ws-sync','ws-off'])$(id).disabled=!!WS.ui||(id==='ws-sync'&&(WS.busy||!WS.k[n]))}
if(typeof document==='object'&&document.addEventListener)document.addEventListener('visibilitychange',()=>{if(!WSURL)return;if(document.hidden){clearTimeout(WS.tm);wsSync()}else if(mode!=='play')wsPush()});

