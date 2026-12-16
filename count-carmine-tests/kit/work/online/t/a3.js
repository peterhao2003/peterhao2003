/* computer A, third visit: taken offline elsewhere; online again; delete here keeps the online copy */
(async()=>{try{
 rec('opens save 1',LOCKED&&openSlot(1,'newpass99'));
 await until(()=>!wsLinked(1));await settled();
 rec('taken offline on the other computer: kept here only, and the Save tab can say so',!wsLinked(1)&&WS.note==='gone'&&SAVE.mat.iron===120);
 rec('online again with the same name and password',await wsPut(slotName(1),'newpass99')==='ok'&&wsLinked(1)&&Object.keys(await store('/dump')).length===1);
 rec('deleting needs the password',!deleteSlot(1,'bad')&&wsLinked(1));
 rec('deleting it here keeps the online copy',deleteSlot(1,'newpass99')&&!wsLinked(1)&&slotSum(1).empty&&!WS.k[1]&&Object.keys(await store('/dump')).length===1);
 rec('and it can be opened again from the online copy',await wsFetch(1,'Peter Two','newpass99')==='ok'&&SLOT===1&&SAVE.mat.iron===120&&wsLinked(1));
 await settled();
}catch(e){fail(e)}finish()})();
