# builds edits.json for wire-shots (sw6): sounds of projectiles, area attacks, chests and dropped daggers. Every edit only inserts calls.
import json,sys
W='/private/tmp/claude-501/-Users-grasstouch/8b175d70-cd6f-41ce-a8a2-155a1ae45c2f/scratchpad/KIT/work/wire-shots/'
base=open(W+'base.html',encoding='utf-8').read()
E=[]
def e(o,n):E.append((o,n))
# helpers: a new block in "attack visuals", next to the shots' trail table
e("const SHTR={",
"""/* ---------- sounds of shots, area attacks, chests and dropped daggers (sw6) ----------
   sw6one plays a name at most once per tick (ST.time only moves in step), or once per gap seconds: ten zones going off together make one sound.
   A new run makes a new ST whose clock starts again at 0, so the last time counts only while ST is the same object */
const sw6at={};
function sw6one(n,o,gap){const l=sw6at[n],t=ST.time;if(l&&l.s===ST&&t-l.t>=0&&t-l.t<(gap||1e-9))return;sw6at[n]={s:ST,t};sfx(n,o)}
/* the generic eruption of a warned area: a bigger one is louder and lower, the ones over the whole floor lowest */
function sw6burst(x,r,v){sw6one('zone_burst',{x,v:clamp(.4+r/250,.4,.9)*(v||1),p:r>300?.6:clamp(1.35-r/220,.75,1.3)})}
/* what belongs to a foe shot as it ends: on the floor ('f'), on a raised guard ('b') or on the hero ('h'). The guard's clank, the parry and the hurt
   are the hero's own sounds; on a guard only the shots that splash or fizzle add theirs. A bigger shot of a later phase sounds lower */
const SW6SH={acid:'acid_splash',bolt:'bolt_fizzle',orb:'bolt_fizzle',bone:'bone_clatter',arrow:'arrow_hit',knife:'arrow_hit',snipe:'arrow_hit',lance:'lance_strike',boulder:'boulder_land'},SW6B={acid:1,bolt:1,orb:1,lance:1};
function sw6shot(a,w){const n=SW6SH[a.kind];if(!n||(w==='b'&&!SW6B[a.kind]))return;
 sw6one(n,{x:a.x,v:w==='f'?.5:w==='b'?.6:.85,p:(a.sz||1)>1?.85:1})}
const SHTR={""")
# airBurst: the air circle going off (only the zones loop calls it)
e("function airBurst(z){",
  "function airBurst(z){sw6one('air_burst',{x:z.x,v:clamp(.4+z.r/200,.4,.95),p:clamp(1.4-z.r/250,.8,1.3)});")
# openChest: the lid, then the item coming out (a chest of skill points only opens: the points are gainSP's)
e("ST.chests++;","ST.chests++;sfx('chest_open',{x:ch.x});")
e("if(it.startsWith('sh:')){","after(.3,()=>sfx('item_get'));if(it.startsWith('sh:')){")
# step(): a thief that fell off the island gives the dagger back
e("if(o.y>H){P.dg=Math.min(2,P.dg+o.loot);","if(o.y>H){P.dg=Math.min(2,P.dg+o.loot);sfx('dagger_pickup');")
# step(): knives. Hits on foes sound in hurtFoe (wire-attack: arrow_hit for arrows), a dagger sticking too; here: an arrow into the floor,
# a crescent of the rapier caught on its way back
e("if(out||k.tr>1500)return false;","if(out||k.tr>1500){if(k.ar&&k.y>G+4)sw6one('arrow_hit',{x:k.x,v:.3,p:1.2},.13);return false}")
e("k.x>WW-8))return false}","k.x>WW-8)){if(Math.abs(k.x-P.x)<24)sw6one('crescent_catch',{v:.5});return false}}")
# step(): foe shots
e("if(a.fol<=0){","if(a.fol<=0){sfx('tel_purple',{x:a.x,v:.6});")
e("blast(a.x,a.r,TELC.s);","blast(a.x,a.r,TELC.s);sw6one('zone_burst',{x:a.x,v:.9,p:.8});")
e("a.vy=Math.sin(a.aim)*620;","a.vy=Math.sin(a.aim)*620;sfx('lance_fly',{x:a.x});")
e("a.vy=oy/od*400}","a.vy=oy/od*400;sfx('bolt_fly',{x:a.x,v:.7,p:.8})}")
e("if(a.kind==='drop'){if(a.y>=G-10){","if(a.kind==='drop'){if(a.y>=G-10){sw6burst(a.x,a.zr||70,.8);")
e("debris(a.x,G,'#777777',10);","debris(a.x,G,'#777777',10);sw6one('boulder_land',{x:a.x});")
e("G,r:34,c:'#ff2d55',l:.4,m:.4,dl:0});","G,r:34,c:'#ff2d55',l:.4,m:.4,dl:0});sw6one('lance_strike',{x:a.x,v:.9});")
e("if(a.x<-30||a.x>WW+30","if(a.y>G+8)sw6shot(a,'f');\n  if(a.x<-30||a.x>WW+30")
e("if(P.blk){P.st=Math.max(0,P.st-(a.kind","if(P.blk){sw6shot(a,'b');P.st=Math.max(0,P.st-(a.kind")   # anchored on the start of the line: wire-hero adds hero_block at its end
e("\n   hurtP(a.d,a.pc);return false}","\n   sw6shot(a,'h');hurtP(a.d,a.pc);return false}")
# step(): zones going off. A zone made already going off (t 0) is the landing of something with its own sound (a drop, a boulder, the Count's dive),
# and a zone marked sw6q is silent here; the lightning bolt's thunder is the world section's
e("else if(z.tide){","else if(z.tide){sw6burst(z.x,z.r);")
e("else{blast(z.x,z.r,z.c);","else{blast(z.x,z.r,z.c);if(z.t>-dt&&!z.sw6q)sw6burst(z.x,z.r);")
# step(): chests and dropped daggers landing (the speed before land() tells a fall from resting), daggers picked up
e("chests.forEach(c=>{land(c,dt);","chests.forEach(c=>{const sw6v=c.vy;land(c,dt);if(c.on&&sw6v>60)sw6one('chest_land',{x:c.x,v:clamp(sw6v/500,.5,1)});")
e("drops=drops.filter(d=>{land(d,dt);","drops=drops.filter(d=>{const sw6v=d.vy;land(d,dt);if(d.on&&sw6v>60)sw6one('dagger_drop',{x:d.x,v:clamp(sw6v/450,.4,.9)});")
e("P.dg++;spark(","P.dg++;sw6one('dagger_pickup');spark(")
bad=0
for o,n in E:
    c=base.count(o)
    if c!=1: print('NOT UNIQUE',c,repr(o));bad=1
if bad: sys.exit(1)
json.dump([{'old_text':o,'new_text':n} for o,n in E],open(W+'edits.json','w',encoding='utf-8'),ensure_ascii=False,indent=1)
print(len(E),'edits written')
