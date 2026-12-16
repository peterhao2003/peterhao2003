(function(){
const out={steps:[],data:{}};const rec=(name,ok,info)=>out.steps.push({name,ok:!!ok,info:ok?undefined:info});
function finish(){out.errors=window.__errs;const p=document.createElement('pre');p.id='__t';p.textContent='B64['+btoa(unescape(encodeURIComponent(JSON.stringify(out))))+']';document.body.appendChild(p)}
const near=(a,b,e)=>Math.abs(a-b)<=(e===undefined?.01:e);
try{
 window.__noCamp=1;const DT=1/120;
 const fresh=()=>{localStorage.clear();readSave(1);cleanSave();readRun(1);SAVE.dsel=0;DIFF=0;save();startPlay();cut=null};
 const ground=x=>{P.x=x;P.y=G;P.on=true;P.vy=0;P.jc=0;P.ivx=0};
 const safe=()=>{P.hp=P.mh;P.st=P.ms;P.stun=0};
 const keys=()=>{for(const k in D)D[k]=0;for(const k in K)K[k]=0};
 const run=(sec,each)=>{let t=0;while(t<sec){if(each)each(t);step(DT);t+=DT}};
 const castle=(d,ph)=>{fresh();keys();DIFF=d||0;SAVE.dsel=DIFF;setupStage(NS,routeOpts(NS)[0]);cut=null;enemies=[];zones=[];eshots=[];P.bo={};stats();safe();P.hurt=0;P.tgh=0;ground(300);P.f=1;B.s='idle';B.t=99;B.ph=ph||1;B.guard=0;B.x=650;B.y=G-34;B.base=G-34};
 /* the warning glow drawn around him as he readies Returning Crescents (blades) should not depend on what his previous move was */
 const H0=halo;let hl=[];window.halo=function(x,y,r,c,a){hl.push({r,c});return H0(x,y,r,c,a)};
 const glow=()=>{hl=[];draw();const h=hl.find(q=>q.r===76);return h&&h.c};
 castle(0,3);bossStart('blades',P.x-B.x);const plain=glow();
 /* the same move right after his golden finisher */
 castle(0,3);P.mh=1e6;safe();B.x=P.x+110;B.combo=0;wind();const k0=B.kind;let t=0;while(t<3&&B.s!=='recover'){step(DT);t+=DT}
 B.s='idle';B.t=99;bossStart('blades',P.x-B.x);const afterFin=glow();
 /* and the parryable thrust wind-up for reference */
 castle(0,2);B.x=P.x+110;B.combo=0;wind();const thrust=glow();
 out.data={k0,plain,afterFin,thrust};
 rec('the Returning Crescents warning glows the same (parryable blue) whatever came before',plain===afterFin&&plain===thrust,out.data);
}catch(err){rec('harness ran without throwing',false,String(err&&err.stack||err))}
finish()})();
