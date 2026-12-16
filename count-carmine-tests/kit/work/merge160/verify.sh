#!/bin/bash
K=/Users/grasstouch/Projects/count-carmine-tests/kit; M=$K/work/merge160; O=$K/work/merge150; R=$M/report.txt; cd $K
python3 -I - $M/stage1.html $M/final.html $M/names.js <<'PY'
import sys,re,json
s=open(sys.argv[1],encoding='utf-8').read();v="const VERSION='1.5.0';";assert s.count(v)==1;s=s.replace(v,"const VERSION='1.6.0';")
open(sys.argv[2],'w',encoding='utf-8').write(s)
names=sorted(set(re.findall(r"sfx\('([a-z0-9_]+)'",s)))
open(sys.argv[3],'w').write("""(function(){const out={steps:[],data:{}};const rec=(n,ok,info)=>out.steps.push({name:n,ok:!!ok,info:ok?undefined:info});
function finish(){out.errors=window.__errs;const p=document.createElement('pre');p.id='__t';p.textContent='B64['+btoa(unescape(encodeURIComponent(JSON.stringify(out))))+']';document.body.appendChild(p)}
try{const used=%s;const have=typeof SFX==='object'?Object.keys(SFX):[];const miss=used.filter(n=>!have.includes(n));out.data={recipes:have.length,used:used.length};rec('every sound name the game calls has a recipe',miss.length===0,miss)}catch(e){rec('threw',false,String(e.stack||e))}finish()})();"""%json.dumps(names))
PY
{ echo "== smoke"; ./run.sh smoke.js $M/o-smoke2 $M/final.html | head -1
  echo "== sound names"; ./run.sh $M/names.js $M/o-names $M/final.html | cut -c1-700
  echo "== real saves"; ./run.sh $O/realsaves.js $M/o-rs $M/final.html | grep -E '^ok|^FAIL|page errors' | cut -c1-160
  echo "== random play"; VTB=240000 ./run.sh $K/work/rec-saves-fuzz/fuzz.js $M/o-fuzz $M/final.html | grep -E '^ok|^FAIL|page errors|NO RESULT' | cut -c1-200
  echo "== suite"; bash suite-run.sh $M/final.html $M/suite 2>&1 | grep -vE 'FAIL=0 +$' | cut -c1-220
} > $R 2>&1
mkdir -p $M/ft; : > $M/ft/list.txt
for k in p-water-trident p-race-blood-sound w2-sound w2-ai w2-fin-a w2-fin-b w2-fin-c w2-exe-a w2-exe-b w2-exe-c w2-jn-a w2-jn-b w2-jn-c; do
  for f in $(grep -lE "B64\[" $(find $K/work/$k -maxdepth 3 -name '*.js' 2>/dev/null) 2>/dev/null); do case "$(basename $f)" in *film*|*shot*|*probe*|*lab*|lib*|*prof*|*perf*|f_*|f-*|*dbg*|*common*) continue;; esac; echo "$k|$f" >> $M/ft/list.txt; done; done
cat > $M/ft/one.sh <<'SH'
#!/bin/bash
K=/Users/grasstouch/Projects/count-carmine-tests/kit; M=$K/work/merge160; k="${1%%|*}"; f="${1#*|}"; n="$k--$(basename "$f" .js)"
VTB=300000 "$K/run.sh" "$f" "$M/ft/o-$n" "$M/final.html" > "$M/ft/$n.log" 2>&1
SH
chmod +x $M/ft/one.sh; cat $M/ft/list.txt | xargs -P 4 -I{} $M/ft/one.sh {}
{ echo "== each helper's own tests on the combined build ($(wc -l < $M/ft/list.txt | tr -d ' ') files)"
  for l in $M/ft/*.log; do n=$(basename $l .log); printf '%-46s ok=%-4s FAIL=%-3s %s\n' "$n" "$(grep -c '^ok' $l)" "$(grep -c '^FAIL' $l)" "$(grep -hE 'NO RESULT|page errors' $l | cut -c1-60)"; done
  echo "== first FAIL lines"; grep -H '^FAIL' $M/ft/*.log | sed 's#.*/ft/##' | cut -c1-230 | head -40; echo "== done $(date +%H:%M)"; } >> $R 2>&1
