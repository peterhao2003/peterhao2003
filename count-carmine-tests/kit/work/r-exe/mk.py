# r-exe: builds edits.json (applies to base.html with apply.py) and page.html. Each edit: (old_text, new_text), small and local.
import json,subprocess,sys
R='/private/tmp/claude-501/-Users-grasstouch/8b175d70-cd6f-41ce-a8a2-155a1ae45c2f/scratchpad/KIT/work/r-exe'
K='/private/tmp/claude-501/-Users-grasstouch/8b175d70-cd6f-41ce-a8a2-155a1ae45c2f/scratchpad/KIT'
E=[]
def ed(o,n):E.append({'old_text':o,'new_text':n})

# 1. EXE.count: the blink behind the hero ran only if the first tick after 0.4 s came within 0.01 s (u<.05): at 60 fps he mostly stayed where he was
#    and his arm stretched across the hall. Now a one-shot beat of its own.
ed("[.4,.6,u=>{if(u<.05){B.x=bx;B.y=by;B.f=td;spark(bx,by-20,'#ff2846',12);for(let i=0;i<6;i++)scPart(c,{k:'bat',x:bx+(rnd()-.5)*50,y:by-20+(rnd()-.5)*50,vx:(rnd()-.5)*120,vy:-40-rnd()*80,l:.4,va:0})}st.ba=ease(u);SCN.fx=hx;SCN.fy=y1-60}],",
   "[.4,()=>{B.x=bx;B.y=by;B.f=td;spark(bx,by-20,'#ff2846',12);for(let i=0;i<6;i++)scPart(c,{k:'bat',x:bx+(rnd()-.5)*50,y:by-20+(rnd()-.5)*50,vx:(rnd()-.5)*120,vy:-40-rnd()*80,l:.4,va:0})}],\n  [.4,.6,u=>{st.ba=ease(u);SCN.fx=hx;SCN.fy=y1-60}],")
# 1b. EXE.count: two per-tick decays depended on the frame rate: the aura kept a different glow to the end, and his lean decayed to 0 and then snapped back to .3 at 3.5 s
ed("st.aura*=.96;SCN.z=1.12;","st.aura=Math.min(st.aura,1-e);SCN.z=1.12;")
ed("st.lean*=.95;if(SCN.t-gt>.03)","if(SCN.t-gt>.03)")
# 2. EXE.count floors: ly is the floor the thrown body lands on (a hero thrown off a ledge falls to the floor below, not onto thin air at the ledge's
#    height), it slides only along that floor, and the pose left under the panel lies there (ko.y was 20 under where the hero died: in the air it floated).
#    A hero killed in the air drops to the floor while sinking to the knees (it hung frozen in the air until the lift). Drops land on the scene's floor.
ed(" const lx=clamp(hx+td*270,50,WW-50),kx=clamp(lx+td*46,40,WW-40),ko={rot:-PI/2,y:20,limp:1,shut:1,pal:1,nb:1,f:td};",
   " const lx=clamp(hx+td*270,50,WW-50),ly=scFloor(lx,y1-2),k2=clamp(lx+td*46,40,WW-40),kx=scFloor(k2,ly-2)===ly?k2:lx,ko={rot:-PI/2,y:ly+20-P.y,limp:1,shut:1,pal:1,nb:1,f:td};")
ed("[0,()=>{SCN.z=1.16;SCN.fx=(hx+B.x)/2;","[0,()=>{c.y=y1;SCN.z=1.16;SCN.fx=(hx+B.x)/2;")
ed("hero(hx,hy,{f:f0,","hero(hx,lerp(hy,y1,u*u),{f:f0,")
ed("air:hy<y1-2?1:0})}],","air:hy<y1-2&&u<1?1:0})}],")
ed("hero(hx-td*3*e,lerp(hy,y1-30,e),","hero(hx-td*3*e,lerp(y1,y1-30,e),")
ed("y=lerp(y1-60,y1,u)-110*4*u*(1-u)","y=lerp(y1-60,ly,u)-110*4*u*(1-u)")
ed("debris(lx,y1,'#6a5a50',14);for(let i=0;i<6;i++)scPart(c,{k:'dust',x:lx+(rnd()-.5)*40,y:y1-6,","c.y=ly;debris(lx,ly,'#6a5a50',14);for(let i=0;i<6;i++)scPart(c,{k:'dust',x:lx+(rnd()-.5)*40,y:ly-6,")
ed("scBlood(c,lx,y1-12,6,td*60)}],","scBlood(c,lx,ly-12,6,td*60)}],")
ed("hero(lx,y1+20-10*Math.sin(PI*u),","hero(lx,ly+20-10*Math.sin(PI*u),")
ed("hero(x,y1+20,{f:td,rot:-PI/2,limp:1,pal:1,shut:1,ang:1.45});if(u<.8&&rnd()<.5)scPart(c,{k:'dust',x:x-td*14,y:y1-4,",
   "hero(x,ly+20,{f:td,rot:-PI/2,limp:1,pal:1,shut:1,ang:1.45});if(u<.8&&rnd()<.5)scPart(c,{k:'dust',x:x-td*14,y:ly-4,")
# 2b. EXE.gen (no boss uses it today): the pose under the panel lies on the scene's floor, not 20 under where the hero died
ed("const ko={rot:-PI/2,y:20,limp:1,shut:1,pal:.35,nb:1,f};","const ko={rot:-PI/2,y:y1+20-P.y,limp:1,shut:1,pal:.35,nb:1,f};")

# 3. the hero is drawn cut at the scene's floor during an execution and under the Defeated panel after one: a weapon pointing down (the kneeling,
#    standing and risen poses; spear, axe and trident went 30 to 60 under the floor) looks planted in the ground, and a body on its back no longer hangs
#    its cape or wings through the floor. Defined before the xa and xc wrappers, so it wraps the plain drawP: their floor drawings are not cut.
#    reLie: a dropped weapon rests on the floor (the bow sank 30 into it, the axe 23, the trident 10).
ed("/* ===== executions of the Warlord and the Golem (EXE.warlord, EXE.golem), with their helpers (xa).",
   "/* ===== r-exe: two drawing rules shared by the executions =====\n"
   "   reDP: while an execution plays, and under the \"Defeated\" panel after one, the hero is drawn cut at the scene's floor (SCN.reFl, else the reFl of\n"
   "   the pose left lying, P.scKO): a weapon held pointing down looks planted in the ground, and a body on its back does not hang its cape or wings\n"
   "   through the floor. It wraps the plain drawP, under the xa and xc wrappers below, so their drawings on the floor are never cut.\n"
   "   reLie(w,a): a weapon dropped on the floor along angle a (0 or PI) rests on it: [the angle to give weapon2, how much higher to draw it]. The bow lies\n"
   "   on its back, the axe and the trident tip up onto the edge of the head (drawn flat they sank 23 and 10 into the floor) */\n"
   "const reDP=drawP;\n"
   "drawP=function(){const s=SCN,fl=PZ&&s&&s.k==='exe'?(s.reFl!==undefined?s.reFl:s.ko&&s.ko.reFl):(!PZ&&!s&&mode==='lose'&&P.scKO?P.scKO.reFl:undefined);\n"
   " if(!(fl>0))return reDP();g.save();g.beginPath();g.rect(-1e5,-1e5,2e5,1e5+fl+2);g.clip();try{reDP()}finally{g.restore()}};\n"
   "const reLie=(w,a)=>{const k=Math.cos(a)<0?-1:1;return w===3?[-PI/2,3]:w===2?[a-k*.38,6]:w===6?[a-k*.11,1]:[a,0]};\n"
   "/* ===== executions of the Warlord and the Golem (EXE.warlord, EXE.golem), with their helpers (xa).")
ed("const ko=Object.assign({},PR,{f,y:yl-P.y,nb:1,nw:nw?1:0});","const ko=Object.assign({},PR,{f,y:yl-P.y,nb:1,nw:nw?1:0,reFl:yb});")
ed("const ko=Object.assign({},SB,{f,y:yl-P.y,nb:1});","const ko=Object.assign({},SB,{f,y:yl-P.y,nb:1,reFl:yh});")
ed("const ko={rot:-PI/2,y:y1+20-P.y,limp:1,shut:1,pal:.35,ang:1.4,nb:1,f};","const ko={rot:-PI/2,y:y1+20-P.y,limp:1,shut:1,pal:.35,ang:1.4,nb:1,f,reFl:y1};")
ed("const ko={legs:L0,lean:.45,limp:1,pal:1,ang:1.4,xbEg:col,nb:1,f,y:y1-P.y};","const ko={legs:L0,lean:.45,limp:1,pal:1,ang:1.4,xbEg:col,nb:1,f,y:y1-P.y,reFl:y1};")
ed("const ko=Object.assign({nb:1,f:hf,y:y1-P.y,xcKd:kd},FOLD);","const ko=Object.assign({nb:1,f:hf,y:y1-P.y,xcKd:kd,reFl:y1},FOLD);")
ed("const ko=Object.assign({nb:1,f:hf,y:y1-P.y,xcTn:['#2a1418',.7]},SL,fist?{}:{nw:1});","const ko=Object.assign({nb:1,f:hf,y:y1-P.y,xcTn:['#2a1418',.7],reFl:y1},SL,fist?{}:{nw:1});")
ed("ko={rot:-PI/2,y:ly+20-P.y,limp:1,shut:1,pal:1,nb:1,f:td};","ko={rot:-PI/2,y:ly+20-P.y,limp:1,shut:1,pal:1,nb:1,f:td,reFl:ly};")
ed("[0,()=>{c.y=y1;SCN.z=1.16;","[0,()=>{c.y=y1;SCN.reFl=y1;SCN.z=1.16;")
ed("[3.0,()=>{sfx('exe_throw',{x:hx});","[3.0,()=>{SCN.reFl=ly;sfx('exe_throw',{x:hx});")
ed("const ko={rot:-PI/2,y:y1+20-P.y,limp:1,shut:1,pal:.35,nb:1,f};","const ko={rot:-PI/2,y:y1+20-P.y,limp:1,shut:1,pal:.35,nb:1,f,reFl:y1};")
# dropped weapons rest on the floor (warlord: also the daggers, drawn with none in hand before)
ed("if(st.pr>=0&&nw){const fd=d>0?PI:0;weapon2(st.pr,yb-3,fd+st.pra,P.w,0,0)}","if(st.pr>=0&&nw){const q=reLie(P.w,d>0?PI:0);weapon2(st.pr,yb-3-q[1],q[0]+st.pra,P.w,0,P.dg)}")
ed("g.translate(wx,y1-3);g.scale(-hf,1);weapon2(-28,0,0,w,0,dg,en);g.restore()}};","g.translate(wx,y1-3-lq[1]);g.scale(-hf,1);weapon2(-28,0,lq[0],w,0,dg,en);g.restore()}};")
ed("if(st.wp>=0&&t-st.wp>=.4&&!fist){g.save();g.translate(wx,y1-3);g.scale(-hf,1);weapon2(-28,0,0,w,0,dg,en);g.restore()}}","if(st.wp>=0&&t-st.wp>=.4&&!fist){g.save();g.translate(wx,y1-3-lq[1]);g.scale(-hf,1);weapon2(-28,0,lq[0],w,0,dg,en);g.restore()}}")
# the struck weapon's flight ends in its resting pose: whole turns (1.5 turns ended upside down, and it jumped 56 to the other side as it landed)
ed("y=lerp(y1-34,y1-3,u)-50*4*u*(1-u);g.save();g.translate(x,y);g.rotate(-hf*u*TAU*1.5);g.scale(-hf,1);weapon2(-28,0,0,w,0,dg,en);",
   "y=lerp(y1-34,y1-3-lq[1],u)-50*4*u*(1-u);g.save();g.translate(x,y);g.rotate(-hf*u*TAU*2);g.scale(-hf,1);weapon2(-28,0,lq[0]*u,w,0,dg,en);")
ed("const st={vis:1,dn:undefined,rush:-1,wh:0,skid:0,wp:-1,br:-1,pk:-1,sc:0,tn:null},w=P.w,dg=P.dg,en=(P.en&&P.en[w])|0;",
   "const st={vis:1,dn:undefined,rush:-1,wh:0,skid:0,wp:-1,br:-1,pk:-1,sc:0,tn:null},w=P.w,dg=P.dg,en=(P.en&&P.en[w])|0,lq=reLie(w,0);")

# 4. the Duelist's and the Champion's floor: like the other four, the lower of the hero's and the boss's floors (a hero on a ledge over a boss on the
#    ground dropped nowhere: the Champion bashed and whirled from the ground below, slid the hero off the ledge's end and the struck weapon landed in mid
#    air). Everything they put on that floor (the slides, the struck weapon, the knife, the pool) stays on it: reOn walks a spot back towards the hero
#    until there is floor under it. 5. At a wall the Champion ended his whirl 30 nearer: his blade passed through the kneeling hero's head for 2 s.
ed("const reLie=(w,a)=>",
   "const reFloor=o=>{const h=P.on?P.y:scFloor(P.x,P.y),b=scFloor(o.x,o.y-2);return b>h?scFloor(P.x,b-1):h};   /* the lower floor, under the hero */\n"
   "const reOn=(x,y,x0)=>{for(let i=0;i<60&&scFloor(x,y-2)!==y&&Math.abs(x-x0)>.5;i++)x+=clamp(x0-x,-4,4);return x};   /* x walked towards x0 onto floor y */\n"
   "const reLie=(w,a)=>")
ed("const o=c.o,ps=c.ps,hx=P.x,hy=P.y,y1=P.on?P.y:scFloor(P.x,P.y),ox0=o.x,oy0=o.y,air=hy<y1-2;",
   "const o=c.o,ps=c.ps,hx=P.x,hy=P.y,y1=reFloor(o),ox0=o.x,oy0=o.y,air=hy<y1-2;")
ed("const o=c.o,ps=c.ps,hx=P.x,hy=P.y,y1=P.on?P.y:scFloor(P.x,P.y),ox0=o.x,oy0=o.y,air=hy<y1-2,sh=o.guard>0,",
   "const o=c.o,ps=c.ps,hx=P.x,hy=P.y,y1=reFloor(o),ox0=o.x,oy0=o.y,air=hy<y1-2,sh=o.guard>0,")
ed("const kk=clamp(hx+hf*68,24,WW-24),pl=hx+hf*50,ka=","const kk=reOn(clamp(hx+hf*68,24,WW-24),y1,hx),pl=reOn(hx+hf*50,y1,hx),ka=")
ed("const h1=hx+d*70*k,h2=h1+d*30*k,","const h1=reOn(hx+d*70*k,y1,hx),h2=reOn(h1+d*30*k,y1,h1),")
ed("ex=clamp(h1-d*(30+30*ps),40,WW-40);","ex=clamp(h2-d*(60+30*ps),40,WW-40);")
ed("wx=clamp(h1+d*50,30,WW-30)","wx=reOn(clamp(h1+d*50,30,WW-30),y1,h1)")

# 6. EXE.count: after the throw he hovered 20 over the floor to the end (and bowed from the air), and stayed so under the Defeated panel; skipped with
#    Enter he stood 8 lower than at the natural end. Now he settles onto the floor (feet on y1, as he stands in the fight) while he straightens up,
#    and last() puts him there too.
ed("[3.5,3.8,u=>{st.lean=lerp(.3,0,ease(u))}]","[3.5,3.8,u=>{st.lean=lerp(.3,0,ease(u));B.y=lerp(by-8,y1-34,ease(u))}]")
ed("last(){B.x=bx;B.y=by;B.f=td}","last(){B.x=bx;B.y=y1-34;B.f=td}")

# 7. the Duelist and the Champion caught in the air: their spots were looked up from the higher of the scene's floor and the boss's height, so Sable
#    dashing through could land on a ledge above and finish the cuts and his salute up there while the hero lay on the ground below. Their spots are
#    now on the scene's floor (y1, which already is the lower of the two floors).
ed("fy=x=>scFloor(x,Math.min(y1,oy0)-1)","fy=x=>scFloor(x,y1-1)")
ed("by=scFloor(rx,Math.min(y1,oy0)-1)","by=scFloor(rx,y1-1)")

json.dump(E,open(R+'/edits.json','w',encoding='utf-8'),indent=0,ensure_ascii=False)
r=subprocess.run(['python3','-I',K+'/apply.py',R+'/edits.json',K+'/base.html',R+'/page.html'],capture_output=True,text=True);print(r.stdout.strip(),r.stderr.strip())
