# the edits, in order (each fix adds its own)
# FIX sound limits: recipes whose dry peak went over 1.0 in the engine's render test, or near it (noise makes a peak vary by about 20% from one
# play to the next, so each loud recipe was rendered 5 times: runs/probe-max.txt), get a recipe-level volume v so the worst peak lands near 0.8
PRV={'hero_parry':.67,
 'hit_heavy':.63,
 'guard_break':.61,
 'skill_quake':.44,
 'air_smash':.47,
 'sniper_shot':.78,
 'bomber_boom':.33,
 'elite_boom':.49,
 'thunder_strike':.62,
 'forge_hammer':.58,
 'mini_roar_golem':.48,
 'mini_phase_golem':.50,
 'm_land':.51,
 'm_slam':.48,
 'm_smash':.30,
 'm_bash':.67,
 'c_dive_land':.47,
 'c_smash':.34,
 'c_shield_break':.59,
 'c_eclipse':.72,
 'c_death':.68,
 'totem_break':.69,
 'c_nova':.74,
 'hit_crit':.78,
 'shield_bash':.80,
 'mini_down':.80,
 'm_floor_golem':.83,
 'shield_return_hit':.84,
 'camp_hammer':.84,
 'm_shatter':.85,
 'c_brand':.85,
 'c_geyser':.86}
for n,v in PRV.items():ed('\n '+n+":{w:",'\n '+n+':{v:'+('%.2f'%v).lstrip('0')+",w:")
# FIX fish look: at game size the pale sea-green fins vanished on grass and on lagoon water, so the race read as "a knight with a green face".
# The fins are now coral (a warm colour that stands out on teal skin, green grass, lagoon water and night) and bigger: the ear fin, the crest,
# a taller dorsal sail and a wider forked tail break the knight's outline in every outfit
ed("fin:'rgba(170,240,232,.9)',ray:'#2a7f78',","fin:'rgba(255,138,106,.95)',ray:'#a83c26',")
ed("a see-through membrane with a scalloped edge","a coral membrane with a scalloped edge")
ed(""" const s=fiSp,sw=cs*.1+cw*.15,b=[],t=[];
 for(let i=0;i<4;i++){const y=-39+i*2.9+by;b.push(-7.9-i*.15,y);t.push(-7.9-(4.4-i*.7)*s-sw*(.4+i*.15),y-2.6+i*.9)}fiFin(b,t,0,.3);
 const tx=-10.6-cs*.2,ty=-23.4+by+cw*.3;
 g.fillStyle=fiCol.sk;g.lineWidth=1.1;g.beginPath();g.moveTo(-5.6,-26.6+by);g.quadraticCurveTo(-8.2,-25.6+by,tx,ty-1.3);g.lineTo(tx,ty+1.3);g.quadraticCurveTo(-8.2,-21+by,-5.6,-21.4+by);g.closePath();g.fill();g.stroke();
 fiFan(tx+.5,ty,PI-.75,PI+.75,[6.4,4.2,3,4.2,6.4],.05,s,0,1.1)}""",
""" const s=fiSp,sw=cs*.1+cw*.15,b=[],t=[],L=[7.4,7,6,4.6,3];   /* the dorsal sail: five spines, tallest at the shoulder, so it shows above the cape */
 for(let i=0;i<5;i++){const y=-40+i*2.7+by;b.push(-7.6-i*.12,y);t.push(-7.6-L[i]*.82*s-sw*(.4+i*.15),y-L[i]*.5*s+i*.4)}fiFin(b,t,0,.3);
 const tx=-11.4-cs*.2,ty=-23.4+by+cw*.3;
 g.fillStyle=fiCol.sk;g.lineWidth=1.1;g.beginPath();g.moveTo(-5.6,-26.6+by);g.quadraticCurveTo(-8.6,-25.6+by,tx,ty-1.4);g.lineTo(tx,ty+1.4);g.quadraticCurveTo(-8.6,-21+by,-5.6,-21.4+by);g.closePath();g.fill();g.stroke();
 fiFan(tx+.5,ty,PI-.8,PI+.8,[9.4,6.4,4.6,6.4,9.4],.05,s,0,1.1)}""")
ed("function fiEar(hy){fiFan(-1.4,hy+2.2,PI-.55,PI+.5,[5.4,7,6.2],.04,fiSp,0,.7)}","function fiEar(hy){fiFan(-1.2,hy+2.4,PI-.62,PI+.58,[7.6,9.8,8.4],.05,fiSp,0,.7)}")
ed("H=[2.2,3,3.4,3],sw=cs*.06;","H=[3.2,4.6,5.4,4.6],sw=cs*.06;")
ed("t.push(x+Math.cos(a)*h-1.4-sw*(i/3),","t.push(x+Math.cos(a)*h-1.8-sw*(i/3),")
# FIX fish speed: "30% faster inside the water" held only for walking; a fish's dash was 25% SHORTER in water and swimming up and down was a human's.
# Now the dash and holding S to swim down are 30% faster for the sea race. Holding W to swim up is left as it is: at 1.3 the fish shot past the
# float point and popped out of the water once (tests/pr-float.js); strokes (tap W) and the leap out stay as they are
ed("P.dsp=700*(1+.08*P.sk.swi)*(wtIn(P)?.75:1)","P.dsp=700*(1+.08*P.sk.swi)*(wtIn(P)?P.fish?1.3:.75:1)")
ed("else if(K.s&&free)v+=(230-v)*Math.min(1,dt*3);","else if(K.s&&free)v+=(230*(P.fish?1.3:1)-v)*Math.min(1,dt*3);")
ed("never runs out of air, swims 30% faster than it runs and hits 20% harder in the water.","never runs out of air, swims 30% faster than it runs (its dash and its dive too) and hits 20% harder in the water.")
# FIX Sound tab: the paragraph under "Sound list" repeated the heading's note (press the play button to hear one) and pushed the list down,
# so at 760 px wide only half a row of sounds showed. One short line now says what the heading does not
ed('''<p class="info">Every sound the game can make. Press &#9654; to hear one; "Play all" plays a whole family, one after another. Each sound is a short recipe in the table SFX of the game file, under the name shown here.</p>''',
   '''<p class="info">"Play all" plays a family one after another. Each name is that sound's recipe in the table SFX of the game file.</p>''')
# FIX blood bar HUD: at 1:1 the 3 px bar read as an underline of the Health bar, and an empty bar was invisible (a black groove on the dark box).
# Now 4 px high and its groove is a dark red, so the bar is there to see even when empty
ed("x=84,y=27,w=160,h=3;","x=84,y=26.5,w=160,h=4;")
ed("g.fillStyle='rgba(8,4,16,.8)';rr(x-1,y-1,w+2,h+2,(h+2)/2);g.fill();","g.fillStyle='rgba(74,8,26,.9)';rr(x-1,y-1,w+2,h+2,(h+2)/2);g.fill();")
