#!/bin/bash
# usage: build.sh <page.html> <seeded.html> ; then rt.sh <t/name.js> [page] runs lib.js + the test body on the seeded copy of the page
python3 -I - "$1" "$2" <<'PY'
import sys
g=open(sys.argv[1],encoding='utf-8').read()
pre="<script>(function(){let s=987654321;Math.random=function(){s=s+0x6D2B79F5|0;let t=Math.imul(s^s>>>15,1|s);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296};window.__reseed=n=>{s=n|0}})()</script>"
g=g.replace('<script>',pre+'<script>',1)
open(sys.argv[2],'w',encoding='utf-8').write(g)
PY
