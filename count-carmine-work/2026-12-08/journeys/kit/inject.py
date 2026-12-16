# inject.py page.html script.js out.html : strips Google Fonts links, records page errors in window.__errs, appends the script
import re,sys
g=open(sys.argv[1],encoding='utf-8').read();t=open(sys.argv[2],encoding='utf-8').read()
g=re.sub(r'<link[^>]*fonts\.(googleapis|gstatic)\.com[^>]*>','',g)
pre="<script>window.__errs=[];addEventListener('error',e=>window.__errs.push(String(e.message)+' @'+e.lineno));addEventListener('unhandledrejection',e=>window.__errs.push('rej '+String(e.reason)))</script>"
assert '<script>' in g and '</body>' in g
g=g.replace('<script>',pre+'<script>',1)
open(sys.argv[3],'w',encoding='utf-8').write(g.replace('</body>','<script>'+t+'</script></body>',1))
