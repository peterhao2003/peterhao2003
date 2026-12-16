#!/bin/bash
# fl.sh <name> [page]: films/<name>.js after common.js -> films/<name>.png
W=/private/tmp/claude-501/-Users-grasstouch/8b175d70-cd6f-41ce-a8a2-155a1ae45c2f/scratchpad/KIT/work/p-race-blood-sound
cat $W/films/common.js $W/films/$1.js > $W/films/_$1.js
VTB=${VTB:-40000} $W/../../film.sh $W/films/_$1.js $W/films/$1.png ${2:-$W/../../base.html}
