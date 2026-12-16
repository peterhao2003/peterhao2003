#!/bin/bash
# fl.sh <name> '<js prefix>'  -> films/<name>.png
D=/private/tmp/claude-501/-Users-grasstouch/8b175d70-cd6f-41ce-a8a2-155a1ae45c2f/scratchpad/KIT/work/w2-jn-b
echo "$2" > $D/films/$1.js; cat $D/films/body.js >> $D/films/$1.js
VTB=${VTB:-30000} $D/../../film.sh $D/films/$1.js $D/films/$1.png $D/page.html
