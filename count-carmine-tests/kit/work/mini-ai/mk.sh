#!/bin/bash
# usage: mk.sh body.js out.js [prelude-js]  -> one test: lib + policies + body, wrapped, with finish()
D=$(cd "$(dirname "$0")" && pwd)
{ echo "(function(){"; [ -n "$3" ] && echo "$3"; cat "$D/lib.js" "$D/pol.js"; echo "try{"; cat "$1"; echo "}catch(e){rec('threw',false,String(e&&e.stack||e))}"; echo "finish()})();"; } > "$2"
