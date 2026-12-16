#!/bin/bash
# runs the kit smoke test and the core tests on core/core.html (or the page given). Each test gets lib.js and pose-scene.js in front of it.
C="$(cd "$(dirname "$0")/.." && pwd)";W="$(dirname "$C")";PAGE="${1:-$C/core.html}";T="$C/tmp/run";mkdir -p "$T"
echo "== smoke";"$W/kit/run.sh" "$W/kit/smoke.js" "$T/smoke" "$PAGE"
for t in core-tests robust-tests errors-tests pose-tests; do cat "$C/tests/lib.js" "$C/tests/pose-scene.js" "$C/tests/skeleton-scene.js" "$C/tests/$t.js" > "$T/$t.js"; done
for t in core-tests robust-tests errors-tests pose-tests; do ( "$W/kit/run.sh" "$T/$t.js" "$T/$t" "$PAGE" > "$T/$t.txt" 2>&1 ) & done; wait
for t in core-tests robust-tests errors-tests pose-tests; do echo "== $t";cat "$T/$t.txt";done
