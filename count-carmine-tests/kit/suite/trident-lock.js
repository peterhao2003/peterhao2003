/* The owner (2026-12-21): "lock the trident for everyone unless they finished the trident quest even if they have it inside their invatory."
   While the ocean quest is live the Trident counts as not forged until the Hydra has been beaten once (SAVE.oq bit 4), also for a save that
   forged one before (trLock). Nothing is taken out of the save: wf[6] and its place in the saved weapon list stay, so it is carried again the
   moment the quest is won. With the quest switched off nothing changes. The quest is switched on here with window.__oqOn */
(function(){
const out={steps:[],data:{}};const rec=(name,ok,info)=>out.steps.push({name,ok:!!ok,info:ok?undefined:info});
function finish(){out.errors=window.__errs;const p=document.createElement('pre');p.id='__t';p.textContent='B64['+btoa(unescape(encodeURIComponent(JSON.stringify(out))))+']';document.body.appendChild(p)}
try{
 rec('as shipped: the quest is on with no test switch, and a new save\'s Trident is locked',OQ_ON===1&&oqLive()===true&&trLock()===true,{OQ_ON});
 OQ_ON=0;   /* the quest is switched on in the file since 2026-12-22: this test switches it off and on itself with window.__oqOn, so the file's own switch is put to 0 first */
 window.__noCamp=1;const DT=1/120;
 const fresh=(d,pre)=>{localStorage.clear();readSave(1);cleanSave();readRun(1);SAVE.dsel=d||0;DIFF=d||0;if(pre)pre();cleanSave();save();startPlay();cut=null};
 const keys=()=>{for(const k in D)D[k]=0;for(const k in K)K[k]=0};
 const run=(sec,each)=>{let t=0;while(t<sec){if(each&&each(t)===true)break;step(DT);t+=DT}return t};
 const ocean=(L,d,pre)=>{fresh(d===undefined?2:d,pre);keys();setupStage(OQ_AT-1,oqDef(L));cut=null;P.x=400;P.y=G;P.on=true;P.vy=0;P.hp=P.mh;P.st=P.ms;if(gs.oqB)gs.oqB.st.cd=1e9;return gs.oqB};
 const killAll=()=>{for(const o of gs.oqB.tg.slice()){o.hp=1;o.inv=0;hurtFoe(o,5,'X')}};
 const own=()=>{SAVE.wf[6]=1;SAVE.wf[2]=1;SAVE.wl=[6,2];SAVE.mat.iron=99;SAVE.mat.wood=99};   /* forged a trident and an axe earlier, carries both */
 const stored=()=>JSON.parse(localStorage.getItem(sKey(1)));
 const seen=()=>{const c=document.body.cloneNode(true);c.querySelectorAll('script').forEach(e=>e.remove());return c.innerHTML};
 const camp=()=>{setupStage(5,{s:5,kind:'normal',goal:'clear',th:'meadow',name:'T',haz:'',chest:false,forge:false});cut=null;enemies=[];clearStage();openMenu('inv');const h=seen();closeMenu();return h};
 const lk=()=>typeof trLock==='function'?trLock():false;   /* a build without the lock fails check by check instead of stopping */
 const st=()=>({lock:lk(),f6:forged(6),can:canForge(6),won:oqvWon(6),car:carried().join(),w:P.w,wl:SAVE.wl.join(),wf:SAVE.wf[6],oq:SAVE.oq});

 /* 1. the quest switched off: nothing of this exists */
 window.__oqOn=0;fresh(2,own);{const s=st();rec('quest off, an owner: no lock, the trident is forged, carried and in the hand',!oqLive()&&!s.lock&&s.f6&&s.car==='6,2'&&s.w===6&&s.wl==='6,2',s)}
 fresh(2,()=>{SAVE.mat.iron=99;SAVE.mat.wood=99});{const s=st();rec('quest off, no trident: it can be forged as always',!s.lock&&!s.f6&&s.can===true&&!s.won,s)}
 /* a run saved with the trident in hand while the quest was off, for check 5 */
 fresh(2,own);setupStage(5,{s:5,kind:'normal',goal:'clear',th:'meadow',name:'T',haz:'',chest:false,forge:false});cut=null;enemies=[];clearStage();P.w=6;stats();saveRun(true);
 const run0=RUN?clone(RUN):null,saveJson=localStorage.getItem(sKey(1)),runW=run0&&run0.p?run0.p.w:-1;

 /* 2. the quest live, an owner who has not beaten the Hydra */
 window.__oqOn=1;fresh(2,own);{const s=st(),d=stored();
  rec('quest live, an owner who has not won it: the trident is locked (not forged, cannot be forged), the other weapon is carried and in the hand',oqLive()&&s.lock&&!s.f6&&s.can===false&&s.won&&s.car==='2'&&s.w===2,s);
  rec('and nothing is taken out of the save: it is still owned and still in the saved weapon list, in its place',s.wf===1&&s.wl==='6,2'&&d.wf[6]===1&&d.wl.join()==='6,2',{s,d:{wf:d.wf,wl:d.wl}});
  readSave(1);cleanSave();const s2=st();rec('reading the save again keeps it so',s2.wf===1&&s2.wl==='6,2'&&s2.car==='2',s2);
  keys();press('1');run(.05);rel('1');const w1=P.w;press('2');run(.05);rel('2');const w2=P.w;rec('the weapon keys cannot draw it',w1!==6&&w2!==6,{w1,w2})}
 /* 3. it was the only weapon carried */
 fresh(2,()=>{SAVE.wf[6]=1;SAVE.wl=[6]});{const s=st();rec('quest live, the locked trident was the only weapon carried: the sword is in the hand, the list is kept',s.car==='0'&&s.w===0&&s.wl==='6',s)}
 /* 4. the inventory says why */
 fresh(2,own);{const h=camp();rec('the inventory shows the owner\'s trident as locked until the quest is won',/Locked until you win the ocean quest/.test(h),{n:h.length})}
 fresh(2);{const h=camp();rec('and for a player without one: won in the ocean quest',/Win it in the ocean quest/.test(h)&&!/Locked until you win the ocean quest/.test(h),{n:h.length})}
 /* 5. a run saved with it in the hand continues with another weapon */
 localStorage.clear();localStorage.setItem(sKey(1),saveJson);readSave(1);cleanSave();readRun(1);RUN=run0;{const ok=!!RUN;if(ok)resumeRun();cut=null;const s=st();
  rec('a run saved with the trident in the hand (before the quest went live) continues with the other weapon',runW===6&&ok&&mode==='play'&&s.lock&&s.w===2&&s.car==='2'&&s.wl==='6,2',{runW,ok,mode,s})}
 /* 6. the admin's gift is locked like any other */
 fresh(2);adGive('wp',6);{const s=st();rec('a trident handed out by the admin tool is locked too ("for everyone")',s.wf===1&&s.lock&&!s.f6,s)}

 /* 7. beating the Hydra unlocks it */
 ocean(3,2,own);{const s0=st(),sp=P.sp;killAll();run(.1);const s=st(),d=stored();
  rec('an owner beats the Hydra: the trident is unlocked and carried again in its old place, saved, and no skill points are paid instead',s0.lock&&cleared&&!s.lock&&s.f6&&(s.oq&4)===4&&s.car==='6,2'&&(d.oq&4)===4&&d.wf[6]===1&&P.sp<sp+OQ_SPOWN,{s0,s,sp,now:P.sp})}
 ocean(3,2);{const s0=st();killAll();run(.1);const s=st();
  rec('a player without one beats the Hydra: the trident is theirs',s0.lock&&!s0.wf&&cleared&&!s.lock&&s.wf===1&&s.f6&&(s.oq&4)===4,{s0,s})}
 /* 8. after that it is as it was */
 fresh(2,()=>{own();SAVE.oq=4});{const s=st();rec('quest live, the Hydra beaten before: no lock, the trident is carried and in the hand',!s.lock&&s.f6&&s.car==='6,2'&&s.w===6&&s.can===false,s)}
 ocean(3,2,()=>{own();SAVE.oq=4});{const sp=P.sp;killAll();run(.1);rec('and beating the Hydra again pays '+OQ_SPOWN+' skill points',cleared&&P.sp>=sp+OQ_SPOWN&&forged(6),{sp,now:P.sp})}
 /* 9. the quest switched off again: the lock is gone, whatever the save says */
 fresh(2,own);window.__oqOn=0;{const s=st();rec('the quest switched off again: the owner\'s trident is forged and carried, with the quest never won',!s.lock&&s.f6&&s.car==='6,2'&&s.oq===0,s)}
 window.__oqOn=1;
}catch(e){rec('threw',false,String(e&&e.stack||e))}
finish()})();
