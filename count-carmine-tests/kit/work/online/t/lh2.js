/* the same localhost browser again: locked at start, then both partners in step; progress from elsewhere is merged into the file too */
(async()=>{try{
 await until(()=>CL.state==='ok'||CL.state==='off'||CL.state==='err'||CL.state==='bad',10000);
 const file=async n=>(await fetch('/__save/'+n,{cache:'no-store',headers:{'X-CC-Game':'2'}})).json(),quiet=()=>until(()=>!CL.busy&&!CL.dirty&&!WS.busy&&!WS.again&&!CL.hold,15000);
 rec('starts locked on the online save',LOCKED&&SLOT===2&&wsLinked(2)&&!WS.k[2]);
 /* meanwhile the other computer earned iron */
 const k=await wsDerive('Far Away','faraway99'),o=await wsOpen(k,(await store('/dump'))[k.id]);o.doc.save.mat.iron=99;o.doc.save.t=Date.now();
 await wsReq('PUT',k.id,await wsSeal(k,'Far Away',o.doc));
 rec('open it',openSlot(2,'faraway99'));await until(()=>WS.state==='ok',10000);await wait(1500);await quiet();
 const f=await file(2);rec('progress from the other computer is here and in the file',SAVE.mat.iron===99&&f.data.save.mat.iron===99,{m:SAVE.mat,f:f.data.save.mat});
}catch(e){fail(e)}finish()})();
