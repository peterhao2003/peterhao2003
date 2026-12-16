import json,math,statistics as S,sys,collections
R='/private/tmp/claude-501/-Users-grasstouch/8b175d70-cd6f-41ce-a8a2-155a1ae45c2f/scratchpad/KIT/work/r-sound'
tag=sys.argv[1] if len(sys.argv)>1 else 'base'
rows=json.load(open(R+'/runs/all-%s.json'%tag))
AW=[-39.4,-26.2,-16.1,-8.6,-3.2,0,1.2,1.0,-1.1]
def la(q):
  env=q['env'];m=0
  for i in range(len(env)):
    w=env[i:i+3];ms=sum(e*e for e in w)/3;m=max(m,ms)   # loudest 60 ms
  f=sum(b*10**(a/10) for b,a in zip(q['bands'],AW))
  return 10*math.log10(max(1e-12,m*f))
for q in rows:q['la']=la(q)
fam=collections.defaultdict(list)
def famk(n):
  p=n.split('_')
  if p[0] in('fin','exe','jn') and len(p)>2:return p[0]+'_'+p[1]
  return p[0] if p[0] in ('fin','exe','jn','tri','water','blood','scene') else None
for q in rows:fam[q['g'] if not famk(q['name']) else famk(q['name'])].append(q)
allm=S.median(q['la'] for q in rows);print('all median %.1f'%allm)
for k,v in sorted(fam.items()):
  m=S.median(q['la'] for q in v)
  o=[(q['name'],round(q['la']-m,1)) for q in v if abs(q['la']-m)>9]
  print('%-28s n%3d med %6.1f  %s'%(k,len(v),m,o if o else ''))
if len(sys.argv)>2:
  for n in sys.argv[2].split(','):
    q=[r for r in rows if r['name']==n][0];print(n,round(q['la'],1),q['len'],q['pk'])
