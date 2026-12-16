# builds edits.json from the edit pairs in E/*.txt (each file: old text, a line '=====>', new text; applied in file-name order) and page.html
import json,os,sys,subprocess
D=os.path.dirname(os.path.abspath(__file__));K=os.path.dirname(os.path.dirname(D))
ed=[]
for f in sorted(os.listdir(D+'/E')):
    if not f.endswith('.txt'):continue
    s=open(D+'/E/'+f,encoding='utf-8').read()
    o,n=s.split('\n=====>\n');ed.append({'old_text':o,'new_text':n.rstrip('\n') if not o.endswith('\n') else n})
json.dump(ed,open(D+'/edits.json','w',encoding='utf-8'),ensure_ascii=False,indent=1)
r=subprocess.run(['python3','-I',K+'/apply.py',D+'/edits.json',K+'/base.html',D+'/page.html'],capture_output=True,text=True);print(r.stdout,r.stderr,len(ed),'edits')
