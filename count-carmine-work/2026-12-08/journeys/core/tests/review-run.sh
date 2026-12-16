#!/bin/bash
# runs the reviewers' extra checks (copied into tests/review) on core.html or the page given; results in tmp/review/<name>.txt
C="$(cd "$(dirname "$0")/.." && pwd)";W="$(dirname "$C")";PAGE="${1:-$C/core.html}";T="$C/tmp/review";R="$C/tests/review";mkdir -p "$T"
for n in robust2 reload enter-keys flow-goals skip-poses; do cat "$C/tests/lib.js" "$R/$n.js" > "$T/$n.js"; done
for n in realloop-bad realloop-good contract dirty; do cp "$R/$n.js" "$T/$n.js"; done
for n in curve-test reach-test; do cat "$R/rv-scene.js" "$R/$n.js" > "$T/$n.js"; done
for n in robust2 reload enter-keys flow-goals skip-poses realloop-bad realloop-good contract dirty curve-test reach-test; do ( "$W/kit/run.sh" "$T/$n.js" "$T/$n" "$PAGE" > "$T/$n.txt" 2>&1 ) & done; wait
for n in robust2 reload enter-keys flow-goals skip-poses realloop-bad realloop-good contract dirty curve-test reach-test; do echo "== $n";grep -v "^data" "$T/$n.txt" | cut -c1-400;done
