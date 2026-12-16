#!/bin/bash
# $1 = "feature|testfile"
K=/Users/grasstouch/Projects/count-carmine-tests/kit; M=$K/work/merge150; k="${1%%|*}"; f="${1#*|}"; n="$k--$(basename "$f" .js)"
VTB=400000 "$K/run.sh" "$f" "$M/ft/o-$n" "$M/merged.html" > "$M/ft/$n.log" 2>&1
