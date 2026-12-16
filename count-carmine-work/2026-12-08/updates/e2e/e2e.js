/* runs inside the game page served by server.py; ?s=<scenario> picks what to do */
(async function(){
const s=new URLSearchParams(location.search).get('s'),out={s,steps:[]};
const rec=(name,ok,info)=>out.steps.push({name,ok:!!ok,info:ok?undefined:info});
const done=()=>{const p=document.createElement('pre');p.id='__t';p.textContent='B64['+btoa(unescape(encodeURIComponent(JSON.stringify(out))))+']';document.body.appendChild(p)};
const sleep=ms=>new Promise(r=>setTimeout(r,ms));
const until=async f=>{for(let i=0;i<300;i++){if(f())return true;await sleep(50)}return false};
const file=async n=>{const j=await (await fetch('/__save/'+n,{cache:'no-store'})).json();return j.exists?j.data:null};
const ready=()=>until(()=>CL.state!=='wait'&&CL.state!=='sync'&&!CL.busy);
const settle=async()=>{await sleep(2600);await ready()};
try{
 window.__noCamp=1;
 await ready();
 if(s==='fresh'){
  rec('empty browser, no files: the helper is found and the file store is on',!!CL.file&&CL.state==='ok',{file:CL.file,state:CL.state,local:CL.local});
  let d=await file(1);rec('save1.json is created',!!d&&d.v===1,d);
  startPlay();cut=null;try{arrived()}catch(e){}enemies=[];clearStage();SAVE.mat.iron=55;SAVE.perks=['glass'];save();saveRun(true);
  await settle();d=await file(1);
  rec('progress and the run reach the file',!!d&&d.save.mat.iron===55&&d.save.perks.includes('glass')&&!!d.run,d&&{iron:d.save.mat.iron,perks:d.save.perks,run:!!d.run});
  toTitle();await settle();
  /* switch slots right after a save */
  openSlot(2,'');await settle();SAVE.mat.wood=9;save();openSlot(1,'');await settle();
  const a=await file(1),b=await file(2);
  rec('switching slots right after a save writes each file with its own data',!!a&&!!b&&b.save.mat.wood===9&&a.save.mat.iron===55&&a.save.mat.wood!==9&&b.save.mat.iron!==55,{a:a&&a.save.mat,b:b&&b.save.mat});
  renameSlot(1,'','Peter');setPw(1,'','test-pass');await settle();
  const raw=JSON.stringify([await file(1),await file(2)]);
  rec('no slot name, password fingerprint or salt reaches the files',!raw.includes('Peter')&&!raw.includes(SLOTS.s[1].ph)&&!raw.includes(SLOTS.s[1].salt),raw.slice(0,200));
  setPw(1,'test-pass','');
 }
 if(s==='restore'){
  rec('an empty browser gets slot 1 back from the file',CL.state==='ok'&&SAVE.mat.iron===55&&SAVE.perks.includes('glass')&&!!RUN,{state:CL.state,mat:SAVE.mat,perks:SAVE.perks,run:!!RUN});
  let s2=null;try{s2=JSON.parse(localStorage.getItem(sKey(2)))}catch(e){}
  rec('and slot 2 as well, so the save menu shows it',!!s2&&s2.mat.wood===9&&!slotSum(2).empty,{s2:s2&&s2.mat,sum:slotSum(2)});
  const d=await file(1);rec('the file did not shrink',!!d&&d.save.mat.iron===55&&d.save.perks.includes('glass')&&!!d.run,d&&d.save);
 }
 if(s==='delete'){
  deleteSlot(2,'');await settle();
  rec('deleting a save removes its file',(await file(2))===null,await file(2));
 }
 if(s==='afterdelete'){
  rec('after a reload the deleted save stays deleted',(await file(2))===null&&slotSum(2).empty,{f:await file(2),sum:slotSum(2)});
 }
 if(s==='lostdelete'){
  /* delete while the helper is away, then load again with it back */
  openSlot(2,'');await settle();SAVE.mat.wood=4;save();await settle();openSlot(1,'');await settle();
  const real=window.fetch;window.fetch=()=>Promise.reject(new TypeError('stopped'));deleteSlot(2,'');await sleep(400);window.fetch=real;
  rec('set up: the file is still there after deleting with the helper away',!!(await file(2)),await file(2));
 }
 if(s==='lostdelete2'){
  rec('with the helper back, the file of that deleted save goes and the save stays empty',(await file(2))===null&&slotSum(2).empty,{f:await file(2),sum:slotSum(2)});
 }
 if(s==='nofile'){
  /* the browser has progress (from the runs before) but save1.json was removed */
  const d=await file(1);
  rec('browser progress and no file: the file is written to match, the browser is unchanged',SAVE.mat.iron===55&&!!d&&d.save.mat.iron===55&&!!d.run===!!RUN,{mem:SAVE.mat,f:d&&d.save.mat});
  /* the helper stops answering, then comes back */
  const real=window.fetch;window.fetch=()=>Promise.reject(new TypeError('stopped'));
  SAVE.mat.iron=61;save();await settle();
  const kept=JSON.parse(localStorage.getItem(sKey(1))).mat.iron===61,st=CL.state;openMenu('save');const txt=$('sv-cl').textContent;closeMenu();
  window.fetch=real;cloudSync();await settle();const e=await file(1);
  rec('helper stopped: the game says so and keeps the progress in the browser',st==='err'&&kept&&/could not be written just now/.test(txt),{st,kept,txt});
  rec('helper back: the next save reaches the file',CL.state==='ok'&&e.save.mat.iron===61,{state:CL.state,mat:e&&e.save.mat});
 }
 if(s==='broken'){
  openMenu('save');const txt=$('sv-cl').textContent;closeMenu();
  rec('an unreadable file: the game says it cannot be read and will not write over it',CL.state==='bad'&&/cannot be read/.test(txt)&&/will not write over it/.test(txt),{state:CL.state,txt});
  save();await settle();
  const r=await fetch('/__save/1');rec('and does not overwrite it',r.status===409,r.status);
 }
 if(s==='none'){}
 if(s==='tabs'){
  /* this page is tab A; a second tab B of the same game opens (as an iframe, same address) */
  const f=document.createElement('iframe');f.src='/?s=none';f.style.cssText='width:400px;height:300px';document.body.appendChild(f);
  await until(()=>{try{return f.contentWindow.eval("CL.state==='ok'")}catch(e){return false}});
  rec('opening a second tab puts the first one to sleep, with a message',SLEEP===true&&!!document.getElementById('sleep')&&/open in another tab/.test(document.getElementById('sleep').textContent),{SLEEP});
  rec('the second tab stays awake',f.contentWindow.eval('SLEEP')===false&&!f.contentDocument.getElementById('sleep'),'');
  f.contentWindow.eval("SAVE.mat.iron=99;save()");await sleep(2600);
  /* the sleeping tab tries every way it has to write */
  SAVE.mat.iron=1;SAVE.perks=[];save();saveRaw();RUN=null;writeRun();cloudSync();cloudPush();saveSlots();await sleep(2600);
  const ls=JSON.parse(localStorage.getItem(sKey(1))),d=await file(1);
  rec('the sleeping tab writes nothing: browser and file keep the second tab\'s progress',ls.mat.iron===99&&d.save.mat.iron===99&&ls.perks.includes('glass')&&d.save.perks.includes('glass'),{ls:ls.mat,f:d&&d.save.mat});
  rec('the sleeping tab offers to play there instead',!!document.getElementById('sleep-go'),'');
  openMenu('save');menuAct({},'sv-make');const code=$('sv-code').value;closeMenu();
  rec('buttons behind the message do nothing in the sleeping tab',code==='',code.slice(0,20));
 }
 if(s==='keepdelete'){
  /* a save this browser holds that has no file (from before 1.3.0): deleting it still keeps a copy in old/ */
  localStorage.setItem(sKey(3),JSON.stringify(Object.assign(SAVE0(),{perks:['storm'],pl:{storm:1},t:Date.now()})));
  rec('set up: slot 3 has progress but no file',(await file(3))===null&&!slotSum(3).empty,slotSum(3));
  deleteSlot(3,'');await settle();
  rec('deleted: the slot is empty and has no file',(await file(3))===null&&slotSum(3).empty,'');
 }
 if(s==='putback'){
  /* the deleted file was copied back from old/ by hand before this load */
  let s3=null;try{s3=JSON.parse(localStorage.getItem(sKey(3)))}catch(e){}
  rec('a deleted save copied back from old/ comes back',!!s3&&s3.perks.includes('storm')&&!slotSum(3).empty,{s3,sum:slotSum(3)});
  await settle();rec('and its file stays',!!(await file(3)),'');
 }
 if(s==='newgame'){
  deleteSlot(2,'');await settle();openSlot(2,'');await settle();
  startPlay();cut=null;try{arrived()}catch(e){}toTitle();await settle();
  const d=await file(2);rec('a new game in a deleted slot is written to its file',!!d&&!!d.run,d);
  openSlot(1,'');await settle();
 }
 if(s==='newgame2'){
  const d=await file(2);let q=null;try{q=JSON.parse(localStorage.getItem(rKey(2)))}catch(e){}
  rec('after a reload with another slot open, that new game and its file are still there',!!d&&!!d.run&&!!q&&!!q.run,{f:!!d,ls:q});
 }
 if(s==='preup'){
  localStorage.setItem(sKey(4),JSON.stringify(Object.assign(SAVE0(),{perks:['lucky'],pl:{lucky:1},t:Date.now()})));
  rec('set up: slot 4 has progress and no file',(await file(4))===null,'');
 }
 if(s==='upgrade'){
  const d=await file(4);rec('a save that is not open gets its file when the game starts (saves from before 1.3.0)',!!d&&d.save.perks.includes('lucky'),d);
 }
 if(s==='pagehide'){
  SAVE.mat.iron=88;save();dispatchEvent(new Event('pagehide'));await sleep(400);
  const d=await file(1);rec('closing the tab sends the last change at once',!!d&&d.save.mat.iron===88,d&&d.save.mat);
 }
 if(s==='delopen'){
  openSlot(2,'');await settle();SAVE.mat.wood=5;save();await settle();deleteSlot(2,'');await settle();
  openMenu('save');const txt=$('sv-cl').textContent;closeMenu();const d=await file(2);
  rec('after deleting the open save, a new empty file exists and the Save tab names it',!!d&&d.save.mat.wood===0&&/Saved at .*save2\.json/.test(txt),{d:d&&d.save.mat,txt});
  openSlot(1,'');await settle();
 }
 if(s==='edit1'){
  /* save1.json was changed by hand before this load: iron set to 4321 and the glass perk taken out */
  rec('a save file changed by hand is NOT used: iron and perks stay as the game had them',SAVE.mat.iron!==4321&&SAVE.perks.includes('glass'),{iron:SAVE.mat.iron,perks:SAVE.perks});
  await settle();const d=await file(1);openMenu('save');const t=$('sv-cl').textContent;closeMenu();
  rec('the game writes its own progress over the changed file (sealed) and the Save tab says why',!!d&&d.save.mat.iron!==4321&&d.save.perks.includes('glass')&&sealOk(d)&&/changed outside the game, so the game did not use it/.test(t),{f:d&&d.save.mat,t});
  SAVE.mat.wood=1;save();await settle();   /* the game now writes over the hand-changed file */
 }
 if(s==='edit4'){
  let s4=null;try{s4=JSON.parse(localStorage.getItem(sKey(4)))}catch(e){}
  rec('a hand-changed file of a save that is not open is not taken either',!!s4&&!s4.perks.includes('storm')&&s4.perks.includes('lucky'),s4&&s4.perks);
  await settle();const f4=await file(4);rec('and this browser\'s copy goes over it, sealed',!!f4&&f4.save.perks.includes('lucky')&&sealOk(f4),f4&&f4.save.perks);
 }
 if(s==='x1'){
  let s4=null;try{s4=JSON.parse(localStorage.getItem(sKey(4)))}catch(e){}
  rec('set up: a second browser store holds slot 4 (the game\'s copy, not the hand edit)',!!s4&&s4.perks.includes('lucky')&&!s4.perks.includes('storm'),s4);
 }
 if(s==='bdel4'){deleteSlot(4,'');await settle();rec('set up: slot 4 deleted in the first browser store',(await file(4))===null,'')}
 if(s==='x2'){
  await settle();let s4=null;try{s4=JSON.parse(localStorage.getItem(sKey(4)))}catch(e){}
  rec('a save deleted in one browser store is dropped by the other, not written back',(await file(4))===null&&!s4&&slotSum(4).empty,{f:await file(4),s4,sum:slotSum(4)});
 }
 if(s==='b4'){rec('and it stays deleted in the first',(await file(4))===null&&slotSum(4).empty,slotSum(4))}
 if(s==='offdel'){
  /* the helper is away: slot 3 is deleted and a new game is played in it */
  const real=window.fetch;window.fetch=()=>Promise.reject(new TypeError('stopped'));
  deleteSlot(3,'');await sleep(300);openSlot(3,'');await sleep(300);startPlay();cut=null;try{arrived()}catch(e){}toTitle();SAVE.perks=['tank'];SAVE.pl={tank:1};save();await sleep(1500);
  window.fetch=real;openSlot(1,'');await sleep(200);
  rec('set up: the old slot 3 file is still there and the new game exists only in this browser',!!(await file(3))&&!!localStorage.getItem(rKey(3)),'');
 }
 if(s==='offdel2'){
  await settle();const d=await file(3);
  rec('with the helper back, the new game in that slot reaches its file (not refused, not wiped)',!!d&&d.save.perks.includes('tank')&&!!d.run,d&&{perks:d.save.perks,run:!!d.run});
 }
 if(s==='offdel3'){
  const d=await file(3);let q=null;try{q=JSON.parse(localStorage.getItem(sKey(3)))}catch(e){}
  rec('and after another reload it is still there, in the file and in the browser',!!d&&d.save.perks.includes('tank')&&!!q&&q.perks.includes('tank'),{f:d&&d.save.perks,ls:q&&q.perks});
 }
 if(s==='oldpage'){
  /* a game page from before 1.3.1 (no sleep code, its file writes refused) saves slot 1 into the browser while this tab is open */
  await settle();const f=document.createElement('iframe');document.body.appendChild(f);
  const mine=JSON.parse(localStorage.getItem(sKey(1)));mine.perks=mine.perks.concat(['second']);mine.pl=Object.assign({},mine.pl,{second:1});mine.mat={iron:777,wood:3};mine.t=Date.now()+1;
  f.contentWindow.localStorage.setItem(sKey(1),JSON.stringify(mine));await settle();
  const d=await file(1),ls=JSON.parse(localStorage.getItem(sKey(1)));
  rec('progress an older game page saves in the browser is taken in by this tab and reaches the file',SAVE.perks.includes('second')&&SAVE.mat.iron===777&&ls.mat.iron===777&&!!d&&d.save.mat.iron===777&&d.save.perks.includes('second'),{mem:SAVE.mat,f:d&&d.save.mat});
 }
 if(s==='qc'){
  /* the game writes, but the tab closes before it can note what it wrote */
  /* the test browsers run on a virtual clock that can be behind the last step's stamps: make this change the newest */
  const t0=(await file(1)).save.t||0;SAVE.mat.wood=7;save();SAVE.t=Math.max(SAVE.t,t0+1000);saveRaw();await settle();
  const m=JSON.parse(localStorage.getItem('cc_fsync'));m['1']='0.0';localStorage.setItem('cc_fsync',JSON.stringify(m));
  const f1=await file(1);rec('set up: the file has the game\'s last write',f1.save.mat.wood===7,{file:f1.save.mat,mem:SAVE.mat,state:CL.state,note:CL.note});
 }
 if(s==='qc2'){
  /* the file was edited by hand while the game was closed */
  rec('a file edited by hand while the game was closed is NOT used (it lost its seal), even when the tab closed before noting its last write',SAVE.mat.iron!==2468&&SAVE.mat.wood!==555,SAVE.mat);
  await settle();const q=await file(1);rec('the game writes its own progress over it, sealed',!!q&&q.save.mat.iron!==2468&&sealOk(q),q&&q.save.mat);
 }
 if(s==='waittext'){
  const keep=[CL.state,CL.file];CL.state='wait';CL.file='';openMenu('save');
  const h=$('sv-h').textContent,t=$('sv-cl').textContent;closeMenu();CL.state=keep[0];CL.file=keep[1];
  rec('while the helper is being looked for, the Save tab talks about the save file, not a Claude account',h==='Save file'&&/Looking for the save file/.test(t)&&!/Claude account/.test(t),{h,t});
 }

 /* ---------- 1.4.1: the seal ---------- */
 const put140=async(n,d,fp)=>{const h={'X-CC-Game':'2','Content-Type':'application/json'};if(fp)h['X-CC-Fp']=fHash(d);const r=await fetch('/__save/'+n,{method:'PUT',headers:h,body:JSON.stringify(d)});return r.status};
 if(s==='old140a'){
  /* files as a game from before 1.4.1 wrote them (no seal; the helper recorded the game's fingerprint), and one put there by hand without any record */
  const mk=(iron)=>({v:1,save:Object.assign(SAVE0(),{t:Date.now()+600000,mat:{iron,wood:3},perks:['glass']}),run:null,rt:0});
  const d2=mk(202),d3=mk(303),d4=mk(404);
  for(const k of [2,3,4]){localStorage.removeItem(sKey(k));localStorage.removeItem(rKey(k))}
  localStorage.setItem(sKey(2),JSON.stringify(d2.save));   /* this browser holds slot 2 as it is in the file */
  rec('set up: three unsealed files written',[await put140(2,d2,1),await put140(3,d3,1),await put140(4,d4,0)].every(c=>c===200),'');
  rec('set up: none of them has a seal',!(await file(2)).seal&&!(await file(3)).seal&&!(await file(4)).seal,'');
 }
 if(s==='old140b'){
  await settle();const f2=await file(2),f3=await file(3),f4=await file(4);let s3=null,s4=null;try{s3=JSON.parse(localStorage.getItem(sKey(3)));s4=JSON.parse(localStorage.getItem(sKey(4)))}catch(e){}
  rec('an unsealed file from before 1.4.1 that this browser also holds is trusted and gets its seal',!!f2&&f2.save.mat.iron===202&&sealOk(f2),f2&&{iron:f2.save.mat.iron,seal:!!f2.seal});
  rec('an unsealed file the game wrote is trusted even by a browser that never had it, and gets its seal',!!s3&&s3.mat.iron===303&&!!f3&&sealOk(f3),{s3:s3&&s3.mat,seal:!!(f3&&f3.seal)});
  rec('an unsealed file put there by hand (no record that a game wrote it) is not used, and left alone',!s4&&!!f4&&f4.save.mat.iron===404&&!f4.seal,{s4,f4:f4&&f4.save.mat});
 }
 if(s==='tamperE'){
  /* save1.json was changed by hand (seal kept, so it no longer matches) and this browser has never seen any save */
  const before=JSON.stringify(await file(1));openMenu('save');const t=$('sv-cl').textContent;closeMenu();
  rec('a changed sealed file with an empty browser: not used, not written over, the Save tab says why',CL.state==='bad'&&CL.why==='sealed'&&SAVE.mat.iron!==7777&&/was changed outside the game, so the game does not use it/.test(t),{state:CL.state,why:CL.why,iron:SAVE.mat.iron,t});
  await sleep(3000);rec('the changed file is untouched',JSON.stringify(await file(1))===before,'');
  startPlay();cut=null;try{arrived()}catch(e){}SAVE.mat.iron=3;save();saveRun(true);await settle();const d=await file(1);
  rec('once this save is played, the game writes its own progress over it, sealed',!!d&&d.save.mat.iron===3&&sealOk(d)&&CL.state==='ok',{f:d&&d.save.mat,state:CL.state});
  toTitle();
 }
 if(s==='codes'){
  const c=makeCode(),dec=x=>JSON.parse(decodeURIComponent(escape(atob(x.slice(4))))),enc=o=>'CC1:'+btoa(unescape(encodeURIComponent(JSON.stringify(o))));
  rec('a save code carries the seal',sealOk(dec(c)),'');
  rec('the game loads its own code',loadCode(c)===true,'');
  const t1=dec(c);t1.save.mat={iron:99999,wood:99999};rec('a code changed by hand is refused',loadCode(enc(t1))==='seal'&&SAVE.mat.iron!==99999,SAVE.mat);
  const t2=dec(c);delete t2.seal;t2.save.mat={iron:88888,wood:1};rec('a code without a seal (hand-made, or from before 1.4.1) is refused',loadCode(enc(t2))==='seal'&&SAVE.mat.iron!==88888,SAVE.mat);
  openMenu('save');$('sv-code').value=enc(t1);const b=document.querySelector('[data-sv],#sv-load');let m='';try{document.getElementById('sv-load').click();m=$('sv-msg').textContent}catch(e){m=String(e)}closeMenu();
  rec('the Save tab says why a changed code does not load',/changed by hand/.test(m),m);
  rec('a broken code is still just "not valid"',loadCode('CC1:nonsense')===false,'');
 }
 if(s==='shot'){openMenu('save');const h=$('sv-h');h.scrollIntoView();return}
}catch(e){rec('scenario '+s+' ran without throwing',false,String(e&&e.stack||e))}
done()})();
