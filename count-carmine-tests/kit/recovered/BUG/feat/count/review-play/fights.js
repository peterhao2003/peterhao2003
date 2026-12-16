(function(){
/* Full fights against the Count with a simple auto-player, for several weapons, races and difficulties.
   The hero's health is refilled each step (hits are still counted). Watches for page errors, NaN, a boss state that lasts too long,
   moves per phase, the win, and what is left over after it. */
const out={steps:[],data:{}};const rec=(name,ok,info)=>out.steps.push({name,ok:!!ok,info:ok?undefined:info});
function finish(){out.errors=window.__errs;const p=document.createElement('pre');p.id='__t';p.textContent='B64['+btoa(unescape(encodeURIComponent(JSON.stringify(out))))+']';document.body.appendChild(p)}
try{
 window.__noCamp=1;const DT=1/120;
 const fresh=()=>{localStorage.clear();readSave(1);cleanSave();readRun(1);SAVE.dsel=0;DIFF=0;save();startPlay();cut=null};
 const keys=()=>{for(const k in D)D[k]=0;for(const k in K)K[k]=0};
 const CFG=window.__CFG||[[0,'human',0],[1,'vampire',1],[2,'wolfkin',2],[3,'sylph',3],[4,'goblin',0],[5,'vampire',2],[0,'sylph',1],[2,'human',3]];
 const BS=bossStart;let cnt=null;window.bossStart=function(a,dx){if(cnt){const c=cnt[B.ph]=cnt[B.ph]||{};c[a]=(c[a]||0)+1}return BS(a,dx)};
 const H0=hurtP;let hits=null;window.hurtP=function(d,pc,iv){if(hits&&P.hurt<=0&&!cut&&mode==='play'&&B&&B.s!=='dying'){const k=B.ph+':'+(B.last||'?')+'/'+B.s;hits[k]=(hits[k]||0)+1}return H0(d,pc,iv)};
 const all={};
 for(const [w,race,d] of CFG){
  fresh();keys();DIFF=d;SAVE.dsel=d;SAVE.race=race;if(!SAVE.races.includes(race))SAVE.races.push(race);SAVE.wf[w]=1;
  setupStage(NS,routeOpts(NS)[0]);cut=null;P.w=w;P.bo={};stats();P.mul*=6;P.hp=P.mh;P.st=P.ms;P.x=200;P.y=G;P.on=true;P.f=1;
  cnt={};hits={};let t=0,prev=B.s,st=0,maxSt={},nan=0,nanAt=null,next=0,act='in',lose=0,won=-1,phT={1:0,2:0,3:0},drawErr=0;
  const e0=(window.__errs||[]).length;
  while(t<1500&&won<0){
   const ad=Math.abs(B.x-P.x),dir=B.x>P.x?1:-1;
   if(t>=next){next=t+.25+Math.random()*.5;const r=Math.random();act=r<.55?'in':r<.7?'out':r<.85?'block':'stand';if(Math.random()<.25)press('w')}
   K.a=K.d=K.f=0;
   const want=w===3?260:60;
   if(act==='in'){if(ad>want)dir>0?K.d=1:K.a=1;else if(ad<want-40)dir>0?K.a=1:K.d=1}
   else if(act==='out')dir>0?K.a=1:K.d=1;else if(act==='block'){P.f=dir;K.f=1}
   if(K.w&&P.vy>0)rel('w');
   if(act!=='block'&&(ad<120||w===3)&&Math.random()<.08){P.f=dir;press(Math.random()<.2?'r':'e')}else{rel('e');rel('r')}
   if(Math.random()<.01){press('g')}else rel('g');
   P.hp=P.mh;
   step(DT);t+=DT;
   if(mode==='lose'){lose++;mode='play';P.hp=P.mh}
   if(prev==='idle'&&B.s==='wind'){const c=cnt[B.ph]=cnt[B.ph]||{};c.thrust=(c.thrust||0)+1}
   if(B.s===prev)st+=DT;else{st=DT;prev=B.s}
   if(B.s!=='dying'){maxSt[B.s]=Math.max(maxSt[B.s]||0,st);phT[B.ph]+=DT}
   for(const v of [P.x,P.y,P.hp,P.vy,B.x,B.y,B.hp,B.base])if(!Number.isFinite(v)){nan++;if(!nanAt)nanAt={t,s:B.s,last:B.last,P:[P.x,P.y,P.hp],B:[B.x,B.y,B.base,B.hp]}}
   for(const a of eshots)if(!Number.isFinite(a.x)||!Number.isFinite(a.y)){nan++;if(!nanAt)nanAt={t,kind:a.kind}}
   if(Math.floor(t*4)!==Math.floor((t-DT)*4)){try{draw()}catch(e){drawErr++}}
   if(mode==='win')won=t}
  /* after the win: step on and look at what is left */
  const left={mode,eshots:eshots.length,zones:zones.length,enemies:enemies.length,timers:timers.length,cg:!!(B&&B.cg),bs:B&&B.s};
  const id=WP[w].n+'/'+race+'/'+DIFN[d];
  all[id]={won:won>=0?+won.toFixed(1):'no',phT:Object.fromEntries(Object.entries(phT).map(([k,v])=>[k,+v.toFixed(0)])),moves:cnt,maxSt:Object.fromEntries(Object.entries(maxSt).map(([k,v])=>[k,+v.toFixed(2)])),nan,nanAt,lose,left,drawErr,errs:(window.__errs||[]).slice(e0),hits};
  rec(id+': fight ends with a win',won>=0,{t,ph:B.ph,hp:B.hp,s:B.s});
  rec(id+': no NaN',nan===0,nanAt);
  rec(id+': no page errors, no draw errors',!(window.__errs||[]).slice(e0).length&&!drawErr,{errs:(window.__errs||[]).slice(e0),drawErr});
  const long=Object.entries(maxSt).filter(([k,v])=>v>6&&k!=='idle');
  rec(id+': no boss state lasts over 6 s',!long.length,long);
  rec(id+': nothing left after the win (shots, zones, walls)',!left.eshots&&!left.zones&&!left.cg,left);
 }
 window.bossStart=BS;window.hurtP=H0;
 out.data=all;
}catch(err){rec('harness ran without throwing',false,String(err&&err.stack||err))}
finish()})();
