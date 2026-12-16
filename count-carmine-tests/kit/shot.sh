#!/bin/bash
# usage: shot.sh <script.js> <out.png> [game.html]
# Runs script.js inside the game page (default: base.html), then takes a screenshot of the whole page, HTML menus included
# (window 1280x900). The script should bring the game to the state you want to see (for example open the camp: openMenu('inv')).
B=/private/tmp/claude-501/-Users-grasstouch/8b175d70-cd6f-41ce-a8a2-155a1ae45c2f/scratchpad/KIT
T="$1"; OUT="$2"; GAME="${3:-$B/base.html}"
[ -f "$T" ] && [ -n "$OUT" ] || { echo "usage: shot.sh script.js out.png [game.html]"; exit 2; }
W=$(mktemp -d "${TMPDIR:-/tmp}/shot.XXXXXX")
python3 -I - "$GAME" "$T" "$W/page.html" <<'PY'
import re,sys
g=open(sys.argv[1],encoding='utf-8').read();t=open(sys.argv[2],encoding='utf-8').read()
g=re.sub(r'<link[^>]*fonts\.(googleapis|gstatic)\.com[^>]*>','',g)
wrap="<script>window.__noFast=1;try{"+t+"\n}catch(e){document.title='ERR '+e;const q=document.createElement('pre');q.style.cssText='position:fixed;left:0;top:0;z-index:99999;background:#400;color:#fff;font:14px monospace;padding:8px';q.textContent='script threw: '+(e&&e.stack||e);document.body.appendChild(q)}</script>"
open(sys.argv[3],'w',encoding='utf-8').write(g.replace('</body>',wrap+'</body>',1))
PY
. "$B/slots.sh"
kit_run nice -n 15 "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome" --headless=new --no-first-run --disable-gpu --user-data-dir="$W/prof" --hide-scrollbars \
  --window-size="${WIN:-1280,900}" --virtual-time-budget="${VTB:-4000}" --screenshot="$OUT" "file://$W/page.html" >/dev/null 2>&1
rm -rf "$W"; [ -f "$OUT" ] && echo "wrote $OUT" || { echo "no screenshot"; exit 1; }
