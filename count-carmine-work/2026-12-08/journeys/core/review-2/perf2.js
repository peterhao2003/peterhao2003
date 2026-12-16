/* where does a normal frame spend its time? wraps the big draw functions with timers (same seeded scenario on both pages) */
(function(){const out={steps:[],data:{}};const rec=(n,ok,info)=>out.steps.push({name:n,ok:!!ok,info:ok?undefined:info});
function finish(){out.errors=(window.__errs||[]).concat((window.__jerr||[]).map(e=>'jerr '+e));const p=document.createElement('pre');p.id='__t';p.textContent='B64['+btoa(unescape(encodeURIComponent(JSON.stringify(out))))+']';document.body.appendChild(p)}
window.requestAnimationFrame=()=>0;window.__noFast=1;
const ctx=cv.getContext('2d');const acc={};
function wrap(n){const f=window[n];if(typeof f!=='function')return;window[n]=function(){const t=performance.now();try{return f.apply(this,arguments)}finally{acc[n]=(acc[n]||0)+performance.now()-t}}}
try{
 const S0=+(location.hash.slice(1)||1);S=S0;cv.width=W*S;cv.height=H*S;dirty=true;
 __seed(5);window.__noCamp=1;localStorage.clear();readSave(1);cleanSave();SAVE.wl=[0];readRun(1);startPlay();setupStage(3);cut=null;stones=[];P.x=300;P.y=G;fade=0;
 for(let i=0;i<60;i++){T+=1/60;DT=1/60;step(1/60);cam=camP=clamp(P.x-W/2,0,Math.max(0,WW-W));draw()}
 ['drawBg','drawWorld','drawP','hudLayer','vignette','drawAmb','drawE','drawPlat','drawFx','hud'].forEach(wrap);
 const reps=[];for(let rep=0;rep<3;rep++){for(const k in acc)delete acc[k];let tot=0;let k=0;
  for(let i=0;i<300;i++){k++;K.d=(k%120)<60?1:0;K.a=(k%120)>=60?1:0;if(k%15===0)press('e');if(k%15===2)rel('e');T+=1/60;DT=1/60;step(1/60);cam=camP=clamp(P.x-W/2,0,Math.max(0,WW-W));const t0=performance.now();draw();ctx.getImageData(0,0,1,1);tot+=performance.now()-t0}
  const r={tot:+(tot/300).toFixed(3)};for(const n in acc)r[n]=+(acc[n]/300).toFixed(3);reps.push(r)}
 out.data.reps=reps;out.data.S=S;
}catch(e){rec('threw',false,String(e.stack||e))}
rec('done',true);finish()})();
