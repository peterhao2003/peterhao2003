#!/bin/bash
# usage: orun.sh <test.js> <computer> [game.html]
# Runs test.js inside the game page, served by the pretend online store (store.py, which must be running on port $OPORT, default 5471),
# in headless Chrome. <computer> names the browser profile, kept between runs in prof/<computer>: one profile = one "computer".
# The page comes from http://[::1]:port and uses the store at http://127.0.0.1:port, a different website to the browser, like the real store.
K=/Users/grasstouch/Projects/count-carmine-tests/kit; W=$K/work/online; PORT=${OPORT:-5471}
T="$1"; PROF="$W/prof/$2"; GAME="${3:-$W/page.html}"; TOK="$2-$(basename "$T" .js)-$$"
[ -f "$T" ] && [ -n "$2" ] || { echo "usage: orun.sh test.js computer [game.html]"; exit 2; }
mkdir -p "$W/served" "$PROF"
python3 -I - "$GAME" "$T" "$W/served/$TOK.html" "$PORT" "$TOK" "$W/prelude.js" <<'PY'
import re,sys
g=open(sys.argv[1],encoding='utf-8').read();t=open(sys.argv[2],encoding='utf-8').read();pre=open(sys.argv[6],encoding='utf-8').read()
g=re.sub(r'<link[^>]*fonts\.(googleapis|gstatic)\.com[^>]*>','',g)
a="const WSURL=''"
assert g.count(a)==1
g=g.replace(a,"const WSURL='http://127.0.0.1:%s'"%sys.argv[4])
errs="<script>window.__errs=[];window.__tok='%s';addEventListener('error',e=>window.__errs.push(String(e.message)+' @'+e.lineno));addEventListener('unhandledrejection',e=>window.__errs.push('rej '+String(e.reason&&e.reason.stack||JSON.stringify(e.reason))))</script>"%sys.argv[5]
g=g.replace('<script>',errs+'<script>',1)
open(sys.argv[3],'w',encoding='utf-8').write(g.replace('</body>','<img src="/hold/%s" width="1" height="1" alt=""><script>%s\n%s</script></body>'%(sys.argv[5],pre,t),1))
PY
B="$K"; . "$K/slots.sh"   # slots.sh keeps its queue markers in $B/.locks
kit_run nice -n 15 "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome" --headless=new --no-first-run --disable-gpu --user-data-dir="$PROF" \
  --dump-dom "http://[::1]:$PORT/t/$TOK.html" 2>/dev/null > "$W/served/$TOK.out"
python3 -I - "$W/served/$TOK.out" <<'PY'
import re,sys,json,base64
m=re.search(r'<pre id="__t">B64\[([A-Za-z0-9+/=]+)\]',open(sys.argv[1],encoding='utf-8').read())
if not m: print('NO RESULT (the test never called finish(), or the page crashed)');sys.exit(1)
o=json.loads(base64.b64decode(m.group(1)))
for st in o.get('steps',[]): print('ok  ' if st['ok'] else 'FAIL', st['name'], '' if st['ok'] else json.dumps(st.get('info'))[:700])
if o.get('data'): print('data', json.dumps(o['data'])[:1500])
if o.get('errors'): print('page errors', json.dumps(o['errors'])[:800])
PY
rm -f "$W/served/$TOK.html" "$W/served/$TOK.out"
