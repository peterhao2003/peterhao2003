#!/bin/bash
# mk.sh <name> <page.html> <prelude js> : writes films/<name>.js (prelude + f.js) and films <name>.png
D=/private/tmp/claude-501/-Users-grasstouch/8b175d70-cd6f-41ce-a8a2-155a1ae45c2f/scratchpad/KIT/work/axe-fin/films
K=/private/tmp/claude-501/-Users-grasstouch/8b175d70-cd6f-41ce-a8a2-155a1ae45c2f/scratchpad/KIT
{ echo "$3"; cat $D/f.js; } > $D/$1.js
$K/film.sh $D/$1.js $D/$1.png "$2"
