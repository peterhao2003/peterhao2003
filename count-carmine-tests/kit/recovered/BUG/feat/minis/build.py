# builds edits.json for the "minis" feature and applies it to base135.html -> page.html
import json,subprocess,sys,os
D=os.path.dirname(os.path.abspath(__file__))
E=[]
def ed(o,n):E.append({'old_text':o,'new_text':n})

# 1. the move lists: two new moves per mini boss
ed("['upcut',1,0,200]]},","['upcut',1,0,200],['axe',1,100,900],['hook',2,150,500]]},")
ed("['stars',1]]},","['stars',1],['ray',1],['well',2]]},")
ed("['flare',2,0,280]]},","['flare',2,0,280],['pillars',1],['rocks',2]]},")
ed("['stars',2]]},","['stars',2],['skulls',1],['cage',2]]},")
ed("['upcut',1,0,180]]},","['upcut',1,0,180],['feint',1,0,260],['riposte',2,0,200]]},")
ed("['upcut',2,0,200]]}};","['upcut',2,0,200],['whirl',1,0,240],['brand',3]]}};")

# 2. damage x1.6 and the 25% floor
ed("const dm=(o,b)=>b*MB[o.t].pw*(o.ph>1?1.1:1);\n/* the heaviest mini boss moves (a base damage of 20 or more: cleave, smash, floor, roll, leap, boulder, flare) take at least 15% of your health, like touching one */\nconst MPC=.15;",
"/* the damage of a mini boss move: its base x the boss's power, +10% from his second phase, x MDM. MDM = 1.6: every mini boss attack hits 60% harder (touching one stays as it is) */\n"
"const MDM=1.6,dm=(o,b)=>b*MB[o.t].pw*(o.ph>1?1.1:1)*MDM;\n"
"/* the heaviest mini boss moves (a base damage of 20 or more: cleave, smash, floor, roll, leap, boulder, flare, well, cage, the feint's lunge, the riposte's answer, brand)\n"
"   take at least 25% of your health, more than touching one (15%) */\nconst MPC=.25;\n"
"/* the newer moves' sizes: a ray aims for RAYW s and holds still for the last 0.4 s of it, skulls fly at SKV, a bone wall stands BWH high (a jump clears it), the Champion's whirl reaches WHR */\n"
"const RAYW=1.2,SKV=170,BWH=64,WHR=100;")

# 3. the new moves
NEW=r""" /* --- two more moves for each mini boss, his own: the Warlord's axe and hook, the Archmage's ray and well, the Golem's pillars and rockslide,
    the Necromancer's skulls and bone cage, the Duelist's feint and riposte, the Champion's whirl and blood brand. Their projectiles are in MSK --- */
 /* Warlord: hurls his axe at chest height; it spins out, turns and flies back to his hand. Jump over it, block or parry it, both ways */
 axe:{wt:.6,tel:'w',go(o){o.af=.2;eshots.push({kind:'axe',x:o.x+o.f*24,y:G-34,vx:o.f*430,vy:0,d:dm(o,16),boom:.9,own:o,c:MB[o.t].col});return 1.3}},
 /* Warlord: throws a hook on a chain straight at you; if it catches you it drags you to his feet. Jump over it, block or parry it */
 hook:{wt:.7,tel:'w',go(o){o.af=.2;eshots.push({kind:'hook',x:o.x+o.f*24,y:G-30,x0:o.x,vx:o.f*640,vy:0,dir:o.f,d:dm(o,12),own:o,c:MB[o.t].col});return 1.1}},
 /* Archmage: a thin line from her staff follows you, then holds still and turns red, then a ray fires along it. Step off the line once it holds still, or jump */
 ray:{wt:.5,tel:'r',go(o){eshots.push({kind:'ray',x:o.x+o.f*16,y:o.y-46*(o.sc||1),vx:0,vy:0,w:RAYW,an:0,d:dm(o,18),c:MB[o.t].col});hintOnce('ray','A ray is aiming at you! Step off the line when it turns red');return 1.4}},
 /* Archmage: a well opens under you and drags you towards its middle (110 a second, slower than you walk), then caves in after 1.5 s. Walk out of it, or be in the air when it caves in */
 well:{wt:.6,tel:'r',go(o){mkZone(clamp(P.x,60,WW-60),85,1.5,dm(o,20),foeCol(o),MPC);const z=zones[zones.length-1];o.s='run';o.e=0;hintOnce('well','A well drags you in! Walk out of it, or jump when it caves in');
  o.run=(o,dt)=>{o.e+=dt;if(!cut&&Math.abs(P.x-z.x)<z.r*1.6)P.x+=sgn(z.x-P.x)*Math.min(110*dt,Math.abs(z.x-P.x));
   if(rnd()<dt*30){const an=rnd()*TAU;fx.push({x:z.x+Math.cos(an)*z.r,y:G-4-rnd()*30,vx:-Math.cos(an)*z.r*1.6,vy:-20,l:.5,c:z.c,s:3,rd:1,gl:1,nog:1})}
   if(o.e>=1.5){o.rt=.7;return true}return false}}},
 /* Golem: stone pillars burst from the floor one after another (four, five in his second phase), each where you stand when it is called. Keep moving */
 pillars:{wt:.8,tel:'r',go(o){o.af=.25;shake=Math.max(shake,10);o.s='run';o.e=0;o.pn=o.ph>1?5:4;
  o.run=(o,dt)=>{o.e-=dt;if(o.e>0)return false;if(o.pn<=0){o.rt=1;return true}o.pn--;o.e=.4;mkZone(clamp(P.x,30,WW-30),42,.8,dm(o,16),foeCol(o));debris(o.x,G,'#777777',5);return false}}},
 /* Golem: stamps, and two boulders shake loose at the edges of your view, then roll along the floor towards him. Jump over them */
 rocks:{wt:.9,tel:'r',pre(o){hintOnce('rock','Boulders roll in from both sides! Jump over them')},go(o){o.af=.25;shake=Math.max(shake,14);debris(o.x,G,'#777777',14);const c0=clamp(P.x-W/2,0,Math.max(0,WW-W));
  for(const x of [c0+26,c0+W-26])eshots.push({kind:'rock',x:clamp(x,26,WW-26),y:G-16,vx:0,vy:0,w:.7,tx:o.x,d:dm(o,18),c:MB[o.t].col});return 1.4}},
 /* Necromancer: wailing skulls (three, four in his second phase) rise and chase you for 3 s, turning slowly. Outrun them, jump over them, block or parry them */
 skulls:{wt:.7,tel:'w',go(o){const n=o.ph>1?4:3;for(let i=0;i<n;i++){const an=-PI/2+(i-(n-1)/2)*.6;eshots.push({kind:'skull',x:o.x+o.f*10,y:o.y-56,vx:Math.cos(an)*SKV,vy:Math.sin(an)*SKV,d:dm(o,10),l:3,c:MB[o.t].col})}
  hintOnce('skull','Skulls chase you! Outrun them, jump over them or parry them');return 1.2}},
 /* Necromancer: bone walls rise on both sides of you 0.8 s later and pen you in (a jump clears them), and the floor between them erupts 1.6 s after the call. Get out first, or be in the air when it erupts */
 cage:{wt:.6,tel:'r',go(o){const x=clamp(P.x,150,WW-150);for(const s of [-1,1])eshots.push({kind:'bwall',x:x+s*125,y:G-30,vx:0,vy:0,w:.8,l:1.9,c:MB[o.t].col});mkZone(x,110,1.6,dm(o,20),foeCol(o),MPC);
  hintOnce('cage','Bone walls rise around you! Get out, or jump when the floor erupts');return 1.4}},
 /* Duelist: winds up as if to thrust, hops back instead (the feint), winds up again and lunges far across the floor. Parry or block the lunge, or jump over it */
 feint:{wt:.5,tel:'w',go(o){o.s='run';o.e=0;o.vx=-o.f*330;
  o.run=(o,dt)=>{o.e+=dt;o.x=clamp(o.x+o.vx*dt,30,WW-30);if(o.e<.24)return false;o.f=P.x>o.x?1:-1;o.s='wind';o.mv=MV.lunge;o.tm=MV.lunge.wt;o.tel='w';return false}}},
 lunge:{wt:.45,tel:'w',go(o){rush(o,760,.42,dm(o,20),26,0,.9,MPC)}},   /* the second half of the feint, never picked on its own */
 /* Duelist: holds a guard stance. Strike him while he holds it and 0.3 s later he answers with a fast lunge (parry it, block it or jump it); leave him be and nothing happens */
 riposte:{wt:1.3,tel:'s',pre(o){o.rh=o.hp;hintOnce('ripo','A riposte stance! Hit him now and he strikes back at once')},
  hold(o){if(o.hp<o.rh){o.mv=MV.ripcut;o.tm=MV.ripcut.wt;o.tel='w';spark(o.x,o.y-40,'#ffffff',12)}},go(){return .5}},
 ripcut:{wt:.3,tel:'w',go(o){o.f=P.x>o.x?1:-1;rush(o,720,.34,dm(o,22),26,0,.9,MPC)}},   /* the riposte's answer, never picked on its own */
 /* Champion: whirls with his blade held out for 1.4 s, edging towards you, and cuts all around him every 0.35 s, on the ground and low in the air. It cannot be parried: keep out of the circle */
 whirl:{wt:.8,tel:'r',pre(o){mkZone(o.x,WHR,o.tm,dm(o,12),foeCol(o))},go(o){o.s='run';o.e=0;o.sp=.35;eshots.push({kind:'whirl',x:o.x,y:o.y-30,vx:0,vy:0,own:o,c:MB[o.t].col});
  o.run=(o,dt)=>{o.e+=dt;o.sp-=dt;o.x=clamp(o.x+sgn(P.x-o.x)*70*dt,30,WW-30);o.af=.15;
   if(o.sp<=0){o.sp=.35;ring(o.x,o.y-20,WHR,foeCol(o));spark(o.x,o.y-30,foeCol(o),6);if(Math.abs(P.x-o.x)<WHR&&P.y>o.y-110)hurtP(dm(o,12))}
   if(o.e>=1.4){o.rt=1;return true}return false}}},
 /* Champion: a blood brand follows you for 1 s, then holds still for 0.6 s, then bursts on the ground and in the air alike. Step out of it once it holds still */
 brand:{wt:.5,tel:'r',go(o){const x=clamp(P.x,40,WW-40),c=foeCol(o);mkZone(x,64,1.6,dm(o,22),c,MPC);const z0=zones[zones.length-1];mkAir(x,64,1.6,dm(o,22),c,MPC);const z1=zones[zones.length-1];
  o.s='run';o.e=0;hintOnce('brand','A blood brand follows you! Step out of it when it stops');
  o.run=(o,dt)=>{o.e+=dt;if(o.e<1)z0.x=z1.x=clamp(z0.x+clamp(P.x-z0.x,-240*dt,240*dt),40,WW-40);if(o.e>=1.6){o.rt=.8;return true}return false}}},
"""
ed(" /* --- attacks into the air (air:1)",NEW+" /* --- attacks into the air (air:1)")

# 4. their projectiles
MSK=r"""/* the mini bosses' own projectiles: up(a,dt) runs each frame after the usual flight (true keeps it, false ends it, nothing lets the usual hit go on), dr(a,c) draws it */
const MSK={
 axe:{up(a){if(a.back&&!a.own.dead&&Math.abs(a.x-a.own.x)<30)return false},   /* back in his hand */
  dr(a,c){halo(a.x,a.y,22,c,.6);g.save();g.translate(a.x,a.y);g.rotate(a.rot*1.5);g.strokeStyle='#5a3a1e';g.lineWidth=3.2;g.lineCap='round';g.beginPath();g.moveTo(-14,0);g.lineTo(12,0);g.stroke();
   g.fillStyle=lg(4,-14,4,14,'#eef2f6','#8a96a4');g.strokeStyle='#14181c';g.lineWidth=1.2;g.beginPath();g.moveTo(6,-3);g.quadraticCurveTo(12,-15,20,-14);g.quadraticCurveTo(15,0,20,14);g.quadraticCurveTo(12,15,6,3);g.closePath();g.fill();g.stroke();g.restore()}},
 /* out to 480 away, then back; a hero it catches is dragged along to 48 in front of him */
 hook:{up(a,dt){const o=a.own;if(o.dead)return false;
   if(!a.back){if(Math.abs(a.x-a.x0)>480||a.x<20||a.x>WW-20){a.back=1;a.vx=-a.vx}
    else if(P.hurt<=0&&!cut&&Math.abs(a.x-P.x)<16&&Math.abs(a.y-(P.y-26))<30){
     if(P.blk&&P.bt<=pwin())parryFx(a.x,a.y);else if(P.blk){P.st=Math.max(0,P.st-10*sm());spark(a.x,a.y,'#8fdcff',6)}else if(ducks())return true;else{hurtP(a.d);a.pull=P.hurt>0}
     a.back=1;a.vx=-a.vx}
    return true}
   if(a.pull&&!cut)P.x=clamp(a.x,30,WW-30);
   return(a.x-o.x)*sgn(a.vx)<-48},
  dr(a,c){const o=a.own,hx=o.x+a.dir*18,hy=o.y-30*(o.sc||1);g.strokeStyle='#9aa0a8';g.lineWidth=2.6;g.setLineDash([5,3]);g.beginPath();g.moveTo(hx,hy);g.lineTo(a.x,a.y);g.stroke();g.setLineDash([]);
   halo(a.x,a.y,16,c,.6);g.save();g.translate(a.x,a.y);g.scale(a.dir,1);g.strokeStyle='#e0e6ee';g.lineWidth=3;g.lineCap='round';g.beginPath();g.moveTo(-6,0);g.lineTo(5,0);g.arc(5,6,6,-PI/2,PI*.75);g.stroke();g.restore()}},
 /* aims at you while more than 0.4 s are left, then holds still; fires once, along the line down to the floor */
 ray:{up(a,dt){if(a.w>0){a.w-=dt;if(a.w>.4)a.an=Math.atan2(P.y-26-a.y,P.x-a.x);return true}
   if(!a.fi){a.fi=1;a.l=.25;const cs=Math.cos(a.an),sn=Math.sin(a.an),L=sn>.01?(G-a.y)/sn:1400,dx=P.x-a.x,dy=P.y-26-a.y,t=dx*cs+dy*sn;shake=Math.max(shake,8);spark(a.x,a.y,a.c,14);
    if(t>0&&t<L+20&&Math.abs(dy*cs-dx*sn)<22&&P.hurt<=0&&!cut)hurtP(a.d)}
   a.l-=dt;return a.l>0},
  dr(a,c){const cs=Math.cos(a.an),sn=Math.sin(a.an),L=sn>.01?Math.min(1400,(G-a.y)/sn):1400,ex=a.x+cs*L,ey=a.y+sn*L,ln=()=>{g.beginPath();g.moveTo(a.x,a.y);g.lineTo(ex,ey);g.stroke()};g.lineCap='round';
   if(!a.fi){const lk=a.w<=.4;g.strokeStyle=lk?hexA('#ff3830',.55+.4*Math.sin(T*40)):hexA(c,.5);g.lineWidth=lk?2.6:1.4;if(!lk){g.setLineDash([8,8]);g.lineDashOffset=-T*60}ln();g.setLineDash([]);g.lineDashOffset=0;halo(a.x,a.y,16+5*Math.sin(T*20),lk?'#ff3830':c,.9);return}
   const u=clamp(a.l/.25,0,1);g.save();g.globalCompositeOperation='lighter';g.strokeStyle=hexA(c,.55*u);g.lineWidth=28*u+2;ln();g.strokeStyle=hexA('#ffffff',.9*u);g.lineWidth=8*u+1;ln();g.restore();halo(a.x,a.y,40*u,c,u);halo(ex,ey,40*u,c,u)}},
 /* shakes loose for a moment with a red glow, then rolls at 320 to where the golem stood; it hits feet on the floor */
 rock:{up(a,dt){if(a.w>0){a.w-=dt;if(a.w<=0)a.vx=(a.tx>a.x?1:-1)*320;return true}
   if((a.tx-a.x)*a.vx<=0){debris(a.x,G,'#999988',10);spark(a.x,G-16,a.c,8);return false}
   if(P.hurt<=0&&!cut&&Math.abs(a.x-P.x)<24&&P.y>G-34)hurtP(a.d);
   if(rnd()<dt*20)debris(a.x,G,'#999988',1);return true},
  dr(a,c){const wt=a.w>0;if(wt)halo(a.x,a.y,34,'#ff3830',.45+.3*Math.sin(T*24));g.save();g.translate(a.x+(wt?(rnd()-.5)*3:0),a.y);g.rotate(wt?0:a.rot*2*sgn(a.vx));
   g.fillStyle=lg(-12,-12,12,12,'#b0b6be','#5c626a');g.strokeStyle='#14181c';g.lineWidth=1.4;g.beginPath();g.moveTo(-16,-4);g.lineTo(-8,-15);g.lineTo(8,-15);g.lineTo(16,-3);g.lineTo(11,13);g.lineTo(-9,14);g.closePath();g.fill();g.stroke();
   g.strokeStyle=hexA(c,.8);g.lineWidth=1.6;g.beginPath();g.moveTo(-6,-10);g.lineTo(1,-1);g.lineTo(-3,9);g.moveTo(1,-1);g.lineTo(9,2);g.stroke();g.restore()}},
 /* turns towards you at 1.7 a second, never into the floor; it hits, is parried or blocked like any shot */
 skull:{up(a,dt){a.l-=dt;if(a.l<=0){spark(a.x,a.y,a.c,8);return false}
   const an=Math.atan2(a.vy,a.vx);let d=Math.atan2(P.y-26-a.y,P.x-a.x)-an;d=Math.atan2(Math.sin(d),Math.cos(d));const na=an+clamp(d,-1.7*dt,1.7*dt);
   a.vx=Math.cos(na)*SKV;a.vy=Math.sin(na)*SKV;if(a.y>G-14)a.vy=Math.min(a.vy,0);if(rnd()<dt*20)fx.push({x:a.x,y:a.y,vx:-a.vx*.2,vy:-a.vy*.2,l:.35,c:a.c,s:3,rd:1,gl:1,nog:1})},
  dr(a,c){halo(a.x,a.y,20,c,.8);g.fillStyle='#e8f0e0';circ(a.x,a.y-1,7);g.fill();g.fillRect(a.x-4,a.y+3,8,4);g.fillStyle='#10201a';circ(a.x-2.6,a.y-1,2);g.fill();circ(a.x+2.6,a.y-1,2);g.fill();g.fillStyle=c;circ(a.x-2.6,a.y-1,1);g.fill();circ(a.x+2.6,a.y-1,1);g.fill()}},
 /* a bone wall: a warning line while it rises, then for l s it keeps you on your side of it unless you are above it */
 bwall:{up(a,dt){if(a.w>0){a.w-=dt;if(a.w<=0){a.m=a.l;a.sd=P.x<a.x?-1:1;debris(a.x,G,'#e8f0e0',12);shake=Math.max(shake,6)}return true}
   a.l-=dt;if(P.y<=G-BWH)a.sd=P.x<a.x?-1:1;else if(!cut)P.x=a.sd<0?Math.min(P.x,a.x-16):Math.max(P.x,a.x+16);
   if(a.l<=0){debris(a.x,G,'#e8f0e0',10);return false}return true},
  dr(a,c){if(a.w>0){g.strokeStyle=hexA(c,.45+.4*Math.sin(T*20));g.lineWidth=2;g.setLineDash([6,6]);g.beginPath();g.moveTo(a.x,G);g.lineTo(a.x,G-BWH);g.stroke();g.setLineDash([]);pillar(a.x,G+2,26,BWH*(1-a.w/.8),c,.45);return}
   const h=BWH*Math.min(1,(a.m-a.l)/.12,a.l/.15);halo(a.x,G-h/2,30,c,.35);
   for(let i=0,y=0;y<h-6;i++,y+=9){g.fillStyle=i%2?'#d8e0cc':'#ece6d8';rr(a.x-8+(i%2?2:-1),G-y-8,15,7,3);g.fill()}
   if(h>20){g.fillStyle='#ece6d8';circ(a.x,G-h-2,6.5);g.fill();g.fillStyle='#10201a';circ(a.x-2.4,G-h-2,1.8);g.fill();circ(a.x+2.4,G-h-2,1.8);g.fill()}}},
 /* only a marker: the circle his whirl reaches, for as long as he whirls */
 whirl:{up(a){const o=a.own;if(o.dead||o.s!=='run')return false;a.x=o.x;return true},
  dr(a,c){g.strokeStyle=hexA(c,.5+.3*Math.sin(T*18));g.lineWidth=2.4;g.setLineDash([10,6]);g.lineDashOffset=-T*120;g.beginPath();g.ellipse(a.x,G+1,WHR,12,0,0,TAU);g.stroke();g.setLineDash([]);g.lineDashOffset=0;pillar(a.x,G+2,WHR*1.6,34,c,.25)}}};
"""
ed("function minions(o)",MSK+"function minions(o)")

# 5. move picking: every move gets its turn
ed(""" /* a hero caught in mid-jump invites the attack into the air, more often than not */
 if(!P.on&&P.y<G-44&&rnd()<.6){const a=c.filter(m=>MV[m[0]].air);if(a.length)return a[Math.floor(rnd()*a.length)][0]}
 return c.length?c[Math.floor(rnd()*c.length)][0]:null}""",
""" /* every move gets its turn: one he has not used in this round comes first, and a new round starts once he has used every move of his phase.
    So each move shows up in a fight, also those that need you near or far: they come as soon as you are */
 const dk=o.dk=o.dk||{};if(M.mv.every(m=>m[1]>o.ph||dk[m[0]]))for(const k in dk)delete dk[k];
 const fr=l=>{const f=l.filter(m=>!dk[m[0]]);return f.length?f:l},one=l=>{const id=l[Math.floor(rnd()*l.length)][0];dk[id]=1;return id};
 /* a hero caught in mid-jump invites the attack into the air, more often than not */
 if(!P.on&&P.y<G-44&&rnd()<.6){const a=c.filter(m=>MV[m[0]].air);if(a.length)return one(fr(a))}
 return c.length?one(fr(c)):null}""")

# 6. a move can watch its own wind-up (the riposte stance)
ed("else if(o.s==='wind'){o.tm-=dt;if(o.tm<=0){const r=o.mv.go(o);","else if(o.s==='wind'){if(o.mv.hold)o.mv.hold(o,dt);o.tm-=dt;if(o.tm<=0){const r=o.mv.go(o);")

# 7. hooks in the shots loop and drawShot
ed("  if(a.kind==='drop'){if(a.y>=G-10){zones.push(","  if(MSK[a.kind]&&MSK[a.kind].up){const r=MSK[a.kind].up(a,dt);if(r!==undefined)return r}   /* mini boss shots with their own flight or hit */\n  if(a.kind==='drop'){if(a.y>=G-10){zones.push(")
ed("const c=a.c||'#ff3b5c';","const c=a.c||'#ff3b5c';if(MSK[a.kind])return MSK[a.kind].dr(a,c);")

# 8. the help text
ed("The heaviest boss attacks always take at least that share of your health, however tough you are.",
   "The heaviest boss attacks always take at least a share of your health, however tough you are: 25% for a mini boss, his touch share for Count Carmine.")

json.dump(E,open(os.path.join(D,'edits.json'),'w'),indent=1)
r=subprocess.run([sys.executable,'-I',os.path.join(D,'..','..','apply.py'),os.path.join(D,'edits.json'),os.path.join(D,'base135.html'),os.path.join(D,'page.html')],capture_output=True,text=True)
print(r.stdout,r.stderr)
