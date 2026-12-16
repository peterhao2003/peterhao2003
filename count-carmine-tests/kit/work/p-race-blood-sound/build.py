# pr: builds edits.json from the ed() calls below, then applies it to base.html -> page.html. Run: python3 -I build.py
import json,os,subprocess
D=os.path.dirname(os.path.abspath(__file__));KIT=os.path.dirname(os.path.dirname(D))
E=[]
def ed(old,new):E.append({'old_text':old,'new_text':new})
def rd(n):return open(os.path.join(D,'src',n),encoding='utf-8').read().rstrip('\n')
exec(open(os.path.join(D,'edits.py'),encoding='utf-8').read())
json.dump(E,open(os.path.join(D,'edits.json'),'w',encoding='utf-8'),ensure_ascii=False,indent=1)
print(subprocess.run(['python3','-I',os.path.join(KIT,'apply.py'),os.path.join(D,'edits.json'),os.path.join(KIT,'base.html'),os.path.join(D,'page.html')],capture_output=True,text=True).stdout.strip())
