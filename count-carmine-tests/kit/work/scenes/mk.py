# builds edits.json from the block files and the hook list, applies it to base.html -> page.html
import json,subprocess,os,sys
D=os.path.dirname(os.path.abspath(__file__));K=os.path.dirname(os.path.dirname(D))
rd=lambda f:open(os.path.join(D,f),encoding='utf-8').read().rstrip('\n')
E=[]
def e(o,n):E.append({'old_text':o,'new_text':n})
# engine block after lastStand(), before the goblin duck
A='/* the goblin race ducks under 1 hit in 5 */'
e(A,rd('blk_engine.js')+'\n'+A)
# kill: a mini boss plays its finisher first
e("function kill(o){\n if(o.dead)return;","function kill(o){\n if(o.dead)return;\n if(o.mini&&scFin(o))return;   /* a mini boss's last blow plays the hero's finishing move first; kill() runs again at its end (scenes) */")
# check: the Count's finisher after his death is counted
e("say('Count Carmine falls!',2.4);return}","say('Count Carmine falls!',2.4);scFin(B);return}")
# hurtP: no harm during a scene; an execution before 'lose'
e("(B&&B.s==='dying'))return;\n let x=d*P.red*DMUL","(B&&B.s==='dying')||SCN)return;\n let x=d*P.red*DMUL")
e("P.hp=0;mode='lose'}}","P.hp=0;if(!scExe())mode='lose'}}")
# init: no scene survives a new run
# step: a scene holds the game still
e("function step(dt){\n ST.time+=dt;SS.time+=dt;","function step(dt){\n ST.time+=dt;SS.time+=dt;\n if(SCN){scStep(dt);return}   /* a scripted scene holds the game still (scenes) */")
# draw: zoom, dimmed HUD, bars
e("drawBg();if(mode==='title')titleSky();","if(SCN)scCam();drawBg();if(mode==='title')titleSky();")
e("if(mode!=='title')hudLayer();","if(SCN)g.globalAlpha=1-.8*SCN.bar;if(mode!=='title')hudLayer();g.globalAlpha=1;if(SCN)scBars();")
# drawWorld: the scene draws its boss; its layers; the hero's shadow follows PZ.x
e("if(B)drawB();\n drawCamp(0);","if(B&&!B.scGone)drawB();\n drawCamp(0);if(SCN)scDraw('bk');")
e("drawP();\n drawCamp(1);","drawP();\n drawCamp(1);if(SCN)scDraw('fr');")
e("g.ellipse(P.x,P.y+2,15,4,0,0,TAU);g.fill();\n drawP();","g.ellipse(P.x+(PZ&&PZ.x||0),P.y+2,15,4,0,0,TAU);g.fill();\n drawP();")
# frame: no camp menu during a scene; a tap on the screen skips it
e("if(!cut&&!FG){if(tap('tab'))","if(!cut&&!FG&&!SCN){if(tap('tab'))")
e("if((mode!=='play'&&mode!=='title')||FG)D.enter=.15","if((mode!=='play'&&mode!=='title')||FG||SCN)D.enter=.15")
# autosave: never during a scene (an execution has already ended the run)
e("function autoStep(dt){if(mode!=='play'||menuOpen||cut||FG)return;","function autoStep(dt){if(mode!=='play'||menuOpen||cut||FG||SCN)return;")
# PZ docs + transform helper before drawP
A='/* the hero: about four and a half heads tall'
e(A,rd('blk_pz.js')+'\n'+A)
# drawP: the PZ override
e("const camp=!FG&&!!CAMPA&&CAMPA.t<CAMPD;","const camp=!FG&&!!CAMPA&&CAMPA.t<CAMPD,pz=PZ||(mode==='lose'&&P.scKO)||null;   /* a scene's pose (PZ) */")
e("&&!cut&&!camp)return;","&&!cut&&!camp&&!(pz&&pz.nb))return;")
e("air=!P.on,mv=P.mv&&P.on,","air=pz?!!pz.air:!P.on,mv=!pz&&P.mv&&P.on,")
e("k0=camp?'':P.sk0;","k0=camp||pz?'':P.sk0;")
e("if(!camp&&((vp&&P.dash>0)||k0==='swarm'))","if(!camp&&!pz&&((vp&&P.dash>0)||k0==='swarm'))")
e("const sp=P.act&&!camp?swingPose():null;","const sp=P.act&&!camp&&!pz?swingPose():null;")
e("const dw=cp<0&&!sp&&!k0&&!FG&&P.wsw>0","const dw=cp<0&&!sp&&!k0&&!FG&&!pz&&P.wsw>0")
e("P.ln=lerp(P.ln||0,lean,Math.min(1,DT*16));","P.ln=lerp(P.ln||0,lean,Math.min(1,DT*16));\n if(pz){if(pz.ang!==undefined)ang=pz.ang;else if(pz.limp)ang=lerp(ang,1.45,pz.limp);off=pz.off||0}")
e("else{tf=-.46*st;kf=.3*st;tb=.4*st;kb=.12*st}","else{tf=-.46*st;kf=.3*st;tb=.4*st;kb=.12*st}\n if(pz){if(pz.legs)[tf,kf,tb,kb]=pz.legs;else if(pz.limp){const l=pz.limp;tf=lerp(tf,.1,l);kf=lerp(kf,.3,l);tb=lerp(tb,-.08,l);kb=lerp(kb,.4,l)}}")
e("g.save();g.translate(P.x,P.y);g.scale(P.f,1);","g.save();g.translate(P.x,P.y);g.scale(pz&&pz.f?pz.f:P.f,1);if(pz)scPZ(pz);")
e("if(P.flip>0){","if(P.flip>0&&!pz){")
e("g.translate(dx,dy);g.rotate(P.ln);","g.translate(dx,dy);g.rotate(pz?pz.lean||0:P.ln);")
e("if(P.dash>0||k0==='lunge')g.globalAlpha=.85;","if(!pz&&(P.dash>0||k0==='lunge'))g.globalAlpha=.85;")
e("const skin=P.gob?","let skin=P.gob?")
e("   /* wolfkin: grey fur (paws too), sylph: ice blue, as in the race pictures in the camp */","   /* wolfkin: grey fur (paws too), sylph: ice blue, as in the race pictures in the camp */\n if(pz&&pz.pal){skin=mix(skin,'#d6dae2',pz.pal);skinD=mix(skinD,'#a8aebb',pz.pal)}   /* a scene's pallor */")
e("shFront=sk&&!P.blk&&!(sp&&sp.sh);","shFront=sk&&!P.blk&&!(sp&&sp.sh)&&!pz;")
e("if(she2&&!sk)drawShield(","if(she2&&(!sk||pz))drawShield(")
e("if(dw>0){hX=lerp(hX,sw0.x,dw);hY=lerp(hY,sw0.y+by,dw);wX=hX;wY=hY}","if(dw>0){hX=lerp(hX,sw0.x,dw);hY=lerp(hY,sw0.y+by,dw);wX=hX;wY=hY}\n if(pz){if(pz.hand){hX=pz.hand[0];hY=pz.hand[1]+by;wX=hX;wY=hY}else if(pz.limp&&!isBow){hX=lerp(hX,shx+1.5,pz.limp);hY=lerp(hY,shy+16,pz.limp);wX=hX;wY=hY}}")
e("if(isBow&&off>.5){const sx0=","if(pz&&(pz.back||pz.limp)){const b=pz.back;arm2(-3.9,bsy,b?b[0]:-3.4,b?b[1]+by:bsy+13.4,sleeve,sleeve2)}\n else if(isBow&&off>.5){const sx0=")
e("else if(FG&&FG.enh){}","else if(FG&&FG.enh){}\n else if(pz&&pz.nw){}")
e("blink=(T*.31+.2)%1<.04,","blink=(T*.31+.2)%1<.04||!!(pz&&pz.shut),")
e("if(P.blk){const par=","if(P.blk&&!pz){const par=")
e("if(P.stun>0){g.fillStyle","if(P.stun>0&&!pz){g.fillStyle")
# scenes: helpers, FIN, EXE after drawP
A='/* ---------- humanoid enemies ---------- */'
e(A,rd('blk_scenes.js')+'\n'+A)
json.dump(E,open(os.path.join(D,'edits.json'),'w',encoding='utf-8'),ensure_ascii=False,indent=0)
r=subprocess.run([sys.executable,'-I',os.path.join(K,'apply.py'),os.path.join(D,'edits.json'),os.path.join(K,'base.html'),os.path.join(D,'page.html')],capture_output=True,text=True)
print(r.stdout.strip(),r.stderr.strip())
