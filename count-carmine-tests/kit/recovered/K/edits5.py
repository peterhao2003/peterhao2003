import json, sys
src = open(sys.argv[1], encoding='utf-8').read()
E = []
def ed(i, old, new):
    assert src.count(old) == 1, (i, src.count(old))
    E.append({'id': i, 'old_text': old, 'new_text': new})
# every write tells the helper the game's own fingerprint of what it writes, so "this browser's copy is what the game last wrote"
# no longer depends on the page living long enough to note it down
ed('fp-header', "if(method==='DELETE'&&m&&+m.del)h['X-CC-Del']=String(+m.del);",
   "if(method==='DELETE'&&m&&+m.del)h['X-CC-Del']=String(+m.del);if(body)h['X-CC-Fp']=fHash(body);")
ed('get-gfp', "   return{exists:!!j.exists,edit:+j.edit||0,del:+j.del||0,data:()=>j.data}},",
   "   return{exists:!!j.exists,edit:+j.edit||0,del:+j.del||0,gfp:String(j.gfp||''),data:()=>j.data}},")
ed('fileEdited', "const fileEdited=(n,edit,mine)=>{const was=fLast(n);return edit>fEdit(n)&&!!was&&!!mine&&fHash(mine)===was};",
   "const fileEdited=(n,edit,mine,gfp)=>{const was=gfp||fLast(n);return edit>fEdit(n)&&!!was&&!!mine&&fHash(mine)===was};")
ed('sync-took', "    took=fresh&&!!was0&&fHash(mine0)===was0&&mode!=='play';",
   "    was=(snap&&snap.gfp)||was0,took=fresh&&!!was&&fHash(mine0)===was&&mode!=='play';let noted=false;")
ed('sync-gone-note', "loadSlot(slot);CL.note={n:slot,k:'gone'}}", "loadSlot(slot);CL.note={n:slot,k:'gone'};noted=true}")
ed('sync-done', "   if(same()){if(fresh&&!took&&put)CL.note={n:slot,k:'kept'};",
   "   if(same()){if(fresh&&!took&&put)CL.note={n:slot,k:'kept'};\n    if(!noted&&CL.note&&CL.note.n===slot&&CL.note.k==='gone'&&docT(doc)>0)CL.note=null;   /* new progress in that slot since */")
ed('loop-gfp', "   if(d&&fileEdited(n,edit,mine)){", "   if(d&&fileEdited(n,edit,mine,String(j.gfp||''))){")
ed('delete-note', " const keep=CL.file?localSlotDoc(n):null,open=n===SLOT;", " const keep=CL.file?localSlotDoc(n):null,open=n===SLOT;if(CL.note&&CL.note.n===n)CL.note=null;")
json.dump(E, open(sys.argv[2], 'w', encoding='utf-8'), indent=1, ensure_ascii=False)
print(len(E), 'edits')
