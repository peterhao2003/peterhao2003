#!/bin/bash
# mk-rv.sh name "variants-js" "times-js" [zoom] [dy] [height] : renders shots/review/name.png from the review scene (tests/review/rv-scene.js), zoomed around the hero
C="$(cd "$(dirname "$0")/.." && pwd)";K="$C/../kit";R="$C/tests/review"
N="$1";V="$2";TS="$3";Z="${4:-3}";DY="${5:-30}";HT="${6:-1440}";PAGE="${PAGE:-$C/core.html}";mkdir -p "$C/tmp/rv" "$C/shots/review"
(echo "window.__V=$V;window.__TS=$TS;window.__Z=$Z;window.__DY=$DY;"; cat "$R/rv-scene.js" "$R/rv-sheet.js") > "$C/tmp/rv/$N.js"
"$K/shot.sh" "$C/tmp/rv/$N.js" "$C/shots/review/$N.png" "$PAGE" 1560 "$HT"
