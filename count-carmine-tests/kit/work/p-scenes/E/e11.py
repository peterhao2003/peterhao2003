from mkE import put
put('11_exe_rest',[
 ("EXE.count=c=>{", "/* ps: how each weapon the hero lets fall comes to rest on the floor: [height of the grip above the floor, angle], measured from weapon2's drawing\n   (t/m_weap.js): the sword and the rapier lie on guard and tip, the axe on its lower bit and butt, the trident on a prong and its butt spike, the bow on its side */\nconst psRest={0:[8,.14],1:[3,0],2:[9.1,-.4],3:[6,PI/2],4:[10,0],5:[8,.12],6:[4.6,-.1]};\nEXE.count=c=>{"),
 ("const fl=y1-(c.w===3?6:3),lie=c.w===3?PI/2:0;", "const rs=psRest[c.w]||[3,0],fl=y1-rs[0],lie=rs[1];"),
])
