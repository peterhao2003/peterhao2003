/* pr: holding W from the sea floor for 4 s: the fish (faster swim up) must settle at the surface like a human, without popping out and splashing again */
(function(){const out={steps:[],data:{}};const rec=(n,ok,info)=>out.steps.push({name:n,ok:!!ok,info:ok?undefined:info});
function finish(){out.errors=window.__errs;const p=document.createElement('pre');p.id='__t';p.textContent='B64['+btoa(unescape(encodeURIComponent(JSON.stringify(out))))+']';document.body.appendChild(p)}
try{window.__noCamp=1;const DT=1/120;
 const fresh=()=>{localStorage.clear();readSave(1);cleanSave();readRun(1);save();startPlay();cut=null};
 const keys=()=>{for(const k in D)D[k]=0;for(const k in K)K[k]=0};
 const go=race=>{fresh();SAVE.races=['fish'];SAVE.race=race;keys();setupStage(5,{s:5,kind:'normal',goal:'clear',th:'lagoon',name:'T',haz:'flood',chest:false,forge:false});cut=null;gs.ev=null;
  enemies=[mk('zombie',-5000,G,{tm:1e9,s:'stagger'})];zones=[];eshots=[];P.w=0;stats();P.x=400;P.y=G;P.on=true;P.vy=0;step(DT);
  let flips=0,last=P.wtWet,ys=[],sw=[],n=0;const s0=sfx;let spl=0;sfx=(k,o)=>{if(/water_splash/.test(k))spl++;return s0(k,o)};
  for(let t=0;t<4;t+=DT){K.w=1;step(DT);if(P.wtWet!==last){flips++;last=P.wtWet}if(t>3){ys.push(P.y);sw.push(P.wtSw)}}
  sfx=s0;K.w=0;return{flips,spl,yMin:Math.min(...ys),yMax:Math.max(...ys),swim:sw.every(v=>v===1),head:!wetP()}};
 const f=go('fish'),h=go('human');out.data={f,h};
 rec('human: holding W floats steadily at the surface (no splash after arriving)',h.flips<=1&&h.yMax-h.yMin<3&&h.swim,h);
 rec('fish: holding W floats steadily at the surface too, head out, no popping out',f.flips<=1&&f.yMax-f.yMin<3&&f.swim&&f.head,f);
}catch(e){rec('threw',false,String(e&&e.stack||e))}finish()})();
