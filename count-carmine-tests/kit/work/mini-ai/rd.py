# prints a lab result from <dir>/out.html as a table (or the raw data with -raw)
import re,sys,json,base64
s=open(sys.argv[1]+'/out.html',encoding='utf-8').read()
m=re.search(r'<pre id="__t">B64\[([A-Za-z0-9+/=]+)\]',s);o=json.loads(base64.b64decode(m.group(1)))
for st in o['steps']:
  if not st['ok']: print('FAIL',st['name'],json.dumps(st.get('info'))[:1500])
if o.get('errors'): print('errors',o['errors'][:5])
d=o['data']
if '-raw' in sys.argv: print(json.dumps(d,indent=0)[:20000]);sys.exit()
if 'res' in d:
  print(d['cfg'])
  for b,v in d['res'].items():
    for ph,r in v.items(): print(f"{b:9}{ph} dpm {r['dpm']:6} boss {r['bossDpm']:6} hits {r['hits']:3} tch {r['touches']:2} idle {r['idle']:5} moves {r['moves']:3}",json.dumps(r['hitBy']),json.dumps(r['cnt']))
