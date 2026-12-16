(function(){
/* real mini boss fights driven by a bot hero with every weapon, a few races and difficulties.
   CFG = {fights:[{s,w,race,d,sec,style,hpk}], after:3} */
const CFG=__CFG__;
const out={steps:[],data:{}};const rec=(name,ok,info)=>out.steps.push({name,ok:!!ok,info:ok?undefined:info});
function finish(){out.errors=window.__errs;const p=document.createElement('pre');p.id='__t';p.textContent='B64['+btoa(unescape(encodeURIComponent(JSON.stringify(out))))+']';document.body.appendChild(p)}
try{
 window.__noCamp=1;const DT=1/120;
 const fresh=()=>{localStorage.clear();readSave(1);cleanSave();readRun(1);SAVE.dsel=0;DIFF=0;save();startPlay();cut=null};
 const ground=x=>{P.x=x;P.y=G;P.on=true;P.vy=0;P.jc=0;P.ivx=0};
 const keys=()=>{for(const k in D)D[k]=0;for(const k in K)K[k]=0};
 const isle={warlord:4,archmage:8,golem:12,necro:15,duelist:18,champion:21};
 /* count each move when it is carried out */
 let cur=null;
 for(const k in MV){const g0=MV[k].go;MV[k].go=function(o){if(cur&&o===cur.m){cur.c[k]=(cur.c[k]||0)+1}return g0.apply(this,arguments)}}
 const H0=hurtP;let hits=[];window.hurtP=function(d,pc,iv){const h=P.hp,u=P.hurt;const r=H0(d,pc,iv);if(u<=0&&P.hp<h&&cur)hits.push({t:cur.t,d,pc,lost:h-P.hp,s:cur.m.s,mv:cur.m.last,dead:cur.m.dead?1:0});return r};
 const bad=v=>typeof v!=='number'||!isFinite(v);
 const res=[];
 for(const F of CFG.fights){
  const sd=F.s;fresh();keys();DIFF=F.d;SAVE.dsel=F.d;SAVE.race=F.race;SAVE.wf[5]=1;SAVE.races=Object.keys(RC);
  setupStage(sd,routeOpts(sd)[0]);cut=null;zones=[];eshots=[];P.bo={};P.w=F.w;stats();P.hp=P.mh;P.st=P.ms;P.hurt=0;P.tgh=0;ground(300);P.f=1;
  const m=enemies.find(e=>e.mini);if(F.hpk){m.hp=m.mh=Math.round(m.mh*F.hpk)}
  cur={m,c:{},t:0};hits=[];
  const r={boss:m.t,w:F.w,race:SAVE.race,d:F.d,style:F.style,mh:m.mh,err:[],nan:0,maxSt:{},longSt:[],maxPh:1,died:-1,leftAfter:null,hitsAfter:0,maxShotAge:0,longShot:null,maxZoneT:0,moved:0};
  let st=m.s,stT=0,tt=0,mode='close',mT=0,jt=0,act=0,lastErr=0;
  const age=new Map();
  const bot=()=>{
   const dx=m.x-P.x,ad=Math.abs(dx);mT-=DT;
   if(mT<=0){const r0=Math.random();mode=F.style==='far'?(r0<.75?'far':'close'):F.style==='melee'?(r0<.9?'close':'far'):(r0<.5?'close':r0<.8?'far':'wander');mT=1.5+Math.random()*2.5}
   for(const k of ['a','d','f'])rel(k);
   if(jt>0){jt-=DT;if(jt<=0)rel('w')}
   const want=F.w===3?280:50;
   let mv=0;
   if(mode==='close'){if(ad>want+20)mv=sgn(dx);else if(ad<want-30&&F.w===3)mv=-sgn(dx)}
   else if(mode==='far'){if(ad<380)mv=-sgn(dx);if((P.x<60&&mv<0)||(P.x>WW-60&&mv>0))mv=0}
   else{mv=Math.sin(tt*1.3)>0?1:-1}
   /* answers a player would give */
   const thr=m.s==='wind'&&m.tm<.25;
   if(thr&&m.tel==='w'&&ad<220&&Math.random()<.5){press('f');mv=0}
   else if(thr&&Math.random()<.04&&P.on){press('w');jt=.2}
   const z=zones.find(z=>!z.done&&!z.air&&z.t<.25&&Math.abs(P.x-z.x)<z.r);if(z&&P.on&&Math.random()<.3){press('w');jt=.2}
   if(eshots.some(a=>Math.abs(a.x-P.x)<90&&Math.abs(a.y-(P.y-26))<40)&&P.on&&Math.random()<.2){press('w');jt=.2}
   if(mv>0)press('d');else if(mv<0)press('a');
   if(Math.random()<.004&&P.on){press('w');jt=.25}
   act-=DT;
   if(act<=0&&(ad<(F.w===3?700:130))&&!K.f){P.f=dx>0?1:-1;const r1=Math.random();if(r1<.7)press('e');else if(r1<.9)press('r');else if(r1<.95)press('q');else press('g');act=.25+Math.random()*.3}
   else{rel('e');rel('r');rel('q');rel('g')}
  };
  const chk=()=>{for(const v of [P.x,P.y,P.hp,m.x,m.y,m.hp])if(bad(v))r.nan++;for(const a of eshots){if(bad(a.x)||bad(a.y))r.nan++;if(!age.has(a))age.set(a,0);const g=age.get(a)+DT;age.set(a,g);if(g>r.maxShotAge){r.maxShotAge=+g.toFixed(2);r.longShot=a.kind}}for(const z of zones){if(bad(z.x))r.nan++;if(z.t>r.maxZoneT)r.maxZoneT=+z.t.toFixed(2)}};
  while(tt<F.sec&&!m.dead){
   P.hp=P.mh*20;P.st=P.ms;bot();
   try{step(DT)}catch(e){if(r.err.length<3)r.err.push(String(e&&e.stack||e).slice(0,300))}
   if(mode!=='play'){r.err.push('mode '+mode);break}
   chk();tt+=DT;cur.t=tt;r.maxPh=Math.max(r.maxPh,m.ph);
   if(m.s===st)stT+=DT;else{st=m.s;stT=0}
   if(stT>(r.maxSt[st]||0))r.maxSt[st]=+stT.toFixed(2);
   if(m.s!=='idle'&&stT>6&&r.longSt.length<3&&Math.abs(stT-6)<DT)r.longSt.push({s:m.s,mv:m.last,t:+tt.toFixed(1)});
  }
  r.died=m.dead?+tt.toFixed(1):-1;r.c=cur.c;r.hits=hits.length;
  /* after the fight */
  if(m.dead){keys();const nh=hits.length,x0=P.x;let t2=0;const kinds=new Set();while(t2<CFG.after){P.hp=P.mh;step(DT);t2+=DT;for(const a of eshots)kinds.add(a.kind)}
   r.hitsAfter=hits.length-nh;r.leftAfter={eshots:[...kinds],zones:zones.length,enemies:enemies.filter(e=>!e.dead).length};r.moved=+(P.x-x0).toFixed(1)}
  r.unused=MB[m.t].mv.filter(x=>x[1]<=r.maxPh&&!r.c[x[0]]).map(x=>x[0]);
  r.dmg=hits.filter(h=>!(h.d===0)).slice(0,0);
  res.push(r);keys();cur=null}
 out.data.res=res;
 rec('fights ran',true);
}catch(err){rec('harness ran without throwing',false,String(err&&err.stack||err))}
finish()})();
