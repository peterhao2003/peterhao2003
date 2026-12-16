# seed.py in.html out.html : puts a seeded Math.random (window.__seed(n) resets it) before the game's first script
import sys
s=open(sys.argv[1],encoding='utf-8').read()
pre="<script>(function(){let s=12345;Math.random=function(){s=s+0x6D2B79F5|0;let t=Math.imul(s^s>>>15,1|s);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296};window.__seed=function(n){s=n|0}})()</script>"
assert '<script>' in s
open(sys.argv[2],'w',encoding='utf-8').write(s.replace('<script>',pre+'<script>',1))
