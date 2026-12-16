#!/bin/bash
# pr: probe A B: renders loud recipes A..B of the probe list 5 times each on page.html -> runs/pA.log (table)
W=/private/tmp/claude-501/-Users-grasstouch/8b175d70-cd6f-41ce-a8a2-155a1ae45c2f/scratchpad/KIT/work/p-race-blood-sound;K=$W/../..;A=$1;B=$2
sed -e "s/__A__/$A/g" -e "s/__B__/$B/g" $W/tests/probe.src.js > $W/tests/p-$A.js
VTB=60000 $K/run.sh $W/tests/p-$A.js $W/runs/p$A $W/page.html > $W/runs/p$A.log 2>&1
python3 -c "
import re,sys,html;s=open(sys.argv[1]).read();m=re.findall(r'<pre id=\"__tab\">(.*?)</pre>',s,re.S);print(html.unescape(m[-1]) if m else 'no table')" $W/runs/p$A/out.html >> $W/runs/p$A.log
