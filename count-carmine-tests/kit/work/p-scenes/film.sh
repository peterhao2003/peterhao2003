#!/bin/bash
# usage: film.sh <film.js> <out.png> '<json options>' [page.html]: runs the kit's film.sh with window.__o set
K=/private/tmp/claude-501/-Users-grasstouch/8b175d70-cd6f-41ce-a8a2-155a1ae45c2f/scratchpad/KIT
F=$(mktemp "${TMPDIR:-/tmp}/psf.XXXXXX"); { echo "window.__o=$3;"; cat "$1"; } > "$F"
VTB=${VTB:-30000} $K/film.sh "$F" "$2" "${4:-$K/base.html}"; rm -f "$F"
