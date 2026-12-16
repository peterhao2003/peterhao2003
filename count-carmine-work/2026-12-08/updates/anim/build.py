# builds anim-edits.json from src/block.js and the small hooks below, then anim.html with the shared apply.py
# usage: python3 -I build.py   (run from anywhere)
import json, os, subprocess, sys
D = os.path.dirname(os.path.abspath(__file__))
BASE = os.path.join(os.path.dirname(D), 'v141.html')
APPLY = '/var/folders/8k/20k8cg2x6nd8js02p91mk62h0000gn/T/cc-journeys.kTpj8ze0Gb/kit/apply.py'
block = open(os.path.join(D, 'src', 'block.js'), encoding='utf-8').read().rstrip('\n') + '\n'
E = [
 # the new functions, just before drawKnife's comment
 ("/* your own projectiles: arrows", block + "/* your own projectiles: arrows"),
 # drawKnife hands knives, daggers and orbs over
 ("function drawKnife(k){\n", "function drawKnife(k){\n if(!k.ar&&!k.cres){thwDraw(k);return}\n"),
 # drawP: the pose, before the body leans
 ("if(P.dash>0&&!camp)lean=.26;", "if(P.dash>0&&!camp)lean=.26;\n const thwP=thwPose(sp,k0,cp,dw,w,lean);if(thwP){lean+=thwP.ln;if(thwP.ww>0)ang=lerp(ang,thwP.wa,thwP.ww)}"),
 # drawP: the back arm throws knives and orbs
 (" if(isBow&&off>.5){const sx0=px-ca*(5+off)", " if(thwP&&thwP.bk){thwBack(thwP,bsy,shFront?shX-1.5:null,shY+1.5,thwAb(mv,ph,air,vy,crouch,st));arm2(-3.9,bsy,thwP.hx,thwP.hy,sleeve,sleeve2)}\n else if(isBow&&off>.5){const sx0=px-ca*(5+off)"),
 # drawP: the weapon hand throws daggers
 (" arm2(shx-1,shy,hX,hY,fsl,fsl2);", " if(thwP&&thwP.fk){thwFront(thwP,by,hX,hY,ang);hX=wX=thwP.hx;hY=wY=thwP.hy;ang=thwP.fa}\n arm2(shx-1,shy,hX,hY,fsl,fsl2);"),
 # drawP: smears, glints, blood in the palm, and where the hand is for the projectile
 (" if(P.stun>0){g.fillStyle='#ffd24a';", " thwOver(thwP,by,bsx,sy,dx,dy,!!(k0||FG||camp||P.dash>0||cut),thwAb(mv,ph,air,vy,crouch,st));\n if(P.stun>0){g.fillStyle='#ffd24a';"),
 # knives update: impact and end effects (looks only)
 ("spark(k.x,k.y,'#dfe8ff',5);if(k.sky)", "spark(k.x,k.y,'#dfe8ff',5);thwHit(k,o);if(k.sky)"),
 ("if(out||k.tr>1500)return false;", "if(out||k.tr>1500){thwEnd(k,out);return false}"),
 # drawWorld: impact pieces over the projectiles
 ("knives.forEach(drawKnife);", "knives.forEach(drawKnife);thwDrawL();"),
 # fxStep (frame by frame): impact pieces fade, orbs leave trails and drops
 ("streaks=streaks.filter(s=>(s.l-=dt)>0);", "streaks=streaks.filter(s=>(s.l-=dt)>0);thwStep(dt);"),
]
json.dump([{'old_text': a, 'new_text': b} for a, b in E], open(os.path.join(D, 'anim-edits.json'), 'w', encoding='utf-8'), ensure_ascii=False, indent=1)
r = subprocess.run([sys.executable, '-I', APPLY, os.path.join(D, 'anim-edits.json'), BASE, os.path.join(D, 'anim.html')])
sys.exit(r.returncode)
