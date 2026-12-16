# builds edits.json for the Count Carmine feature: python3 -I mk_edits.py
import json,os
E=[]
def e(o,n):E.append({'old_text':o,'new_text':n})

# 1. the three new moves in his weights: Blood Brand from the Duel, the Flèche from the Blood Shield, the Circle of Blood only in the Eclipse
e(" {thrust:5,cast:1.5,tp:1.2,wave:1.2,floor:1,geyser:1,blades:1.2,smash:1.5,lance:1.1,stars:1.1},",
  " {thrust:5,cast:1.5,tp:1.2,wave:1.2,floor:1,geyser:1,blades:1.2,smash:1.5,lance:1.1,stars:1.1,brand:1.2},")
e("mirror:1.2,stars:1.1,cheq:1.1},",
  "mirror:1.2,stars:1.1,cheq:1.1,brand:1.1,fleche:1.2},")
e("nova:1.3,stars:1.2,cheq:1.2}];",
  "nova:1.3,stars:1.2,cheq:1.2,brand:1.1,fleche:1.2,duel:1.3}];")

# 2. damage +60% on top of the phase factor
e("""/* each new phase makes his attacks hit harder and reach further. Phase 1 (the Duel) is x1: the numbers as they always were.
   BPD = damage: +20% behind the Blood Shield, +40% in the Eclipse. BPR = size of circles, reach of thrusts, size of crescents, orbs and lances: +15%, +30% */
const BPD=[1,1,1.2,1.4],BPR=[1,1,1.15,1.3],bd=d=>d*BPD[B.ph],br=r=>r*BPR[B.ph];""",
"""/* each new phase makes his attacks hit harder and reach further. Phase 1 (the Duel) is x1.
   BPD = damage: +20% behind the Blood Shield, +40% in the Eclipse. BPR = size of circles, reach of thrusts, size of crescents, orbs and lances: +15%, +30%.
   BDM: on top of that every attack of his hits 60% harder, in every phase (the numbers in his moves are from before) */
const BPD=[1,1,1.2,1.4],BDM=1.6,BPR=[1,1,1.15,1.3],bd=d=>d*BPD[B.ph]*BDM,br=r=>r*BPR[B.ph];""")

# 3. heavy-move share 30/35/40%, split from the touch share (touchPc keeps 20/25/30%)
e("""/* his heaviest moves (a base damage of 20 or more: the final thrust, the dive, the vortex, the floor, the jump smash, the bat tide and the purple lunge)
   take at least this share of your health, so a very tough hero still has to respect them. The same share as touching him */
const bpc=()=>[0,.2,.25,.3][B.ph]||.2;""",
"""/* his heaviest moves (a base damage of 20 or more: the final thrust, the dive, the vortex, the floor, the jump smash, the bat tide, the purple lunge,
   the Blood Brand, the Flèche and the walls of the Circle of Blood) take at least this share of your health, so a very tough hero still has to respect them:
   30%, 35%, 40% in his three phases, a tenth more than touching him (touchPc: 20%, 25%, 30%) */
const bpc=()=>[0,.3,.35,.4][B.ph]||.3;""")

# 4. the answers from above were starved: platforms in his hall break as you land, so P.camp never builds up there
e(" if(P.camp>1.5)tb=",
  """ /* the answers from above, for a hero who keeps high up. Platforms in his hall break the moment you land, so P.camp hardly builds up here:
    a hero high in the air when he picks gets them one time in three too, so Sky Blink (and behind the Blood Shield the bat tide) still come up */
 if(P.camp>1.5||(!P.on&&P.y<G-110&&rnd()<.35))tb=""")

# 5. starting the new moves
e("hintOnce('nova','Blood Nova! Slip between the orbs')}}",
"""hintOnce('nova','Blood Nova! Slip between the orbs')}
 /* Blood Brand: purple marks on the floor follow you, one in the Duel, two behind the Blood Shield, three in the Eclipse, each 0.45 s after the one before.
    Each holds still for 0.75 s, then erupts as a pillar of blood up the whole hall. No block, no parry and a jump does not help: step out once it holds still */
 else if(a==='brand'){B.s='brand';B.f=dx>0?1:-1;const n=B.ph;B.t=.9+(n-1)*.45;for(let i=0;i<n;i++)eshots.push({kind:'brand',x:P.x,y:G,vx:0,vy:0,fol:.9+i*.45,fix:.75,fm:.75,r:br(40),d:bd(20),pc:bpc()});
  spark(B.x,B.y-60,TELC.s,14);hintOnce('brand','Blood Brand! The purple mark follows you, then holds still: step out of it before it erupts')}
 /* Flèche: he blinks to the far end of the hall and salutes for 1 s while the line of his lunge follows you, then the line holds still for 0.45 s and he
    crosses the hall along it. Parry it to daze him, block it, or get off the line. From the Blood Shield on; twice in a row in the Eclipse */
 else if(a==='fleche'){spark(B.x,B.y-20,'#ff3b5c',16);B.x=P.x<WW/2?WW-60:60;B.base=G-34;B.y=B.base;B.f=P.x>B.x?1:-1;B.s='fl1';B.t=1;B.fn=B.ph>2?2:1;B.ax=P.x;B.ay=P.y-34;spark(B.x,B.y-20,TELC.w,16);
  hintOnce('fleche','Flèche! He lunges along the blue line: parry it, block it, or get off the line once it holds still')}
 /* Circle of Blood (the Eclipse only): red lines mark two walls 180 to either side of you; after 0.8 s they rise, he steps in beside you and duels you
    with a flurry and the golden finisher. The walls stand 2.6 s; touching one hurts and throws you back. A wall that would stand at the edge of the hall is left out */
 else if(a==='duel'){B.s='duel';B.t=.8;B.f=dx>0?1:-1;const l=P.x-180,r=P.x+180;B.cg={l:l<40?-99:l,r:r>WW-40?WW+99:r,w:.8,wm:.8,t:2.6,d:bd(20),pc:bpc()};
  hintOnce('duel','Circle of Blood! Do not touch the walls. Block his flurry, parry the golden finisher')}}""")

# 6. the walls of the Circle of Blood live on him, whatever he does meanwhile
e(" if(B.smz&&s0!=='sm2'){if(!B.smz.done)zones=zones.filter(z=>z!==B.smz);B.smz=null}",
""" if(B.smz&&s0!=='sm2'){if(!B.smz.done)zones=zones.filter(z=>z!==B.smz);B.smz=null}
 /* Circle of Blood: the walls rise after B.cg.w and stand B.cg.t seconds. Touching one hurts and throws you back to the side you came from */
 if(B.cg){const c=B.cg;if(c.w>0)c.w-=dt;else if((c.t-=dt)<=0)B.cg=null;
  else for(const x of [c.l,c.r])if(Math.abs(P.x-x)<16&&P.hurt<=0&&!cut&&mode==='play'){const sd=P.x>x?1:P.x<x?-1:(x===c.l?1:-1);hurtP(c.d,c.pc);if(!P.hk)P.x=clamp(x+sd*36,30,WW-30);spark(x,P.y-30,BRED,14)}}""")

# 7. updating the new moves
e(" else if(s0==='recover'){B.t-=dt;if(B.t<=0){B.s='idle';B.t=[0,.72,.5,.3][B.ph]}}",
""" else if(s0==='brand'){B.t-=dt;if(B.t<=0){B.s='recover';B.t=.9}}
 else if(s0==='fl1'){B.t-=dt;B.f=P.x>B.x?1:-1;if(B.t>.45){B.ax=P.x;B.ay=P.y-34}   /* the line follows you, then holds still for the last 0.45 s */
  if(B.t<=0){const ux=B.ax-B.x,uy=B.ay-B.y,L=Math.hypot(ux,uy)||1;B.s='fl2';B.vx=ux/L*1100;B.vy=uy/L*1100;B.fd=L+220;B.hitd=0;B.x0=B.x;B.y0=B.y;B.f=ux>0?1:-1}}
 else if(s0==='fl2'){B.ng=.4;const sx=B.vx*dt,sy=B.vy*dt;B.x+=sx;B.base+=sy;B.y+=sy;B.fd-=Math.hypot(sx,sy);B.f=B.vx>0?1:-1;   /* no touch while he lunges through: the lunge is the hit */
  if(!B.hitd&&Math.abs(P.x-B.x)<br(40)){const r=foeHit(B,bd(22),34,br(60),{pc:bpc()});if(r)B.hitd=1;if(r===2){B.s='stagger';B.t=1.8+frz();streak(B.x0,B.y0-18,B.x,B.y-18,TELC.w,6,.3);return}}
  if(B.fd<=0||B.x<=40||B.x>=WW-40||(B.vy>0&&B.base>=G-34)||(B.vy<0&&B.base<=70)){B.base=clamp(B.base,70,G-34);B.y=B.base;streak(B.x0,B.y0-18,B.x,B.y-18,TELC.w,6,.3);spark(B.x,B.y-10,TELC.w,14);
   if(--B.fn>0){B.s='fl1';B.t=.75}else{B.s='recover';B.t=1.2;B.ng=.6}}}
 else if(s0==='duel'){B.t-=dt;if(B.t<=0){if(B.cg)for(const x of [B.cg.l,B.cg.r])if(x>0&&x<WW){blast(x,40,BRED);ring(x,G-120,70,BRED)}shake=Math.max(shake,12);
   spark(B.x,B.y-20,'#ff3b5c',16);B.x=clamp(P.x+(P.x<WW/2?1:-1)*95,40,WW-40);B.f=P.x>B.x?1:-1;spark(B.x,B.y-20,'#ff3b5c',16);B.combo=2;wind()}}
 else if(s0==='recover'){B.t-=dt;if(B.t<=0){B.s='idle';B.t=[0,.72,.5,.3][B.ph]}}""")

# 8. the brand mark in the shots loop (its own fields, before the orbiting-orb branch that keys on dl)
e("  if(a.dl>0&&a.kind==='lance'){",
"""  /* Blood Brand: follows the hero for fol seconds, holds still for fix seconds, then erupts as a pillar of blood from the floor to the top of the hall: no block, no parry */
  if(a.kind==='brand'){if(a.fol>0){a.fol-=dt;a.x=clamp(a.x+(P.x-a.x)*Math.min(1,dt*7),30,WW-30);if(a.fol<=0){ring(a.x,G-4,a.r*1.5,TELC.s);spark(a.x,G-8,TELC.s,10)}return true}
   if((a.fix-=dt)>0)return true;blast(a.x,a.r,TELC.s);streak(a.x,G,a.x,0,TELC.s,a.r*.6,.35);shake=Math.max(shake,12);if(Math.abs(P.x-a.x)<a.r)hurtP(a.d,a.pc);return false}
  if(a.dl>0&&a.kind==='lance'){""")

# 9. drawing the brand
e(" else if(a.kind==='clone'){const d=sgn(a.vx);",
""" else if(a.kind==='brand'){   /* a turning purple star on the floor and the outline of the pillar it will become; once it holds still the pillar fills up towards the eruption */
  const st=a.fol<=0,p=st?1-Math.max(0,a.fix)/a.fm:0,pu=.5+.5*Math.sin(T*(st?30:14)),r=a.r,c=TELC.s;
  g.fillStyle=hexA(c,st?.1+.2*p:.06);g.fillRect(a.x-r,0,r*2,G);
  g.strokeStyle=hexA(c,.35+.45*pu);g.lineWidth=st?3:1.6;g.setLineDash([9,8]);g.lineDashOffset=-T*40;g.beginPath();g.moveTo(a.x-r,G);g.lineTo(a.x-r,0);g.moveTo(a.x+r,G);g.lineTo(a.x+r,0);g.stroke();g.setLineDash([]);g.lineDashOffset=0;
  if(st)pillar(a.x,G+2,r*2*p,G*p,c,.6);
  g.fillStyle=hexA(c,.3+.3*p);g.beginPath();g.ellipse(a.x,G+1,r,11,0,0,TAU);g.fill();g.strokeStyle=c;g.lineWidth=2.4;g.stroke();
  g.strokeStyle='#ffffff';g.lineWidth=1.3;g.beginPath();for(let i=0;i<5;i++){const a0=T*(st?5:2)+i*TAU/5,a1=a0+TAU*2/5;g.moveTo(a.x+Math.cos(a0)*r*.8,G+1+Math.sin(a0)*8.8);g.lineTo(a.x+Math.cos(a1)*r*.8,G+1+Math.sin(a1)*8.8)}g.stroke();
  halo(a.x,G-6,r*(1.1+p),c,.4+.4*pu)}
 else if(a.kind==='clone'){const d=sgn(a.vx);""")

# 10. drawing him: walls, the lunge line, telegraph colours and poses
e("function drawB(){\n const s=B.s;",
"""function drawB(){
 const s=B.s;
 /* Circle of Blood: dashed red lines where the walls will rise, then two walls of blood up the whole hall */
 if(B.cg&&s!=='dying'&&!drawB.gh)for(const x of [B.cg.l,B.cg.r]){if(x<0||x>WW)continue;const c=B.cg,pu=.5+.5*Math.sin(T*20);
  if(c.w>0){const p=1-c.w/c.wm;g.strokeStyle=hexA(TELC.r,.45+.45*pu);g.lineWidth=3;g.setLineDash([10,8]);g.lineDashOffset=-T*40;g.beginPath();g.moveTo(x,G);g.lineTo(x,0);g.stroke();g.setLineDash([]);g.lineDashOffset=0;pillar(x,G+2,30,(G-20)*p,TELC.r,.35+.4*p)}
  else{g.fillStyle=hexA(BRED,.35);g.fillRect(x-7,0,14,G);pillar(x,G+2,34,G+10,BRED,.85);pillar(x,G+2,10,G+10,'#ffffff',.5);halo(x,G-30,40,BRED,.3+.7*pu)}}""")
e("if(!drawB.gh&&(s==='strike'||s==='grab2'||s==='dive3'||s==='sm2')){",
  "if(!drawB.gh&&(s==='strike'||s==='grab2'||s==='dive3'||s==='sm2'||s==='fl2')){")
e("s==='nova1'||s==='nova2',cr=s==='sm1'||s==='sm3'",
  "s==='nova1'||s==='nova2'||s==='brand'||s==='duel',cr=s==='sm1'||s==='sm3'")
e("{const ra=w?-.7:(s==='sm1'?-2.2:",
  "{const ra=s==='fl1'?-1.45:w?-.7:(s==='sm1'?-2.2:")   # the Flèche: a salute, the blade held upright
e(" /* Mirror Duel: the lanes his phantoms will run are marked on the floor */",
""" /* Flèche: the line of his lunge, dashed while it follows you, solid once it holds still */
 if(s==='fl1'){const hold=B.t<=.45,ux=B.ax-B.x,uy=B.ay-B.y,L=Math.hypot(ux,uy)||1,ex=B.x+ux/L*(L+220),ey=B.y-18+uy/L*(L+220);
  g.strokeStyle=hexA(TELC.w,hold?.75+.25*Math.sin(T*30):.35+.2*Math.sin(T*20));g.lineWidth=hold?4:2;if(!hold)g.setLineDash([10,9]);g.beginPath();g.moveTo(B.x,B.y-18);g.lineTo(ex,ey);g.stroke();g.setLineDash([]);if(hold)halo(ex,ey,18,TELC.w,.8)}
 /* Mirror Duel: the lanes his phantoms will run are marked on the floor */""")
e("||s==='mirror'||nova;", "||s==='mirror'||s==='duel'||nova;")
e("const pm=s==='grab1'||vx,sw1=s==='swarm1';", "const pm=s==='grab1'||vx||s==='brand',sw1=s==='swarm1';")
e("if(w||rd||pm||sw1||s==='blades'){", "if(w||rd||pm||sw1||s==='blades'||s==='fl1'){")
e("const t=(fin&&w)||s==='floor'||s==='tide'||s==='sm1'||nova?'!!':'!'",
  "const t=(fin&&w)||s==='floor'||s==='tide'||s==='sm1'||s==='duel'||nova?'!!':'!'")

# 11. the help text: the Count's heavy share is no longer the touch share
e("The heaviest boss attacks always take at least that share of your health, however tough you are.",
  "The heaviest boss attacks always take at least that share of your health, 30 to 40% for Count Carmine, however tough you are.")

d=os.path.dirname(os.path.abspath(__file__))
json.dump(E,open(os.path.join(d,'edits.json'),'w',encoding='utf-8'),ensure_ascii=False,indent=1)
print(len(E),'edits written')
