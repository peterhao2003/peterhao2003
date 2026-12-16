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
