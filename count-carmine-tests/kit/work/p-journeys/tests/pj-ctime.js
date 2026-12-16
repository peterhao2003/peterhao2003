/* timeline probe of the castle road: when each mode starts and where the hero is */
(function(){const out={steps:[],data:{}};const rec=(n,ok,info)=>out.steps.push({name:n,ok:!!ok,info:ok?undefined:info});
function finish(){out.errors=window.__errs;const p=document.createElement('pre');p.id='__t';p.textContent='B64['+btoa(unescape(encodeURIComponent(JSON.stringify(out))))+']';document.body.appendChild(p)}
try{window.__noCamp=1;localStorage.clear();readSave(1);cleanSave();readRun(1);startPlay();cut=null;window.__noCamp=0;sfx=function(){};
 const from=CUR;setupStage(NS,routeOpts(NS)[0]);jnBegin(from,'castle');const s=cut,ev=[];let m='';
 while(cut===s){if(s.mode!==m){m=s.mode;ev.push([m,+s.t.toFixed(2),+s.hx.toFixed(1)])}jnStep(1/120)}
 out.data.ev=ev;out.data.dur=s.dur;rec('ran',true)}catch(e){rec('threw',false,String(e.stack||e))}finish()})();
