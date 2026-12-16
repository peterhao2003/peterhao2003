#!/bin/bash
# usage: suite-run.sh <page.html> [out-dir]   runs every test of suite/ on the page, 8 at a time; one line per test: name ok/FAIL counts
B=/private/tmp/claude-501/-Users-grasstouch/8b175d70-cd6f-41ce-a8a2-155a1ae45c2f/scratchpad/KIT
P="$1"; O="${2:-$(mktemp -d "${TMPDIR:-/tmp}/suite.XXXXXX")}"; [ -f "$P" ] || { echo "usage: suite-run.sh page.html [out-dir]"; exit 2; }
mkdir -p "$O"
ls "$B"/suite/*.js | xargs -P 8 -I{} sh -c 'n=$(basename "$1" .js); VTB=900000 "$2/run.sh" "$1" "$3/$n" "$4" > "$3/$n.log" 2>&1' _ {} "$B" "$O" "$P"
bad=0; for t in "$B"/suite/*.js; do n=$(basename "$t" .js); ok=$(grep -c '^ok' "$O/$n.log"); f=$(grep -c '^FAIL' "$O/$n.log"); e=$(grep -cE 'NO RESULT|page errors' "$O/$n.log")
  printf '%-22s ok=%-3s FAIL=%-2s %s\n' "$n" "$ok" "$f" "$([ "$e" -gt 0 ] && grep -hE 'NO RESULT|page errors' "$O/$n.log" | cut -c1-90)"; [ "$f" -gt 0 ] || [ "$e" -gt 0 ] && bad=$((bad+1)); done
echo "tests with a FAIL or an error: $bad (logs in $O)"; grep -H '^FAIL' "$O"/*.log | sed 's#.*/##' | cut -c1-200
