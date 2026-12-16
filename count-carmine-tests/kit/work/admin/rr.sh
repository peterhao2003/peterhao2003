#!/bin/bash
# rr.sh <test.js> <dir> <page> : run.sh, retried up to 3 times when Chrome gives no result (machine under load)
K=/private/tmp/claude-501/-Users-grasstouch/8b175d70-cd6f-41ce-a8a2-155a1ae45c2f/scratchpad/KIT
for i in 1 2 3; do o=$(VTB=${VTB:-900000} "$K/run.sh" "$1" "$2" "$3" 2>&1); echo "$o" | grep -q 'NO RESULT' || break; sleep 5; done; echo "$o"
