/* lab: a scripted hero fights each mini boss for T s in each phase listed; the boss's health is held inside that phase. Summoned foes are removed 0.5 s after they appear
   (the same on both pages), so only the boss's own attacks count. Reports damage per minute, hits, touches, idle time and the moves carried out */
const CFG=window.__LAB||{pol:'jumper',T:60,d:0,bosses:Object.keys(ISLE)};
const res={};
for(const t of CFG.bosses){const M=MB[t];const phs=CFG.phs||[1,M.ph];res[t]={};
 for(const ph of phs){const m=miniIsle(ISLE[t],CFG.d);CURM=m;m.tm=1.2;m.ph=ph;if(ph>1&&t==='champion'){m.noG=1;m.guard=0}
  const hp=m.mh*(1-(ph-1)/M.ph)-1;m.hp=hp;CNT={};LOG=[];let ft=0,idle=0,nIdle=0,ps=m.s,it=0;const pol=CFG.pol==='jumper'?mkJumper():mkGrounded();P.x=CFG.pol==='jumper'?200:400;
  const lowF=CFG.low?()=>{P.hp=P.mh*.35}:()=>{P.hp=P.mh};
  while(ft<CFG.T){lowF();P.st=Math.max(P.st,0);pol(m);
   for(const e of enemies)if(e.sm===m&&!e.dead){e.age=(e.age||0)+DT;if(e.age>.5){e.rev=1;e.hp=0;kill(e)}}
   step(DT);ft+=DT;m.hp=Math.max(Math.min(m.hp,hp),hp*.98);if(m.ph!==ph)m.ph=ph;
   if(m.s==='idle')it+=DT;if(ps==='idle'&&m.s!=='idle'){idle+=it;nIdle++;it=0}if(ps!=='idle'&&m.s==='idle')it=0;ps=m.s;
   if(mode!=='play'||m.dead)break}
  keys();for(const k in HOLD)delete HOLD[k];
  const boss=LOG.filter(h=>!h.tch),tch=LOG.filter(h=>h.tch),by={};for(const h of boss)by[h.mv]=(by[h.mv]||0)+1;
  res[t]['ph'+ph]={dpm:+(LOG.reduce((a,h)=>a+h.lost,0)/(ft/60)).toFixed(1),bossDpm:+(boss.reduce((a,h)=>a+h.lost,0)/(ft/60)).toFixed(1),hits:boss.length,touches:tch.length,
   idle:+(idle/Math.max(1,nIdle)).toFixed(3),moves:Object.values(CNT).reduce((a,b)=>a+b,0),cnt:CNT,hitBy:by,secs:+ft.toFixed(1)}}}
out.data.cfg=CFG;out.data.res=res;
rec('lab ran '+CFG.pol+(CFG.low?' (low health)':'')+' on '+(MINE?'page':'base'),true);
