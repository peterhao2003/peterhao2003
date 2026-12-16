/* (w2-jn-a) cost of the climb, the snow pass and the storm crossing against the forest trail. From work/journey/jn-perf.js:
   cost: draw() during each journey takes no longer than during normal play on the same island (300 frames each).
   The page clock is coarse (0.1 ms) and drifts, so the two are measured in alternating blocks of 20 frames, each block ended by
   reading one pixel back (the canvas must then finish its queued drawing inside the block). Only draw() is timed. */
(function(){
const out={steps:[],data:{}};const rec=(name,ok,info)=>out.steps.push({name,ok:!!ok,info:ok?undefined:info});
function finish(){out.errors=window.__errs;const p=document.createElement('pre');p.id='__t';p.textContent='B64['+btoa(unescape(encodeURIComponent(JSON.stringify(out))))+']';document.body.appendChild(p)}
try{
 sfx=function(){};
 const fresh=()=>{window.__noCamp=1;localStorage.clear();readSave(1);cleanSave();readRun(1);SAVE.dsel=0;DIFF=0;save();startPlay();cut=null;window.__noCamp=0};
 const def=(s,t)=>({s,kind:'normal',goal:'clear',th:t,name:(TNAMES[t]||TNAMES.meadow)[0],haz:'',chest:false,forge:false});
 const block=fn=>{let t=0;for(let i=0;i<20;i++){fn();const t0=performance.now();draw();t+=performance.now()-t0}const t0=performance.now();g.getImageData(0,0,1,1);return t+performance.now()-t0};
 const r=x=>Math.round(x*1000)/1000,res={};
 for(const [k,t] of [['forest','autumn'],['forest','night'],['jaClimb','highsky'],['jaClimb','sunset'],['jaSnow','snow'],['jaSnow','moon'],['jaStorm','storm'],['jaStorm','night']]){
  fresh();const from=CUR;if(k==='castle')setupStage(NS,routeOpts(NS)[0]);else setupStage(10,Object.assign(def(10,t),k==='jaClimb'?{goal:'climb',tall:true}:{}));jnBegin(from,k);
  const s=cut,hp=()=>{P.hp=P.mh;P.hurt=1};
  /* play: the destination island itself, the hero walking right among its foes; journey: the trip to it */
  const play=()=>{cut=null;fade=0;hp();press('d');step(1/120);step(1/120)},jour=()=>{cut=s;jnStep(s.dur/330)};
  for(let i=0;i<20;i++){play();draw();jour();draw()}   /* warm both */
  s.t=0;let a=0,b=0;
  for(let i=0;i<15;i++){if(i%2){a+=block(play);b+=block(jour)}else{b+=block(jour);a+=block(play)}}
  rel('d');cut=null;
  res[k+'/'+t]={play:r(a/300),journey:r(b/300)};
}
 /* the rule for these three journeys: a frame costs no more than a frame of the forest trail (the model), 10% for the clock's noise */
 const fo=Math.max(res['forest/autumn'].journey,res['forest/night'].journey);
 for(const k in res)if(k.startsWith('ja'))rec(k+': a journey frame costs no more than a forest trail frame ('+fo+' ms)',res[k].journey<=fo*1.1,res[k]);
 out.data.ms_per_frame=res;
}catch(e){rec('threw',false,String(e&&e.stack||e))}
finish()})();
