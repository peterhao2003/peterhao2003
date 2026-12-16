#!/bin/bash
# usage: rt.sh <t/name.js> [seeded page] : runs lib.js + the body in run.sh, output dir o/<name>
D=/private/tmp/claude-501/-Users-grasstouch/8b175d70-cd6f-41ce-a8a2-155a1ae45c2f/scratchpad/KIT/work/r-flow
n=$(basename "$1" .js); P=${2:-$D/seeded.html}; mkdir -p $D/o/$n
{ echo "(function(){"; cat $D/lib.js; echo "try{"; cat "$1"; echo "}catch(e){rec('threw',false,String(e&&e.stack||e))}"; echo "out.data.errs=ERRS.slice(0,30);out.data.frames=FN;finish()})();"; } > $D/o/$n/test.js
/private/tmp/claude-501/-Users-grasstouch/8b175d70-cd6f-41ce-a8a2-155a1ae45c2f/scratchpad/KIT/run.sh $D/o/$n/test.js $D/o/$n "$P"
