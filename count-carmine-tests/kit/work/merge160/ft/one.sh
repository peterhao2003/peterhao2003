#!/bin/bash
K=/Users/grasstouch/Projects/count-carmine-tests/kit; M=$K/work/merge160; k="${1%%|*}"; f="${1#*|}"; n="$k--$(basename "$f" .js)"
VTB=300000 "$K/run.sh" "$f" "$M/ft/o-$n" "$M/final.html" > "$M/ft/$n.log" 2>&1
