import json,sys
W=sys.argv[1]; src=open(W,encoding='utf-8').read()
E=[]
def ed(i,old,new,count=1):
    c=src.count(old)
    if c!=count: print('COUNT MISMATCH',i,c,'expected',count); 
    E.append({'id':i,'old_text':old,'new_text':new,'count':count})
# ---------- difficulty: health and damage split, God mode ----------
ed('dif-const',"""/* difficulty: 0 Easy, 1 Normal, 2 Hard. It multiplies the health and the damage of every foe, on top of Peril and the endless isles.
   Chosen per save on the title screen (SAVE.dsel); DIFF is the one in use, set whenever a run starts or continues */
const DIFM=[1,4,10],DROPM=[1,1,.6],DIFN=['Easy','Normal','Hard'];
/* on Hard foes drop 40% less iron and wood: 5 pieces become 3, and a single piece falls 6 times in 10 */""",
"""/* difficulty: 0 Easy, 1 Normal, 2 Hard, 3 God. DIFM multiplies the damage of every foe and DIFH its health, on top of Peril and the endless isles.
   On Normal and Hard foes have 40% less health than their damage multiplier (x2.4 and x6). God is the old Hard: x10 for both.
   Chosen per save on the title screen (SAVE.dsel); DIFF is the one in use, set whenever a run starts or continues */
const DIFM=[1,4,10,10],DIFH=[1,2.4,6,10],DROPM=[1,1,.6,.6],DIFN=['Easy','Normal','Hard','God'],DMAX=3;
/* on Hard and God foes drop 40% less iron and wood: 5 pieces become 3, and a single piece falls 6 times in 10 */""")
ed('dif-hp',"HPMUL=(1+.15*TIER)*(1+.08*k)*DIFM[DIFF];","HPMUL=(1+.15*TIER)*(1+.08*k)*DIFH[DIFF];")
ed('dif-totem',"/* the totem race clock: 22 s on Easy, 58 on Normal, 130 on Hard, since totems get as much tougher as every foe */","/* the totem race clock: 22 s on Easy, 39 on Normal, 82 on Hard, 130 on God, since totems get as much tougher as every foe */")
ed('dif-c1',"clamp(SAVE.dsel|0,0,2)","clamp(SAVE.dsel|0,0,DMAX)",3)
ed('dif-c2',"clamp(b.dsel|0,0,2)","clamp(b.dsel|0,0,DMAX)")
ed('dif-c3',"clamp(a.dsel|0,0,2)","clamp(a.dsel|0,0,DMAX)")
ed('dif-c4',"clamp(+d.diff|0,0,2)","clamp(+d.diff|0,0,DMAX)")
ed('dif-c5',"clamp(+d.dgo|0,0,2)","clamp(+d.dgo|0,0,DMAX)")
ed('dif-rapier',"/* and so does his rapier, but only on Hard */\n  if(DIFF===2&&!SAVE.wf[5])","/* and so does his rapier, but only on Hard or God */\n  if(DIFF>=2&&!SAVE.wf[5])")
ed('dif-key',"else if(tap('3'))titleAct({dgo:2});","else if(tap('3'))titleAct({dgo:2});else if(tap('4'))titleAct({dgo:3});")
ed('dif-title',"<p><b>Easy:</b> foes have their usual health and damage.<br><b>Normal:</b> 4 times the health and damage.<br><b>Hard:</b> 10 times the health and damage, foes drop 40% less iron and wood, and only here does Count Carmine drop his rapier.</p>",
"<p><b>Easy:</b> foes have their usual health and damage.<br><b>Normal:</b> 4 times the damage and 2.4 times the health.<br><b>Hard:</b> 10 times the damage and 6 times the health, and foes drop 40% less iron and wood.<br><b>God:</b> 10 times the damage and the health, and foes drop 40% less iron and wood.<br>Count Carmine drops his rapier only on Hard and God.</p>")
ed('dif-title-keys',"Keys: 1, 2 or 3, or Enter for the highlighted one","Keys: 1, 2, 3 or 4, or Enter for the highlighted one")
ed('dif-camp',"On Easy foes have their usual health and damage. On Normal every foe has 4 times the health and deals 4 times the damage. On Hard it is 10 times, and foes drop 40% less iron and wood. Count Carmine drops his rapier only when you beat him on Hard. ",
"On Easy foes have their usual health and damage. On Normal every foe deals 4 times the damage and has 2.4 times the health. On Hard it is 10 times the damage and 6 times the health, and foes drop 40% less iron and wood. God is Hard with 10 times the health as well. Count Carmine drops his rapier only when you beat him on Hard or God. ")
ed('dif-help',"Easy, Normal (foes have 4 times the health and damage) or Hard (10 times as much, and foes drop 40% less iron and wood). To change it for a saved run, open Camp on the title screen and go to the Run tab. Count Carmine drops his rapier only when you beat him on Hard.",
"Easy, Normal (foes deal 4 times the damage and have 2.4 times the health), Hard (10 times the damage and 6 times the health, and foes drop 40% less iron and wood) or God (Hard with 10 times the health as well). To change it for a saved run, open Camp on the title screen and go to the Run tab. Count Carmine drops his rapier only when you beat him on Hard or God. Touching a foe hurts: 5 to 15% of your health, 15% for a mini boss and 20 to 30% for Count Carmine, unless your dash makes you untouchable. The heaviest boss attacks always take at least that share of your health, however tough you are. The Iron Heart relic makes these shares a quarter smaller.")
ed('dif-t1',"dropped only when you beat him on Hard","dropped only when you beat him on Hard or God")
ed('dif-t2',"he drops it only when you beat him on Hard.","he drops it only when you beat him on Hard or God.")
ed('dif-t3',"'Weapon · dropped by Count Carmine on Hard'","'Weapon · dropped by Count Carmine on Hard or God'")
ed('dif-t4',"pill('Beat Count Carmine on Hard and he drops his rapier.',py)","pill('Beat Count Carmine on Hard or God and he drops his rapier.',py)")
ed('dif-t5',"the Count drops it only when he is beaten on Hard (see check)","the Count drops it only when he is beaten on Hard or God (see check)")
# ---------- damage as a share of max health ----------
ed('pc-hurt',"function hurtP(d){\n if(P.hurt>0||cut||mode!=='play'||(B&&B.s==='dying'))return;\n const x=d*P.red*DMUL*(P.hk?.5:1);P.hp-=x;impact(P.x,P.y-30,'#ff4d6d',1);ST.taken+=x;SS.taken+=x;P.hurt=.7;",
"""/* d is scaled by armor, difficulty and Peril. pc is a share of max health that the hit takes at the least, whatever the armor, difficulty or Peril
   (touching a foe, the heaviest boss attacks); a health relic makes that share smaller (P.pcr). iv = how long you are untouchable after it */
function hurtP(d,pc,iv){
 if(P.hurt>0||cut||mode!=='play'||(B&&B.s==='dying'))return;
 let x=d*P.red*DMUL;if(pc)x=Math.max(x,pc*P.mh*(P.pcr||1));x*=P.hk?.5:1;P.hp-=x;impact(P.x,P.y-30,'#ff4d6d',1);ST.taken+=x;SS.taken+=x;P.hurt=iv||.7;""")
ed('pc-iron'," iron:{n:'Iron Heart',d:'+40 max health.'},"," iron:{n:'Iron Heart',d:'+40 max health. Hits that take a share of your health (touching a foe, the heaviest boss attacks) take a quarter less.',pcr:.25},")
ed('pc-stats',"P.ember=R('ember');P.frost=R('frost');","P.pcr=P.eq.reduce((a,k)=>a*(1-((RL[k]&&RL[k].pcr)||0)),1);P.ember=R('ember');P.frost=R('frost');")
ed('pc-foehit'," hurtP(dm);if(!P.hk)P.x=clamp(P.x+o.f*34,30,WW-30);P.act='';"," hurtP(dm,opt&&opt.pc);if(!P.hk)P.x=clamp(P.x+o.f*34,30,WW-30);P.act='';")
ed('pc-wave',"else hurtP(a.d);return false}return true}","else hurtP(a.d,a.pc);return false}return true}")
ed('pc-shot',"   if(ducks())return true;\n   hurtP(a.d);return false}","   if(ducks())return true;\n   hurtP(a.d,a.pc);return false}")
ed('pc-boulder',"zones.push({x:a.x,r:75,t:0,m:1,d:a.d,c:'#c8b89a'})","zones.push({x:a.x,r:75,t:0,m:1,d:a.d,c:'#c8b89a',pc:a.pc})")
ed('pc-tide',"else if(z.tide){if(P.y<G-36&&P.hurt<=0)hurtP(z.d)}","else if(z.tide){if(P.y<G-36&&P.hurt<=0)hurtP(z.d,z.pc)}")
ed('pc-air',"else if(z.air){airBurst(z);if(airHit(z)&&P.hurt<=0){if(P.blk&&P.bt<=pwin()&&smax())parryFx(P.x,P.y-30);else hurtP(z.d)}}","else if(z.air){airBurst(z);if(airHit(z)&&P.hurt<=0){if(P.blk&&P.bt<=pwin()&&smax())parryFx(P.x,P.y-30);else hurtP(z.d,z.pc)}}")
ed('pc-ground',"if(P.y>G-36&&Math.abs(P.x-z.x)<z.r&&P.hurt<=0){if(P.blk&&P.bt<=pwin()&&smax())parryFx(P.x,P.y-30);else hurtP(z.d)}}}}","if(P.y>G-36&&Math.abs(P.x-z.x)<z.r&&P.hurt<=0){if(P.blk&&P.bt<=pwin()&&smax())parryFx(P.x,P.y-30);else hurtP(z.d,z.pc)}}}}")
ed('pc-mkzone',"function mkZone(x,r,t,d,c){zones.push({x,r,t,m:t||1,d,c:c||ZRED})}","function mkZone(x,r,t,d,c,pc){zones.push({x,r,t,m:t||1,d,c:c||ZRED,pc})}")
ed('pc-mkair',"function mkAir(x,r,t,d,c){zones.push({air:1,x,y:G-AIRB-r,r,t,m:t||1,d,c:c||ZRED})}","function mkAir(x,r,t,d,c,pc){zones.push({air:1,x,y:G-AIRB-r,r,t,m:t||1,d,c:c||ZRED,pc})}")
ed('pc-lob1',"function lob(o,kind,d){","function lob(o,kind,d,pc){")
ed('pc-lob2',"eshots.push({kind,x:x0,y:y0,vx:(P.x-x0)/t,vy:((P.y-26)-y0)/t-.5*GR*t,gy:GR,d,rot:0})}","eshots.push({kind,x:x0,y:y0,vx:(P.x-x0)/t,vy:((P.y-26)-y0)/t-.5*GR*t,gy:GR,d,rot:0,pc})}")
ed('pc-rush1',"function rush(o,v,dur,d,cost,unb,rec){","function rush(o,v,dur,d,cost,unb,rec,pc){")
ed('pc-rush2',"if(foeHit(o,d,cost,70+10*o.sc,unb?{unb:1}:null)===2)","if(foeHit(o,d,cost,70+10*o.sc,{unb:unb?1:0,pc})===2)")
# the Count: his seven heaviest moves (base damage 20 or more) take at least 20% / 25% / 30% of your health in his three phases
ed('pc-bpc',"const BPD=[1,1,1.2,1.4],BPR=[1,1,1.15,1.3],bd=d=>d*BPD[B.ph],br=r=>r*BPR[B.ph];",
"const BPD=[1,1,1.2,1.4],BPR=[1,1,1.15,1.3],bd=d=>d*BPD[B.ph],br=r=>r*BPR[B.ph];\n/* his heaviest moves (a base damage of 20 or more: the final thrust, the dive, the vortex, the floor, the jump smash, the bat tide and the purple lunge)\n   take at least this share of your health, so a very tough hero still has to respect them. The same share as touching him */\nconst bpc=()=>[0,.2,.25,.3][B.ph]||.2;")
ed('pc-b1',"if(foeHit(B,bd(fin?27:17),fin?36:(B.ph===3?14:22),br(125))===2)","if(foeHit(B,bd(fin?27:17),fin?36:(B.ph===3?14:22),br(125),fin?{pc:bpc()}:null)===2)")
ed('pc-b2',"zones.push({x:B.x,r:br(110),t:0,m:1,d:bd(24),c:BRED});B.s='recover';B.t=1.3}}","zones.push({x:B.x,r:br(110),t:0,m:1,d:bd(24),c:BRED,pc:bpc()});B.s='recover';B.t=1.3;B.ng=.6}}")
ed('pc-b3',"mkZone(B.x,br(150),.3,bd(24),'#c58bff')","mkZone(B.x,br(150),.3,bd(24),'#c58bff',bpc())")
ed('pc-b4',"mkZone(WW/2,WW,1.2,bd(22),BRED)","mkZone(WW/2,WW,1.2,bd(22),BRED,bpc())")
ed('pc-b5',"mkZone(B.tx,br(120),B.ft,bd(20),BRED)","mkZone(B.tx,br(120),B.ft,bd(20),BRED,bpc())")
ed('pc-b6',"zones.push({tide:1,x:WW/2,r:WW,t:1.2,m:1.2,d:bd(20),c:'#ff2828'})","zones.push({tide:1,x:WW/2,r:WW,t:1.2,m:1.2,d:bd(20),c:'#ff2828',pc:bpc()})")
ed('pc-b7',"foeHit(B,bd(20),0,br(62),{unb:1})","foeHit(B,bd(20),0,br(62),{unb:1,pc:bpc()})")
# mini bosses: their heaviest moves (base 20 or more) take at least 15%
ed('pc-mpc',"const dm=(o,b)=>b*MB[o.t].pw*(o.ph>1?1.1:1);","const dm=(o,b)=>b*MB[o.t].pw*(o.ph>1?1.1:1);\n/* the heaviest mini boss moves (a base damage of 20 or more: cleave, smash, floor, roll, leap, boulder, flare) take at least 15% of your health, like touching one */\nconst MPC=.15;")
ed('pc-m1',"foeHit(o,dm(o,20),30,o.reach+12)","foeHit(o,dm(o,20),30,o.reach+12,{pc:MPC})")
ed('pc-m2',"foeHit(o,dm(o,26),40,o.reach+16)","foeHit(o,dm(o,26),40,o.reach+16,{pc:MPC})")
ed('pc-m3',"mkZone(WW/2,WW,1.3,dm(o,20),foeCol(o))","mkZone(WW/2,WW,1.3,dm(o,20),foeCol(o),MPC)")
ed('pc-m4',"rush(o,460,1.4,dm(o,24),0,1,1.1)","rush(o,460,1.4,dm(o,24),0,1,1.1,MPC)")
ed('pc-m5',"mkZone(clamp(o.x+o.vx*ft,30,WW-30),125,ft,dm(o,22),foeCol(o))","mkZone(clamp(o.x+o.vx*ft,30,WW-30),125,ft,dm(o,22),foeCol(o),MPC)")
ed('pc-m6',"lob(o,'boulder',dm(o,20))","lob(o,'boulder',dm(o,20),MPC)")
ed('pc-m7',"mkAir(o.x,122,o.tm,dm(o,22),foeCol(o))","mkAir(o.x,122,o.tm,dm(o,22),foeCol(o),MPC)")
# ---------- touch damage ----------
TOUCH=r"""/* touching a foe hurts: a share of your max health, the same on every difficulty and Peril, untouchable for 0.4 s after it.
   Small foes 5%, rising with a foe's usual health to 15% for a brute, a split-off child 5%, a mini boss 15%, Count Carmine 20%, 25% and 30% in his three phases.
   No touch from: totems, the treasure goblin, a rogue running off with a dagger, a see-through wraith, a dazed foe, a foe that has only just appeared or landed,
   slimes and bats (touching you is already their attack), a wolf mid-leap, a harpy mid-swoop, a mini boss mid-charge or mid-leap, and the Count while he
   jumps, dives, sweeps as bats, thrusts, lunges or drags you in (those moves have their own hits). A shield raised towards the foe stops it, and so does
   every dash that makes you untouchable (bat dash, Phantom Cloak) and every weapon skill, until a moment after them */
const TOUCHB={sm1:1,sm2:1,sm3:1,dive1:1,dive2:1,dive3:1,grab1:1,grab2:1,swarm1:1,swarm2:1,vortex:1,strike:1,stagger:1,tp:1};
let touchTip=0;
function touchPc(o){if(o===B)return[0,.2,.25,.3][B.ph]||.2;if(o.mini)return .15;if(o.child)return .05;return clamp(.05+.1*(((EN[o.t]&&EN[o.t].hp)||8)-8)/102,.05,.15)}
function touchBox(o){if(o===B)return{x:16,y0:B.y-40,y1:B.y+34};const s=o.sc||1;if(FLY[o.t])return{x:14,y0:o.y-16,y1:o.y+16};return{x:12*s,y0:o.y-40*s,y1:o.y}}
function touchFoes(dt){
 if(P.dash>0&&(P.phantom||P.vamp)||P.sk0)P.tgh=.3;else if(P.tgh>0)P.tgh-=dt;
 if(B&&B.ng>0)B.ng-=dt;for(const o of enemies)if(o.ng>0)o.ng-=dt;
 if(P.hurt>0||P.tgh>0||cut||mode!=='play')return;
 for(const o of foes()){
  if(o.ng>0||o.t==='totem'||o.t==='tgob'||o.t==='slime'||o.t==='bat'||o.loot>0||o.d>0||o.s==='stagger')continue;
  if((o.t==='wraith'&&o.phz)||(o.t==='wolf'&&o.s==='leap')||(o.t==='harpy'&&o.s==='swoop')||(o.mini&&o.s==='run')||(o===B&&TOUCHB[B.s]))continue;
  const b=touchBox(o);if(Math.abs(P.x-o.x)>=12+b.x||P.y-52>=b.y1||P.y<=b.y0)continue;
  const sd=P.x<o.x?-1:P.x>o.x?1:-P.f;
  if(P.blk&&P.f===-sd)continue;   /* the shield faces the foe */
  hurtP(0,touchPc(o),.4);
  if(P.hurt>0){if(!P.hk)P.x=clamp(P.x+sd*30,30,WW-30);pops.push({x:P.x,y:P.y-70,t:'Touched',l:.7,c:'#ff8a8a'});
   if(!touchTip){touchTip=1;say('Touching a foe hurts. Keep your distance, or dash through when your dash makes you untouchable',3.2)}}
  return}}
/* how far a lunge can carry you before you would bump into the foe in front of you */
function lungeRoom(n){for(const o of foes()){if(o.t==='totem'||o.t==='tgob')continue;const dd=(o.x-P.x)*P.f,b=touchBox(o);if(dd>0&&Math.abs(cy(o)-(P.y-26))<60)n=Math.min(n,Math.max(0,dd-(12+b.x)-6))}return n}
"""
ed('touch-fn',"function ducks(){if(!P.gob||rnd()>=.2)return false;P.dk=.4;P.hurt=Math.max(P.hurt,.35);pops.push({x:P.x,y:P.y-70,t:'Ducked!',l:.9,c:'#8fce6a',big:1});spark(P.x,P.y-40,'#8fce6a',8);return true}\n",
"function ducks(){if(!P.gob||rnd()>=.2)return false;P.dk=.4;P.hurt=Math.max(P.hurt,.35);pops.push({x:P.x,y:P.y-70,t:'Ducked!',l:.9,c:'#8fce6a',big:1});spark(P.x,P.y-40,'#8fce6a',8);return true}\n"+TOUCH)
ed('touch-call'," if(B)upB(dt);\n if(mode!=='play')return;\n"," if(B)upB(dt);\n if(mode!=='play')return;\n touchFoes(dt);\n")
ed('touch-ng',"stuck:0,reach:50+22*sc}","stuck:0,reach:50+22*sc,ng:.6}")
ed('touch-run',"if(done&&o.s==='run'){o.s='rec';o.tm=(o.rt||1)*fast;o.run=null;o.roll=0}","if(done&&o.s==='run'){o.s='rec';o.tm=(o.rt||1)*fast;o.run=null;o.roll=0;o.ng=.5}")
ed('touch-wolf',"if(o.on){o.s='idle';o.tm=1.1+rnd()*.5}}","if(o.on){o.s='idle';o.tm=1.1+rnd()*.5;o.ng=.4}}")
ed('touch-harpy',"if(o.tm<=0){o.s='idle';o.tm=1.8}}","if(o.tm<=0){o.s='idle';o.tm=1.8;o.ng=.4}}")
ed('touch-bsmash',"else{B.s='recover';B.t=1.25;B.f=P.x>B.x?1:-1}}}","else{B.s='recover';B.t=1.25;B.f=P.x>B.x?1:-1;B.ng=.6}}}")
ed('touch-bswarm',"else{B.s='recover';B.t=1;B.f=P.x>B.x?1:-1;spark(B.x,B.y-10,'#ff3b5c',22)}}}","else{B.s='recover';B.t=1;B.f=P.x>B.x?1:-1;B.ng=.6;spark(B.x,B.y-10,'#ff3b5c',22)}}}")
ed('touch-bgrab',"if(B.t<=0){B.s='recover';B.t=1.3}}\n else if(s0==='tide')","if(B.t<=0){B.s='recover';B.t=1.3;B.ng=.5}}\n else if(s0==='tide')")
ed('touch-bstrike',"else if(s0==='strike'){B.x+=B.f*(B.kind==='final'?560:480)*dt;B.t-=dt;\n  if(B.t<=0){","else if(s0==='strike'){B.x+=B.f*(B.kind==='final'?560:480)*dt;B.t-=dt;\n  if(B.t<=0){B.ng=.4;")
ed('touch-blink',"const x0=P.x,x1=clamp(P.x+P.dd*(190+12*P.sk.swi),30,WW-30);P.dash=0;P.hurt=Math.max(P.hurt,.3);","const x0=P.x,x1=clamp(P.x+P.dd*(190+12*P.sk.swi),30,WW-30);P.dash=0;P.hurt=Math.max(P.hurt,.3);P.tgh=.5;")
ed('touch-lunge',"if(P.w===5){if(k==='H'&&P.sv===0)P.x=clamp(P.x+P.f*40,30,WW-30);","if(P.w===5){if(k==='H'&&P.sv===0)P.x=clamp(P.x+P.f*lungeRoom(40),30,WW-30);")
# ---------- knife +4 s, dash +1.5 s ----------
ed('knife',"hit:[],tr:0})}\n P.kt=P.kd}","hit:[],tr:0})}\n P.kt=P.ktM=P.kd+4}   /* throwing knives recharge 4 s slower since 2026-12-07 */")
ed('orbs',"spark(P.x+P.f*12,P.y-40,'#ff3b5c',8);P.kt=P.kd*1.2;return}","spark(P.x+P.f*12,P.y-40,'#ff3b5c',8);P.kt=P.ktM=P.kd*1.2;return}")
ed('dagthrow',"P.dg--;P.kt=.3;","P.dg--;P.kt=P.ktM=.3;")
ed('knife-hud',"hbar(84,49,160,8,1-P.kt/P.kd,'#e8f0ff','#9fb4e0')","hbar(84,49,160,8,1-P.kt/(P.ktM||P.kd),'#e8f0ff','#9fb4e0')")
ed('dash',"P.dcdM=P.vamp?.4:.55;","P.dcdM=(P.vamp?.4:.55)+1.5;")
json.dump(E,open(sys.argv[2],'w',encoding='utf-8'),indent=0)
print(len(E),'edits written')
