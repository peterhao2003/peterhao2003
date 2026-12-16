(function(){const out={steps:[],data:{}};function finish(){const p=document.createElement('pre');p.id='__t';p.textContent='B64['+btoa(unescape(encodeURIComponent(JSON.stringify(out))))+']';document.body.appendChild(p)}
try{window.__noCamp=1;localStorage.clear();readSave(1);cleanSave();readRun(1);startPlay();cut=null;const r={};
for(const t of ['warlord','golem','duelist','champion']){const s=+Object.keys(MINI).find(k=>MINI[k]===t);setupStage(s);r[t]={WW,PL:PL.map(p=>[p.x,p.y,p.w])}}
setupStage(NS,routeOpts(NS)[0]);r.count={WW,PL:PL.map(p=>[p.x,p.y,p.w])};out.data=r}catch(e){out.steps.push({name:'threw',ok:false,info:String(e.stack)})}finish()})();
