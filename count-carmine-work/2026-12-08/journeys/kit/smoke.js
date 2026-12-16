(function(){const out={steps:[],data:{}};const rec=(n,ok,info)=>out.steps.push({name:n,ok:!!ok,info:ok?undefined:info});
function finish(){out.errors=window.__errs;const p=document.createElement('pre');p.id='__t';p.textContent='B64['+btoa(unescape(encodeURIComponent(JSON.stringify(out))))+']';document.body.appendChild(p)}
try{window.__noCamp=1;localStorage.clear();readSave(1);cleanSave();readRun(1);startPlay();cut=null;let t=0;while(t<5){step(1/120);t+=1/120}
 rec('a run starts and the game steps 5 s without error',P&&isFinite(P.x)&&mode==='play',{x:P&&P.x,mode});
 /* clear island 1 and sail on: the leave cutscene, whatever comes between islands, and the arrival on island 2 must all run */
 enemies=[];let n=0;while(!cleared&&n<600){step(1/120);n++}
 closeMenu&&0;pending=true;NEXT=routeOpts(1)[0];menuOpen=false;closeMenu();t=0;let saw={};while(t<20&&!(wv===2&&!cut)){if(cut)saw[cut.kind]=1;step(1/60);if(typeof draw==='function'){try{draw()}catch(e){rec('draw threw during '+(cut&&cut.kind),false,String(e.stack||e));break}}t+=1/60}
 rec('sailing on reaches island 2 within 20 s',wv===2&&!cut&&mode==='play',{wv,cut:!!cut,t,saw});out.data.cutscenes=Object.keys(saw);
}catch(e){rec('threw',false,String(e.stack||e))}finish()})();
