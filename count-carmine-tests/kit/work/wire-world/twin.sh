#!/bin/bash
# twin run: seeds Math.random the same way in base.html and page.html, runs sw5-twin.test.js on both, compares the game state digests
W=/private/tmp/claude-501/-Users-grasstouch/8b175d70-cd6f-41ce-a8a2-155a1ae45c2f/scratchpad/KIT/work/wire-world
K=$W/../..
for n in base page; do
  src=$K/base.html; [ $n = page ] && src=$W/page.html
  python3 -I - "$src" "$W/$n-seed.html" <<'PY'
import sys
s=open(sys.argv[1],encoding='utf-8').read()
seed="<script>(function(){let s=987654321;Math.random=function(){s=s+0x6D2B79F5|0;let t=Math.imul(s^s>>>15,1|s);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}})()</script>"
open(sys.argv[2],'w',encoding='utf-8').write(s.replace('<script>',seed+'<script>',1))
PY
  VTB=120000 $K/run.sh $W/sw5-twin.test.js $W/o-twin-$n $W/$n-seed.html | grep -v '^data'
done
python3 -I - "$W/o-twin-base/out.html" "$W/o-twin-page/out.html" <<'PY'
import re,sys,json,base64
def load(f):
  m=re.search(r'<pre id="__t">B64\[([A-Za-z0-9+/=]+)\]',open(f,encoding='utf-8').read());return json.loads(base64.b64decode(m.group(1)))['data']['digest']
a,b=load(sys.argv[1]),load(sys.argv[2])
bad=[k for k in a if a[k]!=b.get(k)]
print('scenarios',len(a),'identical',len(a)-len(bad),'differ',bad)
for k in bad[:3]:
  x,y=a[k],b[k];i=next(i for i in range(min(len(x),len(y))) if x[i]!=y[i]) if x!=y else 0
  print(k,'base:',x[max(0,i-80):i+120]);print(k,'page:',y[max(0,i-80):i+120])
PY
