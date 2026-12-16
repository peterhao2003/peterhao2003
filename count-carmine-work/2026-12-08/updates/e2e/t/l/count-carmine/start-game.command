#!/bin/bash
# Double-click this file to start Count Carmine.
# It starts the game's own small web server (server.py), which only this Mac can reach,
# then opens the game in your web browser at http://localhost:3400
# The server also keeps each save as a JSON file in the folder next to the game folder:
# count-carmine-saves/ (save1.json to save4.json).
# (Saves made at the old address, localhost:3000, stay there; move them with the save code
#  in the camp's Save tab.)

cd "$(dirname "$0")" || exit 1
if [ ! -f server.py ]; then
  echo "This file must stay in the game folder, next to server.py and index.html."
  echo "It cannot find server.py in: $PWD"
  exit 1
fi
if [ ! -f index.html ]; then
  echo "The game file index.html is missing from: $PWD"
  echo "Ask Claude for help."
  exit 1
fi
PORT="${PORT:-3400}"
URL="http://localhost:$PORT"
MINE="${CC_SAVES:-$(dirname "$PWD")/count-carmine-saves}"
WANT=$(sed -n "s/^VERSION = '\([^']*\)'.*/\1/p" server.py)
field() { python3 -I -c 'import json,sys; print(json.load(sys.stdin).get(sys.argv[1],""))' "$1" 2>/dev/null; }
# the same folder? (also when it does not exist yet)
samedir() { [ "$1" -ef "$2" ] || [ "$(python3 -I -c 'import os,sys; print(os.path.realpath(sys.argv[1]))' "$1")" = "$(python3 -I -c 'import os,sys; print(os.path.realpath(sys.argv[1]))' "$2")" ]; }
# is version $1 older than $2? (no version counts as older)
older() { [ -z "$1" ] || python3 -I -c 'import sys; f=lambda v: [int(x) for x in v.split(".") if x.isdigit()]; sys.exit(0 if f(sys.argv[1]) < f(sys.argv[2]) else 1)' "$1" "$2"; }
elsewhere() {
  echo "Another copy of the game is already running on port $PORT, and it saves somewhere else:"
  echo "  $1"
  echo "This copy saves in:"
  echo "  $MINE"
  echo "The game was not opened. Close the window that started the other copy"
  echo "(or ask Claude to stop it), then double-click this file again."
}

if lsof -nP -iTCP:"$PORT" -sTCP:LISTEN >/dev/null 2>&1; then
  INFO=$(curl -s --max-time 3 "$URL/__save/info")
  if ! printf '%s' "$INFO" | grep -q "count-carmine"; then
    echo "Something else on this Mac is already using port $PORT, so the game cannot start there."
    echo "If it is an older window of this game, close that window."
    echo "Then double-click this file again."
    exit 1
  fi
  FOLDER=$(printf '%s' "$INFO" | field folder)
  RUNNING=$(printf '%s' "$INFO" | field version)
  if [ -n "$FOLDER" ] && ! samedir "$FOLDER" "$MINE"; then
    elsewhere "$FOLDER"
    exit 1
  fi
  if ! older "$RUNNING" "$WANT"; then
    echo "The game is already running (started by an earlier window, or by Claude)."
    echo "Its save files are in: $FOLDER"
    open "$URL"
    echo "Opened $URL in your browser. You can close this window."
    echo "If the game later says the save file could not be written, double-click this file again."
    exit 0
  fi
  # an older version of this game's own server: replace it with this one
  OLDPID=$(lsof -nP -iTCP:"$PORT" -sTCP:LISTEN -t | head -1)
  if [ -n "$OLDPID" ] && ps -o command= -p "$OLDPID" | grep -q "server.py"; then
    echo "An older version of the game's server is still running. Replacing it with the new one..."
    echo "If the game is open in your browser, reload that tab (or close it) once the new one opens."
    kill "$OLDPID"
    for _ in $(seq 1 40); do kill -0 "$OLDPID" 2>/dev/null || break; sleep 0.25; done
  fi
  if lsof -nP -iTCP:"$PORT" -sTCP:LISTEN >/dev/null 2>&1; then
    echo "An older version of the game is still running and could not be stopped."
    echo "Close its window, then double-click this file again."
    exit 1
  fi
fi

echo "Starting the game..."
PORT="$PORT" python3 -I server.py >/dev/null &
SERVER=$!
trap 'kill "$SERVER" 2>/dev/null' EXIT

# wait until this window's own server answers (up to about 30 seconds; stop early if it quit)
for _ in $(seq 1 60); do
  kill -0 "$SERVER" 2>/dev/null || break
  lsof -a -p "$SERVER" -nP -iTCP:"$PORT" -sTCP:LISTEN >/dev/null 2>&1 && curl -s --max-time 1 -o /dev/null "$URL/__save/info" && break
  sleep 0.5
done

if ! lsof -a -p "$SERVER" -nP -iTCP:"$PORT" -sTCP:LISTEN >/dev/null 2>&1; then
  INFO=$(curl -s --max-time 3 "$URL/__save/info")
  if printf '%s' "$INFO" | grep -q "count-carmine"; then
    # another window started the game at the same moment and got there first
    FOLDER=$(printf '%s' "$INFO" | field folder)
    if [ -n "$FOLDER" ] && ! samedir "$FOLDER" "$MINE"; then elsewhere "$FOLDER"; exit 1; fi
    echo "The game was already started by another window. Keep that window open, not this one."
    open "$URL"
    echo "Opened $URL in your browser. You can close this window."
    exit 0
  fi
  echo "The game's server did not start. Ask Claude for help."
  exit 1
fi

open "$URL"
echo
echo "The game is open at $URL"
echo "Its save files are in: $MINE"
echo "Keep this window open while you play."
echo "To stop the game, close the game's browser tab first, then close this window."
wait "$SERVER"
