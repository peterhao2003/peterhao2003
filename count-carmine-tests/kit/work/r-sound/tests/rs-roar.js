/* rs: the arrival on a mini boss island plays that mini boss's own roar (mini_roar resolved by k to mini_roar_<boss>), once */
(function(){const out={steps:[],data:{}};const rec=(n,ok,info)=>out.steps.push({name:n,ok:!!ok,info:ok?undefined:info});
function finish(){out.errors=window.__errs;const p=document.createElement('pre');p.id='__t';p.textContent='B64['+btoa(unescape(encodeURIComponent(JSON.stringify(out))))+']';document.body.appendChild(p)}
try{window.__noCamp=1;let L=[];sfx=(n,o)=>{o=o||{};const vk=o.k?n+'_'+o.k:'';L.push(vk&&SFX[vk]?vk:n)};
 for(const s of [4,8,12,15,18,21]){localStorage.clear();readSave(1);cleanSave();readRun(1);startPlay();cut=null;
  const ro=routeOpts(s),def=ro.find(r=>r.goal==='mini')||ro[0];setupStage(s,def);if(!cut)startCut('arrive');L=[];endCut();
  const m=CUR.mini,r=L.filter(n=>n.startsWith('mini_roar'));rec('island '+s+' ('+m+'): the arrival plays mini_roar_'+m+' once',r.length===1&&r[0]==='mini_roar_'+m,L)}
}catch(e){rec('threw',false,String(e&&e.stack||e))}finish()})();
