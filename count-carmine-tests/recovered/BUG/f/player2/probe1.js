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
 const def=(s,goal)=>({s,kind:'normal',goal:goal||'clear',th:'meadow',name:'Test',haz:'',chest:false,forge:false});
 const keep=()=>{const o=mk('totem',WW-40,G,{tm:99});o.hp=o.mh=1e9;enemies.push(o);return o};
 const stage=(s,goal,d)=>{fresh();keys();DIFF=d||0;SAVE.dsel=DIFF;setupStage(s,def(s,goal));cut=null;gs.ev=null;enemies=[];zones=[];eshots=[];chests=[];P.bo={};stats();safe();P.hurt=0;P.tgh=0;ground(400);P.f=1;keep()};
 const foe=(t,x,y,ex)=>{const e=mk(t,x,y===undefined?(FLY[t]?G-40:G):y,ex||{});e.tm=99;e.ng=0;enemies.push(e);return e};
 const run=(sec,each)=>{let t=0;while(t<sec){if(each)each(t);step(DT);t+=DT}};
 const W=w=>{SAVE.wf={1:1,2:1,3:1,4:1,5:1};SAVE.wl=[w];P.w=w;stats();safe()};
 const H0=hurtFoe;let hl=[];window.hurtFoe=function(o,a,k){hl.push({t:o.t,a:+a.toFixed(2),k,x:Math.round(o.x)});return H0(o,a,k)};

 /* held skills per weapon */
 for(const w of [0,1,2,3,4,5]){
  stage(7,'clear',0);W(w);P.dg=2;const z=[foe('zombie',P.x+60),foe('zombie',P.x-80),foe('zombie',P.x+200)];z.forEach(o=>{o.hp=o.mh=1e6});
  hl=[];press('g');let t=0,steps=[];const x0=P.x;while(t<6){step(DT);t+=DT;P.hp=P.mh;if(!P.sk0)break}
  rel('g');
  out.data['held'+w]={t:+t.toFixed(2),sk:P.sk0,hits:hl.length,cds:P.cds[w],cdt:P.cdt[w],dx:Math.round(P.x-x0),kinds:hl.map(h=>h.k+h.a+'@'+h.x).join(' ')};
 }
 /* tap skills */
 for(const w of [0,1,2,3,4,5]){
  stage(7,'clear',0);W(w);P.dg=2;const z=[foe('zombie',P.x+60)];z.forEach(o=>{o.hp=o.mh=1e6});
  hl=[];press('g');step(DT);rel('g');let t=0;while(t<3){step(DT);t+=DT;if(!P.sk0)break}
  out.data['tap'+w]={t:+t.toFixed(2),hits:hl.map(h=>h.k+h.a).join(' '),cds:P.cds[w]};
 }
 /* air smash per weapon */
 for(const w of [0,1,2,4,5]){
  stage(7,'clear',0);W(w);P.dg=2;const z=foe('zombie',P.x+30);z.hp=z.mh=1e6;P.y=G-200;P.on=false;P.vy=0;P.jc=1;
  hl=[];press('r');step(DT);rel('r');let t=0;while(t<3){step(DT);t+=DT;if(!P.sk0)break}
  out.data['air'+w]={t:+t.toFixed(2),hits:hl.map(h=>h.k+h.a).join(' '),acd:P.acd,on:P.on};
 }
 /* fists air smash */
 stage(7,'clear',0);W(4);P.dg=0;{const z=foe('zombie',P.x+30);z.hp=z.mh=1e6;P.y=G-200;P.on=false;P.vy=0;P.jc=1;
  hl=[];press('r');step(DT);rel('r');let t=0;while(t<3){step(DT);t+=DT;if(!P.sk0)break}
  out.data.airF={hits:hl.map(h=>h.k+h.a).join(' ')}}
 /* fists light and heavy */
 stage(7,'clear',0);W(4);P.dg=0;{const z=foe('zombie',P.x+30);z.hp=z.mh=1e6;
  hl=[];press('e');step(DT);rel('e');run(.6);press('r');step(DT);rel('r');run(1);
  out.data.fists={hits:hl.map(h=>h.k+h.a).join(' ')}}
 rec('done',1);
}catch(err){rec('harness ran without throwing',false,String(err&&err.stack||err))}
finish()})();
