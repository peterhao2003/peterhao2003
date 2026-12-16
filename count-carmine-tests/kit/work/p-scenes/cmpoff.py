# usage: python3 -I cmpoff.py <out.html>: within one run, every digest key ending /end, /enter or /nos must equal the same key ending /off
# (off = scenes switched off = the old code path), so the scene leaves the game exactly as the old code did
import re,sys,json,base64
m=re.search(r'<pre id="__t">B64\[([A-Za-z0-9+/=]+)\]',open(sys.argv[1],encoding='utf-8').read());D=json.loads(base64.b64decode(m.group(1)))['data']['D']
bad=n=0
for k,v in D.items():
    p=k.rsplit('/',1)
    if len(p)==2 and p[1] in ('end','enter','nos') and p[0]+'/off' in D:
        n+=1;o=D[p[0]+'/off']
        if v!=o:
            bad+=1;d={x:(v.get(x),o.get(x)) for x in set(v)|set(o) if v.get(x)!=o.get(x)};print('DIFF',k,json.dumps(d)[:300])
print(('ok  ' if bad==0 and n else 'FAIL'),'scene digests equal to scenes-off:',n-bad,'of',n)
