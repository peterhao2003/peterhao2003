import json, sys
src = open(sys.argv[1], encoding='utf-8').read()
E = []
def ed(i, old, new):
    assert src.count(old) == 1, (i, src.count(old))
    E.append({'id': i, 'old_text': old, 'new_text': new})

# cloudSync: the take-the-file decision uses the fingerprint from before the read; hand edits are known by the helper's per-slot stamp;
# a deletion made in another browser while this tab was open empties the slot here too; notes belong to their slot
ed('sync-head', " if(CL.hold){cloudPush();return}\n if(CL.merged!==SLOT)CL.merged=0;   /* a save file is being deleted: sync once that is done */",
   " if(CL.hold){cloudPush();return}   /* a save file is being deleted: sync once that is done */\n if(CL.merged!==SLOT)CL.merged=0;")
ed('sync-was0', ",pn=CL.pn|0,same=()=>", ",pn=CL.pn|0,was0=CL.file?fLast(SLOT):'',same=()=>")
a = src.find("   const hand=CL.file&&remote&&snap.hand,")
b = src.find("if(CL.file)fSeen(slot,doc)}}", a) + len("if(CL.file)fSeen(slot,doc)}}")
assert a > 0 and b > a
ed('sync-body', src[a:b], """   const mine0=localDoc(),edit=CL.file&&remote?+snap.edit||0:0,fresh=edit>fEdit(slot),gone=CL.file?+snap.del||0:0,
    took=fresh&&!!was0&&fHash(mine0)===was0&&mode!=='play';
   if(gone&&(!remote||docT(remote)===0)&&docT(mine0)>0&&docT(mine0)<gone&&mode!=='play'){
    /* deleted in another browser while this one had it open: this browser's older copy goes too */
    try{localStorage.removeItem(sKey(slot));localStorage.removeItem(rKey(slot))}catch(e){}
    SLOTS.s[slot]={n:'',t:gone,del:gone,fd:1};saveSlots();fSeen(slot,null);loadSlot(slot);CL.note={n:slot,k:'gone'}}
   else if(took){takeFile(remote);CL.note={n:slot,k:'took'}}
   else if(remote)mergeDoc(remote);
   CL.merged=slot;
   const doc=localDoc(),put=took||!remote||stable({v:1,save:remote.save||{},run:remote.run||null,rt:+remote.rt||0})!==stable(doc);
   if(put)await withTO(ref.set(doc),12000);
   if(same()){if(fresh&&!took&&put)CL.note={n:slot,k:'kept'};CL.state='ok';CL.last=Date.now();if(!CL.file||(CL.pn|0)===pn)CL.dirty=false;if(CL.file){fSeen(slot,doc);if(edit)fEditSet(slot,edit)}}}""")

# fileDB: pass on the helper's deletion time and hand-edit stamp; record the fingerprint only after a write has arrived
ed('get-dead', "if(j.exists&&fileDead(n,j.data)){await fileReq('DELETE',n);fileGone(n);return{exists:false}}",
   "if(j.exists&&fileDead(n,j.data)){await fileReq('DELETE',n);fileGone(n);return{exists:false,del:+j.del||0}}")
ed('get-ret', "   return{exists:!!j.exists,hand:!!j.hand,data:()=>j.data}},", "   return{exists:!!j.exists,edit:+j.edit||0,del:+j.del||0,data:()=>j.data}},")
ed('set-after', "  async set(d){if(n){fSeen(n,d);await fileReq('PUT',n,d)}},", "  async set(d){if(n){await fileReq('PUT',n,d);fSeen(n,d)}},")

# fingerprint helpers: the newest hand-edit stamp this browser has dealt with, per slot
ed('fSeen', "if(d)m[n]=fHash(d);else delete m[n];try{localStorage.setItem('cc_fsync',JSON.stringify(m))}catch(e){}}",
   "if(d)m[n]=fHash(d);else{delete m[n];delete m['e'+n]}try{localStorage.setItem('cc_fsync',JSON.stringify(m))}catch(e){}}\nfunction fEdit(n){try{const m=JSON.parse(localStorage.getItem('cc_fsync'));return(m&&+m['e'+n])||0}catch(e){return 0}}\nfunction fEditSet(n,t){if(SLEEP)return;let m=null;try{m=JSON.parse(localStorage.getItem('cc_fsync'))}catch(e){}if(!m||typeof m!=='object')m={};m['e'+n]=Math.max(+m['e'+n]||0,+t||0);try{localStorage.setItem('cc_fsync',JSON.stringify(m))}catch(e){}}")
ed('fileEdited', "/* the file differs from what the game last wrote, and this browser has not changed the slot since: someone changed the file */\nconst fileEdited=(n,hand,mine)=>{const was=fLast(n);return!!hand&&!!was&&!!mine&&fHash(mine)===was};",
   "/* the helper saw a hand edit this browser has not dealt with yet, and this browser has not changed the slot since: take the file */\nconst fileEdited=(n,edit,mine)=>{const was=fLast(n);return edit>fEdit(n)&&!!was&&!!mine&&fHash(mine)===was};")
ed('takeFile', " loadSlot(SLOT);touchSlot();CL.took=Date.now()}", " loadSlot(SLOT);touchSlot()}")

# fileInit loop
ed('loop-drop', "   if(gone&&mine&&docT(mine)>0&&docT(mine)<gone&&mode!=='play'){\n    try{localStorage.removeItem(sKey(n));localStorage.removeItem(rKey(n))}catch(e){}\n    const m=SLOTS.s[n];if(!m||(+m.t||0)<gone)SLOTS.s[n]={n:'',t:gone,del:gone,fd:1};else delete m.sum;",
   "   if(gone&&mine&&docT(mine)>0&&docT(mine)<gone&&mode!=='play'&&!(d&&fHash(d)===fHash(mine))){\n    try{localStorage.removeItem(sKey(n));localStorage.removeItem(rKey(n))}catch(e){}\n    const m=SLOTS.s[n];if(!(d&&docT(d)>0&&docT(d)<gone)&&(!m||(+m.t||0)<gone))SLOTS.s[n]={n:'',t:gone,del:gone,fd:1};else if(m)delete m.sum;")
ed('loop-take', "   if(d&&fileEdited(n,j.hand,mine)){", "   const edit=+j.edit||0;\n   if(d&&fileEdited(n,edit,mine)){")
ed('loop-take-end', "const m=SLOTS.s[n];if(m)delete m.sum;await fileDB.doc(slotPath(n)).set(d)}",
   "const m=SLOTS.s[n];if(m)delete m.sum;await fileDB.doc(slotPath(n)).set(d);fEditSet(n,edit)}")
ed('loop-put', "   else if(mine){if(docT(mine)>docT(d))await fileDB.doc(slotPath(n)).set(mine);else if(d&&fHash(d)===fHash(mine))fSeen(n,d)}",
   "   else if(mine){if(docT(mine)>docT(d)&&!(d&&edit>fEdit(n)))await fileDB.doc(slotPath(n)).set(mine);else if(d&&fHash(d)===fHash(mine)){fSeen(n,d);fEditSet(n,edit)}}   /* a hand edit this browser has also changed is merged when the slot is opened */")

# a game page from before 1.3.1 still open in another tab saves only to the browser: take its progress in
ed('old-page', "/* closing the tab: send what has not reached the file yet",
   """/* a game page from before 1.3.1 still open in another tab cannot sleep, and the helper refuses its writes, so it saves only to the browser:
   take that progress in, so this tab never writes an older copy over it, and pass it on to the file (1.3.1 tabs that sleep never write) */
if(sameMac&&typeof addEventListener==='function')addEventListener('storage',e=>{
 if(SLEEP||!e.newValue||(e.key!==sKey(SLOT)&&e.key!==rKey(SLOT)))return;
 let v=null;try{v=JSON.parse(e.newValue)}catch(x){}if(!v||typeof v!=='object')return;
 if(e.key===sKey(SLOT))mergeDoc({save:v});else if(+v.rt>RT)mergeDoc({rt:+v.rt,run:v.run});
 cloudPush()});
/* closing the tab: send what has not reached the file yet""")

# Save tab notes
ed('text-notes', "[CL.state]+(CL.state!=='ok'?'':(CL.kept||0)>(CL.took||0)?' The file had been changed outside the game while this save was in use, so the game combined it with its own progress (that way things can be added, not taken away). The changed file is kept in the \"old\" folder.':CL.took?' The file had been changed outside the game, so the game now uses it as it is.':'')",
   "[CL.state]+(CL.state!=='ok'||!CL.note||CL.note.n!==SLOT?'':{took:' The file had been changed outside the game, so the game now uses it as it is.',kept:' The file had been changed outside the game while this save was in use, so the game combined it with its own progress (that way things can be added, not taken away). The changed file is kept in the \"old\" folder.',gone:' This save was deleted in another browser, so it is empty here too.'}[CL.note.k])")

json.dump(E, open(sys.argv[2], 'w', encoding='utf-8'), indent=1, ensure_ascii=False)
print(len(E), 'edits')
