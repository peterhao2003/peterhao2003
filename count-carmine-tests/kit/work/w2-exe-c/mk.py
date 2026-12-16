# builds edits.json (one edit: the block inserted before "function scPcsStep(") and page.html from src/block.js
import json,subprocess,sys
W='/private/tmp/claude-501/-Users-grasstouch/8b175d70-cd6f-41ce-a8a2-155a1ae45c2f/scratchpad/KIT/work/w2-exe-c'
K=W+'/../..'
import os
blk='\n'.join(open(W+'/src/'+f,encoding='utf-8').read().rstrip('\n') for f in ('block.js','cha.js','snd.js') if os.path.exists(W+'/src/'+f))
old='\nfunction scPcsStep(c,pcs,dt){'
E=[{'old_text':old,'new_text':'\n'+blk+old}]
json.dump(E,open(W+'/edits.json','w',encoding='utf-8'),ensure_ascii=False,indent=0)
r=subprocess.run(['python3','-I',K+'/apply.py',W+'/edits.json',K+'/base.html',W+'/page.html'],capture_output=True,text=True);print(r.stdout.strip(),r.stderr.strip())
