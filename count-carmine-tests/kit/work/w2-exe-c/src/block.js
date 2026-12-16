/* ===== w2-exe-c: the Duelist's and the Crimson Champion's executions of the hero, EXE.duelist "Already Cut" and EXE.champion "The Brand"
   (storyboards: work/story-executions FINAL.md, sections 5 and 6). Both hide their boss from drawE for the whole scene (o.inv=1) and draw him with
   xcBoss in the scene's bk, so a wind-up shows no telegraph glyph and a swing can be forced to cut down or up. Two pose fields, read by the drawP
   wrapper below, add what a pose cannot: xcTn:[colour,amount] tints the whole hero (the Champion's black silhouette and charred body), and xcKd()
   draws a still picture behind the hero while the pose lies under the Defeated panel (the stuck knife, the pool, the scorch, the dropped weapon).
   A pose without them is drawn exactly as before ===== */
const xcRed=()=>!!CUR&&(CUR.th==='volcano'||CUR.th==='crimson');   /* red drops read poorly on these themes: every blood event adds white sparks */
function xcBlood(c,x,y,n,vx){scBlood(c,x,y,n,vx);if(xcRed())spark(x,y,'#ffffff',4)}
/* the boss as drawE paints him, without the telegraph glyph: shadow, the oath's red rings, the lunge into a blow and the swing arc.
   dn: 1 forces a downward cut, 0 a rising one (human() and eSwing take it from the parity of floor(x/40+a); whole turns of o.a change nothing else
   in the picture); tel: a colour for the wind-up outline, or nothing; al: opacity */
function xcBoss(o,dn,tel,al){
 const sc=o.sc||1,ga=g.globalAlpha,a0=o.a;al=al===undefined?1:al;if(!(al>0))return;
 if(dn!==undefined)for(let i=0;i<12&&((Math.floor(o.x/40+o.a)&1)===0)!==!!dn;i++)o.a+=TAU;
 try{const sp=eSprite(o),dw=sp.c.width/sp.q,dh=sp.c.height/sp.q;g.globalAlpha=ga*al;
  g.fillStyle='rgba(0,0,0,.22)';g.beginPath();g.ellipse(o.x,o.y+2,15*sc,4,0,0,TAU);g.fill();
  g.save();g.translate(o.x,o.y);
  if(o.s==='roar'){g.save();g.globalCompositeOperation='lighter';g.strokeStyle=MB[o.t].col;g.lineWidth=3;g.globalAlpha=ga*al*.6;circ(0,-24*sc,(40+((T*90)%40))*sc*.6);g.stroke();circ(0,-24*sc,(40+((T*90+20)%40))*sc*.6);g.stroke();g.restore()}
  g.scale(o.f*sc,sc);if(o.af>0)g.translate(7*clamp(o.af/.15,0,1),0);
  if(tel){const pu=.6+.4*Math.sin(T*20);halo(0,-22,46,tel,.5*pu);g.globalAlpha=ga*al*(.5+.5*pu);g.drawImage(eOutline(sp,tel),-EX,-EY,dw,dh);g.globalAlpha=ga*al}
  g.drawImage(sp.c,-EX,-EY,dw,dh);if(o.af>0)eSwing(o);g.restore()}
 finally{o.a=a0;g.globalAlpha=ga}}
/* an afterimage: his last picture at x, facing f, at opacity al */
function xcEcho(o,x,f,al){const sp=o.sv;if(!sp||!(al>0))return;const sc=o.sc||1,ga=g.globalAlpha;g.save();g.globalAlpha=ga*al;g.translate(x,o.y);g.scale(f*sc,sc);g.drawImage(sp.c,-EX,-EY,sp.c.width/sp.q,sp.c.height/sp.q);g.restore()}
/* a small throwing knife standing still (as drawE draws the knives stuck in a foe), tip at x,y, turned by a, s times its size */
function xcKnife(x,y,a,s){g.save();g.translate(x,y);g.rotate(a);g.scale(s,s);g.fillStyle='#e8f0ff';g.fillRect(0,-1.2,9,2.4);g.fillStyle='#caa24a';g.fillRect(8,-3,2,6);g.fillStyle='#3a2414';g.fillRect(10,-1.5,6,3);g.restore()}
/* the hero's poses shared by both scenes (FINAL.md "Named poses") */
const xcSAG={legs:[-.3,.3,.35,.2],lean:.15,ang:.9,limp:.2},xcKN={legs:[-1.15,1.55,.45,2.1],lean:.28,ang:1.35,limp:.25};
const xcLg=(a,b,u)=>a.map((v,i)=>lerp(v,b[i],u));
/* drawP, wrapped: a pose with xcKd gets its still picture drawn behind the hero under the Defeated panel; a pose with xcTn is painted into a scratch
   canvas over the hero's own box on screen, filled with the colour on top of what was drawn (source-atop) and copied back */
let xcTc=null;
const xcDrawP=drawP;
drawP=function(){
 const pz=PZ||(mode==='lose'&&P.scKO)||null;
 if(!pz||!(pz.xcTn||pz.xcKd))return xcDrawP();
 if(pz.xcKd&&!PZ){g.save();try{pz.xcKd()}catch(e){}g.restore()}
 const tn=pz.xcTn;if(!tn||!(tn[1]>0))return xcDrawP();
 const cv=g.canvas,m=g.getTransform(),hx=P.x+(pz.x||0),hy=P.y+(pz.y||0);let x0=1e9,y0=1e9,x1=-1e9,y1=-1e9;
 for(const q of [[-80,-130],[80,-130],[-80,40],[80,40]]){const x=hx+q[0],y=hy+q[1],sx=m.a*x+m.c*y+m.e,sy=m.b*x+m.d*y+m.f;x0=Math.min(x0,sx);x1=Math.max(x1,sx);y0=Math.min(y0,sy);y1=Math.max(y1,sy)}
 x0=Math.max(0,Math.floor(x0));y0=Math.max(0,Math.floor(y0));x1=Math.min(cv.width,Math.ceil(x1));y1=Math.min(cv.height,Math.ceil(y1));if(x1<=x0||y1<=y0)return;
 if(!xcTc)xcTc=document.createElement('canvas');if(xcTc.width!==cv.width||xcTc.height!==cv.height){xcTc.width=cv.width;xcTc.height=cv.height}
 const x=xcTc.getContext('2d'),o0=g;x.setTransform(1,0,0,1,0,0);x.globalAlpha=1;x.globalCompositeOperation='source-over';x.clearRect(x0,y0,x1-x0,y1-y0);x.setTransform(m);
 g=x;try{xcDrawP()}finally{g=o0}
 x.setTransform(1,0,0,1,0,0);x.globalCompositeOperation='source-atop';x.globalAlpha=clamp(tn[1],0,1);x.fillStyle=tn[0];x.fillRect(x0,y0,x1-x0,y1-y0);x.globalCompositeOperation='source-over';x.globalAlpha=1;
 g.save();g.setTransform(1,0,0,1,0,0);g.drawImage(xcTc,x0,y0,x1-x0,y1-y0,x0,y0,x1-x0,y1-y0);g.restore()};

/* ===== EXE.duelist, "Already Cut": Sable salutes, feints and laughs, vanishes; four unseen cuts and a fifth line across the screen pass through the
   frozen hero; he reappears beyond them with his back turned. In the silence five red lines glow on the body; he flicks his blade without turning,
   the cuts open, the hero folds forward onto the knees and the forehead, a knife thrown over his shoulder sticks beside the head and he is gone.
   3.9 s plus hit-stops of 0.06 and 0.10 ===== */
EXE.duelist=c=>{
 const o=c.o,ps=c.ps,hx=P.x,hy=P.y,y1=P.on?P.y:scFloor(P.x,P.y),ox0=o.x,oy0=o.y,air=hy<y1-2;
 let d=ox0<=hx?1:-1;if(hx-d*90<40||hx-d*90>WW-40)d=-d;   /* d: from Sable towards the hero; no room on his side and he works from the other side */
 const hf=-d,sx=clamp(hx-d*90,40,WW-40),dist=Math.abs(ox0-hx),mv=sgn(hx-ox0)!==d||dist>140?'dash':dist<60?'hop':'step';
 let rx=hx+d*80;if(rx<40||rx>WW-40)rx=hx-d*80;rx=clamp(rx,40,WW-40);   /* where he reappears, beyond the hero (or back on his own side by a wall) */
 const rf=rx>=hx?1:-1,fy=x=>scFloor(x,Math.min(y1,oy0)-1),sy=fy(sx),ry=fy(rx);
 const kk=clamp(hx+hf*68,24,WW-24),pl=hx+hf*50,ka=Math.atan2(-Math.sin(.87),sgn(rx-kk)*Math.cos(.87));   /* the knife beside the head; the pool under it */
 /* the five cuts: a point on the hero (height above the feet) and the line's angle; the fifth is the line across the screen */
 const CUTS=[[-35,40,2],[40,28,-2],[-70,35,1],[15,20,-1],[0,33,0]].map(([a,h,dx])=>({x:hx+dx*hf,y:y1-h,a:a*PI/180*hf}));
 const st={vis:1,dn:undefined,dash:-1,sl:0,pool:0,kn:-1,gl:-1,sal:-1,ech:[]};let prv=ox0;
 const hero=(y,p)=>scHero(hx,y,Object.assign({f:hf},p));
 const put=(x,y)=>{o.x=x;o.y=y;o.px=x;prv=x};
 const FOLD={legs:xcKN.legs,lean:1.25,ang:1.35,limp:1,rot:.55,piv:8,shut:1};   /* knees down, hips up, forehead on the floor */
 const kd=()=>{g.fillStyle='rgba(150,14,34,.75)';g.beginPath();g.ellipse(pl,y1+1,14,3,0,0,TAU);g.fill();xcKnife(kk,y1+2,ka,1.5)};
 const ko=Object.assign({nb:1,f:hf,y:y1-P.y,xcKd:kd},FOLD);
 const beats=[
  [0,()=>{SCN.z=1.15;SCN.fx=(hx+sx)/2;SCN.fy=y1-45;o.s=mv==='dash'?'run':'idle';o.f=mv==='dash'?sgn(sx-ox0):d;if(mv==='dash')sfx('exe_due_dash',{x:sx})}],
  [0,.25,u=>{const e=ease(u);hero(air?lerp(hy,y1,u*u):y1,{legs:xcLg([0,0,0,0],xcSAG.legs,e),lean:xcSAG.lean*e,ang:lerp(-.3,xcSAG.ang,e),limp:air?.6:.2*e,air:air&&u<1?1:0});
   o.x=lerp(ox0,sx,mv==='step'?ease(u):eOut(u));o.y=lerp(oy0,sy,u)-(mv==='hop'?16*Math.sin(PI*u):0);if(mv==='dash'){st.dash=u;if(u>.8)o.f=d}}],
  [.25,()=>{st.dash=-1;put(sx,sy);o.f=d;o.s='wind';o.tel='w';st.dn=1;st.sal=SCN.t;sfx('exe_due_salute',{x:o.x})}],
  [.25,.55,u=>hero(y1,Object.assign({},xcSAG,{lean:xcSAG.lean+.04*Math.sin(SCN.t*TAU*1.5)}))],
  /* the feint: a jerk forward with a downward cut that stops short of the face, a hop back, a laugh; the hero flinches behind a raised hand */
  [.55,()=>{o.s='idle';o.af=.12;st.dn=1;st.sal=-1;sfx('exe_due_feint',{x:o.x})}],
  [.55,.62,u=>{o.x=sx+d*18*eOut(u)}],
  [.62,.82,u=>{o.x=lerp(sx+d*18,sx-d*22,eOut(u));o.y=sy-10*Math.sin(PI*u)}],
  [.55,.85,u=>hero(y1,{legs:xcSAG.legs,lean:lerp(xcSAG.lean,-.25,eOut(Math.min(1,u*4))),ang:lerp(xcSAG.ang,-.8,eOut(Math.min(1,u*4))),back:[6,-46],limp:.1})],
  [.85,()=>sfx('exe_due_laugh',{x:o.x})],
  [.85,1.05,u=>{const e=ease(u);hero(y1,{legs:xcSAG.legs,lean:lerp(-.25,xcSAG.lean,e),ang:lerp(-.8,xcSAG.ang,e)+Math.sin(T*42)*.07*(1-e),back:u<.7?[lerp(6,-1,u/.7),lerp(-46,-30,u/.7)]:undefined,limp:lerp(.1,.2,e)})}],
  /* he vanishes; the hero stands frozen through the cuts */
  [1.05,()=>{st.vis=0;const y=o.y-36*ps;spark(o.x,y,'#ffffff',14);blasts.push({x:o.x,y,r:30,c:'#ffffff',l:.55,m:.55,dl:0});SCN.z=1.3;SCN.fx=hx;SCN.fy=y1-32;sfx('exe_due_vanish',{x:o.x})}],
  [1.05,2.45,u=>hero(y1,xcSAG)],
  [1.52,()=>{const l=CUTS[4];streak(hx-340,l.y,hx+340,l.y,'#ffffff',2.5,.35);hst=Math.max(hst,.06);sfx('exe_due_line',{x:hx})}],
  [1.65,()=>{st.vis=1;put(rx,ry);o.f=rf;o.s='rec';o.af=0;st.dn=undefined;ring(rx,ry-2,34,'#ffffff');spark(rx,ry-4,'#ffffff',8);SCN.fx=(hx+rx)/2;SCN.fy=y1-38;sfx('exe_due_appear',{x:rx})}],
  /* the silence: the five lines glow on the body */
  [1.7,2.3,u=>{st.sl=ease(u)}],
  [2.0,()=>sfx('exe_due_heartbeat',{x:hx})],
  [2.3,()=>{o.af=.12;st.dn=0;const tx=rx+rf*58*ps,ty=ry-30*ps;xcBlood(c,tx,ty,8,rf*80);sfx('exe_due_flick',{x:rx})}],
  /* the peak: the cuts open */
  [2.35,()=>{shake=Math.max(shake,10);hst=Math.max(hst,.1);flash=Math.max(flash,.15);hurtV=.5;sfx('exe_due_bloom',{x:hx});
   for(const l of CUTS){const nx=-Math.sin(l.a),ny=Math.cos(l.a);for(let k=0;k<3;k++){const s=k===1?-1:1,v=70+rnd()*90;scPart(c,{k:'drop',x:l.x,y:l.y,vx:nx*s*v+(rnd()-.5)*30,vy:ny*s*v-70-rnd()*60,s:3+rnd()*2.2,c:rnd()<.3?'#ff2846':'#c4142e',l:1.4})}}
   if(xcRed())spark(hx,y1-32,'#ffffff',4)}],
  [2.4,()=>{st.sl=0;for(const l of CUTS){const ca=Math.cos(l.a)*17,sa=Math.sin(l.a)*17;streak(l.x-ca,l.y-sa,l.x+ca,l.y+sa,'#ff3050',5,.3)}}],
  /* the knees go, then the body folds forward until the forehead meets the floor */
  [2.45,2.7,u=>{const e=u*u;hero(y1,{legs:xcLg(xcSAG.legs,xcKN.legs,e),lean:lerp(xcSAG.lean,.45,e),ang:lerp(xcSAG.ang,1.35,e),limp:lerp(.2,1,u)})}],
  [2.7,3.05,u=>{const e=u*u;hero(y1,Object.assign({},FOLD,{rot:FOLD.rot*e,lean:lerp(.45,FOLD.lean,e),shut:u>.4?1:0}))}],
  [3.05,()=>{shake=Math.max(shake,6);for(let i=0;i<4;i++)scPart(c,{k:'dust',x:pl+(rnd()-.5)*30,y:y1-5,vx:(rnd()-.5)*90,vy:-18,s:9,c:'#b8ae9c',l:.9});st.kn=0;sfx('exe_body',{x:hx});sfx('exe_due_card',{x:rx})}],
  [3.05,3.9,u=>{hero(y1,FOLD);st.pool=eOut(Math.min(1,u*1.4))}],
  [3.05,3.3,u=>{st.kn=u}],
  [3.3,()=>{st.kn=1;st.gl=SCN.t;spark(kk,y1-6,'#ffffff',3)}],
  [3.4,()=>{st.vis=0;spark(o.x,o.y-36*ps,'#ffffff',14);SCN.z=1.15;sfx('exe_due_vanish',{x:o.x})}]];
 /* the four unseen cuts, 0.07 s apart: a white streak through the hero and an afterimage of Sable just past them, facing along it */
 CUTS.slice(0,4).forEach((l,i)=>beats.push([1.2+i*.07,()=>{const s=i%2?-1:1,ca=Math.cos(l.a)*40*s,sa=Math.sin(l.a)*40*s;
  streak(l.x-ca,l.y-sa,l.x+ca,l.y+sa,'#ffffff',5,.22);impact(l.x,l.y,'#ffffff',0,l.a);spark(l.x,l.y,'#ffffff',4);st.ech.push({x:hx+sgn(ca)*46,f:sgn(ca),l:.12,m:.12});if(!i)sfx('exe_due_cuts',{x:hx})}]));
 beats.sort((a,b)=>a[0]-b[0]);
 return{d:3.9,beats,ko,kx:hx,
  go(){o.inv=1;o.hf=0;o.roll=0;o.af=0;o.run=null;o.duck=0;o.s='idle';o.f=d;o.px=o.x},
  last(){o.inv=1;put(rx,ry);o.f=rf;o.s='rec';o.af=0},
  tick(dt){scTick(c,dt);o.af=Math.max(0,o.af-dt);o.px=prv;prv=o.x;for(const e of st.ech)e.l-=dt;st.ech=st.ech.filter(e=>e.l>0)},
  bk(){
   if(st.pool>0){g.fillStyle='rgba(150,14,34,.75)';g.beginPath();g.ellipse(pl,y1+1,3+11*st.pool,1+2*st.pool,0,0,TAU);g.fill()}
   if(st.kn>=1)xcKnife(kk,y1+2,ka,1.5);
   if(st.dash>=0&&st.dash<1)for(const [k,a] of [[.18,.3],[.36,.14]])xcEcho(o,lerp(ox0,sx,eOut(Math.max(0,st.dash-k))),o.f,a);
   for(const e of st.ech)xcEcho(o,e.x,e.f,.3*e.l/e.m);
   if(st.vis)xcBoss(o,st.dn)},
  fr(){
   const wh=SCN.t>=2.35&&SCN.t<2.4;
   if(st.sl>0||wh)for(const l of CUTS){const pu=.72+.28*Math.sin(T*9+l.y);scSlit(l,13,wh?1:st.sl*pu,wh?'#ffffff':'#ff3050',2);halo(l.x,l.y,wh?5:8,wh?'#ffffff':'#ff3050',(wh?.6:st.sl)*pu)}
   scParts(c);
   if(st.sal>=0&&st.vis){const u=SCN.t-st.sal,a=clamp(u/.08,0,1)*clamp((.3-u)/.08,0,1),tx=o.x+o.f*23*ps,ty=o.y-66*ps;if(a>0){halo(tx,ty,14,'#ffffff',a);g.fillStyle='#ffffff';g.globalAlpha=a;star4(tx,ty,9,T*3);g.globalAlpha=1}}
   if(st.kn>=0&&st.kn<1){const u=st.kn,x0=rx-rf*4,y0=ry-44*ps,x=lerp(x0,kk,u),y=lerp(y0,y1-4,u)-60*4*u*(1-u);xcKnife(x-6,y,-sgn(kk-x0)*u*TAU*2.5,1.5)}
   if(st.gl>=0){const u=(SCN.t-st.gl)/.35;if(u<1){const gx=kk+Math.cos(ka)*20,gy=y1+2+Math.sin(ka)*20;halo(gx,gy,12,'#ffffff',1-u);g.fillStyle='#ffffff';g.globalAlpha=1-u;star4(gx,gy,7,u*2);g.globalAlpha=1}}}}};
