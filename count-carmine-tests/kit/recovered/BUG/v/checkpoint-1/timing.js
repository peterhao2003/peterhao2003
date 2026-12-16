(function(){
const out={steps:[],data:{}};const rec=(name,ok,info)=>out.steps.push({name,ok:!!ok,info:ok?undefined:info});
function finish(){out.errors=window.__errs;const p=document.createElement('pre');p.id='__t';p.textContent='B64['+btoa(unescape(encodeURIComponent(JSON.stringify(out))))+']';document.body.appendChild(p)}
try{window.__noCamp=1;const DT=1/120;
 localStorage.clear();readSave(1);cleanSave();readRun(1);SAVE.dsel=0;DIFF=0;save();startPlay();for(let t=0;t<4;t+=DT)step(DT);
 const m=MINI[4];setupStage(4,{s:4,kind:'mini',goal:'mini',mini:m,th:MTH[m],name:MNM[m],haz:''});for(let t=0;t<4;t+=DT)step(DT);
 const e=enemies.find(e=>e.mini);out.data.dist=Math.round(Math.abs(e.x-P.x));kill(e);let t=0;while(mats.length&&t<20){step(DT);t+=DT}out.data.secs=+t.toFixed(2);
 rec('measured',true)}catch(err){rec('threw',false,String(err.stack||err))}finish()})();
