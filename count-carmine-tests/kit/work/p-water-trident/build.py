# builds edits.json (list E below) and applies it to ../../base.html -> page.html. Run: python3 -I build.py
import json,os,sys
K='/private/tmp/claude-501/-Users-grasstouch/8b175d70-cd6f-41ce-a8a2-155a1ae45c2f/scratchpad/KIT';D=K+'/work/p-water-trident'
E=[]
def ed(a,b):E.append({'old_text':a,'new_text':b})

# 1. the tide bonus counts whenever the hero is in the water (waist down), not only with the head under: "25% stronger in water"
ed("const trWet=()=>!!(wetP()||heavyWx());",
   "const trWet=()=>!!((P&&wtIn(P))||heavyWx());   /* in the water (from the waist down, the head out too) or heavy weather */")
ed("   In water or heavy weather (wetP, heavyWx) every trident hit deals TRW more",
   "   In water (wtIn: from the waist down) or heavy weather (heavyWx) every trident hit deals TRW more")

# 2. "a trident throw that pierces enemies": a raised guard (knights, the guard of a foe) no longer stops the thrown trident; the guard stays up.
#    Mini bosses and the Count keep their own rules
ed("function trPierce(q,o){",
   "/* the thrown trident goes through a raised guard (the guard stays up): \"it pierces\". Never for a mini boss or the Count */\nfunction pwThrowHit(q,d){const gd=q!==B&&!q.mini&&q.guard>0?q.guard:0;if(gd)q.guard=0;try{return trHit(q,d,'K')}finally{if(gd&&!q.dead&&!q.guard)q.guard=gd}}\nfunction trPierce(q,o){")
ed("if(trHit(q,o.d,'K'))trPierce(q,o)","if(pwThrowHit(q,o.d))trPierce(q,o)")
ed("if(trHit(q,o.d*TRB,'K'))trPierce(q,o)","if(pwThrowHit(q,o.d*TRB))trPierce(q,o)")

# 3. under water the Air Smash tide was teal on teal and nearly invisible: a foam crest and a pale glow drawn in front of the water (after wtFront), and bubbles in its wake
ed(" t.x+=t.d*TRTV*dt;\n",
   " t.x+=t.d*TRTV*dt;if(t.y>wtLv+10&&wtY()!==null&&rnd()<dt*40)wtBubble(t.x-t.d*10,t.y-8,2,26);   /* under water it leaves bubbles */\n")
ed("drawBlasts();if(wtY()!==null)wtFront();",
   "drawBlasts();if(wtY()!==null){wtFront();pwTideFront()}")
ed("function trDraw(){",
   "/* under water the tide's crest is drawn again in front of the water as white foam, so it reads against the sea */\n"
   "function pwTideFront(){if(!P||P.trGs!==gs||FG||cut||!P.trTd)return;g.lineCap='round';\n"
   " for(const t of P.trTd){if(t.fall||!(t.y>wtLv+10))continue;const a=t.f>0?t.f/.35:1,h=(34+8*Math.sin(T*9))*(t.f>0?.4+.6*a:1),x=t.x,y=t.y,d=t.d;\n"
   "  halo(x,y-h*.55,h*1.25,'#e8fffb',.3*a);g.globalAlpha=.9*a;g.strokeStyle='#effdff';g.lineWidth=2.6;g.beginPath();g.moveTo(x-d*h*1.5,y-1);g.quadraticCurveTo(x-d*h*.7,y-h*.2,x-d*h*.25,y-h*.85);\n"
   "  g.quadraticCurveTo(x+d*h*.2,y-h*1.18,x+d*h*.62,y-h*.78);g.quadraticCurveTo(x+d*h*.3,y-h*.8,x+d*h*.2,y-h*.52);g.stroke();g.globalAlpha=1}}\n"
   "function trDraw(){")

s=open(os.path.join(K,'base.html'),encoding='utf-8').read()
for i,e in enumerate(E):
    c=s.count(e['old_text'])
    if c!=1:print('edit',i,'found',c,'times');sys.exit(1)
    s=s.replace(e['old_text'],e['new_text'],1)
json.dump(E,open(os.path.join(D,'edits.json'),'w',encoding='utf-8'),ensure_ascii=False,indent=0)
open(os.path.join(D,'page.html'),'w',encoding='utf-8').write(s);print(len(E),'edits ->',D+'/page.html')
