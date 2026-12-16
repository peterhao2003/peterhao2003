#!/bin/bash
# usage: fl.sh <name>  : films/<name>.js preceded by hires.js and film-common.js -> films/<name>.png, filmed on page.html
R=/private/tmp/claude-501/-Users-grasstouch/8b175d70-cd6f-41ce-a8a2-155a1ae45c2f/scratchpad/KIT/work/race
cat $R/films/hires.js $R/film-common.js $R/films/$1.js > $R/films/_$1.js
VTB=${VTB:-40000} $R/../../film.sh $R/films/_$1.js $R/films/$1.png ${2:-$R/page.html}
