# builds edits.json (sound wiring of the hero's body: movement and defence). Run: python3 -I mk.py
import json,os
D=os.path.dirname(os.path.abspath(__file__))
E=[]
def e(o,n):E.append({'old_text':o,'new_text':n})

# helpers, in a new block right before upP
e("function upP(dt){",
"""/* hero sounds (wire-hero): a footfall each time the walk cycle plants a foot; a heartbeat when health first falls under 30%,
   then every 4 s while it stays low; one hero_no_stamina per press of dash (C), light (E) or heavy (R) that finds too little stamina */
function sw1Step(){const n=Math.floor(P.wt/PI-.5);if(n===P.sw1ft)return;P.sw1ft=n;sfx('hero_step',{v:P.blk?.3:.5,p:n&1?1.04:.96})}
function sw1Tick(dt){const s=P.sw1ns||(P.sw1ns={});
 for(const k of 'cer'){const d=D[k]||0;if(d<=0||d>(s[k+'0']||0))s[k]=0;s[k+'0']=d}   /* a new press (or none buffered) may sound again */
 P.sw1hb=(P.sw1hb===undefined?9:P.sw1hb)+dt;if(mode==='play'&&P.hp>0&&P.hp<P.mh*.3&&P.sw1hb>=4){P.sw1hb=0;sfx('hero_low_health')}}
function sw1NoSt(k){const s=P.sw1ns||(P.sw1ns={});if(!k||s[k])return;s[k]=1;sfx('hero_no_stamina')}
function upP(dt){""")
# per-frame: key presses and the heartbeat (before the dash so a fresh press is seen first)
e("const busy=P.stun>0||!!P.sk0,","sw1Tick(dt);const busy=P.stun>0||!!P.sk0,")
# dash: plain, vampire bat dash (also the rapier's blink), Phantom Cloak; a dash pressed without the stamina for it
e("if(P.vamp&&P.w===5)blink()}",
  "sfx(P.vamp?'hero_dash_bat':P.phantom?'hero_dash_phantom':'hero_dash');if(P.vamp&&P.w===5)blink()}\n"
  "  if(!busy&&(!P.act||(P.act==='H'&&bo('dcan')))&&P.dash<=0&&P.dcd<=0&&P.st<dco&&D.c>0)sw1NoSt('c');")
# jump and air jumps (each extra air jump a little higher)
e("P.vy=-560;","P.vy=-560;sfx('hero_jump');")
e("P.flip=.42;","P.flip=.42;sfx('hero_jump_air',{p:1+.08*(P.jc-2)});")
# landing: louder and lower from higher; the Cloud Boots stomp lower still; skills that land (Air Smash, Jump Smash) make their own sound
e("if(P.on&&P.vyp>300){",
  "if(P.on&&P.vyp>120&&!P.sk0){const q=Math.min(1,(P.vyp-120)/900);sfx('hero_land',{v:.15+.85*q,p:P.boots&&P.vyp>520?.8:1.1-.25*q})}\n  if(P.on&&P.vyp>300){")
# footsteps from the walk cycle
e("P.mv&&P.on){P.wt+=dt*14;","P.mv&&P.on){P.wt+=dt*14;sw1Step();")
# guard raised, parry window missed (the 1 s lock-out starts)
e("P.bt=P.pcd>0?9:0;P.pok=0}","P.bt=P.pcd>0?9:0;P.pok=0;sfx('hero_guard_up',{v:.5})}")
e("&&!P.pok)P.pcd=PCD}","&&!P.pok){P.pcd=PCD;sfx('hero_parry_miss',{v:.45})}}")
e("&&!P.pok)P.pcd=PCD;","&&!P.pok){P.pcd=PCD;sfx('hero_parry_miss',{v:.45})}")
# light or heavy attack pressed without the stamina for it
e("{tap('x');throwShield()}}","{tap('x');throwShield()}\n   else sw1NoSt(D.e>0&&P.st<w.L.s?'e':D.r>0&&P.st<w.H.s?'r':'')}")
# parry
e("function parryFx(x,y){P.pok=1;","function parryFx(x,y){P.pok=1;sfx('hero_parry',{x});")
# a blow stopped by the guard, or the guard broken by it
e("P.th,'X'));return 3}","P.th,'X'));sfx(P.blk?'hero_block':'guard_break',{x:o.x,v:Math.min(1,.55+cost/40)});return 3}")
# the hook stopped by the guard (mini boss move table: hot spot)
e("10*sm());spark(a.x,a.y,'#8fdcff',6)}","10*sm());spark(a.x,a.y,'#8fdcff',6);sfx('hero_block',{x:a.x})}")
# a foe shot stopped by the guard
e("35:10)*sm());spark(a.x,a.y,'#8fdcff',6);","35:10)*sm());spark(a.x,a.y,'#8fdcff',6);sfx('hero_block',{x:a.x,v:a.kind==='snipe'?1:.7});")
# hurt: louder and lower with the share of max health the hit takes (touching a foe goes through here too)
e("P.hurt=iv||.7;","P.hurt=iv||.7;{const q=Math.min(1,x/P.mh*3);sfx('hero_hurt',{v:.5+.5*q,p:1.08-.28*q})}")
# falling off the chase island
e("hurtV=.4;","hurtV=.4;sfx('hero_hurt',{v:.85});")
# last stand: Second Wind, Warded Helm; no last stand left: death
e("say('Second Wind!',1.8);","sfx('hero_second_wind');say('Second Wind!',1.8);")
e("P.hurt=P.helm;","P.hurt=P.helm;sfx('hero_second_wind',{p:.85});")
e("return false}\n/* the goblin","sfx('hero_death');return false}\n/* the goblin")
# the goblin race ducks
e("P.dk=.4;","P.dk=.4;sfx('hero_duck');")
# full heal
e(";spark(P.x,P.y-30,'#7dff9b',24)",";sfx('hero_heal');spark(P.x,P.y-30,'#7dff9b',24)")
# weapon switch, keys 1 and 2
e("P.w=cw[i];P.wsw=.3;","P.w=cw[i];P.wsw=.3;sfx('hero_switch_weapon',{p:[1,.94,.86,1.08,1.14,1.04,.9][P.w]||1});")
json.dump(E,open(os.path.join(D,'edits.json'),'w'),indent=1)
print(len(E),'edits')
