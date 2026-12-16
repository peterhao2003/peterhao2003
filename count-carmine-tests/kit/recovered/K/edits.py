import json, sys
src = open(sys.argv[1], encoding='utf-8').read()
E = []
def ed(i, old, new):
    assert src.count(old) == 1, (i, src.count(old))
    E.append({'id': i, 'old_text': old, 'new_text': new})

ed('version', "const VERSION='1.3.0';", "const VERSION='1.3.1';")

# ---- one tab at a time (only on this computer; claude.ai and plain files are unchanged)
ed('tab-guard', "let SLOT=1,SLOTS={cur:1,s:{}};", """/* one tab at a time on this computer: a newer tab of the game takes over and the older one stops and saves nothing more,
   so an old tab left open can never write over newer progress. Inside Claude and as a plain file this does nothing */
const sameMac=typeof location==='object'&&location.protocol==='http:'&&(location.hostname==='localhost'||location.hostname==='127.0.0.1');
let SLEEP=false;const TABID=Math.random().toString(36).slice(2)+Date.now().toString(36);
function sleepTab(){
 if(SLEEP)return;SLEEP=true;try{clearTimeout(CL.tm);clearTimeout(CL.mt)}catch(e){}
 const d=document.createElement('div');d.id='sleep';d.setAttribute('role','alertdialog');d.setAttribute('aria-labelledby','sleep-h');
 d.innerHTML='<div><h2 id="sleep-h">The game is open in another tab</h2><p>To keep your progress safe, only one tab can play at a time, so this one has stopped and saves nothing.</p><button id="sleep-go" type="button">Play in this tab instead</button></div>';
 document.body.appendChild(d);const b=document.getElementById('sleep-go');b.onclick=()=>location.reload();try{b.focus()}catch(e){}}
if(sameMac&&typeof addEventListener==='function'){
 try{localStorage.setItem('cc_tab',TABID)}catch(e){}
 addEventListener('storage',e=>{if(e.key==='cc_tab'&&e.newValue&&e.newValue!==TABID)sleepTab()})}
let SLOT=1,SLOTS={cur:1,s:{}};""")
ed('tab-guard-css', "#title{color-scheme:dark}", """#title{color-scheme:dark}
#sleep{position:fixed;inset:0;z-index:2147483000;background:#120a22f5;color:#fff7ea;display:grid;place-items:center;padding:1.5em;font:16px/1.5 var(--body);color-scheme:dark}
#sleep>div{max-width:30em;text-align:center}
#sleep h2{font:700 1.5em var(--disp);color:#ffd24a;margin:0 0 .5em}
#sleep button{margin-top:1em;background:#d1103a;color:#fff3d6;border:1px solid #ff8aa073;border-radius:8px;padding:.65em 1.3em;font:700 1em var(--body);cursor:pointer}
#sleep button:hover,#sleep button:focus-visible{background:#b80d33}
#sleep button:focus-visible{outline:2px solid #ffd24a;outline-offset:2px}""")
ed('sleep-saveRaw', "function saveRaw(){try{", "function saveRaw(){if(SLEEP)return;try{")
ed('sleep-writeRun', "function writeRun(){try{", "function writeRun(){if(SLEEP)return;try{")
ed('sleep-sched', "function sched(){", "function sched(){if(SLEEP)return;")
ed('sleep-saveSlots', "function saveSlots(){", "function saveSlots(){if(SLEEP)return;")
ed('sleep-metaSync', "async function metaSync(){\n if(!CL.db||CL.mbusy)return;", "async function metaSync(){\n if(!CL.db||CL.mbusy||SLEEP)return;")
ed('sleep-cloudPush', "function cloudPush(){if(!CL.ref)return;", "function cloudPush(){if(!CL.ref||SLEEP)return;")
ed('sleep-cloudSync', "async function cloudSync(){\n if(!CL.ref)return;if(CL.busy){CL.again=true;return}",
   "async function cloudSync(){\n if(!CL.ref||SLEEP)return;if(CL.busy){CL.again=true;return}\n if(CL.hold){cloudPush();return}   /* a save file is being deleted: sync once that is done */")
ed('sleep-cloudSync-after-get', "  if(same()){\n   if(remote)mergeDoc(remote);", "  if(same()&&!SLEEP){\n   if(remote)mergeDoc(remote);")
ed('unreadable-state', "CL.db=null}else CL.state='err'}", "CL.db=null}else CL.state=c==='unreadable'?'bad':'err'}")

# ---- a tab in play takes the newer run from the file instead of stamping its own older one as new (file mode only)
ed('newer-run', "if(rt>RT){if(mode==='play')RT=Date.now();else adoptRun(d.run,rt)}", "if(rt>RT){if(mode==='play'&&!CL.file)RT=Date.now();else adoptRun(d.run,rt)}")

# ---- the save-file block, rewritten
a = src.find("/* ---------- the save file:"); b = src.find("/* ---------- save slots: names")
ed('file-block', src[a:b], """/* ---------- the save file: when the game is served by its own helper (server.py) on this computer, each save is also kept as a JSON file.
   The helper is dressed up as the data store above, so the same merge rules apply. Slot names and passwords stay in the browser ---------- */
const onThisMac=()=>sameMac;
async function fileReq(method,n,body){
 const r=await fetch('/__save/'+n,{method,cache:'no-store',keepalive:method!=='GET',headers:body?{'Content-Type':'application/json'}:{},body:body?JSON.stringify(body):undefined});
 if(!r.ok){const e=new Error('save file '+r.status);if(r.status===409)e.code='unreadable';throw e}
 return r.json()}
/* the newest moment a save speaks for: its unlocks (save.t) or its run (rt) */
const docT=d=>Math.max((d&&d.save&&+d.save.t)||0,(d&&+d.rt)||0);
/* a copy older than the slot's deletion is not brought back, until the game has seen that file really deleted (fd):
   a file that appears after that was put back by a person, or is a new game in that slot */
const fileDead=(n,d)=>{const m=SLOTS.s[n];return!!(m&&m.del&&!m.fd&&docT(d)<m.del)};
function fileGone(n){const m=SLOTS.s[n];if(m&&m.del&&!m.fd){m.fd=1;try{localStorage.setItem('cc_slots',JSON.stringify(SLOTS))}catch(e){}}}
const fileDB={doc(path){const n=['save','save2','save3','save4'].indexOf(path.split('/').pop())+1;   /* 0: the slot list, which has no file */
 return{
  async get(){if(!n)return{exists:false};const j=await fileReq('GET',n);return{exists:!!j.exists&&!fileDead(n,j.data),data:()=>j.data}},
  async set(d){if(n)await fileReq('PUT',n,d)},
  async delete(){if(n){await fileReq('DELETE',n);fileGone(n)}}}}};
/* a slot as this browser holds it, or null */
function localSlotDoc(n){
 if(n===SLOT)return localDoc();
 let s=null,q=null;try{s=JSON.parse(localStorage.getItem(sKey(n)))}catch(e){}try{q=JSON.parse(localStorage.getItem(rKey(n)))}catch(e){}
 const run=q&&typeof q==='object'&&okRun(q.run)?q.run:null;
 if((!s||typeof s!=='object')&&!run)return null;
 return{v:1,save:s&&typeof s==='object'?s:SAVE0(),run,rt:(q&&+q.rt)||0}}
async function fileInit(){
 if(!onThisMac()){CL.state='off';return}
 /* the state stays 'wait' until the helper has answered or not */
 let info=null;try{const r=await withTO(fetch('/__save/info',{cache:'no-store'}),5000);info=r.ok?await r.json():null}catch(e){}
 if(!info||info.app!=='count-carmine'){CL.state='off';CL.local=true;return}
 CL.file=String(info.folder||'')||'the saves folder';CL.state='sync';CL.db=fileDB;CL.uid='local';
 /* the slots that are not open (the open one is merged just below):
    - a save deleted while the helper was away loses its file now;
    - a save this browser holds is written to its file if the file is missing or older (saves from before 1.3.0 get their file here);
    - a browser that has lost its data gets them back from the files, so the save menu shows them */
 for(let n=1;n<=4;n++){
  try{if(n===SLOT||SLEEP)continue;
   const j=await fileReq('GET',n);let d=j.exists&&j.data&&typeof j.data==='object'&&j.data.save?j.data:null;
   if(d&&fileDead(n,d)){await fileDB.doc(slotPath(n)).delete();d=null}
   const mine=localSlotDoc(n);
   if(mine){if(docT(mine)>docT(d))await fileReq('PUT',n,mine)}
   else if(d&&!SLEEP){localStorage.setItem(sKey(n),JSON.stringify(d.save));if(d.run)localStorage.setItem(rKey(n),JSON.stringify({rt:+d.rt||0,run:d.run}))}}catch(e){}}
 TSIG='';CL.ref=fileDB.doc(slotPath(SLOT));await cloudSync()}
/* closing the tab: send what has not reached the file yet, without waiting to read the file first */
if(typeof addEventListener==='function')addEventListener('pagehide',()=>{if(CL.file&&CL.dirty&&CL.ref&&!SLEEP&&!CL.hold){try{const p=CL.ref.set(localDoc());if(p&&p.catch)p.catch(()=>{})}catch(e){}}});

""")

# ---- Save tab texts
a = src.find("$('sv-h').textContent="); b = src.find("{wait:'Connecting to your Claude account…',", a)
ed('save-texts', src[a:b], """const fm=CL.file||CL.local||CL.state==='wait'&&onThisMac();
 $('sv-h').textContent=fm?'Save file':'Sync between your devices';$('sv-sync').textContent=fm?'Save to the file now':'Sync now';$('sv-sync').hidden=!!CL.local;
 $('sv-cl').textContent=CL.local?'No save file here. If an older game window is still open, close it. Then double-click start-game.command, and your progress is also kept in a JSON file. The save code below works everywhere.':fm?{wait:'Looking for the save file…',sync:'Writing the save file…',ok:'Saved at '+clock(CL.last)+' to '+CL.file+'/save'+SLOT+'.json.',err:'The save file could not be written just now. Your progress is still saved in this browser. If the window that started the game was closed, or Claude started the game and that chat has ended, double-click start-game.command again.',bad:'save'+SLOT+'.json in '+CL.file+' cannot be read: it may have been changed by hand. The game will not write over it. Fix it, or move it out of that folder, then press "Save to the file now". Your progress is still saved in this browser.',off:'The save file is not available just now.'}[CL.state]+(CL.state==='bad'?'':' The game keeps this file up to date by itself and reads it back if the browser loses its data. Save names and passwords are not in it.'):""")

# ---- delete: keep a copy in old/ even when the save had no file yet; write the open slot's new empty file once that is done
ed('delete', """ if(mode==='play'||n<1||n>4||!pwOk(n,pw))return false;
 try{localStorage.removeItem(sKey(n));localStorage.removeItem(rKey(n))}catch(e){}
 const now=Date.now();SLOTS.s[n]={n:'',t:now,del:now};
 if(CL.db){try{const p=CL.db.doc(slotPath(n)).delete();if(p&&p.catch)p.catch(()=>{})}catch(e){}}
 if(n===SLOT){clearTimeout(CL.tm);CL.dirty=false;loadSlot(n);LOCKED=false}""",
""" if(mode==='play'||n<1||n>4||!pwOk(n,pw))return false;
 const keep=CL.file?localSlotDoc(n):null,open=n===SLOT;
 try{localStorage.removeItem(sKey(n));localStorage.removeItem(rKey(n))}catch(e){}
 const now=Date.now();SLOTS.s[n]={n:'',t:now,del:now};
 if(CL.file){
  /* the save is written to its file first, so the helper can move it into the "old" folder; the open slot's new empty file follows */
  const ref=fileDB.doc(slotPath(n));CL.hold=(CL.hold|0)+1;
  (keep&&docT(keep)>0?ref.set(keep):Promise.resolve()).catch(()=>{}).then(()=>ref.delete()).catch(()=>{}).then(()=>{CL.hold--;if(open&&n===SLOT)cloudPush()})}
 else if(CL.db){try{const p=CL.db.doc(slotPath(n)).delete();if(p&&p.catch)p.catch(()=>{})}catch(e){}}
 if(open){clearTimeout(CL.tm);CL.dirty=false;loadSlot(n);LOCKED=false}""")

json.dump(E, open(sys.argv[2], 'w', encoding='utf-8'), indent=1, ensure_ascii=False)
print(len(E), 'edits')
