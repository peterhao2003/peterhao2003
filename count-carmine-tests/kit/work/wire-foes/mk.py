#!/usr/bin/env python3 -I
# builds edits.json (insert-only sound wiring of the ordinary foes, prefix sw3) and page.html
import json, subprocess, os
D = os.path.dirname(os.path.abspath(__file__))
KIT = os.path.dirname(os.path.dirname(D))
base = open(os.path.join(KIT, 'base.html'), encoding='utf-8').read()

HELP = r"""/* ---------- foe sounds (sw3, 1.5.0) ----------
   sw3s(n,o,v,p): sound n at foe o's x, at most once per name per tick (ST.time only moves in step), so a crowd acting together makes one sound.
   Silent off the play screen (foes keep moving behind the defeat screen). A split elite's child sounds higher.
   SW3Z: a foe's pitch by its size (bigger is lower); SW3B: the blow of each melee foe [name, volume, pitch]; SW3D: deaths that have their own name */
const sw3at={};
function sw3s(n,o,v,p){if(mode!=='play')return;const t=ST.time;if(sw3at[n]===t)return;sw3at[n]=t;sfx(n,{x:o.x,v:v===undefined?1:v,p:(p||1)*(o.child?1.25:1)})}
const SW3Z={bat:1.6,slime:1.3,tgob:1.25,goblin:1.15,rogue:1.15,harpy:1.15,archer:1.1,sniper:1.1,spitter:1.05,bomber:1.05,wolf:1,shaman:1,skeleton:1,soldier:.95,zombie:.85,wraith:.9,knight:.85,brute:.7};
const SW3B={goblin:['goblin_attack',.8,1],zombie:['knight_swing',.7,.8],rogue:['knight_swing',.6,1.25],skeleton:['knight_swing',.7,1.1],knight:['knight_swing',.9,.95],soldier:['knight_swing',.8,1.05],brute:['brute_swing',1,1]};
const SW3D={slime:'slime_die',goblin:'goblin_die',tgob:'goblin_die',zombie:'zombie_die'};
const sw3v=o=>clamp(.5+((EN[o.t]&&EN[o.t].hp)||20)/220,.5,1);   /* louder for a tougher foe: a bat .54, a goblin .65, a brute 1 */
/* the first tick a foe acts (after the arrival scene): the treasure goblin jingles, an elite shows its aura */
function sw3Seen(o){if(o.sw3n)return;o.sw3n=1;if(o.t==='tgob')sw3s('tgob_jingle',o);if(o.els)sw3s('elite_spawn',o,.8)}
/* a melee foe draws back: the zombie groans, the others a wind-up pitched by size */
function sw3Wind(o){if(o.t==='zombie')sw3s('zombie_groan',o,.8);else sw3s('foe_windup',o,sw3v(o)*.8,SW3Z[o.t]||1)}
function sw3Blow(o){const b=SW3B[o.t];if(b)sw3s(b[0],o,b[1],b[2])}
/* a ranged foe starts its attack, then lets fly */
function sw3Aim(o){if(o.t==='archer')sw3s('bow_draw',o,.6,1.1);else if(o.t==='shaman')sw3s('shaman_cast',o,.8);else sw3s('foe_windup',o,.55,1.2)}
function sw3Shot(o){if(o.t==='spitter')sw3s('spitter_spit',o,.8);else if(o.t==='archer')sw3s('archer_shot',o,.8);else if(!o.gz)sw3s('bolt_fly',o,.7)}
/* death cry: by type where there is a name, otherwise foe_die by size. Mini bosses have miniDown's, totems lootFrom's, and a bomber that blew itself up its bang */
function sw3Die(o){if(o.mini||o.t==='totem'||(o.t==='bomber'&&o.s==='wind'&&o.tm<=0))return;
 const n=SW3D[o.t];sw3s(n||'foe_die',o,sw3v(o)*(o.child?.75:1),n?1:SW3Z[o.t]||1);if(o.t==='tgob')sw3s('tgob_jingle',o,.9,.9)}
/* an explosive elite: a fuse at its death, the bang when its circle goes off (unless the circle is gone). sw6q keeps the shots' generic zone sound off it */
function sw3Boom(o){sw3s('bomber_fuse',o,.8,1.2);const x=o.x;after(.75,()=>{if(zones.some(z=>z.x===x&&z.r===72&&z.c==='#ff8a3a'))sw3s('bomber_boom',{x},.85,1.1)})}
"""

E = []
def ed(old, new):
    E.append({'old_text': old, 'new_text': new})

BAN = "/* ================= enemies ================= */\n"
ed(BAN, BAN + HELP)
# spawning: one sound per wave from the edges (elites in it add elite_spawn through sw3Seen)
ed("function edgeWave(n,c){", "function edgeWave(n,c){sfx('foe_spawn',{x:P.x,v:.8});")
# kill: the zombie collapses, the death cry, the splitter splits, the explosive one goes off
ed("o.rev=1;", "o.rev=1;sw3s('zombie_die',o,.6,1.15);")
ed("lootFrom(o);ghosts", "sw3Die(o);lootFrom(o);ghosts")
ed("if(has(o,'split')&&!o.child)", "if(has(o,'split')&&!o.child)sw3s('sw3_elite_split',o);\n if(has(o,'split')&&!o.child)")
ed("if(has(o,'boom'))zones.push({", "if(has(o,'boom'))sw3Boom(o),zones.push({sw6q:1,")
# stun knocks a phased wraith solid
ed("if(o.t==='wraith')o.phz=0}", "if(o.t==='wraith'){if(o.phz)sw3s('wraith_phase',o,.7,.8);o.phz=0}}")
# bat: a screech as it dives in (within 170 px, again only after it has been 260 px away), a pop as it bites and is gone
ed("v=150*sl;", "v=150*sl;if(d>260)o.sw3d=0;else if(d<170&&!o.sw3d){o.sw3d=1;sw3s('bat_screech',o,o.boss?.55:.7)}")
ed("if(d<26&&foeHit(o,o.dm||7,8,34)){", "if(d<26&&foeHit(o,o.dm||7,8,34)){sw3s('foe_die',o,.4,1.6);")
# harpy
ed("o.s='wind';o.tm=.5}", "sw3s('foe_windup',o,.6,1.3);o.s='wind';o.tm=.5}")
ed("o.s='swoop';", "sw3s('harpy_swoop',o);o.s='swoop';")
# wraith: solid to strike, the strike, phased again
ed("o.s='wind';o.tm=.55;o.phz=0", "sw3s('wraith_phase',o,.7,1.1);o.s='wind';o.tm=.55;o.phz=0")
ed("o.af=.15;if(foeHit(o,EN.wraith", "o.af=.15;sw3s('wraith_strike',o);if(foeHit(o,EN.wraith")
ed("if(o.s==='stagger'){o.phz=0;o.tm-=dt;if(o.tm<=0){", "if(o.s==='stagger'){o.phz=0;o.tm-=dt;if(o.tm<=0){sw3s('wraith_phase',o,.6,.9);")
ed("else{o.tm-=dt;if(o.tm<=0){o.s='idle';o.tm=1.2}}", "else{o.tm-=dt;if(o.tm<=0){sw3s('wraith_phase',o,.6,.9);o.s='idle';o.tm=1.2}}")
# sniper: aim, the line locks, the shot; a parried arrow flies back
ed("o.s='wind';o.tm=SNA;", "sw3s('sniper_aim',o,.6);o.s='wind';o.tm=SNA;")
ed("if(o.tm>SNL)", "if(o.tm<=SNL&&o.tm+dt>SNL)sw3s('sw3_sniper_lock',o,.6);if(o.tm>SNL)")
ed("spark(bx,y,'#ffd24a',8);", "sw3s('sniper_shot',o);spark(bx,y,'#ffd24a',8);")
ed("function deflect(a){", "function deflect(a){sfx('arrow_deflect',{x:a.x});")
# upE: first tick, the guard comes back, the zombie gets up
ed("o.px=o.x;", "sw3Seen(o);o.px=o.x;")
ed("if(o.gt<=0&&e.guard&&!o.noG)o.guard=1", "if(o.gt<=0&&e.guard&&!o.noG){if(!o.guard)sw3s('sw3_guard_up',o,.6);o.guard=1}")
ed("o.tm=.5;spark(o.x,o.y-10,'#7a9a5a',12)", "o.tm=.5;sw3s('zombie_groan',o,.9,.8);spark(o.x,o.y-10,'#7a9a5a',12)")
# treasure goblin and the thief
ed("say('The treasure goblin got away'", "sw3s('tgob_escape',o);say('The treasure goblin got away'")
ed("o.on=false}}else if(ad<360)", "o.on=false;sw3s('tgob_jingle',o)}}else if(ad<360)")
ed("o.on=false}}else if(ad<420)", "o.on=false;sw3s('sw3_foe_vault',o,.7)}}else if(ad<420)")
ed("P.dg--;o.loot=1;", "P.dg--;o.loot=1;sw3s('thief_steal',o);")
# goblin ducks; slime hops (near ones only) and slams into you
ed("o.duck=.45;", "o.duck=.45;sw3s('sw3_goblin_duck',o,.7);")
ed("o.vy=-340;", "o.vy=-340;if(ad<600)sw3s('slime_hop',o,.5);")
ed("foeHit(o,e.dmg,8,30))o.cd=.9", "foeHit(o,e.dmg,8,30))sw3s('slime_hop',o,.7,.7),o.cd=.9")
# bomber
ed("if(ad<60&&Math.abs(P.y-o.y)<70){", "if(ad<60&&Math.abs(P.y-o.y)<70){sw3s('bomber_fuse',o);")
ed("shake=Math.max(shake,10);blast(o.x,85", "sw3s('bomber_boom',o);shake=Math.max(shake,10);blast(o.x,85")
# archer, spitter, shaman
ed("o.s='wind';o.tm=o.t==='shaman'", "sw3Aim(o);o.s='wind';o.tm=o.t==='shaman'")
ed("if(o.t==='spitter')lob(", "sw3Shot(o);if(o.t==='spitter')lob(")
# wolf
ed("o.s='crouch';o.tm=.35", "sw3s('wolf_growl',o,.8);o.s='crouch';o.tm=.35")
ed("o.s='leap';", "sw3s('wolf_leap',o);o.s='leap';")
# melee foes: wind-up, blow, a parry drops a guard; the skeleton's throw
ed("if(o.t==='skeleton'&&ad>200&&ad<440&&o.cd<=0&&o.tm<=0){", "if(o.t==='skeleton'&&ad>200&&ad<440&&o.cd<=0&&o.tm<=0){sw3s('foe_windup',o,.6,1.1);")
ed("if(ad<e.r&&o.tm<=0&&Math.abs(P.y-o.y)<70){", "if(ad<e.r&&o.tm<=0&&Math.abs(P.y-o.y)<70){sw3Wind(o);")
ed("o.af=.15;if((e.dmg||0)>=16)", "o.af=.15;sw3Blow(o);if((e.dmg||0)>=16)")
ed("if(e.guard){o.guard=0;o.gt=7}", "if(e.guard){if(o.guard)sw3s('guard_break',o,.6);o.guard=0;o.gt=7}")
ed("lob(o,'bone',9);", "sw3s('sw3_bone_throw',o,.7);lob(o,'bone',9);")

# every anchor must be unique in base (apply.py checks again, in order)
for e in E:
    n = base.count(e['old_text'])
    assert n == 1, (n, e['old_text'])
json.dump(E, open(os.path.join(D, 'edits.json'), 'w'), indent=1)
subprocess.run(['python3', '-I', os.path.join(KIT, 'apply.py'), os.path.join(D, 'edits.json'), os.path.join(KIT, 'base.html'), os.path.join(D, 'page.html')], check=True)
print(len(E), 'edits')
