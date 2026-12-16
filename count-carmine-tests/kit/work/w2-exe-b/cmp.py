# compares the digests data.D of two runs (out.html files) of t_xb.js: base.html vs page.html
import re,sys,json,base64
def D(p):
 m=re.search(r'<pre id="__t">B64\[([A-Za-z0-9+/=]+)\]',open(p,encoding='utf-8').read());return json.loads(base64.b64decode(m.group(1)))['data']['D']
a,b=D(sys.argv[1]),D(sys.argv[2]);bad=0
for k in sorted(set(a)|set(b)):
 if k.startswith('air/'):continue   # the floor rule: base has no end pose on the floor, but the digest is compared anyway below
 if a.get(k)!=b.get(k):bad+=1;print('DIFF',k,a.get(k),b.get(k))
for k in [k for k in a if k.startswith('air/')]:
 if a.get(k)!=b.get(k):bad+=1;print('DIFF',k,a.get(k),b.get(k))
print('digests compared:',len(set(a)|set(b)),'differences:',bad)
