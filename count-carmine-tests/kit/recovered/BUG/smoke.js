(function(){const out={steps:[],data:{}};const rec=(n,ok,info)=>out.steps.push({name:n,ok:!!ok,info:ok?undefined:info});
function finish(){out.errors=window.__errs;const p=document.createElement('pre');p.id='__t';p.textContent='B64['+btoa(unescape(encodeURIComponent(JSON.stringify(out))))+']';document.body.appendChild(p)}
try{window.__noCamp=1;localStorage.clear();readSave(1);cleanSave();readRun(1);startPlay();cut=null;let t=0;while(t<5){step(1/120);t+=1/120}
rec('game steps 5 s without error',P&&isFinite(P.x),{x:P&&P.x});out.data.mode=mode}catch(e){rec('threw',false,String(e.stack||e))}finish()})();
