/* computer A, second visit: the other computer's progress arrives; rename, new password, damaged record */
(async()=>{try{
 rec('the page starts with save 1 locked, and no key in memory',LOCKED&&SLOT===1&&wsLinked(1)&&!WS.k[1]);
 rec('a wrong password does not open it',!openSlot(1,'secret13')&&LOCKED);
 rec('the right one does',openSlot(1,'secret12')&&!LOCKED);
 await until(()=>WS.k[1]);await until(()=>WS.state==='ok');
 rec("the other computer's progress arrived",SAVE.mat.iron===120&&SAVE.best===14&&SAVE.mat.wood===33,{mat:SAVE.mat,best:SAVE.best});
 const id0=WS.k[1].id;
 rec('rename an online save',await wsMove(1,'secret12','Peter Two',null)==='ok'&&slotName(1)==='Peter Two');
 let d=await store('/dump');rec('its record moved: old address gone, new one there',!d[id0]&&Object.keys(d).length===1&&WS.k[1].id!==id0&&!!d[WS.k[1].id],{n:Object.keys(d).length});
 rec('a wrong password cannot move it',await wsMove(1,'nope','Peter Three',null)==='pw'&&slotName(1)==='Peter Two');
 const id1=WS.k[1].id;
 rec('change the password of an online save',await wsMove(1,'secret12',null,'newpass99')==='ok'&&pwOk(1,'newpass99')&&!pwOk(1,'secret12'));
 d=await store('/dump');rec('moved again',!d[id1]&&Object.keys(d).length===1&&!!d[WS.k[1].id]);
 rec('too short a new password: refused, nothing changed',await wsMove(1,'newpass99',null,'abc')==='short'&&pwOk(1,'newpass99'));
 await settled();await pushed();
 await store('/spoil/'+WS.k[1].id);await wsSync();
 rec('a damaged online copy: state bad, nothing lost here',WS.state==='bad'&&SAVE.mat.iron===120&&wsLinked(1),{st:WS.state});
 await wsSync(true);rec('"Sync now" then replaces it',WS.state==='ok',{st:WS.state});
 const o=await wsOpen(WS.k[1],(await store('/dump'))[WS.k[1].id]);rec('and the record can be read again, with the new name',o.n==='Peter Two'&&o.doc.save.mat.iron===120,{n:o.n});
}catch(e){fail(e)}finish()})();
