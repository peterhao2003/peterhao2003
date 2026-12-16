/* wire-hero: the sound calls change nothing the game does. Seeded play (Math.random seeded before the page loads) on base and
   on the page must leave the same state, second by second. Run on both pages and compare data.h */
(function(){
const out={steps:[],data:{}};const rec=(name,ok,info)=>out.steps.push({name,ok:!!ok,info:ok?undefined:info});
function finish(){__OUT=out;return;out.errors=window.__errs;const p=document.createElement('pre');p.id='__t';p.textContent='B64['+btoa(unescape(encodeURIComponent(JSON.stringify(out))))+']';document.body.appendChild(p)}
try{
 window.__noCamp=1;const DT=1/120;let n=0;sfx=function(){n++};
 const fresh=d=>{localStorage.clear();readSave(1);cleanSave();readRun(1);SAVE.dsel=d||0;DIFF=d||0;save();startPlay();cut=null};
 const keys=()=>{for(const k in D)D[k]=0;for(const k in K)K[k]=0};
 const def=(s,goal,t)=>({s,kind:'normal',goal:goal||'clear',th:t||'meadow',name:'Test',haz:'',chest:false,forge:false});
 const foe=(t,x,ex)=>{const e=mk(t,x,FLY[t]?G-40:G,ex||{});enemies.push(e);return e};
 let h=0;const mix=v=>{h=(Math.imul(h^Math.round(v*1000),2654435761)+1)|0};
 const snap=()=>{[P.x,P.y,P.vy,P.hp,P.st,P.w,P.blk,P.pcd,P.dash,P.jc,P.stun,enemies.length,eshots.length,mode==='play'?1:0].forEach(v=>mix(+v||0));enemies.forEach(o=>{mix(o.x);mix(o.hp)})};
 const hs=[];
 for(const [s,goal,race] of [[5,'clear',''],[9,'clear','goblin'],[13,'clear','vampire'],[7,'chase','']]){
  fresh(1);SAVE.wf[1]=1;SAVE.wl=[0,1];if(race){SAVE.races=SAVE.races||{};SAVE.race=race}stats();keys();setupStage(s,def(s,goal));cut=null;gs.ev=null;
  if(goal!=='chase'){foe('goblin',P.x+200);foe('zombie',P.x-220);foe('archer',P.x+380);foe('slime',P.x+300)}
  const seq='dwcfedw2crfaewd1fcsqwwfffe',T0=18;let t=0,last='';
  while(t<T0){const i=Math.floor(t/.27)%seq.length,k=seq[(i*7)%seq.length];if(k!==last){if(last)rel(last);press(k);last=k}
   if(Math.floor(t*120)%240===0&&P.hp<P.mh*.25)P.hp=P.mh*.6;   /* keep it alive but often low */
   if(mode!=='play')break;step(DT);t+=DT;if(Math.floor(t*120)%120===0){snap();hs.push(h)}}
  if(last)rel(last)}
 out.data.h=h;out.data.n=n;out.data.hs=hs.length;out.data.mode=mode;
 rec('seeded play ran',hs.length>40,{hs:hs.length});
}catch(e){rec('threw',false,String(e&&e.stack||e))}
finish()})();
