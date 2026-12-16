# builds edits.json (the journey block + three small hooks) and page.html from the jn-*.js sources
import json,subprocess,os,sys
D=os.path.dirname(os.path.abspath(__file__));K=os.path.dirname(os.path.dirname(D))
src=lambda n:open(os.path.join(D,n),encoding='utf-8').read().strip('\n')
block='\n'.join(src(n) for n in ['jn-sys.js','jn-bridge.js','jn-forest.js','jn-castle.js'])
E=[
 # endCut: after the next island is set up, the journey to it starts (it replaces the hop-in, which plays when the journey ends)
 {'old_text':"if(k==='leave'){setupStage(wv,NEXT||undefined);return}",
  'new_text':"if(k==='leave'){const jf=CUR;setupStage(wv,NEXT||undefined);jnBegin(jf);return}"},
 # upCut: a journey runs its own step
 {'old_text':"function upCut(dt){\n const a=cut.pts[cut.i]",
  'new_text':"function upCut(dt){\n if(cut.kind==='journey')return jnStep(dt);\n const a=cut.pts[cut.i]"},
 # draw: a journey paints the whole screen itself, so the island behind it is not drawn at all
 {'old_text':"{drawWin();camP=cam;return}",
  'new_text':"{drawWin();camP=cam;return}\n if(jnOn()){jnDraw();camP=cam;return}"},
 # the journey block, right after the island-to-island cutscene
 {'old_text':"say('Event: '+EVN[gs.ev.k],3.4)})}}\n\n/* ---------- player ---------- */",
  'new_text':"say('Event: '+EVN[gs.ev.k],3.4)})}}\n\n"+block+"\n\n/* ---------- player ---------- */"},
]
json.dump(E,open(os.path.join(D,'edits.json'),'w',encoding='utf-8'),ensure_ascii=False,indent=0)
r=subprocess.run(['python3','-I',os.path.join(K,'apply.py'),os.path.join(D,'edits.json'),os.path.join(K,'base.html'),os.path.join(D,'page.html')],capture_output=True,text=True)
print(r.stdout.strip(),r.stderr.strip())
