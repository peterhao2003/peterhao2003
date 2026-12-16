#!/bin/bash
# end-to-end test of server.py + the game, on a spare port with a temporary saves folder
N=/private/tmp/claude-501/-Users-grasstouch/8b175d70-cd6f-41ce-a8a2-155a1ae45c2f/scratchpad
J=$N/J; T=$J/t; P=3999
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
for st in json.loads(base64.b64decode(m.group(1)))['steps']:
    print('  ok  ' if st['ok'] else '  FAIL', st['name'], '' if st['ok'] else json.dumps(st.get('info'))[:400])
EOF
}
echo "== game through the helper"
run fresh A
run restore B
run delete B
run afterdelete B
echo "  files:" $(cd "$T/saves" && ls; ls old)
rm -f "$T/saves/save1.json"; run nofile B
cp "$T/saves/save1.json" "$T/keep.json"; echo 'not json{' > "$T/saves/save1.json"; run broken C
[ "$(cat "$T/saves/save1.json")" = 'not json{' ] && echo "  ok   the broken file is byte-for-byte untouched" || echo "  FAIL broken file changed"
cp "$T/keep.json" "$T/saves/save1.json"

echo "== the helper on its own"
H="http://127.0.0.1:$P"; OK="http://127.0.0.1:$P"; GOOD='{"v":1,"save":{"mat":{"iron":1,"wood":1}},"run":null,"rt":0}'
chk(){ local want=$1 name=$2; shift 2; local got; got=$(curl -s --path-as-is -o /dev/null -w '%{http_code}' --max-time 5 "$@"); [ "$got" = "$want" ] && echo "  ok   $name ($got)" || echo "  FAIL $name: got $got, wanted $want"; }
chk 200 "write from the game's own page" -X PUT -H "Origin: $OK" -H 'Content-Type: application/json' --data "$GOOD" $H/__save/3
chk 200 "read it back" $H/__save/3
chk 403 "write with no Origin" -X PUT -H 'Content-Type: application/json' --data "$GOOD" $H/__save/3
chk 403 "write from another website" -X PUT -H 'Origin: http://evil.example' -H 'Content-Type: application/json' --data "$GOOD" $H/__save/3
chk 403 "read under a foreign host name" -H 'Host: evil.example' $H/__save/3
chk 403 "delete from another website" -X DELETE -H 'Origin: http://evil.example' $H/__save/3
chk 415 "write that is not marked JSON" -X PUT -H "Origin: $OK" -H 'Content-Type: text/plain' --data "$GOOD" $H/__save/3
chk 400 "broken JSON" -X PUT -H "Origin: $OK" -H 'Content-Type: application/json' --data '{oops' $H/__save/3
chk 400 "JSON that is not a save" -X PUT -H "Origin: $OK" -H 'Content-Type: application/json' --data '[1,2]' $H/__save/3
head -c 2000000 /dev/zero | tr '\0' 'a' > "$T/big"
chk 413 "oversized write" -X PUT -H "Origin: $OK" -H 'Content-Type: application/json' -H 'Expect:' --data-binary @"$T/big" $H/__save/3
chk 404 "slot 5" -X PUT -H "Origin: $OK" -H 'Content-Type: application/json' --data "$GOOD" $H/__save/5
chk 404 "path tricks" -X PUT -H "Origin: $OK" -H 'Content-Type: application/json' --data "$GOOD" "$H/__save/../1"
chk 404 "the program itself is not served" $H/server.py
chk 404 "nor the git folder" $H/.git/config
chk 404 "nor files above the folder" "$H/../../etc/hosts"
chk 501 "no cross-site permission is ever granted" -X OPTIONS -H 'Origin: http://evil.example' $H/__save/3
chk 200 "the game page" $H/
echo "  listening on: $(lsof -nP -iTCP:$P -sTCP:LISTEN | awk '/LISTEN/{print $9}')"
