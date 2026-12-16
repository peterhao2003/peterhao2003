#!/bin/bash
# Rebuilds the final e2e.sh / e2e.js of the old K/ folder by running the recorded patch scripts of history-e2e.txt, in order,
# on the first recorded whole-file versions. Output: replay/K/e2e.sh and replay/K/e2e.js (old paths and ports, NOT runnable as they are).
set -e
KIT=/private/tmp/claude-501/-Users-grasstouch/8b175d70-cd6f-41ce-a8a2-155a1ae45c2f/scratchpad/KIT
H=$KIT/recover/history-e2e.txt; R=$KIT/work/rec-e2e/replay
rm -rf "$R/J" "$R/K" "$R/py"; mkdir -p "$R/J" "$R/K" "$R/py"
J=$R/J; K=$R/K
body(){ sed -n "$1,$2p" "$H" > "$R/py/$3.py"; }   # a heredoc body, by line numbers of the history file
count(){ local a b c; a=$(grep -o "rec('" "$2" | wc -l); a=$((a-1)); b=$(grep -c '^chk ' "$3"); c=$(grep -c 'echo "  ok ' "$3"); echo "   [$1] rec=$a chk=$b echo-ok=$c total=$((a+b+c))"; }
sed -n '458,519p' "$H" > "$J/e2e.js"                 # Write 07:14:45 (the recovered e2e.js is a copy of e2e.sh, so it is taken from here)
cp "$KIT/recovered/J/e2e.sh" "$J/e2e.sh"             # Write 07:14:58 (identical to the recorded write)
count "07:14 first version" $J/e2e.js $J/e2e.sh
body 619 633 a1; python3 -I "$R/py/a1.py" "$J/e2e.js"                     # 07:15:26 lostdelete
body 636 639 a2; python3 -I "$R/py/a2.py" "$J/e2e.sh"
body 710 784 b1; python3 -I "$R/py/b1.py" "$J/e2e.js" "$K/e2e.js"        # 11:43:10 J -> K, tabs, keepdelete, putback, ...
body 787 841 b2; python3 -I "$R/py/b2.py" "$J/e2e.sh" "$K/e2e.sh"
body 865 870 c1; python3 -I "$R/py/c1.py" "$K/e2e.js" "$K/e2e.sh"        # 11:44:02 hang-up signal
body 1091 1120 d1; python3 -I "$R/py/d1.py" "$K/e2e.js"                  # 12:27:49 edit1, edit4, x1 ...
body 1123 1169 d2; python3 -I "$R/py/d2.py" "$K/e2e.sh"
body 1175 1183 e1; python3 -I "$R/py/e1.py" "$K/e2e.sh"                  # 12:27:58
body 1189 1200 f1; python3 -I "$R/py/f1.py" "$K/e2e.js" "$K/e2e.sh"      # 12:28:30
count "12:28 (the notes of that moment say 77)" $K/e2e.js $K/e2e.sh
body 1465 1500 g1; python3 -I "$R/py/g1.py" "$K/e2e.sh" "$K/e2e.js"      # 13:01:13 X-CC-Game, 412, offdel
# 13:02:24: first half patched the launcher (the kit's launcher already has it); it gets a stand-in file with the old text
printf '    kill "$OLDPID"\n    for _ in $(seq 1 20); do lsof -nP -iTCP:"$PORT" -sTCP:LISTEN >/dev/null 2>&1 || break; sleep 0.25; done\n' > "$R/py/launcher-standin"
body 1506 1518 h1; python3 -I "$R/py/h1.py" "$R/py/launcher-standin" "$K/e2e.sh"
body 1527 1531 i1; python3 -I "$R/py/i1.py" "$K/e2e.sh"                  # 13:04:56
body 1645 1661 j1; python3 -I "$R/py/j1.py" "$K/e2e.js" "$K/e2e.sh"      # 13:46:05 oldpage
body 1699 1723 k1; python3 -I "$R/py/k1.py" "$K/e2e.js" "$K/e2e.sh"      # 14:10:56 qc, qc2
body 1731 1744 l1; python3 -I "$R/py/l1.py" "$K/e2e.js" "$K/e2e.sh"      # 14:11:56 413|000
body 1750 1760 m1; python3 -I "$R/py/m1.py" "$K/e2e.js"                  # 14:12:50 instrumented
sed -i '' 's#for st in json.loads(base64.b64decode(m.group(1)))\[.steps.\]:#o=json.loads(base64.b64decode(m.group(1)))\nif o.get("dbg"):print("  DBG",json.dumps(o["dbg"]))\nfor st in o["steps"]:#' "$K/e2e.sh"
body 1766 1773 n1; python3 -I "$R/py/n1.py" "$K/e2e.js"                  # 14:13:26 instrumentation removed again
count "14:13 final (the notes say 84)" $K/e2e.js $K/e2e.sh
