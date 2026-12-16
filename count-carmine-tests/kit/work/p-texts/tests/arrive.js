(function(){const out={steps:[],data:{}};const rec=(n,ok,info)=>out.steps.push({name:n,ok:!!ok,info:ok?undefined:info});
function finish(){out.errors=window.__errs;const p=document.createElement('pre');p.id='__t';p.textContent='B64['+btoa(unescape(encodeURIComponent(JSON.stringify(out))))+']';document.body.appendChild(p)}
try{localStorage.clear();readSave(1);cleanSave();save();startPlay();cut=null;
 for(const k in D)D[k]=0;for(const k in K)K[k]=0;
 const def={s:5,kind:'normal',goal:'clear',th:'lagoon',name:'Sunken Lagoon',haz:'flood',chest:false,forge:false};
 setupStage(5,def);startCut('arrive');const log=[];let last='',t=0;
 while(t<12){step(1/120);t+=1/120;if(msg.t!==last){last=msg.t;log.push([+t.toFixed(2),msg.t,cut?cut.kind||'cut':'',+P.y.toFixed(0),wtIn(P),wetP()])}}
 out.data.log=log;out.data.hint=hint;out.data.y=P.y;out.data.air=P.wtAir;
 rec('the swim hint was shown on arrival',log.some(l=>/swim|W/.test(l[1])),log)}catch(e){rec('threw',false,String(e.stack||e))}finish()})();
