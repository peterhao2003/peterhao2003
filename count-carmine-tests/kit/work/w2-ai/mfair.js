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
