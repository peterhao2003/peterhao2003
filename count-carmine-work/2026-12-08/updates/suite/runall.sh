#!/bin/bash
# usage: runall.sh page.html outdir : runs every test in tests/ against the page, all at once; prints a summary per test
S="$(cd "$(dirname "$0")" && pwd)"; PAGE="$1"; O="$2"; RUN=/var/folders/8k/20k8cg2x6nd8js02p91mk62h0000gn/T/cc-journeys.kTpj8ze0Gb/kit/run.sh
mkdir -p "$O"
for t in "$S"/tests/*.js; do n=$(basename "$t" .js); ( VTB=${VTB:-90000} "$RUN" "$t" "$O/$n" "$PAGE" > "$O/$n.log" 2>&1 ) & done; wait
for t in "$S"/tests/*.js; do n=$(basename "$t" .js); ok=$(grep -c '^ok' "$O/$n.log"); bad=$(grep -cE '^FAIL|NO RESULT|page errors' "$O/$n.log"); printf '%-28s ok %3s  problems %s\n' "$n" "$ok" "$bad"; done
