#!/bin/bash
# runs one suite test on page.html: one.sh <name>
W=/private/tmp/claude-501/-Users-grasstouch/8b175d70-cd6f-41ce-a8a2-155a1ae45c2f/scratchpad/KIT/work/wire-world; K=$W/../..
VTB=900000 $K/run.sh $K/suite/$1.js $W/s2/$1 ${2:-$W/page.html} > $W/s2/$1.log 2>&1
