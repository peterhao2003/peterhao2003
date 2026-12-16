#!/bin/bash
# usage: shot.sh <script.js> <out.png> [page.html] [width height]
# Like run.sh, but takes a screenshot instead. The script should stop the game loop and build a contact sheet with
# sheet-lib.js (see sheet-example.js): K/sheet-lib.js is prepended to your script automatically.
K="$(cd "$(dirname "$0")" && pwd)"; W="$(dirname "$K")"
T="$1"; OUT="$2"; PAGE="${3:-$W/base.html}"; WD="${4:-1200}"; HT="${5:-1400}"
[ -f "$T" ] && [ -n "$OUT" ] || { echo "usage: shot.sh script.js out.png [page.html] [width height]"; exit 2; }
D="$(dirname "$OUT")/.shot-$(basename "$OUT" .png)"; mkdir -p "$D"; PROF=$(mktemp -d "$D/prof.XXXX")
cat "$K/sheet-lib.js" "$T" > "$D/script.js"
python3 -I "$K/inject.py" "$PAGE" "$D/script.js" "$D/page.html" || exit 2
"/Applications/Google Chrome.app/Contents/MacOS/Google Chrome" --headless=new --no-first-run --user-data-dir="$PROF" \
  --window-size=$WD,$HT --virtual-time-budget="${VTB:-4000}" --screenshot="$OUT" "file://$D/page.html" 2>/dev/null
rm -rf "$PROF"; ls -la "$OUT" | awk '{print $5, $9}'
