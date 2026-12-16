N=/private/tmp/claude-501/-Users-grasstouch/8b175d70-cd6f-41ce-a8a2-155a1ae45c2f/scratchpad; T=$N/J/t; P=3999
CHROME="/Applications/Google Chrome.app/Contents/MacOS/Google Chrome"
PORT=$P CC_SAVES="/Users/grasstouch/Projects/count-carmine-saves-preview" python3 -I "$T/game/server.py" & SRV=$!
for _ in $(seq 1 40); do curl -s --max-time 1 -o /dev/null http://127.0.0.1:$P/__save/info && break; sleep 0.1; done
"$CHROME" --headless=new --no-first-run --disable-gpu --hide-scrollbars --user-data-dir="$T/prof/S" --window-size=1280,800 --virtual-time-budget=20000 --screenshot="$N/J/savetab.png" "http://localhost:$P/?s=shot" >/dev/null 2>&1
kill $SRV
