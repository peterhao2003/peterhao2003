# builds edits.json from blk.js (one new block directly before "function scHero(") and applies it to base.html -> page.html
import json,subprocess,os
D=os.path.dirname(os.path.abspath(__file__));K=os.path.dirname(os.path.dirname(D))
blk=open(os.path.join(D,'blk.js'),encoding='utf-8').read().rstrip('\n')
A='function scHero(x,y,pose){'
E=[{'old_text':A,'new_text':blk+'\n'+A}]
json.dump(E,open(os.path.join(D,'edits.json'),'w',encoding='utf-8'),ensure_ascii=False,indent=0)
r=subprocess.run(['python3','-I',os.path.join(K,'apply.py'),os.path.join(D,'edits.json'),os.path.join(K,'base.html'),os.path.join(D,'page.html')],capture_output=True,text=True)
print(r.stdout.strip(),r.stderr.strip())
