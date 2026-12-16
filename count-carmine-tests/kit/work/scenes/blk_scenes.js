/* ---------- scenes: helpers, the finishing moves (FIN) and the executions (EXE). The engine and how to add a scene: see "scripted scenes (SCN)" ---------- */
/* the boss's picture at the moment it fell, in its own units: {cv,ox,oy,w,h}. A mini boss: a copy of its sprite; the Count: drawn once off screen */
function scSnap(c){
 if(c.pic)return c.pic;const o=c.o;
 if(c.cnt){const ox=-62,oy=-70,w=124,h=102,q=Math.max(1,S),cv=document.createElement('canvas');cv.width=Math.round(w*q);cv.height=Math.round(h*q);
  const x=cv.getContext('2d'),o0=g,k=[B.s,B.hf,B.ph,B.guard,B.x,B.y,drawB.gh];
  g=x;try{x.setTransform(q,0,0,q,-ox*q,-oy*q);B.s='scx';B.hf=0;B.ph=1;B.guard=0;B.x=0;B.y=0;drawB.gh=1;drawB()}
  finally{g=o0;[B.s,B.hf,B.ph,B.guard,B.x,B.y,drawB.gh]=k}
  c.pic={cv,ox,oy,w,h}}
 else{o.hf=0;o.af=0;if(o.sv)o.sv.t=-9;const sp=eSprite(o),cv=document.createElement('canvas');cv.width=sp.c.width;cv.height=sp.c.height;cv.getContext('2d').drawImage(sp.c,0,0);
  c.pic={cv,ox:-EX,oy:-EY,w:EW,h:EH}}
 return c.pic}
/* the whole picture, faded to a, shifted by dx,dy and turned by rot about its feet */
function scPic(c,a,dx,dy,rot){
 const p=scSnap(c);if(!(a>0))return;
 g.save();g.translate(c.px+(dx||0),c.y+(dy||0));if(rot)g.rotate(rot);g.translate(0,c.py-c.y);g.scale(c.pf*c.ps,c.ps);g.globalAlpha*=Math.min(1,a);
 g.drawImage(p.cv,p.ox,p.oy,p.w,p.h);g.restore()}
/* cuts the picture along world lines [{x,y,a}] (a point and an angle) into convex pieces, each painted once into its own small canvas */
function scCut(c,lines){
 const p=scSnap(c),k=p.cv.width/p.w,fl=(c.y-c.py)/c.ps;
 const L=lines.map(l=>{const dx=Math.cos(l.a)*c.pf,dy=Math.sin(l.a),n=Math.hypot(dx,dy)||1;return{x:(l.x-c.px)/(c.pf*c.ps),y:(l.y-c.py)/c.ps,dx:dx/n,dy:dy/n}});
 const area=q=>{let a=0;for(let i=0;i<q.length;i++){const u=q[i],v=q[(i+1)%q.length];a+=u[0]*v[1]-v[0]*u[1]}return a/2};
 let polys=[[[p.ox,p.oy],[p.ox+p.w,p.oy],[p.ox+p.w,p.oy+p.h],[p.ox,p.oy+p.h]]];
 for(const l of L){const out=[];
  for(const q of polys){const A=[],Bq=[];
   for(let i=0;i<q.length;i++){const u=q[i],v=q[(i+1)%q.length],su=l.dx*(u[1]-l.y)-l.dy*(u[0]-l.x),sv=l.dx*(v[1]-l.y)-l.dy*(v[0]-l.x);
    if(su>=0)A.push(u);if(su<=0)Bq.push(u);
    if((su>0&&sv<0)||(su<0&&sv>0)){const t=su/(su-sv),m=[u[0]+(v[0]-u[0])*t,u[1]+(v[1]-u[1])*t];A.push(m);Bq.push(m)}}
   for(const r of [A,Bq])if(r.length>=3&&Math.abs(area(r))>4)out.push(r)}
  polys=out}
 const pcs=polys.map(q=>{let x0=1e9,y0=1e9,x1=-1e9,y1=-1e9,cx=0,cy=0;for(const v of q){x0=Math.min(x0,v[0]);y0=Math.min(y0,v[1]);x1=Math.max(x1,v[0]);y1=Math.max(y1,v[1]);cx+=v[0];cy+=v[1]}
  cx/=q.length;cy/=q.length;const bw=x1-x0,bh=y1-y0,cv=document.createElement('canvas');cv.width=Math.max(1,Math.ceil(bw*k));cv.height=Math.max(1,Math.ceil(bh*k));
  const x=cv.getContext('2d');x.beginPath();q.forEach((v,i)=>x[i?'lineTo':'moveTo']((v[0]-x0)*k,(v[1]-y0)*k));x.closePath();x.clip();x.drawImage(p.cv,(p.ox-x0)*k,(p.oy-y0)*k);
  let nx=0,ny=0;for(const l of L){const sg=l.dx*(cy-l.y)-l.dy*(cx-l.x)>=0?1:-1;nx-=l.dy*sg;ny+=l.dx*sg}
  const re=.42*Math.min(bw,bh)+.08*Math.max(bw,bh);
  return{cv,x0,y0,bw,bh,cx,cy,nx,ny,re,fl:Math.max(0,fl-re-cy),dx:0,dy:0,vx:0,vy:0,a:0,va:0}});
 pcs.L=L;return pcs}
/* the pieces fly apart: away from the cuts, the top ones a little up; pow in world units a second */
function scPcsGo(c,pcs,pow){const ps=c.ps,fl=(c.y-c.py)/ps;pcs.hold=0;
 for(const p of pcs){const n=Math.hypot(p.nx,p.ny)||1,hi=clamp((fl-p.cy)/(c.h/ps),0,1);
  p.vx+=(p.nx/n*pow*(.55+rnd()*.5)+(rnd()-.5)*30)/ps;p.vy+=(p.ny/n*pow*.5-70*hi-rnd()*40)/ps;p.va=(rnd()-.5)*3+p.nx/n*1.6*hi}}
/* the first moment of coming apart: held in the air (no gravity), every piece above a cut slips slowly down along it, so the top slides off first */
function scPcsSlide(c,pcs,v){pcs.hold=1;
 for(const p of pcs)for(const l of pcs.L){if(l.dx*(p.cy-l.y)-l.dy*(p.cx-l.x)>=0)continue;const k=l.dy>.05?1:l.dy<-.05?-1:(l.dx*c.pf>0?1:-1);p.vx+=l.dx*k*v;p.vy+=l.dy*k*v+2}}
function scPcsStep(c,pcs,dt){const gv=pcs.hold?0:900/c.ps;
 for(const p of pcs){p.vy+=gv*dt;p.dx+=p.vx*dt;p.dy+=p.vy*dt;p.a+=p.va*dt;
  if(p.dy>p.fl){p.dy=p.fl;if(p.vy>0){p.vy*=-.22;p.vx*=.55;p.va*=.45;if(p.vy>-25/c.ps)p.vy=0}p.vx*=Math.pow(.12,dt);p.va*=Math.pow(.1,dt)}}}
function scPcs(c,pcs,a){
 if(!(a>0))return;g.save();g.translate(c.px,c.py);g.scale(c.pf*c.ps,c.ps);const al=g.globalAlpha;g.globalAlpha=al*Math.min(1,a);
 for(const p of pcs){g.save();g.translate(p.cx+p.dx,p.cy+p.dy);g.rotate(p.a);g.drawImage(p.cv,p.x0-p.cx,p.y0-p.cy,p.bw,p.bh);g.restore()}
 g.globalAlpha=al;g.restore()}
/* a glowing cut across the boss along a world line, faded to a */
function scSlit(l,len,a,col,wd){
 if(!(a>0))return;const ca=Math.cos(l.a)*len,sa=Math.sin(l.a)*len,al=g.globalAlpha;g.save();g.globalCompositeOperation='lighter';g.lineCap='round';
 g.globalAlpha=al*a*.5;g.strokeStyle=col;g.lineWidth=wd*3;g.beginPath();g.moveTo(l.x-ca,l.y-sa);g.lineTo(l.x+ca,l.y+sa);g.stroke();
 g.globalAlpha=al*a;g.strokeStyle='#ffffff';g.lineWidth=wd;g.stroke();g.restore()}
/* the hero's pose with the feet at world x,y (see PZ) */
function scHero(x,y,pose){PZ=Object.assign({x:x-P.x,y:y-P.y,nb:1},pose);return PZ}
/* afterimages of the hero */
function scGhost(c,l){if(PZ&&c.gh.length<6)c.gh.push({pz:Object.assign({},PZ),l:l||.2,m:l||.2})}
function scGhosts(c,col){
 const k=PZ;for(const q of c.gh){const u=q.l/q.m,f=q.pz.f||P.f;halo(P.x+(q.pz.x||0),P.y+(q.pz.y||0)-30,30,col||'#59b8ff',.35*u);PZ=Object.assign({},q.pz,{a:.42*u});drawP()}
 PZ=k}
/* the scene's own particles: kinds bone, chunk, shard, drop (fall and bounce), wisp, rune, petal, dust, bat, mote (float), stream (flows along a curve to x1,y1) */
function scPart(c,p){if(c.pt.length<160)c.pt.push(Object.assign({vx:0,vy:0,a:rnd()*TAU,va:(rnd()-.5)*8,s:4,c:c.col},p,{m:p.l}))}
function scTick(c,dt){
 for(const q of c.gh)q.l-=dt;c.gh=c.gh.filter(q=>q.l>0);
 for(const p of c.pt){p.l-=dt;p.a+=p.va*dt;
  if(p.k==='stream'){p.u=1-p.l/p.m;const u=p.u,v=1-u;p.x=v*v*p.x0+2*v*u*p.qx+u*u*p.x1;p.y=v*v*p.y0+2*v*u*p.qy+u*u*p.y1;continue}
  const fall=p.k==='bone'||p.k==='chunk'||p.k==='shard'||p.k==='drop';
  if(fall)p.vy+=760*dt;else if(p.k==='petal'){p.vy=Math.min(p.vy+120*dt,38);p.vx*=Math.pow(.4,dt);p.x+=Math.sin(T*5+p.a)*14*dt}else if(p.k==='dust'){p.vx*=Math.pow(.2,dt);p.vy*=Math.pow(.2,dt);p.s+=10*dt}
  p.x+=p.vx*dt;p.y+=p.vy*dt;
  if(fall&&p.y>c.y-1&&p.vy>0){p.y=c.y-1;if(p.k==='drop'){p.l=Math.min(p.l,.5);p.k='splat';p.vx=0;p.vy=0}else{p.vy*=-.3;p.vx*=.55;p.va*=.5}}}
 c.pt=c.pt.filter(p=>p.l>0)}
function scParts(c){
 const al=g.globalAlpha;g.lineCap='round';g.lineJoin='round';
 for(const p of c.pt){const a=clamp(p.l/Math.min(.45,p.m*.5),0,1);g.globalAlpha=al*a;g.save();g.translate(p.x,p.y);
  if(p.k==='bone'){g.rotate(p.a);g.strokeStyle=OL;g.lineWidth=4.6;g.beginPath();g.moveTo(-p.s,0);g.lineTo(p.s,0);g.stroke();g.strokeStyle='#ece6d6';g.lineWidth=2.6;g.stroke();g.fillStyle='#ece6d6';g.strokeStyle=OL;g.lineWidth=1;for(const s of [-1,1])for(const t of [-1,1]){circ(s*p.s,t*1.4,1.8);g.fill();g.stroke()}}
  else if(p.k==='chunk'){g.rotate(p.a);g.fillStyle=p.c;g.strokeStyle=OL;g.lineWidth=1.2;g.beginPath();g.moveTo(-p.s,-p.s*.6);g.lineTo(p.s*.5,-p.s);g.lineTo(p.s,p.s*.3);g.lineTo(-p.s*.2,p.s*.8);g.closePath();g.fill();g.stroke();g.fillStyle='rgba(255,255,255,.18)';g.fillRect(-p.s*.5,-p.s*.5,p.s*.5,p.s*.3)}
  else if(p.k==='shard'){g.rotate(p.a);g.fillStyle=p.c;g.strokeStyle=OL;g.lineWidth=1;g.beginPath();g.moveTo(-p.s,-1.6);g.lineTo(p.s,0);g.lineTo(-p.s*.6,2);g.closePath();g.fill();g.stroke();g.strokeStyle='rgba(255,255,255,.75)';g.beginPath();g.moveTo(-p.s*.6,-1);g.lineTo(p.s*.8,0);g.stroke()}
  else if(p.k==='drop'){g.fillStyle=p.c;g.beginPath();g.ellipse(0,0,p.s*.45,p.s*.7,Math.atan2(p.vy,p.vx)+PI/2,0,TAU);g.fill()}
  else if(p.k==='splat'){g.fillStyle=p.c;g.beginPath();g.ellipse(0,0,p.s*(1.6-p.l),p.s*.32,0,0,TAU);g.fill()}
  else if(p.k==='wisp'){halo(0,0,p.s*3,p.c,.9);g.fillStyle='#ffffff';circ(0,0,p.s*.35);g.fill()}
  else if(p.k==='rune'){g.rotate(p.a);halo(0,0,p.s*2.4,p.c,.8);g.strokeStyle=p.c;g.lineWidth=1.6;circ(0,0,p.s);g.stroke();g.strokeStyle='#ffffff';g.lineWidth=1.2;g.beginPath();for(let i=0;i<3;i++){const b=i*2.09;g.moveTo(Math.cos(b)*p.s*.7,Math.sin(b)*p.s*.7);g.lineTo(Math.cos(b+2.4)*p.s*.7,Math.sin(b+2.4)*p.s*.7)}g.stroke()}
  else if(p.k==='petal'){g.rotate(p.a);g.scale(1,Math.abs(Math.sin(T*6+p.a))*.7+.3);g.fillStyle=p.c;g.strokeStyle='rgba(22,16,32,.6)';g.lineWidth=.8;g.beginPath();g.ellipse(0,0,p.s,p.s*.5,0,0,TAU);g.fill();g.stroke()}
  else if(p.k==='dust'){g.globalAlpha=al*a*.5;g.drawImage(haloCv(p.c),-p.s,-p.s,p.s*2,p.s*2)}
  else if(p.k==='bat'){g.scale(p.vx<0?-.8:.8,.8);dBat({a:T*40+p.a*9,hf:0})}
  else if(p.k==='stream'){g.globalCompositeOperation='lighter';halo(0,0,p.s*2.2,p.c,.7);g.fillStyle='#ffc0c8';circ(0,0,p.s*.45);g.fill()}
  else{g.globalCompositeOperation='lighter';halo(0,0,p.s*2,p.c,.9)}
  g.restore()}
 g.globalAlpha=al}
/* the boss's own debris when it breaks, at x,y: rock and dust, bones and green wisps, runes and sparks ... */
function scBurst(c,x,y){
 const t=c.t,n=(k,m,f)=>{for(let i=0;i<m;i++)scPart(c,Object.assign({k,x:x+(rnd()-.5)*c.hw*1.6,y:y+(rnd()-.5)*c.h*.6,vx:(rnd()-.5)*260,vy:-60-rnd()*240,l:1+rnd()*.8},f?f(i):{}))};
 spark(x,y,c.col,20);spark(x,y,'#ffffff',10);
 if(t==='golem'){n('chunk',12,()=>({s:4+rnd()*6,c:rnd()<.5?'#6e6a72':'#8a8690'}));n('dust',10,()=>({s:12+rnd()*10,c:'#b8ae9c',y:c.y-6-rnd()*14,vy:-6-rnd()*16,vx:(rnd()-.5)*240,l:1.3}));halo(x,y,90,'#5ae8e0',.9);ring(x,y,90,'#5ae8e0')}
 else if(t==='necro'){n('bone',9,()=>({s:4+rnd()*3}));n('wisp',10,()=>({s:5+rnd()*3,c:'#7dff9b',vy:-30-rnd()*50,vx:(rnd()-.5)*60,l:1.4+rnd()*.6}))}
 else if(t==='archmage'){n('rune',7,()=>({s:6+rnd()*3,c:'#b08aff',vy:-40-rnd()*60,vx:(rnd()-.5)*120,va:(rnd()-.5)*4,l:1.4}));spark(x,y,'#e0d0ff',16)}
 else if(t==='warlord'){n('shard',9,()=>({s:5+rnd()*4,c:'#9aa2b2'}));spark(x,y,'#ff8a3a',18);n('mote',8,()=>({s:3,c:'#ff8a3a',vy:-80-rnd()*60,l:.9}))}
 else if(t==='duelist'){n('petal',14,()=>({s:3.4+rnd()*2,c:rnd()<.3?'#ffd6e0':'#ffffff',vy:-40-rnd()*120,l:1.8}));spark(x,y,'#ffffff',12)}
 else if(t==='champion'){n('shard',8,()=>({s:5+rnd()*4,c:rnd()<.5?'#d8a840':'#c42a3a'}));n('mote',10,()=>({s:3,c:'#ffd24a',vy:-70-rnd()*70,l:1}))}
 else if(t==='count'){n('bat',9,()=>({vy:-80-rnd()*120,vx:(rnd()-.5)*320,l:1.2,va:0}));n('drop',14,()=>({s:4,c:'#c4142e'}));n('wisp',6,()=>({s:6,c:'#ff2846',vy:-30,l:1.2}))}
 else n('mote',10,()=>({s:3,c:c.col,vy:-60-rnd()*60,l:.9}))}
/* red droplets from x,y (an execution: drawn as the game's red streaks and drops, no gore) */
function scBlood(c,x,y,m,vx){for(let i=0;i<m;i++)scPart(c,{k:'drop',x,y,vx:(vx||0)+(rnd()-.5)*160,vy:-40-rnd()*160,s:3+rnd()*2.4,c:rnd()<.3?'#ff2846':'#c4142e',l:1.4})}
/* the floor under x for a body falling from y */
const scFloor=(x,y)=>{let f=G;for(const p of PL)if(!p.dead&&x>p.x-6&&x<p.x+p.w+6&&p.y>=y-1&&p.y<f)f=p.y;return f};

/* ===== FIN[0], the sword: "cuts the enemy to pieces". Four dashing slashes through the boss with afterimages, a beat of stillness with the hero's back
   turned, then the boss comes apart along the four cuts and its pieces slide, tumble and fade. 3.45 s ===== */
FIN[0]=c=>{
 const s0=c.hx<c.x?-1:1,X=c.x,Yb=c.y,top=c.top,hb=c.h;
 const R=Math.max(c.hw*.8,Math.min(c.hw+48,(WW-34-X)/.94,(X-34)/.94));
 const LN=[[.40,-.36],[.62,.3],[.23,-.12],[.8,.42]].map(([fy,a])=>({x:X,y:top+fy*hb,a}));
 const PT=LN.map((l,k)=>{const sk=k%2?-s0:s0,ca=Math.cos(l.a),sa=Math.sin(l.a),fy=y=>Math.min(Yb,y+30);return{x0:X+sk*R*ca,y0:fy(l.y+sk*R*sa),x1:X-sk*R*ca,y1:fy(l.y-sk*R*sa),f:-sk}});
 const ex=clamp(PT[3].x1,30,WW-30),T0=.32,TP=.27,TS=.19,cut=[],len=c.hw*1.25+12,sw=WP[0].lc;let pcs=null,ap=0,jolt=0,jd=0,gt=0;
 const dash=(x0,y0,x1,y1,u,f,ang)=>{const e=eOut(u),x=lerp(x0,x1,e),y=lerp(y0,y1,e),air=y<Yb-2,b=Math.atan2(y1-y0,(x1-x0)*f)*.55;
  scHero(x,y,{f,ang,lean:.32,rot:b,air:air?1:0,legs:air?[-.95,1.2,.75,.9]:[-.8,.55,.85,.7]});if(SCN.t-gt>.035){gt=SCN.t;scGhost(c,.2)}};
 const beats=[[0,()=>{sfx('fin_start',{x:X});flash=Math.max(flash,.22);SCN.z=1.24}],
  [0,T0,u=>dash(c.hx,c.hy,PT[0].x0,PT[0].y0,u,c.hx<X?1:-1,lerp(-.3,-2.4,u))]];
 PT.forEach((p,k)=>{const t0=T0+k*TP;
  beats.push([t0,t0+TS,u=>dash(p.x0,p.y0,p.x1,p.y1,u,p.f,lerp(-2.4,1.25,eOut(Math.min(1,u*1.25))))],
   [t0+TS*.45,()=>{const l=LN[k],ca=Math.cos(l.a)*len,sa=Math.sin(l.a)*len;cut[k]=SCN.t;jolt=.14;jd=p.f;
    streak(l.x-ca*1.3,l.y-sa*1.3,l.x+ca*1.3,l.y+sa*1.3,sw,7,.3);impact(l.x,l.y,'#ffffff',1,l.a);spark(l.x,l.y,c.col,10);spark(l.x,l.y,'#ffffff',6);
    shake=Math.max(shake,7);flash=Math.max(flash,.08);sfx('fin_slash',{x:X,p:1+k*.06})}],
   [t0+TS,t0+TP,u=>{const air=p.y1<Yb-2;scHero(p.x1,p.y1,{f:p.f,ang:1.25-.1*u,lean:.3,rot:0,air:air?1:0,legs:air?[-.7,1.1,.5,1]:[-.9,1.1,.8,1.3]})}])});
 const t1=T0+4*TP;
 beats.push([t1,t1+.2,u=>scHero(ex,lerp(PT[3].y1,Yb,ease(u)),{f:PT[3].f,ang:1.05,lean:.36,legs:[-1.05,1.45,.95,1.55]})],
  [t1+.05,()=>sfx('fin_still',{x:X})],
  [t1+.2,2.05,u=>{scHero(ex,Yb,{f:PT[3].f,ang:1.05+.03*u,lean:.36,legs:[-1.05,1.45,.95,1.55]});SCN.z=1.24+.1*ease(u)}],
  [2.05,()=>{pcs=scCut(c,LN);scPcsSlide(c,pcs,50/c.ps);ap=SCN.t;flash=Math.max(flash,.12);shake=Math.max(shake,4);for(const l of LN)spark(l.x,l.y,'#ffffff',4)}],
  [2.3,()=>{scPcsGo(c,pcs,170);scBurst(c,X,top+hb*.5);ring(X,top+hb*.5,140,c.col);ring(X,top+hb*.5,80,'#ffffff');
   flash=Math.max(flash,.35);shake=Math.max(shake,16);sfx('fin_apart',{x:X});SCN.z=1.16}],
  [2.1,2.3,u=>scHero(ex,Yb,{f:PT[3].f,ang:lerp(1.08,.25,eOut(u)),lean:.36-.1*u,legs:[-1.05,1.45,.95,1.55]})],
  [2.4,2.85,u=>{const e=ease(u);scHero(ex,Yb,{f:PT[3].f,ang:.25-.55*e,lean:lerp(.26,0,e),legs:[lerp(-1.05,-.15,e),lerp(1.45,.15,e),lerp(.95,.2,e),lerp(1.55,.1,e)]})}],
  [2.85,3.15,u=>scHero(ex,Yb,{f:PT[3].f,ang:-.3-TAU*ease(u),lean:0,legs:[-.15,.15,.2,.1]})],
  [3.12,()=>{sfx('fin_end');const h=PZ;if(h)spark(P.x+h.x,P.y+h.y-44,'#ffffff',6)}]);
 return{d:3.45,beats,
  go(){P.x=ex;P.y=Yb;P.on=true;P.vy=0;P.dash=0;SCN.fx=X;SCN.fy=top+hb*.55},
  tick(dt){scTick(c,dt);if(pcs)scPcsStep(c,pcs,dt);jolt=Math.max(0,jolt-dt)},
  bk(){
   if(pcs){scPcs(c,pcs,1-clamp((SCN.t-2.9)/.5,0,1));const u=SCN.t-ap;for(const l of LN)scSlit(l,len,1-clamp((u-.22)/.3,0,1),u<.25?'#ffffff':c.col,u<.25?2:3)}
   else{const still=SCN.t>t1+.2,tr=still?0:Math.sin(T*70)*1.2;scPic(c,1,jd*jolt*40+tr,0,0);
    for(let k=0;k<4;k++)if(cut[k]!==undefined){const u=SCN.t-cut[k],gl=still?.3+.7*clamp((SCN.t-(t1+.3+k*.12))/.1,0,1)*(1-clamp((SCN.t-(t1+.42+k*.12))/.3,0,1)*.6):0;
     scSlit(LN[k],len,Math.max(1-u/.3,.22,gl),still&&gl>.5?'#ffffff':sw,still?1.4:2.4)}}
   scGhosts(c,sw)},
  fr(){scParts(c)}}};

/* ===== FIN.gen, every weapon without its own finisher yet: one mighty last blow. A leap and an overhead strike (bow: one charged shot), the boss is
   thrown back, falls and fades. 2.4 s ===== */
FIN.gen=c=>{
 const s0=c.hx<c.x?-1:1,X=c.x,Yb=c.y,top=c.top,hb=c.h,mid=top+hb*.5,bow=c.w===3,col=WP[c.w]?WP[c.w].hc:'#ffd9a0',lc=WP[c.w]?WP[c.w].lc:'#ffd9a0';
 const sx=bow?c.hx:clamp(X+s0*(c.hw+24),30,WW-30),sy=bow?c.hy:Yb,f=X>sx?1:-1,kd=-s0;let kb=-1,gt=0,tip=null;
 const hit=()=>{kb=SCN.t;sfx('fin_slash',{x:X});flash=Math.max(flash,.5);shake=Math.max(shake,20);ring(X,mid,170,c.col);ring(X,mid,100,'#ffffff');
  impact(X,mid,'#ffffff',1);streak(X-kd*8,top-40,X+kd*6,Yb,col,10,.35);spark(X,mid,c.col,24);if(!bow){debris(X,Yb,'#8a7a6a',12);cracks.push({x:X,y:Yb,l:2,big:1})}scBurst(c,X,mid)};
 const beats=bow?[
  [0,()=>{sfx('fin_start',{x:X});flash=Math.max(flash,.2);SCN.z=1.18}],
  [0,.85,u=>{const a=clamp(Math.atan2(mid-(sy-36),Math.abs(X-sx)),-1.2,1.2);scHero(sx,sy,{f,ang:a,off:14*ease(Math.min(1,u*1.4)),lean:-.05});
   tip={x:sx+f*(14+Math.cos(a)*20),y:sy-36+Math.sin(a)*20,u}}],
  [.85,()=>{tip=null;streak(sx+f*16,sy-38,X,mid,col,9,.3);streak(sx+f*16,sy-38,X,mid,'#ffffff',4,.3);sfx('fin_start',{x:sx,p:1.4})}],
  [.9,hit],
  [.85,2.4,u=>scHero(sx,sy,{f,ang:-.1-.2*ease(u),off:0,lean:.04*(1-u)})]]
 :[[0,()=>{sfx('fin_start',{x:X});flash=Math.max(flash,.22);SCN.z=1.22}],
  [0,.28,u=>{const e=eOut(u);scHero(lerp(c.hx,sx,e),lerp(c.hy,sy,e),{f,ang:lerp(-.3,-1.2,u),lean:.32,air:c.hy<Yb-2?1:0,legs:[-.8,.55,.85,.7]});if(SCN.t-gt>.025){gt=SCN.t;scGhost(c,.2)}}],
  [.28,.8,u=>{const e=eOut(u);scHero(sx+f*6*u,sy-76*e,{f,ang:lerp(-1.2,-2.85,ease(u)),lean:-.14,air:1,legs:[-.9,1.4,.3,1.3]});
   tip={x:sx+f*6*u+f*Math.cos(-2.85)*48,y:sy-76*e-44+Math.sin(-2.85)*48,u}}],
  [.8,.95,u=>{tip=null;const q=u*u;scHero(lerp(sx+f*6,X-f*(c.hw*.5+10),q),sy-76*(1-q),{f,ang:lerp(-2.85,1.3,eOut(u)),lean:.3,air:u<1?1:0,legs:[-.95,1.1,.6,1]})}],
  [.95,hit],
  [.95,1.6,u=>scHero(X-f*(c.hw*.5+10),sy,{f,ang:1.3,lean:.34,legs:[-1.05,1.45,.95,1.55]})],
  [1.6,2.1,u=>{const e=ease(u);scHero(X-f*(c.hw*.5+10),sy,{f,ang:lerp(1.3,-.3,e),lean:lerp(.34,0,e),legs:[lerp(-1.05,-.15,e),lerp(1.45,.15,e),lerp(.95,.2,e),lerp(1.55,.1,e)]})}]];
 beats.push([2,()=>sfx('fin_end')]);
 return{d:2.4,beats,
  go(){if(!bow){P.x=X-f*(c.hw*.5+10);P.y=Yb;P.on=true;P.vy=0}P.dash=0;SCN.fx=(X+sx)/2;SCN.fy=mid},
  tick(dt){scTick(c,dt)},
  bk(){if(kb<0)scPic(c,1,Math.sin(T*60)*1,0,0);else{const u=clamp((SCN.t-kb)/1.05,0,1);scPic(c,1-clamp((u-.45)/.55,0,1),kd*70*eOut(u),0,kd*1.4*ease(Math.min(1,u*1.6)))}
   scGhosts(c,lc)},
  fr(){if(tip){halo(tip.x,tip.y,10+26*tip.u,lc,.6+.4*tip.u);g.fillStyle='#ffffff';star4(tip.x,tip.y,3+6*tip.u,T*8)}scParts(c)}}};

/* ===== EXE.count: Count Carmine blinks behind the hero in a cloud of bats, lifts them by the collar and bites; blood streams from the hero into him
   while they turn pale and his aura pulses; then he throws the body across the hall: it hits the floor, slides and lies still, and he flicks his cape and bows. 4.8 s ===== */
EXE.count=c=>{
 const hx=P.x,hy=P.y,y1=P.on?P.y:scFloor(P.x,P.y),td=hx<WW/2?1:-1,bx=clamp(hx-td*15,24,WW-24),by=y1-46,f0=P.f;
 const lx=clamp(hx+td*270,50,WW-50),kx=clamp(lx+td*46,40,WW-40),ko={rot:-PI/2,y:20,limp:1,shut:1,pal:1,nb:1,f:td};
 const st={ba:1,lean:0,bow:0,aura:0,fl:-1,pool:0,arm:0};let hp={x:hx,y:hy},tp=0,gt=0,rt=0;
 const neck=()=>({x:hp.x+td*1.6,y:hp.y-42}),mouth=()=>{const a=td*st.lean,dx=td*5,dy=-19;return{x:B.x+dx*Math.cos(a)-dy*Math.sin(a),y:B.y-20+dx*Math.sin(a)+dy*Math.cos(a)}};
 const hero=(x,y,o)=>{hp={x,y};return scHero(x,y,o)};
 const kick=(k)=>{const s=Math.sin(T*15)*k,s2=Math.sin(T*15+2)*k;return[-.15+.5*s,.35+.4*Math.max(0,s),.2-.5*s2,.45+.4*Math.max(0,s2)]};
 const beats=[
  [0,()=>{SCN.z=1.16;SCN.fx=(hx+B.x)/2;SCN.fy=y1-50;for(let i=0;i<10;i++)scPart(c,{k:'bat',x:B.x+(rnd()-.5)*30,y:B.y-20+(rnd()-.5)*40,vx:(bx-B.x)*1.6+(rnd()-.5)*160,vy:-60+(rnd()-.5)*160,l:.55+rnd()*.2,va:0})}],
  [0,.4,u=>{st.ba=1-ease(u);hero(hx,hy,{f:f0,ang:lerp(-.3,1.1,ease(u)),lean:.3*u,limp:.35*u,legs:[-.5*u,1*u,.5*u,1.1*u],air:hy<y1-2?1:0})}],
  [.4,.6,u=>{if(u<.05){B.x=bx;B.y=by;B.f=td;spark(bx,by-20,'#ff2846',12);for(let i=0;i<6;i++)scPart(c,{k:'bat',x:bx+(rnd()-.5)*50,y:by-20+(rnd()-.5)*50,vx:(rnd()-.5)*120,vy:-40-rnd()*80,l:.4,va:0})}st.ba=ease(u);SCN.fx=hx;SCN.fy=y1-60}],
  [.6,()=>{sfx('exe_grab',{x:hx});st.arm=1;SCN.z=1.3}],
  [.6,.95,u=>{const e=eOut(u);B.y=by-8*e;hero(hx-td*3*e,lerp(hy,y1-30,e),{f:td,ang:.9+Math.sin(T*16)*.5,lean:-.1,limp:.3,legs:kick(1),back:[-1,-44]})}],
  [.95,1.12,u=>{st.lean=.42*ease(u);hero(hx-td*3,y1-30,{f:td,ang:.9+Math.sin(T*16)*.5,lean:-.12,limp:.3,legs:kick(1),back:[-1,-44]})}],
  [1.1,()=>{const n=neck();sfx('exe_bite',{x:n.x});impact(n.x,n.y,'#ff2846',1);spark(n.x,n.y,'#ff2846',12);scBlood(c,n.x,n.y,8,td*40);flash=Math.max(flash,.12);hurtV=.5;shake=Math.max(shake,6);SCN.z=1.45;SCN.fx=n.x;SCN.fy=n.y+8}],
  [1.14,()=>sfx('exe_drain',{x:hx})],
  [1.12,2.7,u=>{const k=Math.max(0,1-u*1.7),pa=ease(u);B.y=by-8+Math.sin(T*3)*1.5;
   hero(hx-td*3,y1-30,{f:td,ang:lerp(.9+Math.sin(T*16)*.5*k,1.45,clamp(u*1.6,0,1)),lean:-.12+.1*pa,limp:lerp(.3,1,clamp(u*1.7,0,1)),legs:kick(k),back:u<.55?[-1,-44]:undefined,pal:pa,shut:u>.72?1:0});
   st.aura=.5+.5*Math.sin(SCN.t*14);if(SCN.t-rt>.45){rt=SCN.t;ring(B.x,B.y-20,70+50*u,'#ff2846');halo(B.x,B.y-20,40,'#ff2846',.8)}
   if(SCN.t-tp>.03){tp=SCN.t;const m=mouth();for(let i=0;i<2;i++){const sx=hp.x+td*(rnd()*10-5),sy=hp.y-8-rnd()*40,side=rnd()<.5?-1:1;
     scPart(c,{k:'stream',x0:sx,y0:sy,x1:m.x,y1:m.y,qx:(sx+m.x)/2+td*side*(18+rnd()*22),qy:(sy+m.y)/2-10-rnd()*20,x:sx,y:sy,s:2.6+rnd()*1.6,c:rnd()<.5?'#ff2846':'#c4142e',l:.32+rnd()*.12,va:0})}
    if(rnd()<.35){const n=neck();scPart(c,{k:'drop',x:n.x-td*2,y:n.y+4,vx:(rnd()-.5)*30,vy:20,s:3+rnd()*1.5,c:'#c4142e',l:1.6})}st.pool=Math.min(1,st.pool+.012)}}],
  [2.7,3.0,u=>{const e=ease(u);st.lean=lerp(.42,-.3,e);st.aura*=.96;SCN.z=1.12;SCN.fx=(hx+lx)/2;SCN.fy=y1-80;st.arm=1-e;
   hero(hx-td*(3+14*e),y1-30-30*e,{f:td,rot:-.7*e,limp:1,pal:1,shut:1,ang:1.45})}],
  [3.0,()=>{sfx('exe_throw',{x:hx});st.lean=.3;shake=Math.max(shake,8);st.arm=0;for(let i=0;i<5;i++)scPart(c,{k:'bat',x:B.x,y:B.y-30,vx:td*(140+rnd()*160),vy:-60-rnd()*100,l:.6,va:0})}],
  [3.0,3.5,u=>{const x=lerp(hx-td*17,lx,u),y=lerp(y1-60,y1,u)-110*4*u*(1-u),r=lerp(-.7,-PI/2-TAU,u);
   hero(x,y+20*clamp((u-.75)/.25,0,1),{f:td,rot:r,limp:1,pal:1,shut:1,ang:1.45,air:1});st.lean*=.95;if(SCN.t-gt>.03){gt=SCN.t;scGhost(c,.15)}}],
  [3.5,()=>{sfx('exe_body',{x:lx});shake=Math.max(shake,16);debris(lx,y1,'#6a5a50',14);for(let i=0;i<6;i++)scPart(c,{k:'dust',x:lx+(rnd()-.5)*40,y:y1-6,vx:(rnd()-.5)*120,vy:-20-rnd()*30,s:10+rnd()*8,c:'#b8ae9c',l:1});scBlood(c,lx,y1-12,6,td*60)}],
  [3.5,3.68,u=>hero(lx,y1+20-10*Math.sin(PI*u),{f:td,rot:-PI/2-.18*Math.sin(PI*u),limp:1,pal:1,shut:1,ang:1.45})],
  [3.68,4.15,u=>{const x=lerp(lx,kx,eOut(u));hero(x,y1+20,{f:td,rot:-PI/2,limp:1,pal:1,shut:1,ang:1.45});if(u<.8&&rnd()<.5)scPart(c,{k:'dust',x:x-td*14,y:y1-4,vx:-td*30,vy:-15,s:8,c:'#b8ae9c',l:.7})}],
  [3.5,3.8,u=>{st.lean=lerp(.3,0,ease(u))}],
  [3.8,4.1,u=>{st.fl=u}],
  [4.08,()=>{sfx('exe_bow',{x:B.x});st.fl=-1;SCN.z=1.2;SCN.fx=(B.x+kx)/2;SCN.fy=y1-50}],
  [4.08,4.65,u=>{st.bow=.5*(u<.3?ease(u/.3):u<.7?1:1-ease((u-.7)/.3))}]];
 return{d:4.8,beats,ko,kx,
  go(){B.scGone=1;B.s='scx';B.hf=0;B.cg=null;B.guard=0;B.combo=0},
  last(){B.x=bx;B.y=by;B.f=td},
  tick(dt){scTick(c,dt)},
  bk(){
   if(st.pool>0){g.fillStyle='rgba(150,14,34,.75)';g.beginPath();g.ellipse(hx-td*2,y1+1,4+16*st.pool,1.5+2.5*st.pool,0,0,TAU);g.fill()}
   if(st.ba>0){g.save();g.globalAlpha*=st.ba;
    if(st.aura>0)halo(B.x,B.y-20,46+22*st.aura,'#ff2846',.35+.35*st.aura);
    g.translate(B.x,B.y+34);g.rotate(B.f*st.bow);g.translate(-B.x,-(B.y+34));g.translate(B.x,B.y-20);g.rotate(B.f*st.lean);g.translate(-B.x,-(B.y-20));
    drawB();g.restore()}
   if(st.fl>=0){g.save();g.globalAlpha*=Math.sin(PI*st.fl);crescent(B.x,B.y-6,44,B.f>0?PI*.7+st.fl*2.4:PI*.3-st.fl*2.4,B.f>0?PI*.7+st.fl*2.4+1.6:PI*.3-st.fl*2.4-1.6,'#c4142e',.6,.4);g.restore()}
   scGhosts(c,'#ff2846')},
  fr(){
   if(st.arm>0&&st.ba>0){const a=td*st.lean,sx=B.x+td*7*Math.cos(a)-(-30+20)*Math.sin(a)*0,sy=B.y-30,n=neck(),hx2=lerp(sx,n.x-td*1,st.arm),hy2=lerp(sy+14,n.y+2,st.arm);
    g.lineCap='round';g.strokeStyle='#12060c';g.lineWidth=6.6;g.beginPath();g.moveTo(sx,sy);g.lineTo(hx2,hy2);g.stroke();g.strokeStyle='#7a1030';g.lineWidth=4.4;g.stroke();
    g.fillStyle='#f4f0f4';g.strokeStyle='#12060c';g.lineWidth=1.1;circ(hx2,hy2,3);g.fill();g.stroke()}
   scParts(c)}}};

/* ===== EXE.gen, every mini boss without its own execution yet: it closes in, winds up, and one heavy blow throws the hero down. 3 s ===== */
EXE.gen=c=>{
 const o=c.o,hx=P.x,hy=P.y,y1=P.on?P.y:scFloor(P.x,P.y),sd=o.x>=hx?1:-1,bx=clamp(hx+sd*(c.hw+22),30,WW-30),kd=-sd,kx=clamp(hx+kd*48,24,WW-24),f=sd,ox=o.x;
 const ko={rot:-PI/2,y:20,limp:1,shut:1,pal:.35,nb:1,f};let hit=-1,tp={x:hx,y:hy};
 const kneel=(u,o2)=>Object.assign({f,ang:lerp(-.3,1.35,ease(u)),lean:.28*ease(u),limp:.25*u,legs:[-1.15*u,1.55*u,.45*u,2.1*u],pal:.1*u},o2);
 const beats=[
  [0,()=>{o.inv=0;o.f=-sd;o.s='run';o.af=0;SCN.z=1.18;SCN.fx=(hx+bx)/2;SCN.fy=y1-50}],
  [0,.45,u=>{scHero(hx,lerp(hy,y1,ease(u)),kneel(u));o.x=lerp(ox,bx,ease(u));o.y=y1}],
  [.45,()=>{o.s='wind';o.tel='r';SCN.z=1.32}],
  [.45,1.15,u=>{scHero(hx,y1,kneel(1,{lean:lerp(.28,-.12,ease(u))}))}],
  [1.15,()=>{hit=SCN.t;o.s='idle';o.af=.15;sfx('exe_throw',{x:hx});flash=Math.max(flash,.3);shake=Math.max(shake,20);hurtV=.6;
   const y=y1-34;impact(hx,y,'#ff4d6d',1);for(let i=0;i<3;i++){const a=-.8+i*.55+(rnd()-.5)*.3;streak(hx-Math.cos(a)*34,y-Math.sin(a)*34,hx+Math.cos(a)*34,y+Math.sin(a)*34,'#ff2846',6,.32)}
   spark(hx,y,'#ff4d6d',14);scBlood(c,hx,y,12,kd*90)}],
  [1.15,1.3,u=>{o.af=.15*(1-u)}],
  [1.15,1.75,u=>{const e=eOut(u);scHero(hx+kd*48*e,y1-24*Math.sin(PI*Math.min(1,u*1.1))+20*ease(u),{f,rot:-PI/2*ease(Math.min(1,u*1.2)),limp:1,pal:.2,ang:1.4,air:u<.9?1:0});tp={x:hx+kd*48*e,y:y1}}],
  [1.75,()=>{sfx('exe_body',{x:kx});shake=Math.max(shake,10);debris(kx,y1,'#6a5a50',10);for(let i=0;i<4;i++)scPart(c,{k:'dust',x:kx+(rnd()-.5)*30,y:y1-6,vx:(rnd()-.5)*90,vy:-20,s:9,c:'#b8ae9c',l:.9})}],
  [1.75,3,u=>{scHero(kx,y1+20,{f,rot:-PI/2,limp:1,shut:u>.25?1:0,pal:lerp(.2,.35,u),ang:1.4})}],
  [2.05,()=>{o.s='roar';sfx('exe_bow',{x:o.x});SCN.z=1.2;SCN.fx=(kx+bx)/2}],
  [2.75,()=>{o.s='idle'}]];
 return{d:3,beats,ko,kx,
  last(){o.inv=0;o.x=bx;o.y=y1;o.f=-sd;o.s='idle';o.af=0},
  tick(dt){scTick(c,dt)},
  bk(){if(hit>=0){const u=clamp((SCN.t-hit)/1.2,0,1);g.fillStyle='rgba(150,14,34,'+(.7*Math.min(1,u*3)).toFixed(2)+')';g.beginPath();g.ellipse(kx,y1+1,4+14*ease(u),1.5+2*ease(u),0,0,TAU);g.fill()}
   else if(o.s==='wind'){const pu=.6+.4*Math.sin(T*24);halo(o.x,o.y-40*c.ps,40*c.ps,'#ff3830',.5*pu)}},
  fr(){scParts(c)}}};
