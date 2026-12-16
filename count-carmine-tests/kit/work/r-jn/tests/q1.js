(function(){
const out={steps:[],data:{}};
function finish(){out.errors=window.__errs;const p=document.createElement('pre');p.id='__t';p.textContent='B64['+btoa(unescape(encodeURIComponent(JSON.stringify(out))))+']';document.body.appendChild(p)}
try{window.__noCamp=1;localStorage.clear();readSave(1);cleanSave();readRun(1);save();startPlay();cut=null;
 for(const s of [4,8,12]){const d=routeOpts(s)[0],p=routeOpts(s-1)[0];out.data['s'+s]={d:JSON.stringify(d).slice(0,300),w:JNL.map(k=>k+':'+(JN[k].castle?'C':JN[k].pick(p,d)))};
  const c={};jnLast='';for(let i=0;i<2000;i++){const k=jnPick(p,d);c[k]=(c[k]||0)+1}out.data['c'+s]=c}
}catch(e){out.data.err=String(e.stack)}finish()})();
