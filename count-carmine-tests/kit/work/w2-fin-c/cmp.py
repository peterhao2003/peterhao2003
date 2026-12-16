# usage: python3 -I cmp.py <page out.html> <base out.html>: compares the digests data.D (or data.H) of one test run on page.html and on base.html
import re,sys,json,base64
def rd(f):
    m=re.search(r'<pre id="__t">B64\[([A-Za-z0-9+/=]+)\]',open(f,encoding='utf-8').read());return json.loads(base64.b64decode(m.group(1)))['data']
a,b=rd(sys.argv[1]),rd(sys.argv[2]);bad=0;n=0
for key in ('D','H'):
    A,Bd=a.get(key,{}),b.get(key,{})
    for k in Bd:
        n+=1
        x,y=dict(A.get(k) or {}),dict(Bd[k]);x.pop('px',0);y.pop('px',0)   # px: where the hero ends is the scene's END MARK, not an outcome
        if x!=y:bad+=1;print('DIFF',key,k,'\n  page',json.dumps(A.get(k))[:400],'\n  base',json.dumps(Bd[k])[:400])
print(('ok  ' if bad==0 and n>0 else 'FAIL'),'digests equal to base.html:',n-bad,'of',n)
