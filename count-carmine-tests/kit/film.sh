#!/bin/bash
# usage: film.sh <script.js> <out.png> [game.html]
# Runs script.js inside the game page (default: base.html) with the FILM helper loaded (see film-lib.js) and writes the contact
# sheet it builds to out.png. Look at the PNG with your Read tool. Errors thrown by the script are printed.
B=/private/tmp/claude-501/-Users-grasstouch/8b175d70-cd6f-41ce-a8a2-155a1ae45c2f/scratchpad/KIT
T="$1"; OUT="$2"; GAME="${3:-$B/base.html}"
[ -f "$T" ] && [ -n "$OUT" ] || { echo "usage: film.sh script.js out.png [game.html]"; exit 2; }
W=$(mktemp -d "${TMPDIR:-/tmp}/film.XXXXXX")
python3 -I - "$GAME" "$B/film-lib.js" "$T" "$W/page.html" <<'PY'
import re,sys
g=open(sys.argv[1],encoding='utf-8').read();lib=open(sys.argv[2],encoding='utf-8').read();t=open(sys.argv[3],encoding='utf-8').read()
g=re.sub(r'<link[^>]*fonts\.(googleapis|gstatic)\.com[^>]*>','',g)
pre="<script>window.__errs=[];addEventListener('error',e=>window.__errs.push(String(e.message)+' @'+e.lineno));addEventListener('unhandledrejection',e=>window.__errs.push('rej '+String(e.reason)))</script>"
g=g.replace('<script>',pre+'<script>',1)
wrap="<script>"+lib+"</script><script>try{"+t+"\n}catch(e){window.__errs.push('script threw: '+String(e&&e.stack||e));try{FILM.done()}catch(x){}}\nif(!document.getElementById('__film')){try{FILM.done()}catch(x){}}\n{const q=document.createElement('pre');q.id='__ferr';q.textContent=JSON.stringify(window.__errs);document.body.appendChild(q)}</script>"
open(sys.argv[4],'w',encoding='utf-8').write(g.replace('</body>',wrap+'</body>',1))
PY
. "$B/slots.sh"
kit_run nice -n 15 "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome" --headless=new --no-first-run --disable-gpu --user-data-dir="$W/prof" \
  --virtual-time-budget="${VTB:-20000}" --dump-dom "file://$W/page.html" 2>/dev/null > "$W/out.html"
python3 -I - "$W/out.html" "$OUT" <<'PY'
import re,sys,base64,html
s=open(sys.argv[1],encoding='utf-8').read()
m=re.search(r'<pre id="__film">data:image/png;base64,([A-Za-z0-9+/=]+)\|([^<]*)',s)
e=re.search(r'<pre id="__ferr">(.*?)</pre>',s,re.S)
if e and html.unescape(e.group(1)) not in ('[]',''): print('page errors:',html.unescape(e.group(1))[:1500])
if not m: print('NO PICTURE (the script did not finish; did it throw before FILM.done()?)');sys.exit(1)
open(sys.argv[2],'wb').write(base64.b64decode(m.group(1)));print('wrote',sys.argv[2],'-',m.group(2))
PY
rm -rf "$W"
