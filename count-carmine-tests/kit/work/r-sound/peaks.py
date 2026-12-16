import json,sys,math
R='/private/tmp/claude-501/-Users-grasstouch/8b175d70-cd6f-41ce-a8a2-155a1ae45c2f/scratchpad/KIT/work/r-sound'
tags=sys.argv[1].split(',');thr=float(sys.argv[2]) if len(sys.argv)>2 else .9
P={}
for t in tags:
  for q in json.load(open(R+'/runs/all-%s.json'%t)):P.setdefault(q['name'],[]).append(q['pk'])
hi=sorted([(max(v),n,v) for n,v in P.items() if max(v)>thr],reverse=True)
for m,n,v in hi:print('%-26s max %.3f  %s'%(n,m,' '.join('%.2f'%x for x in v)))
