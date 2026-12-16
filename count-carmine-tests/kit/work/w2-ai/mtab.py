# python3 mtab.py <run-dir> ... : mini lab table(s)
import re,sys,json,base64
for d in sys.argv[1:]:
  s=open(d+'/out.html',encoding='utf-8').read()
  m=re.search(r'<pre id="__t">B64\[([A-Za-z0-9+/=]+)\]',s)
  if not m: print(d,'NO RESULT');continue
  o=json.loads(base64.b64decode(m.group(1)))
  for st in o['steps']:
    if not st['ok']: print('FAIL',st['name'],json.dumps(st.get('info'))[:800])
  if o.get('errors'): print('errors',o['errors'][:5])
  dd=o['data']
  if 'res' not in dd: print(json.dumps(dd)[:3000]);continue
  print('==',d.split('/')[-1],dd['cfg'])
  for b,v in dd['res'].items():
    for ph,r in v.items():
      print(f"{b:9}{ph} dpm {r['dpm']:7} boss {r['bossDpm']:7} hits {r['hits']:3} tch {r['touches']:2} idle% {r['idle']:5} maxGap {r['maxGap']:5} starts {r['starts']:3} ans {r['answers']:3} pun {r['pun']:3} run {r['maxRun']:2}")
      print('     cnt',json.dumps(r['cnt']))
      print('     by ',json.dumps(r['hitBy']),' minSince',json.dumps(r['minSince']))
