import json, sys
src = open(sys.argv[1], encoding='utf-8').read()
E = []
def ed(i, old, new):
    assert src.count(old) == 1, (i, src.count(old))
    E.append({'id': i, 'old_text': old, 'new_text': new})

# ---------- the sleeping tab: leave full screen, block every action, never claim while prerendered
ed('sleep-fs-dirty', "if(SLEEP)return;SLEEP=true;try{clearTimeout(CL.tm);clearTimeout(CL.mt)}catch(e){}",
   "if(SLEEP)return;SLEEP=true;try{clearTimeout(CL.tm);clearTimeout(CL.mt);CL.dirty=false}catch(e){}\n /* the message cannot show over a full-screen game, so leave full screen first */\n try{if(document.fullscreenElement){const q=document.exitFullscreen();if(q&&q.catch)q.catch(()=>{})}}catch(e){}")
ed('prerender', " try{localStorage.setItem('cc_tab',TABID)}catch(e){}\n",
   " /* a copy Chrome loads ahead of time without showing it stays quiet, and starts fresh if it is shown */\n if(document.prerendering){SLEEP=true;document.addEventListener('prerenderingchange',()=>location.reload(),{once:true})}\n else try{localStorage.setItem('cc_tab',TABID)}catch(e){}\n")
ed('sleep-titleAct', "function titleAct(d){\n if(mode!=='title'||menuOpen)return;", "function titleAct(d){\n if(SLEEP||mode!=='title'||menuOpen)return;")
ed('sleep-menuAct', "function menuAct(d,id){\n if(!menuOpen||campBusy())return;", "function menuAct(d,id){\n if(SLEEP||!menuOpen||campBusy())return;")
ed('sleep-fs', "function toggleFs(){const st=$('stage');", "function toggleFs(){if(SLEEP)return;const st=$('stage');")
# a newer run taken from the file mid-island keeps this island's checkpoint, so quitting saves the run being played
ed('adoptRun', "function adoptRun(run,rt){RUN=okRun(run)?run:null;RT=rt;CKA=null;lastRunJson='';try{",
   "function adoptRun(run,rt){RUN=okRun(run)?run:null;RT=rt;if(mode!=='play')CKA=null;lastRunJson='';if(!SLEEP)try{")

# ---------- cloudSync: a deletion during the read cancels it; a change made during the write keeps the slot 'dirty';
#            in file mode a file changed outside the game (by hand) is used as it is when this browser has not changed the slot since
ed('sync-head', " const ref=CL.ref,slot=SLOT,same=()=>ref===CL.ref&&slot===SLOT;",
   " const ref=CL.ref,slot=SLOT,del=(SLOTS.s[slot]||{}).del,pn=CL.pn|0,same=()=>ref===CL.ref&&slot===SLOT&&(!CL.file||(SLOTS.s[slot]||{}).del===del);")
ed('sync-merge', "   if(remote)mergeDoc(remote);\n   const doc=localDoc();",
   "   if(remote&&CL.file&&fileEdited(slot,remote,localDoc())&&mode!=='play')takeFile(remote);else if(remote)mergeDoc(remote);\n   const doc=localDoc();")
ed('sync-done', "   if(same()){CL.state='ok';CL.last=Date.now();CL.dirty=false}}",
   "   if(same()){CL.state='ok';CL.last=Date.now();if(!CL.file||(CL.pn|0)===pn)CL.dirty=false;if(CL.file)fSeen(slot,doc)}}")
ed('push-count', "function cloudPush(){if(!CL.ref||SLEEP)return;CL.dirty=true;", "function cloudPush(){if(!CL.ref||SLEEP)return;CL.dirty=true;CL.pn=(CL.pn|0)+1;")

# ---------- the file block: deletions known to the helper, hand edits, a dead open-slot file kept in old/ before it is replaced
ed('fileReq-codes', "if(!r.ok){const e=new Error('save file '+r.status);if(r.status===409)e.code='unreadable';throw e}",
   "if(!r.ok){const e=new Error('save file '+r.status);if(r.status===409)e.code='unreadable';if(r.status===410)e.code='deleted';throw e}")
ed('fileGone', "function fileGone(n){const m=SLOTS.s[n];if(m&&m.del&&!m.fd){", "function fileGone(n){fSeen(n,null);const m=SLOTS.s[n];if(m&&m.del&&!m.fd&&!SLEEP){")
ed('fileDB-get', "  async get(){if(!n)return{exists:false};const j=await fileReq('GET',n);return{exists:!!j.exists&&!fileDead(n,j.data),data:()=>j.data}},",
   "  async get(){if(!n)return{exists:false};const j=await fileReq('GET',n);\n   /* a file of a deletion that never reached the helper: the helper moves it into old/ first, then the slot counts as empty */\n   if(j.exists&&fileDead(n,j.data)){await fileReq('DELETE',n);fileGone(n);return{exists:false}}\n   return{exists:!!j.exists,data:()=>j.data}},")
ed('helpers', "/* a slot as this browser holds it, or null */",
   """/* what this browser last knew to be in each file (a short fingerprint), to tell a file changed by hand from one this game wrote */
const fHash=d=>{const s=stable({v:1,save:(d&&d.save)||{},run:(d&&d.run)||null,rt:(d&&+d.rt)||0});let h=0x811c9dc5;for(let i=0;i<s.length;i++)h=Math.imul(h^s.charCodeAt(i),16777619);return(h>>>0).toString(16)+'.'+s.length};
function fLast(n){try{const m=JSON.parse(localStorage.getItem('cc_fsync'));return(m&&m[n])||''}catch(e){return''}}
function fSeen(n,d){if(SLEEP)return;let m=null;try{m=JSON.parse(localStorage.getItem('cc_fsync'))}catch(e){}if(!m||typeof m!=='object')m={};if(d)m[n]=fHash(d);else delete m[n];try{localStorage.setItem('cc_fsync',JSON.stringify(m))}catch(e){}}
/* the file differs from what the game last wrote, and this browser has not changed the slot since: someone changed the file */
const fileEdited=(n,file,mine)=>{const was=fLast(n);return!!was&&fHash(file)!==was&&!!mine&&fHash(mine)===was};
/* use a changed file as it is (no merge: a merge can only add, so it would undo an edit that takes something away) */
function takeFile(d){
 try{localStorage.setItem(sKey(SLOT),JSON.stringify(d.save||{}));localStorage.setItem(rKey(SLOT),JSON.stringify({rt:+d.rt||0,run:d.run||null}))}catch(e){}
 loadSlot(SLOT);touchSlot();CL.took=Date.now()}
/* a slot as this browser holds it, or null */""")
a = src.find(" for(let n=1;n<=4;n++){\n  try{if(n===SLOT||SLEEP)continue;")
b = src.find(" TSIG='';CL.ref=fileDB.doc(slotPath(SLOT));await cloudSync()}", a)
assert a > 0 and b > a
ed('fileInit-loop', src[a:b], """ for(let n=1;n<=4;n++){
  try{if(SLEEP)continue;
   const j=await fileReq('GET',n);let d=j.exists&&j.data&&typeof j.data==='object'&&j.data.save?j.data:null;
   let mine=localSlotDoc(n);
   /* deleted by another browser on this computer (the helper remembers when): this browser's older copy is dropped, not written back */
   const gone=+j.del||0;
   if(!d&&gone&&mine&&docT(mine)>0&&docT(mine)<gone&&mode!=='play'){
    try{localStorage.removeItem(sKey(n));localStorage.removeItem(rKey(n))}catch(e){}
    const m=SLOTS.s[n];if(!m||(+m.t||0)<gone)SLOTS.s[n]={n:'',t:gone,del:gone,fd:1};saveSlots();fSeen(n,null);
    if(n===SLOT)loadSlot(n);mine=null}
   if(n===SLOT)continue;   /* the open slot is merged below */
   if(d&&fileDead(n,d)){await fileDB.doc(slotPath(n)).delete();d=null}
   if(d&&fileEdited(n,d,mine)){
    /* changed by hand: this browser takes the file as it is */
    localStorage.setItem(sKey(n),JSON.stringify(d.save));localStorage.setItem(rKey(n),JSON.stringify({rt:+d.rt||0,run:d.run||null}));fSeen(n,d)}
   else if(mine){if(docT(mine)>docT(d)){await fileReq('PUT',n,mine);fSeen(n,mine)}else if(d&&fHash(d)===fHash(mine))fSeen(n,d)}
   else if(d){localStorage.setItem(sKey(n),JSON.stringify(d.save));if(d.run)localStorage.setItem(rKey(n),JSON.stringify({rt:+d.rt||0,run:d.run}));fSeen(n,d)}}catch(e){}}
""")
ed('pagehide-ok', "if(CL.file&&CL.dirty&&CL.ref&&!SLEEP&&!CL.hold&&CL.state!=='bad'){", "if(CL.file&&CL.dirty&&CL.ref&&!SLEEP&&!CL.hold&&CL.state==='ok'){")

# ---------- Save tab: the closing sentence only once a file is in use; a note after a hand-edited file was taken
ed('save-text-tail', "[CL.state]+(CL.state==='bad'?'':' The game keeps this file up to date by itself and reads it back if the browser loses its data. Save names and passwords are not in it.'):",
   "[CL.state]+(CL.took&&CL.state==='ok'?' The file had been changed outside the game, so the game now uses it as it is (the version it replaced is in the \"old\" folder).':'')+(CL.state==='bad'||!CL.file?'':' The game keeps this file up to date by itself and reads it back if the browser loses its data. Save names and passwords are not in it.'):")

json.dump(E, open(sys.argv[2], 'w', encoding='utf-8'), indent=1, ensure_ascii=False)
print(len(E), 'edits')
