/* The ocean quest is live in the file (OQ_ON=1). What that means for a save that already holds weapons:
   - a Trident forged before is locked until the Hydra is beaten (the owner, 2026-12-21: "lock the trident for everyone unless they finished the
     trident quest even if they have it inside their invatory"), and nothing is taken out of the save;
   - Storm's Rage, once earned, stays: it is carried, and the weapon keys draw it, with the quest never won (forged(7) does not ask the lock);
   - Storm's Rage is not earned anew before the Hydra is beaten, because it needs every other weapon and a locked Trident does not count.
   Nothing here sets a test switch: this is the page as a player gets it. */
(function(){
const out={steps:[],data:{}};const rec=(name,ok,info)=>out.steps.push({name,ok:!!ok,info:ok?undefined:info});
function finish(){out.errors=window.__errs;const p=document.createElement('pre');p.id='__t';p.textContent='B64['+btoa(unescape(encodeURIComponent(JSON.stringify(out))))+']';document.body.appendChild(p)}
try{
 window.__noCamp=1;const DT=1/120;
 const keys=()=>{for(const k in D)D[k]=0;for(const k in K)K[k]=0},run=s=>{for(let i=0;i<Math.round(s*120);i++)step(DT)};
 const start=(wl,oq,wf7,d)=>{localStorage.clear();readSave(1);cleanSave();SAVE.wf={1:1,2:1,3:1,4:1,5:1,6:1};if(wf7)SAVE.wf[7]=1;SAVE.wl=wl.slice();SAVE.oq=oq;SAVE.dsel=d;save();readRun(1);DIFF=d;startPlay();cut=null;keys();run(.3)};
 const press=k=>{D[k]=.15;run(.4);return P.w};
 rec('as shipped: the quest and Storm\'s Rage are on, with no test switch set',OQ_ON===1&&window.__oqOn===undefined&&oqLive()===true&&SR_ON===1&&window.__srOn===undefined&&srLive()===true,{OQ_ON,SR_ON});
 /* an owner of both, the quest never won, on every difficulty */
 for(const d of [0,1,2,3]){start([7,6],0,1,d);const c=carried().join(),w0=P.w,w2=press('2'),w1=press('1');
  rec(DIFN[d]+': Storm\'s Rage stays with its owner while the Trident is locked',trLock()&&forged(7)&&!forged(6)&&c==='7'&&w0===7&&w2===7&&w1===7,{lock:trLock(),f7:forged(7),f6:forged(6),c,w0,w2,w1});
  rec(DIFN[d]+': nothing is taken out of the save',SAVE.wf[6]===1&&SAVE.wf[7]===1&&SAVE.wl.join()==='7,6',{wf6:SAVE.wf[6],wf7:SAVE.wf[7],wl:SAVE.wl})}
 {start([6,7],0,1,1);const c=carried().join();rec('the locked Trident first in the list: Storm\'s Rage is in the hand',c==='7'&&P.w===7,{c,w:P.w})}
 {start([7,1],0,1,1);const c=carried().join(),w0=P.w,w2=press('2'),w1=press('1');rec('Storm\'s Rage and the Spear: both carried, key 2 and key 1 change between them',c==='7,1'&&w0===7&&w2===1&&w1===7,{c,w0,w2,w1})}
 {start([7,1],0,1,1);goalStep=()=>{};const e=mk('zombie',P.x+60,G,{});e.hp=e.mh=9999;enemies=[e];P.f=1;let act=0,n=0;
  while(e.hp===e.mh&&n++<240){if(!P.act)D.e=.15;step(DT);if(P.act&&P.w===7)act=1}
  rec('and it strikes: a light attack with Storm\'s Rage starts and hurts',act&&e.hp<e.mh,{act,hp:e.hp,w:P.w})}
 /* the quest won: the Trident is back */
 {start([7,6],4,1,1);const c=carried().join(),w2=press('2'),w1=press('1');rec('the Hydra beaten once: the Trident is carried again beside Storm\'s Rage',!trLock()&&forged(6)&&c==='7,6'&&w2===6&&w1===7,{c,w2,w1})}
 /* earning Storm's Rage anew */
 {start([1,2],0,0,1);gs.srz=0;for(let i=0;i<SRZN+4;i++)srStruck();rec('not yet owned, the quest not won: the storm does not count and gives nothing',(gs.srz|0)===0&&!SAVE.wf[7]&&!forged(7),{z:gs.srz,wf7:SAVE.wf[7]})}
 {start([1,2],4,0,1);gs.srz=0;for(let i=0;i<SRZN+4;i++)srStruck();rec('not yet owned, the quest won: the tenth strike gives Storm\'s Rage',!!SAVE.wf[7]&&forged(7),{z:gs.srz,wf7:SAVE.wf[7]})}
}catch(e){rec('threw',false,String(e&&e.stack||e))}
finish()})();
