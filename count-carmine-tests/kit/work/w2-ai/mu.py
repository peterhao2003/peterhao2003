# python3 -I mu.py <run-dir>...: minis-usage results: failures with the missed moves, and allUsedBy per boss per set
import re,sys,json,base64
for d in sys.argv[1:]:
  s=open(d+'/out.html',encoding='utf-8').read();m=re.search(r'<pre id="__t">B64\[([A-Za-z0-9+/=]+)\]',s)
  if not m: print(d,'NO RESULT');continue
  o=json.loads(base64.b64decode(m.group(1)))
  for st in o['steps']:
    if not st['ok']:
      info=st.get('info');print('FAIL',st['name'][:40],[ (f['miss'],f['c']) for f in info if f.get('miss') or f.get('lost')] if isinstance(info,list) else info)
  for k,v in o['data'].items():
    if not k.startswith('usage'):continue
    for b,r in v.items(): print(k,b,r['allUsedIn'],'by',r['allUsedBy'],'| missed',r['missed'])
