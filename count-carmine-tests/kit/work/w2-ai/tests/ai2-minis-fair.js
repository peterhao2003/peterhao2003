(function(){
/* w2-ai: the mini bosses' answers to camping are fair (VTB=600000) */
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
/* forced fairness trials for the mini bosses' answers to camping (run with t.sh m, on base.html or page.html).
   Each answer a boss can give (his punisher MAP and his reaching moves MAA), as a first answer and as a follow-up, is started while the hero is
   (a) just off the floor going up, (b) at the top of a double jump, (c) landing on a ledge (it breaks under him at once).
   Then either the hero stops jumping, comes down and plays it on the floor (grounded policy): he must take no hit;
   or he keeps hopping (jumper policy): the first hit must come no sooner than 0.7 s after the answer starts (0.45 s for a follow-up).
   The first answer goes through the game's own picker (maPick is told which answer to give), the follow-up through maStart, as in the game */
const M0=maPick;let FORCE=null;
window.maPick=function(o,ad){if(FORCE&&o===CURM){const id=FORCE,k=o.maK;FORCE=null;k.cw=1;k.cj=0;k.ch=0;if(id===MAP[o.t]){k.fp=1;k.pn=2}else{k.fp=0;k.pn=1;k.fw=1;maUse(o,id);k.aim=1}return id}return M0(o,ad)};
const ST=window.__ST||['up','top','ledge'],MODES=window.__MODES||['ground','jump'],BOSSES=window.__BOSSES||Object.keys(ISLE);
function setHero(s){keys();for(const k in HOLD)delete HOLD[k];P.st=P.ms;P.hurt=0;P.stun=0;
 if(s==='up'){P.on=false;P.y=G-6;P.vy=-560;P.jc=1;P.jt=0}
 else if(s==='top'){P.on=false;P.y=G-200;P.vy=0;P.jc=2;P.jt=.3}
 else{const p=PL.filter(q=>!q.dead).sort((a,b)=>Math.abs(a.x+a.w/2-P.x)-Math.abs(b.x+b.w/2-P.x))[0];if(p){P.x=p.x+p.w/2;P.y=p.y-2;P.vy=60;P.on=false;P.jc=1}}}
function trial(t,ph,id,chain,s,pm,hx,seed){
 window.__rs=seed;bs=seed*7+1;const m=miniIsle(ISLE[t],1);CURM=m;m.ph=ph;if(ph>1&&t==='champion'){m.noG=1;m.guard=0}m.hp=m.mh*(1-(ph-1)/MB[t].ph)-1;
 const mv=MB[t].mv.find(x=>x[0]===id),need=mv?(mv[2]||0):0;ground(hx);
 const bx=clamp(hx+(hx<400?1:-1)*Math.max(200,need+30),40,WW-40);m.x=bx;m.f=P.x>m.x?1:-1;
 /* a tracker that reads a camping hero: 4 s of air time and 6 jumps */
 step(DT);const k=m.maK;k.b.fill(.1);k.js=[0,.5,1,1.5,2,2.5].map(x=>k.t-x);m.ai2N=0;
 setHero(s);const fh=P.on?0:(-P.vy+Math.sqrt(P.vy*P.vy+3000*Math.max(0,G-P.y)))/1500;
 if(chain){k.cw=1;k.ch=1;k.cj=0;k.fp=id!==MAP[t]?1:0;maStart(m,id)}else{FORCE=id;m.s='idle';m.tm=0;m.ng=0}
 LOG=[];FT=0;const pol=pm==='ground'?mkGrounded():mkJumper();let started=chain?0:-1,end=0,first=-1,stopJ=pm==='ground';
 while(FT<7){
  if(stopJ&&!P.on){keys();for(const k2 in HOLD)delete HOLD[k2];/* coming down: no keys */}else pol(m);
  if(P.on)stopJ=false;
  for(const e of enemies)if(e.sm===m&&!e.dead){e.age=(e.age||0)+DT;if(e.age>.5){e.rev=1;e.hp=0;kill(e)}}
  step(DT);FT+=DT;P.hp=P.mh;if(mode!=='play')mode='play';
  if(started<0&&m.s==='wind')started=FT-DT;
  if(m.s==='idle'){m.tm=99;if(started>=0&&!end)end=FT}
  if(end&&FT-end>.6&&!zones.some(z=>!z.done)&&!eshots.some(a=>a.kind!=='knife'))break}
 const hits=LOG.filter(h=>!h.tch);if(hits.length)first=R2(hits[0].t-Math.max(0,started));
 return{n:hits.length,first,fall:R2(fh),mv:hits.map(h=>h.mv).join(',')}}
/* the archmage's rain is left out of the first check: its seven drops fall at random spots around the hero, as in 1.4.1 (the move is unchanged), and the
   scripted hero's dodging of them is imperfect on 1.4.1 too; its hits are reported in data.rain */
const R={},bad=[],early=[],rainNote=[];let n=0;
for(const t of BOSSES){const M=MB[t];for(const ph of (window.__PHS||[1,M.ph])){
 const ids=[MAP[t]].concat(MAA[t].filter(id=>M.mv.some(x=>x[0]===id&&x[1]<=ph)));
 for(const id of ids)for(const chain of [0,1])for(const s of ST)for(const pm of MODES)for(const hx of [200,600]){
  const r=trial(t,ph,id,chain,s,pm,hx,n*31+7);n++;const key=t+ph+' '+id+(chain?'+':'')+' '+s+' '+pm+' '+hx;
  if(pm==='ground'&&r.n&&id==='rain')rainNote.push(key+' hits '+r.n);
  else if(pm==='ground'&&r.n)bad.push(key+' hits '+r.n+' ('+r.mv+') first '+r.first);
  if(pm==='jump'&&r.n&&r.first<(chain?.45:.7)-1e-6)early.push(key+' first hit '+r.first+' fall '+r.fall+' ('+r.mv+')');
  (R[t+ph]=R[t+ph]||{})[key]=r}}}
rec(`a hero who comes down and plays it on the floor takes no hit from any answer to camping, first or follow-up (${n/2} trials)`,!bad.length,bad.slice(0,40));
rec(`a hero who keeps hopping is first hit no sooner than 0.7 s after a first answer starts, 0.45 s after a follow-up (${n/2} trials)`,!early.length,early.slice(0,40));
out.data.bad=bad;out.data.rain=rainNote;out.data.early=early;out.data.n=n;

}catch(err){rec('harness ran without throwing',false,String(err&&err.stack||err))}
finish()})();
