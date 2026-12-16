#!/bin/bash
# renders every core contact sheet into core/shots/ (look at them with the Read tool)
C="$(cd "$(dirname "$0")/.." && pwd)";W="$(dirname "$C")";T="$C/tmp/shots";mkdir -p "$T" "$C/shots";cd "$C/tests"
cat pose-scene.js shot-poses.js > "$T/poses.js"
(echo "window.__variants=[{w:0,label:'sword'},{w:3,race:'goblin',armor:true,label:'bow goblin armour'},{w:5,race:'wolfkin',label:'rapier wolfkin'}];window.__zoom=3;window.__times=[[1.15,'climb 0'],[1.3,'climb a'],[1.45,'climb a2'],[1.62,'climb b'],[1.8,'climb b2'],[1.95,'climb c'],[3.5,'climb end'],[3.7,'mantle .08']];"; cat pose-scene.js shot-poses.js) | sed -e 's/SHEET.start(4,300)/SHEET.start(4,380)/' -e 's/ch\*.5-(P.y-28)\*k/ch*.5-(P.y-30)*k/' > "$T/climb.js"
(echo "window.__variants=[{w:0,label:'sword'},{w:1,w2:0,race:'vampire',shield:'std',label:'spear vampire shield'},{w:4,race:'sylph',armor:true,label:'daggers sylph armour'}];window.__zoom=2.6;window.__times=[[3.75,'mantle .12'],[3.95,'mantle .3'],[4.15,'mantle .45'],[4.3,'mantle .58'],[4.45,'mantle .7'],[4.6,'mantle .83'],[4.75,'mantle .96'],[5.0,'look in'],[5.5,'look'],[6.3,'bal a'],[6.6,'bal b'],[7.0,'bal c']];"; cat pose-scene.js shot-poses.js) | sed -e 's/SHEET.start(4,300)/SHEET.start(4,380)/' -e 's/ch\*.5-(P.y-28)\*k/ch*.5-(P.y-30)*k/' > "$T/mantle.js"
cat lib.js shot-leave.js | sed 's/^window.requestAnimationFrame=()=>0;//' > "$T/leave.js"
cat skeleton-scene.js shot-demo.js > "$T/demo.js"
"$W/kit/shot.sh" "$T/poses.js" "$C/shots/poses.png" "$C/core.html" 1240 2300 &
"$W/kit/shot.sh" "$T/climb.js" "$C/shots/poses-climb.png" "$C/core.html" 1560 1420 &
"$W/kit/shot.sh" "$T/mantle.js" "$C/shots/poses-mantle.png" "$C/core.html" 1560 2150 &
"$W/kit/shot.sh" "$C/tests/shot-walk.js" "$C/shots/walk.png" "$C/core.html" 1220 1500 &
"$W/kit/shot.sh" "$T/leave.js" "$C/shots/leave.png" "$C/core.html" 1220 1000 &
"$W/kit/shot.sh" "$T/demo.js" "$C/shots/demo.png" "$C/core.html" 1220 760 &
wait
