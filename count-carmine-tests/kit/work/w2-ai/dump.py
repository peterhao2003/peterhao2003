# python3 dump.py <run-dir> [-raw]: decodes the test result in <run-dir>/out.html
import re,sys,json,base64
s=open(sys.argv[1]+'/out.html',encoding='utf-8').read()
m=re.search(r'<pre id="__t">B64\[([A-Za-z0-9+/=]+)\]',s)
if not m: print('NO RESULT');sys.exit(1)
o=json.loads(base64.b64decode(m.group(1)))
if '-raw' in sys.argv: print(json.dumps(o,indent=1));sys.exit()
for st in o['steps']: print('ok  ' if st['ok'] else 'FAIL',st['name'],'' if st['ok'] else json.dumps(st.get('info'))[:300])
if o.get('errors'): print('errors',o['errors'][:5])
d=o.get('data',{})
for k,v in d.items():
  if k.startswith('usage'):
    for b,r in v.items(): print(k,b,r.get('allUsedIn'),'missed:',r.get('missed'),'| done',json.dumps({x:y for x,y in r['done'].items() if y}))
