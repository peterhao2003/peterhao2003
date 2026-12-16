from mkE import put
put('07_exe_blade',[
 ("const st={ba:1,lean:0,bow:0,aura:0,fl:-1,pool:0,arm:0,hd:0,wd:null}",
  "const st={ba:1,lean:0,bow:0,aura:0,fl:-1,pool:0,arm:0,hd:0,wd:null,rv:1}"),
 ("B.x=bx;B.y=by;B.f=td;spark(bx", "B.x=bx;B.y=by;B.f=td;st.rv=0;spark(bx"),
 ("[2.7,3.0,u=>{const e=ease(u);st.lean=lerp(.4,-.3,e);", "[2.7,3.0,u=>{const e=ease(u);st.rv=eOut(Math.min(1,u*1.5));st.lean=lerp(.4,-.3,e);"),
 ("lean();drawB();g.restore()}",
  "lean();\n    /* while he holds the hero in front of him his blade (held level, 60 long) is hidden behind their body: drawn, it came out through their far side. Only the hilt shows; it slides back out as he swings them up */\n    if(st.rv<1){const x0=18+64*st.rv;g.beginPath();g.rect(B.x-300,B.y-300,600,600);g.rect(B.f>0?B.x+x0:B.x-82,B.y-24,82-x0,12);g.clip('evenodd')}\n    drawB();g.restore()}"),
])
