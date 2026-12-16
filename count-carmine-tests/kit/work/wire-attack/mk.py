# builds edits.json for wire-attack (sound wiring of the hero's attacks): (old_text, new_text) pairs, each old_text checked
# to occur exactly once at the moment it is applied, then applies them to base.html -> page.html
import json,sys
W='/private/tmp/claude-501/-Users-grasstouch/8b175d70-cd6f-41ce-a8a2-155a1ae45c2f/scratchpad/KIT/work/wire-attack/'
base=open(W+'base.html',encoding='utf-8').read()

HIT=r"""/* ---------- sounds of blows that land (1.5.0) ----------
   sw2PJ = [projectile, foe, time]: the knife loop sets it just before its hurtFoe call, so a blow knows it came from an arrow or a dagger.
   sw2One plays a name at most once per tick (ST.time only moves in step), so a skill that strikes five foes at once makes one hit, not five.
   The stamp keeps the ST object too: a new run starts a new ST at time 0, and its first hits must not match the last run's stamps */
let sw2PJ=null;const sw2T={};
function sw2One(n,o){const s=sw2T[n];if(s&&s[0]===ST&&s[1]===ST.time)return;sw2T[n]=[ST,ST.time];sfx(n,o)}
/* indirect hits (X: thorns, lightning, a pulled dagger, the boots' stomp) and the thrown shield (T) are silent here: what caused them has
   its own sound. A thrown dagger that sticks sounds in the knife loop (dagger_stick); one that kills, or a critical one, hits here */
function sw2Hit(o,a,k,crit){
 if(k==='X'||k==='T')return;
 const pj=sw2PJ&&sw2PJ[1]===o&&sw2PJ[2]===ST.time?sw2PJ[0]:null;
 if(!crit&&pj&&pj.dag&&o.hp>0)return;
 const hv=k==='H'||k==='Q'||(k==='A'&&a>=16),   /* heavy attacks, slams and the stronger skills */
  n=crit?'hit_crit':pj&&pj.ar?'arrow_hit':hv?'hit_heavy':'hit_light';
 sw2One(n,{x:o.x,v:crit?1:clamp(.5+a/50,.5,1),p:(pj&&!pj.ar?1.12:pj&&hv?.88:1)/Math.sqrt(o.sc||1)*(o===B||o.mini?.88:1)})}   /* bigger foes sound lower, knives and orbs a little higher, a heavy arrow lower */
"""

SWING=r"""/* ---------- sounds of the hero's swings and skills (1.5.0) ----------
   a swing as it starts, by weapon, light or heavy; each light of a chain a little higher. Bare fists punch, the bow draws (it sounds again
   when it looses, in strike), and a shield bash sounds when it lands, in strike */
const SW2S=['sword','spear','axe','','dagger','rapier'];
function sw2Swing(k){
 if(P.sb)return;
 const h=k==='H';
 if(P.w===3){sfx('bow_draw',{v:h?1:.6,p:h?.85:1.15});return}
 if(P.fst){sfx('punch',{v:h?1:.7,p:h?.85:1.05});return}
 const s=SW2S[P.w];if(s)sfx('swing_'+s+(h?'_heavy':''),{p:(P.air?1.06:1)*(h?1:1+.05*P.sv)})}
/* heavy in the air: the weapon raised for the Air Smash, or the bow drawn for the Sky Shot */
function sw2Air(){if(P.w===3)sfx('bow_draw',{v:.8,p:1.25});else if(fists())sfx('punch',{p:.8});else{const s=SW2S[P.w];if(s)sfx('swing_'+s+'_heavy',{p:.85})}}
/* a skill as G is pressed: the ones whose big moment comes a moment later wind up audibly (Whirl Slash, Shadow Step and the Crescents strike at once and sound then) */
function sw2Sk(){const s=P.sk0;if(s==='lunge')sfx('skill_lunge');else if(s==='slam')sfx('swing_axe_heavy',{v:.7,p:.8});else if(s==='rain')sfx('bow_draw',{p:.9})}
/* G kept down: the Bat Swarm takes over, or the Lunge becomes the Piercing Charge; the other held skills sound at every spin, volley, slam or blink */
function sw2Held(sw){if(sw)sfx('skill_bat_swarm');else if(P.sk0==='lunge')sfx('skill_lunge',{p:.8})}
"""

E=[
 # helper blocks, next to the code they serve
 ("/* k: L light, H heavy, A skill", HIT+"/* k: L light, H heavy, A skill"),
 ("/* light attacks chain through three moves", SWING+"/* light attacks chain through three moves"),
 # hurtFoe: warded, elite shield (hit, break), guard broken (not the Count: wire-bosses plays c_shield_break), guard holds, the blow
 ("{o.wp=.6;", "{o.wp=.6;sfx('hit_elite_shield',{x:o.x,v:.5,p:1.3});"),
 ("if(o.esh>0){o.esh-=", "if(o.esh>0){if(k!=='X')sw2One('hit_elite_shield',{x:o.x,v:k==='H'||k==='Q'?1:.7});o.esh-="),
 ("if(o.esh<=0){o.esh=0;", "if(o.esh<=0){o.esh=0;sw2One('guard_break',{x:o.x,p:1.2});"),
 ("else{o.gt=o.t==='champion'?5:7;", "else{sfx('guard_break',{x:o.x});o.gt=o.t==='champion'?5:7;"),
 ("spark(o.x-o.f*30,cy(o),'#ffffff',5);", "if(k!=='X'&&k!=='T')sw2One('hit_guard',{x:o.x,p:k==='L'?1.05:.92});spark(o.x-o.f*30,cy(o),'#ffffff',5);"),
 ("o.loot=0;pops.push(", "o.loot=0;sfx('dagger_pull',{x:o.x,p:1.2});pops.push("),   # a thief hit lets go of the stolen dagger
 ("dmg(o,a,col,crit);", "dmg(o,a,col,crit);sw2Hit(o,a,k,crit);"),
 # Storm perk lightning; parry shockwave boon; a dagger pulled out; the homing sheath's recall
 ("function zap(o){", "function zap(o){sfx('sw2_zap',{x:o.x});"),
 ("if(bo('shock'))pw.push(", "if(bo('shock'))sfx('sw2_parry_wave'),pw.push("),
 ("function pull(t){", "function pull(t){sfx('dagger_pull',{x:t.x});"),
 ("function recall(){", "function recall(){sfx('sw2_dagger_recall');"),
 # bow lock-on: V picks the next target
 ("l.length>1)P.lock=", "l.length>1)sfx('ui_pick',{v:.4,p:1.3}),P.lock="),
 # Q throws (throwQ is also edited by the trident: short anchors)
 ("spark(P.x+P.f*12,P.y-40,'#ff3b5c',8);", "sfx('orb_cast',{p:n>3?.92:1});spark(P.x+P.f*12,P.y-40,'#ff3b5c',8);"),
 ("if(P.dg<=0){pops.push(", "if(P.dg<=0){sfx('ui_deny',{v:.6});pops.push("),
 ("P.dg--;P.kt=", "P.dg--;sfx('dagger_throw');P.kt="),
 ("P.ktk=P.ktkM=P.kd+4}", "sfx('knife_throw',{p:n>1?.95:1});P.ktk=P.ktkM=P.kd+4}"),
 # the Throwing Shield: refused, thrown, a bounce off each foe, caught
 ("if(shK()!=='thr'){", "if(shK()!=='thr'){sfx('ui_deny',{v:.6});"),
 ("P.shcd=SHCD}", "sfx('shield_throw');P.shcd=SHCD}"),
 ("if(o){s.hit.push(o);", "if(o){s.hit.push(o);sfx('shield_bounce',{x:s.x});"),
 ("if(d<26){P.shOut=null;", "if(d<26){P.shOut=null;sfx('shield_catch');"),
 # swings; the Velvet Waltz step
 ("P.sb=sh&&P.sv===2;", "P.sb=sh&&P.sv===2;sw2Swing(k);"),
 ("spark(P.x,P.y-30,'#7a2a7a',10);streak", "sfx('hero_dash_bat',{v:.8,p:1.15});spark(P.x,P.y-30,'#7a2a7a',10);streak"),
 # strike: the bow looses, the shield bash lands, the heavy axe bites the ground
 ("rings.push({x:P.x+P.f*22,y:P.y-35", "sfx(k==='H'?'bow_shot_heavy':'bow_shot',{p:n>2?.95:1});rings.push({x:P.x+P.f*22,y:P.y-35"),
 ("if(P.sb){const sx=", "if(P.sb){sfx('shield_bash',{v:k==='L'?.75:1,p:k==='L'?1.1:.85});const sx="),
 ("if(P.w===2&&k==='H'){const x=", "if(P.w===2&&k==='H'){sfx('sw2_axe_ground');const x="),
 # skills, air moves and their big moments
 ("function crescents(){", "function crescents(){sfx('skill_crescents',{p:P.hk?1.1:1});"),
 ("function vortexBurst(){", "function vortexBurst(){sfx('sw2_bat_burst');"),
 ("function smashLand(){", "function smashLand(){sfx('air_smash',{p:.8});"),
 ("const h=plungeHit(),x=P.x;", "const h=plungeHit(),x=P.x;sfx('air_smash',{v:Math.min(1,.6+h.r/250),p:Math.sqrt(95/h.r)});"),
 ("function skyShot(){", "function skyShot(){sfx('sky_shot');"),
 ("function skyBurst(x,y,first){", "function skyBurst(x,y,first){sfx('sw2_sky_burst',{x});"),
 ("m=m||1;shake=24;", "m=m||1;sfx('skill_quake',{p:m>1?.82:1});shake=24;"),
 ("const sw=P.w===5&&P.vamp;", "const sw=P.w===5&&P.vamp;sw2Held(sw);"),
 # a skill comes off its recharge: the weapon in hand only, once
 ("for(let i=0;i<P.cds.length;i++)", "if(P.cds[P.w]>0&&P.cds[P.w]<=dt)sfx('skill_ready');for(let i=0;i<P.cds.length;i++)"),
 ("P.sk0='smash';", "P.sk0='smash';sfx('swing_rapier_heavy',{p:.8});"),
 ("P.sk0=P.w===3?'skyshot':'plunge';", "P.sk0=P.w===3?'skyshot':'plunge';sw2Air();"),
 ("fists()){tap('g');", "fists()){tap('g');sfx('ui_deny',{v:.6});"),
 ("P.sk0=SKN[P.w];", "P.sk0=SKN[P.w];sw2Sk();"),
 ("if(!P.did&&P.e>=.15){P.did=1;", "if(!P.did&&P.e>=.15){P.did=1;sfx('skill_whirl');"),
 ("if(P.hn<=0){P.hn=.25;", "if(P.hn<=0){P.hn=.25;sfx('skill_whirl',{v:.55,p:1.15});"),
 ("P.did=1;shake=Math.max(shake,6);", "P.did=1;sfx('skill_arrow_rain',{p:P.hk?.92:1});shake=Math.max(shake,6);"),
 ("pool.find(o=>!P.hs.includes(o)):pool[0];", "pool.find(o=>!P.hs.includes(o)):pool[0];if(t||!P.hk)sfx('skill_shadow_step',{p:P.hk?1.12:1});"),
 # the knife loop in step(): tell hurtFoe which projectile strikes; a thrown dagger that sticks in a foe
 ("k.hit.push(o);", "k.hit.push(o);sw2PJ=[k,o,ST.time];"),
 ("{o.stuck=(o.stuck||0)+1;", "{sfx('dagger_stick',{x:o.x});o.stuck=(o.stuck||0)+1;"),
]
txt=base;bad=0
for o,n in E:
    c=txt.count(o)
    if c!=1: print('NOT UNIQUE',c,repr(o));bad=1;continue
    if o not in n: print('NOT AN INSERT',repr(o))
    txt=txt.replace(o,n)
if bad: sys.exit(1)
json.dump([{'old_text':o,'new_text':n} for o,n in E],open(W+'edits.json','w',encoding='utf-8'),ensure_ascii=False,indent=0)
open(W+'page.html','w',encoding='utf-8').write(txt)
print(len(E),'edits written')
