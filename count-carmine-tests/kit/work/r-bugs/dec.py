import re,json,base64,sys
s=open(sys.argv[1]).read()
m=re.search(r'<pre id="__t">B64\[([A-Za-z0-9+/=]+)\]',s);o=json.loads(base64.b64decode(m.group(1)))
for st in o.get('steps',[]):
  if not st['ok'] or len(sys.argv)>2 and sys.argv[2]=='all': print('ok ' if st['ok'] else 'FAIL',st['name'],json.dumps(st.get('info'))[:3000])
for k,v in (o.get('data') or {}).items(): print(k, json.dumps(v)[:int(sys.argv[3]) if len(sys.argv)>3 else 1500])
print('errors',o.get('errors'))
