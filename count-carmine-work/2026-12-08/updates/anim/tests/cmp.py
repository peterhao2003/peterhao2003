# compares the full step logs of equiv.js from two run.sh output folders
import re,sys,json,base64
def load(d):
    m=re.search(r'<pre id="__t">B64\[([A-Za-z0-9+/=]+)\]',open(d+'/out.html',encoding='utf-8').read())
    return json.loads(base64.b64decode(m.group(1)))
a,b=load(sys.argv[1]),load(sys.argv[2])
la,lb=a['data']['log'],b['data']['log']
print('lines',len(la),len(lb),'errors',a.get('errors'),b.get('errors'))
diff=[(x,y) for x,y in zip(la,lb) if x!=y]
print('differing lines',len(diff)+abs(len(la)-len(lb)))
for x,y in diff[:5]:print(' base',x[:300]);print(' anim',y[:300])
tags={}
for l in la:
    t=json.loads(l.split(' ')[0]);tags[t]=tags.get(t,0)+1
print('sections',tags)
# a few sanity facts from the anim log
def f(tag,i):return [l for l in lb if l.startswith('"'+tag+'"')][i]
print('knife hit',[l for l in lb if l.startswith('"knife"') and ' 999999' in l][:1])
print('q-then-e', [l[:80] for l in lb if l.startswith('"q-then-e"')])
print('dag-q-then-e', [l[:80] for l in lb if l.startswith('"dag-q-then-e"')])
