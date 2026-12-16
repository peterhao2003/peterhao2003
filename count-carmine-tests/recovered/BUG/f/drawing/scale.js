(function(){
const out={steps:[],data:{}};const rec=(name,ok,info)=>out.steps.push({name,ok:!!ok,info:ok?undefined:info});
function finish(){out.errors=window.__errs;const p=document.createElement('pre');p.id='__t';p.textContent='B64['+btoa(unescape(encodeURIComponent(JSON.stringify(out))))+']';document.body.appendChild(p)}
try{
 window.__noCamp=1;const dt=1/120;
 const fresh=()=>{localStorage.clear();readSave(1);cleanSave();readRun(1);SAVE.dsel=0;DIFF=0;save();startPlay();cut=null};
 const tick=()=>{T+=dt;DT=dt;step(dt);cam+=(clamp(P.x-W/2,0,Math.max(0,WW-W))-cam)*Math.min(1,dt*8)};
 const check=lbl=>{const r={S,cvw:cv.width};
  r.ground=groundCv&&groundCv.width/(groundCv.lw);r.grass=grassCv&&grassCv.width/grassCv.lw;r.grassAn=grassCv&&grassCv.an&&grassCv.an.c.width/((Math.min(grassCv.lw,W+96)+GSL+8));
  r.decor=decorCv&&decorCv.width/decorCv.lw;r.castle=castleCv&&castleCv.width/castleCv.lw;r.bg=BGC&&BGC.far&&BGC.far.cv.width/BGC.far.cv.lw;
  r.csl=CSL.filter(Boolean).map(c=>c.width/c.lw);r.pl=PL.filter(p=>p.cv).map(p=>p.cv.width/p.cv.lw);r.plg=PL.filter(p=>p.gv).map(p=>p.gv.width/p.gv.lw);
  r.foe=enemies.filter(o=>o.sv).map(o=>o.sv.q/(o.sc||1));r.vig=VIG&&VIG.s;
  const vals=[r.ground,r.grass,r.decor,r.castle,r.bg,r.vig,...r.csl,...r.pl,...r.plg,...r.foe].filter(v=>v!==null&&v!==undefined&&v!==false);
  const okv=vals.every(v=>Math.abs(v-S)<.02);out.data[lbl]=r;rec(lbl+': every cached picture is at the new sharpness',okv,r)};
 for(const s of [3,NS,4]){fresh();setupStage(s,routeOpts(s)[0]);for(let i=0;i<900&&cut;i++){tick();if(i%8===0)draw()}cut=null;for(let i=0;i<120;i++){tick();if(i%4===0)draw()}
  Object.defineProperty(window,'devicePixelRatio',{value:1,configurable:true});fit();draw();
  Object.defineProperty(window,'devicePixelRatio',{value:2,configurable:true});fit();for(let i=0;i<20;i++){tick();draw()}check('isle '+s+' to 2x');
  Object.defineProperty(window,'devicePixelRatio',{value:1,configurable:true});fit();for(let i=0;i<20;i++){tick();draw()}check('isle '+s+' back to 1x')}
}catch(err){rec('harness ran without throwing',false,String(err&&err.stack||err))}
finish()})();
