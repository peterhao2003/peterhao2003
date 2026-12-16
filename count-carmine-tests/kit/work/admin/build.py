# builds edits.json from src/ and applies it to base.html -> page.html.  Run: python3 -I build.py
import json,re,subprocess,os
D=os.path.dirname(os.path.abspath(__file__));K=os.path.dirname(os.path.dirname(D))
base=open(K+'/base.html',encoding='utf-8').read()
src=lambda n:open(D+'/src/'+n,encoding='utf-8').read().rstrip('\n')
def between(a,b):
    i=base.index(a);j=base.index(b,i);return base[i:j]
E=[]
# 1. CSS: the admin tab's own rules, right after its existing one
o='#tab-admin .bt{margin:.15em 0 .7em}\n';E.append({'old_text':o,'new_text':o+src('style.css')+'\n'})
# 2. the pickers' tables and helpers, and the new renderAdm, in place of the old renderAdm
o=between('function renderAdm(){','/* one admin button. Returns true');E.append({'old_text':o,'new_text':src('block.js')+'\n'+src('render.js')+'\n'})
# 3. admAct
o=between('/* one admin button. Returns true','/* teleport: island s of this run');E.append({'old_text':o,'new_text':src('admact.js')+'\n'})
for e in E:assert base.count(e['old_text'])==1,e['old_text'][:80]
json.dump(E,open(D+'/edits.json','w',encoding='utf-8'),ensure_ascii=False,indent=0)
print(subprocess.run(['python3','-I',K+'/apply.py',D+'/edits.json',K+'/base.html',D+'/page.html'],capture_output=True,text=True))
