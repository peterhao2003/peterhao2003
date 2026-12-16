# usage: python3 -I apply.py edits.json in.html out.html
# edits.json = [{"old_text": "...", "new_text": "..."}, ...], applied in order; each old_text must occur exactly once at that moment.
import json,sys
E=json.load(open(sys.argv[1],encoding='utf-8'));s=open(sys.argv[2],encoding='utf-8').read()
for i,e in enumerate(E):
    c=s.count(e['old_text'])
    if c!=1: print('edit',i,'old_text found',c,'times (must be 1):',repr(e['old_text'][:120]));sys.exit(1)
    s=s.replace(e['old_text'],e['new_text'],1)
open(sys.argv[3],'w',encoding='utf-8').write(s);print(len(E),'edits applied')
