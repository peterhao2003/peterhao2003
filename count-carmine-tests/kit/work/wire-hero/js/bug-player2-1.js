/* bug player2-1 (fixed in 1.3.5): runAfterLand bounced the hero off a bouncy ledge in the same frame he landed, so Air Smash and the
   vampire's jump smash never saw P.on, never burst, and locked the hero in the dive for 1.6-1.8 s. The fix remembers the landing (ld). */
(function(){
const out={steps:[],data:{}};const rec=(name,ok,info)=>out.steps.push({name,ok:!!ok,info:ok?undefined:info});
function finish(){__OUT=out;return;out.errors=window.__errs;const p=document.createElement('pre');p.id='__t';p.textContent='B64['+btoa(unescape(encodeURIComponent(JSON.stringify(out))))+']';document.body.appendChild(p)}
try{
 window.__noCamp=1;const DT=1/120;
 const fresh=()=>{localStorage.clear();readSave(1);cleanSave();readRun(1);SAVE.dsel=0;DIFF=0;save();startPlay();cut=null};
 const safe=()=>{P.hp=P.mh;P.st=P.ms;P.stun=0};
 const keys=()=>{for(const k in D)D[k]=0;for(const k in K)K[k]=0};
 const def=(s,goal)=>({s,kind:'normal',goal:goal||'clear',th:'meadow',name:'Test',haz:'',chest:false,forge:false});
 const keep=()=>{const o=mk('zombie',WW-40,G,{tm:99});o.hp=o.mh=1e9;enemies.push(o);return o};
 const W=w=>{SAVE.wf={1:1,2:1,3:1,4:1,5:1};SAVE.wl=[w];P.w=w;stats();safe()};
 /* a bouncy ledge (p.bo, found on ordinary and tall islands) under the hero, who is high in the air above it */
 const setup=(w,race)=>{fresh();keys();setupStage(7,def(7));cut=null;gs.ev=null;enemies=[];zones=[];eshots=[];chests=[];P.bo={};SAVE.race=race||'human';W(w);P.hurt=0;keep();
  const p={x:300,y:G-120,w:120,dead:0,warn:0,x0:300,bo:1};PL=[p];P.x=360;P.y=G-320;P.on=false;P.vy=0;P.jc=1;P.f=1;P.acd=0;return p};
 const run=(sec,each)=>{let t=0;while(t<sec){if(each)each(t);step(DT);t+=DT}};
 /* Air Smash (sword): R in the air dives and should burst the ground where you land */
 const L0=plungeLand;let lands=0;window.plungeLand=function(){lands++;return L0()};
 setup(0);press('r');step(DT);rel('r');let plT=0;run(2.5,()=>{safe();if(P.sk0==='plunge')plT+=DT});
 out.data.airSmash={lands,secondsInDive:+plT.toFixed(2)};
 rec('an Air Smash onto a bouncy ledge bursts once on landing and ends',lands===1&&plT<.8,{lands,secondsInDive:+plT.toFixed(2)});
 /* the vampire's jump smash with the rapier: plunge, then burst where you land */
 const S0=smashLand;let sm=0;window.smashLand=function(){sm++;return S0()};
 setup(5,'vampire');press('r');step(DT);rel('r');let smT=0;run(2.5,()=>{safe();if(P.sk0==='smash')smT+=DT});
 rec('a jump smash onto a bouncy ledge bursts once on landing and ends',sm===1&&smT<.8,{smashes:sm,secondsInSmash:+smT.toFixed(2)});
}catch(err){rec('harness ran without throwing',false,String(err&&err.stack||err))}
finish()})();
