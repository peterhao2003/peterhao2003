/* computer B, second visit: its old name and password lead nowhere now */
(async()=>{try{
 rec('starts locked on save 2',LOCKED&&SLOT===2&&wsLinked(2));
 rec('opens with the password it knows',openSlot(2,'secret12'));
 await until(()=>!wsLinked(2));await settled();
 rec('the online copy moved away: this copy stays here, marked as not online',!wsLinked(2)&&WS.note==='gone'&&SAVE.mat.iron===120&&slotLocked(2)&&slotName(2)==='Peter Test',{note:WS.note});
 rec('no record was made under the old name',Object.keys(await store('/dump')).length===1);
 rec('open it under the new name and password, in save 3',await wsFetch(3,'peter two','newpass99')==='ok'&&SLOT===3&&SAVE.mat.iron===120&&slotName(3)==='Peter Two');
 await settled();
 rec('taking it offline needs the password',await wsOff(3,'wrong')==='pw'&&wsLinked(3));
 rec('take it offline: the record is deleted, the save stays here',await wsOff(3,'newpass99')==='ok'&&!wsLinked(3)&&Object.keys(await store('/dump')).length===0&&SAVE.mat.iron===120&&slotLocked(3));
 SAVE.mat.iron=121;save();await pushed();
 rec('after that nothing is sent any more',Object.keys(await store('/dump')).length===0);
}catch(e){fail(e)}finish()})();
