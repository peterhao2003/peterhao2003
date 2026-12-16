/* computer B, first visit: open that save with its name and password */
(async()=>{try{
 rec('a fresh computer: no saves here',slotSum(1).empty&&slotSum(2).empty&&!wsLinked(1)&&SLOT===1);
 rec('wrong password: not found',await wsFetch(2,'Peter Test','secret13')==='none');
 rec('wrong name: not found',await wsFetch(2,'Peter Tes','secret12')==='none');
 rec('the misses changed nothing',slotSum(2).empty&&!slotLocked(2)&&SLOT===1&&!SLOTS.s[2]);
 const r=await wsFetch(2,'  peter   test ','secret12');rec('right name (capitals and spaces do not matter) and password: opened',r==='ok',{r});
 rec('it is now save 2: in use, named, locked and online',SLOT===2&&slotName(2)==='Peter Test'&&slotLocked(2)&&wsLinked(2)&&!LOCKED&&mode==='title',{SLOT,nm:slotName(2)});
 rec('with the progress made on the other computer',SAVE.mat.iron===91&&SAVE.mat.wood===33&&SAVE.best===9&&SAVE.gk===12,{mat:SAVE.mat,best:SAVE.best,gk:SAVE.gk});
 rec('save 1 was left alone',localStorage.getItem(sKey(1))===null||slotSum(1).empty);
 rec('the same online save a second time on this computer: refused',await wsFetch(3,'Peter Test','secret12')==='here'&&slotSum(3).empty);
 rec('into a save that is in use: refused',await wsFetch(2,'Someone Else','secret12')==='used');
 await settled();
 SAVE.mat.iron=120;SAVE.best=14;save();await pushed();
 rec('progress made here is sent',WS.state==='ok',{st:WS.state});
 rec('one record in the store, still the same address',Object.keys(await store('/dump')).join()===WS.k[2].id);
}catch(e){fail(e)}finish()})();
