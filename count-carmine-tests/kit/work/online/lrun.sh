#!/bin/bash
# usage: lrun.sh <test.js> <computer>
# Like orun.sh, but the page is served by the game's own save-file helper (server.py) at http://localhost:$LPORT (default 5472),
# with its saves in lh-saves/ here. The pretend online store (store.py on $OPORT, default 5471) must be running.
K=/Users/grasstouch/Projects/count-carmine-tests/kit; W=$K/work/online; PORT=${OPORT:-5471}; LP=${LPORT:-5472}
T="$1"; PROF="$W/prof/$2"; TOK="$2-$(basename "$T" .js)-$$"
[ -f "$T" ] && [ -n "$2" ] || { echo "usage: lrun.sh test.js computer"; exit 2; }
mkdir -p "$W/lh" "$W/lh-saves" "$PROF"; cp -f "$K/server.py" "$W/lh/server.py" 2>/dev/null
python3 -I - "$W/page.html" "$T" "$W/lh/index.html" "$PORT" "$TOK" "$W/prelude.js" <<'PY'
import re,sys
g=open(sys.argv[1],encoding='utf-8').read();t=open(sys.argv[2],encoding='utf-8').read();pre=open(sys.argv[6],encoding='utf-8').read()
g=re.sub(r'<link[^>]*fonts\.(googleapis|gstatic)\.com[^>]*>','',g)
a="const WSURL=''"
assert g.count(a)==1
u='http://127.0.0.1:%s'%sys.argv[4]
g=g.replace(a,"const WSURL='%s'"%u)
errs="<script>window.__errs=[];window.__tok='%s';addEventListener('error',e=>window.__errs.push(String(e.message)+' @'+e.lineno));addEventListener('unhandledrejection',e=>window.__errs.push('rej '+String(e.reason&&e.reason.stack||JSON.stringify(e.reason))))</script>"%sys.argv[5]
g=g.replace('<script>',errs+'<script>',1)
open(sys.argv[3],'w',encoding='utf-8').write(g.replace('</body>','<img src="%s/hold/%s" width="1" height="1" alt=""><script>%s\n%s</script></body>'%(u,sys.argv[5],pre,t),1))
PY
PORT=$LP CC_SAVES="$W/lh-saves" python3 -I "$W/lh/server.py" > "$W/lh/server.log" 2>&1 &
SP=$!; sleep 1
B="$K"; . "$K/slots.sh"
kit_run nice -n 15 "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome" --headless=new --no-first-run --disable-gpu --user-data-dir="$PROF" \
  --dump-dom "http://localhost:$LP/" 2>/dev/null > "$W/lh/out.html"
kill $SP 2>/dev/null
python3 -I - "$W/lh/out.html" <<'PY'
import re,sys,json,base64
m=re.search(r'<pre id="__t">B64\[([A-Za-z0-9+/=]+)\]',open(sys.argv[1],encoding='utf-8').read())
if not m: print('NO RESULT (the test never called finish(), or the page crashed)');sys.exit(1)
o=json.loads(base64.b64decode(m.group(1)))
for st in o.get('steps',[]): print('ok  ' if st['ok'] else 'FAIL', st['name'], '' if st['ok'] else json.dumps(st.get('info'))[:700])
if o.get('data'): print('data', json.dumps(o['data'])[:1500])
if o.get('errors'): print('page errors', json.dumps(o['errors'])[:800])
PY
