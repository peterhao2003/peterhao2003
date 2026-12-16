#!/bin/bash
K=/private/tmp/claude-501/-Users-grasstouch/8b175d70-cd6f-41ce-a8a2-155a1ae45c2f/scratchpad/KIT; W=/private/tmp/claude-501/-Users-grasstouch/8b175d70-cd6f-41ce-a8a2-155a1ae45c2f/scratchpad/KIT/work/r-bugs
for t in blood/bd-rules.js p-race-blood-sound/tests/pr-fish.js p-race-blood-sound/tests/pr-float.js p-race-blood-sound/tests/pr-blood.js p-water-trident/pw-play.js trident/t-soak.js; do n=$(basename $t .js); $K/run.sh $K/work/$t $W/runs/p-$n $W/page.html > $W/runs/p-$n.txt 2>&1; done; echo done > $W/runs/pb2.done
