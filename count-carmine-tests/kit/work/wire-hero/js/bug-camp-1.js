/* regression test of bug camp-1 (fixed in 1.3.5). The recovered repro, unchanged: hdr.js + bug-1.body + ftr.js. Run: KIT/run.sh <this file> <an absolute work folder> KIT/live140.html */
(function(){
const out={steps:[],data:{}};const rec=(name,ok,info)=>out.steps.push({name,ok:!!ok,info:ok?undefined:info});
function finish(){__OUT=out;return;out.errors=window.__errs;const p=document.createElement('pre');p.id='__t';p.textContent='B64['+btoa(unescape(encodeURIComponent(JSON.stringify(out))))+']';document.body.appendChild(p)}
const near=(a,b,e)=>Math.abs(a-b)<=(e===undefined?.01:e);
try{
 window.__noCamp=1;const DT=1/120;
 const fresh=()=>{localStorage.clear();readSave(1);cleanSave();readRun(1);SAVE.dsel=0;DIFF=0;save();startPlay();cut=null};
 const keys=()=>{for(const k in D)D[k]=0;for(const k in K)K[k]=0};
 const run=(sec,each)=>{let t=0;while(t<sec){if(each)each(t);step(DT);t+=DT}};
 const clearIsle=()=>{enemies.forEach(e=>{e.dead=1});run(.1)};
 /* Perk and shield upgrades in the camp spend run skill points on a level that is kept forever (save()), but the run checkpoint
    still holds the old skill points: reload the page with the camp open and Continue gives the points back while the level stays */
 const reload=()=>{readSave(1);cleanSave();readRun(1);resumeRun();cut=null};
 fresh();SAVE.perks=['fast'];SAVE.pl={fast:1};SAVE.shs={std:1};SAVE.she='std';save();startPlay();cut=null;
 clearIsle();P.sp=20;saveRun();const sp0=RUN.p.sp;
 openMenu('inv');menuAct({pu:'fast'},'');menuAct({shu:'std'},'');const spAfter=P.sp,lvP=SAVE.pl.fast,lvS=SAVE.shs.std;
 /* the page is reloaded here, with the camp still open */
 reload();
 out.data={sp0,spAfter,lvP,lvS,spReloaded:P.sp,lvPReloaded:SAVE.pl.fast,lvSReloaded:SAVE.shs.std};
 rec('after a reload the perk and shield upgrades are still paid for (no skill points come back)',P.sp===spAfter&&SAVE.pl.fast===2&&SAVE.shs.std===2,out.data);
}catch(err){rec('harness ran without throwing',false,String(err&&err.stack||err))}
finish()})();
