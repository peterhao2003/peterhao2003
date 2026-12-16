#!/bin/bash
# one.sh <name> '<json>' -> films/<name>.png (full-size frames)
D=/private/tmp/claude-501/-Users-grasstouch/8b175d70-cd6f-41ce-a8a2-155a1ae45c2f/scratchpad/KIT; F=$D/work/p-journeys/films
{ echo "window.C=$2;"; cat $F/one.js; } > $F/_$1.js; VTB=${VTB:-30000} $D/film.sh $F/_$1.js $F/$1.png "${PAGE:-$D/work/p-journeys/page.html}"
