# builds edits.json for wire-bosses (prefix sw4), attempt 2. Every edit is an insertion: the old_text stays intact inside new_text
# (except the axe catch and two others marked swap, where the call has to sit inside a closing brace).
# usage: python3 -I build.py   (writes edits.json, checks each anchor is unique in base.html, then applies it to page.html)
import json,os,subprocess,sys
D=os.path.dirname(os.path.abspath(__file__));KIT=os.path.dirname(os.path.dirname(D))
base=open(os.path.join(KIT,'base.html'),encoding='utf-8').read()
E=[]
def after(old,add):E.append({'old_text':old,'new_text':old+add})
def before(old,add):E.append({'old_text':old,'new_text':add+old})
def swap(old,new):E.append({'old_text':old,'new_text':new})

MINI_BLOCK='''/* ---------- sounds of the mini bosses (sw4) ----------
   A wind-up plays the sound of its warning colour (w blue, r red, s purple, as TELC) once, on its first tick: sw4W runs every tick of the wind state and
   plays when the move in hand changed or its clock went up, so it also catches the feint's lunge, the riposte's answer and moves started from elsewhere.
   A move that goes off plays m_ + its id; SW4M names the ids whose sound has another name ('' = none: the riposte stance that nobody strikes ends quietly).
   k asks the sound engine for the boss's own version of a sound when it has one; the pitch follows the boss's size (the golem lowest, the duelist highest).
   The laugh's clock is ST.time, which step() advances (T only moves in frame()) */
const SW4M={axe:'m_axe_throw',bolts:'m_bolt',circles:'m_circle',pillars:'m_pillar',rocks:'m_rockslide',ray:'m_ray_aim',ripcut:'m_ripcut',riposte:''},
 SW4P={warlord:.95,archmage:1.08,golem:.82,necro:.92,duelist:1.12,champion:1},SW4T={w:'tel_blue',r:'tel_red',s:'tel_purple'};
function sw4T(c,x){if(SW4T[c])sfx(SW4T[c],{x})}
function sw4O(o,v){return{x:o.x,k:o.t,p:SW4P[o.t]||1,v}}
function sw4S(n,o,v){sfx(n,sw4O(o,v))}
/* the two walls of a bone cage rise in the same tick: only the first plays (a wall that rose this tick still has l===m) */
function sw4Wall(a){if(!eshots.some(b=>b!==a&&b.kind==='bwall'&&b.w<=0&&b.l===b.m))sfx('m_bone_wall',{x:a.x})}
function sw4W(o){if(o.mv!==o.sw4m||o.tm>=o.sw4t)sw4T(o.tel,o.x);o.sw4m=o.mv;o.sw4t=o.tm}
function sw4Go(o){let id='';for(const k in MV)if(MV[k]===o.mv){id=k;break}
 const n=id in SW4M?SW4M[id]:'m_'+id;if(id&&n)sw4S(n,o)}
'''
COUNT_BLOCK='''
/* ---------- sounds of Count Carmine (sw4) ----------
   Every move plays c_ + its id the moment he starts it (SW4C names the ids whose sound has another name), with the sound of its warning colour if his glow
   shows one from the start (SW4CT: the colours drawB gives him). The thrust does not come through bossStart: wind() plays its warning (the final one red,
   as drawn) and the strike its sound. Moves whose blow comes later play a second sound when it lands or flies (c_wave_slam, c_cast_fly ...) */
const SW4C={tp:'c_teleport',sky:'c_teleport',cheq:'c_chequer',duel:'c_circle'},
 SW4CT={cast:'r',wave:'r',floor:'r',geyser:'r',tide:'r',smash:'r',lance:'r',mirror:'r',duel:'r',stars:'r',rise:'r',cheq:'r',nova:'r',swarm:'r',grab:'s',vortex:'s',brand:'s',blades:'w',fleche:'w'};
function sw4CStart(a){sfx(SW4C[a]||'c_'+a,{x:B.x});sw4T(SW4CT[a],B.x)}
/* he laughs when one of his heavy moves (those that take a share of your health: pc) lands on you, at most once every 6 s */
function sw4Laugh(){if(!B||B.s==='dying'||ST.time<(B.sw4l||0))return;B.sw4l=ST.time+6;sfx('c_laugh',{x:B.x})}'''

# ---- new code blocks, next to the code they serve
before("/* ================= Count Carmine ================= */",MINI_BLOCK)
after("const BRED='#ff2d55';",COUNT_BLOCK)

# ---- mini bosses: the two generic hooks (miniAI's wind state), intro, phase, defeat
before("if(o.mv.hold)","sw4W(o);")
before("const r=o.mv.go(o)","sw4Go(o);")
after("blocks the way!',3)",",sfx('mini_roar',{x:(enemies.find(e=>e.mini)||P).x,k:CUR.mini})")
after("ring(o.x,cy(o),100,'#ffffff');","sw4S('mini_phase',o);")
after("PL.forEach(p=>{p.warn=0});","sw4S('mini_down',o);")

# ---- mini bosses: second moments inside single moves (each edit can be dropped on its own)
after("if(o.on&&o.e>.2){","sw4S('m_land',o);")                                  # the leap lands
after("if(nx!==o.x){","sw4S('m_crash',o);")                                       # a rush slams into the end of the arena
after("after(.35,()=>{if(!o.dead)","sw4S('m_beam',o,.85),")                       # the beam's second wave
after("o.f=P.x>o.x?1:-1;o.inv=0;","sfx('m_vanish',{x:o.x,k:o.t,p:1.25,v:.8});")  # the vanish: he reappears behind you
swap("<30)return false}","<30)return sfx('m_axe_catch',{x:a.x}),false}")          # the axe back in his hand
after("spark(o.x,o.y-40,'#ffffff',12)",";sw4S('m_riposte',o)")                   # the riposte stance is struck: he answers
after("a.an=Math.atan2(P.y-26-a.y,P.x-a.x);","else if(!a.sw4k){a.sw4k=1;sw4T('r',a.x)}")   # the ray holds still and turns red
after("if(!a.fi){a.fi=1;","sfx('m_ray',{x:a.x});")                               # the ray fires
after("if(a.w<=0){a.m=a.l;","sw4Wall(a);")                    # the bone walls rise

# ---- Count Carmine: the generic hook, the thrust, intro, phases, the Blood Shield, laugh, death
before("if(a==='bats'){","sw4CStart(a);")
after("?.24+rnd()*.08:.5)",";sw4T(B.kind==='final'?'r':'w',B.x)")
after("B.s='strike';B.t=.12;","sfx(B.kind==='final'?'c_final_thrust':'c_thrust',{x:B.x});")
after("rises from his throne',2.8)",",sfx('boss_intro',{x:B?B.x:P.x})")
after("ring(B.x,B.y,200,'#ff3b5c');","sfx(n===2?'c_shield_up':'c_eclipse',{x:B.x});")
after("say('The blood shield reforms',1.2)",";sfx('c_shield_up',{x:B.x,v:.7})")
after("B.t=2.4;B.sb=6;","sfx('c_shield_break',{x:B.x});")                       # a heavy blow or a skill
after("B.wz=0;if(B.guard){","sfx('c_shield_break',{x:B.x});")                   # a parried thrust
after("1.8+frz();if(B.guard){","sfx('c_shield_break',{x:B.x});")                # a parried Fleche
after("shake=Math.max(shake,9);hurtV=.35;","if(pc&&d>0&&B)sw4Laugh();")   # (not hurtV=.35; alone: water adds a second one; not after P.hurt=iv||.7;: wire-hero inserts there)
before("say('Count Carmine falls!'","sfx('c_death',{x:B.x});")

# ---- Count Carmine: second moments inside single moves (each edit can be dropped on its own)
swap("(i-(n-1)/2)*.2);B.s='recover';B.t=.8","(i-(n-1)/2)*.2);sfx('c_cast_fly',{x:B.x});B.s='recover';B.t=.8")     # cast: the crescents leave his hand
before("shake=Math.max(shake,12);blasts.push({x:B.x,y:G,r:60","sfx('c_wave_slam',{x:B.x});")   # wave: the blade hits the floor, two waves run out
swap("'#ff3b5c',8)};thr();","'#ff3b5c',8);sfx('c_blades_throw',{x:B.x})};thr();")             # blades: each of the two throws
after("B.s='dive2';B.t=.6;","sw4T('r',B.x);")                                    # dive: he hangs above you, the landing glows red
after("spark(B.x,G,'#ff3b5c',26);","sfx('c_dive_land',{x:B.x});")               # dive: he lands
after("mkZone(B.x,br(150),.3,bd(24),'#c58bff',bpc());","sfx('c_vortex_burst',{x:B.x});")
after("B.s='swarm2';B.sd=B.f;B.sn=2;","sfx('c_swarm_sweep',{x:B.x});")           # swarm: the sweep, there
swap("B.sd=-B.sd;B.hitd=0}","B.sd=-B.sd;B.hitd=0;sfx('c_swarm_sweep',{x:B.x,v:.8})}")          # ... and back
after("B.s='grab2';B.t=.36;","sfx('c_grab_lunge',{x:B.x});")                    # purple lunge
after("B.hp=Math.min(B.mh,B.hp+60);","sfx('c_drain',{x:B.x});")                 # ... it drains you
after("B.y=G-34;B.sn--;","sfx('c_smash_land',{x:B.x,v:B.sn>0?.8:1});")          # jump smash: each landing
after("const off=B.nv*.5,n=10;B.nv++;","sfx('c_nova_ring',{x:B.x,v:B.nv>1?.85:1});")   # nova: each ring of orbs
after("spark(B.x+B.f*56,B.y-70,'#ff3b5c',14);","sfx('c_rise_cut',{x:B.x});")    # rising crescent: the cut
before("eshots.push({kind:'clone',","sfx('c_mirror_charge',{x:sd>0?16:WW-16});")   # mirror: each phantom charges
after("ring(x,G-120,70,BRED)}","sfx('c_circle_walls',{x:P.x});")                # circle of blood: the walls rise
after("B.s='fl2';","sfx('c_fleche_lunge',{x:B.x});")                             # fleche: the lunge
after("B.s='fl1';B.t=1;B.ax=P.x;","sfx('c_teleport',{x:B.x});sw4T('w',B.x);")   # fleche, Eclipse: back to the far end for the second salute
after("B.wz--;B.s='tp';","sfx('c_teleport',{x:B.x});")                           # waltz: each blink to the other side

for i,e in enumerate(E):
    c=base.count(e['old_text'])
    if c!=1:print('anchor',i,'found',c,'times:',e['old_text']);sys.exit(1)
json.dump(E,open(os.path.join(D,'edits.json'),'w',encoding='utf-8'),indent=1,ensure_ascii=False)
print(len(E),'edits written')
r=subprocess.run(['python3','-I',os.path.join(KIT,'apply.py'),os.path.join(D,'edits.json'),os.path.join(KIT,'base.html'),os.path.join(D,'page.html')],capture_output=True,text=True)
print(r.stdout.strip(),r.stderr.strip())
