# builds the block from src parts: python3 mk.py [dev] [parts...]
#  dev: writes page-dev.html only (drafts); otherwise edits.json + page.html (finished, tested parts only)
import json,subprocess,sys
K='/private/tmp/claude-501/-Users-grasstouch/8b175d70-cd6f-41ce-a8a2-155a1ae45c2f/scratchpad/KIT';D=K+'/work/w2-jn-c'
a=sys.argv[1:];dev=bool(a and a[0]=='dev');a=a[1:] if dev else a
parts=a or open(D+'/parts.txt').read().split()
blk='\n'.join(open(D+'/src/'+p).read().rstrip('\n') for p in parts)
E=[{'old_text':'\nfunction jnBanner(s,x,y,w,l,p){','new_text':'\n'+blk+'\nfunction jnBanner(s,x,y,w,l,p){'}]
ej=D+('/edits-dev.json' if dev else '/edits.json');json.dump(E,open(ej,'w'),indent=1)
r=subprocess.run(['python3','-I',K+'/apply.py',ej,K+'/base.html',D+('/page-dev.html' if dev else '/page.html')],capture_output=True,text=True)
open(D+'/block.js','w').write(blk)
print(parts,r.stdout,r.stderr)
