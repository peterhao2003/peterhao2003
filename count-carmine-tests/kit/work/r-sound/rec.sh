#!/bin/bash
# rec.sh <weapon> '<list json>' <seed> <tag> [page]: records sfx while the bot plays; JSON to runs/rec-<tag>.json
R=/private/tmp/claude-501/-Users-grasstouch/8b175d70-cd6f-41ce-a8a2-155a1ae45c2f/scratchpad/KIT/work/r-sound;K=$R/../..
P=${5:-$K/base.html};D=$R/runs/rec-$4;mkdir -p $D
python3 -c "
import sys;s=open(sys.argv[1]).read().replace('__W__',sys.argv[2]).replace('__LIST__',sys.argv[3]).replace('__SEED__',sys.argv[4]);open(sys.argv[5],'w').write(s)" $R/tests/rec.src.js "$1" "$2" "$3" $D/t.js
VTB=${VTB:-120000} $K/run.sh $D/t.js $D $P > $D/log.txt 2>&1
python3 -c "
import sys,html;s=open(sys.argv[1]).read();i=s.rfind('<pre id=\"__tab\">');open(sys.argv[2],'w').write(html.unescape(s[i+16:s.index('</pre>',i)]) if i>=0 else '{}')" $D/out.html $R/runs/rec-$4.json
rm -f $D/page.html $D/out.html; cut -c1-400 $D/log.txt
