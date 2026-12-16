# builds edits.json from ma-block.js and the small hooks, then page.html
import json,subprocess
blk=open('ma-block.js').read().rstrip('\n')+'\n'
E=[
 # tracker: every step, in every state but 'down', before the stagger is counted down
 {"old_text":" land(o,dt,!!o.mini);o.x=clamp(o.x,20,WW-20);\n if(o.s==='stagger'){",
  "new_text":" land(o,dt,!!o.mini);o.x=clamp(o.x,20,WW-20);\n if(o.mini)maSee(o,dt);   /* smarter mini bosses: they keep reading the hero */\n if(o.s==='stagger'){"},
 # the block, right after the mini bosses' projectiles
 {"old_text":"function minions(o){return enemies.filter(e=>e.sm===o&&!e.dead).length}",
  "new_text":blk+"function minions(o){return enemies.filter(e=>e.sm===o&&!e.dead).length}"},
 # walking, choice, gap
 {"old_text":"  if(ad>M.keep[1])o.x+=o.f*M.spd*sl*(o.ph>1?1.2:1)*dt;else if(ad<M.keep[0])o.x-=o.f*M.spd*sl*dt;\n  o.x=clamp(o.x,30,WW-30);o.tm-=dt;\n  if(o.tm<=0){const id=pickMove(o,ad);",
  "new_text":"  maWalk(o,dt,ad,sl);o.tm-=dt;\n  if(o.tm<=0){const id=maPick(o,ad)||pickMove(o,ad);"},
 {"old_text":"if(o.tm<=0){o.s='idle';o.tm=M.gap*(o.ph>1?.7:1)}}}",
  "new_text":"if(o.tm<=0){o.s='idle';o.tm=M.gap*(o.ph>1?.7:1)*maGap(o)}}}"},
]
json.dump(E,open('edits.json','w'),indent=0,ensure_ascii=False)
print(subprocess.run(['python3','-I','../../apply.py','edits.json','../../base.html','page.html'],capture_output=True,text=True).stdout)
