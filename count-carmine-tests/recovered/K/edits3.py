import json, sys
src = open(sys.argv[1], encoding='utf-8').read()
E = []
def ed(i, old, new):
    assert src.count(old) == 1, (i, src.count(old))
    E.append({'id': i, 'old_text': old, 'new_text': new})

# 3) two tabs loading at once: the one that holds cc_tab now stays awake
ed('tab-holder', "addEventListener('storage',e=>{if(e.key==='cc_tab'&&e.newValue&&e.newValue!==TABID)sleepTab()});",
   "addEventListener('storage',e=>{if(e.key!=='cc_tab'||!e.newValue)return;let c=null;try{c=localStorage.getItem('cc_tab')}catch(x){}if(c&&c!==TABID)sleepTab()});")
ed('sleep-merged', "if(SLEEP)return;SLEEP=true;try{clearTimeout(CL.tm);clearTimeout(CL.mt);CL.dirty=false}catch(e){}",
   "if(SLEEP)return;SLEEP=true;try{clearTimeout(CL.tm);clearTimeout(CL.mt);CL.dirty=false;CL.merged=0}catch(e){}")

# 1) + 5) every write says it comes from this game version; a deletion carries the moment the slot was deleted
ed('fileReq', " const r=await fetch('/__save/'+n,{method,cache:'no-store',keepalive:method!=='GET',headers:body?{'Content-Type':'application/json'}:{},body:body?JSON.stringify(body):undefined});",
   " const h={'X-CC-Game':'2'},m=SLOTS.s[n];if(body)h['Content-Type']='application/json';\n if(method==='DELETE'&&m&&+m.del)h['X-CC-Del']=String(+m.del);   /* when the slot was deleted, which may be long before the helper hears of it */\n const r=await fetch('/__save/'+n,{method,cache:'no-store',keepalive:method!=='GET',headers:h,body:body?JSON.stringify(body):undefined});")

# 2) the helper says whether a file was changed outside the game; fingerprints are recorded before every write
ed('fileDB-get-hand', "   return{exists:!!j.exists,data:()=>j.data}},", "   return{exists:!!j.exists,hand:!!j.hand,data:()=>j.data}},")
ed('fileDB-set', "  async set(d){if(n)await fileReq('PUT',n,d)},", "  async set(d){if(n){fSeen(n,d);await fileReq('PUT',n,d)}},")
ed('fileEdited', "const fileEdited=(n,file,mine)=>{const was=fLast(n);return!!was&&fHash(file)!==was&&!!mine&&fHash(mine)===was};",
   "const fileEdited=(n,hand,mine)=>{const was=fLast(n);return!!hand&&!!was&&!!mine&&fHash(mine)===was};")
ed('sync-merge', "   if(remote&&CL.file&&fileEdited(slot,remote,localDoc())&&mode!=='play')takeFile(remote);else if(remote)mergeDoc(remote);\n   const doc=localDoc();\n   if(!remote||",
   "   const hand=CL.file&&remote&&snap.hand,took=hand&&fileEdited(slot,hand,localDoc())&&mode!=='play';\n   if(took)takeFile(remote);else if(remote){mergeDoc(remote);if(hand)CL.kept=Date.now()}\n   CL.merged=slot;\n   const doc=localDoc();\n   if(took||!remote||")
ed('sync-head-merged', " if(CL.hold){cloudPush();return}", " if(CL.hold){cloudPush();return}\n if(CL.merged!==SLOT)CL.merged=0;")

# 7) + 8) a deletion known to the helper drops this browser's older copy whenever it exists, also when the slot's file is an empty save
ed('loop-drop', "   if(!d&&gone&&mine&&docT(mine)>0&&docT(mine)<gone&&mode!=='play'){\n    try{localStorage.removeItem(sKey(n));localStorage.removeItem(rKey(n))}catch(e){}\n    const m=SLOTS.s[n];if(!m||(+m.t||0)<gone)SLOTS.s[n]={n:'',t:gone,del:gone,fd:1};saveSlots();fSeen(n,null);",
   "   if(gone&&mine&&docT(mine)>0&&docT(mine)<gone&&mode!=='play'){\n    try{localStorage.removeItem(sKey(n));localStorage.removeItem(rKey(n))}catch(e){}\n    const m=SLOTS.s[n];if(!m||(+m.t||0)<gone)SLOTS.s[n]={n:'',t:gone,del:gone,fd:1};else delete m.sum;saveSlots();fSeen(n,null);")
ed('loop-take', "   if(d&&fileEdited(n,d,mine)){\n    /* changed by hand: this browser takes the file as it is */\n    localStorage.setItem(sKey(n),JSON.stringify(d.save));localStorage.setItem(rKey(n),JSON.stringify({rt:+d.rt||0,run:d.run||null}));fSeen(n,d)}",
   "   if(d&&fileEdited(n,j.hand,mine)){\n    /* changed by hand: this browser takes the file as it is, and writes it back so the helper knows the game has seen it */\n    localStorage.setItem(sKey(n),JSON.stringify(d.save));localStorage.setItem(rKey(n),JSON.stringify({rt:+d.rt||0,run:d.run||null}));const m=SLOTS.s[n];if(m)delete m.sum;await fileDB.doc(slotPath(n)).set(d)}")
ed('loop-put', "   else if(mine){if(docT(mine)>docT(d)){await fileReq('PUT',n,mine);fSeen(n,mine)}", "   else if(mine){if(docT(mine)>docT(d))await fileDB.doc(slotPath(n)).set(mine)")

# 6) the quick write on closing: once this tab has read and merged the open slot's file (any state but 'bad')
ed('pagehide', "if(CL.file&&CL.dirty&&CL.ref&&!SLEEP&&!CL.hold&&CL.state==='ok'){", "if(CL.file&&CL.dirty&&CL.ref&&!SLEEP&&!CL.hold&&CL.state!=='bad'&&CL.merged===SLOT){")
ed('openSlot-merged', "if(n!==SLOT){if(CL.ref&&CL.dirty&&CL.state!=='bad'){", "if(n!==SLOT){if(CL.ref&&CL.dirty&&CL.state!=='bad'&&(!CL.file||CL.merged===SLOT)){")
ed('openSlot-clear', "clearTimeout(CL.tm);touchSlot();loadSlot(n);if(CL.db){", "clearTimeout(CL.tm);touchSlot();loadSlot(n);CL.merged=0;if(CL.db){")

# the Save tab: say when a file changed while playing was combined rather than taken
ed('text-kept', "[CL.state]+(CL.took&&CL.state==='ok'?' The file had been changed outside the game, so the game now uses it as it is.':'')",
   "[CL.state]+(CL.state!=='ok'?'':(CL.kept||0)>(CL.took||0)?' The file had been changed outside the game while this save was in use, so the game combined it with its own progress (that way things can be added, not taken away). The changed file is kept in the \"old\" folder.':CL.took?' The file had been changed outside the game, so the game now uses it as it is.':'')")

json.dump(E, open(sys.argv[2], 'w', encoding='utf-8'), indent=1, ensure_ascii=False)
print(len(E), 'edits')
