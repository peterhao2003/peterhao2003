/* at http://localhost with the game's own save-file helper: the file and the online copy side by side */
(async()=>{try{
 await until(()=>CL.state==='ok'||CL.state==='off'||CL.state==='err'||CL.state==='bad',10000);
 rec('this page runs with the save-file helper, and online saves are on',sameMac&&!!CL.file&&CL.state==='ok'&&wsOn(),{st:CL.state,file:CL.file});
 const file=async n=>(await fetch('/__save/'+n,{cache:'no-store',headers:{'X-CC-Game':'2'}})).json(),quiet=()=>until(()=>!CL.busy&&!CL.dirty&&!WS.busy&&!WS.again&&!CL.hold,15000);
 await store('/wipe');await farSave('Far Away','faraway99',55,86400000);   /* last played yesterday, somewhere else */
 openSlot(2,'');SAVE.best=2;SAVE.mat={iron:1,wood:1};save();await wait(1500);await quiet();
 rec('save 2 was used here and has a file',(await file(2)).exists===true);
 openSlot(1,'');deleteSlot(2,'');await wait(1500);await quiet();
 const g=await file(2);rec('then it was deleted a moment ago (the helper remembers when)',slotSum(2).empty&&g.exists===false&&+g.del>0,{g});
 const r=await wsFetch(2,'Far Away','faraway99');rec('open the online save into that same slot',r==='ok'&&SLOT===2&&SAVE.mat.iron===55,{r});
 await wait(2500);await quiet();
 rec('it stays after the file sync: it is not taken for the deleted save',SLOT===2&&SAVE.mat.iron===55&&SAVE.best===7&&wsLinked(2)&&slotName(2)==='Far Away'&&CL.state==='ok',{mat:SAVE.mat,best:SAVE.best,st:CL.state});
 let f=await file(2);rec('and its file is written',f.exists&&f.data.save.mat.iron===55,{ex:f.exists});
 SAVE.mat.iron=60;save();await pushed();await quiet();
 f=await file(2);const o=await wsOpen(WS.k[2],(await store('/dump'))[WS.k[2].id]);
 rec('new progress reaches both the file and the online copy',o.doc.save.mat.iron===60&&f.data.save.mat.iron===60&&WS.state==='ok',{o:o.doc.save.mat,f:f.data.save.mat});
 rec('the file holds no password and no name',!JSON.stringify(f).includes('faraway99')&&!/far away/i.test(JSON.stringify(f)));
}catch(e){fail(e)}finish()})();
