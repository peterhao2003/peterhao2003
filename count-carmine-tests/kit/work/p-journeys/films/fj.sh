#!/bin/bash
# fj.sh <name> '<json config>'  -> films/<name>.png
D=/private/tmp/claude-501/-Users-grasstouch/8b175d70-cd6f-41ce-a8a2-155a1ae45c2f/scratchpad/KIT
F=$D/work/p-journeys/films; PG="${PAGE:-$D/base.html}"
{ echo "window.C=$2;"; cat $F/fj-body.js; } > $F/_$1.js
VTB=${VTB:-30000} $D/film.sh $F/_$1.js $F/$1.png "$PG"
