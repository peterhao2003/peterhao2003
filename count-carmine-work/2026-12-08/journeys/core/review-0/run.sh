#!/bin/bash
# usage: run.sh test.js [page]  -> runs lib.js + test.js on the page (default core.html) into review-0/out/<name>
R="$(cd "$(dirname "$0")" && pwd)";C="$(dirname "$R")";W="$(dirname "$C")";N=$(basename "$1" .js);PAGE="${2:-$C/core.html}";mkdir -p "$R/out/$N"
cat "$C/tests/lib.js" "$1" > "$R/out/$N/test.js"
"$W/kit/run.sh" "$R/out/$N/test.js" "$R/out/$N" "$PAGE"
