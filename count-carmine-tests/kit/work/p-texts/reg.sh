#!/bin/bash
# regression tests on page.html, two at a time
K=/private/tmp/claude-501/-Users-grasstouch/8b175d70-cd6f-41ce-a8a2-155a1ae45c2f/scratchpad/KIT; W=/private/tmp/claude-501/-Users-grasstouch/8b175d70-cd6f-41ce-a8a2-155a1ae45c2f/scratchpad/KIT/work/p-texts; P=$W/page.html; R=$W/runs/reg; mkdir -p $R; rm -f $R/DONE
t(){ n=$(basename $1 .js); cd $K; ./run.sh $1 $R/$n-$2 $3 > $R/$n-$2.log 2>&1; }
t $K/work/blood/bd-rules.js page $P & t $K/work/race/tests/fi-race.js page $P; wait
t $K/work/water/t-world.js page $P & t $K/work/water/t-hero.js page $P; wait
t $K/work/sound/tests/sound-engine.js page $P & t $K/work/p-race-blood-sound/tests/pr-fish.js page $P; wait
t $K/work/p-water-trident/pw-tri.js page $P & t $K/work/p-water-trident/pw-owner.js page $P; wait
t $K/suite/bug-texts-1.js page $P & t $K/suite/bug-texts-2.js page $P; wait
t $W/tests/pt-texts.js page $P & t $W/tests/evgoals.js page $P; wait
t $K/work/trident/t-trident.js page $P & t $K/work/w2-ai/tests/ai2-rules.js page $P; wait
t $K/work/p-journeys/tests/pj-card.js page $P & t $K/smoke.js page $P; wait
echo done > $R/DONE
