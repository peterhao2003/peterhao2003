#!/bin/bash
# usage: tr-one.sh "<section prefix>" [page]: runs only the sections of t-trident.js whose name starts with the prefix
W=/private/tmp/claude-501/-Users-grasstouch/8b175d70-cd6f-41ce-a8a2-155a1ae45c2f/scratchpad/KIT/work/trident
K=/private/tmp/claude-501/-Users-grasstouch/8b175d70-cd6f-41ce-a8a2-155a1ae45c2f/scratchpad/KIT
n=$(echo "$1" | tr -c 'a-z0-9' '_'); mkdir -p $W/t/one
printf 'window.__trOnly=%s;\n' "'$1'" > $W/t/one/$n.js; cat $W/t-trident.js >> $W/t/one/$n.js
cd $K && VTB=${VTB:-30000} ./run.sh $W/t/one/$n.js $W/t/one/$n ${2:-$W/page.html}
