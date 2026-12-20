/* The owner: "i found a bug where the boss kill animation isn't played".
   A player attacking with the mouse goes on clicking after the killing blow. A click on the game during a scene is Enter (skip), except one from a
   bound button within 1.2 s of the last attack (sgHot). Clicks during the scene did not renew that guard, so the finisher was cut short 1.2 s in.
   Now a click within 1.2 s of a guarded click is still the same burst (sgBurst) and renews it. A click after a pause, or Enter, still skips.
   Real events on the canvas (pointerdown, mousedown, mouseup): a click every 150 ms, the left button bound to Attack. performance.now follows the
   game clock, so the 1.2 s are game seconds. Scenes are on (__noCamp 0) for the kills */
(function(){const out={steps:[],data:{}};const rec=(n,ok,info)=>out.steps.push({name:n,ok:!!ok,info:ok?undefined:info});
const pn=performance.now;let sim=performance.now();performance.now=()=>sim;
function finish(){window.__noCamp=1;performance.now=pn;out.errors=window.__errs;const p=document.createElement('pre');p.id='__t';p.textContent='B64['+btoa(unescape(encodeURIComponent(JSON.stringify(out))))+']';document.body.appendChild(p)}
window.__noCamp=1;window.__noFast=1;window.requestAnimationFrame=()=>0;const DT=1/120;
const keys=()=>{for(const k in D)D[k]=0;for(const k in K)K[k]=0};let draws=0;
const tick=()=>{sim+=DT*1000;step(DT);if(++draws%3===0){T+=DT*3;draw()}};
const hp0=hurtP,sfx0=sfx;let skips=0,aimAt=null;
/* a press of the left button where the target is on the screen, and its release */
const click=()=>{const r=cv.getBoundingClientRect(),q=aimAt&&aimAt(),sx=q?(q.x-cam)/W:.6,sy=q?(q.y-40)/H:.5,o={button:0,buttons:1,bubbles:true,cancelable:true,clientX:r.left+r.width*clamp(sx,.02,.98),clientY:r.top+r.height*clamp(sy,.02,.98)};
 cv.dispatchEvent(new PointerEvent('pointerdown',Object.assign({pointerType:'mouse',isPrimary:true},o)));cv.dispatchEvent(new MouseEvent('mousedown',o))};
const unclick=()=>window.dispatchEvent(new MouseEvent('mouseup',{button:0,buttons:0,bubbles:true,cancelable:true}));
/* the left button bound to Attack (keys mode) */
const setup=()=>{SG.fine=true;SG.b.e=['e','mouse0'];sgApply();keys()};
const hall=()=>{localStorage.clear();readSave(1);cleanSave();SAVE.race='human';SAVE.wf[0]=1;SAVE.wl=[0,1];readRun(1);save();startPlay();cut=null;DIFF=0;setupStage(NS,routeOpts(NS)[0]);cut=null;enemies=[];zones=[];eshots=[];setup();P.w=0;stats();P.x=B.x-200};
/* the fight: clicks from the start; once the boss can be hurt it is left 1 health, and the clicks go on until `tail` s after the finisher began.
   How long the finisher ran (it ends early only when skipped), and whether the skip sound played */
function fight(who,tail){let t=0,n=0,t0=null,d=0,ran=0,hpSet=false;const sk0=skips,tgt=()=>who==='count'?B:enemies.find(e=>e.mini),o=tgt();aimAt=()=>tgt()||o;
 while(t<12){const q=tgt()||o;
  if(!hpSet&&!(o===B&&bossBusy())&&o.s!=='roar'){o.hp=1;o.guard=0;o.esh=0;hpSet=true}
  if(!SCN&&t0===null){P.f=q.x>=P.x?1:-1;if(Math.abs(P.x-q.x)>66||Math.abs(P.x-q.x)<26){P.x=clamp(q.x-P.f*46,30,WW-30);P.f=q.x>=P.x?1:-1}P.y=G;P.on=true;P.vy=0;P.hp=P.mh;P.st=P.ms}
  if(n%18===0)click();if(n%18===8)unclick();   /* a click every 150 ms, held 67 ms */
  tick();t+=DT;n++;
  if(t0===null&&SCN&&SCN.k==='fin'){t0=t;d=SCN.d}
  if(t0!==null){if(SCN&&SCN.k==='fin')ran=t-t0;else break;if(t-t0>tail)break}}
 unclick();return {began:t0!==null,d:Math.round(d*100)/100,ran:Math.round(ran*100)/100,skipped:skips>sk0}}
try{
 hurtP=()=>{};sfx=function(n){if(n==='scene_skip')skips++;return sfx0.apply(this,arguments)};
 hall();window.__noCamp=0;const c1=fight('count',9);window.__noCamp=1;out.data.count=c1;
 rec('the Count: a player who goes on clicking after the killing blow sees his whole finisher',c1.began&&!c1.skipped&&c1.ran>=c1.d-.05,c1);
 localStorage.clear();readSave(1);cleanSave();readRun(1);SAVE.dsel=0;DIFF=0;save();startPlay();cut=null;setupStage(+Object.keys(MINI)[0]);cut=null;gs.ev=null;
 setup();P.w=0;stats();P.x=enemies.find(e=>e.mini).x-200;window.__noCamp=0;const m1=fight('mini',9);window.__noCamp=1;out.data.mini=m1;
 rec('a mini boss: the same, its whole finisher',m1.began&&!m1.skipped&&m1.ran>=m1.d-.05,m1);
 /* skipping on purpose still works: one click after a pause of 1.6 s, and Enter */
 hall();window.__noCamp=0;const c2=fight('count',.05);let t=0;const sk0=skips;while(SCN&&t<1.6){tick();t+=DT}const was=!!SCN;if(SCN){click();tick();unclick();tick()}
 rec('one click after a pause still skips the finisher (the player meant it)',c2.began&&was&&skips>sk0&&!SCN,{c2,was,skips,sk0,scn:!!SCN});
 window.__noCamp=1;
 hall();window.__noCamp=0;const c3=fight('count',.05);const sk1=skips;press('enter');tick();rel('enter');tick();
 rec('Enter still skips it at once',c3.began&&skips>sk1&&!SCN,{c3,scn:!!SCN});
 window.__noCamp=1;
 /* the guard is only renewed by clicks that were guarded: on an end screen reached long after the last attack, every click is Enter */
 hall();keys();mode='lose';SG.mt=sim-5000;click();const e1=D.enter>0;unclick();D.enter=0;sim+=300;click();const e2=D.enter>0;unclick();keys();mode='play';
 rec('on an end screen reached long after the last attack, a first and a second quick click are each Enter',e1&&e2,{e1,e2});
}catch(e){rec('threw',false,String(e&&e.stack||e))}finally{hurtP=hp0;sfx=sfx0}finish()})();
