#!/bin/bash
# runs the builders' sound tests on a page (default base.html), two at a time; results in runs/bt-<tag>/<name>.log
K=/private/tmp/claude-501/-Users-grasstouch/8b175d70-cd6f-41ce-a8a2-155a1ae45c2f/scratchpad/KIT;W=$K/work;R=$W/r-sound
P=${1:-$K/base.html};TAG=${2:-base};O=$R/runs/bt-$TAG;mkdir -p $O
L="sound/tests/sound-engine.js w2-sound/tests/sq-names.js wire-attack/t-sfx.js wire-bosses/sw4-sounds.js wire-foes/t-foes.js wire-hero/t-hero.js wire-shots/t-wire.js wire-ui/t-wire.js wire-world/sw5-sound.test.js"
i=0;for t in $L;do n=$(echo $t|tr '/' '_');(VTB=150000 $K/run.sh $W/$t $O/d-$n $P > $O/$n.log 2>&1; rm -f $O/d-$n/page.html; echo "$t: $(grep -c '^ok' $O/$n.log) ok, $(grep -c '^FAIL' $O/$n.log) FAIL $(grep -m1 'NO RESULT\|page errors' $O/$n.log|cut -c1-120)") & i=$((i+1)); [ $((i%2)) -eq 0 ] && wait; done; wait
