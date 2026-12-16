# python3 -I seed.py <page.html> <out.html>: a copy of the page whose Math.random is a seeded generator (state window.__rs, set it from a test)
# installed BEFORE the game's script, because the game keeps rnd=Math.random when it loads.
import sys
g=open(sys.argv[1],encoding='utf-8').read()
pre="<script>window.__rs=1;Math.random=function(){let a=(window.__rs+0x6D2B79F5)>>>0;window.__rs=a;let t=a;t=Math.imul(t^(t>>>15),t|1);t^=t+Math.imul(t^(t>>>7),t|61);return((t^(t>>>14))>>>0)/4294967296};</script>"
open(sys.argv[2],'w',encoding='utf-8').write(g.replace('<script>',pre+'<script>',1))
