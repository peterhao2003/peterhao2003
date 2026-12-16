#!/bin/bash
# usage: t.sh <test.js> <base|page> [run-dir-name]   (runs through the kit's run.sh, so the browser queue is respected)
# The test is wrapped with lib.js (bots, harness) in one function, and run on a seeded copy of base.html or page.html.
H=/private/tmp/claude-501/-Users-grasstouch/8b175d70-cd6f-41ce-a8a2-155a1ae45c2f/scratchpad/KIT/work/count-ai
K=$H/../..
T="$1"; WHICH="${2:-page}"; N="${3:-$(basename "$T" .js)-$WHICH}"
SRC=$K/base.html; [ "$WHICH" = page ] && SRC=$H/page.html
mkdir -p "$H/runs/$N"
python3 -I "$H/seed.py" "$SRC" "$H/runs/$N/game.html"
{ echo "(function(){"; cat "$H/lib.js"; echo; echo "try{"; cat "$T"; echo; echo "}catch(err){rec('harness ran without throwing',false,String(err&&err.stack||err))}"; echo "finish()})();"; } > "$H/runs/$N/test.js"
"$K/run.sh" "$H/runs/$N/test.js" "$H/runs/$N" "$H/runs/$N/game.html"
