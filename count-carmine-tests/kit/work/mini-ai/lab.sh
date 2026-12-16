#!/bin/bash
# usage: lab.sh <pol> <base|page> <T> [d] [low]  -> runs the lab, writes lab-<pol>-<page>[-low].txt
D=/private/tmp/claude-501/-Users-grasstouch/8b175d70-cd6f-41ce-a8a2-155a1ae45c2f/scratchpad/KIT/work/mini-ai; cd $D
pg=$D/page.html; [ "$2" = base ] && pg=$D/../../base.html
tag=$1-$2${5:+-low}
./mk.sh lab-body.js t-lab-$tag.js "window.__LAB={pol:'$1',T:$3,d:${4:-1},low:${5:-0},bosses:['warlord','archmage','golem','necro','duelist','champion']};"
VTB=300000 ../../run.sh t-lab-$tag.js $D/r-$tag $pg > /dev/null 2>&1; python3 rd.py r-$tag > lab-$tag.txt
