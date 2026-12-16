#!/bin/bash
# runs every suite test on page.html in two lanes (lane $1 of 2), each test retried when Chrome gives no result; logs in suite-out2/
A=/private/tmp/claude-501/-Users-grasstouch/8b175d70-cd6f-41ce-a8a2-155a1ae45c2f/scratchpad/KIT/work/admin;K=$A/../..;O=$A/suite-out2;mkdir -p $O
i=0;for t in $(ls $K/suite/*.js); do i=$((i+1)); [ $((i%2)) -eq $1 ] || continue; n=$(basename $t .js)
 $A/rr.sh $t $O/$n $A/page.html > $O/$n.log 2>&1; echo "$n ok=$(grep -c '^ok' $O/$n.log) FAIL=$(grep -c '^FAIL' $O/$n.log) $(grep -E 'NO RESULT|page errors' $O/$n.log|head -1|cut -c1-120)"; done
