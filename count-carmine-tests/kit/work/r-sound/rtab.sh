#!/bin/bash
# rtab.sh <A> <B> <page> <tag>: renders recipes A..B of the sorted SFX names on page, saves JSON to runs/<tag>-A.json
R=/private/tmp/claude-501/-Users-grasstouch/8b175d70-cd6f-41ce-a8a2-155a1ae45c2f/scratchpad/KIT/work/r-sound;K=$R/../..
A=$1;B=$2;P=$3;TAG=$4;D=$R/runs/$TAG-$A;mkdir -p $D
sed -e "s/__A__/$A/" -e "s/__B__/$B/" $R/tests/render.src.js > $D/t.js
VTB=${VTB:-60000} $K/run.sh $D/t.js $D $P > $D/log.txt 2>&1
python3 -c "
import re,sys,html;s=open(sys.argv[1]).read();i=s.rfind('<pre id=\"__tab\">');open(sys.argv[2],'w').write(html.unescape(s[i+16:s.index('</pre>',i)]) if i>=0 else '[]')" $D/out.html $R/runs/$TAG-$A.json
rm -f $D/page.html; cat $D/log.txt | cut -c1-300
