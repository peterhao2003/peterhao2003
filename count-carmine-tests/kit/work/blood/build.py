# builds edits.json (the deliverable) from block.js and the small hook edits below, then applies it to base.html -> page.html. Run: python3 -I build.py
import json,os,subprocess,sys
D=os.path.dirname(os.path.abspath(__file__));KIT=os.path.dirname(os.path.dirname(D))
block=open(os.path.join(D,'block.js'),encoding='utf-8').read().rstrip('\n')
E=[]
def ed(old,new):E.append({'old_text':old,'new_text':new})

# 1. stats(): the race no longer adds lifesteal; the Vampiric perk line above it is untouched
ed("if(P.vamp)P.ls+=P.w===5?.2:.12;",
   "/* a vampire heals through the blood bar (bdHit, bdStep) */")
# 2. dmg(): every blow feeds the bar
ed("if(P.ls)P.hp=Math.min(P.mh,P.hp+d*P.ls);",
   "if(P.ls)P.hp=Math.min(P.mh,P.hp+d*P.ls);bdHit(o,d);")
# 3. the new block, right after dmg()
ed("big:crit});return d}\n",
   "big:crit});return d}"+block+"\n")
# 4. dots(): bleeding and burning feed it at half rate
ed("d*=P.mul;o.hp-=d;ST.dealt+=d;SS.dealt+=d;o.da=",
   "d*=P.mul;o.hp-=d;bdHit(o,d,1);ST.dealt+=d;SS.dealt+=d;o.da=")
# 5. upP(): the healing, next to the Regeneration skill
ed(" if(P.lh>2.5&&P.hp<P.mh)P.hp=Math.min(P.mh,P.hp+P.rg*dt);\n",
   " if(P.lh>2.5&&P.hp<P.mh)P.hp=Math.min(P.mh,P.hp+P.rg*dt);\n bdStep(dt);   /* the vampire's blood bar */\n")
# 6. HUD: the slim bar under the Health bar, vampires only
ed("hbar(84,14,160,11,P.hp/P.mh,'#ff7a90','#d1103a');",
   "hbar(84,14,160,11,P.hp/P.mh,'#ff7a90','#d1103a');if(P.vamp)bdHud();")
# 7. the run checkpoint: the bar and whether it is healing (a run saved before the blood bar loads with an empty one)
ed("spf:P.spf||0,",
   "spf:P.spf||0,bd:Math.round((P.bd||0)*1000)/1000,bdOn:P.bdOn?1:0,")
ed(" P.hp=clamp(+r.p.hp||P.mh,1,P.mh);\n",
   " P.hp=clamp(+r.p.hp||P.mh,1,P.mh);\n P.bd=clamp(+r.p.bd||0,0,1);P.bdOn=r.p.bdOn&&P.bd>0?1:0;   /* the vampire's blood bar: empty in a run saved before it existed */\n")
# 8. texts
ed("Regenerate from the damage you deal: 12% of it comes back as health. ",
   "Your blows fill a blood bar under your health: 500 damage fill it (60% faster with the rapier of Count Carmine in your hand; bleeding and burning count half). When the bar is full, or your health is below 20%, the blood heals 15% of your max health a second until your health is full or the bar is empty: a full bar is worth all of your health. ")
ed("you drain more health, ",
   "your blows fill your blood bar 60% faster, ")
json.dump(E,open(os.path.join(D,'edits.json'),'w',encoding='utf-8'),ensure_ascii=False,indent=1)
r=subprocess.run([sys.executable,'-I',os.path.join(KIT,'apply.py'),os.path.join(D,'edits.json'),os.path.join(KIT,'base.html'),os.path.join(D,'page.html')])
sys.exit(r.returncode)
