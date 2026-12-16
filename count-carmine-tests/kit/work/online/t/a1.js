/* computer A, first visit: put a save online */
(async()=>{try{
 await store('/wipe');
 rec('online saves are on in this page, and it is not the localhost helper',wsOn()&&!sameMac,{on:wsOn(),sameMac});
 localStorage.clear();loadSlot(1);
 SAVE.mat={iron:77,wood:33};SAVE.best=9;SAVE.gk=12;save();await wait(1800);
 const c0=await store('/count');rec('a save that is not online sends nothing',c0.GET===0&&c0.PUT===0,c0);
 rec('no name: refused',await wsPut('','secret12')==='name');
 rec('a 5-letter password: refused',await wsPut('Peter Test','12345')==='short'&&!wsLinked(1)&&!slotLocked(1));
 const r=await wsPut('Peter Test','secret12');rec('put online: ok',r==='ok',{r});
 rec('the save now has that name, a password lock and the online mark',slotName(1)==='Peter Test'&&slotLocked(1)&&wsLinked(1)&&pwOk(1,'secret12')&&!pwOk(1,'x'),{nm:slotName(1)});
 const d=await store('/dump'),ids=Object.keys(d),txt=JSON.stringify(d);
 rec('the store holds one record under a 43-letter address',ids.length===1&&ids[0].length===43&&ids[0]===WS.k[1].id,{ids});
 rec('the store never sees the name, the password or the save',!/peter/i.test(txt)&&!txt.includes('secret12')&&!txt.includes('iron')&&!txt.includes('perks'),{});
 rec('the password is not kept in browser storage',!JSON.stringify(Object.assign({},localStorage)).includes('secret12'),{});
 openSlot(2,'');SAVE.best=3;save();
 rec('the same name and password for a second save: taken',await wsPut('peter  TEST','secret12')==='taken'&&!wsLinked(2)&&!slotLocked(2));
 rec('open save 1 again with its password',openSlot(1,'secret12')&&SLOT===1);
 await settled();const t0=(await store('/dump'))[ids[0]].t;
 SAVE.mat.iron=90;save();await pushed();
 const d2=await store('/dump');rec('a later save reaches the store by itself',d2[ids[0]].t>t0&&WS.state==='ok',{t0,t:d2[ids[0]].t,st:WS.state});
 rec('plain setPw and renameSlot refuse an online save',setPw(1,'secret12','other123')===false&&renameSlot(1,'secret12','X Y Z')===false&&pwOk(1,'secret12')&&slotName(1)==='Peter Test');
 await store('/fail/on');SAVE.mat.iron=91;save();await pushed();
 rec('store down: state err, the progress is kept here, still marked online',WS.state==='err'&&SAVE.mat.iron===91&&wsLinked(1),{st:WS.state});
 let er=null;try{await wsFetch(3,'Nobody Here','secret12')}catch(x){er=x}
 rec('store down: opening an online save fails cleanly and changes nothing',!!er&&er.code==='net'&&slotSum(3).empty&&!SLOTS.s[3]&&SLOT===1,{er});
 await store('/fail/off');await wsSync();await settled();
 rec('store back: synced',WS.state==='ok',{st:WS.state});
}catch(e){fail(e)}finish()})();
