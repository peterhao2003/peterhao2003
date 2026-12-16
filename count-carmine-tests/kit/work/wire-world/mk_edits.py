# builds edits.json for the wire-world sound wiring (run: python3 -I mk_edits.py)
import json,os
D=os.path.dirname(os.path.abspath(__file__))
E=[]
def ed(o,n):E.append({'old_text':o,'new_text':n})

# ---------- run structure ----------
# Left to other wiring agents to keep the merge clean (they wire the same moments):
#   wire-ui: race_unlock (unlockRace), boon_pick (pickBoon), route_pick (pickRoute), weapon_unlock (forge done); wire-hero: hero_hurt / hero_death on the chase fall
#   wire-foes: foe_spawn at the top of edgeWave, elite_spawn for every elite (sw3Seen); every foe's death cry except the totem's
# Mine by agreement (their mk.py says so): shop_buy / shop_deny in buy() (wire-ui), thunder_strike at z.bolt (wire-shots), totem_break in lootFrom (wire-foes)
# island won: helper block placed just above clearStage, then the call
ed("function clearStage(){",
"""/* sound: an island won (a summit also lights its beacon); the exit is heard opening a moment later */
function sw5Clear(g0){
 if(g0!=='rest')sfx('island_clear',g0==='climb'?{p:1.08}:undefined);
 if(g0==='climb'&&gs.top)sfx('sw5_beacon',{x:gs.top.x+40});
 after(.8,()=>{if(exit&&!pending&&mode==='play')sfx('exit_open',{x:CUR.tall&&gs.top?gs.top.x1:WW})})}
function clearStage(){""")
ed("if(g0==='climb')unlockRace('sylph');","sw5Clear(g0);if(g0==='climb')unlockRace('sylph');")
# totems: all wards down; the last 3 seconds of the race clock tick; the clock runs out and the totems call help
ed("if(NTOT===0){gs.twd=1;","if(NTOT===0){gs.twd=1;sfx('sw5_wards_down',{v:gs.late?.8:1});")
ed("gs.tw-=dt;if(gs.tw>0)return;","gs.tw-=dt;if(gs.tw>0&&gs.tw<=3&&Math.ceil(gs.tw)<Math.ceil(gs.tw+dt))sfx('sw5_clock_tick',{p:1+.1*(3-Math.ceil(gs.tw))});if(gs.tw>0)return;")
ed("gs.tw=gs.tw0;gs.late=1;","gs.tw=gs.tw0;gs.late=1;sfx('sw5_totem_call');")
# survive: the horn sounds when the red arrows appear (same test as the arrows in runFront)
ed("gs.t-=dt;gs.wave-=dt;","gs.t-=dt;gs.wave-=dt;if(gs.wave<1.3&&gs.wave+dt>=1.3&&gs.t>3&&enemies.filter(e=>!e.dead).length<7)sfx('sw5_wave_horn');")
# chase: the ground crumbles as the edge starts, then once every 150 px it eats
ed("else GX0=Math.min(WW-260,GX0+(100+Math.min(CUR.s,21)*1.6)*dt);",
   "else{const sw5g=GX0;GX0=Math.min(WW-260,GX0+(100+Math.min(CUR.s,21)*1.6)*dt);if(Math.floor((GX0+149)/150)>Math.floor((sw5g+149)/150))sfx('ledge_crumble',{x:GX0,v:sw5g<1?.9:.55})}")
# gust event: a faint rising wind from the side it comes from when GUST COMING shows, the full gust when it pushes
ed("e.ph=1;e.dir=rnd()<.5?-1:1}","e.ph=1;e.dir=rnd()<.5?-1:1;sfx('wind_gust',{x:P.x-e.dir*300,v:.35,p:.8})}")
ed("e.ph=2;e.on=2.6;","e.ph=2;e.on=2.6;sfx('wind_gust',{x:P.x-e.dir*300});")
# bolts event: one warning for the four marks (the first is where you stand)
ed(";hintOnce('ev','Lightning!",";sfx('thunder_warn',{x:xs[0]});hintOnce('ev','Lightning!")
# ledges event: the red glow, then the crumble (one sound for all the ledges: breakPlat's own sound is held for this step)
ed("for(const p of e.list)p.warn=1.5;","for(const p of e.list)p.warn=1.5;sfx('ledge_warn');")
ed("if(e.w<=0){for(const p of e.list)","if(e.w<=0){sfx('ledge_crumble');sw5BP=sw5F;for(const p of e.list)")
# lightning hazard: the mark appears
ed("*420,30,WW-30),r:44,t:1.05,m:1.05,d:12/DIFM[DIFF]})","*420,30,WW-30),r:44,t:1.05,m:1.05,d:12/DIFM[DIFF]});sfx('thunder_warn',{x:zones[zones.length-1].x})")
# wind hazard: a gust starts
ed("hz.g=1;hz.dir=rnd()<.5?-1:1;hz.t=2.6;","hz.g=1;hz.dir=rnd()<.5?-1:1;hz.t=2.6;sfx('wind_gust',{x:P.x-hz.dir*300,v:.8});")
# the step counter, bumped once a step in platStep
ed("function platStep(dt){",
"""/* sound: a counter bumped once a step (platStep runs every step of play), so several ledges breaking or coming back in the same step make one sound */
let sw5F=0,sw5BP=-1,sw5LR=-1,sw5TS=-1;
function platStep(dt){sw5F++;""")
# a crumbling ledge starts to give under you
ed("if(!p.ct&&P.on&&onPlat(P,p))p.ct=.8;","if(!p.ct&&P.on&&onPlat(P,p)){p.ct=.8;sfx('ledge_warn',{x:p.x+p.w/2,v:.5,p:1.25})}")
# a bounce pad throws you up
ed("p.bt=.3;","p.bt=.3;sfx('bounce_pad');")

# the merchant: a sale, or a refusal (too few points, sold out, already owned, a boon at its cap)
ed("it.sold||P.sp<it.cost)return;","it.sold||P.sp<it.cost){if(it)sfx('shop_deny');return}")
ed("if(!takeBoon(it.id))return}","if(!takeBoon(it.id)){sfx('shop_deny');return}}")
ed("SAVE.ar[it.id])return;","SAVE.ar[it.id]){sfx('shop_deny');return}")
ed("if(SAVE.shs[k])return;","if(SAVE.shs[k]){sfx('shop_deny');return}")
ed("if(SAVE.perks.includes(g1))return;","if(SAVE.perks.includes(g1)){sfx('shop_deny');return}")
ed("if(SAVE.relics.includes(g1))return;","if(SAVE.relics.includes(g1)){sfx('shop_deny');return}")
ed("P.sp-=it.cost;it.sold=1;","P.sp-=it.cost;it.sold=1;sfx('shop_buy');")

# ---------- player section: breakPlat ----------
ed("if(p.dead)return;p.dead=t;","if(p.dead)return;if(sw5BP!==sw5F){sw5BP=sw5F;sfx('platform_break',{x:p.x+p.w/2})}p.dead=t;")

# ---------- step(): a lightning mark strikes (the four marks of the bolts event strike in the same step: one thunder), ledges come back ----------
ed("if(z.bolt){bolts.push(","if(z.bolt){if(sw5TS!==sw5F){sw5TS=sw5F;sfx('thunder_strike',{x:z.x})}bolts.push(")
ed("if(p.dead<=0)p.dead=0}","if(p.dead<=0){p.dead=0;if(sw5LR!==sw5F){sw5LR=sw5F;sfx('sw5_ledge_return',{x:p.x+p.w/2,v:.6})}}}")

# ---------- forging ----------
ed("function lootFrom(o){","function lootFrom(o){if(o.t==='totem')sfx('totem_break',{x:o.x});   /* kill() passes every fallen foe through here */\n")
ed("function matStep(dt){",
"""/* sound: iron and wood picked up. Pieces can reach you on following steps (a mini boss drops 12), so each kind sounds at most every 0.12 s, a little higher in a quick run of pickups */
const sw5M={iron:{t:-9,n:0},wood:{t:-9,n:0}};
function sw5Pick(m){const q=sw5M[m.k],n=ST.time;if(!q)return;if(n<q.t)q.t=-9;if(n-q.t<.12)return;q.n=n-q.t<.6?q.n+1:0;q.t=n;sfx(m.k==='iron'?'pickup_iron':'pickup_wood',{x:m.x,p:1+Math.min(.3,q.n*.05)})}
function matStep(dt){""")
ed("got=true;","got=true;sw5Pick(m);")
ed("function forgeStep(dt){",
"""/* sound: one per tap of Space in the forge minigame, by job and stage (called once the bar has moved, before the steel turns white hot) */
function sw5Forge(f,k){const p=f.p;
 if(k==='carve')sfx(p<.6?'sw5_carve':p<.85?'forge_hiss':'bow_draw',p<.6?{p:.9+.3*p}:p<.85?{v:.4,p:1.3}:{v:.6});   /* carve, bend over steam, string */
 else if(k==='forge'&&!f.hot)sfx('forge_hiss',p>=.3?{v:1,p:.9}:{v:.35,p:.7});   /* a pump of the bellows; the pump that makes the steel white hot roars */
 else if(k==='forge')sfx('forge_hammer',{v:.75+.25*p,p:.9+.25*p});
 else sfx(k==='temper'?'sw5_grind':'sw5_wax',{p:.9+.3*p})}
function forgeStep(dt){""")
ed("{FG=null;say('You put your tools down","{FG=null;sfx('ui_close');say('You put your tools down")
ed("f.sw=.18;f.n++;","f.sw=.18;f.n++;sw5Forge(f,k);")
ed("gs.fu=1;stats();f.done=2.4;","gs.fu=1;stats();f.done=2.4;sfx('forge_enhance');")
ed("f.done=k==='carve'?2.6:3.3;","sfx('forge_done',{p:k==='carve'?1.1:1});if(k==='forge')sfx('forge_hiss',{p:.6});f.done=k==='carve'?2.6:3.3;")

# ---------- making camp ----------
ed("function drawCamp(front){",
"""/* sound: making camp, from the animation's clock a (before this frame) to b (after it): two blows on the tent peg, two strikes of the flint, then the fire catches */
function sw5Camp(a,b){for(const [h,n] of [[.115,'camp_hammer'],[.325,'camp_hammer'],[.58,'camp_flint'],[.7,'camp_flint'],[.74,'camp_fire']])if(a<h&&b>=h)sfx(n,{x:CAMPA.x+(n==='camp_hammer'?-22:36)*CAMPA.f})}
function drawCamp(front){""")
ed("if(campBusy()){CAMPA.t+=dt;","if(campBusy()){sw5Camp(CAMPA.t,CAMPA.t+dt);CAMPA.t+=dt;")

json.dump(E,open(os.path.join(D,'edits.json'),'w',encoding='utf-8'),indent=1,ensure_ascii=False)
print(len(E),'edits')
