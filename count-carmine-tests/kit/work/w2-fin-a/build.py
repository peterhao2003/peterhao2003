# builds edits.json (one edit: the fa block inserted before "function scSlit(") and page.html, from fa_block.js
import json,subprocess,sys
K='/private/tmp/claude-501/-Users-grasstouch/8b175d70-cd6f-41ce-a8a2-155a1ae45c2f/scratchpad/KIT';W=K+'/work/w2-fin-a'
blk=open(W+'/fa_block.js',encoding='utf-8').read().rstrip('\n')+'\n'
a='function scSlit(l,len,a,col,wd){'
json.dump([{'old_text':a,'new_text':blk+a}],open(W+'/edits.json','w',encoding='utf-8'),ensure_ascii=False,indent=0)
r=subprocess.run(['python3','-I',K+'/apply.py',W+'/edits.json',K+'/base.html',W+'/page.html'],capture_output=True,text=True)
print(r.stdout.strip(),r.stderr.strip())
