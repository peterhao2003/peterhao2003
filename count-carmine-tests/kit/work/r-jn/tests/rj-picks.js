/* r-jn: the journey picker over many real routes (rnd routes, as the game makes them): each island def comes from routeOpts,
   the previous one is the island left, and jnLast carries over exactly as in play. */
(function(){
const out={steps:[],data:{}};const rec=(name,ok,info)=>out.steps.push({name,ok:!!ok,info:ok?undefined:info});
function finish(){out.errors=window.__errs;const p=document.createElement('pre');p.id='__t';p.textContent='B64['+btoa(unescape(encodeURIComponent(JSON.stringify(out))))+']';document.body.appendChild(p)}
try{sfx=function(){};
 window.__noCamp=1;const fresh=()=>{localStorage.clear();readSave(1);cleanSave();readRun(1);SAVE.dsel=0;DIFF=0;save();startPlay();cut=null};
 const NEW=['jaClimb','jaSnow','jaStorm','cave','grave','lava','jcFerry','jcGate','jcRest'];
 const by={},tot={},bad=[];let n=0,twice=0,twiceOk=0,climbN=0,climbY=0,restN=0,restY=0,miniN=0,miniY=0;
 const key=d=>d.goal==='boss'?'boss':d.goal==='rest'?'rest:'+d.th:d.goal==='climb'?'climb:'+d.th:d.goal==='mini'?'mini:'+d.th:d.th;
 for(let run=0;run<30&&n<700;run++){fresh();jnLast='';let prev=routeOpts(0)[0];
  for(let s=1;s<=NS;s++){const o=routeOpts(s),d=o[Math.floor(rnd()*o.length)];const last=jnLast,k=jnPick(prev,d);jnLast=k;n++;
   const kk=key(d);(by[kk]=by[kk]||{})[k]=(by[kk][k]||0)+1;tot[k]=(tot[k]||0)+1;
   const fits=JNL.filter(j=>!!JN[j].castle===(d.goal==='boss')&&(+JN[j].pick(prev,d)||0)>0);
   if(k===last){twice++;if(fits.length===1)twiceOk++;else bad.push({twice:k,kk,fits})}
   if(d.goal==='climb'){climbN++;if(k==='jaClimb')climbY++;else if(last!=='jaClimb')bad.push({climbMiss:k,kk,last})}
   if(d.goal==='rest'){restN++;if(k==='jcRest')restY++;else if(last!=='jcRest')bad.push({restMiss:k,kk,last})}
   if(d.goal==='mini'){miniN++;if(k==='jcGate')miniY++}
   if(k==='jcGate'&&d.goal!=='mini')bad.push({gateOff:kk});if(k==='jcRest'&&d.goal!=='rest')bad.push({restOff:kk});
   if(k==='jaClimb'&&d.goal!=='climb'&&d.th!=='highsky')bad.push({climbOff:kk});
   prev=d}}
 out.data={n,tot,by,climb:[climbY,climbN],rest:[restY,restN],gate:[miniY,miniN],twice,twiceOk,bad:bad.slice(0,20)};
 rec('500+ transitions walked',n>=500,{n});
 rec('every new journey comes up',NEW.every(k=>tot[k]>0),tot);
 rec('no journey twice in a row when another fits',bad.filter(b=>b.twice).length===0,bad.filter(b=>b.twice));
 rec('climb islands get the climb (unless the last trip was a climb)',!bad.some(b=>b.climbMiss),bad.filter(b=>b.climbMiss));
 rec('rest stops get the rest walk (unless the last trip was one)',!bad.some(b=>b.restMiss),bad.filter(b=>b.restMiss));
 rec('the gate only before mini bosses, the rest walk only before rest stops, the climb only on climb/high sky isles',!bad.some(b=>b.gateOff||b.restOff||b.climbOff),bad);
 rec('the gate plays before at least a third of the mini bosses',miniY>=miniN/3,{miniY,miniN});
}catch(e){rec('threw',false,String(e&&e.stack||e))}
finish()})();
