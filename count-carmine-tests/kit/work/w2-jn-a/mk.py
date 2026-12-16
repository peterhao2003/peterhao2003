# builds edits.json (one block directly before "function jnFlame(") and page.html from base.html
import json,subprocess
K='/private/tmp/claude-501/-Users-grasstouch/8b175d70-cd6f-41ce-a8a2-155a1ae45c2f/scratchpad/KIT';D=K+'/work/w2-jn-a'
blk=open(D+'/src/ja.js').read().rstrip('\n')
E=[{'old_text':'\nfunction jnFlame(s,x,y,k,tl,ng){','new_text':'\n'+blk+'\nfunction jnFlame(s,x,y,k,tl,ng){'}]
json.dump(E,open(D+'/edits.json','w'),indent=1)
r=subprocess.run(['python3','-I',K+'/apply.py',D+'/edits.json',K+'/base.html',D+'/page.html'],capture_output=True,text=True)
print(r.stdout,r.stderr)
