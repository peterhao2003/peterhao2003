# builds edits.json (my block directly before "function scPcs(", one hook in drawP for the sheathed weapon) and page.html from base.html
import json,subprocess
K='/private/tmp/claude-501/-Users-grasstouch/8b175d70-cd6f-41ce-a8a2-155a1ae45c2f/scratchpad/KIT';D=K+'/work/w2-fin-c'
blk=open(D+'/blk.js').read().rstrip('\n')
E=[{'old_text':'\nfunction scPcs(c,pcs,a){','new_text':'\n'+blk+'\nfunction scPcs(c,pcs,a){'},
   {'old_text':'cp>=0&&STOW[w].hip)','new_text':'(cp>=0||pz&&pz.fcSt)&&STOW[w].hip)'}]
json.dump(E,open(D+'/edits.json','w'),indent=1)
r=subprocess.run(['python3','-I',K+'/apply.py',D+'/edits.json',K+'/base.html',D+'/page.html'],capture_output=True,text=True)
print(r.stdout,r.stderr)
