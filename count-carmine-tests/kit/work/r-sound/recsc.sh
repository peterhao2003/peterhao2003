#!/bin/bash
# recsc.sh <tag> [page]: records sfx in every scene and journey -> runs/rec-sc-<tag>.json
R=/private/tmp/claude-501/-Users-grasstouch/8b175d70-cd6f-41ce-a8a2-155a1ae45c2f/scratchpad/KIT/work/r-sound;K=$R/../..
P=${2:-$K/base.html};D=$R/runs/recsc-$1;mkdir -p $D
VTB=${VTB:-120000} $K/run.sh $R/tests/recsc.src.js $D $P > $D/log.txt 2>&1
python3 -c "
import sys,html;s=open(sys.argv[1]).read();i=s.rfind('<pre id=\"__tab\">');open(sys.argv[2],'w').write(html.unescape(s[i+16:s.index('</pre>',i)]) if i>=0 else '{}')" $D/out.html $R/runs/rec-sc-$1.json
rm -f $D/page.html $D/out.html; cut -c1-600 $D/log.txt
