/* ===== executions of Archmage Velisca and Mortis the Necromancer (EXE.archmage, EXE.necro), with their helpers (xb). While these scenes run the boss is
   hidden from drawE (o.inv=1) and drawn by xbBoss: the same sprite, but never the wind-up glyph; the outline, halo and rune circle only on the one big
   cast (tel). go() wraps the scene's end, so that played out or skipped the boss is left exactly where last() puts him, idle, and drawE draws him again.
   The hero's eyes can glow: PZ field xbEg (a colour), drawn by xbEye from drawP, also in the pose left under the "Defeated" panel ===== */
/* the hero kneeling, u 0..1 from standing (the storyboards' KNEEL) */
const xbKneel=(u,f,o2)=>Object.assign({f,ang:lerp(-.3,1.35,u),lean:.28*u,limp:.25*u,legs:[-1.15*u,1.55*u,.45*u,2.1*u]},o2);
/* red drops from a blow; on the red themes 4 white sparks as well, so the blow still reads */
function xbBlood(c,x,y,n,vx){scBlood(c,x,y,n,vx);if(CUR.th==='volcano'||CUR.th==='crimson')spark(x,y,'#ffffff',4)}
/* beat 0 of both scenes: a hero who died in the air (or on a platform) drops to the floor y1 in tf s, sinking into KNEEL meanwhile */
const xbTf=(hy,y1)=>hy<y1-2?clamp(Math.sqrt(2*(y1-hy)/1800),.08,.3):0;
function xbSink(hx,hy,y1,tf,f){const t=SCN.t,e=ease(Math.min(1,t/.25)),air=t<tf;scHero(hx,air?lerp(hy,y1,Math.pow(t/tf,2)):y1,xbKneel(e,f,air?{air:1,limp:.6}:{}))}
/* the same body drawn about another pivot: the feet x,y that keep every pixel where it was when piv a becomes piv b at turn rot (see scPZ) */
const xbRepiv=(x,y,f,rot,a,b)=>[x-f*(a-b)*Math.sin(rot),y+(a-b)*(Math.cos(rot)-1)];
/* the glowing eye of a body the dead have taken (drawP, in the head's own units; the hero is drawn in profile, so one eye) */
function xbEye(hy,col){halo(4.4,hy+.5,8,col,.95);g.fillStyle=col;circ(4.4,hy+.5,1.7);g.fill();g.fillStyle='#ffffff';circ(4.7,hy+.3,.6);g.fill()}
/* where the orb of a staff wielder's staff is, in world units, for the pose eweap draws (rest, or a wind-up) */
function xbOrb(o){const sc=o.sc||1,wu=o.s==='wind',big=wu&&o.tel==='r',dn=(Math.floor(o.x/40+o.a)&1)===0,a=wu?(big?-2.6:(dn?-1.1:-.5)):.15,hx=wu?(big?2:5)-3:8,hy=wu?(big?-39:-31):-24;
 return{x:o.x+o.f*sc*(hx+Math.cos(a)*28),y:o.y+sc*(hy+Math.sin(a)*28)}}
/* the boss as drawE draws him, without the glyph. k.tel: the outline, halo and rune circle of a cast; k.pil: a column of light in that colour under him;
   k.roar: the rings of his roar while he keeps any pose */
function xbBoss(o,k){
 const sc=o.sc||1,ga=g.globalAlpha,wsg=o.s==='wind',tel=wsg&&k.tel,gcol=TELC[o.tel]||TELC.w,gy=o.y+2;
 g.fillStyle='rgba(0,0,0,.22)';g.beginPath();g.ellipse(o.x,gy,15*sc,4,0,0,TAU);g.fill();
 if(tel&&o.tel==='s'){g.strokeStyle='rgba(205,110,255,.85)';g.lineWidth=2;g.setLineDash([7,5]);g.lineDashOffset=-T*40;g.beginPath();g.ellipse(o.x,gy,44*sc,9*sc,0,0,TAU);g.stroke();g.lineDashOffset=T*40;g.beginPath();g.ellipse(o.x,gy,30*sc,6*sc,0,0,TAU);g.stroke();g.setLineDash([]);g.lineDashOffset=0;pillar(o.x,gy,50*sc,70*sc,'#cd6eff',.35+.2*Math.sin(T*12))}
 if(k.pil&&wsg)pillar(o.x,gy,65,90,k.pil,.3+.12*Math.sin(T*12));
 const sp=eSprite(o),dw=sp.c.width/sp.q,dh=sp.c.height/sp.q;
 g.save();g.translate(Math.round(o.x*S)/S,Math.round(o.y*S)/S);
 if(k.roar){g.save();g.globalCompositeOperation='lighter';g.strokeStyle=MB[o.t].col;g.lineWidth=3;g.globalAlpha=ga*.6;circ(0,-24*sc,(40+((T*90)%40))*sc*.6);g.stroke();circ(0,-24*sc,(40+((T*90+20)%40))*sc*.6);g.stroke();g.restore()}
 g.scale(o.f*sc,sc);
 if(o.af>0)g.translate(7*clamp(o.af/.15,0,1),0);else if(wsg)g.translate(-3-Math.sin(T*40)*.8,0);
 if(tel){const pu=.6+.4*Math.sin(T*20);halo(0,-22,46,gcol,.5*pu);g.globalAlpha=ga*(.5+.5*pu);g.drawImage(eOutline(sp,gcol),-EX,-EY,dw,dh);g.globalAlpha=ga}
 g.drawImage(sp.c,-EX,-EY,dw,dh);
 for(let i=0;i<(o.stuck||0);i++){g.save();g.translate(-3+i*7,-27);g.rotate(-.9+i*.5);g.fillStyle='#e8f0ff';g.fillRect(0,-1.2,9,2.4);g.fillStyle='#caa24a';g.fillRect(8,-3,2,6);g.fillStyle='#3a2414';g.fillRect(10,-1.5,6,3);g.restore()}   /* knives stuck in him, as drawE */
 g.restore();g.globalAlpha=ga}
/* a mini boss's blink (the MV.blink look): sparks and a ring where it was and where it appears */
function xbBlink(o,x,col){spark(o.x,o.y-30,col,20);blasts.push({x:o.x,y:o.y,r:34,c:col,l:.4,m:.4,dl:0});o.x=x;o.px=x;spark(x,o.y-30,col,20);blasts.push({x,y:o.y,r:44,c:col,l:.45,m:.45,dl:0})}
/* both scenes: hide the boss now (no hit flash: foes' timers stand still during a scene), and whatever ends the scene, put him back where last()
   puts him, idle, drawn by drawE again */
function xbTake(o,x,y,f){const s=SCN,e0=s.end,h={tel:o.tel};o.inv=1;o.af=0;o.hf=0;o.s='idle';o.roll=0;o.run=null;
 s.end=k=>{o.inv=0;o.tel=h.tel;o.x=x;o.px=x;o.y=y;o.f=f;o.s='idle';o.af=0;e0(k)}}
/* a see-through copy of the hero (pose pz, its waist at x,y), tinted col: drawn once into a small canvas, filled with the colour over itself, copied lit */
let xbSC=null;
function xbSoul(x,y,pz,a,col){
 const R=70,q=Math.max(1,S),n=Math.round(R*2*q);if(!xbSC||xbSC.width!==n){xbSC=document.createElement('canvas');xbSC.width=xbSC.height=n}
 const x2=xbSC.getContext('2d'),o0=g,k=PZ;x2.setTransform(1,0,0,1,0,0);x2.globalCompositeOperation='source-over';x2.globalAlpha=1;x2.clearRect(0,0,n,n);
 x2.setTransform(q,0,0,q,(R-x)*q,(R-y)*q);g=x2;try{PZ=pz;drawP()}finally{g=o0;PZ=k}
 x2.setTransform(1,0,0,1,0,0);x2.globalCompositeOperation='source-atop';x2.globalAlpha=.7;x2.fillStyle=col;x2.fillRect(0,0,n,n);x2.globalAlpha=1;x2.globalCompositeOperation='source-over';
 halo(x,y,30,col,.6*a);const al=g.globalAlpha,op=g.globalCompositeOperation;g.globalAlpha=al*a;g.globalCompositeOperation='lighter';g.drawImage(xbSC,x-R,y-R,R*2,R*2);g.globalAlpha=al;g.globalCompositeOperation=op}

/* ===== EXE.archmage, "Star of Rays": Velisca (blinking first to 240 away when she is not 180 to 320 from the hero) opens her well under the kneeling hero
   and lifts them limp into the air; four runes light in the night sky and aim at the hanging body, lock, and fire through it. The well caves in and slams
   the body down on its back into a scorched ring; the runes die and fall like stones while she watches. 4.25 s of scene clock + 0.12 s of hit-stop ===== */
EXE.archmage=c=>{
 const o=c.o,col='#b08aff',hx=P.x,hy=P.y,y1=scFloor(o.x,o.y-2),Dx=Math.abs(hx-o.x),bl=Dx<180||Dx>320;
 let d=hx>=o.x?1:-1,ox=o.x;
 if(bl){ox=hx-d*240;if(ox<40||ox>WW-40){d=-d;ox=hx-d*240}ox=clamp(ox,40,WW-40)}
 /* the runes stand over the hero, shifted inwards together when the hero is near an end of the arena, so all four stay on screen */
 const f=-d,tf=xbTf(hy,y1),c0=clamp(hx-W/2,0,Math.max(0,WW-W)),dy=y1-G;
 const rc=clamp(hx,c0+190,c0+W-190),RX=[-170,-65,65,170].map(v=>rc+v),RY0=[235,255,255,235].map(v=>y1-v);
 const st={tel:0,well:0,wz:{x:hx,r:85,c:col,t:2.6,m:2.6},cave:-1,land:-1,rn:[-1,-1,-1,-1],ry:RY0.slice(),rv:[350,350,350,350],ra:[0,0,0,0],rl:[-1,-1,-1,-1],rd:0,
  aim:0,lock:0,fire:-1,yh:y1,cx:hx,cy:y1-24,sm:0,mt:0,rt:0,tick:0};
 const HL=[.15,.35,-.1,.5],KL=[-1.15,1.55,.45,2.1],AL=[-.4,.2,.4,.2],lerps=(a,b,u)=>a.map((v,i)=>lerp(v,b[i],u));
 const ko={rot:-PI/2,y:y1+20-P.y,limp:1,shut:1,pal:.35,ang:1.4,nb:1,f};
 const hero=(y,pz,cx,cy)=>{st.cx=cx;st.cy=cy;return scHero(hx,y,pz)};
 const hang=(y,o2)=>hero(y,Object.assign({f,air:1,limp:1,legs:HL,lean:.1,ang:1.45,rot:-.15},o2),hx+f*1.5,y-33);
 const aimAt=i=>Math.atan2(st.yh-33-st.ry[i],hx+f*1.5-RX[i]);
 const beam=i=>{const an=aimAt(i),sn=Math.sin(an);return{an,ex:RX[i]+Math.cos(an)*(sn>.01?(y1-st.ry[i])/sn:1400)}};
 const beats=[
  [0,()=>{SCN.z=1.08;SCN.fx=(hx+ox)/2;SCN.fy=y1-70;o.f=d;o.y=y1}],
  [0,.3,()=>xbSink(hx,hy,y1,tf,f)],
  [.1,()=>{if(bl){xbBlink(o,ox,col);o.f=d;sfx('exe_arc_blink',{x:ox})}}],
  [.3,()=>{o.s='wind';o.tel='s';st.tel=1;st.well=1;sfx('exe_arc_well',{x:hx})}],
  [.3,.5,()=>hero(y1,xbKneel(1,f),hx+f*4,y1-24)],
  [.5,()=>{SCN.z=1.15;SCN.fx=hx-d*35;SCN.fy=y1-130;sfx('exe_arc_lift',{x:hx})}],
  /* lifted: KNEEL blends into HANG while the feet rise 90 */
  [.5,1.3,u=>{const e=ease(u);st.yh=lerp(y1,y1-90,e);hero(st.yh,{f,air:e>.05?1:0,limp:lerp(.25,1,e),legs:lerps(KL,HL,e),lean:lerp(.28,.1,e),ang:lerp(1.35,1.45,e),rot:-.15*e},hx+f*1.5,st.yh-33)}],
  /* hangs, bobbing, turning a little; still in the dread, the head lifting */
  [1.3,2.5,u=>{const t=SCN.t,bo=clamp((2.2-t)/.1,0,1);st.yh=y1-90+2*Math.sin(TAU*3*(t-1.3))*bo;hang(st.yh,{rot:-.15+.04*Math.sin((t-1.3)*2.4)*bo,lean:t<2.1?.1:lerp(.1,-.1,ease((t-2.1)/.4))})}],
  ...[0,1,2,3].map(i=>[1.3+i*.08,()=>{st.rn[i]=SCN.t;ring(RX[i],RY0[i],16,col);spark(RX[i],RY0[i],'#e0d0ff',4);sfx('exe_arc_rune',{x:RX[i],p:1+i*.12})}]),
  [1.5,()=>{st.aim=1;sfx('exe_arc_aim',{x:hx})}],
  [2.1,()=>{st.lock=1;sfx('exe_arc_lock',{x:hx})}],
  /* the peak: the four beams fire through the hanging body down to the floor */
  [2.5,()=>{st.fire=SCN.t;st.tel=0;const x=hx+f*1.5,y=st.yh-33;hst=Math.max(hst,.12);flash=Math.max(flash,.35);shake=Math.max(shake,14);hurtV=.6;sfx('exe_arc_rays',{x});
   impact(x,y,'#ffffff',1);ring(x,y,60,col);ring(x,y,35,'#ffffff');spark(x,y,col,24);xbBlood(c,x,y,8,0);
   for(let i=0;i<4;i++){const b=beam(i);if(Math.abs(b.ex-hx)<900)blasts.push({x:b.ex,y:y1,r:28,c:col,l:.4,m:.4,dl:0})}}],
  [2.5,2.6,u=>{const e=ease(u);hang(st.yh,{rot:lerp(-.15,-.35,e),piv:33,limp:lerp(1,0,e),ang:lerp(1.45,-1.2,e),back:[lerp(-5,-12,e),lerp(-27,-49,e)],legs:lerps(HL,AL,e),lean:lerp(-.1,-.22,e),pal:.2*e})}],
  [2.65,2.85,u=>{const e=ease(u);hang(st.yh,{rot:lerp(-.35,-.15,e),piv:33,limp:lerp(0,1,e),ang:lerp(-1.2,1.45,e),back:e<.9?[lerp(-12,-5,e),lerp(-49,-27,e)]:undefined,legs:lerps(AL,HL,e),lean:lerp(-.22,.1,e),shut:1,pal:.2+.15*e})}],
  [2.85,2.9,()=>hang(st.yh,{shut:1,pal:.35})],
  /* the well caves in: the body is dragged down onto its back */
  [2.9,()=>{st.cave=SCN.t;st.well=0;o.s='idle';o.af=.15;halo(hx,y1,120,col,1);ring(hx,y1-6,90,col);spark(hx,y1-4,col,14);sfx('exe_arc_cave',{x:hx})}],
  [2.9,3.06,u=>{const e=u*u;hero(lerp(y1-90,y1+20,e),{f,rot:lerp(-.15,-PI/2,e),limp:1,shut:1,pal:.35,ang:lerp(1.45,1.4,e),air:1},hx-f*3*e,lerp(y1-123,y1-10,e))}],
  [3.06,()=>{st.land=SCN.t;shake=Math.max(shake,16);SCN.z=1.18;SCN.fx=hx-d*90;SCN.fy=y1-70;blast(hx,85,col,y1,1);cracks.push({x:hx,y:y1,l:9,big:1});
   debris(hx,y1,'#6a5a50',10);xbBlood(c,hx,y1-10,4,0);sfx('exe_body',{x:hx})}],
  [3.06,3.24,u=>hero(y1+20-6*Math.sin(PI*u),{f,rot:-PI/2,limp:1,shut:1,pal:.35,ang:1.4},hx-f*3,y1-10)],
  [3.1,()=>{st.rd=1}],
  [3.24,4.25,()=>hero(y1+20,{f,rot:-PI/2,limp:1,shut:1,pal:.35,ang:1.4},hx-f*3,y1-10)],
  [3.25,()=>{o.s='idle';o.af=0;o.f=d}]];
 return{d:4.25,beats,ko,kx:hx,
  go(){xbTake(o,ox,y1,d);o.f=d},
  last(){o.inv=0;o.x=ox;o.px=ox;o.y=y1;o.f=d;o.s='idle';o.af=0},
  tick(dt){const t=SCN.t;scTick(c,dt);o.af=Math.max(0,o.af-dt);o.y=y1;o.px=o.x;
   if(st.well){st.wz.t=Math.max(0,2.6-(t-.3));st.mt+=dt*30;
    while(st.mt>=1){st.mt--;const an=rnd()*TAU;scPart(c,{k:'mote',x:hx+Math.cos(an)*85,y:y1-2-rnd()*16,vx:-Math.cos(an)*136,vy:-20,s:3.4,c:col,l:.5})}
    if(t>.5&&rnd()<dt*18)scPart(c,{k:'mote',x:hx+(rnd()-.5)*36,y:y1-4,vx:(rnd()-.5)*10,vy:-150-rnd()*60,s:3,c:col,l:Math.max(.2,(y1-st.yh)/180)})}
   /* smoke from the chest, thinning */
   if(t>2.75&&t<4.1&&t-st.sm>(t<3.4?.08:.22)){st.sm=t;scPart(c,{k:'dust',x:st.cx+(rnd()-.5)*6,y:st.cy,vx:(rnd()-.5)*16,vy:-40,s:5+rnd()*3,c:'#2a1f3c',l:t<3.4?.9:.6})}
   /* the dead runes fall like stones, tick on the floor and wink out */
   if(st.rd)for(let i=0;i<4;i++){if(st.rl[i]>=0)continue;st.rv[i]+=760*dt;st.ry[i]+=st.rv[i]*dt;st.ra[i]+=(i%2?-9:9)*dt;
    if(st.ry[i]>=y1-5){st.ry[i]=y1-5;st.rl[i]=t;spark(RX[i],y1-5,col,3);if(!st.tick){st.tick=1;sfx('exe_arc_runes_fall',{x:hx})}}}},
  bk(){
   if(st.well){g.save();g.translate(0,dy);drawZone(st.wz);g.restore()}
   if(st.cave>=0){const u=clamp((SCN.t-st.cave)/.2,0,1);if(u<1){halo(hx,y1-10,110*(1-u)+20,col,1-u)}}
   if(st.land>=0){const u=clamp((SCN.t-st.land)/.25,0,1);g.fillStyle='rgba(42,24,56,'+(.55*u).toFixed(2)+')';g.beginPath();g.ellipse(hx,y1+1,50*eOut(u),6*eOut(u),0,0,TAU);g.fill()}
   xbBoss(o,{tel:st.tel})},
  fr(){
   const t=SCN.t;g.save();g.translate(0,dy);
   /* aim, lock and fire use the ray's own drawing (MSK.ray.dr), with the floor lifted to y1 */
   if(st.aim)for(let i=0;i<4;i++){if(st.rn[i]<0)continue;const an=aimAt(i)+(st.lock?0:.08*Math.sin(T*5+i)),a={x:RX[i],y:st.ry[i]-dy,an,w:st.lock?.4:1,fi:0,l:0};
    if(st.fire>=0){a.fi=1;a.l=.25-(t-st.fire);if(a.l<=0)continue}MSK.ray.dr(a,col)}
   g.restore();
   /* the four runes: her rune stones at twice the size, grey once they die */
   for(let i=0;i<4;i++){if(st.rn[i]<0||(st.rl[i]>=0&&t-st.rl[i]>.15))continue;const x=RX[i],y=st.ry[i],dead=st.rd,u=clamp((t-st.rn[i])/.12,0,1);
    g.save();g.translate(x,y);if(dead)g.rotate(st.ra[i]);
    if(!dead){halo(0,0,18+10*(1-u),col,.9);if(st.lock&&st.fire<0)halo(0,0,14,'#ff3830',.5+.3*Math.sin(T*40))}
    g.scale(.3+.7*eOut(u),.3+.7*eOut(u));g.fillStyle=dead?'#6a5a8a':col;g.strokeStyle=OL;g.lineWidth=1.6;g.beginPath();g.moveTo(0,-9.2);g.lineTo(6,0);g.lineTo(0,9.2);g.lineTo(-6,0);g.closePath();g.fill();g.stroke();
    if(!dead){g.fillStyle='rgba(255,255,255,.8)';g.fillRect(-1.2,-4.8,2.4,4.8)}g.restore()}
   scParts(c)}}};
/* ===== EXE.necro, "The Dead Answer": Mortis (blinking first to 200 away when he is not 140 to 300 from the hero) calls up two bone walls round the kneeling
   hero and sends three skulls to circle their head and dive into their chest. He tears the soul loose, a green copy of the hero stretched along a tendril,
   and swallows it into his orb; the empty body pitches forward. After a stillness it is raised in three stiff jerks about the feet, stands hunched with a
   green eye, and shambles after him as he turns his back and walks away. 4.3 s of scene clock + 0.12 s of hit-stop ===== */
EXE.necro=c=>{
 const o=c.o,col='#7dff9b',hx=P.x,hy=P.y,y1=scFloor(o.x,o.y-2),Dx=Math.abs(hx-o.x),dy=y1-G;
 let d=hx>=o.x?1:-1,ox=o.x;const room=(x,k)=>x>=40&&x<=WW-40&&x-k*45>=40&&x-k*45<=WW-40,bl=Dx<140||Dx>300||!room(o.x,d);
 if(bl){ox=hx-d*200;if(!room(ox,d)){d=-d;ox=hx-d*200}ox=clamp(ox,d>0?85:40,d<0?WW-85:WW-40)}
 const f=-d,tf=xbTf(hy,y1),cx=clamp(hx,60,WW-60),wl=[cx-36,cx+36].map(x=>({x,y:G-30,w:.8,l:1e3,m:1e3})),bx=ox-d*45;
 const HD={x:hx+f*3,y:y1-40},CH={x:hx+f*4,y:y1-27},DV=[1.1,1.22,1.34],RR=[PI/2,.9,.35,0],RT=[3.05,3.25,3.45];
 const KL=[-1.15,1.55,.45,2.1],FL=[0,.1,0,.1],L0=[0,.15,.05,.2],SA=[-.3,.2,.3,.4],SM=[.3,.4,-.3,.2],lerps=(a,b,u)=>a.map((v,i)=>lerp(v,b[i],u));
 const [xL,yL]=xbRepiv(hx,y1,f,PI/2,8,0),kx=xL+f*11.25;
 const st={pil:0,roar:0,wall:0,cr:-1,o0:null,sw:-1,jk:0,jt:-1,soul:0,su:0,tp:0,mt:0,eg:0};
 const ko={legs:L0,lean:.45,limp:1,pal:1,ang:1.4,xbEg:col,nb:1,f,y:y1-P.y};
 const pal=()=>clamp((SCN.t-2.3)/.3,0,1);
 /* a skull's place: out of the orb over the wall, round the head (26 wide), then into the chest */
 const orbit=(i,t)=>{const a=6*t+i*TAU/3;return{x:HD.x+Math.cos(a)*26,y:HD.y+Math.sin(a)*9,z:Math.sin(a)}};
 const skull=i=>{const t=SCN.t,s0=.7+i*.04,a1=s0+.22,dv=DV[i];if(t<s0||t>=dv||!st.o0)return null;
  if(t<a1){const u=ease((t-s0)/.22),e=orbit(i,a1),p=st.o0,q={x:(p.x+e.x)/2,y:Math.min(p.y,e.y)-80},v=1-u;return{x:v*v*p.x+2*v*u*q.x+u*u*e.x,y:v*v*p.y+2*v*u*q.y+u*u*e.y,z:1}}
  if(t<dv-.08)return orbit(i,t);
  const u=(t-(dv-.08))/.08,p=orbit(i,dv-.08);return{x:lerp(p.x,CH.x,u*u),y:lerp(p.y,CH.y,u*u),z:1}};
 /* the soul's waist on its way into the orb (u 0..1, eased in), and its size */
 const soulP=u=>{const e=u*u,p={x:hx,y:y1-26},q=xbOrb(o),m={x:(p.x+q.x)/2,y:Math.min(p.y,q.y)-70},v=1-e;return{x:v*v*p.x+2*v*e*m.x+e*e*q.x,y:v*v*p.y+2*v*e*m.y+e*e*q.y,k:lerp(1,.3,e),sx:lerp(1,1.5,e),sy:lerp(1,.6,e),e}};
 /* the raised body, turned rot about its feet (xL, on the floor once upright) */
 const along=(rot,r)=>({x:xL+f*Math.sin(rot)*r,y:y1+(yL-y1)*Math.sin(rot)-Math.cos(rot)*r});
 const risen=(rot,o2)=>{const u=1-rot/(PI/2);return scHero(xL,y1+(yL-y1)*Math.sin(rot),Object.assign({f,rot,piv:0,legs:lerps(FL,L0,u),lean:.45*u,limp:1,pal:1,ang:1.4},o2))};
 const walk=t=>t<4.1?25*Math.max(0,t-3.75):8.75+5*((t-4.1)/.2-Math.pow((t-4.1)/.2,2)/2);
 const beats=[
  [0,()=>{SCN.z=1.1;SCN.fx=(hx+ox)/2;SCN.fy=y1-60;o.f=d;o.y=y1}],
  [0,.3,()=>xbSink(hx,hy,y1,tf,f)],
  [.1,()=>{if(bl){xbBlink(o,ox,col);o.f=d;sfx('exe_nec_blink',{x:ox})}}],
  [.25,()=>{o.s='wind';o.tel='s';st.pil=1;sfx('exe_nec_call',{x:o.x})}],
  [.3,.6,()=>scHero(hx,y1,xbKneel(1,f))],
  /* the cage: a warning line, then the walls burst up */
  [.35,.6,u=>{for(const w of wl)w.w=Math.max(0,.8*(1-u))}],
  [.6,()=>{st.wall=SCN.t;for(const w of wl){w.w=0;debris(w.x,y1,'#e8f0e0',10)}shake=Math.max(shake,6);sfx('exe_nec_bones',{x:hx})}],
  [.6,.8,u=>scHero(hx,y1,xbKneel(1,f,{lean:.28-.18*Math.sin(PI*u)}))],
  [.7,()=>{st.o0=xbOrb(o);SCN.z=1.2;SCN.fx=hx-d*40;SCN.fy=y1-60;sfx('exe_nec_skulls',{x:o.x})}],
  [.8,1.1,()=>scHero(hx,y1,xbKneel(1,f))],
  ...DV.map((t,i)=>[t,()=>{st.jk=i+1;st.jt=SCN.t;impact(CH.x,CH.y,col);spark(CH.x,CH.y,'#ffffff',5);spark(CH.x,CH.y,col,6);xbBlood(c,CH.x,CH.y,3,(i%2?-60:60));
   shake=Math.max(shake,5);if(i===2)hst=Math.max(hst,.04);sfx('exe_nec_skull_hit',{x:hx})}]),
  /* each skull jolts the body back about the shins */
  [1.1,1.5,()=>{const k=st.jk,j=-.12*(k-1)-.12*eOut((SCN.t-st.jt)/.06);scHero(hx,y1,xbKneel(1,f,{rot:j,piv:8,limp:.25+.2*k,ang:1.35-.08*k,lean:.28+.05*k,shut:k>=3?1:0}))}],
  /* the soul torn out: the body arches back while the copy is pulled into the orb */
  [1.5,()=>{st.soul=1;const q=xbOrb(o);SCN.z=1.25;SCN.fx=(CH.x+q.x)/2;SCN.fy=y1-70;sfx('exe_nec_soul_rip',{x:hx})}],
  [1.5,2.3,u=>{const e=ease(u);st.su=u;shake=Math.max(shake,2+4*u);scHero(hx,y1,xbKneel(1,f,{rot:lerp(-.36,-.55,e),piv:8,lean:lerp(.43,-.2,e),limp:.85,ang:1.1,shut:1}))}],
  [2.3,()=>{st.soul=0;st.sw=SCN.t;st.roar=1;const q=xbOrb(o);hst=Math.max(hst,.08);flash=Math.max(flash,.2);ring(q.x,q.y,50,col);ring(q.x,q.y,30,'#ffffff');spark(q.x,q.y,col,18);sfx('exe_nec_swallow',{x:q.x})}],
  [2.3,2.45,()=>scHero(hx,y1,xbKneel(1,f,{rot:-.55,piv:8,lean:-.2,limp:.85,ang:1.1,shut:1,pal:pal()}))],
  /* the empty body pitches forward onto its face */
  [2.45,2.7,u=>{const e=u*u;scHero(hx,y1,{f,rot:lerp(-.55,PI/2,e),piv:8,legs:lerps(KL,FL,clamp((e-.6)/.4,0,1)),lean:lerp(-.2,0,e),limp:1,ang:lerp(1.1,1.4,e),shut:1,pal:pal()})}],
  [2.6,()=>{st.cr=SCN.t;for(const w of wl)debris(w.x,y1,'#e8f0e0',12);sfx('exe_nec_crumble',{x:hx})}],
  [2.7,()=>{shake=Math.max(shake,6);o.s='idle';for(let i=0;i<5;i++)scPart(c,{k:'dust',x:hx+f*(10+rnd()*30),y:y1-6,vx:(rnd()-.5)*90,vy:-20,s:9,c:'#b8ae9c',l:.9});sfx('exe_body',{x:hx})}],
  [2.7,2.95,()=>scHero(hx,y1,{f,rot:PI/2,piv:8,legs:FL,limp:1,ang:1.4,shut:1,pal:1})],
  [2.9,()=>{st.roar=0}],
  /* stillness; then the same body about its feet (no visible change), and the orb flares */
  [2.95,()=>{o.s='wind'}],
  [2.95,3.05,()=>risen(PI/2,{shut:1})],
  ...RT.map((t,i)=>[t,()=>{const r=RR[i],h=along(r,20),n=along(r,42);shake=Math.max(shake,3);spark(h.x,h.y,col,6);spark(n.x,n.y,col,6);sfx('exe_nec_raise',{x:hx})}]),
  [3.05,3.55,()=>{const t=SCN.t,j=t<RT[1]?0:t<RT[2]?1:2;risen(lerp(RR[j],RR[j+1],eOut((t-RT[j])/.08)),st.eg?{xbEg:col}:{shut:1})}],
  [3.45,()=>{st.eg=1;SCN.z=1.3;SCN.fx=xL;SCN.fy=y1-50;sfx('exe_nec_eyes',{x:hx})}],
  [3.55,()=>{o.s='idle';o.f=-d;SCN.z=1.15;SCN.fx=hx-d*60;SCN.fy=y1-60}],
  [3.55,4.3,u=>{o.px=o.x;o.x=lerp(ox,bx,u)}],
  [3.75,()=>sfx('exe_nec_shamble',{x:hx})],
  /* sways, then shambles after him: small dragging strides that settle into the pose it is left in */
  [3.55,4.3,()=>{const t=SCN.t,am=clamp((4.3-t)/.2,0,1),sh=t>=3.75?1:0,ph=TAU*1.5*Math.max(0,t-3.75),k=Math.sin(ph)*am*sh;
   scHero(xL+f*walk(t),y1-2*Math.abs(Math.sin(ph))*am*sh,{f,rot:.03*Math.sin(TAU*2*(t-3.55))*am,legs:k>=0?lerps(L0,SA,k):lerps(L0,SM,-k),lean:.45,limp:1,pal:1,ang:1.4,xbEg:col})}]];
 return{d:4.3,beats,ko,kx,
  go(){xbTake(o,bx,y1,-d);o.f=d},
  last(){o.inv=0;o.x=bx;o.px=bx;o.y=y1;o.f=-d;o.s='idle';o.af=0},
  tick(dt){const t=SCN.t;scTick(c,dt);o.af=Math.max(0,o.af-dt);o.y=y1;if(t<3.55)o.px=o.x;
   if(st.wall&&st.cr<0)for(const w of wl)w.l=w.m-(t-st.wall);
   if(st.cr>=0)for(const w of wl){w.l=Math.max(0,.15-(t-st.cr));w.m=w.l+1}
   /* green motes trail the skulls */
   if(t-st.mt>.03){st.mt=t;for(let i=0;i<3;i++){const p=skull(i);if(p)scPart(c,{k:'mote',x:p.x,y:p.y,vx:(rnd()-.5)*20,vy:-10,s:2.6,c:col,l:.35})}}
   /* the tendril from the chest to the soul, re-drawn every 0.06 s, with motes flowing along it */
   if(st.soul&&t-st.tp>.06){st.tp=t;const p=soulP(st.su);let x0=CH.x,y0=CH.y;
    for(let i=1;i<=3;i++){const x1=i<3?lerp(CH.x,p.x,i/3)+(rnd()-.5)*14:p.x,y1b=i<3?lerp(CH.y,p.y,i/3)+(rnd()-.5)*14:p.y;streak(x0,y0,x1,y1b,col,3,.12);x0=x1;y0=y1b}
    scPart(c,{k:'mote',x:CH.x,y:CH.y,vx:(p.x-CH.x)*2.5,vy:(p.y-CH.y)*2.5,s:3,c:col,l:.35})}},
  bk(){
   if(SCN.t>=.35){g.save();g.translate(0,dy);for(const w of wl)if(st.cr<0||w.l>0)MSK.bwall.dr(w,col);g.restore()}
   xbBoss(o,{pil:st.pil?col:0,roar:st.roar})},
  fr(){
   const t=SCN.t;for(let i=0;i<3;i++){const p=skull(i);if(p)MSK.skull.dr(p,col)}
   if(st.soul){const p=soulP(st.su),k=p.k,sx=p.sx*k,sy=p.sy*k;
    xbSoul(p.x,p.y,{f,air:1,limp:1,legs:[.15,.35,-.1,.5],lean:-.1,back:[-13,-30],nw:1,nb:1,shut:1,rot:.5*p.e,sx,sy,x:p.x-P.x,y:p.y+30*sy-P.y},.6*clamp((1-st.su)/.12,0,1),col)}
   if(st.sw>=0&&t-st.sw<.4){const q=xbOrb(o);halo(q.x,q.y,40,col,1-(t-st.sw)/.4)}
   scParts(c)}}};
/* the sounds of both executions (recipe format: see the SFX table) */
sfxDef({
 exe_arc_blink:{w:'Velisca\'s execution: she blinks into place, an arcane pop',rv:.3,L:[{tone:'sine',f:[500,2200],fm:[3,2],d:.16,c:1.5,v:.28},{noise:'white',bp:[1500,5000],q:2,d:.12,v:.22}]},
 exe_arc_well:{w:'Velisca\'s execution: the well opens under the hero, a low rising suck of air',rv:.4,L:[{noise:'pink',bp:[200,900],q:1.5,a:.4,d:1.4,c:1,v:.45},{tone:'sine',f:[60,120],trem:[6,.4],a:.3,d:1.4,c:1.2,v:.35}]},
 exe_arc_lift:{w:'Velisca\'s execution: the hero floats up, a warbling rise',rv:.4,L:[{tone:'sine',f:[300,520],vib:[7,1.5],a:.15,d:.9,c:1.5,v:.25},{tone:'tri',f:[600,1040],vib:[7,1.5],a:.2,d:.8,v:.1}]},
 exe_arc_rune:{w:'Velisca\'s execution: a rune lights in the sky, a glass chime (four, each higher)',rv:.4,L:[{ring:'glass',f:1320,d:.6,v:.3},{tone:'sine',f:2640,d:.25,v:.08}]},
 exe_arc_aim:{w:'Velisca\'s execution: the runes aim, a thin whine',L:[{tone:'sine',f:[1800,2400],vib:[9,.3],a:.1,d:.6,c:1,v:.14},{tone:'saw',f:[900,1200],lp:2500,a:.1,d:.6,c:1,v:.05}]},
 exe_arc_lock:{w:'Velisca\'s execution: the runes lock on, one high tone',L:[{tone:'sine',f:2600,a:.005,h:.25,d:.4,c:1.5,v:.25},{ring:'glass',f:2600,d:.4,v:.12}]},
 exe_arc_rays:{w:'Velisca\'s execution: four rays fire through the hero, layered zaps and a boom',v:.5,rv:.5,L:[{tone:'saw',f:[1600,200],fm:[.5,2],x:.5,n:4,s:.025,ps:[0,2,4,7],d:.35,c:1.5,v:.24},{noise:'white',bp:[4000,800],q:1,d:.3,v:.35},{tone:'sine',f:[120,40],d:.6,c:2,x:.3,v:.6},{noise:'brown',lp:500,d:.6,v:.5}]},
 exe_arc_cave:{w:'Velisca\'s execution: the well caves in, air rushing down and a thud',L:[{noise:'white',bp:[3000,300],q:1.2,a:.03,d:.3,c:1.2,v:.45},{tone:'sine',f:[400,60],d:.25,v:.3},{noise:'brown',lp:300,t:.15,d:.25,v:.45}]},
 exe_arc_runes_fall:{w:'Velisca\'s execution: the dead runes fall, small stones ticking on the floor',L:[{ring:'wood',f:900,n:4,s:.045,ps:[0,3,-2,5],d:.08,c:4,v:.35},{noise:'pink',hp:1500,n:4,s:.045,d:.03,v:.25}]}
,
 exe_nec_blink:{w:'Mortis\'s execution: he blinks into place, a ghostly pop',L:[{noise:'white',bp:[3000,500],q:3,d:.35,c:1.5,v:.38},{tone:'sine',f:[600,200],vib:[12,1],d:.3,v:.12}]},
 exe_nec_call:{w:'Mortis\'s execution: he calls the dead, low overlapping whispers',rv:.6,L:[{noise:'white',bp:1200,q:5,trem:[7,.6],a:.15,d:1.2,c:1.2,v:.3},{noise:'white',bp:2200,q:6,trem:[9,.7],a:.2,t:.1,d:1.1,v:.2},{tone:'saw',f:[110,98],u:35,lp:600,wob:[3,1],a:.2,d:1.2,v:.15}]},
 exe_nec_bones:{w:'Mortis\'s execution: two bone walls crack up out of the earth',rv:.3,L:[{ring:'wood',f:520,n:5,s:.035,ps:[0,4,1,6,2],d:.09,v:.35},{noise:'pink',bp:[400,1600],q:1,d:.25,v:.4},{tone:'sine',f:[90,50],d:.15,v:.35}]},
 exe_nec_skulls:{w:'Mortis\'s execution: three skulls fly out wailing',rv:.5,L:[{tone:'sine',f:[330,660],vib:[6,.8],n:3,s:.12,ps:[0,3,7],a:.05,d:.5,c:1.5,v:.2},{noise:'white',bp:[800,2400],q:4,a:.1,d:.6,v:.18}]},
 exe_nec_skull_hit:{w:'Mortis\'s execution: a skull dives into the hero, a hollow crunch and a hiss',L:[{ring:'wood',f:300,d:.12,c:3,v:.4},{noise:'pink',bp:900,q:1.2,d:.1,v:.45},{noise:'white',hp:2500,t:.03,d:.2,v:.12},{tone:'sine',f:[160,60],d:.12,v:.35}]},
 exe_nec_soul_rip:{w:'Mortis\'s execution: the soul is torn loose, a long ghostly inhale',rv:.5,L:[{noise:'white',bp:[400,2600],q:3,a:.6,d:.8,c:1,v:.35},{tone:'sine',f:[220,660],vib:[5,.6],a:.4,d:.85,c:1,v:.18},{tone:'saw',f:[110,220],u:30,lp:900,a:.5,d:.8,c:1,v:.1}]},
 exe_nec_swallow:{w:'Mortis\'s execution: his orb swallows the soul, a gulp and a choral hit',rv:.6,L:[{tone:'sine',f:[260,90],d:.14,c:3,v:.5},{tone:'saw',f:220,u:25,lp:1600,n:3,s:.01,ps:[0,3,7],a:.01,d:1,c:1.6,v:.15},{noise:'pink',lp:800,d:.2,v:.3}]},
 exe_nec_crumble:{w:'Mortis\'s execution: the bone walls clatter down',rv:.3,L:[{ring:'wood',f:700,n:6,s:.05,ps:[0,-3,2,-5,1,-7],fa:.85,d:.08,c:4,v:.32},{noise:'pink',bp:[1200,400],q:1,d:.5,v:.3}]},
 exe_nec_raise:{w:'Mortis\'s execution: the dead body jerks up, one dry bone crack',L:[{ring:'wood',f:800,d:.1,c:4,v:.45},{noise:'white',bp:2500,q:1.5,d:.04,v:.35},{tone:'sine',f:[200,80],d:.06,v:.25}]},
 exe_nec_eyes:{w:'Mortis\'s execution: the risen hero\'s eye glows green, a low hum',rv:.4,L:[{tone:'sine',f:110,vib:[4,.3],a:.1,h:.2,d:.7,c:1.5,v:.35},{tone:'saw',f:220,u:20,lp:500,a:.1,d:.6,v:.08}]},
 exe_nec_shamble:{w:'Mortis\'s execution: the dead hero shambles after him, dragging steps',L:[{noise:'pink',bp:[600,250],q:1.2,a:.06,d:.3,c:1.2,n:2,s:.4,v:.4},{tone:'sine',f:[90,60],n:2,s:.4,d:.08,v:.25}]}
});
