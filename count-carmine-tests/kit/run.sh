#!/bin/bash
# usage: run.sh <test.js> <work-dir> [game.html]
# Injects test.js at the end of the game page (default: the read-only copy src/index.html), opens it as a file:// page
# in headless Chrome with a fresh profile inside <work-dir>, and prints the test's results.
# The test must call finish() (see example-gameplay-test.js): it writes <pre id="__t">B64[...]</pre> into the page.
# Uncaught page errors are collected in window.__errs and printed too.
B="$(cd "$(dirname "$0")" && pwd)"   # the folder this tool is in
T="$1"; W="$2"; GAME="${3:-$B/base.html}"
[ -f "$T" ] && [ -n "$W" ] || { echo "usage: run.sh test.js work-dir [game.html]"; exit 2; }
mkdir -p "$W"; PROF=$(mktemp -d "$W/prof.XXXX")
python3 -I - "$GAME" "$T" "$W/page.html" <<'PY'
import re,sys
g=open(sys.argv[1],encoding='utf-8').read();t=open(sys.argv[2],encoding='utf-8').read()
g=re.sub(r'<link[^>]*fonts\.(googleapis|gstatic)\.com[^>]*>','',g)
pre="<script>window.__errs=[];addEventListener('error',e=>window.__errs.push(String(e.message)+' @'+e.lineno));addEventListener('unhandledrejection',e=>window.__errs.push('rej '+String(e.reason)))</script>"
g=g.replace('<script>',pre+'<script>',1)
# a test that has written its result is done: the game's own loop goes to sleep. It would go on playing until the browser's virtual clock (VTB) runs out
done='<script>if(document.getElementById("__t")&&typeof SLEEP!=="undefined")SLEEP=true</script>'
open(sys.argv[3],'w',encoding='utf-8').write(g.replace('</body>','<script>'+t+'</script>'+done+'</body>',1))
PY
. "$B/slots.sh"
kit_run nice -n 15 "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome" --headless=new --no-first-run --disable-gpu --user-data-dir="$PROF" \
  --virtual-time-budget="${VTB:-60000}" --dump-dom "file://$W/page.html" 2>/dev/null > "$W/out.html"
rm -rf "$PROF"
python3 -I - "$W/out.html" <<'PY'
import re,sys,json,base64
m=re.search(r'<pre id="__t">B64\[([A-Za-z0-9+/=]+)\]',open(sys.argv[1],encoding='utf-8').read())
if not m: print('NO RESULT (the test never called finish(), or the page crashed)');sys.exit(1)
o=json.loads(base64.b64decode(m.group(1)))
for st in o.get('steps',[]): print('ok  ' if st['ok'] else 'FAIL', st['name'], '' if st['ok'] else json.dumps(st.get('info'))[:600])
if o.get('data'): print('data', json.dumps(o['data'])[:1500])
if o.get('errors'): print('page errors', json.dumps(o['errors'])[:800])
PY
