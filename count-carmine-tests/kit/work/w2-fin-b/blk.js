/* ===== the finishers of the bow (FIN[3] "Constellation"), the daggers (FIN[4] "Shadow Star") and bare fists (FIN.fists "Return to Sender", both
   daggers thrown). First the helpers they share: named points of the boss's body, and its picture moved, turned about a pivot, squashed, mirrored
   and tinted, with those points following it ===== */
/* points of the body in its own units (x toward its front, y up negative, feet at y=ft): heart (the core, the ruby), head, chin, the bow's weak spots */
function fbMap(c){
 if(c.fbM)return c.fbM;let m;
 if(c.cnt)m={ft:34,heart:[0,-31.6],head:[0,-45],chin:[2,-37],spots:[[-19,-52],[4.5,-44],[18,-51],[10,-18],[-48,6],[-31,18]]};
 else if(c.t==='golem')m={ft:0,heart:[1,-26],head:[1,-47],chin:[1,-41],spots:[[-17,-36],[-5,-28],[17,-36],[6.5,-34]],
  cr:[[[-17,-39],[-17,-33]],[[-10,-36],[-4,-28],[-8,-20]],[[17,-39],[17,-33]],[[8,-38],[5,-30]]],core:c.o.ph>=2?'#ff8a3a':'#5ae8e0'};
 else{const wd=ES[c.t]&&ES[c.t].wide,tl=wd?4:0,w2=wd?12.5:9.5,orb=c.t==='archmage'||c.t==='necro';
  m={ft:0,tl,orb:orb?(c.t==='necro'?'#7dff9b':'#b08aff'):'',heart:[1,-26-tl],head:[1,-43.5-tl],chin:[2,-37-tl],belly:[1,-19],
   spots:[orb?[36,-20-tl]:[8,-24-tl],[3.6,-9],[-w2+3.4,-32-tl],[2,-37-tl]]}}
 return c.fbM=m}
/* which way the body's front points on screen: a mini's sprite is drawn unflipped, the Count's picture already holds his facing. tr.m=-1 mirrors */
const fbF=(c,tr)=>(c.cnt?c.f:c.pf)*(tr&&tr.m||1);
/* the world point of body point p while the picture moves by tr {dx,dy, rot (+ tips it forward), sx,sy (squash), pv (the pivot, default the feet), m} */
function fbPt(c,p,tr){
 tr=tr||{};const F=fbF(c,tr),ps=c.ps,pv=tr.pv||[0,fbMap(c).ft],lx=(p[0]-pv[0])*F*ps*(tr.sx||1),ly=(p[1]-pv[1])*ps*(tr.sy||1),r=(tr.rot||0)*F,ca=Math.cos(r),sa=Math.sin(r);
 return{x:c.px+(tr.dx||0)+pv[0]*F*ps+lx*ca-ly*sa,y:c.py+(tr.dy||0)+pv[1]*ps+lx*sa+ly*ca}}
/* draw in body units through tr (fn gets the facing) */
function fbIn(c,tr,fn){
 tr=tr||{};const F=fbF(c,tr),ps=c.ps,pv=tr.pv||[0,fbMap(c).ft];
 g.save();g.translate(c.px+(tr.dx||0)+pv[0]*F*ps,c.py+(tr.dy||0)+pv[1]*ps);if(tr.rot)g.rotate(tr.rot*F);if(tr.sx||tr.sy)g.scale(tr.sx||1,tr.sy||1);g.scale(F*ps,ps);g.translate(-pv[0],-pv[1]);
 try{fn(F)}finally{g.restore()}}
/* a tinted copy of a picture, made once: 'grey' (stone: no colour, a cold grey over it) or a flat colour (a flash) */
function fbTint(p,k){
 const id='fb_'+k;if(p[id])return p[id];const cv=document.createElement('canvas');cv.width=p.cv.width;cv.height=p.cv.height;const x=cv.getContext('2d');x.drawImage(p.cv,0,0);
 if(k==='grey'){x.globalCompositeOperation='saturation';x.fillStyle='#808080';x.fillRect(0,0,cv.width,cv.height);x.globalCompositeOperation='source-atop';x.fillStyle='rgba(118,124,134,.45)';x.fillRect(0,0,cv.width,cv.height)}
 else{x.globalCompositeOperation='source-atop';x.fillStyle=k;x.fillRect(0,0,cv.width,cv.height)}
 x.globalCompositeOperation='destination-in';x.drawImage(p.cv,0,0);
 return p[id]={cv,ox:p.ox,oy:p.oy,w:p.w,h:p.h}}
/* the boss's picture through tr, faded to tr.a, washed grey by tr.gr, flashed white by tr.wh (0..1); tr.pic: another picture of it */
function fbPic(c,tr){
 const a=tr.a===undefined?1:tr.a;if(!(a>0))return;const p=tr.pic||scSnap(c);
 fbIn(c,tr,()=>{if(c.cnt&&c.f<0)g.scale(-1,1);const al=g.globalAlpha,A=al*Math.min(1,a),d=q=>g.drawImage(q.cv,q.ox,q.oy,q.w,q.h);
  g.globalAlpha=A;d(p);if(tr.gr>0){g.globalAlpha=A*Math.min(1,tr.gr);d(fbTint(p,'grey'))}if(tr.wh>0){g.globalAlpha=A*Math.min(1,tr.wh);d(fbTint(p,'#ffffff'))}g.globalAlpha=al})}
/* another picture of the Count (s: one of his states, e.g. 'wind' with the rapier forward), drawn once off screen like scSnap's */
function fbSnapB(c,s){
 const id='fbB_'+s;if(c[id])return c[id];const ox=-62,oy=-70,w=124,h=102,q=Math.max(1,S),cv=document.createElement('canvas');cv.width=Math.round(w*q);cv.height=Math.round(h*q);
 const x=cv.getContext('2d'),o0=g,k=[B.s,B.hf,B.ph,B.guard,B.x,B.y,drawB.gh,B.stuck];
 g=x;try{x.setTransform(q,0,0,q,-ox*q,-oy*q);B.s=s;B.hf=0;B.ph=1;B.guard=0;B.x=0;B.y=0;drawB.gh=1;B.stuck=0;drawB()}
 finally{g=o0;[B.s,B.hf,B.ph,B.guard,B.x,B.y,drawB.gh,B.stuck]=k}
 return c[id]={cv,ox,oy,w,h}}
/* the hero's feet now (the pose a scene gave) */
const fbHp=()=>({x:P.x+(PZ&&PZ.x||0),y:P.y+(PZ&&PZ.y||0),f:PZ&&PZ.f||P.f});
/* an arrow stuck in something: its tip at x,y pointing along a, s its size */
function fbArrow(x,y,a,s){
 const ca=Math.cos(a),sa=Math.sin(a),L=16*s,tx=x-ca*L,ty=y-sa*L;g.lineCap='round';
 g.strokeStyle=OL;g.lineWidth=3.2*s;g.beginPath();g.moveTo(x,y);g.lineTo(tx,ty);g.stroke();g.strokeStyle='#d9b27a';g.lineWidth=1.6*s;g.stroke();
 g.fillStyle='#9dff7a';g.strokeStyle=OL;g.lineWidth=.8;for(const k of [-1,1]){g.beginPath();g.moveTo(tx+ca*5*s,ty+sa*5*s);g.lineTo(tx-ca*1*s-sa*k*4*s,ty-sa*1*s+ca*k*4*s);g.lineTo(tx-ca*2*s,ty-sa*2*s);g.closePath();g.fill();g.stroke()}}
/* a reticle: a ring closing from r0 to r1 and a twinkling star */
function fbRet(x,y,u,r0,r1,col,a){
 const al=g.globalAlpha;g.globalAlpha=al*a;g.strokeStyle=col;g.lineWidth=1.5;circ(x,y,lerp(r0,r1,eOut(u)));g.stroke();
 g.fillStyle=col;star4(x,y,3*(.75+.25*Math.sin(T*14+x)),T*2);g.globalAlpha=al}
/* a line of light from a to b drawn in up to u (0..1), w wide with a white core */
function fbLine(a,b,u,col,w,al){
 if(!(u>0)||!(al>0))return;const x=lerp(a.x,b.x,Math.min(1,u)),y=lerp(a.y,b.y,Math.min(1,u)),A=g.globalAlpha;g.lineCap='round';
 g.globalAlpha=A*al*.85;g.strokeStyle=col;g.lineWidth=w;g.beginPath();g.moveTo(a.x,a.y);g.lineTo(x,y);g.stroke();
 g.globalAlpha=A*al;g.strokeStyle='#ffffff';g.lineWidth=Math.max(.8,w*.4);g.stroke();g.globalAlpha=A}

/* ===== FIN[3], the bow: "multiple shots into the weak spots". Reticles snap onto four weak spots (six stars of a bat on the Count), the hero backflips
   and looses one arrow into each from the air (the Count parries the first two), lands on one knee while thin lines of light join the arrows into a
   constellation that closes on the heart, and one big arrow strikes its centre. A human sinks to its knees, the golem turns to a grey statue, and the
   Count's bat of stars lifts off him and flies away while he greys and fades. 3.4 s (the Count 4 s) ===== */
FIN[3]=c=>{
 const m=fbMap(c),cnt=c.cnt,gol=c.t==='golem',X=c.x,Yb=c.y,LC='#9dff7a',ue=c.hw+190;
 let f=c.hx<X?1:-1;if(X-f*ue<30||X-f*ue>WW-30)f=-f;   /* the mirror rule: the landing spot must be on the floor of the screen */
 const xe=clamp(X-f*ue,30,WW-30),xs=xe+f*40,xa=xe+f*8,N=m.spots.length,dl=cnt?2:0,NS=N+dl,T0=.88,DS=.12,tL=cnt?1.75:1.35,tP=cnt?2.3:1.9,tE=tP+.15,d=cnt?4:3.4;
 const tk=k=>T0+k*DS,bt={dx:0,dy:0,rot:0,sy:1,gr:0,wh:0,a:1},hit=[],arr=[],props=[],sh=[];
 let jolt=0,jd=0,pay=-1,lift=-1,fig=null,fall=null,orbOut=0;
 const tgt=k=>fbPt(c,k<0?m.heart:m.spots[k],bt);
 const air=t=>t>=.55&&t<tL+.15;
 /* the bow hand and the angle to a point, from the hero's pose (the shoulder is at 3.9,-38.6; kneeling it sits about 9 lower) */
 const sho=(x,y,kn)=>({x:x+f*3.9,y:y-38.6+(kn?9:0)});
 const aim=(s,p)=>clamp(Math.atan2(p.y-s.y,(p.x-s.x)*f),-1.3,1.3);
 const bow=()=>{const h=fbHp(),s=sho(h.x,h.y,PZ&&PZ.fbK),a=PZ&&PZ.ang||0;return{x:s.x+f*Math.cos(a)*15,y:s.y+Math.sin(a)*15,a}};
 /* where the hero is and how they stand at time t */
 const pose=t=>{
  let x=xs,y=Yb,o;
  if(t<.55){const p=sho(x,y),a=aim(p,tgt(-1))*Math.min(1,t/.3);o={ang:a,off:0,lean:0,legs:[-.15,.15,.2,.1]}}
  else if(t<.85){const u=(t-.55)/.3;x=lerp(xs,xa,eOut(u));y=Yb-70*Math.sin(u*PI/2);o={ang:.9,off:0,lean:-.1,rot:-TAU*ease(u),air:1,legs:[-.9,1.4,.3,1.3]}}
  else if(t<tL){x=xa;y=Yb-lerp(70,cnt?50:58,(t-.85)/(tL-.85));const p=sho(x,y);let k=Math.floor((t-T0)/DS);k=clamp(k,0,NS-1);const tq=t-tk(k),q=Math.min(NS-1,k+(tq>.1?1:0));
   const a=aim(p,q<dl?fbPt(c,[24,-37],bt):tgt(q-dl));o={ang:a-(tq>.06&&tq<.14?.16*(1-(tq-.06)/.08):0),off:tq>=0&&tq<.06?12*ease(tq/.06):0,lean:-.16,air:1,legs:[-.95,1.2,.75,.9]}}
  else if(t<tL+.15){const u=(t-tL)/.15;x=lerp(xa,xe,eOut(u));y=Yb-(cnt?50:58)*(1-ease(u));o={ang:.4,off:0,lean:.1,air:u<.7?1:0,legs:u<.5?[-.95,1.2,.75,.9]:[-1.2,1.5,.5,2.2],fbK:u>=.5?1:0}}
  else{x=xe;const p=sho(x,y,1),a=aim(p,tgt(-1));
   if(t<tP)o={ang:a,off:15.6*ease(clamp((t-tL-.15)/(tP-tL-.25),0,1)),lean:0,legs:[-1.2,1.5,.5,2.2],fbK:1};
   else if(t<tE)o={ang:a-.3,off:0,lean:-.06,legs:[-1.2,1.5,.5,2.2],fbK:1};
   else{const u=ease(clamp((t-tE-.15)/.3,0,1)),L0=[-1.2,1.5,.5,2.2],L1=[-.15,.15,.2,.1];o={ang:lerp(a-.3,.9,ease(clamp((t-tE)/.5,0,1))),off:0,lean:-.06*(1-u),legs:L0.map((v,i)=>lerp(v,L1[i],u)),fbK:u<.5?1:0}}}
  scHero(x,y,Object.assign({f},o))};
 /* one shot: loosed at tk+.06, it lands .04 later */
 const loose=k=>()=>{const b=bow(),p=k<dl?fbPt(c,[24,-37],bt):tgt(k-dl);streak(b.x,b.y,p.x,p.y,LC,3,.14);streak(b.x,b.y,p.x,p.y,'#ffffff',1.5,.1);sfx('fin_bow_loose',{x:b.x,p:1+k*.03});
  sh[k]={x:b.x,y:b.y}};
 const land=k=>()=>{const s=sh[k]||bow(),a0=k<dl?[24,-37]:m.spots[k-dl],p=fbPt(c,a0,bt),a=Math.atan2(p.y-s.y,p.x-s.x);
  if(k<dl){impact(p.x,p.y,'#ffffff',1,a);impact(p.x,p.y,'#ff2d55',0,a+PI/2);spark(p.x,p.y,'#ffffff',8);sfx('fin_bow_deflect',{x:p.x,p:1+k*.08});
   props.push({x:p.x,y:p.y,vx:-Math.cos(a)*120+(rnd()-.5)*60,vy:-260-rnd()*80,a,va:14*(k?1:-1),l:.4,m:.4});return}
  const j=k-dl;hit[j]=SCN.t;arr.push({p:a0,a:a-bt.rot*fbF(c),s:1});jolt=.06;jd=Math.cos(a)>0?1:-1;bt.wh=1;shake=Math.max(shake,3);
  spark(p.x,p.y,'#ffffff',4);spark(p.x,p.y,LC,4);sfx('fin_bow_hit',{x:p.x,p:1+j*.05});
  if(m.orb&&j===0){spark(p.x,p.y,m.orb,10);spark(p.x,p.y,'#ffffff',6);orbOut=SCN.t}};
 const beats=[[0,()=>{sfx('fin_start',{x:X});SCN.z=1.1}]];
 for(let j=0;j<N;j++){const tm=cnt?.15+j*.07:.15+j*.1;beats.push([tm,()=>{hit[j]=hit[j]||-1;sh['m'+j]=SCN.t;sfx('fin_bow_mark',{x:X,p:1+j*.09})}])}
 beats.push([.55,()=>{sfx('fin_bow_flip',{x:xs});const h=fbHp();for(let i=0;i<5;i++)scPart(c,{k:'dust',x:h.x+(rnd()-.5)*16,y:Yb-4,vx:(rnd()-.5)*90,vy:-10-rnd()*20,s:9+rnd()*6,c:'#c8bca8',l:.6})}]);
 for(let k=0;k<NS;k++)beats.push([tk(k)+.06,loose(k)],[tk(k)+.1,land(k)]);
 beats.push([tL+.1,()=>{sfx('fin_bow_land',{x:xe});spark(xe,Yb-2,'#c8bca8',4);for(let i=0;i<4;i++)scPart(c,{k:'dust',x:xe+f*(4+rnd()*10),y:Yb-3,vx:f*(30+rnd()*50),vy:-8,s:8+rnd()*5,c:'#c8bca8',l:.5})}],
  [tL+.15,()=>{sfx('fin_bow_charge',{x:xe});SCN.fx=tgt(-1).x;SCN.fy=tgt(-1).y}],
  [tL+.15,tP,u=>{SCN.z=1.1+.12*ease(u)}],
  [tP-.1,()=>sfx('fin_bow_lock',{x:X})],
  [tP,()=>{pay=SCN.t;const b=bow(),p=tgt(-1),a=Math.atan2(p.y-b.y,p.x-b.x);
   streak(b.x,b.y,p.x+Math.cos(a)*40,p.y+Math.sin(a)*40,LC,7,.3);streak(b.x,b.y,p.x+Math.cos(a)*40,p.y+Math.sin(a)*40,'#ffffff',3,.3);
   impact(p.x,p.y,'#ffffff',1,a);impact(p.x,p.y,LC,1,a+PI/2);spark(p.x,p.y,LC,14);spark(p.x,p.y,'#ffffff',10);
   arr.push({p:m.heart,a:a-bt.rot*fbF(c),s:1.4});sh.pa={x0:b.x,y0:b.y,a};bt.wh=1;
   for(let j=0;j<N;j++){const q=tgt(j);ring(q.x,q.y,18,LC)}
   if(cnt){ring(p.x,p.y,120,LC);ring(p.x,p.y,80,'#ff2846')}else ring(p.x,p.y,70,LC);
   flash=Math.max(flash,cnt?.35:.3);shake=Math.max(shake,12);sfx('fin_bow_pierce',{x:X})}]);
 if(cnt)beats.push(
  [2.45,()=>{lift=SCN.t;fig={p:m.spots.map(s=>fbPt(c,s,bt)),h:fbPt(c,m.heart,bt)};let cx=0,cy=0;for(const q of fig.p){cx+=q.x;cy+=q.y}fig.cx=cx/N;fig.cy=cy/N;
   fig.tx=fig.cx-f*70;fig.ty=Math.min(camY,0)-40;sfx('fin_bow_count_lift',{x:X})}],
  [2.45,3.4,u=>{SCN.fy=tgt(-1).y-50*ease(u);SCN.z=lerp(1.22,1.1,ease(u))}],
  [2.5,2.9,u=>{bt.gr=.85*ease(u)}],[2.9,3.5,u=>{bt.a=1-u}],
  [3.35,()=>{sfx('fin_bow_count_away',{x:X});flash=Math.max(flash,.1)}],
  [3.4,()=>{fall=arr.map(q=>{const p=fbPt(c,q.p,bt);return{x:p.x,y:p.y,a:q.a+bt.rot*fbF(c),s:q.s,vx:(rnd()-.5)*40,vy:-40,va:(rnd()-.5)*6}});arr.length=0}],
  [3.65,()=>sfx('fin_end')]);
 else if(gol)beats.push([tP,tP+.3,u=>{bt.core=u}],[tE,tE+.65,u=>{bt.gr=.75*ease(u)}],[tE+.1,()=>sfx('fin_bow_stone',{x:X})],[2.7,3.05,u=>{bt.a=1-u}],[3.05,()=>sfx('fin_end')]);
 else beats.push([2.1,2.35,u=>{bt.sy=1-.28*ease(u)}],[2.3,()=>{sfx('fin_bow_kneel',{x:X});shake=Math.max(shake,6);for(let i=0;i<4;i++)scPart(c,{k:'dust',x:X+(rnd()-.5)*c.hw*1.6,y:Yb-4,vx:(rnd()-.5)*80,vy:-10,s:10+rnd()*6,c:'#c8bca8',l:.6})}],
  [2.35,2.55,u=>{bt.rot=.25*ease(u)}],[2.7,3.05,u=>{bt.a=1-u}],[3.05,()=>sfx('fin_end')]);
 /* the stars: a mark (reticle), then a white star once its arrow is in; their lines draw in as the arrows land */
 const stars=t=>{
  const lf=1-clamp((t-(tE+.05))/.4,0,1),pu=t>tP-.4&&t<tP?.85+.15*Math.sin(t*40):1,P0=m.spots.map((s,j)=>tgt(j)),H=tgt(-1);
  if(fig&&lift>=0)return;
  /* the lines: each to the last star as its arrow lands, the closing one in the still beat, then every star to the heart */
  const tc=tL+.15,th=tc+.15;
  for(let j=1;j<N;j++)if(hit[j]>0)fbLine(P0[j-1],P0[j],(t-hit[j])/.08,LC,1.5,.85*pu*lf);
  if(t>tc)fbLine(P0[N-1],P0[0],(t-tc)/.1,LC,1.5,.85*pu*lf);
  if(t>th)for(let j=0;j<N;j++)fbLine(P0[j],H,(t-th-j*.02)/.15,LC,1.2,.7*pu*lf);
  for(let j=0;j<N;j++){const q=P0[j],mt=sh['m'+j];if(mt===undefined)continue;
   if(hit[j]>0){const s=lerp(5,2,1-lf),gl=t-hit[j]<.15?1.5:1;halo(q.x,q.y,12*gl*Math.max(.4,lf),LC,.8*Math.max(.3,lf));g.fillStyle='#ffffff';g.globalAlpha=Math.max(.3,lf);star4(q.x,q.y,s*gl,T*1.5+j);g.globalAlpha=1}
   else fbRet(q.x,q.y,clamp((t-mt)/.1,0,1),11,6,LC,1)}
  /* the heart: dim, then it closes white and green in the still beat */
  if(sh.m0!==undefined&&t<tE+.4){const u=clamp((t-th-.05)/.2,0,1),a=t>tP?lf:1;fbRet(H.x,H.y,u,14,8,u>0?'#ffffff':LC,(u>0?.95:.4)*a);if(u>0)halo(H.x,H.y,14,LC,.5*a)}};
 return{d,beats,
  go(){P.x=xe;P.y=Yb;P.on=true;P.vy=0;P.dash=0;P.f=f;SCN.fx=(X+xs)/2;SCN.fy=Yb-70;pose(0)},
  tick(dt){scTick(c,dt);const t=SCN.t;pose(t);jolt=Math.max(0,jolt-dt);bt.dx=jd*jolt/.06*2;bt.wh=Math.max(0,bt.wh-dt/.04);
   for(const q of props){q.vy+=700*dt;q.x+=q.vx*dt;q.y+=q.vy*dt;q.a+=q.va*dt;q.l-=dt}
   if(fall)for(const q of fall){if(q.y<Yb-2){q.vy+=800*dt;q.x+=q.vx*dt;q.y+=q.vy*dt;q.a+=q.va*dt}else{q.y=Yb-2;q.vy=0}}},
  bk(){const t=SCN.t;
   const pic=cnt&&t>tk(0)+.03&&t<tk(1)+.32?fbSnapB(c,'wind'):null;   /* the Count raises his rapier to parry the first two arrows */
   fbPic(c,Object.assign({},bt,{pic,dx:bt.dx+(t<T0?Math.sin(T*60)*.8:0)}));
   if(m.orb&&orbOut>0)fbIn(c,bt,()=>{g.globalAlpha=bt.a;g.fillStyle='#1a1424';circ(m.spots[0][0],m.spots[0][1],4.2);g.fill();g.globalAlpha=1});
   if(gol)fbIn(c,bt,()=>{g.globalAlpha=bt.a;g.lineCap='round';
    for(let j=0;j<N;j++)if(hit[j]>0){const cr=m.cr[j],u=clamp((t-hit[j])/.15,0,1)*(1-clamp(bt.gr/.75,0,1));if(!(u>0))continue;g.strokeStyle=m.core;g.globalAlpha=bt.a*u;g.lineWidth=2;g.beginPath();cr.forEach((v,i)=>g[i?'lineTo':'moveTo'](v[0],v[1]));g.stroke()}
    if(bt.core>0){g.globalAlpha=bt.a;g.fillStyle=mix(m.core,'#6c727a',bt.core);circ(m.heart[0],m.heart[1],4.6);g.fill()}g.globalAlpha=1});
   if(gol)for(let j=0;j<N;j++)if(hit[j]>0&&bt.gr<.5){const q=tgt(j);halo(q.x,q.y,10,m.core,.7*(1-bt.gr/.5))}
   g.globalAlpha=bt.a;for(const q of arr){const p=fbPt(c,q.p,bt);fbArrow(p.x+Math.cos(q.a+bt.rot*fbF(c))*4,p.y+Math.sin(q.a+bt.rot*fbF(c))*4,q.a+bt.rot*fbF(c),q.s)}g.globalAlpha=1;
   if(fall){const a=1-clamp((t-3.4)/.25,0,1);g.globalAlpha=a;for(const q of fall)fbArrow(q.x,q.y,q.a,q.s);g.globalAlpha=1}
   for(const q of props){g.globalAlpha=clamp(q.l/q.m,0,1);fbArrow(q.x,q.y,q.a,1);g.globalAlpha=1}},
  fr(){const t=SCN.t;scParts(c);stars(t);
   /* the charge: green and white light gathering at the bow and the arrow tip in the still beat */
   if(t>tL+.15&&t<tP){const b=bow(),u=clamp((t-tL-.15)/(tP-tL-.15),0,1),ca=Math.cos(b.a)*f,sa=Math.sin(b.a),tx=b.x+ca*14,ty=b.y+sa*14;
    halo(b.x,b.y,10+14*u,LC,.5+.4*u);halo(tx,ty,6+12*u,'#ffffff',.4+.5*u);g.fillStyle='#ffffff';star4(tx,ty,2+4*u,T*9)}
   if(pay>=0&&t-pay<.12){const q=sh.pa,u=(t-pay)/.12;g.globalAlpha=1-u;thrustFx(q.x0,q.y0,Math.cos(q.a),Math.sin(q.a),Math.hypot(tgt(-1).x-q.x0,tgt(-1).y-q.y0),LC,0);g.globalAlpha=1}
   /* the Count: the bat of stars lifts off him as one shape, beats its wings twice and flies off the top of the screen */
   if(fig&&lift>=0){const u=clamp((t-lift)/.95,0,1),e=ease(u),k=lerp(1,.12,e),cx=lerp(fig.cx,fig.tx,e),cy=lerp(fig.cy,fig.ty,e*e*(3-2*e)*1),fl=Math.sin((t-lift)*TAU*3)*10*(1-u*.5);
    if(u<1){const Q=fig.p.map((q,j)=>({x:cx+(q.x-fig.cx)*k,y:cy+(q.y-fig.cy)*k+(j===0||j===2?-fl:j>=4?fl*.6:0)*k})),Hq={x:cx+(fig.h.x-fig.cx)*k,y:cy+(fig.h.y-fig.cy)*k};
     for(let j=0;j<N;j++){fbLine(Q[j],Q[(j+1)%N],1,LC,1.5*Math.max(.5,k),.9);fbLine(Q[j],Hq,1,LC,1.1*Math.max(.5,k),.6)}
     for(const q of Q.concat([Hq])){halo(q.x,q.y,12*Math.max(.4,k),LC,.8);g.fillStyle='#ffffff';star4(q.x,q.y,5*Math.max(.5,k),T*2)}}
    else if(t-lift<1.05){halo(fig.tx,fig.ty+30,40,'#ffffff',1-(t-lift-.95)/.1)}}}}};
/* ===== FIN[4], the daggers: "you tp back and forth delivering multiple stabs". The hero vanishes in purple smoke and blinks eight times across the
   boss, stabbing at every stop while it turns one beat too late to look; each blink leaves a purple line, and the lines weave an eight-point star.
   The hero poises above it, drops down its far side slashing an X, the lines snap into its heart and it drops in a heap like a puppet with cut
   strings (the golem slumps onto its knuckles with purple smoke in its cracks; the Count blinks away twice, is followed down his own red streak,
   and unravels into bats). 3.3 s (the Count 4 s) ===== */
FIN[4]=c=>{
 const m=fbMap(c),cnt=c.cnt,gol=c.t==='golem',X=c.x,Yb=c.y,PC='#c58bff',ue=c.hw+30;
 let f=c.hx<X?1:-1;if(X+f*ue<30||X+f*ue>WW-30)f=-f;   /* the mirror rule: the end mark is on the far side, inside the island */
 const xe=clamp(X+f*ue,30,WW-30),R=cnt?72:gol?70:Math.max(55,.75*c.h),TA=[.3,.54,.76,.96,1.14,1.3,1.45,1.59],TV=.08,tPo=1.75,tX=1.95,tL=2.05,d=cnt?4:3.3;
 const bt={dx:0,dy:0,rot:0,sy:1,m:1,gr:0,wh:0,a:1},st=[],ln=[],bats=[],glow=[];
 let jolt=0,jd=0,snap=-1,fl=0,cg=-1,gone=0,lastSt=-1;
 const H=()=>fbPt(c,m.heart,bt);
 /* station k about the heart at angle 200 + 135k degrees (x toward the far side), so every blink crosses the boss; never below the floor */
 const sta=k=>{const h=H(),a=(200+135*k)*PI/180;let x=h.x+f*Math.cos(a)*R,y=h.y+Math.sin(a)*R;y=Math.min(y,Yb-30);return{x:clamp(x,14,WW-14),y}};
 const hero=(t)=>{
  if(t<.2){const u=clamp(t/.12,0,1);scHero(c.hx,Yb,{f,ang:1.3,off:0,lean:.18*u,sy:1-.14*u,legs:[-1.05,1.45,.95,1.55],back:[-6,-24]});return}
  if(t<tPo){let k=-1;for(let i=0;i<8;i++)if(t>=TA[i]&&t<TA[i]+TV)k=i;
   if(k<0||!st[k]){scHero(c.hx,Yb,{a:0});return}
   const s=st[k],h=H(),hf=h.x>=s.x?1:-1,rt=clamp(Math.atan2(h.y-s.y,Math.abs(h.x-s.x)),-1.2,1.2),gr=s.y>=Yb-31,u=(t-TA[k])/TV;
   scHero(s.x,s.y+30,{f:hf,rot:rt,ang:u<.3?-.14:.12,off:20*Math.sin(Math.min(1,u*1.6)*PI),lean:.1,back:[-8,-46],air:gr?0:1,legs:gr?[-.8,.55,.85,.7]:[-.95,1.2,.75,.9]});return}
  const tp=fbPt(c,m.head,{}),py=Math.min(tp.y-34,Yb-60),px=X+f*c.hw*.6;
  if(t<tX){const u=clamp((t-tPo)/.05,0,1);scHero(px,py,{f:-f,a:u,air:1,sy:.88,rot:.4,ang:-1.6,back:[-2,-60],legs:[-.9,1.4,.3,1.3]});return}
  if(t<tL){const u=(t-tX)/(tL-tX);scHero(px,lerp(py,Yb,u*u),{f:-f,air:1,rot:.4*(1-u),ang:lerp(-1.6,1,eOut(u)),back:[lerp(-2,10,u),lerp(-60,-30,u)],legs:[-.95,1.2,.75,.9]});return}
  if(t<tL+.06){const u=(t-tL)/.06;scHero(lerp(px,xe,eOut(u)),Yb,{f:-f,ang:1,sy:.85,lean:.2,legs:[-1.05,1.45,.95,1.55]});return}
  const u=ease(clamp((t-2.2)/.4,0,1));scHero(xe,Yb,{f:-f,ang:lerp(1,1.3,clamp((t-tL-.06)/.1,0,1)),sy:lerp(.85,1,u),lean:lerp(.2,.04,u),legs:[lerp(-1.05,-.15,u),lerp(1.45,.15,u),lerp(.95,.2,u),lerp(1.55,.1,u)]})};
 const stab=k=>()=>{const s=st[k]=sta(k),h=H(),dx=s.x-h.x,dy=s.y-h.y,dd=Math.hypot(dx,dy)||1,r=Math.min(dd,c.hw*.75),p={x:h.x+dx/dd*r,y:h.y+dy/dd*r},a=Math.atan2(-dy,-dx);
  impact(p.x,p.y,PC,0,a,.8);impact(p.x,p.y,'#ffffff',0,a+.3,.6);spark(p.x,p.y,'#ffffff',2);spark(p.x,p.y,PC,3);jolt=.05;jd=dx>0?-1:1;bt.wh=.6;shake=Math.max(shake,2);
  sfx('fin_dag_blink',{x:s.x,p:1+k*.04});sfx('fin_dag_stab',{x:p.x,p:1+k*.04});
  if(k>0){ln.push({a:k-1,b:k,t:SCN.t});const q=st[k-1];streak(q.x,q.y,s.x,s.y,PC,5,.15)}
  if(gol)glow[k%4]=Math.max(glow[k%4]||0,.01);
  if(cnt&&k>=4)for(let i=0;i<2;i++)scPart(c,{k:'bat',x:p.x,y:p.y,vx:(rnd()-.5)*200,vy:-80-rnd()*100,l:.9,va:0});
  lastSt=k};
 /* it turns to look where the hero was, one beat late */
 const look=k=>()=>{const s=st[k];if(!s)return;const w=s.x>=X?1:-1,F0=fbF(c,{});bt.m=w*F0};
 const beats=[[0,()=>{sfx('fin_start',{x:X});SCN.z=1.14}],
  [.2,()=>{const p={x:c.hx+f*2,y:Yb-30};spark(p.x,p.y,PC,12);ring(p.x,p.y,30,PC);sfx('fin_dag_vanish',{x:p.x});
   for(let i=0;i<6;i++)scPart(c,{k:'dust',x:p.x+(rnd()-.5)*20,y:p.y+(rnd()-.5)*36,vx:(rnd()-.5)*60,vy:-10-rnd()*20,s:12+rnd()*8,c:'#3c1e5a',l:.7})}]];
 TA.forEach((t0,k)=>{beats.push([t0,stab(k)],[t0+TV+.06,look(k)]);
  if(cnt&&(k===1||k===3))beats.push([t0-.12,()=>{fl=SCN.t;for(let i=0;i<6;i++)scPart(c,{k:'bat',x:H().x+(rnd()-.5)*30,y:H().y+(rnd()-.5)*40,vx:(rnd()-.5)*260,vy:-60-rnd()*120,l:.7,va:0});sfx('fin_dag_count_blink',{x:X})}],
   [t0-.06,()=>{const a=H(),nx=k===1?f*60:0,w=nx-bt.dx;bt.dx=nx;const b=H();streak(a.x,a.y,b.x,b.y,'#ff2d55',6,.35);ln.push({red:1,p:a,q:b,t:SCN.t});if(Math.abs(w)<1)return}])});
 beats.push([TA[7]+TV,()=>{ln.push({a:7,b:0,t:SCN.t});streak(st[7].x,st[7].y,st[0].x,st[0].y,PC,5,.15)}],
  [tPo,()=>{sfx('fin_dag_poise',{x:X})}],[tPo,tX,u=>{SCN.z=1.14+.1*ease(u)}],
  [tX+.02,()=>{snap=SCN.t;const h=H();impact(h.x,h.y,'#ffffff',1,.78,1.3);impact(h.x,h.y,PC,1,-.78,1.3);ring(h.x,h.y,90,PC);spark(h.x,h.y,'#ffffff',16);spark(h.x,h.y,PC,10);
   streak(h.x-40,h.y-40,h.x+40,h.y+40,'#ffffff',6,.25);streak(h.x+40,h.y-40,h.x-40,h.y+40,PC,6,.25);flash=Math.max(flash,cnt?.3:.25);shake=Math.max(shake,12);sfx('fin_dag_cross',{x:X});if(gol)cg=SCN.t}]);
 if(cnt)beats.push([2.1,()=>{sfx('fin_dag_count_bats',{x:X});const P0=st.filter(Boolean);for(let i=0;i<16;i++){const s=P0[i%P0.length],h=H(),p={x:lerp(h.x,s.x,.35),y:lerp(h.y,s.y,.35)},a=Math.atan2(p.y-h.y,p.x-h.x)+(rnd()-.5)*.8,v=120+rnd()*160;
   bats.push({x:p.x,y:p.y,vx:Math.cos(a)*v,vy:Math.sin(a)*v-40,pop:2.6+rnd()*.3,a:rnd()*TAU})}}],[2.1,2.6,u=>{bt.a=1-u}],[3.65,()=>sfx('fin_end')]);
 else if(gol)beats.push([2.2,2.9,u=>{bt.pv=[13,0];bt.rot=.38*ease(u);bt.dy=6*ease(u)}],[2.3,()=>sfx('fin_dag_slump',{x:X})],[2.9,()=>{shake=Math.max(shake,8);debris(X,Yb,'#8a9098',8)}],
  ...[0,1,2,3].map(i=>[2.25+i*.15,()=>{const q=fbPt(c,m.spots[i],bt);for(let j=0;j<2;j++)scPart(c,{k:'dust',x:q.x,y:q.y,vx:(rnd()-.5)*40,vy:-30-rnd()*30,s:12+rnd()*6,c:'#5a3a8a',l:.9})}]),
  [2.75,3,u=>{bt.a=1-u}],[3,()=>sfx('fin_end')]);
 else beats.push([2.1,2.32,u=>{bt.sy=1-.65*ease(u);bt.rot=.25*ease(u)}],[2.32,2.5,u=>{bt.sy=.35+.05*Math.sin(u*PI)}],
  [2.2,()=>{sfx('fin_dag_drop',{x:X});debris(X,Yb,th.dirt[0],8);ring(X,Yb-4,50,'#5a3a8a');shake=Math.max(shake,6)}],[2.6,2.95,u=>{bt.a=1-u}],[2.95,()=>sfx('fin_end')]);
 return{d,beats,
  go(){P.x=xe;P.y=Yb;P.on=true;P.vy=0;P.dash=0;P.f=-f;SCN.fx=X;SCN.fy=H().y+20;hero(0)},
  tick(dt){const t=SCN.t;scTick(c,dt);hero(t);jolt=Math.max(0,jolt-dt);bt.wh=Math.max(0,bt.wh-dt/.04);
   for(const q of glow.keys())if(glow[q]>0)glow[q]=Math.min(1,glow[q]+dt*4);
   for(const b of bats){b.x+=b.vx*dt;b.y+=b.vy*dt;b.vx*=Math.pow(.5,dt);b.vy-=40*dt;b.a+=dt}
   for(const b of bats)if(t>=b.pop&&!b.dn){b.dn=1;spark(b.x,b.y,'#ff2846',3)}},
  bk(){const t=SCN.t,fk=cnt&&fl>0&&t-fl<.08;
   const tr=Object.assign({},bt,{dx:bt.dx+jd*jolt/.05*2,a:bt.a*(fk?.2+Math.abs(Math.sin(T*30))*.3:1)});
   fbPic(c,tr);
   if(gol)fbIn(c,tr,()=>{g.lineCap='round';g.lineJoin='round';const al=g.globalAlpha;
    glow.forEach((v,i)=>{if(!(v>0))return;const cr=m.cr[i];g.globalAlpha=al*tr.a*v;g.strokeStyle=PC;g.lineWidth=2.4;g.beginPath();cr.forEach((p,j)=>g[j?'lineTo':'moveTo'](p[0],p[1]));g.stroke();g.strokeStyle='#ffffff';g.lineWidth=.8;g.stroke()});
    if(cg>0){const u=t-cg,cl=u<.3?(Math.floor(u/.05)%2?PC:m.core):'#6c727a';g.globalAlpha=al*tr.a;g.fillStyle=cl;circ(m.heart[0],m.heart[1],4.6);g.fill()}g.globalAlpha=al})},
  fr(){const t=SCN.t;scParts(c);
   /* the star of blink lines: drawn in over .05 s, glowing brighter in the poise, then their ends whip into the heart and they vanish */
   const h=H(),po=t>=tPo&&snap<0,w=po?3.5:2.5,pu=po?.8+.2*Math.sin(t*TAU*6):1,su=snap>=0?clamp((t-snap)/.15,0,1):0;
   if(su<1)for(const l of ln){let a=l.red?l.p:st[l.a],b=l.red?l.q:st[l.b];if(!a||!b)continue;
    if(su>0){const e=eOut(su);a={x:lerp(a.x,h.x,e),y:lerp(a.y,h.y,e)};b={x:lerp(b.x,h.x,e),y:lerp(b.y,h.y,e)}}
    if(l.red){fbLine(a,b,(t-l.t)/.05,'#ff2d55',3,1-clamp((t-l.t-.3)/.3,0,1));continue}
    fbLine(a,b,(t-l.t)/.05,PC,w,pu)}
   if(t>=tPo&&t<tX+.05){const p=fbHp();halo(p.x,p.y-34,30,PC,.7)}
   for(const b of bats)if(!b.dn){g.save();g.translate(b.x,b.y);g.scale(b.vx<0?-.8:.8,.8);dBat({a:T*40+b.a*9,hf:0});g.restore()}}}};

/* a thrown dagger, drawn as the game draws one stuck in a foe: its blade from x,y along a, s its size */
function fbDag(x,y,a,s){g.save();g.translate(x,y);g.rotate(a);g.scale(s,s);g.fillStyle='#e8f0ff';g.fillRect(0,-1.2,9,2.4);g.fillStyle='#caa24a';g.fillRect(8,-3,2,6);g.fillStyle='#3a2414';g.fillRect(10,-1.5,6,3);g.restore()}
/* takes both thrown daggers away from wherever they are (stuck in a foe or the Count, carried by a thief, on the floor, in flight, also the flights
   a scene holds aside) as recall() does, and gives back where they were */
function fbTake(){
 const at=[];for(const o of enemies.concat(B?[B]:[])){for(let i=0;i<(o.stuck||0)+(o.loot||0);i++)at.push({x:o.x,y:cy(o),o});o.stuck=0;o.loot=0}
 for(const d of drops)at.push({x:d.x,y:d.y-4,a:-.2});drops=[];
 for(const k of knives)if(k.dag)at.push({x:k.x,y:k.y,a:Math.atan2(k.vy||0,k.vx||1)});knives=knives.filter(k=>!k.dag);
 if(SCN&&SCN.keep){for(const k of SCN.keep.knives)if(k.dag)at.push({x:k.x,y:k.y,a:Math.atan2(k.vy||0,k.vx||1)});SCN.keep.knives=SCN.keep.knives.filter(k=>!k.dag)}
 P.dgt=0;return at}

/* ===== FIN.fists, bare fists (both daggers thrown): "Return to Sender". Inside its guard, six punches march the boss back across the floor; a
   crouch with a glowing fist, then an uppercut launches it straight off the top of the screen and tears the thrown daggers free. The hero turns
   his back, catches both daggers as they fall, and the boss crashes down flat behind him with stars circling its head. The golem's head is
   punched off instead: it rolls to the hero's feet and the headless body topples backwards. The Count is launched into the dark of the vault and
   never comes back: only his empty cape drifts down. The daggers come back to the hero's hand when the scene plays or is skipped by Enter (their
   records are cleared as recall() does); with noScene() nothing changes. 3.4 s (the golem 3.5 s, the Count 4 s) ===== */
FIN.fists=c=>{
 const m=fbMap(c),cnt=c.cnt,gol=c.t==='golem',X=c.x,Yb=c.y,o=c.o,LT='#f4f0ff',HV='#ffd9a0';
 let f=c.hx<X?1:-1;if(X-f*(c.hw+20)<30||X-f*(c.hw+20)>WW-30)f=-f;
 const xs=clamp(X-f*(c.hw+20),30,WW-30),per=gol?3:9,room=f>0?WW-30-(X+c.hw+40):X-c.hw-40-30,mar=clamp(Math.min(per*6,room),0,per*6),sp=mar/6;
 const turn=!gol&&!cnt,xe=xs+f*(mar-12),fe=turn?-f:f,L=Math.max(0,c.hw-8),d=gol?3.5:cnt?4:3.4,tU=1.53,tO=1.65;
 /* the punches: time, hand (h front, b back), kind, target of the fist (hero units) */
 const PU=[[.15,'h','jab',[24,-46]],[.3,'h','jab',[24,-46]],[.45,'b','jab',[26,-44]],[.66,'h','body',[22,-28]],[.84,'b','body',[22,-28]],[1.02,'b','over',[24,-44]]];
 const GH=[11,-42],GB=[6,-46],bt={dx:0,dy:0,rot:0,sy:1,a:1},dag=[];
 /* the boss's stuck daggers are drawn by the scene (they tear free at the uppercut), so its picture is taken without them */
 const nst=o.stuck||0;{const k=o.stuck;o.stuck=0;if(!cnt&&o.sv)o.sv.t=-9;try{scSnap(c)}finally{o.stuck=k}}
 const HC=[.5,-46.5];   /* the golem's head block: the cut-off strip above its jaw is drawn and turned about it */
 let first=1,up=-1,taken=0,loose=[],head=null,body=null,cape=null,starT=-1,dust=0;
 const shv=t=>{let s=0;for(const p of PU)s+=sp*ease(clamp((t-p[0]-.05)/.1,0,1));return s};
 const fist=(t,k)=>{let r=k==='h'?GH:GB;for(const p of PU){if(p[1]!==k)continue;const u=t-p[0];
   if(p[2]==='over'&&u>-.08&&u<0)r=[lerp(r[0],2,ease((u+.08)/.08)),lerp(r[1],-56,ease((u+.08)/.08))];
   else if(u>=0&&u<.05){const a=p[2]==='over'?[2,-56]:r;r=[lerp(a[0],p[3][0],eOut(u/.05)),lerp(a[1],p[3][1],eOut(u/.05))]}
   else if(u>=.05&&u<.13)r=[lerp(p[3][0],r[0],ease((u-.05)/.08)),lerp(p[3][1],r[1],ease((u-.05)/.08))]}return r};
 const hero=t=>{const x0=xs+f*shv(t-.04);
  if(t<1.2){const ov=t>.94&&t<1.15?-5*Math.sin(clamp((t-.94)/.2,0,1)*PI):0;scHero(x0,Yb+ov-1.5*Math.abs(Math.sin(T*12)),{f,hand:fist(t,'h'),back:fist(t,'b'),lean:.1,legs:[-.6,.3,.5,.6],nw:1});return}
  if(t<1.5){const u=ease(clamp((t-1.2)/.12,0,1));scHero(x0,Yb,{f,hand:[lerp(11,10,u),lerp(-42,-48,u)],back:[lerp(6,4,u),lerp(-46,-14,u)],lean:lerp(.1,-.05,u),sy:lerp(1,.82,u),legs:[-1.05,1.45,.95,1.55],nw:1});return}
  if(t<1.7){const u=clamp((t-1.5)/.12,0,1),e=eOut(u),x=x0+f*L*eOut(clamp((t-1.5)/.03,0,1)),y=t<tO?-30*e:-30*(1-ease((t-tO)/.05));
   scHero(x,Yb+y,{f,hand:[lerp(10,4,e),lerp(-48,-30,e)],back:[lerp(4,16,e),lerp(-14,-72,e)],rot:-.15,sy:lerp(.82,1.1,e),lean:-.05,air:y<-2?1:0,legs:y<-2?[-.6,.4,.3,.5]:[-1.05,1.45,.95,1.55],nw:1});return}
  const xm=x0+f*L,u=ease(clamp((t-1.85)/.35,0,1)),ff=turn&&t>=1.85?-f:f,dn=1-ease(clamp((t-1.7)/.1,0,1)),cu=t>=2.25&&t<2.5?Math.sin(clamp((t-2.25)/.25,0,1)*PI):0;
  scHero(lerp(xm,xe,turn||!gol?u:ease(clamp((t-1.85)/.35,0,1))),Yb,{f:ff,sy:lerp(1,.9,dn),hand:[lerp(10,12,cu),lerp(-40,-56,cu)],back:[0,-28],nw:P.dg>0?0:1,ang:P.dg>0?lerp(-.3,1.3,clamp((t-2.45)/.1,0,1)):-.3,
   lean:t>1.85&&t<2.6?(turn?-.12:-.08):0,rot:turn&&t>1.85&&t<2.6?-.1:0,legs:[-.15,.15,.2,.1]})};
 const punch=p=>()=>{const hp=fbHp(),q=p[3],x=hp.x+f*q[0],y=hp.y+q[1],hv=p[2]!=='jab',a=f>0?0:PI;
  impact(x,y,hv?HV:LT,0,a,.9);if(gol)debris(x,y,'#8a9098',3);else ring(x,y,22,'#ffffff');shake=Math.max(shake,p[2]==='over'?5:3);
  bt.hit=SCN.t;bt.kd=p[2]==='body'?1:-1;sfx('fin_fist_'+p[2],{x});const fx=fbPt(c,[0,m.ft],bt);for(let i=0;i<2;i++)scPart(c,{k:'dust',x:fx.x+(rnd()-.5)*c.hw,y:Yb-4,vx:f*(20+rnd()*40),vy:-8,s:8+rnd()*5,c:'#c8bca8',l:.45})};
 /* the uppercut: the daggers tear free (from the boss, the floor, the air) and fly up on arcs that come down into the hero's hand */
 const upper=()=>{up=SCN.t;const ch=fbPt(c,gol?[1,-41]:m.chin,bt);impact(ch.x,ch.y,HV,1,-1.57,1.4);impact(ch.x,ch.y,'#ffffff',1,0,1);ring(ch.x,ch.y,60,'#ffffff');spark(ch.x,ch.y,HV,12);spark(ch.x,ch.y,'#ffffff',8);
  streak(ch.x,ch.y,ch.x,Math.min(camY,0)-20,HV,6,.35);flash=Math.max(flash,.3);shake=Math.max(shake,14);sfx(gol?'fin_fist_pop':'fin_fist_upper',{x:ch.x});
  const at=loose.slice(),sb=fbPt(c,[0,-20],bt);loose=[];for(let i=0;i<nst&&at.length<2;i++)at.unshift({x:sb.x,y:sb.y});while(at.length<2)at.push({x:ch.x,y:ch.y});
  at.slice(0,2).forEach((q,i)=>dag.push({x0:q.x,y0:q.y,t0:SCN.t+.02,t1:2.3+i*.1,a:rnd()*TAU,sp:(i?-1:1)*12}));
  if(gol){const jw=fbPt(c,[0,-41],{});const pcs=scCut(c,[{x:jw.x,y:jw.y,a:0}]);for(const p of pcs){if(p.cy<-41)head={p,x:0,y:0,vy:0,a:0,t:SCN.t,ph:0};else body=p}
   if(head){const w=fbPt(c,HC,bt);head.x=w.x;head.y=w.y}}};
 const catchD=i=>()=>{if(i)fbTake();P.dg=i+1;const h=fbHp(),x=h.x+h.f*12,y=h.y-56;spark(x,y,'#c58bff',6);sfx('fin_fist_catch',{x,p:1+i*.1})};
 const beats=[[0,()=>{sfx('fin_start',{x:X});SCN.z=1.18}],[.05,()=>sfx('fin_fist_ready',{x:xs})]];
 for(const p of PU)beats.push([p[0]+.05,punch(p)]);
 beats.push([1.2,()=>{sfx('fin_fist_charge',{x:xs});ring(fbHp().x,Yb-2,30,'#c8bca8')}],[1.2,1.5,u=>{SCN.z=1.18+.04*ease(u)}],[tU,upper],
  [1.7,2.2,u=>{SCN.z=lerp(1.22,1.12,ease(u));if(!cnt)SCN.fy=lerp(Yb-50,Yb-90,ease(u))}],[2.3,catchD(0)],[2.4,catchD(1)]);
 if(!gol&&!cnt)beats.push([2,()=>{starT=SCN.t;sfx('fin_fist_twinkle',{x:X})}],
  [2.45,()=>{const x=fbPt(c,[0,m.ft],bt).x;shake=Math.max(shake,16);blast(x,70,HV,Yb);debris(x,Yb,th.dirt[0],20);cracks.push({x,y:Yb,l:2,big:1});ring(x,Yb-6,120,'#ffffff');sfx('fin_fist_crash',{x})}],
  [2.75,3.05,u=>{bt.a=1-u}],[3.05,()=>sfx('fin_end')]);
 else if(gol)beats.push([2.5,()=>{sfx('fin_fist_head_roll',{x:X})}],[2.6,2.95,u=>{bt.rot=-1.45*u*u}],
  [2.95,()=>{const x=fbPt(c,[-13,-30],Object.assign({},bt,{pv:[-13,0]})).x;shake=Math.max(shake,16);debris(x,Yb,'#8a9098',16);spark(x,Yb-6,'#ffffff',8);ring(x,Yb-6,110,'#ffffff');cracks.push({x,y:Yb,l:2,big:1});sfx('fin_fist_golem_fall',{x});bt.dark=1}],
  [2.95,3.2,u=>{bt.a=1-u}],[3.15,()=>sfx('fin_end')]);
 else beats.push([2.45,()=>{sfx('fin_fist_count_vault',{x:X});for(let i=0;i<8;i++)scPart(c,{k:i%2?'dust':'chunk',x:X+(rnd()-.5)*120,y:Math.min(camY,0)+10+rnd()*30,vx:(rnd()-.5)*30,vy:40+rnd()*60,s:i%2?10:2+rnd()*2,c:'#8a8690',l:1.2})}],
  [2.55,()=>{const ln=fbPt(c,[-12,0],{});const pcs=scCut(c,[{x:ln.x,y:ln.y,a:PI/2}]);const bk=pcs.find(p=>p.cx*(c.f<0?-1:1)<-12)||pcs[0];
   const h=fbHp();cape={p:bk,x:h.x+fe*36,y0:Math.min(camY,0)-10,t:SCN.t};sfx('fin_fist_count_cape',{x:X})}],
  [3.3,()=>{if(!cape)return;for(let i=0;i<3;i++)scPart(c,{k:'bat',x:cape.x+(rnd()-.5)*30,y:Yb-10,vx:(rnd()-.5)*200,vy:-90-rnd()*80,l:1,va:0})}],[3.65,()=>sfx('fin_end')]);
 /* where the boss is: shoved by the punches, swaying, launched, falling back flat */
 const boss=t=>{bt.dx=f*shv(t);const hk=bt.hit!==undefined&&t-bt.hit<.1?Math.sin((t-bt.hit)/.1*PI):0;bt.rot=0;bt.dy=cnt?Math.sin(T*3)*2:0;bt.pv=null;
  if(t<1.2)bt.rot=hk*(bt.kd>0?.12:-.1);else if(t<tO)bt.rot=Math.sin(T*9)*.03;
  if(gol)return;
  if(t>=tO){const u=t-tO;if(cnt){bt.dy=-340*eOut(Math.min(1,u/.35));bt.rot=-.5*Math.min(1,u/.35);return}
   if(t<2.3){bt.dy=-1400*u;bt.rot=1.2*u;return}
   bt.pv=[0,-20];const v=clamp((t-2.3)/.15,0,1),ly=-(m.ft+20)*c.ps+9*c.ps;bt.rot=-PI/2;bt.dy=ly-1100*.15*(1-v)}};
 return{d,beats,
  /* the thrown daggers' records are cleared at once (as recall() does): the scene draws them where they were until the uppercut tears them free */
  go(){P.x=xe;P.y=Yb;P.on=true;P.vy=0;P.dash=0;P.f=fe;SCN.fx=(xs+X)/2;SCN.fy=Yb-50;loose=fbTake().filter(q=>q.o!==o);taken=1;P.dg=0;hero(0);boss(0)},
  /* skipped (Enter, or noScene() turned on during it): the daggers are back in hand all the same; noScene() from the start plays no scene (the old path) */
  last(){if(taken||!noScene()){fbTake();P.dg=2}},   /* taken: always, since go() ran */
  /* a dagger can still turn up after go(): the killing dagger itself is dropped by the loop that threw it, and flights are held aside on the first tick */
  tick(dt){const t=SCN.t;if(first){first=0;if(up<0)loose=loose.concat(fbTake().filter(q=>q.o!==o));else fbTake()}scTick(c,dt);hero(t);if(!gol||t<2.6)boss(t);if(!cnt&&!gol)SCN.fx=lerp(SCN.fx,(fbHp().x+X+bt.dx)/2,Math.min(1,dt*6));
   if(head){const h=head,u=t-h.t;if(u<.9){h.vy=-900;h.y+=h.vy*dt;h.x+=0}
    else if(t<2.5){h.x=lerp(X+bt.dx,fbHp().x,.45);h.y=Math.min(camY,0)-40+(t-2.3)*700}
    else{const v=clamp((t-2.5)/.35,0,1),x0=lerp(X+bt.dx,fbHp().x,.45),r=6*c.ps,x1=fbHp().x+f*(8+r);h.x=lerp(x0,x1,eOut(v));h.y=Yb-r-(v<.4?14*Math.sin(v/.4*PI):0);h.a=-f*(h.x-x0)/r}}
   if(cape){const u=clamp((t-cape.t)/.75,0,1);cape.y=lerp(cape.y0,Yb-1,u);cape.sw=Math.sin((t-cape.t)*TAU*1.2)*(1-u)}},
  bk(){const t=SCN.t;
   if(gol&&head){const p=body;fbIn(c,Object.assign({},bt,{pv:[-13,0]}),()=>{g.globalAlpha*=bt.a;g.save();g.translate(p.cx,p.cy);g.drawImage(p.cv,p.x0-p.cx,p.y0-p.cy,p.bw,p.bh);g.restore();
     const fl=bt.dark?0:Math.abs(Math.sin(T*25));g.fillStyle=bt.dark?'#6c727a':mix('#6c727a',m.core,fl);circ(m.heart[0],m.heart[1],4.6);g.fill()})}
   else if(!(cnt&&t>2.1))fbPic(c,bt);
   /* daggers still stuck in it until the uppercut */
   for(const q of loose)fbDag(q.x,q.y,q.a||0,1.2);
   if(up<0&&nst)fbIn(c,bt,()=>{for(let i=0;i<nst;i++)fbDag(cnt?-4+i*8:-3+i*7,cnt?-12:-27,-.9+i*.5,1/c.ps*1.2)});
   if(starT>=0&&t>2.5&&bt.a>0){const h=fbPt(c,[m.head[0]+8,m.head[1]],bt);g.globalAlpha=bt.a;g.fillStyle=HV;for(let i=0;i<3;i++){const a=t*3+i*2.09;star4(h.x+Math.cos(a)*16,h.y-6+Math.sin(a)*5,4.5,0)}g.globalAlpha=1}},
  fr(){const t=SCN.t;scParts(c);
   if(t>=1.2&&t<tU+.03){const h=fbHp(),u=clamp((t-1.2)/.3,0,1),x=h.x+f*(PZ&&PZ.back?PZ.back[0]:4),y=h.y+(PZ&&PZ.back?PZ.back[1]:-14)*(PZ&&PZ.sy||1);halo(x,y,10+10*u,HV,.9);g.fillStyle='#ffffff';star4(x,y,2+4*u,T*6)}
   for(const q of dag){if(t>=q.t1)continue;const u=clamp((t-q.t0)/(q.t1-q.t0),0,1);if(t<q.t0)continue;const h=fbHp(),x1=h.x+h.f*12,y1=h.y-56,ap=Yb-210,
    x=lerp(q.x0,x1,u),y=(1-u)*(1-u)*q.y0+2*u*(1-u)*(2*ap-(q.y0+y1)/2)+u*u*y1;fbDag(x,y,q.a+q.sp*(t-q.t0),1.3);if(Math.abs(u-.5)<.06){g.fillStyle='#ffffff';star4(x,y,5,T*4)}}
   if(starT>=0&&t-starT<.35){const x=X+bt.dx,y=Math.max(0,camY)+8,u=(t-starT)/.35;halo(x,y,18*(1-u),'#ffffff',1-u);g.fillStyle='#ffffff';g.globalAlpha=1-u;star4(x,y,6*(1-u*.5),T*3);g.globalAlpha=1}
   if(head){const h=head,p=h.p,F=fbF(c);g.save();g.translate(h.x,h.y);g.rotate(h.a);g.scale(F*c.ps,c.ps);g.globalAlpha*=bt.a;g.drawImage(p.cv,p.x0-HC[0],p.y0-HC[1],p.bw,p.bh);g.restore()}
   /* the empty cape: its bottom edge at cape.y, swinging as it falls, flattened once down */
   if(cape){const p=cape.p,u=clamp((t-cape.t)/.75,0,1),a=1-clamp((t-3.4)/.3,0,1);if(a>0){g.save();g.translate(cape.x+cape.sw*20,cape.y);g.rotate(cape.sw*.3);g.scale(1,u>=1?lerp(1,.3,clamp((t-cape.t-.75)/.12,0,1)):1);
    g.globalAlpha*=a;g.drawImage(p.cv,p.x0-p.cx-p.bw*0,-p.bh,p.bw,p.bh);g.restore()}}}}};

/* the sounds of these three finishers (recipe format: see the comment above SFX) */
sfxDef({
 fin_bow_mark:{w:'bow finisher: a reticle snaps onto a weak spot (a soft chime)',vr:[0,8],L:[{ring:'glass',f:1760,a:.002,d:.35,v:.24},{tone:'sine',f:1760,d:.18,c:3,v:.1}]},
 fin_bow_flip:{w:'bow finisher: the backflip (a cloth whip)',L:[{noise:'white',bp:[500,2400,700],q:1.2,a:.02,d:.2,c:1.6,v:.5},{noise:'pink',lp:900,a:.01,d:.08,v:.25}]},
 fin_bow_loose:{w:'bow finisher: an arrow loosed in the air (a twang)',vr:[.8,10],L:[{tone:'tri',f:[520,470],d:.2,c:3,v:.34},{noise:'white',bp:[3200,1600],q:2,d:.08,v:.3},{noise:'pink',lp:1000,d:.02,v:.25}]},
 fin_bow_hit:{w:'bow finisher: an arrow thocks into a weak spot',vr:[.8,10],L:[{tone:'sine',f:[260,110],d:.07,c:4,v:.55},{noise:'pink',bp:900,q:1.2,d:.04,v:.45},{ring:'wood',f:520,d:.12,v:.2}]},
 fin_bow_land:{w:'bow finisher: landing on one knee (a soft skid)',L:[{noise:'pink',bp:[900,450],q:1,a:.01,d:.22,c:1.5,v:.4},{tone:'sine',f:[110,60],d:.08,c:3,v:.3}]},
 fin_bow_charge:{w:'bow finisher: the big draw (a creaking string and a rising tone)',L:[{tone:'saw',f:[90,125],lp:1100,trem:[40,.5],a:.08,d:.4,c:1,v:.18},{tone:'sine',f:[440,880],a:.1,d:.4,c:1,v:.12},{noise:'white',bp:2000,q:6,a:.2,d:.4,c:1,v:.12}]},
 fin_bow_lock:{w:'bow finisher: the figure locks on the heart (a crisp click)',L:[{noise:'white',hp:4000,a:.001,d:.025,v:.4},{ring:'metal',f:2400,d:.09,v:.2}]},
 fin_bow_pierce:{w:'bow finisher: the last arrow strikes the heart (a bright snap, then a chord)',rv:.35,L:[{noise:'white',bp:[4000,1500],q:1.5,a:.001,d:.08,v:.5},{tone:'sine',f:[160,60],d:.18,c:3,v:.6},{ring:'bell',f:660,t:.04,d:1.2,v:.22},{tone:'tri',f:523,n:3,s:.05,ps:[0,4,7],t:.05,a:.02,d:.9,c:2,v:.12}]},
 fin_bow_kneel:{w:'bow finisher: the boss sinks to its knees (a soft thump)',L:[{tone:'sine',f:[90,45],d:.18,c:3,v:.55},{noise:'brown',lp:500,d:.12,v:.45}]},
 fin_bow_stone:{w:'bow finisher: the golem turns to stone (a low settling grind)',L:[{noise:'brown',lp:[600,200],trem:[18,.5],a:.05,d:.7,c:1.5,v:.55},{tone:'saw',f:[60,45],lp:300,d:.6,v:.15,x:.2}]},
 fin_bow_deflect:{w:'bow finisher: Count Carmine parries an arrow (a ringing parry)',L:[{ring:'metal',f:1100,a:.001,d:.6,v:.4},{noise:'white',hp:3500,d:.04,v:.3}]},
 fin_bow_count_lift:{w:'bow finisher: the bat of stars lifts off the Count (a shimmering wing beat)',rv:.4,L:[{noise:'white',bp:1800,q:2,trem:[6,.8],a:.3,d:.9,c:1,v:.3},{tone:'sine',f:[600,1400],vib:[6,.5],a:.3,d:.9,c:1,v:.1}]},
 fin_bow_count_away:{w:'bow finisher: the bat of stars flies away (a high glassy chime)',rv:.4,L:[{ring:'glass',f:2200,a:.002,d:1,v:.3},{tone:'sine',f:2640,d:.5,v:.08}]}
});
sfxDef({
 fin_dag_vanish:{w:'daggers finisher: the hero vanishes in purple smoke (a breathy, smoky pop)',L:[{noise:'pink',bp:[1800,500],q:1,a:.005,d:.25,c:1.6,v:.5},{tone:'sine',f:[500,150],d:.08,c:3,v:.3}]},
 fin_dag_blink:{w:'daggers finisher: each blink across the boss (a whoosh-pop)',vr:[.6,10],L:[{noise:'white',bp:[3000,900],q:1.4,a:.005,d:.09,c:1.8,v:.4},{tone:'sine',f:[900,300],d:.05,c:3,v:.18}]},
 fin_dag_stab:{w:'daggers finisher: each stab (a short slice tick)',vr:[.8,10],L:[{noise:'white',bp:[3600,5200],q:2.5,a:.002,d:.05,c:2,v:.45},{ring:'metal',f:2800,d:.06,v:.12}]},
 fin_dag_poise:{w:'daggers finisher: poised above the boss (a hush and a high whine)',L:[{noise:'white',hp:3000,a:.05,d:.3,c:1,v:.18},{tone:'sine',f:[2200,2900],vib:[9,.3],a:.06,d:.3,c:1,v:.08}]},
 fin_dag_cross:{w:'daggers finisher: the final X (two blades scissoring)',rv:.3,L:[{noise:'white',bp:[2200,5000],q:2,a:.002,d:.1,c:1.6,v:.42},{noise:'white',bp:[5000,2200],q:2,t:.06,a:.002,d:.1,c:1.6,v:.42},{ring:'metal',f:1500,t:.06,d:.5,v:.22},{tone:'sine',f:[140,55],t:.06,d:.16,c:3,v:.5}]},
 fin_dag_drop:{w:'daggers finisher: the boss drops in a heap (a limp, soft thud)',L:[{tone:'sine',f:[85,40],d:.2,c:3,v:.55},{noise:'pink',lp:[700,250],d:.18,v:.45},{noise:'brown',lp:300,t:.1,d:.12,v:.25}]},
 fin_dag_slump:{w:'daggers finisher: the golem slumps (a grinding sag and a hiss)',L:[{noise:'brown',lp:[500,180],trem:[16,.5],a:.05,d:.6,c:1.5,v:.55},{noise:'white',hp:3500,a:.1,t:.2,d:.5,c:1.3,v:.06},{tone:'sine',f:[70,40],t:.45,d:.2,c:3,v:.4}]},
 fin_dag_count_blink:{w:'daggers finisher: Count Carmine blinks away (his bat-flutter blink)',L:[{noise:'white',bp:1900,q:2,trem:[38,.9],a:.01,d:.2,c:1.5,v:.45},{tone:'sine',f:[1800,700],d:.12,c:2,v:.08}]},
 fin_dag_count_bats:{w:'daggers finisher: the Count unravels into bats (a fluttering rush)',rv:.3,L:[{noise:'white',bp:[1400,2600],q:1.5,trem:[30,.8],a:.05,d:.7,c:1.5,v:.65},{noise:'pink',lp:800,a:.02,d:.3,v:.2}]}
});
sfxDef({
 fin_fist_ready:{w:'fists finisher: squaring up (a knuckle crack)',L:[{noise:'white',bp:2500,q:3,a:.001,d:.025,n:3,s:.045,fa:.8,v:.4},{tone:'sine',f:[900,600],d:.02,n:3,s:.045,v:.1}]},
 fin_fist_jab:{w:'fists finisher: a jab lands (a quick smack)',vr:[1,10],L:[{noise:'pink',bp:1800,q:1,a:.001,d:.05,c:3,v:.55},{tone:'sine',f:[220,90],d:.06,c:3,v:.45}]},
 fin_fist_body:{w:'fists finisher: a body blow (a deep thud)',vr:[1,10],L:[{tone:'sine',f:[120,45],d:.14,c:3,v:.7},{noise:'pink',lp:[900,300],d:.1,v:.5}]},
 fin_fist_over:{w:'fists finisher: the overhand (a heavier smack)',L:[{noise:'pink',bp:1400,q:1,a:.001,d:.08,c:2.5,v:.6},{tone:'sine',f:[170,60],d:.12,c:3,v:.6,x:.2}]},
 fin_fist_charge:{w:'fists finisher: winding up the uppercut (a spring winding)',L:[{tone:'square',f:[180,420],lp:1500,trem:[28,.6],a:.03,d:.3,c:1,v:.14},{noise:'white',bp:[800,2400],q:3,a:.05,d:.3,c:1,v:.18}]},
 fin_fist_upper:{w:'fists finisher: the uppercut launches the boss (a cracking whump and a rising whistle)',rv:.3,L:[{tone:'sine',f:[150,45],d:.22,c:3,v:.6,x:.3},{noise:'pink',lp:[3000,400],a:.001,d:.16,v:.5},{tone:'sine',f:[700,2400],t:.06,a:.05,d:.55,c:1.4,v:.12}]},
 fin_fist_twinkle:{w:'fists finisher: the boss vanishes off the top of the screen (a small ding)',L:[{ring:'bell',f:2093,a:.002,d:.5,v:.22}]},
 fin_fist_catch:{w:'fists finisher: catching a dagger (a bright metal click into a palm)',L:[{ring:'metal',f:2100,a:.001,d:.18,v:.28},{noise:'pink',bp:1200,d:.03,v:.3}]},
 fin_fist_crash:{w:'fists finisher: the boss crashes down behind the hero (a body slam with a bounce)',rv:.25,L:[{tone:'sine',f:[110,38],d:.3,c:3,v:.5,x:.3},{noise:'brown',lp:[1200,200],d:.3,v:.42},{tone:'sine',f:[90,45],t:.16,d:.12,c:3,v:.35}]},
 fin_fist_pop:{w:'fists finisher: the golem\'s head is punched off (a stone cork popping)',rv:.25,L:[{tone:'sine',f:[300,900],d:.06,c:3,v:.45},{noise:'pink',bp:900,q:1.5,a:.001,d:.08,v:.55},{tone:'sine',f:[130,50],d:.16,c:3,v:.55}]},
 fin_fist_head_roll:{w:'fists finisher: the golem\'s head rolls to the hero\'s feet (a grinding roll)',L:[{noise:'brown',lp:[800,300],trem:[14,.7],a:.02,d:.4,c:1.3,v:.55},{tone:'sine',f:[90,50],d:.12,c:3,v:.45}]},
 fin_fist_golem_fall:{w:'fists finisher: the headless golem falls (a heavy crash)',rv:.35,L:[{tone:'sine',f:[80,30],d:.45,c:2.5,v:.45,x:.35},{noise:'brown',lp:[1500,200],d:.5,v:.35},{noise:'white',bp:2500,q:1,d:.1,v:.25}]},
 fin_fist_count_vault:{w:'fists finisher: the Count hits the vault far above (a distant stone thud)',rv:.6,L:[{tone:'sine',f:[70,40],d:.3,c:3,v:.5},{noise:'brown',lp:400,d:.4,v:.4}]},
 fin_fist_count_cape:{w:'fists finisher: his empty cape drifts down (a soft cloth flutter)',L:[{noise:'pink',bp:1100,q:1.2,trem:[9,.7],a:.1,d:.7,c:1,v:.6}]}
});
