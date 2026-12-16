(function(){const out={steps:[],data:{}};const rec=(n,ok,i)=>out.steps.push({name:n,ok:!!ok,info:ok?undefined:i});
function finish(){out.errors=window.__errs;const p=document.createElement('pre');p.id='__t';p.textContent='B64['+btoa(unescape(encodeURIComponent(JSON.stringify(out))))+']';document.body.appendChild(p)}
try{window.requestAnimationFrame=()=>0;window.__noFast=1;window.__noCamp=1;localStorage.clear();readSave(1);cleanSave();readRun(1);save();startPlay();cut=null;
 const s=+Object.keys(MINI).find(k=>MINI[k]===(window.__qb||'warlord'));setupStage(s);cut=null;gs.ev=null;const o=enemies.find(e=>e.mini);o.x=500;o.s='idle';P.x=380;P.w=6;SAVE.wf[6]=1;stats();
 o.hp=1;window.__noCamp=0;hurtFoe(o,999,'H');out.data.st=!!SCN;let n=0;const log=[];while(SCN&&n<500){step(1/120);if(n%8==0){T+=1/15;draw()}if(n%40==0)log.push([+SCN.t.toFixed(2),PZ&&Math.round(PZ.x),PZ&&Math.round(PZ.y)]);n++}
 out.data.n=n;out.data.err=scErr;out.data.log=log}catch(e){rec('threw',false,String(e&&e.stack||e))}finish()})();
