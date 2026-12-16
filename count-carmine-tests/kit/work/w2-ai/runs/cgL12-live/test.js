(function(){
window.__SEC=60;window.__SEEDS=[21,22,23,24,25,26,27,28,29,30,31,32];window.__BOTS=['ground'];window.__HOLDS=[.3];window.__GLOW=1;window.__D=0;
/* count-ai test library (prepended to every test by run2.sh). Works on base.html and on page.html.
   Harness, a hit log that never lets the hero die, and scripted heroes ("bots"). */
const out={steps:[],data:{}};const rec=(name,ok,info)=>out.steps.push({name,ok:!!ok,info:ok?undefined:info});
function finish(){out.errors=window.__errs;const p=document.createElement('pre');p.id='__t';p.textContent='B64['+btoa(unescape(encodeURIComponent(JSON.stringify(out))))+']';document.body.appendChild(p)}
window.__noCamp=1;const DT=1/120;
const near=(a,b,e)=>Math.abs(a-b)<=(e===undefined?.01:e);
const R2=x=>Math.round(x*100)/100;
/* the bots' own random numbers (the Count's come from Math.random, seeded by run2.sh) */
let bs=12345;const brnd=()=>{bs=(bs+0x6D2B79F5)>>>0;let t=bs;t=Math.imul(t^(t>>>15),t|1);t^=t+Math.imul(t^(t>>>7),t|61);return((t^(t>>>14))>>>0)/4294967296};
const fresh=d=>{localStorage.clear();readSave(1);cleanSave();readRun(1);SAVE.dsel=d||0;DIFF=d||0;save();startPlay();cut=null};
const keys=()=>{for(const k in D)D[k]=0;for(const k in K)K[k]=0};
const HASCA=typeof caPred==='function';
/* the castle in phase ph on difficulty d: hero on the floor at x, the Count idle at bx */
const castle=(d,ph,x,bx)=>{fresh(d);keys();DIFF=d||0;SAVE.dsel=DIFF;setupStage(NS,routeOpts(NS)[0]);cut=null;enemies=[];zones=[];eshots=[];timers=[];P.bo={};stats();
 P.hp=P.mh;P.st=P.ms;P.stun=0;P.hurt=0;P.tgh=0;P.pcd=0;P.x=x===undefined?250:x;P.y=G;P.on=true;P.vy=0;P.jc=0;P.f=1;
 B.s='idle';B.t=1;B.ph=ph||1;B.guard=ph===2?1:0;B.sb=0;B.x=bx===undefined?600:bx;B.y=G-34;B.base=G-34;B.cg=null;return B};
/* hit log: every hit the hero takes, as a share of max health; the hero is never let die (health held at HOLD x max) */
let HL=null,HOLD=1,TT=0;const H0=hurtP;
window.hurtP=function(d,pc,iv){const ok=P.hurt<=0&&!cut&&mode==='play'&&!(B&&B.s==='dying');if(!ok)return H0(d,pc,iv);
 const keep=P.hp;P.hp=1e9;const r=H0(d,pc,iv);const loss=1e9-P.hp;P.hp=keep;if(mode==='lose')mode='play';
 if(HL)HL.push({loss:loss/P.mh,mv:B?B.last:'',s:B?B.s:'',t:R2(TT),air:!P.on,y:Math.round(P.y),x:P.x,bx:B?B.x:0,touch:d===0,dd:d});return r};
/* a step of the game with the bot's keys: held = keys to hold, taps = keys pressed this step */
function act(held,taps){for(const k in K)K[k]=0;for(const k in D)D[k]=0;for(const k of held)K[k]=1;for(const k of taps){K[k]=0;press(k)}}
const live=p=>!p.dead;
/* ---------- the jumper: hops from ledge to ledge without a pause (a double jump to reach a higher one), never stands still ---------- */
function mkJumper(kind){let tgt=null,lastOn=false,dj=0,tx=400,nt=0;
 return function(t){const held=[],taps=[];
  if(kind==='steer'){   /* always in the air: jumps the moment it lands, double jumps at the top, steers to a new place every 0.8 s */
   if(t>=nt){nt=t+.8;tx=60+brnd()*680}
   if(P.on)taps.push('w');else if(P.vy>-40&&P.jc<P.maxj&&!dj){taps.push('w');dj=1}
   if(P.on)dj=0;if(Math.abs(P.x-tx)>12)held.push(P.x<tx?'d':'a');return[held,taps]}
  if(P.on){const cur=PL.find(p=>Math.abs(P.y-p.y)<2&&P.x>p.x-8&&P.x<p.x+p.w+8);
   const opts=PL.filter(p=>live(p)&&p!==cur).sort((p,q)=>Math.abs(p.x+p.w/2-P.x)-Math.abs(q.x+q.w/2-P.x));
   tgt=opts.length?opts[Math.floor(brnd()*Math.min(2,opts.length))]:null;taps.push('w');dj=0}
  else if(tgt){if(tgt.dead)tgt=null;else if(P.vy>-60&&P.y>tgt.y-30&&P.jc<P.maxj&&!dj){taps.push('w');dj=1}}
  const gx=tgt?tgt.x+tgt.w/2:400;if(Math.abs(P.x-gx)>14)held.push(P.x<gx?'d':'a');
  return[held,taps]}}
/* ---------- the grounded hero: parries blue attacks on time, walks or dashes out of red zones, jumps only what must be jumped,
   attacks in the openings. It knows the Count's moves the way a practised player does ---------- */
const RED_AIR=z=>z.air;
function threatsAt(x,tau,air){   /* would a hero at x, on the floor (or in the air) at time tau from now, be hit by a zone or a falling mark that goes off then? */
 let n=0;
 for(const z of zones){if(z.done||z.bolt)continue;const zt=z.t;if(Math.abs(zt-tau)>.06&&!(zt<tau))continue;
  if(z.tide){if(air)n++;continue}
  if(z.air){if(air&&Math.abs(x-z.x)<z.r+10)n++;continue}
  if(Math.abs(x-z.x)<z.r+12&&(!air||(z.cah&&0)))n++}
 return n}
function mkGround(){let atkT=0,lastF=0,pressedF=0;
 return function(t){const held=[],taps=[];const dirB=B.x>P.x?1:-1,ad=Math.abs(B.x-P.x),s=B.s,spd=P.spd;
  let want=null,jump=false,dash=false,block=false,parry=false,face=dirB,noJump=false,busy=false;
  const canDash=P.dcd<=0&&P.st>=P.dcost&&P.dash<=0;
  /* --- what must be dodged: ground zones (with their fire time), held brand marks, the dive's landing, falling drops, the vortex burst --- */
  const hz=[];   /* {x,r,t,tall} ground hazards; air hazards only forbid jumping */
  for(const z of zones){if(z.done||z.bolt)continue;if(z.tide||z.air){if(z.t<1)noJump=true;continue}if(z.r>=WW*.9){hz.push({x:z.x,r:z.r,t:z.t,floor:1});continue}hz.push({x:z.x,r:z.r,t:z.t,tall:!!z.cah})}
  for(const a of eshots){if(a.kind==='brand'&&a.fol<=0)hz.push({x:a.x,r:a.r,t:a.fix,tall:1});
   if(a.kind==='brand'&&a.fol>0)hz.push({x:a.x,r:a.r,t:a.fol+a.fix,tall:1,soft:1});
   if(a.kind==='drop'&&a.vy>0)hz.push({x:a.x,r:a.zr||70,t:Math.max(0,(G-10-a.y)/a.vy)})}
  if(s==='dive1'||s==='dive2'||s==='dive3'){const x=s==='dive1'?P.x:B.dx,tt=s==='dive1'?B.t+.6+.2:s==='dive2'?B.t+.2:Math.max(0,(G-34-B.y)/1300);hz.push({x,r:br(110),t:tt,tall:HASCA})}
  if(s==='vortex')hz.push({x:B.x,r:br(150),t:B.t+.3,tall:HASCA});
  if(!(B.ng>0)&&!TOUCHB[B.s]&&B.s!=='stagger')hz.push({x:B.x,r:34,t:0,body:1});   /* walking through him hurts */
  if(B.cg)for(const x of [B.cg.l,B.cg.r])if(x>0&&x<WW)hz.push({x,r:30,t:0,tall:1,wall:1});
  /* the floor eruption: be in the air when it goes off */
  const fl=hz.find(h=>h.floor);if(fl&&fl.t<.3&&fl.t>.04&&P.on)jump=true;
  /* the Jump Smash: be in the air when he lands (each landing follows the hero, so hop rather than walk) */
  if(B.smz&&!B.smz.done&&Math.abs(P.x-B.smz.x)<B.smz.r+12&&B.smz.t<.26&&B.smz.t>.03&&P.on&&!noJump){jump=true;want=null}
  /* safe places: for each candidate x, count the hazards that would catch the hero there (walking at full speed from here, then stopping) */
  const danger=(tx,withDash)=>{let n=0;for(const h of hz){if(h.floor||h.soft)continue;const d0=Math.abs(tx-P.x);let reach=spd*Math.max(0,h.t-.02);if(withDash)reach+=110;
    const px=d0<=reach?tx:P.x+Math.sign(tx-P.x)*reach;const inside=Math.abs(px-h.x)<h.r+8;if(h.body){if((P.x-h.x)*(tx-h.x)<0||Math.abs(tx-h.x)<h.r)n+=5;continue}if(h.wall){const cross=(P.x-h.x)*(tx-h.x)<0;if(cross||Math.abs(tx-h.x)<h.r)n+=5;continue}if(inside)n+=h.t<.9?3:1}return n};
  const here=danger(P.x,false);
  if(here>0){let best=null,bc=1e9;for(let x=30;x<=WW-30;x+=10){let c=danger(x,false)*1000+Math.abs(x-P.x);if(c<bc){bc=c;best=x}}
   if(bc>=1000&&canDash){let bd2=null,bc2=1e9;for(let x=30;x<=WW-30;x+=10){const c=danger(x,true)*1000+Math.abs(x-P.x);if(c<bc2){bc2=c;bd2=x}}if(bc2<bc){best=bd2;bc=bc2;dash=true}}
   want=best;
   /* nowhere to walk to in time: hop if the hazard can be jumped */
   const h=hz.filter(h=>!h.floor&&!h.soft&&Math.abs(P.x-h.x)<h.r+8).sort((a,b)=>a.t-b.t)[0];if(bc>=1000&&h&&!h.tall&&h.t<.3&&P.on&&!noJump)jump=true}
  /* --- blue attacks: parry on time --- */
  if(s==='wind'&&ad<br(125)+30&&Math.abs(P.y-(B.y+34))<45&&B.t<.1)parry=true;
  if(s==='fl2'&&(P.x-B.x)*B.vx>0&&ad<110)parry=true;
  if(s==='swarm2'&&(P.x-B.x)*B.sd>0&&ad<70)parry=true;
  if(s==='cah1'&&B.t<.1&&Math.abs(P.x-(B.cahx||B.x))<br(40)+20)parry=true;
  if(s==='grab1'&&B.t<.15&&(P.x-B.x)*B.f>0&&ad<260&&P.on)jump=true;
  if(s==='grab2'&&(P.x-B.x)*B.f>0&&ad<120&&P.on)jump=true;
  for(const a of eshots){if(a.kind==='brand'||a.kind==='drop'||a.dl>0)continue;const dx=P.x-a.x,dy=(P.y-26)-a.y,app=dx*(a.vx||0)+dy*(a.vy||0)>0;
   if(a.kind==='wave'){if(app&&Math.abs(dx)<70&&P.on)jump=true;continue}
   if(app&&Math.hypot(dx,dy)<240)busy=true;if(app&&Math.hypot(dx,dy)<70){parry=true;face=a.x>P.x?1:-1}}
  for(const o of enemies)if(!o.dead&&o.t==='bat'&&Math.hypot(o.x-P.x,o.y-(P.y-26))<60)block=true;
  /* --- openings: attack --- */
  const open=(s==='recover'||s==='stagger')&&!want&&!(s==='recover'&&B.last==='blades'&&B.t>.9);   /* his second blade is still to come */
  if(open&&!parry&&!jump&&!busy){if(ad>58)want=B.x-dirB*46;else{face=dirB;if(t>=atkT){taps.push('e');atkT=t+.32}}}
  if(!want&&!open&&!parry){if(ad<95)want=B.x-dirB*120;else if(ad>230)want=B.x-dirB*150}
  if(want!==null&&Math.abs(want-P.x)>6){held.push(want>P.x?'d':'a');if(dash)taps.push('c')}
  if(parry){P.f=face;if(!pressedF){taps.push('f');pressedF=1}else held.push('f')}else{pressedF=0;if(block){P.f=dirB;held.push('f')}}
  if(jump&&!noJump&&P.on)taps.push('w');
  return[held,taps]}}
/* ---------- a fight in one phase: health of both held, every hit logged. Returns damage per minute (share of max health) ---------- */
function fight(d,ph,bot,sec,o){o=o||{};castle(d,ph,o.x,o.bx);HL=[];HOLD=o.hold||1;const st={idle:0,recover:0,moves:0,parries:0};const cnt={};
 const BS=window.bossStart;window.bossStart=function(a,dx){cnt[a]=(cnt[a]||0)+1;st.moves++;return BS(a,dx)};
 let t=0,prev=B.s;
 try{while(t<sec){TT=t;const [h,tp]=bot(t);act(h,tp);P.hp=P.mh*HOLD;B.hp=B.mh;P.st=Math.max(P.st,0);step(DT);t+=DT;T+=DT;
  if(mode!=='play')mode='play';if(B.s==='idle')st.idle+=DT;if(B.s==='recover')st.recover+=DT;if(prev==='idle'&&B.s==='wind'){cnt.thrust=(cnt.thrust||0)+1;st.moves++}
  if(B.s==='stagger'&&prev!=='stagger')st.parries++;prev=B.s}}finally{window.bossStart=BS}
 const tot=HL.reduce((a,h)=>a+h.loss,0),by={};for(const h of HL){by[h.mv]=(by[h.mv]||0)+h.loss}
 return{dpm:R2(tot/sec*60*100),hits:HL.length,idle:R2(st.idle/sec*100),idleRec:R2((st.idle+st.recover)/sec*100),mpm:R2(st.moves/sec*60),stag:st.parries,by:Object.fromEntries(Object.entries(by).map(([k,v])=>[k,R2(v*100)])),cnt}}

try{
/* measure: damage per minute (share of max health, %) for the scripted heroes, per phase, a few seeds; idle share. Rows go in rec names. */
const SEC=+(window.__SEC||60),SEEDS=window.__SEEDS||[1,2,3],D0=window.__D===undefined?1:+window.__D;
const bots={ledge:()=>mkJumper('ledge'),steer:()=>mkJumper('steer'),ground:()=>mkGround()};
const R={};
for(const ph of (window.__PHS||[1,2,3]))for(const bn in bots)if(!window.__BOTS||window.__BOTS.includes(bn))for(const hold of (window.__HOLDS||[1,.3])){if(bn==='ground'&&hold<1&&!window.__GLOW)continue;
 let dpm=0,idle=0,mpm=0,hits=0,stag=0;const by={},cnt={};
 for(const sd of SEEDS){window.__rs=sd*7919;bs=sd*104729;const r=fight(D0,ph,bots[bn](),SEC,{hold});dpm+=r.dpm;idle+=r.idle;mpm+=r.mpm;hits+=r.hits;stag+=r.stag;
  for(const k in r.by)by[k]=R2((by[k]||0)+r.by[k]/SEEDS.length);for(const k in r.cnt)cnt[k]=(cnt[k]||0)+r.cnt[k]}
 const n=SEEDS.length,row={ph,bot:bn,hold,dpm:R2(dpm/n),idle:R2(idle/n),mpm:R2(mpm/n),hits:R2(hits/n),parried:R2(stag/n)};
 R[ph+bn+hold]=row;
 rec(`ROW ph${ph} ${bn} hp${hold}: dmg/min ${row.dpm}% idle ${row.idle}% moves/min ${row.mpm} hits ${row.hits} parried ${row.parried} | by ${JSON.stringify(by)} | cnt ${JSON.stringify(cnt)}`,true)}
out.data.R=R;

}catch(err){rec('harness ran without throwing',false,String(err&&err.stack||err))}
finish()})();
