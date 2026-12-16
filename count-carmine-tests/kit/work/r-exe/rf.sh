#!/bin/bash
# usage: rf.sh name 'js body' [page]  -> f/name.js (common.js + body) and f/name.png
R=/private/tmp/claude-501/-Users-grasstouch/8b175d70-cd6f-41ce-a8a2-155a1ae45c2f/scratchpad/KIT/work/r-exe
K=/private/tmp/claude-501/-Users-grasstouch/8b175d70-cd6f-41ce-a8a2-155a1ae45c2f/scratchpad/KIT
cat $R/f/common.js > $R/f/$1.js; printf '%s\n' "$2" >> $R/f/$1.js
VTB=${VTB:-30000} $K/film.sh $R/f/$1.js $R/f/$1.png ${3:-$K/base.html}
