# Turns the replayed K/e2e.sh (old folders, ports 3991-3997) into the runnable e2e.sh of this folder.
# Only places, ports and the final count change; every check line stays as it was replayed.
import sys,re
src,dst=sys.argv[1:3]
s=open(src,encoding='utf-8').read()
def rep(a,b,n=1):
    global s
    assert s.count(a)==n,(s.count(a),a[:70]);s=s.replace(a,b)
KIT='/private/tmp/claude-501/-Users-grasstouch/8b175d70-cd6f-41ce-a8a2-155a1ae45c2f/scratchpad/KIT'
# 1. head: where things are, the game page as the first argument, seven spare ports from 5400-5499
rep('''#!/bin/bash
# end-to-end test of server.py + the game, on a spare port with a temporary saves folder
N=/private/tmp/claude-501/-Users-grasstouch/8b175d70-cd6f-41ce-a8a2-155a1ae45c2f/scratchpad
J=$N/K; T=$J/t; P=3997
''','''#!/bin/bash
# end-to-end test of server.py + the game, on spare ports (5400-5499) with temporary save folders
# usage: bash e2e.sh <game page.html>      (for example the kit's live140.html)
# Prints one "ok" or "FAIL" line per check and a final count (84 checks); the same lines are kept in last-run.log.
# Everything it makes is inside t/ next to this file (rebuilt by every run). It never opens a browser window:
# Chrome runs headless with its own temporary profiles, and the launcher gets a stand-in "open" command.
KIT=%s
HERE=$KIT/work/rec-e2e           # this folder: e2e.js (the in-page half) and server-1.3.0.py (the old helper, for one launcher check)
GAME="$1"; T=$HERE/t; LOG=$HERE/last-run.log
[ -f "$GAME" ] || { echo "usage: bash e2e.sh <game page.html>"; exit 2; }
case "$GAME" in /*) ;; *) GAME="$PWD/$GAME";; esac
# seven ports in a row. E2E_PORT_BASE=<first port> picks them by hand; otherwise the first free block is used
free7(){ local p; for p in 0 1 2 3 4 5 6; do lsof -nP -iTCP:$(($1+p)) -sTCP:LISTEN >/dev/null 2>&1 && return 1; done; return 0; }
B=${E2E_PORT_BASE:-}
if [ -z "$B" ]; then for c in 5471 5481 5491 5461 5451 5441 5431 5421 5411 5401; do free7 $c && { B=$c; break; }; done; fi
[ -n "$B" ] && [ "$B" -ge 5400 ] && [ "$B" -le 5493 ] || { echo "no free block of seven ports in 5400-5499 (E2E_PORT_BASE must be 5400 to 5493)"; exit 1; }
free7 $B || { echo "ports $B to $((B+6)) are not all free"; exit 1; }
Q1=$B; Q2=$((B+1)); Q3=$((B+2)); Q4=$((B+3)); Q5=$((B+4)); Q6=$((B+5)); P=$((B+6))

main(){
'''%KIT)
# 2. files that used to lie in K/: the helper and the launcher come from the kit, the game page is the argument
rep('cp "$J/server.py" "$T/game/server.py"','cp "$KIT/server.py" "$T/game/server.py"')
rep('python3 -I - "$J/work.html" "$J/e2e.js" "$T/game/index.html"','python3 -I - "$GAME" "$HERE/e2e.js" "$T/game/index.html"')
rep('cp "$J/start-game.command" "$T/lonely/"','cp "$KIT/start-game.command" "$T/lonely/"')
rep('cp "$J/start-game.command" "$J/server.py" "$J/work.html" "$T/l/count-carmine/"; mv "$T/l/count-carmine/work.html" "$T/l/count-carmine/index.html"',
    'cp "$KIT/start-game.command" "$KIT/server.py" "$T/l/count-carmine/"; cp "$GAME" "$T/l/count-carmine/index.html"')
# 3. the helper of version 1.3.0 used to be read from the game's git history; a copy of it is kept next to this file
rep('git -C /Users/grasstouch/Projects/count-carmine show v1.3.0:server.py > "$T/v130/server.py"; cp "$J/work.html" "$T/v130/index.html"',
    'cp "$HERE/server-1.3.0.py" "$T/v130/server.py"; cp "$GAME" "$T/v130/index.html"')
# 4. the one launcher start that really starts server.py without naming its save folder: name it (the same folder as its default)
rep('( cd "$T/l/count-carmine" && PATH="$T/fakebin:$PATH" PORT=3993 exec ./start-game.command > "$T/l/run1.log" 2>&1 )',
    '( cd "$T/l/count-carmine" && CC_SAVES="$T/l/count-carmine-saves" PATH="$T/fakebin:$PATH" PORT=3993 exec ./start-game.command > "$T/l/run1.log" 2>&1 )')
# 5. ports
rep('for p in 3991 3992 3993 3994 3995 3996 3997; do','for p in $Q1 $Q2 $Q3 $Q4 $Q5 $Q6 $P; do')
for old,new,n in (('3996','$Q6',1),('3995','$Q5',2),('3994','$Q4',1),('3993','$Q3',3),('3992','$Q2',3),('3991','$Q1',2)):
    rep(old,new,n)
assert not re.search(r'39\d\d|3400|3000|/Users/|\$J\b|\$N\b',s),re.search(r'39\d\d|3400|3000|/Users/|\$J\b|\$N\b',s)
# 6. the end: the checks run with their output in last-run.log (shown as it grows), then the count
s=s.rstrip('\n')+'''
}

: > "$LOG"; tail -f "$LOG" & TAILP=$!
( main ) >> "$LOG" 2>&1
sleep 1; kill $TAILP 2>/dev/null; wait $TAILP 2>/dev/null
OKN=$(grep -c '^  ok ' "$LOG"); BAD=$(grep -c '^  FAIL \\| NO RESULT$' "$LOG")
echo "== result: $OKN ok, $BAD FAIL   (84 checks; a NO RESULT line counts as one FAIL and hides the checks of its scenario)"
[ "$BAD" -eq 0 ] && [ "$OKN" -eq 84 ]
'''
open(dst,'w',encoding='utf-8').write(s)
print('e2e.sh written')
