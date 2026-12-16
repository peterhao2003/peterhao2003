# builds edits.json for wire-attack: (old_text, new_text) pairs, checked for uniqueness on base.html
import json,sys
W='/private/tmp/claude-501/-Users-grasstouch/8b175d70-cd6f-41ce-a8a2-155a1ae45c2f/scratchpad/KIT/work/wire-attack/'
base=open(W+'base.html',encoding='utf-8').read()
BLOCK=r"""/* ---------- sounds of the hero's attacks (1.5.0) ----------
   sw2PJ: the projectile that is about to strike; the knife loop sets it just before its hurtFoe call, and hurtFoe takes it at once.
   sw2Hit: the sound of a blow that lands. One per tick, so a skill that strikes five foes at once makes one hit, not five.
   Indirect hits (X) and the thrown shield (T) are silent here: what caused them has its own sound */
let sw2PJ=null,sw2HT=-1;
function sw2Hit(o,a,k,crit,pj){
 if(k==='X'||k==='T'||ST.time===sw2HT)return;
 let n='hit_light',p=1/Math.sqrt(o.sc||1)*(o===B||o.mini?.9:1);   /* a bigger foe sounds lower */
 if(crit)n='hit_crit';
 else if(pj&&pj.dag){if(o.hp>0)return;}   /* a thrown dagger that sticks makes dagger_stick (knife loop); one that kills just hits */
 else if(pj&&pj.ar)n='arrow_hit',p*=k==='H'?.85:1;
 else if(k==='H'||k==='Q'||(k==='A'&&a>=16))n='hit_heavy';
 else if(pj)p*=1.15;   /* knives, blood orbs and crescents: a lighter tick */
 sw2HT=ST.time;sfx(n,{x:o.x,v:crit?1:clamp(.5+a/50,.5,1),p})}
/* the whoosh of a swing as it starts, by weapon, light or heavy. Bare fists punch, the bow draws (it sounds again when it looses, in strike),
   and a shield bash sounds when it lands, in strike. A weapon without a name here stays silent */
const SW2S=['sword','spear','axe','','dagger','rapier'];
function sw2Swing(k){
 if(P.sb)return;
 const h=k==='H';
 if(P.w===3){sfx('bow_draw',{v:h?1:.6,p:h?.85:1.15});return}
 if(P.fst){sfx('punch',{v:h?1:.7,p:h?.85:1.05});return}
 const s=SW2S[P.w];if(s)sfx('swing_'+s+(h?'_heavy':''),{p:(P.air?1.06:1)*(h?1:1+.05*P.sv)})}   /* each light of a chain a little higher */
/* heavy in the air: the weapon raised for the Air Smash, or the bow drawn for the Sky Shot */
function sw2Air(){if(P.w===3)sfx('bow_draw',{v:.8,p:1.25});else if(fists())sfx('punch',{p:.8});else{const s=SW2S[P.w];if(s)sfx('swing_'+s+'_heavy',{p:.85})}}
/* a skill as G is pressed: the ones whose big moment comes later wind up audibly (Whirl Slash, Shadow Step and Crescents strike at once and sound then) */
function sw2Sk(){const s=P.sk0;if(s==='lunge')sfx('skill_lunge');else if(s==='slam')sfx('swing_axe_heavy',{v:.7,p:.8});else if(s==='rain')sfx('bow_draw',{p:.9})}
/* a held skill takes over (G kept down): the Bat Swarm, or the Piercing Charge's run; the other held skills sound at every volley, slam or blink */
function sw2Held(sw){if(sw)sfx('skill_bat_swarm');else if(P.sk0==='lunge')sfx('skill_lunge',{p:.8})}
/* k: L light, H heavy, A skill"""
E=[
 # helper block, just before hurtFoe's comment
 ("/* k: L light, H heavy, A skill", BLOCK),
 # hurtFoe: take the projectile flag; elite shield; ward; guard; guard break; thief; the blow
 ("function hurtFoe(o,a,k){", "function hurtFoe(o,a,k){const pj=sw2PJ;sw2PJ=null;"),
 ("if(k!=='X'&&!(o.wp>0)){o.wp=.6;", "if(k!=='X'&&!(o.wp>0)){o.wp=.6;sfx('hit_guard',{x:o.x,v:.5,p:1.4});"),
 ("if(o.esh>0){o.esh-=", "if(o.esh>0){sfx('hit_elite_shield',{x:o.x,v:k==='H'||k==='Q'?1:.75});o.esh-="),
 ("if(o.esh<=0){o.esh=0;", "if(o.esh<=0){o.esh=0;sfx('guard_break',{x:o.x,v:.85,p:1.2});"),
 ("if(k==='H'||k==='A'||k==='Q'){o.guard=0;", "if(k==='H'||k==='A'||k==='Q'){sfx(o===B?'c_shield_break':'guard_break',{x:o.x});o.guard=0;"),
 ("spark(o.x-o.f*30,cy(o),'#ffffff',5);", "sfx('hit_guard',{x:o.x,p:k==='L'?1.05:.9});spark(o.x-o.f*30,cy(o),'#ffffff',5);"),
 ("o.loot=0;pops.push({x:o.x,y:cy(o)-40", "sfx('dagger_pull',{x:o.x,p:1.2});o.loot=0;pops.push({x:o.x,y:cy(o)-40"),
 ("dmg(o,a,col,crit);o.hf=.12;", "dmg(o,a,col,crit);sw2Hit(o,a,k,crit,pj);o.hf=.12;"),
 # Storm perk lightning
 ("function zap(o){", "function zap(o){sfx('sw2_zap',{x:o.x});"),
 # parry shockwave boon
 ("if(bo('shock'))pw.push(", "if(bo('shock'))sfx('sw2_parry_wave'),pw.push("),
 # daggers: pull, recall
 ("function pull(t){", "function pull(t){sfx('dagger_pull',{x:t.x});"),
 ("function recall(){", "function recall(){sfx('sw2_dagger_recall');"),
 # Q throws
 ("spark(P.x+P.f*12,P.y-40,'#ff3b5c',8);", "sfx('orb_cast',{p:n>3?.92:1});spark(P.x+P.f*12,P.y-40,'#ff3b5c',8);"),
 ("if(P.dg<=0){pops.push(", "if(P.dg<=0){sfx('ui_deny',{v:.6});pops.push("),
 ("P.dg--;P.kt=P.ktM=.3;", "P.dg--;sfx('dagger_throw');P.kt=P.ktM=.3;"),
 ("P.ktk=P.ktkM=P.kd+4}", "sfx('knife_throw',{p:n>1?.95:1});P.ktk=P.ktkM=P.kd+4}"),
 # thrown shield: refused, thrown, bounce, catch
 ("if(shK()!=='thr'){pops.push(", "if(shK()!=='thr'){sfx('ui_deny',{v:.6});pops.push("),
 ("P.shcd=SHCD}", "sfx('shield_throw');P.shcd=SHCD}"),
 ("if(o){s.hit.push(o);", "if(o){s.hit.push(o);sfx('shield_bounce',{x:s.x});"),
 ("if(d<26){P.shOut=null;", "if(d<26){P.shOut=null;sfx('shield_catch');"),
 # swings, the Velvet Waltz step
 ("P.sb=sh&&P.sv===2;", "P.sb=sh&&P.sv===2;sw2Swing(k);"),
 ("if(t){const sd=P.x<t.x?1:-1;spark(", "if(t){sfx('hero_dash_bat',{v:.8,p:1.15});const sd=P.x<t.x?1:-1;spark("),
 # strike: bow release, shield bash, the heavy axe biting the ground
 ("   return}\n  let d=a.d,", "   sfx(k==='H'?'bow_shot_heavy':'bow_shot');return}\n  let d=a.d,"),
 ("if(P.sb){const sx=", "if(P.sb){sfx('shield_bash',{v:k==='L'?.75:1,p:k==='L'?1.1:.85});const sx="),
 ("if(P.w===2&&k==='H'){const x=", "if(P.w===2&&k==='H'){sfx('sw2_axe_ground');const x="),
 # skills and air moves
 ("function crescents(){", "function crescents(){sfx('skill_crescents',{p:P.hk?1.1:1});"),
 ("function vortexBurst(){", "function vortexBurst(){sfx('sw2_bat_burst');"),
 ("function smashLand(){", "function smashLand(){sfx('air_smash',{p:.8});"),
 ("const h=plungeHit(),x=P.x;", "const h=plungeHit(),x=P.x;sfx('air_smash',{v:Math.min(1,.6+h.r/250),p:Math.sqrt(95/h.r)});"),
 ("function skyShot(){", "function skyShot(){sfx('sky_shot');"),
 ("function skyBurst(x,y,first){", "function skyBurst(x,y,first){sfx('sw2_sky_burst',{x});"),
 ("m=m||1;shake=24;", "m=m||1;sfx('skill_quake',{p:m>1?.82:1});shake=24;"),
 ("const sw=P.w===5&&P.vamp;", "const sw=P.w===5&&P.vamp;sw2Held(sw);"),
 # a skill comes off its recharge (the weapon in hand only)
 ("for(let i=0;i<P.cds.length;i++)P.cds[i]=Math.max(0,P.cds[i]-dt);", "for(let i=0;i<P.cds.length;i++){if(i===P.w&&P.cds[i]>0&&P.cds[i]<=dt)sfx('skill_ready');P.cds[i]=Math.max(0,P.cds[i]-dt)}"),
 # air heavy starts, skill starts
 ("P.sk0='smash';", "P.sk0='smash';sfx('swing_rapier_heavy',{p:.8});"),
 ("P.sk0=P.w===3?'skyshot':'plunge';", "P.sk0=P.w===3?'skyshot':'plunge';sw2Air();"),
 ("P.sk0=SKN[P.w];", "P.sk0=SKN[P.w];sw2Sk();"),
 ("P.did=1;shake=Math.max(shake,8);hst=.05;", "P.did=1;sfx('skill_whirl');shake=Math.max(shake,8);hst=.05;"),
 ("if(P.hn<=0){P.hn=.25;", "if(P.hn<=0){P.hn=.25;sfx('skill_whirl',{v:.55,p:1.15});"),
 ("P.did=1;shake=Math.max(shake,6);", "P.did=1;sfx('skill_arrow_rain',{p:P.hk?.92:1});shake=Math.max(shake,6);"),
 ("pool.find(o=>!P.hs.includes(o)):pool[0];", "pool.find(o=>!P.hs.includes(o)):pool[0];sfx('skill_shadow_step',{p:P.hk?1.12:1});"),
 # the hero's projectiles striking (knife loop in step)
 ("k.hit.push(o);const ok=hurtFoe(", "k.hit.push(o);sw2PJ=k;const ok=hurtFoe("),
 ("{o.stuck=(o.stuck||0)+1;", "{sfx('dagger_stick',{x:o.x});o.stuck=(o.stuck||0)+1;"),
]
bad=0
for o,n in E:
    c=base.count(o)
    if c!=1: print('NOT UNIQUE',c,repr(o));bad=1
if bad: sys.exit(1)
json.dump([{'old_text':o,'new_text':n} for o,n in E],open(W+'edits.json','w',encoding='utf-8'),ensure_ascii=False,indent=0)
print(len(E),'edits written')
