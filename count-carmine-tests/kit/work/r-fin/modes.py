# usage: python3 -I modes.py out.html...: within one run, compares each '<boss>/<w>/<mode>' digest with '<boss>/<w>/off' (ignores px, the hero's end x)
import re,sys,json,base64
for f in sys.argv[1:]:
    m=re.search(r'<pre id="__t">B64\[([A-Za-z0-9+/=]+)\]',open(f,encoding='utf-8').read());D=json.loads(base64.b64decode(m.group(1)))['data'].get('D',{})
    n=bad=0
    for k,v in D.items():
        p=k.split('/')
        if len(p)!=3 or p[2]=='off':continue
        o=D.get(p[0]+'/'+p[1]+'/off')
        if o is None:continue
        a,b=dict(v),dict(o)
        for z in ('px','py'):a.pop(z,0);b.pop(z,0)
        n+=1
        if a!=b:bad+=1;print('DIFF',k,{q:(a.get(q),b.get(q)) for q in set(a)|set(b) if a.get(q)!=b.get(q)})
    print(f.split('/')[-2],'same as scenes off:',n-bad,'of',n)
