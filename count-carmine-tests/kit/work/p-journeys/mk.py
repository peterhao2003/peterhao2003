# builds edits.json + page.html from src/E.py (EDITS = [(old,new), ...]); every old must occur exactly once at its turn
import json,subprocess,sys,os,runpy
D=os.path.dirname(os.path.abspath(__file__));K=os.path.dirname(os.path.dirname(D))
E=runpy.run_path(os.path.join(D,'src','E.py'))['EDITS']
b=open(os.path.join(K,'base.html'),encoding='utf-8').read()
for i,(o,n) in enumerate(E):
  c=b.count(o)
  if c!=1: sys.exit('edit %d: old_text occurs %d times: %r'%(i,c,o[:100]))
  b=b.replace(o,n,1)
json.dump([{'old_text':o,'new_text':n} for o,n in E],open(os.path.join(D,'edits.json'),'w',encoding='utf-8'),ensure_ascii=False,indent=1)
r=subprocess.run(['python3','-I',os.path.join(K,'apply.py'),os.path.join(D,'edits.json'),os.path.join(K,'base.html'),os.path.join(D,'page.html')],capture_output=True,text=True)
print(r.stdout.strip(),r.stderr.strip());print(len(E),'edits')
