#!/usr/bin/env python3
# r-jn: builds edits.json (applies to base.html with apply.py) and page.html from the list E below
import json,subprocess,os
D=os.path.dirname(os.path.abspath(__file__));K=os.path.dirname(os.path.dirname(D))
E=[]
def ed(a,b):E.append({'old_text':a,'new_text':b})

# 1. picks: climb islands always climb, rest stops always walk down to the fire (60 was only a weight: other journeys still won ~5-9%)
ed("jnDef('jaClimb',{pick:(f,t)=>t.goal==='rest'?0:t.goal==='climb'?60:",
   "/* (r-jn) 1e6: a climb island always gets the climb (jnPick is weighted), unless the trip before was a climb */\n"
   "jnDef('jaClimb',{pick:(f,t)=>t.goal==='rest'?0:t.goal==='climb'?1e6:")
ed("jnDef('jcRest',{pick:(f,t)=>t.goal==='rest'?60:0,",
   "/* (r-jn) 1e6: a rest stop always gets the walk down to the fire (jnPick is weighted), unless the trip before was one */\n"
   "jnDef('jcRest',{pick:(f,t)=>t.goal==='rest'?1e6:0,")

# 2. long weapons dug into the ground in the cave, the graveyard and the storm walks
ed("function jbBlend(a,b,u){",
   "/* (r-jn) the spear, the trident and the axe held low (cave walk .45, graveyard .6, kneeling 1.05) dug into the floor: rjWcap(pz) caps\n"
   "   the weapon angle for them; rjCvC() is the cave's pose table for them and the sword\n"
   "   and rapier (kneeling, each strike comes down only as far as the\n"
   "   torch head, not into the rock) */\n"
   "function rjWk(){return P.w===1||P.w===6?.15:P.w===2?.2:0}\n"
   "function rjWcap(pz){const k=rjWk();return k&&pz.ang>k?Object.assign({},pz,{ang:k}):pz}\n"
   "let rjCP=null,rjCPw=-1;\n"
   "function rjCvC(){const k=rjWk(),C=JBCP;if(!k&&P.w!==0&&P.w!==5)return C;if(rjCPw!==P.w){rjCPw=P.w;\n"
   " rjCP={kneel:Object.assign({},C.kneel,{ang:-.2}),torch:k?Object.assign({},C.torch,{ang:k}):C.torch,reach:C.reach,low:k?Object.assign({},C.low,{ang:k-.25}):C.low,look:C.look}}return rjCP}\n"
   "function jbBlend(a,b,u){")
ed("function jbCvPose(t,ph){const C=JBCP,","function jbCvPose(t,ph){const C=rjCvC(),")
# (the dark silhouette over him while kneeling was built once, so it kept the first weapon angle while the real weapon wound up: a second
#  weapon in the dark. A key per fifth of the wind-up lets it follow)
ed("return[Object.assign({},C.kneel,{ang:1.05-1.35*up}),'kneel']","return[Object.assign({},C.kneel,{ang:C===JBCP?1.05-1.35*up:C.kneel.ang-1.35*up}),'kneel'+Math.round(up*4)]")
ed("const pz=jbGPose(t,s.wt),hp=","const pz=rjWcap(jbGPose(t,s.wt)),hp=")
ed("const lo=P.w===1||P.w===6?.15:.9","const lo=P.w===1||P.w===2||P.w===6?.15:.9")

# 3. the snow pass's white wall slid off with a hard edge: soften its trailing edge like the leading one
ed("if(x0>-60){g.fillStyle=lg(x0-60,0,x0,0,",
   "if(x1<W+60){g.fillStyle=lg(x1,0,x1+60,0,hexA(mix(th0.sky[2],'#ffffff',.4),A),hexA('#ffffff',0));g.fillRect(x1,-20,60,H+40)}   /* (r-jn) a soft trailing edge */\n"
   "   if(x0>-60){g.fillStyle=lg(x0-60,0,x0,0,")


json.dump(E,open(os.path.join(D,'edits.json'),'w'),indent=1,ensure_ascii=False)
r=subprocess.run(['python3',os.path.join(K,'apply.py'),os.path.join(D,'edits.json'),os.path.join(K,'base.html'),os.path.join(D,'page.html')],capture_output=True,text=True)
print(r.stdout.strip(),r.stderr.strip())
