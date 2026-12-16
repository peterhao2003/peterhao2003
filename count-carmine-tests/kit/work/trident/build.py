# builds edits.json for the trident and applies it to base.html -> page.html
import json,subprocess,os,sys
D=os.path.dirname(os.path.abspath(__file__));KIT=os.path.dirname(os.path.dirname(D))
E=[]
def ed(o,n):E.append({'old_text':o,'new_text':n})
def blk(name):return open(os.path.join(D,'blocks',name),encoding='utf-8').read().rstrip('\n')+'\n'

INFO=("Three barbed tines: a little more damage than the spear and a little less reach. Light attacks: a twisting thrust, a twirl that sweeps both sides, a rising fork. "
 "Heavy: a two-handed plunge that pins the foe, and an undertow sweep that hurls foes back. With a shield equipped, a shield bash joins the combo and a braced shield thrust joins the heavy attacks. "
 "Q throws the trident: it goes through every foe on its line, turns at the end of its reach and flies back to your hand, striking again on the way (ready 4 s after a throw). "
 "R in the air: Air Smash, and a tide rolls along the ground on the side you face, sweeping foes back. "
 "Skill: Tidal Aegis, a bubble for 2 seconds that blocks every attack, the red ones too, and hurts and pushes back foes that touch it. "
 "Hold G: Tidal Burst, the bubble swells for up to 1.2 seconds, then bursts in one great wave. In water or heavy weather every trident hit deals 25% more.")

# ---- data tables ----
ed('vortex burst."}];','vortex burst."},\n {n:\'Trident\',lc:\'#4fe0c8\',hc:\'#ff4a4a\',L:{d:6,t:.24,h:.07,r:108,s:4},H:{d:18,t:.72,h:.42,r:128,s:16},ab:\'Tidal Aegis\',cd:9,info:"'+INFO+'"}];')
ed("const HCD=[24,20,28,24,30,22],HNM=['Whirlwind','Piercing Charge','Earthshaker','Arrow Storm','Shadow Dance','Crescent Storm'];",
   "const HCD=[24,20,28,24,30,22,24],HNM=['Whirlwind','Piercing Charge','Earthshaker','Arrow Storm','Shadow Dance','Crescent Storm','Tidal Burst'];")
ed("const SKN=['whirl','lunge','slam','rain','step','blades'];","const SKN=['whirl','lunge','slam','rain','step','blades','aegis'];")
ed("const FORGE={1:{iron:10,wood:5},2:{iron:15,wood:5},3:{iron:0,wood:10},4:{iron:6,wood:3}};","const FORGE={1:{iron:10,wood:5},2:{iron:15,wood:5},3:{iron:0,wood:10},4:{iron:6,wood:3},6:{iron:14,wood:8}};   /* 6: the trident */")
ed("function cleanForge(){const wf={};for(const k of [1,2,3,4,5])","function cleanForge(){const wf={};for(const k of [1,2,3,4,5,6])")
ed("if(b.wf&&typeof b.wf==='object')for(const k of [1,2,3,4,5])","if(b.wf&&typeof b.wf==='object')for(const k of [1,2,3,4,5,6])")
ed("cds:[0,0,0,0,0,0]","cds:[0,0,0,0,0,0,0]")
ed("cdt:[0,0,0,0,0,0]","cdt:[0,0,0,0,0,0,0]")
ed("const ACD=4,PLG=[{r:95,m:1.3},{r:80,m:1.4},{r:115,m:1.2},null,{r:75,m:1.5},{r:90,m:1.3}];","const ACD=4,PLG=[{r:95,m:1.3},{r:80,m:1.4},{r:115,m:1.2},null,{r:75,m:1.5},{r:90,m:1.3},{r:85,m:1.35}];")
ed("const STOW=[{x:-2,y:-45,a:2.02,s:.74,sh:1},{x:-7,y:-27,a:-1.85,s:.74},{x:-7.5,y:-26,a:-1.9,s:.7},{x:-8.5,y:-33,a:.28,s:.74},{x:2,y:-24.5,a:1.95,s:.62,hip:1,sh:1},{x:1.5,y:-25,a:2.5,s:.55,hip:1,sh:1}];",
   "const STOW=[{x:-2,y:-45,a:2.02,s:.74,sh:1},{x:-7,y:-27,a:-1.85,s:.74},{x:-7.5,y:-26,a:-1.9,s:.7},{x:-8.5,y:-33,a:.28,s:.74},{x:2,y:-24.5,a:1.95,s:.62,hip:1,sh:1},{x:1.5,y:-25,a:2.5,s:.55,hip:1,sh:1},{x:-6,y:-26,a:-1.98,s:.7}];")
ed("const WIC=[[-23,.55],[-46,.36],[-27,.5],[-3,.58],[-12,.82],[-27,.5]];","const WIC=[[-23,.55],[-46,.36],[-27,.5],[-3,.58],[-12,.82],[-27,.5],[-41,.37]];")
# shields work with the trident as with the spear
ed("const shK=()=>(P.w<2||fists())","const shK=()=>(P.w<2||P.w===6||fists())")
ed("thr=SAVE.she==='thr'&&shOwn('thr')&&(P.w<2||fists())","thr=SAVE.she==='thr'&&shOwn('thr')&&(P.w<2||P.w===6||fists())")
ed("Needs the Throwing Shield with sword, spear or bare fists","Needs the Throwing Shield with sword, spear, trident or bare fists")
# forge: menu list, whetstone position, honing line, honed glint
ed("$('fgl').innerHTML=[1,2,3,4].map(w=>","$('fgl').innerHTML=[1,2,3,4,6].map(w=>")
ed("[0,-59,-15,0,11,-9][FG.w]","[0,-59,-15,0,11,-9,-57][FG.w]")
ed("[[5,57,0],[76,106,0],[32,60,24],[0,0,0],[2,31,-2],[4,65,0]][FG.w]","[[5,57,0],[76,106,0],[32,60,24],[0,0,0],[2,31,-2],[4,65,0],[78,106,0]][FG.w]")
ed("const L=w===1?80:w===4?26","const L=w===1||w===6?80:w===4?26")
ed(":'Grind its edge on the whetstone')",":w===6?'Grind its tines on the whetstone':'Grind its edge on the whetstone')")
# admin weapon list
ed("[1,2,3,4,5].map(w=>admO","[1,2,3,4,5,6].map(w=>admO")
# camp: count of owned weapons, and the shield slot's note
ed("nF=1+[1,2,3,4,5].filter(forged)","nF=1+[1,2,3,4,5,6].filter(forged)")
ed("she?SH[she].n+(P.w>1&&!fists()?' (needs sword or spear)':''):''","she?SH[she].n+(P.w>1&&P.w!==6&&!fists()?' (needs sword, spear or trident)':''):''")
ed("wf:{1:1,2:1,3:1,4:1,5:1}","wf:{1:1,2:1,3:1,4:1,5:1,6:1}")
ed("c==='wp'&&/^[1-5]$/.test(k)","c==='wp'&&/^[1-6]$/.test(k)")

# ---- logic ----
ed("/* the Throwing Shield (since 1.4.1)",blk('logic.js')+"/* the Throwing Shield (since 1.4.1)")
ed("function hurtFoe(o,a,k){","function hurtFoe(o,a,k){a*=trMul(k);   /* the trident's tide bonus */")
ed("function hurtP(d,pc,iv){","function hurtP(d,pc,iv){\n if(trWard())return;   /* the trident's Tidal Aegis blocks every hit */")
ed("if(!unb&&P.blk){P.st-=cost*sm();","if(trWard())return 3;   /* the Tidal Aegis: no damage, no stamina, no guard break, no grab */\n if(!unb&&P.blk){P.st-=cost*sm();")
ed("function strike(k){","function strike(k){if(P.w===6&&!P.sb)return trStrike(k);   /* the trident's own moves; its shield moves are the spear's */")
ed("function plungeLand(){","function plungeLand(){if(P.w===6)trTide(P.x,P.y);   /* the trident's Air Smash sends a tide */")
ed("if(D.e>0||D.r>0||D.g>0||D.q>0)autoFace();","if(D.e>0||D.r>0||D.g>0||D.q>0)autoFace();\n  if(P.w===6)trKeys();   /* Q throws the trident; while it flies E, R, G and Q only say so */")
ed("else if(s==='skyshot'){","else if(s==='aegis')trSkill(dt);   /* the trident: Tidal Aegis, held Tidal Burst */\n   else if(s==='skyshot'){")
ed("/* daggers: homing sheath and a failsafe so none is ever lost */","trStep(dt);   /* the trident: its throw, bubble, burst and tides */\n  /* daggers: homing sheath and a failsafe so none is ever lost */")

# ---- drawing ----
ed("function weapon2(x,y,ang,w,off,cnt,en){",blk('weapon.js')+"function weapon2(x,y,ang,w,off,cnt,en){")
ed(" else{ /* great axe"," else if(w===6)trDrawW();\n else{ /* great axe")
ed("else if(w===5){if(bz)for(const x of [16,36,56])","else if(w===6)trEnhB(st,k,gr,bz);\n else if(w===5){if(bz)for(const x of [16,36,56])")
ed("else if(w===5){g.strokeStyle='#ff2d55';g.lineWidth=1.8;","else if(w===6)trEnhF(st,k,gr,mk,u,u2,al);\n else if(w===5){g.strokeStyle='#ff2d55';g.lineWidth=1.8;")
ed("function swingPose(){",blk('pose.js')+"function swingPose(){")
ed("else{const big=v.big?1.3:1;","else if(v.tr)trPose(o,v,p,hp,q,r,wd);\n  else{const big=v.big?1.3:1;")
ed("/* at the forge: a carving knife","if(w===6&&!FG){const z=trPoseK(k0,sp);trTw=sp&&sp.tw||0;if(z){ang=z.ang;off=z.off;lean+=z.lean||0;if(z.st!==undefined)st=z.st}}   /* the trident's skill, Air Smash and throw poses */\n  /* at the forge: a carving knife")
ed("aa=clamp(ang,-2.8,1.8)*.7+.35","aa=sp&&sp.aa!==undefined?sp.aa:clamp(ang,-2.8,1.8)*.7+.35")
ed("else if(shFront)arm2(-3.9,bsy,shX-1.5,shY+1.5,sleeve,sleeve2);","else if(shFront)arm2(-3.9,bsy,shX-1.5,shY+1.5,sleeve,sleeve2);\n  else if(w===6&&trTwo(sp,k0))arm2(-3.9,bsy,hX+ca*trTwo(sp,k0),hY+sa*trTwo(sp,k0),sleeve,sleeve2);   /* both hands on the trident's shaft */")
ed("if(sto&&!sto.hip)stowW(ow,sto);","if(sto&&!sto.hip&&!(ow===6&&trGone()))stowW(ow,sto);")
ed("else if(dw>0){const sc=lerp(1,sw0.s,dw)","else if(w===6&&trGone()){}   /* the trident is flying: an empty hand */\n  else if(dw>0){const sc=lerp(1,sw0.s,dw)")
ed("L=(w===1?100:w===4?30","L=(w===1||w===6?100:w===4?30")
ed("const L=w===1?104:w===4?(P.fst?5:30)","const L=w===1||w===6?104:w===4?(P.fst?5:30)")
ed("else thrustFx(hX,hY,ca,sa,(w===1?100","else if(sp.tr)trTrail(sp,px,py,hX,hY,ca,sa,ang);\n    else thrustFx(hX,hY,ca,sa,(w===1?100")
ed("function drawKnife(k){",blk('world.js')+"function drawKnife(k){")
ed("knives.forEach(drawKnife);","knives.forEach(drawKnife);trDraw();")
# ---- HUD ----
ed("if(P.w===4){lbl('Daggers '+P.dg+'/2',57);","if(P.w===6){lbl(trGone()?'Trident flying':'Trident (Q)',57);hbar(84,49,160,8,trGone()?0:1-clamp((P.trQ||0)/TRQ,0,1),'#bff8ee','#2fb8a8')}\n else if(P.w===4){lbl('Daggers '+P.dg+'/2',57);")
ed("/* materials for the forge */","trHudW(cw,x0);   /* the trident's tide bonus */\n   /* materials for the forge */")

json.dump(E,open(os.path.join(D,'edits.json'),'w',encoding='utf-8'),ensure_ascii=False,indent=0)
r=subprocess.run(['python3','-I',os.path.join(KIT,'apply.py'),os.path.join(D,'edits.json'),os.path.join(KIT,'base.html'),os.path.join(D,'page.html')],capture_output=True,text=True)
print(r.stdout.strip(),r.stderr.strip())
