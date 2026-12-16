import json,statistics as S,sys
R='/private/tmp/claude-501/-Users-grasstouch/8b175d70-cd6f-41ce-a8a2-155a1ae45c2f/scratchpad/KIT/work/r-sound'
rows=json.load(open(R+'/runs/all-%s.json'%sys.argv[1]))
print('peak>1:',[(q['name'],q['pk']) for q in rows if q['pk']>1])
print('peak>.95:',[(q['name'],q['pk']) for q in rows if .95<q['pk']<=1])
print('quiet pk<.1 or loud50<-30:',[(q['name'],q['pk'],q['ldb']) for q in rows if q['pk']<.1 or q['ldb']<-30])
print('long >2.5s:',[(q['name'],q['len']) for q in rows if q['len']>2.5])
g={}
for q in rows:g.setdefault(q['g'],[]).append(q)
for k,v in g.items():
  m=S.median([q['ldb'] for q in v]);print(k,len(v),'median loud50 %.1f'%m, 'range',min(q['ldb'] for q in v),max(q['ldb'] for q in v))
  out=[(q['name'],q['ldb']) for q in v if abs(q['ldb']-m)>9]
  if out:print('   off by >9 dB:',out)
