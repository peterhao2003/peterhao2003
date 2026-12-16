#!/bin/bash
# usage: run.sh <scenario.js> <out.png> [page.html] [w h] : lib.js + the scenario, through the shared shot.sh
D="$(cd "$(dirname "$0")" && pwd)"; S="$1"; O="$2"; PG="${3:-$D/../anim.html}"
mkdir -p "$D/.tmp"; T="$D/.tmp/$(basename "$S")"; cat "$D/lib.js" "$S" > "$T"
/var/folders/8k/20k8cg2x6nd8js02p91mk62h0000gn/T/cc-journeys.kTpj8ze0Gb/kit/shot.sh "$T" "$O" "$PG" ${4:-1200} ${5:-1400}
