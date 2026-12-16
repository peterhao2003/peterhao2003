#!/bin/bash
# pr: renders recipes A..B of SFX (one browser run) and appends the table: rtab.sh A B [page]
W=/private/tmp/claude-501/-Users-grasstouch/8b175d70-cd6f-41ce-a8a2-155a1ae45c2f/scratchpad/KIT/work/p-race-blood-sound;K=$W/../..;A=$1;B=$2;PG=${3:-$K/base.html}
sed -e "s/__A__/$A/g" -e "s/__B__/$B/g" $W/tests/render.src.js > $W/tests/r-$A.js
VTB=60000 $K/run.sh $W/tests/r-$A.js $W/runs/r$A $PG > $W/runs/r$A.log 2>&1
python3 -c "
import re,sys,html;s=open(sys.argv[1]).read();m=re.findall(r'<pre id=\"__tab\">(.*?)</pre>',s,re.S);print(html.unescape(m[-1]) if m else 'no table')" $W/runs/r$A/out.html >> $W/runs/r$A.log
