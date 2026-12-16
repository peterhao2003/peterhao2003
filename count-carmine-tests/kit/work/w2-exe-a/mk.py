# builds edits.json (one edit: my block before "function scPcsGo(") and page.html from base.html
import json,subprocess,sys,os
K='/private/tmp/claude-501/-Users-grasstouch/8b175d70-cd6f-41ce-a8a2-155a1ae45c2f/scratchpad/KIT';D=K+'/work/w2-exe-a'
blk=open(D+'/blk.js').read().rstrip('\n')
E=[{'old_text':'\nfunction scPcsGo(c,pcs,pow){','new_text':'\n'+blk+'\nfunction scPcsGo(c,pcs,pow){'}]
json.dump(E,open(D+'/edits.json','w'),indent=1)
r=subprocess.run(['python3','-I',K+'/apply.py',D+'/edits.json',K+'/base.html',D+'/page.html'],capture_output=True,text=True)
print(r.stdout,r.stderr)
