#!/bin/bash
# end-to-end test of server.py + the game, on a spare port with a temporary saves folder
N=/var/folders/8k/20k8cg2x6nd8js02p91mk62h0000gn/T/cc-seal.vJ3CiTaYKf
J=/var/folders/8k/20k8cg2x6nd8js02p91mk62h0000gn/T/cc-seal.vJ3CiTaYKf/e2e; T=$J/t; P=3987
CHROME="/Applications/Google Chrome.app/Contents/MacOS/Google Chrome"
rm -rf "$T"; mkdir -p "$T/game" "$T/prof"
cp "$J/server.py" "$T/game/server.py"
python3 -I - "$J/work.html" "$J/e2e.js" "$T/game/index.html" <<'EOF'
import re,sys
g=open(sys.argv[1],encoding='utf-8').read();h=open(sys.argv[2],encoding='utf-8').read()
g=re.sub(r'<link[^>]*fonts\.googleapis\.com[^>]*>','',g)
assert '</body>' in g
open(sys.argv[3],'w',encoding='utf-8').write(g.replace('</body>','<script>'+h+'</script></body>',1))
EOF
if lsof -nP -iTCP:$P -sTCP:LISTEN >/dev/null 2>&1; then echo "port $P is busy"; exit 1; fi
PORT=$P CC_SAVES="$T/saves" python3 -I "$T/game/server.py" & SRV=$!
trap 'kill $SRV 2>/dev/null' EXIT
for _ in $(seq 1 40); do curl -s --max-time 1 -o /dev/null http://127.0.0.1:$P/__save/info && break; sleep 0.1; done

run(){ # scenario profile
  "$CHROME" --headless=new --no-first-run --disable-gpu --user-data-dir="$T/prof/$2" --virtual-time-budget=60000 --dump-dom "http://localhost:$P/?s=$1" 2>/dev/null > "$T/$1.html"
  python3 -I - "$T/$1.html" "$1" <<'EOF'
import re,sys,json,base64
m=re.search(r'<pre id="__t">B64\[([A-Za-z0-9+/=]+)\]',open(sys.argv[1],encoding='utf-8').read())
if not m: print(' ',sys.argv[2],'NO RESULT');sys.exit()
o=json.loads(base64.b64decode(m.group(1)))
if o.get("dbg"):print("  DBG",json.dumps(o["dbg"]))
for st in o["steps"]:
    print('  ok  ' if st['ok'] else '  FAIL', st['name'], '' if st['ok'] else json.dumps(st.get('info'))[:400])
EOF
}
echo "== game through the helper"
run fresh A
run restore B
run delete B
run afterdelete B
run lostdelete B
run lostdelete2 B
echo "  files:" $(cd "$T/saves" && ls; ls old)
rm -f "$T/saves/save1.json"; run nofile B
cp "$T/saves/save1.json" "$T/keep.json"; echo 'not json{' > "$T/saves/save1.json"; run broken C
[ "$(cat "$T/saves/save1.json")" = 'not json{' ] && echo "  ok   the broken file is byte-for-byte untouched" || echo "  FAIL broken file changed"
cp "$T/keep.json" "$T/saves/save1.json"
run tabs B
run keepdelete B
K3=$(grep -l '"storm"' "$T/saves/old/"save3-deleted-*.json 2>/dev/null | head -1)
[ -n "$K3" ] && echo "  ok   the deleted save's data is in old/ ($(basename "$K3"))" || echo "  FAIL no copy of the deleted save in old/"
[ -n "$K3" ] && cp "$K3" "$T/saves/save3.json"; run putback B
run newgame B
run newgame2 B
run preup B
run upgrade B
run pagehide B
run delopen B
run waittext B
run oldpage B
run qc B
python3 -I - "$T/saves/save1.json" <<'PY'
import json,sys
p=sys.argv[1];d=json.load(open(p));d['save']['mat']={'iron':2468,'wood':555};json.dump(d,open(p,'w'),indent=2)
PY
run qc2 B
run offdel B
run offdel2 B
run offdel3 B
python3 -I - "$T/saves/save1.json" <<'PY'
import json,sys
p=sys.argv[1];d=json.load(open(p));d['save']['mat']['iron']=4321;d['save']['perks']=[k for k in d['save']['perks'] if k!='glass'];json.dump(d,open(p,'w'),indent=2)
PY
run edit1 B
ls "$T/saves/old" | grep -q '^save1-changed-' && echo "  ok   when the game later writes over a hand-changed file, the server keeps that version in old/" || echo "  FAIL no changed- copy in old/"
python3 -I - "$T/saves/save4.json" <<'PY'
import json,sys
p=sys.argv[1];d=json.load(open(p));d['save']['perks']=['storm'];d['save']['pl']={'storm':1};json.dump(d,open(p,'w'),indent=2)
PY
run edit4 B
run x1 X
run bdel4 B
run x2 X
run b4 B
python3 -I - "$T/saves/save1.json" <<'PY2'
import json,sys
p=sys.argv[1];d=json.load(open(p));print("  (save1 has a seal before the edit:", bool(d.get("seal")),")");d['save']['mat']['iron']=7777;json.dump(d,open(p,'w'),indent=2)
PY2
run tamperE E
ls "$T/saves/old" | grep -q '^save1-changed-' && echo "  ok   the hand-changed file is kept in old/" || echo "  FAIL no changed- copy"
run old140a D
run old140b D
run codes D
curl -s -o /dev/null -X DELETE -H "Origin: http://localhost:$P" -H "X-CC-Game: 2" http://localhost:$P/__save/4   # leave slot 4 deleted, as the helper checks below expect

echo "== the helper on its own"
H="http://127.0.0.1:$P"; OK="http://127.0.0.1:$P"; GOOD='{"v":1,"save":{"mat":{"iron":1,"wood":1}},"run":null,"rt":0}'
chk(){ local want=$1 name=$2; shift 2; local got; got=$(curl -s --path-as-is -o /dev/null -w '%{http_code}' --max-time 5 "$@"); case "|$want|" in *"|$got|"*) echo "  ok   $name ($got)";; *) echo "  FAIL $name: got $got, wanted $want";; esac; }
chk 200 "write from the game's own page" -X PUT -H "Origin: $OK" -H "X-CC-Game: 2" -H 'Content-Type: application/json' --data "$GOOD" $H/__save/3
chk 200 "read it back" $H/__save/3
chk 412 "a game page from before 1.3.1 may not write" -X PUT -H "Origin: $OK" -H 'Content-Type: application/json' --data "$GOOD" $H/__save/3
chk 403 "write with no Origin" -X PUT -H 'Content-Type: application/json' --data "$GOOD" $H/__save/3
chk 403 "write from another website" -X PUT -H 'Origin: http://evil.example' -H 'Content-Type: application/json' --data "$GOOD" $H/__save/3
chk 403 "read under a foreign host name" -H 'Host: evil.example' $H/__save/3
chk 403 "delete from another website" -X DELETE -H 'Origin: http://evil.example' $H/__save/3
chk 415 "write that is not marked JSON" -X PUT -H "Origin: $OK" -H "X-CC-Game: 2" -H 'Content-Type: text/plain' --data "$GOOD" $H/__save/3
chk 400 "broken JSON" -X PUT -H "Origin: $OK" -H "X-CC-Game: 2" -H 'Content-Type: application/json' --data '{oops' $H/__save/3
chk 400 "JSON that is not a save" -X PUT -H "Origin: $OK" -H "X-CC-Game: 2" -H 'Content-Type: application/json' --data '[1,2]' $H/__save/3
head -c 2000000 /dev/zero | tr '\0' 'a' > "$T/big"
chk '413|000' "oversized write (refused; the server may close the connection while it is still being sent)" -X PUT -H "Origin: $OK" -H "X-CC-Game: 2" -H 'Content-Type: application/json' -H 'Expect:' --data-binary @"$T/big" $H/__save/3
chk 404 "slot 5" -X PUT -H "Origin: $OK" -H "X-CC-Game: 2" -H 'Content-Type: application/json' --data "$GOOD" $H/__save/5
chk 404 "path tricks" -X PUT -H "Origin: $OK" -H "X-CC-Game: 2" -H 'Content-Type: application/json' --data "$GOOD" "$H/__save/../1"
chk 404 "the program itself is not served" $H/server.py
chk 404 "nor the git folder" $H/.git/config
chk 404 "nor files above the folder" "$H/../../etc/hosts"
chk 501 "no cross-site permission is ever granted" -X OPTIONS -H 'Origin: http://evil.example' $H/__save/3
chk 302 "the game at 127.0.0.1 is sent to localhost (one address, one browser store)" $H/
chk 200 "the game page" http://localhost:$P/
curl -s -D - -o /dev/null http://localhost:$P/ | grep -qi "^x-frame-options: SAMEORIGIN" && echo "  ok   other websites may not frame the game" || echo "  FAIL no frame protection"
printf 'not json{' > "$T/saves/save2.json"; chk 409 "an unreadable file answers 409" $H/__save/2
python3 -c 'print("["*5000+"]"*5000)' > "$T/saves/save2.json"; chk 409 "a too deeply nested file answers 409 too" $H/__save/2
rm -f "$T/saves/save2.json"
chk 410 "an older copy of a deleted save cannot be written back" -X PUT -H "Origin: $OK" -H "X-CC-Game: 2" -H 'Content-Type: application/json' --data '{"v":1,"save":{"t":1000},"run":null,"rt":0}' $H/__save/4
chk 200 "a new game in that slot can" -X PUT -H "Origin: $OK" -H "X-CC-Game: 2" -H 'Content-Type: application/json' --data "{\"v\":1,\"save\":{\"t\":$(python3 -c 'import time;print(int(time.time()*1000)+5000)')},\"run\":null,\"rt\":0}" $H/__save/4
curl -s $H/__save/info | grep -q '"version": "1.3.1"' && echo "  ok   the server says its version" || echo "  FAIL no version"
ls "$T/saves"/*.tmp >/dev/null 2>&1 && echo "  FAIL leftover .tmp files" || echo "  ok   no leftover .tmp files"
chk 400 "deeply nested JSON is refused, not a crash" -X PUT -H "Origin: $OK" -H "X-CC-Game: 2" -H 'Content-Type: application/json' --data "$(python3 -c 'print("["*100000+"]"*100000)')" $H/__save/3
echo "  listening on: $(lsof -nP -iTCP:$P -sTCP:LISTEN | awk '/LISTEN/{print $9}')"
kill $SRV; wait $SRV 2>/dev/null

echo "== start-up checks (server and launcher)"
mkdir -p "$T/ro"; chmod 500 "$T/ro"
OUT=$(PORT=3996 CC_SAVES="$T/ro/saves" python3 -I "$T/game/server.py" 2>&1); RC=$?
chmod 700 "$T/ro"
[ $RC -ne 0 ] && echo "$OUT" | grep -q "cannot be written" && echo "  ok   a save folder that cannot be written stops the server with a clear message" || echo "  FAIL unwritable folder: rc=$RC $OUT"
mkdir -p "$T/nogame"; cp "$T/game/server.py" "$T/nogame/"; (PORT=3995 CC_SAVES="$T/ng-saves" python3 -I "$T/nogame/server.py" & echo $! > "$T/ng.pid"); sleep 1
curl -s http://localhost:3995/ | grep -q "index.html is missing" && echo "  ok   a missing game file gives an explanation, not an empty page" || echo "  FAIL missing index.html"
kill $(cat "$T/ng.pid")
mkdir -p "$T/fakebin" "$T/lonely"; printf '#!/bin/sh\necho "(would open $1)"\n' > "$T/fakebin/open"; chmod +x "$T/fakebin/open"
cp "$J/start-game.command" "$T/lonely/"; OUT=$(PATH="$T/fakebin:$PATH" PORT=3994 "$T/lonely/start-game.command" 2>&1)
echo "$OUT" | grep -q "must stay in the game folder" && echo "  ok   a launcher copied out of the folder says where it belongs" || echo "  FAIL lonely launcher: $OUT"
mkdir -p "$T/l/count-carmine"; cp "$J/start-game.command" "$J/server.py" "$J/work.html" "$T/l/count-carmine/"; mv "$T/l/count-carmine/work.html" "$T/l/count-carmine/index.html"
( cd "$T/l/count-carmine" && PATH="$T/fakebin:$PATH" PORT=3993 exec ./start-game.command > "$T/l/run1.log" 2>&1 ) & echo $! > "$T/l/pid"
for _ in $(seq 1 40); do grep -q "The game is open at" "$T/l/run1.log" 2>/dev/null && break; sleep 0.25; done
OUT2=$(cd "$T/l/count-carmine" && PATH="$T/fakebin:$PATH" PORT=3993 ./start-game.command 2>&1)
grep -q "The game is open at" "$T/l/run1.log" && [ -d "$T/l/count-carmine-saves" ] && echo "  ok   the launcher starts the game; saves go to count-carmine-saves next to the game folder" || echo "  FAIL launcher start: $(cat "$T/l/run1.log")"
echo "$OUT2" | grep -q "Its save files are in: .*/l/count-carmine-saves" && echo "  ok   a second double-click says it is already running and where the saves are" || echo "  FAIL already running: $OUT2"
kill -HUP $(cat "$T/l/pid"); sleep 1; lsof -nP -iTCP:3993 -sTCP:LISTEN >/dev/null && echo "  FAIL server left running" || echo "  ok   closing the launcher stops its server"
mkdir -p "$T/v130"; git -C /Users/grasstouch/Projects/count-carmine show v1.3.0:server.py > "$T/v130/server.py"; cp "$J/work.html" "$T/v130/index.html"
(CC_SAVES="$T/l/count-carmine-saves" PORT=3992 python3 -I "$T/v130/server.py" & echo $! > "$T/v130/pid"); sleep 1
( cd "$T/l/count-carmine" && CC_SAVES="$T/l/count-carmine-saves" PATH="$T/fakebin:$PATH" PORT=3992 exec ./start-game.command > "$T/l/run3.log" 2>&1 ) & echo $! > "$T/l/pid3"
for _ in $(seq 1 120); do grep -q "The game is open at" "$T/l/run3.log" 2>/dev/null && break; sleep 0.25; done
INFO3=$(curl -s http://localhost:3992/__save/info)
echo "$INFO3" | grep -q '"version": "1.3.1"' && echo "  ok   an older game server on the port is replaced by the new one" || echo "  FAIL old server not replaced: $INFO3"
kill -HUP $(cat "$T/l/pid3") 2>/dev/null; kill $(cat "$T/v130/pid") 2>/dev/null; sleep 1
(CC_SAVES="$T/elsewhere" PORT=3991 python3 -I "$T/game/server.py" & echo $! > "$T/else.pid"); sleep 1
OUT4=$(cd "$T/l/count-carmine" && PATH="$T/fakebin:$PATH" PORT=3991 ./start-game.command 2>&1); RC4=$?
[ $RC4 -ne 0 ] && echo "$OUT4" | grep -q "saves somewhere else" && ! echo "$OUT4" | grep -q "would open" && echo "  ok   another copy of the game on the port is reported, and the game is not opened" || echo "  FAIL other copy: rc=$RC4 $OUT4"
kill $(cat "$T/else.pid"); sleep 1
for p in 3991 3992 3993 3994 3995 3996 3997; do lsof -nP -iTCP:$p -sTCP:LISTEN >/dev/null && echo "  FAIL port $p still in use"; done
