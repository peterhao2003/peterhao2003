#!/bin/bash
# usage: t.sh <m|c> <body.js> <live|base|page> <run-name> [prelude-js]
#   m = mini boss libs (mlib.js + mpol.js), c = Count libs (clib.js). The test is wrapped in one function and run (through the kit's run.sh,
#   so the browser queue is respected) on a seeded copy of the page (seed.py: Math.random is a seeded generator, state window.__rs).
H=/private/tmp/claude-501/-Users-grasstouch/8b175d70-cd6f-41ce-a8a2-155a1ae45c2f/scratchpad/KIT/work/w2-ai
K=$H/../..
L="$1"; T="$2"; WHICH="$3"; N="$4"
case "$WHICH" in live) SRC=$K/live141.html;; base) SRC=$K/base.html;; page) SRC=$H/page.html;; *) SRC="$WHICH";; esac
mkdir -p "$H/runs/$N"
python3 -I "$H/seed.py" "$SRC" "$H/runs/$N/game.html"
{ echo "(function(){"; [ -n "$5" ] && echo "$5"; if [ "$L" = m ]; then cat "$H/mlib.js" "$H/mpol.js"; else cat "$H/clib.js"; fi; echo; echo "try{"; cat "$T"; echo; echo "}catch(err){rec('harness ran without throwing',false,String(err&&err.stack||err))}"; echo "finish()})();"; } > "$H/runs/$N/test.js"
"$K/run.sh" "$H/runs/$N/test.js" "$H/runs/$N" "$H/runs/$N/game.html" > "$H/runs/$N.log" 2>&1
rm -f "$H/runs/$N/game.html" "$H/runs/$N/page.html"
grep -E '^(FAIL|NO RESULT|page errors)' "$H/runs/$N.log" | cut -c1-400
