#!/bin/bash
# runs one render batch and prints its results and table (the last <pre id="__tab"> of the page)
W=$(cd "$(dirname "$0")" && pwd);K=$W/../..;i=$1
VTB=60000 $K/run.sh $W/tests/sq-render-$i.js $W/runs/r$i $W/page.html > $W/runs/r$i.log 2>&1
python3 -c "
import re,sys,html;s=open(sys.argv[1]).read();m=re.findall(r'<pre id=\"__tab\">(.*?)</pre>',s,re.S);print(html.unescape(m[-1]) if m else 'no table')" $W/runs/r$i/out.html >> $W/runs/r$i.log
