#!/bin/bash
# usage: run.sh <test.js> <work-dir> [page.html]
# Injects test.js at the end of the page (default: the read-only base game), opens it as a file:// page in headless Chrome
# with a fresh temporary profile inside <work-dir>, and prints the test's results (ok/FAIL lines, data, uncaught page errors).
# The test must call finish() (see smoke.js): it writes <pre id="__t">B64[...]</pre> into the page.
K="$(cd "$(dirname "$0")" && pwd)"; W="$(dirname "$K")"
T="$1"; D="$2"; PAGE="${3:-$W/base.html}"
[ -f "$T" ] && [ -n "$D" ] || { echo "usage: run.sh test.js work-dir [page.html]"; exit 2; }
mkdir -p "$D"; PROF=$(mktemp -d "$D/prof.XXXX")
python3 -I "$K/inject.py" "$PAGE" "$T" "$D/page.html" || exit 2
"/Applications/Google Chrome.app/Contents/MacOS/Google Chrome" --headless=new --no-first-run --disable-gpu --user-data-dir="$PROF" \
  --virtual-time-budget="${VTB:-60000}" --dump-dom "file://$D/page.html" 2>/dev/null > "$D/out.html"
rm -rf "$PROF"
python3 -I - "$D/out.html" <<'PY'
import re,sys,json,base64
m=re.search(r'<pre id="__t">B64\[([A-Za-z0-9+/=]+)\]',open(sys.argv[1],encoding='utf-8').read())
if not m: print('NO RESULT (the test never called finish(), or the page crashed)');sys.exit(1)
o=json.loads(base64.b64decode(m.group(1)))
for st in o.get('steps',[]): print('ok  ' if st['ok'] else 'FAIL', st['name'], '' if st['ok'] else json.dumps(st.get('info'))[:600])
if o.get('data'): print('data', json.dumps(o['data'])[:2000])
if o.get('errors'): print('page errors', json.dumps(o['errors'])[:1200])
PY
