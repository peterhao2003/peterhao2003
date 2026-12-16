import re,base64,json,sys
s=open(sys.argv[1],encoding='utf-8').read()
m=re.search(r'<pre id="__t">B64\[([A-Za-z0-9+/=]+)\]',s);o=json.loads(base64.b64decode(m.group(1)))
for k,v in o['data'].items():
  if isinstance(v,dict) and 'list' in v:print(k,v['n'],v['kpx']);print('   '+v['list'].replace(' | ','\n   '))
  else: print(k,json.dumps(v))
print(o.get('steps'),o.get('errors'))
