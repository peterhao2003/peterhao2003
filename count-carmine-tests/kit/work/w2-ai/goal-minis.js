/* the owner's goal on each mini boss (Normal): a hero who hops from ledge to ledge without a pause takes at least twice the damage per minute
   he took on 1.4.1 (LIVE: measured there with this same scripted hero, 3 seeds x 90 s in his first and last phase), and the grounded hero
   who parries, blocks and dashes takes less than a third of what the jumper takes. One run of 90 s per phase and hero here */
const LIVE={warlord:182,archmage:186,golem:287,necro:288,duelist:240,champion:158};
/* also: no stun lock (never more than 4 hits less than 1.2 s apart), no stuck or idle boss (a move starts at least every 6 s, idle under 40% of the time) */
function lab(t,pol,d,T){const M=MB[t];let dmg=0,secs=0,idle=0,gap=0,run=0;
 for(const ph of [1,M.ph]){const m=miniIsle(ISLE[t],d);CURM=m;m.tm=1.2;m.ph=ph;if(ph>1&&t==='champion'){m.noG=1;m.guard=0}const hp=m.mh*(1-(ph-1)/M.ph)-1;m.hp=hp;LOG=[];FT=0;
  const f=pol==='jumper'?mkJumper():mkGrounded();P.x=pol==='jumper'?200:400;SPY=1;
  let last=0,ps=m.s;
  while(FT<T){P.hp=P.mh;f(m);for(const e of enemies)if(e.sm===m&&!e.dead){e.age=(e.age||0)+DT;if(e.age>.5){e.rev=1;e.hp=0;kill(e)}}
   step(DT);FT+=DT;m.hp=Math.max(Math.min(m.hp,hp),hp*.98);if(m.ph!==ph)m.ph=ph;if(m.s==='idle')idle+=DT;
   if(m.s==='wind'&&ps!=='wind'){gap=Math.max(gap,FT-last);last=FT}ps=m.s;if(mode!=='play'||m.dead)break}
  gap=Math.max(gap,FT-last);const hs=LOG.filter(h=>!h.tch);let r=hs.length?1:0;for(let i=1;i<hs.length;i++){r=hs[i].t-hs[i-1].t<1.2?r+1:1;run=Math.max(run,r)}run=Math.max(run,hs.length?1:0);
  keys();for(const k in HOLD)delete HOLD[k];dmg+=LOG.reduce((a,h)=>a+h.lost,0);secs+=FT}
 return{dpm:R2(dmg/(secs/60)),idle:R2(idle/secs*100),gap:R2(gap),run}}
const res={};
for(const t of Object.keys(ISLE)){const J=lab(t,'jumper',1,90),Gr=lab(t,'grounded',1,90),j=J.dpm,g=Gr.dpm;res[t]={jumper:J,grounded:Gr,live:LIVE[t],ratio:R2(j/LIVE[t])};
 rec(`${t}: no stun lock and no idle boss (longest run of hits ${J.run}/${Gr.run}, longest wait for a move ${J.gap}/${Gr.gap} s, idle ${J.idle}/${Gr.idle}%)`,J.run<=4&&Gr.run<=4&&J.gap<=6&&Gr.gap<=6&&J.idle<40&&Gr.idle<40,res[t]);
 rec(`${t}: the ledge jumper takes ${j}%/min, at least twice the ${LIVE[t]}%/min of 1.4.1`,j>=2*LIVE[t],res[t]);
 rec(`${t}: the grounded hero (parry, block, dash) takes ${g}%/min, under a third of the jumper's`,g*3<j,res[t])}
out.data.res=res;
