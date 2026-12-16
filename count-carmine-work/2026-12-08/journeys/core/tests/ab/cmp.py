# cmp.py a.json b.json : compares two A/B logs section by section, prints every differing entry (first few per section)
import json,sys
A=json.load(open(sys.argv[1]));B=json.load(open(sys.argv[2]))
print('errors A',A.get('errors'),'B',B.get('errors'));print('steps A',A['steps'],'\nsteps B',B['steps'])
la,lb=A['data']['log'],B['data']['log']
for k in sorted(set(la)|set(lb)):
  a,b=la.get(k),lb.get(k)
  if a==b: print('SAME',k,'(',len(a) if isinstance(a,list) else '',')');continue
  print('DIFF',k)
  if isinstance(a,list) and isinstance(b,list):
    n=0
    for i,(x,y) in enumerate(zip(a,b)):
      if x!=y:
        print('  #',i,'\n   A',json.dumps(x)[:700],'\n   B',json.dumps(y)[:700]);n+=1
        if n>=4:break
    if len(a)!=len(b):print('  lengths',len(a),len(b))
  else: print('  A',json.dumps(a)[:600],'\n  B',json.dumps(b)[:600])
for k in sorted(set(A['data'])|set(B['data'])):
  if k in('log','globals'):continue
  if A['data'].get(k)!=B['data'].get(k):print('DIFF data',k,A['data'].get(k),B['data'].get(k))
ga,gb=set(A['data'].get('globals',[])),set(B['data'].get('globals',[]))
print('globals only in A',sorted(ga-gb));print('globals only in B',sorted(gb-ga))
