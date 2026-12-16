/* (iii) every move of every mini boss, forced by hand: the grounded hero's answer (parry blue, dash or walk out of red, hop a wave) takes no damage.
   The new punishers are also tried on a hero who sits on a ledge or jumps: they must reach him there */
const force=(m,id)=>{const mv=MV[id];m.last=id;m.mv=mv;m.s='wind';m.tm=mv.wt*(m.ph>1?.82:1);m.tel=mv.tel;if(mv.pre)mv.pre(m)};
const play=(t,ph,id,bx,hx,pol,sec,setup)=>{const m=miniIsle(ISLE[t],0);CURM=m;ground(hx);if(ph>1){m.ph=ph;if(t==='champion'){m.noG=1;m.guard=0}}m.guard=0;m.x=bx;m.f=P.x>m.x?1:-1;
 if(setup)setup(m);for(const k in HOLD)delete HOLD[k];if(MINE&&m.maK===undefined)maSee(m,DT);force(m,id);LOG=[];const p=pol();let ft=0;
 while(ft<(sec||3.2)){P.hp=P.mh;P.st=P.ms;if(m.s==='idle'||m.s==='rec'&&m.tm<.05)m.tm=99;for(const e of enemies)if(e.sm===m&&!e.dead){e.rev=1;e.hp=0;kill(e)}p(m);step(DT);ft+=DT}
 keys();for(const k in HOLD)delete HOLD[k];return LOG.filter(h=>!h.tch).length};
const R={},bad=[];
/* hero 150 from the boss, a bit more for the ranged ones; both sides of the arena tried */
for(const t in ISLE){const M=MB[t];for(const [id,ph0] of M.mv){const ph=Math.max(ph0,1);for(const side of [1,-1]){
  const far=!M.melee||id==='charge'||id==='bash'||id==='dash'||id==='beam'||id==='boulder'||id==='roll'||id==='fan'||id==='hook'||id==='axe'?260:110;
  const bx=side>0?650:350,hx=bx-side*far;const h=play(t,ph,id,bx,hx,mkGrounded);R[t+':'+id+(side>0?'':'<')]=h;if(h)bad.push(t+':'+id+(side>0?'':'<')+' '+h)}}}
rec('every mini boss move: the grounded answer takes no damage',!bad.length,bad);
out.data.ground=R;
if(MINE){
 /* the punishers: the grounded answer takes nothing; a hero who hops on the spot, and one who hops from ledge to ledge (a ledge gives way under him on a mini boss island), is reached */
 const PUN=MAP,pr={},pb=[];
 const hopper=()=>m=>{if(P.on&&!HOLD.w)tapK('w',.08);tickK()};
 for(const t in PUN){const id=PUN[t];const g=play(t,2,id,650,450,mkGrounded),gl=play(t,2,id,650,850,mkGrounded);
  const j=play(t,2,id,650,200,mkJumper),h=play(t,2,id,650,450,hopper);
  pr[t]={id,ground:g+gl,jumper:j,hopper:h};if(g+gl||!j||!h)pb.push(t+':'+id)}
 rec('each boss\'s punisher: a grounded answer takes nothing, a ledge hopper and a hopper on the spot are both hit',!pb.length,{pb,pr});out.data.pun=pr;
 /* the tall red blows: hopping on the spot in the circle is hit, the grounded answer (walk or dash out) is not */
 const tb=[],tr={};
 for(const [t,id,ph] of [['warlord','slam',1],['warlord','leap',2],['champion','slam',1],['champion','leap',2],['golem','pillars',1]]){
  const hop=play(t,ph,id,600,560,()=>m=>{if(P.on&&!HOLD.w&&zones.some(z=>!z.done&&!z.air&&z.t<.25))tapK('w',.3);tickK()});
  tr[t+':'+id]=hop;if(!hop)tb.push(t+':'+id)}
 rec('slam, leap and pillars stand tall: a hop on the spot does not clear them',!tb.length,{tb,tr});
}
