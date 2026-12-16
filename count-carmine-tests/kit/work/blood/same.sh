#!/bin/bash
# same.sh: runs bd-same.js twice on base.html and once on page.html with a seeded Math.random (put in before the game's script),
# then compares the numbers: every race but the vampire must end the same fight with the same health.
D=/private/tmp/claude-501/-Users-grasstouch/8b175d70-cd6f-41ce-a8a2-155a1ae45c2f/scratchpad/KIT/work/blood
K=$D/../..
SEED="<script>(function(){let s=20261211;Math.random=function(){s=s+0x6D2B79F5|0;let t=Math.imul(s^s>>>15,1|s);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}})()</script>"
for n in base page; do src=$([ $n = base ] && echo $K/base.html || echo $D/page.html)
 python3 -I - "$src" "$D/seed-$n.html" "$SEED" <<'PY'
import sys
s=open(sys.argv[1],encoding='utf-8').read();open(sys.argv[2],'w',encoding='utf-8').write(s.replace('<script>',sys.argv[3]+'<script>',1))
PY
done
$K/run.sh $D/bd-same.js $D/o-same-b1 $D/seed-base.html > $D/same-b1.txt &
$K/run.sh $D/bd-same.js $D/o-same-b2 $D/seed-base.html > $D/same-b2.txt &
wait
$K/run.sh $D/bd-same.js $D/o-same-p $D/seed-page.html > $D/same-p.txt
python3 -I - $D/same-b1.txt $D/same-b2.txt $D/same-p.txt <<'PY'
import sys,json
def load(f):
  r={}
  for l in open(f):
    if l.startswith('ok   R '):k,v=json.loads(l[7:]);r[k]=v
  if not r:print(open(f).read());sys.exit(1)
  return r
b1,b2,p=[load(f) for f in sys.argv[1:4]]
print('base is repeatable:', 'yes' if b1==b2 else 'NO')
bad=0
for k in b1:
  same=b1[k]==p[k];vamp=k.startswith('vampire')
  print(('ok  ' if (same or vamp) else 'FAIL'),k,'base hp',b1[k]['hp'],'page hp',p[k]['hp'],'| dealt',b1[k]['dealt'],p[k]['dealt'],'| taken',b1[k]['taken'],p[k]['taken'],'| kills',b1[k]['kills'],p[k]['kills'],'' if same else ('(differs, expected for the vampire)' if vamp else '(DIFFERS)'))
  if not same and not vamp: bad+=1
print('races other than the vampire that changed:',bad)
PY
