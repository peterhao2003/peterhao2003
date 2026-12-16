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
   "   the weapon angle for them; rjCvC() is the cave's pose table for them (kneeling, the weapon stands upright and is tipped back for each\n"
   "   strike instead of swung down into the rock) */\n"
   "function rjWk(){return P.w===1||P.w===6?.15:P.w===2?.2:0}\n"
   "function rjWcap(pz){const k=rjWk();return k&&pz.ang>k?Object.assign({},pz,{ang:k}):pz}\n"
   "let rjCP=null,rjCPw=-1;\n"
   "function rjCvC(){const k=rjWk(),C=JBCP;if(!k)return C;if(rjCPw!==P.w){rjCPw=P.w;\n"
   " rjCP={kneel:Object.assign({},C.kneel,{ang:-1.7}),torch:Object.assign({},C.torch,{ang:k}),reach:C.reach,low:Object.assign({},C.low,{ang:k-.25}),look:C.look}}return rjCP}\n"
   "function jbBlend(a,b,u){")
ed("function jbCvPose(t,ph){const C=JBCP,","function jbCvPose(t,ph){const C=rjCvC(),")
ed("return[Object.assign({},C.kneel,{ang:1.05-1.35*up}),'kneel']","return[Object.assign({},C.kneel,{ang:C===JBCP?1.05-1.35*up:-1.7-.4*up}),'kneel']")
ed("const pz=jbGPose(t,s.wt),hp=","const pz=rjWcap(jbGPose(t,s.wt)),hp=")
ed("const lo=P.w===1||P.w===6?.15:.9","const lo=P.w===1||P.w===2||P.w===6?.15:.9")

# 3. the snow pass's white wall slid off with a hard edge: soften its trailing edge like the leading one
ed("if(x0>-60){g.fillStyle=lg(x0-60,0,x0,0,",
   "if(x1<W+60){g.fillStyle=lg(x1,0,x1+60,0,hexA(mix(th0.sky[2],'#ffffff',.4),A),hexA('#ffffff',0));g.fillRect(x1,-20,60,H+40)}   /* (r-jn) a soft trailing edge */\n"
   "   if(x0>-60){g.fillStyle=lg(x0-60,0,x0,0,")

# 4. cave cost: the walls that scroll with the camera (exit, its dimming, three columns, ceiling, floor) were drawn one by one, twice a frame
#    before the cave wakes (dark copies, then again inside the torch's pool) and scaled by the zoom each time. Until the exit brightens (t 4)
#    and while the camera has moved less than 40 they are one picture: rjCvK bakes it once (dark: opaque, with the far wall's plain fill)
ed("function jbCvLit(s,k){",
   "/* (r-jn) the cave's walls that move with the camera, baked into one picture: rjCvK(s,P,dark,ee,cx) gives it for the dark copies (s.DK,\n"
   "   opaque, the far wall's fill in it) or the true colours (s) while the exit is still dim (ee 0) and the camera is under 40 from its start;\n"
   "   null otherwise (then the walls are drawn one by one). Drawn at -cx it is the same picture as exit, dimming, columns, ceiling and floor */\n"
   "function rjCvK(s,P,dark,ee,cx){if(ee>0||cx>40||P!==(dark?s.DK:s))return null;const k=dark?'rjD':'rjL';\n"
   " if(!s[k]){const GY=JBC.GY,p=mkCv(W+40,H,dark);onto(p[1],()=>{if(dark){g.fillStyle=s.bkd;g.fillRect(0,0,W+40,H)}\n"
   "  blit(P.exit,JBC.EX-140,GY-316);g.fillStyle=hexA(s.dark,.8);archPath(JBC.EX,GY-224,124,228);g.fill();\n"
   "  for(const X of [142,375,800])g.drawImage(P.col,X-30,0,60,P.col.lh);jnTile(P.ceil,0,0);jnTile(P.floor,0,GY-50)});s[k]=p[0]}return s[k]}\n"
   "function jbCvLit(s,k){")
ed("const cave=(P,dark)=>{if(dark){g.fillStyle=s.bkd;g.fillRect(0,0,W,H)}else TL(P.bk,-cx*.45,0);",
   "const cave=(P,dark)=>{const rk=rjCvK(s,P,dark,ee,cx),rkd=()=>pb?jnPart(rk,-cx,0,pb):g.drawImage(rk,-cx,0,rk.lw,rk.lh);if(dark&&rk){rkd();return}\n"
   "   if(dark){g.fillStyle=s.bkd;g.fillRect(0,0,W,H)}else TL(P.bk,-cx*.45,0);")
ed("   blit(P.exit,ex-140,GY-320+4);","   if(rk)rkd();else{blit(P.exit,ex-140,GY-320+4);")
ed("   TL(P.ceil,-cx,0);TL(P.floor,-cx,GY-50);","   TL(P.ceil,-cx,0);TL(P.floor,-cx,GY-50)}")

json.dump(E,open(os.path.join(D,'edits.json'),'w'),indent=1,ensure_ascii=False)
r=subprocess.run(['python3',os.path.join(K,'apply.py'),os.path.join(D,'edits.json'),os.path.join(K,'base.html'),os.path.join(D,'page.html')],capture_output=True,text=True)
print(r.stdout.strip(),r.stderr.strip())
