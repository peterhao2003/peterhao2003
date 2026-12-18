(function(){
const out={steps:[],data:{}};const rec=(name,ok,info)=>out.steps.push({name,ok:!!ok,info:ok?undefined:info});
function finish(){out.errors=window.__errs;const p=document.createElement('pre');p.id='__t';p.textContent='B64['+btoa(unescape(encodeURIComponent(JSON.stringify(out))))+']';document.body.appendChild(p)}
try{
 window.__noCamp=1;const DT=1/120;
 const fresh=d=>{localStorage.clear();readSave(1);cleanSave();readRun(1);SAVE.dsel=d||0;DIFF=d||0;save();startPlay();cut=null};
 const keys=()=>{for(const k in D)D[k]=0;for(const k in K)K[k]=0};
 const def=(s,goal,t)=>({s,kind:'normal',goal:goal||'clear',th:t||'meadow',name:'Test',haz:'',chest:false,forge:false});
 const stage=(s,goal,d,t)=>{fresh(d);keys();setupStage(s,def(s,goal,t));cut=null;gs.ev=null;enemies=[];zones=[];eshots=[];chests=[];P.x=400;P.y=G;P.on=true;P.vy=0;P.hp=P.mh;P.st=P.ms};
 const foe=(t,x,ex)=>{const e=mk(t,x,FLY[t]?G-40:G,ex||{});enemies.push(e);return e};
 const run=(sec,each)=>{let t=0;while(t<sec){if(each&&each(t)===true)break;step(DT);t+=DT}return t};
 /* ---- 0.7 s without damage after an arrival ---- */
 const d5=def(5,'clear');
 /* setupStage alone (what nearly every test does): the hero can be hit at once */
 fresh();keys();setupStage(5,d5);cut=null;gs.ev=null;enemies=[];P.hp=P.mh;P.hurt=0;const h0=P.hp;hurtP(10);
 rec('setupStage alone gives no protection: a blow hurts at once',P.hp<h0&&!qfSafeOn(),{h0,hp:P.hp,arr:gs.qfArr});
 /* the real walk-in: setupStage starts it, step() plays it, endCut ends it */
 const arrive=()=>{fresh();keys();setupStage(5,d5);gs.ev=null;enemies=[];zones=[];eshots=[];let n=0;while(cut&&n++<2000)step(DT);P.hp=P.mh;return n};
 let n=arrive();out.data.walkInSteps=n;
 rec('the walk-in ended by itself and the hero stands on the island',!cut&&mode==='play'&&Math.abs(P.x-70)<1,{cut:!!cut,x:P.x});
 rec('the hero does not blink (the old untouchable timer is 0)',P.hurt===0&&qfSafeOn(),{hurt:P.hurt});
 run(.5);let a=P.hp;hurtP(10);const at5=P.hp;
 rec('a blow 0.5 s after the arrival does nothing',at5===a&&P.hurt===0,{a,at5});
 run(.3);a=P.hp;hurtP(10);
 rec('a blow at 0.8 s hurts',P.hp<a&&P.hurt>0,{a,hp:P.hp});
 /* a real foe: a zombie's bite lands through foeHit */
 arrive();const z=foe('zombie',P.x+30,{tm:99});z.f=-1;const r1=foeHit(z,10,10,60);const hpA=P.hp;run(.72);P.hurt=0;const r2=foeHit(z,10,10,60);
 rec('a foe\'s blow inside the 0.7 s misses (foeHit 0), afterwards it lands (1)',r1===0&&hpA===P.mh&&r2===1&&P.hp<P.mh,{r1,r2,hp:P.hp,mh:P.mh});
 /* touching a foe */
 arrive();enemies=[mk('zombie',P.x,G,{tm:99})];const hpT=P.hp;run(.4,()=>{enemies[0].x=P.x;enemies[0].s='idle';enemies[0].tm=99});const t4=P.hp;run(.5,()=>{enemies[0].x=P.x;enemies[0].s='idle';enemies[0].tm=99});
 rec('touching a foe does not hurt in the first 0.7 s, and does after',t4===hpT&&P.hp<hpT,{hpT,t4,hp:P.hp});
 /* not a foe's blow: drowning and the fall on a chase island are not touched (they do not go through hurtP) */
 rec('the protection is a condition in hurtP and foeHit only',/qfSafeOn\(\)/.test(String(hurtP))&&/qfSafeOn\(\)/.test(String(foeHit))&&!/qfSafeOn|qfArr/.test(String(goalStep))&&!/qfSafeOn|qfArr/.test(String(upP)),{});
 /* the next island starts without a leftover */
 arrive();setupStage(6,def(6,'clear'));cut=null;rec('a new island (setupStage) has no leftover protection',!qfSafeOn(),{arr:gs.qfArr,t:SS.time});
 /* a loaded run */
 arrive();run(2);saveRun(true);const R=JSON.parse(JSON.stringify(RUN));rec('there is a saved run to load',!!R,{});
 RUN=R;resumeRun();const wasCut=!!cut;cut=null;P.hp=P.mh;const on0=qfSafeOn();run(.5);a=P.hp;hurtP(10);const b5=P.hp;run(.3);hurtP(10);
 rec('after a run is loaded: 0.7 s without damage as well',on0&&b5===a&&P.hp<a,{on0,a,b5,hp:P.hp,wasCut});
 rec('the timer is not written into the run checkpoint or the save',!/qfArr/.test(JSON.stringify(RUN))&&!/qfArr/.test(JSON.stringify(SAVE))&&!/qf/.test(JSON.stringify(runSnap('a'))),{});
 /* the shimmer is drawn only while it lasts, and drawing never throws */
 arrive();let dr='';try{draw();run(1);draw()}catch(e){dr=String(e)}rec('drawing with and without the shimmer works',!dr,{dr});
 /* an arrival clears the old banner so the island\'s own line is read from the start */
 window.__qfQ=1;fresh();say('An old line from the island before',9);setupStage(5,d5);gs.ev=null;while(cut)step(DT);
 rec('the arrival shows the island\'s goal at once, not a leftover banner',msg.t.indexOf('Test: ')===0&&!qfQ.length,{t:msg.t});window.__qfQ=0;
}catch(e){rec('threw',false,String(e&&e.stack||e).slice(0,600))}
finish()})();
