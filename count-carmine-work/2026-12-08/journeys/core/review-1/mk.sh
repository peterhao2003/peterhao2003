#!/bin/bash
# mk.sh name "variants-js" "times-js" [zoom] [dy] [height] : renders shots/name.png
R="$(cd "$(dirname "$0")" && pwd)";K="$R/../../kit"
N="$1";V="$2";TS="$3";Z="${4:-3}";DY="${5:-30}";HT="${6:-1440}"
(echo "window.__V=$V;window.__TS=$TS;window.__Z=$Z;window.__DY=$DY;"; cat "$R/tests/rv-scene.js" "$R/tests/rv-sheet.js") > "$R/tmp/$N.js"
"$K/shot.sh" "$R/tmp/$N.js" "$R/shots/$N.png" "$R/../core.html" 1560 "$HT"
