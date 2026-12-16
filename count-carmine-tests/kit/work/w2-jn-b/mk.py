# builds edits.json (one block, inserted directly before the line "function jnGlows(s,l){") and page.html from src/jb.js
import json,subprocess,os
D=os.path.dirname(os.path.abspath(__file__));K=os.path.dirname(os.path.dirname(D))
block='\n'.join(open(os.path.join(D,'src',n),encoding='utf-8').read().strip('\n') for n in ['jb.js','jb-grave.js','jb-lava.js'] if os.path.exists(os.path.join(D,'src',n)))
A="function jnGlows(s,l){"
E=[{'old_text':A,'new_text':block+"\n"+A}]
json.dump(E,open(os.path.join(D,'edits.json'),'w',encoding='utf-8'),ensure_ascii=False,indent=0)
r=subprocess.run(['python3','-I',os.path.join(K,'apply.py'),os.path.join(D,'edits.json'),os.path.join(K,'base.html'),os.path.join(D,'page.html')],capture_output=True,text=True)
print(r.stdout.strip(),r.stderr.strip())
