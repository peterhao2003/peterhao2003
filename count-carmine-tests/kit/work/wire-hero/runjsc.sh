#!/bin/bash
# usage: runjsc.sh page-script.js test.js  -> runs both in JavaScriptCore (osascript) with stub.js; prints the test's steps
D=/private/tmp/claude-501/-Users-grasstouch/8b175d70-cd6f-41ce-a8a2-155a1ae45c2f/scratchpad/KIT/work/wire-hero
{ echo '(function(){'; cat $D/stub.js "$1" "$2"
printf '\n;var o=__OUT;if(!o)return "NO RESULT";return o.steps.map(s=>(s.ok?"ok   ":"FAIL ")+s.name+(s.ok?"":" "+JSON.stringify(s.info).slice(0,400))).join("\\n")+"\\ndata "+JSON.stringify(o.data).slice(0,1500)})()\n'; } > $D/jsc-all.js
osascript -l JavaScript $D/jsc-all.js 2>&1
