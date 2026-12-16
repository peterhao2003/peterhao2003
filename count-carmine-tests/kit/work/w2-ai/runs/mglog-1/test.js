(function(){
window.__LAB={pol:'grounded',T:90,d:0,seed:1,log:1,bosses:['warlord','golem','champion','archmage','duelist']};
/* w2-ai mini boss lab library: harness, hit log that never lets the hero die, scripted heroes. Works on live141.html, base.html and page.html */
const out={steps:[],data:{}};const rec=(name,ok,info)=>out.steps.push({name,ok:!!ok,info:ok?undefined:info});
function finish(){out.errors=window.__errs;const p=document.createElement('pre');p.id='__t';p.textContent='B64['+btoa(unescape(encodeURIComponent(JSON.stringify(out))))+']';document.body.appendChild(p)}
window.__noCamp=1;const DT=1/120;const MINE=typeof maSee==='function',AI2=typeof ai2Pick==='function';
const R2=x=>Math.round(x*100)/100;
let bs=12345;const brnd=()=>{bs=(bs+0x6D2B79F5)>>>0;let t=bs;t=Math.imul(t^(t>>>15),t|1);t^=t+Math.imul(t^(t>>>7),t|61);return((t^(t>>>14))>>>0)/4294967296};
const fresh=d=>{localStorage.clear();readSave(1);cleanSave();readRun(1);SAVE.dsel=d||0;DIFF=d||0;save();startPlay();cut=null};
const ground=x=>{P.x=x;P.y=G;P.on=true;P.vy=0;P.jc=0;P.ivx=0};
const keys=()=>{for(const k in D)D[k]=0;for(const k in K)K[k]=0};
const ISLE={warlord:4,archmage:8,golem:12,necro:15,duelist:18,champion:21};
const miniIsle=(s,d)=>{fresh(d);keys();DIFF=d||0;SAVE.dsel=DIFF;setupStage(s,routeOpts(s)[0]);cut=null;zones=[];eshots=[];P.bo={};stats();P.hp=P.mh;P.st=P.ms;P.stun=0;P.hurt=0;P.tgh=0;ground(400);P.f=1;const m=enemies.find(e=>e.mini);m.s='idle';m.tm=99;m.ng=0;return m};
/* hit log: every hit that lands, as % of max health; the hero is never let die (health put back after each hit unless SPY=0) */
const H0=hurtP;let LOG=[],SPY=1,CURM=null,FT=0,MS={t0:-9,id:'',ans:0,ch:0};
window.hurtP=function(d,pc,iv){const h=P.hp,u=P.hurt,md=mode;const r=H0(d,pc,iv);
 if(u<=0&&P.hp<h){const tch=d===0&&!!pc;LOG.push({lost:(h-P.hp)/P.mh*100,tch,mv:CURM?(CURM.s==='wind'||CURM.s==='run'||CURM.s==='rec'?CURM.last:'-'):'',
  since:R2(FT-MS.t0),of:MS.id,ans:MS.ans,ch:MS.ch,t:R2(FT),y:Math.round(G-P.y)})}
 if(SPY){P.hp=SPY===1?P.mh:P.hp;if(mode==='lose')mode=md}return r};
const HOLD={};const tapK=(k,t)=>{if(!K[k])press(k);HOLD[k]=t||.06};const tickK=()=>{for(const k in HOLD){HOLD[k]-=DT;if(HOLD[k]<=0){rel(k);delete HOLD[k]}}};
let CNT=null;for(const k in MV){const g0=MV[k].go;MV[k].go=function(o){if(CNT&&o===CURM)CNT[k]=(CNT[k]||0)+1;return g0.apply(this,arguments)}}
/* scripted heroes. Each is called before every step with the boss m; it presses and lets go of keys only (a,d move, w jump, c dash, f block, e light attack) */
const LEDGES=()=>PL.filter(p=>!p.dead);
/* the jumper: hops from ledge to ledge without a pause (a ledge breaks when he lands and is back 4 s later; with none standing he hops across the floor),
   double jumps at the top of each jump, never blocks, dashes or attacks */
function mkJumper(){let tgt=null,tx=400,dj=0;
 return function(m){
  if(P.on){const cur=PL.find(p=>Math.abs(P.y-p.y)<3&&P.x>p.x-8&&P.x<p.x+p.w+8);const L=LEDGES().filter(p=>p!==cur).sort((p,q)=>Math.abs(p.x+p.w/2-P.x)-Math.abs(q.x+q.w/2-P.x));
   tgt=L.length?L[Math.floor(brnd()*Math.min(2,L.length))]:null;tx=tgt?tgt.x+tgt.w/2:60+brnd()*(WW-120);dj=0;if(!HOLD.w)tapK('w',.08)}
  else{if(tgt&&tgt.dead){tgt=null}if(!dj&&!HOLD.w&&P.vy>-60&&P.jc<P.maxj&&(!tgt||P.y>tgt.y-30)){tapK('w',.08);dj=1}}
  rel('a');rel('d');if(Math.abs(tx-P.x)>10)press(tx>P.x?'d':'a');tickK()}}
/* the hopper: jumps on the spot the moment he lands, nothing else */
function mkHopper(){return function(m){rel('a');rel('d');if(P.on&&!HOLD.w)tapK('w',.08);tickK()}}
/* the grounded hero: keeps his feet on the floor, parries (or blocks) blue attacks, dashes or walks out of red ones, hops only over a ground circle,
   a wave or a rolling stone that he cannot walk out of, and strikes with light attacks when the boss is open */
function mkGrounded(){const st={atk:0};
 return function(m){
  const ad=Math.abs(P.x-m.x),toB=m.x>P.x?1:-1,canDash=P.dash<=0&&P.dcd<=0&&P.st>=P.dcost;
  let mv=0,jump=false,dash=0,block=false,busy=false;
  const talls=eshots.filter(a=>a.kind==='maTall');
  /* red ground circles */
  for(const z of zones){if(z.done||z.air||z.bolt||z.tide)continue;const dz=Math.abs(P.x-z.x);
   if(z.r>=300){if(z.t<.14)jump=true;continue}
   if(dz>z.r+14)continue;
   if(m.mv===MV.brand&&m.s==='run'&&m.e<1.02)continue;          /* the brand still follows: step out once it holds still */
   const tall=talls.some(a=>a.z===z);
   let dir=P.x>=z.x?1:-1;if((dir>0&&P.x+z.r>WW-40)||(dir<0&&P.x-z.r<40))dir=-dir;
   const need=dir===(P.x>=z.x?1:-1)?z.r+16-dz:z.r+16+dz;
   const brand=m.mv===MV.brand;
   if(tall||brand||need<P.spd*(z.t-.05)){mv=dir;busy=true;if(z.t<.32&&canDash&&need>P.spd*(z.t-.03))dash=dir}
   else if(z.t<.12)jump=true}
  /* the columns of the newer punishers (hands: parry; tall columns are above) */
  for(const a of eshots){
   if(a.kind==='maHand'&&a.w>0&&Math.abs(P.x-a.x)<a.r+12&&a.w<.14)block=true;
   if(a.kind==='wave'&&Math.abs(a.x-P.x)<70&&(P.x-a.x)*a.vx>0)jump=true;
   if(a.kind==='rock'&&!(a.w>0)&&Math.abs(a.x-P.x)<60&&(P.x-a.x)*a.vx>0)jump=true;
   if(a.kind==='ray'&&!a.fi&&a.w<=.45){const cs=Math.cos(a.an),sn=Math.sin(a.an),dx=P.x-a.x,dy=P.y-26-a.y;if(Math.abs(dy*cs-dx*sn)<60){mv=dx*sn-dy*cs>0?1:-1;if(P.x<80)mv=1;if(P.x>WW-80)mv=-1;busy=true}}
   const blue={bolt:1,knife:1,axe:1,hook:1,skull:1,boulder:1,bone:1,arrow:1,maHook:1};
   if(blue[a.kind]){const d=Math.hypot(a.x-P.x,a.y-(P.y-26)),appr=(P.x-a.x)*(a.vx||0)+((P.y-26)-a.y)*(a.vy||0)>0;if(d<(a.kind==='skull'?110:80)&&(appr||a.kind==='skull'))block=true}}
  /* rain: go to the nearest spot no drop lands near (78) in the next 0.6 s; dash there if it is far */
  {const dr=eshots.filter(a=>a.kind==='drop'&&a.y<G&&(G-10-a.y)/460<.6);if(dr.length){const bad=x=>dr.some(a=>Math.abs(a.x-x)<78);
   if(bad(P.x)){let best=null;for(let d=20;d<=320&&best===null;d+=20)for(const s of [1,-1]){const x=P.x+s*d;if(x>40&&x<WW-40&&!bad(x)){best=x;break}}
    if(best!==null){mv=best>P.x?1:-1;busy=true;if(Math.abs(best-P.x)>70&&canDash)dash=mv}}}}
  /* never walk towards a red circle that is about to burst (the well drags from 1.6 times its size) */
  st.no=0;for(const z of zones){if(z.done||z.air||z.bolt||z.tide||z.r>=300)continue;const dz=Math.abs(P.x-z.x);if(dz<z.r*1.6+20&&dz>=z.r-4)st.no=z.x>P.x?1:-1}
  /* blue blows from the boss himself */
  if(m.s==='wind'&&m.tel==='w'&&m.tm<.13&&ad<m.reach+60)block=true;
  if(m.s==='run'&&(m.mv===MV.combo||m.mv===MV.maFlurry||m.mv===MV.maSky||m.mv===MV.vanish)&&ad<160)block=true;
  if(m.s==='run'&&m.mv===MV.vanish&&m.stg>=1)block=true;
  if(m.s==='run'&&!m.roll&&m.vx&&(m.x-P.x)*-m.vx>0&&(ad-44)/Math.abs(m.vx)<.16&&m.mv!==MV.whirl&&m.mv!==MV.leap&&m.mv!==MV.well&&m.mv!==MV.pillars&&m.mv!==MV.brand)block=true;
  if(m.s==='run'&&m.roll&&ad<120&&(m.x-P.x)*-m.vx>0)jump=true;
  /* the whirl: keep out of his circle */
  if(m.mv===MV.whirl&&(m.s==='wind'||m.s==='run')&&ad<WHR+70){mv=-toB;if(P.x<60||P.x>WW-60)mv=toB;busy=true}
  /* positioning and openings */
  const open=m.s==='rec'||m.s==='stagger'||(m.s==='idle'&&m.tm>.3),ripo=m.mv===MV.riposte&&m.s==='wind';
  if(!busy){const want=open&&!ripo?62:105;if(ad>want+12)mv=toB;else if(ad<want-18)mv=-toB;if(ad<44)mv=-toB}
  if(block){rel('e');if(!K.f)press('f')}else{rel('f');
   if(!busy&&open&&!ripo&&ad<88&&!P.act&&!jump){P.f=toB;st.atk^=1;if(st.atk)press('e');else rel('e')}else rel('e')}
  if(mv&&mv===st.no&&!busy)mv=0;
  rel('a');rel('d');if(mv&&!block)press(mv>0?'d':'a');
  if(jump&&P.on&&!block)tapK('w',.06);
  if(dash){P.f=dash;if(!K.c)press('c')}else rel('c');
  tickK()}}

try{
/* lab: a scripted hero fights each mini boss for T s in each phase listed (boss health held inside that phase; his summoned foes removed 0.5 s after they appear).
   Reports damage per minute (% of max health), hits by move, the moves carried out, idle share, the longest wait between two moves, and for each hit how long
   after the start of the boss's current move it landed (since), with that move's id and whether it was an answer to camping (ans) or a follow-up (ch) */
const CFG=window.__LAB||{pol:'jumper',T:60,d:0};CFG.bosses=CFG.bosses||Object.keys(ISLE);
const res={};
for(const t of CFG.bosses){const M=MB[t];const phs=CFG.phs||[1,M.ph];res[t]={};
 for(const ph of phs){window.__rs=(CFG.seed||1)*7919+ph*31+t.length;bs=(CFG.seed||1)*104729+ph;
  const m=miniIsle(ISLE[t],CFG.d);CURM=m;m.tm=1.2;m.ph=ph;if(ph>1&&t==='champion'){m.noG=1;m.guard=0}
  const hp=m.mh*(1-(ph-1)/M.ph)-1;m.hp=hp;CNT={};LOG=[];FT=0;MS={t0:-9,id:'',ans:0,ch:0};let idle=0,ps=m.s,lastStart=0,maxGap=0,nStart=0,nAns=0,nPun=0;const winds=[];
  const pol=CFG.pol==='jumper'?mkJumper():CFG.pol==='hopper'?mkHopper():mkGrounded();P.x=CFG.pol==='grounded'?400:200;
  const hold=CFG.low?.35:1;SPY=1;
  while(FT<CFG.T){P.hp=P.mh*hold;P.st=Math.max(P.st,0);pol(m);
   for(const e of enemies)if(e.sm===m&&!e.dead){e.age=(e.age||0)+DT;if(e.age>.5){e.rev=1;e.hp=0;kill(e)}}
   const pm=m.mv;step(DT);FT+=DT;m.hp=Math.max(Math.min(m.hp,hp),hp*.98);if(m.ph!==ph)m.ph=ph;
   if(m.s==='idle')idle+=DT;
   if(m.s==='wind'&&(ps!=='wind'||m.mv!==pm)){const k=m.maK||{};MS={t0:FT,id:m.last,ans:k.cw?1:0,ch:k.ch?1:0,wt:R2(m.tm)};nStart++;if(MS.ans)nAns++;if(MV[m.last]&&MV[m.last].maPun)nPun++;
    maxGap=Math.max(maxGap,FT-lastStart);lastStart=FT;if(winds.length<400)winds.push([m.last,R2(m.tm),MS.ans,MS.ch])}
   ps=m.s;if(mode!=='play'||m.dead)break}
  maxGap=Math.max(maxGap,FT-lastStart);
  keys();for(const k in HOLD)delete HOLD[k];
  const boss=LOG.filter(h=>!h.tch),tch=LOG.filter(h=>h.tch),by={},minSince={};for(const h of boss){by[h.of]=R2((by[h.of]||0)+h.lost);const key=h.of+(h.ch?'+':h.ans?'*':'');if(minSince[key]===undefined||h.since<minSince[key])minSince[key]=h.since}
  /* the longest run of hits less than 1.2 s apart (a stun lock shows as a long run) */
  let run=1,maxRun=boss.length?1:0;for(let i=1;i<boss.length;i++){if(boss[i].t-boss[i-1].t<1.2){run++;maxRun=Math.max(maxRun,run)}else run=1}
  const tot=Object.values(CNT).reduce((a,b)=>a+b,0);
  res[t]['ph'+ph]={dpm:R2(LOG.reduce((a,h)=>a+h.lost,0)/(FT/60)),bossDpm:R2(boss.reduce((a,h)=>a+h.lost,0)/(FT/60)),hits:boss.length,touches:tch.length,
   idle:R2(idle/FT*100),maxGap:R2(maxGap),starts:nStart,answers:nAns,pun:nPun,moves:tot,cnt:CNT,hitBy:by,minSince,maxRun,secs:R2(FT),
   winds:CFG.winds?winds:undefined,log:CFG.log?boss.slice(0,60):undefined}}}
out.data.cfg=CFG;out.data.res=res;
rec('lab ran '+CFG.pol+(CFG.low?' (low health)':'')+' on '+(AI2?'page':MINE?'base':'live141'),true);

}catch(err){rec('harness ran without throwing',false,String(err&&err.stack||err))}
finish()})();
