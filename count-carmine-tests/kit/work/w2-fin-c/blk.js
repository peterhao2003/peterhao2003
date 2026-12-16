/* ===== the hero's finishers with Carmine's rapier (FIN[5], "Touche") and the trident (FIN[6], "Stormfall"), their helpers and sounds (prefix fc).
   The boss is drawn from one still picture that faces the hero (c.pf), by fcPic: it can turn about any point, squash, take a tint or a disc of colour,
   and have a round hole cut clean through it (the background shows through, a thin crimson rim). fcPt gives the world place of a point of that picture
   after the same moves, so effects ride the body. fcW gives the world place of a point on the hero's weapon for a pose (drawP's own maths) ===== */
/* the boss's still picture, facing +x: a mini boss drawn once in its idle state (not mid-roll or mid-swing); the Count drawn once off screen in state
   st ('scx' standing, 'fl1' his rapier raised before his face: the salute). Taller than the engine's own, so the raised blade fits */
function fcSnap(c,st){
 const o=c.o,q=Math.max(1,S),cv=document.createElement('canvas');
 if(c.cnt){const ox=-64,oy=-96,w=128,h=132,x=cv.getContext('2d'),o0=g,k=[B.s,B.hf,B.ph,B.guard,B.x,B.y,B.f,drawB.gh];cv.width=Math.round(w*q);cv.height=Math.round(h*q);
  g=x;try{x.setTransform(q,0,0,q,-ox*q,-oy*q);B.s=st||'scx';B.hf=0;B.ph=1;B.guard=0;B.x=0;B.y=0;B.f=1;drawB.gh=1;drawB()}
  finally{g=o0;[B.s,B.hf,B.ph,B.guard,B.x,B.y,B.f,drawB.gh]=k}
  return{cv,ox,oy,w,h}}
 const k=[o.s,o.hf,o.af,o.guard,o.roll];
 try{o.s='idle';o.hf=0;o.af=0;o.guard=0;o.roll=0;if(o.sv)o.sv.t=-9;const sp=eSprite(o);cv.width=sp.c.width;cv.height=sp.c.height;cv.getContext('2d').drawImage(sp.c,0,0)}
 finally{[o.s,o.hf,o.af,o.guard,o.roll]=k;if(o.sv)o.sv.t=-9}
 return{cv,ox:-EX,oy:-EY,w:EW,h:EH}}
/* the scene's setup shared by both weapons: which way the hero faces the boss (f), the picture and its origin, the body points in picture units */
function fcSet(c,f,st){
 const tl=ES[c.t]&&ES[c.t].wide?4:0;c.pf=-f;c.fcFt=c.cnt?34:0;c.fcF=f;
 if(c.cnt){c.ps=1;c.px=B.x;c.py=B.y;c.fcPic=fcSnap(c,st);c.pic=c.fcPic}else{c.fcPic=c.pic=fcSnap(c)}
 /* tg: the heart, the golem's core or the Count's ruby; cr: the crown of the head; ff, bh: the front foot and the back heel */
 c.fcB=c.cnt?{tg:[0,-31.6],cr:[0,-58],ff:[8,34],bh:[-6,34],bt:[[0,-16],[0,-9.5],[0,-3]]}
  :c.t==='golem'?{tg:[1,-26],cr:[1,-52],ff:[13,0],bh:[-13,0]}
  :{tg:[1,-26-tl],cr:[1,-50.5-tl],ff:[6,0],bh:[-5,0]};
 c.fcCore=c.t==='golem'?(c.o.ph>1?'#ff8a3a':'#5ae8e0'):c.col}
/* where a point of the picture is in the world after the moves q {dx,dy,rot,pv,sy} (pv: the turning point, default the feet) */
function fcPt(c,p,q){q=q||{};const fy=c.fcFt||0;let x=p[0],y=p[1];
 if(q.sy!==undefined)y=fy+(y-fy)*q.sy;
 if(q.rot){const pv=q.pv||[0,fy],cs=Math.cos(q.rot),sn=Math.sin(q.rot),ax=x-pv[0],ay=y-pv[1];x=pv[0]+ax*cs-ay*sn;y=pv[1]+ax*sn+ay*cs}
 return{x:c.px+(q.dx||0)+c.pf*c.ps*x,y:c.py+(q.dy||0)+c.ps*y}}
/* draws the picture with the moves q and: a (opacity), fl (a floor line it is cut off at), disc {x,y,r,c,a} painted on the body, hole {x,y,r,w} cut through it with a crimson rim, tint/ta */
function fcPic(c,q){
 const pic=c.fcPic;if(!pic||!(q.a>0))return;let src=pic.cv;
 if(q.hole||q.tint||q.disc){let w=c.fcWk;if(!w||w.width!==src.width||w.height!==src.height){w=c.fcWk=document.createElement('canvas');w.width=src.width;w.height=src.height}
  const x=w.getContext('2d'),k=src.width/pic.w,X=v=>(v-pic.ox)*k,Y=v=>(v-pic.oy)*k;
  x.globalAlpha=1;x.globalCompositeOperation='copy';x.drawImage(src,0,0);
  if(q.disc&&q.disc.a>0){const d=q.disc;x.globalCompositeOperation='source-atop';x.globalAlpha=Math.min(1,d.a);x.fillStyle=d.c;x.beginPath();x.arc(X(d.x),Y(d.y),d.r*k,0,TAU);x.fill();x.globalAlpha=1}
  if(q.hole&&q.hole.r>0){const h=q.hole;x.globalCompositeOperation='destination-out';x.beginPath();x.arc(X(h.x),Y(h.y),h.r*k,0,TAU);x.fill();
   x.globalCompositeOperation='source-atop';x.strokeStyle='#ff2d55';x.lineWidth=h.w*k;x.beginPath();x.arc(X(h.x),Y(h.y),(h.r+h.w*.5)*k,0,TAU);x.stroke()}
  if(q.tint&&q.ta>0){x.globalCompositeOperation='source-atop';x.globalAlpha=Math.min(1,q.ta);x.fillStyle=q.tint;x.fillRect(0,0,w.width,w.height);x.globalAlpha=1}
  x.globalCompositeOperation='source-over';src=w}
 const fy=c.fcFt||0,pv=q.pv||[0,fy];
 g.save();if(q.fl!==undefined){g.beginPath();g.rect(c.px-500,q.fl-900,1000,900);g.clip()}   /* fl: nothing of it shows below this floor line */
 g.translate(c.px+(q.dx||0),c.py+(q.dy||0));g.scale(c.pf*c.ps,c.ps);
 if(q.rot){g.translate(pv[0],pv[1]);g.rotate(q.rot);g.translate(-pv[0],-pv[1])}
 if(q.sy!==undefined&&q.sy!==1){g.translate(0,fy);g.scale(1,q.sy);g.translate(0,-fy)}
 g.globalAlpha*=Math.min(1,q.a);g.drawImage(src,pic.ox,pic.oy,pic.w,pic.h);g.restore()}
/* the hero: the drop of the hips for a leg pose, the hand's natural place for a weapon angle and push, and a point L along the weapon for a pose */
const fcLg=l=>{const e=(t,k)=>11*Math.cos(t)+14*Math.cos(t+k);return l?(25-Math.max(e(l[0],l[1]),e(l[2],l[3])))*.9:0};
const fcHd=(ang,off)=>{const aa=clamp(ang,-2.8,1.8)*.7+.35;return[3.9+Math.cos(aa)*9.8+Math.cos(ang)*(off||0),-38.6+Math.sin(aa)*9.8+Math.sin(ang)*(off||0)]};
function fcW(pz,L){
 const by=pz.air?0:fcLg(pz.legs),ang=pz.ang===undefined?-.3:pz.ang,h=pz.hand||fcHd(ang,pz.off);
 let x=h[0]+Math.cos(ang)*L,y=h[1]+by+Math.sin(ang)*L;
 const ln=pz.lean||0;[x,y]=[x*Math.cos(ln)-y*Math.sin(ln),x*Math.sin(ln)+y*Math.cos(ln)];x*=pz.sx||1;y*=pz.sy||1;
 if(pz.rot){const v=-(pz.piv===undefined?30:pz.piv),cs=Math.cos(pz.rot),sn=Math.sin(pz.rot);y-=v;[x,y]=[x*cs-y*sn,x*sn+y*cs];y+=v}
 const f=pz.f||P.f;return{x:P.x+(pz.x||0)+f*x,y:P.y+(pz.y||0)+y}}
/* blends two poses (numbers and lists ease from a to b; anything else switches half way) */
function fcMix(a,b,u){const o={};for(const k in Object.assign({},a,b)){const p=a[k],q=b[k];
 o[k]=typeof p==='number'&&typeof q==='number'?lerp(p,q,u):Array.isArray(p)&&Array.isArray(q)?p.map((v,i)=>lerp(v,q[i],u)):(u<.5?(p===undefined?q:p):(q===undefined?p:q))}return o}
const fcSTAND=[0,0,0,0],fcEASY=[-.15,.15,.2,.1],fcSTRIDE=[-.6,.3,.5,.6],fcLUNGE=[-1,.9,.75,.05],fcLOW=[-1.05,1.45,.95,1.55],fcAIR=[-.95,1.2,.75,.9],fcTUCK=[-.9,1.4,.3,1.3],fcTRAIL=[.3,.2,.6,.3];
/* a fork of lightning from x0,y0 to x1,y1 in n jagged segments (j: how far they stray; sd: the seed, so a bolt holds its shape), a coloured glow under a white core */
function fcZig(x0,y0,x1,y1,sd,n,j,wc,wg,col,a){
 if(!(a>0))return;const al=g.globalAlpha,op=g.globalCompositeOperation,dx=x1-x0,dy=y1-y0,L=Math.hypot(dx,dy)||1,nx=-dy/L,ny=dx/L;
 g.globalCompositeOperation='lighter';g.lineCap='round';g.lineJoin='round';g.beginPath();g.moveTo(x0,y0);
 for(let i=1;i<n;i++){const u=i/n,o=(hsh(i,sd)-.5)*2*j;g.lineTo(x0+dx*u+nx*o,y0+dy*u+ny*o)}g.lineTo(x1,y1);
 g.globalAlpha=al*Math.min(1,a)*.6;g.strokeStyle=col;g.lineWidth=wg;g.stroke();g.globalAlpha=al*Math.min(1,a);g.strokeStyle='#ffffff';g.lineWidth=wc;g.stroke();
 g.globalAlpha=al;g.globalCompositeOperation=op}
/* the sounds of both scenes (the shared fin_start and fin_end are the sword's) */
sfxDef({
 fin_rap_salute:{w:'rapier finisher: the salute, a thin ting as a glint runs up the blade',rv:.3,L:[{ring:'glass',f:2350,a:.002,d:.7,v:.3},{ring:'metal',f:3100,t:.01,d:.35,v:.1}]},
 fin_rap_guard:{w:'rapier finisher: en garde, a soft boot scuff',L:[{noise:'pink',bp:[900,500],q:1.2,a:.01,d:.12,c:2,v:.45},{tone:'sine',f:[130,90],d:.05,v:.2}]},
 fin_rap_dash:{w:'rapier finisher: the dash, a silk whisper with no hit',L:[{noise:'white',bp:[2500,7000,4000],q:3,a:.015,d:.22,c:1.6,v:.4},{noise:'white',hp:8000,a:.03,d:.12,v:.08}]},
 fin_rap_flick:{w:'rapier finisher: the blade flicked clean, a whip',L:[{noise:'white',bp:[1800,5500],q:3.5,a:.005,d:.08,c:2.2,v:.83},{tone:'sine',f:[1400,2600],d:.05,v:.09}]},
 fin_rap_sheathe:{w:'rapier finisher: the blade slid home, a long scrape',L:[{noise:'white',bp:[3200,2400],q:6,a:.05,h:.15,d:.38,c:1.2,v:.42,trem:[60,.25]},{ring:'metal',f:2900,a:.03,d:.4,c:1.2,v:.09}]},
 fin_rap_click:{w:'rapier finisher: the guard clicks home, loud in the silence',rv:.35,L:[{ring:'metal',f:1900,a:.001,d:.18,c:4,v:.42},{noise:'white',hp:3500,d:.025,c:4,v:.38},{tone:'sine',f:[600,420],d:.04,c:4,v:.15}]},
 fin_rap_glint:{w:'rapier finisher: a pinpoint glint on the heart, a tiny high ting',rv:.3,L:[{ring:'glass',f:4200,a:.001,d:.45,v:.18}]},
 fin_rap_hole:{w:'rapier finisher: the hole opens, a hollow pok and a thin whistle of wind',rv:.3,L:[{tone:'sine',f:[520,260],d:.09,c:3,v:.5},{noise:'pink',lp:900,d:.05,v:.3},{noise:'white',bp:[1800,2600,1500],q:9,a:.08,d:.6,c:1.4,t:.04,v:.22}]},
 fin_rap_fall:{w:'rapier finisher: the boss falls on its face, a muffled fall',L:[{tone:'sine',f:[110,45],d:.22,c:3,v:.6},{noise:'brown',lp:[700,180],d:.3,v:.55},{noise:'pink',bp:400,q:1,t:.06,d:.12,v:.25}]},
 fin_rap_tink:{w:'rapier finisher: a pebble drops out of the golem, tink',vr:[2,10],L:[{ring:'wood',f:1500,a:.001,d:.12,c:3,v:.35},{ring:'glass',f:2900,d:.08,c:3,v:.12}]},
 fin_rap_golem_fall:{w:'rapier finisher: the golem falls face down, a heavy landing',rv:.25,L:[{tone:'sine',f:[80,32],d:.45,c:2.5,v:.56,x:.3},{noise:'brown',lp:[1200,150],d:.6,v:.50},{noise:'pink',bp:600,q:1,t:.05,d:.25,v:.21},{ring:'wood',f:180,t:.02,d:.3,v:.14}]},
 fin_count_salute:{w:'rapier finisher on the Count: he salutes back, a matching ting one note lower',rv:.3,L:[{ring:'glass',f:2090,a:.002,d:.75,v:.28},{ring:'metal',f:2760,t:.01,d:.35,v:.09}]},
 fin_count_touche:{w:'the Count says "Touche.": one low plucked string',rv:.35,L:[{tone:'tri',f:[98,97],a:.002,d:1.1,c:2.2,v:.4,fm:[2,1.5,.25]},{tone:'sine',f:196,a:.002,d:.6,c:3,v:.12}]},
 fin_count_petals:{w:'the Count dissolves into rose petals, a soft rustle',L:[{noise:'pink',bp:[2200,1400],q:1.4,trem:[18,.5],a:.15,h:.3,d:.9,c:1.3,v:.42},{noise:'white',hp:6000,trem:[11,.6],a:.2,d:.7,v:.1}]}});
/* ===== FIN[5], Carmine's rapier: "dashes in front of the boss and at first no reaction but then there's a hole and they fall". The hero salutes and stands en
   garde, is gone in one thin crimson line and arrives nose to nose with the blade already swept low behind; the boss goes on breathing. He flicks the blade
   clean and sheathes it without looking away; on the click a pinpoint glints on its heart and a clean round hole opens through it, the background shows
   through. It looks down, its knees go and it topples forward as he steps back half a pace and bows. The golem's core light runs out of the hole as
   glowing sand before it tips over; the Count salutes back, says "Touche.", bows and dissolves into rose petals. 3.3 s, the Count 4 s ===== */
FIN[5]=c=>{
 const cnt=c.cnt,gol=c.t==='golem',X=c.x,Yb=c.y,col='#ff7a92',deep='#ff2d55',inb=x=>x>=30&&x<=WW-30;
 let f=c.hx<X?1:-1;const ua=cnt?42:c.hw+(gol?20:18),uE=gol?c.hw+105:ua+10,us=clamp(Math.abs(c.hx-X),c.hw+110,c.hw+200);
 if(!inb(X-f*us)||!inb(X-f*uE))f=-f;   /* no room on the hero's side: the scene plays on the other side */
 fcSet(c,f,'fl1');
 const xs=clamp(X-f*us,30,WW-30),xa=clamp(X-f*ua,30,WW-30),xe=clamp(X-f*uE,30,WW-30),y0=cnt?B.y:0,bd=c.fcB,d=cnt?4:3.3;
 const hr=cnt?5:gol?9/c.ps:5,hw=1.6/c.ps;   /* the hole's radius and its rim, in picture units */
 let q={a:1,fl:Yb+3},hole=0,brth=1,fz=-1,mound=0,pet=0,ht=-1,tk=-1;
 const TG=()=>fcPt(c,bd.tg,q);
 /* the hero's poses */
 const SAL={f,ang:-1.57,hand:[7,-46],legs:fcSTAND,back:[-6,-24],lean:0},EG={f,ang:-.03,hand:fcHd(-.03,-13),back:[-12,-52],legs:fcSTRIDE,sy:.96,lean:-.04};
 const ARR={f,ang:2.75,hand:fcHd(2.75,0),lean:cnt?-.06:.1,legs:fcSTRIDE,back:[-5,-27]},SET={f,ang:2.75,hand:fcHd(2.75,0),lean:cnt?-.06:0,legs:fcEASY,back:[-5,-27]};
 const at=(x,p)=>scHero(x,Yb,p);
 const beats=[
  [0,()=>{sfx('fin_start',{x:X});SCN.z=1.15;SCN.fx=(xs+X)/2;SCN.fy=Yb-55}],
  [0,.3,u=>{const e=eOut(Math.min(1,u/.6));PZ=null;const p=scHero(lerp(c.hx,xs,e),lerp(c.hy,Yb,e),SAL);if(e<1){p.air=c.hy<Yb-2?1:0}}],
  [.05,()=>sfx('fin_rap_salute',{x:xs})],
  [.3,()=>sfx('fin_rap_guard',{x:xs})],
  [.3,.45,u=>at(xs,fcMix(SAL,EG,eOut(u)))],
  /* the dash: gone in one thin line; one afterimage in a full lunge where he stood, and he is already there, finished */
  [.45,()=>{const T0=TG(),sh=Yb-38.6+fcLg(fcLUNGE),an=Math.atan2(T0.y-sh,Math.abs(T0.x-xs))-.22;at(xs,{f,ang:an,hand:fcHd(an,30),lean:.22,legs:fcLUNGE});scGhost(c,.5);
   streak(xs+f*24,T0.y,X+f*(c.hw+40),T0.y,deep,2,.5);sfx('fin_rap_dash',{x:X});SCN.z=1.3;SCN.fx=(xa+X)/2;SCN.fy=T0.y-12;at(xa,Object.assign({},ARR,{a:0}))}],
  [.48,()=>at(xa,ARR)],
  [.51,.7,u=>at(xa,fcMix(ARR,SET,ease(u)))],
  /* the blade flicked clean: three drops, the whole blood budget */
  [.85,()=>sfx('fin_rap_flick',{x:xa})],
  [.85,.97,u=>at(xa,Object.assign({},SET,{ang:u<.5?lerp(2.75,.6,eOut(u*2)):lerp(.6,.2,(u-.5)*2),hand:null}))],
  [.9,()=>{const t=fcW(PZ,60);for(let i=0;i<3;i++)scPart(c,{k:'drop',x:t.x,y:t.y,vx:f*(50+i*35),vy:-30-i*25,s:2.6,c:'#c4142e',l:1.1})}],
  /* sheathed without looking away: the hand brings the blade down and back to the hip, and it clicks home */
  [1,()=>sfx('fin_rap_sheathe',{x:xa})],
  [1,1.38,u=>{const e=ease(u);at(xa,Object.assign({},SET,{ang:lerp(.2,2.9,e),hand:[lerp(fcHd(.2)[0],1.5,e),lerp(fcHd(.2)[1],-25,e)]}))}],
  [1.38,()=>at(xa,Object.assign({},SET,{nw:1,fcSt:1,hand:null,ang:-.3}))],
  [1.4,()=>{brth=0;fz=SCN.t;sfx('fin_rap_click',{x:xa})}],
  [1.45,()=>sfx('fin_rap_glint',{x:X})],
  /* the hole: it opens clean through, a beam out of the back and four motes blown through toward the hero */
  [1.55,()=>{const t=TG();ht=SCN.t;sfx('fin_rap_hole',{x:X});flash=Math.max(flash,.12);SCN.z=1.36;SCN.fx=lerp(SCN.fx,t.x,.4);
   streak(t.x,t.y,t.x+f*70,t.y,'#ffffff',3,.5);for(let i=0;i<4;i++)scPart(c,{k:'mote',x:t.x+f*6,y:t.y+(i-1.5)*2,vx:-f*(70+i*25),vy:(i-1.5)*8,s:2.2,c:'#ffffff',l:.7+i*.08})}],
  [1.55,1.8,u=>{hole=hr*eOut(u)}]];
 /* the stay of execution and the fall, one way for each body */
 if(cnt){
  beats.push([.12,()=>sfx('fin_count_salute',{x:X})],
   [1.8,2,u=>{q.rot=.1*Math.sin(PI*u);q.pv=[0,34]}],
   [2,()=>{const t=fcPt(c,[0,-62],q);pops.push({x:t.x,y:t.y-14,t:'Touché.',l:1.4,c:deep});sfx('fin_count_touche',{x:X})}],
   [2.1,2.5,u=>{q.rot=.35*ease(u);q.pv=[0,-20]}],
   [2.15,2.55,u=>at(xa,Object.assign({},SET,{nw:1,fcSt:1,hand:null,ang:-.3,lean:-.06+.31*Math.sin(PI*u)}))],
   [2.5,()=>{pet=SCN.t;sfx('fin_count_petals',{x:X})}],
   [2.55,3.2,u=>{q.a=1-ease(u)}],
   [3.65,()=>sfx('fin_end')]);
 }else{
  if(gol)beats.push([1.95,()=>tink([-5,-28])],[2.05,()=>tink([6.5,-34])],[2.15,()=>tink([-8,-20])],
   [1.6,2.2,u=>{mound=u}],
   [2.2,2.65,u=>{q.rot=1.45*u*u;q.pv=bd.ff}],
   [2.65,()=>land(14,'fin_rap_golem_fall')]);
  else beats.push([1.8,2.1,u=>{q.rot=.1*ease(u)}],
   [2.1,2.22,u=>{q.sy=1-.15*ease(u)}],
   [2.22,2.55,u=>{q.rot=.1+1.35*u*u;q.pv=bd.ff}],
   [2.55,()=>land(6,'fin_rap_fall')]);
  /* he steps back half a pace, eyes on it (from the golem a quick hop back, out from under it) */
  beats.push(gol?[2.2,2.5,u=>{const e=ease(u);scHero(lerp(xa,xe,e),Yb-22*Math.sin(PI*u),Object.assign({},SET,{nw:1,fcSt:1,hand:null,ang:-.3,air:u<.9?1:0,lean:-.1*Math.sin(PI*u),legs:u<.9?fcTUCK:fcLOW}))}]
   :[2.25,2.45,u=>at(lerp(xa,xe,ease(u)),Object.assign({},SET,{nw:1,fcSt:1,hand:null,ang:-.3,legs:fcMix({l:fcEASY},{l:fcSTRIDE},Math.sin(PI*u)).l}))],
   [2.6,2.95,u=>at(xe,Object.assign({},SET,{nw:1,fcSt:1,hand:null,ang:-.3,lean:.25*Math.sin(PI*u)}))],
   [2.7,3,u=>{q.a=1-ease(u)}],
   [2.95,()=>sfx('fin_end')]);
 }
 function tink(p){tk=SCN.t;const t=fcPt(c,p,q);scPart(c,{k:'chunk',x:t.x,y:t.y,vx:-c.pf*(10+rnd()*30),vy:-20,s:2.6,c:'#8a9098',l:1.1});sfx('fin_rap_tink',{x:t.x})}
 function land(sh,snd){const t=fcPt(c,bd.cr,q),x=clamp(t.x,X-140,X+140);debris(x,Yb,th&&th.dirt?th.dirt[0]:'#8a7a6a',gol?14:8);ring(x,Yb,gol?80:50,'#ffffff');shake=Math.max(shake,sh);
  if(gol)for(let i=0;i<6;i++)scPart(c,{k:'dust',x:x+(rnd()-.5)*90,y:Yb-6,vx:(rnd()-.5)*160,vy:-10-rnd()*20,s:12+rnd()*8,c:'#b8ae9c',l:.7});sfx(snd,{x})}
 return{d,beats,
  go(){P.x=xe;P.y=Yb;P.f=f;P.on=true;P.vy=0;P.dash=0;SCN.fx=(xs+X)/2;SCN.fy=Yb-55},
  tick(dt){scTick(c,dt);const t=SCN.t;
   if(cnt){c.py=lerp(y0,G-34,ease(clamp(t/.3,0,1)))+(t<1.4?2*Math.sin(t*TAU):2*Math.sin(1.4*TAU));c.y=G}
   else if(brth){q.sy=1+.014*Math.sin(t*PI*1.1);q.dy=-.7*Math.sin(t*PI*1.1+.6)}
   /* the Count dissolves into forty petals between 2.5 and 3.1 s, from all over his body, all faded by the end */
   if(pet>0){const n=Math.min(40,Math.round(40*clamp((t-pet)/.6,0,1)));c.fcN=c.fcN||0;while(c.fcN<n){c.fcN++;const p=fcPt(c,[(rnd()-.5)*40,-62+rnd()*92],q),r=rnd();
     scPart(c,{k:'petal',x:p.x,y:p.y,vx:(rnd()-.5)*70+c.pf*20,vy:-20-rnd()*50,s:3+rnd()*1.6,c:r<.45?deep:r<.8?col:'#ffffff',l:Math.min(1.5+rnd()*.5,d-.4-t)})}}},
  bk(){const t=SCN.t;
   if(cnt&&q.a>0){g.globalAlpha=.25*q.a;g.fillStyle='#000000';g.beginPath();g.ellipse(c.px,G+2,20,5,0,0,TAU);g.fill();g.globalAlpha=1}
   /* the light behind it, which only the hole lets through */
   if(hole>0){const h=TG(),r=hole*c.ps;halo(h.x,h.y,r*1.5,cnt?'#ffb0c0':'#dfe8ff',.75*q.a)}
   const disc=gol?{x:1,y:-26,r:6.4,c:'#4c5a64',a:clamp((t-1.6)/.45,0,1)}:null;
   fcPic(c,Object.assign({},q,{hole:hole>0?{x:bd.tg[0],y:bd.tg[1],r:hole,w:hw}:null,disc}));
   /* the golem's light runs out of the back of the hole as glowing sand, into a small glowing mound that fades */
   if(gol&&mound>0){const h=TG(),fx=h.x+f*14,a=t<2.2?1:1-clamp((t-2.2)/.5,0,1),u=mound;
    if(t<2.25){const e=Math.min(1,u*4);g.strokeStyle=c.fcCore;g.lineCap='round';g.globalAlpha=.85*a;g.lineWidth=2.2;g.beginPath();g.moveTo(h.x+f*3,h.y);g.quadraticCurveTo(h.x+f*12,h.y+4,lerp(h.x+f*12,fx,e),lerp(h.y,Yb-2,e));g.stroke();
     g.fillStyle='#ffffff';for(let i=0;i<4;i++){const v=(t*2.2+i/4)%1;if(v>e)continue;const vv=1-v;circ(vv*vv*(h.x+f*3)+2*vv*v*(h.x+f*12)+v*v*fx,vv*vv*h.y+2*vv*v*(h.y+4)+v*v*(Yb-2),1.1);g.fill()}g.globalAlpha=1}
    const m=a*Math.min(1,u*1.6);if(m>0){halo(fx,Yb-3,22*m,c.fcCore,.7*m);g.globalAlpha=m;g.fillStyle=c.fcCore;g.beginPath();g.ellipse(fx,Yb,13*Math.min(1,u*1.3),4.5*Math.min(1,u*1.3),0,PI,TAU);g.fill();g.globalAlpha=1}}
   scGhosts(c,col)},
  fr(){const t=SCN.t;
   /* the salute: a crimson glint runs up the blade (and up his, on the Count) */
   if(t>=.05&&t<.32&&PZ){const u=clamp((t-.05)/.25,0,1),p=fcW(PZ,8+56*u);halo(p.x,p.y,6+4*Math.sin(PI*u),col,.9);g.fillStyle='#ffffff';star4(p.x,p.y,2.4,T*4)}
   if(cnt&&t>=.12&&t<.4){const u=clamp((t-.12)/.25,0,1),p=fcPt(c,[10+Math.cos(-1.45)*(8+50*u),-18+Math.sin(-1.45)*(8+50*u)],q);halo(p.x,p.y,6+4*Math.sin(PI*u),col,.9);g.fillStyle='#ffffff';star4(p.x,p.y,2.4,-T*4)}
   if(t>=.4&&t<.47&&PZ){const p=fcW(PZ,63),u=(t-.4)/.07;halo(p.x,p.y,10,'#ffffff',.8*(1-u));g.fillStyle='#ffffff';star4(p.x,p.y,4.5*(1-u*.5),.4)}
   /* the only trace of the strike: one frame of white on the heart */
   if(t>=.47&&t<.5){const p=TG();halo(p.x,p.y,14,'#ffffff',.9);g.fillStyle='#ffffff';star4(p.x,p.y,6,0)}
   /* the flick: a small crimson crescent */
   if(t>=.86&&t<1.06&&PZ){const h=fcW(PZ,0),a0=f>0?2.6:PI-2.6,a1=f>0?.25:PI-.25,u=(t-.86)/.2;g.globalAlpha=.5*(1-u*u);crescent(h.x,h.y,26,a0,a1,deep,1,.36);g.globalAlpha=1}
   if(t>=1.36&&t<1.5&&PZ){const p=fcW(Object.assign({},PZ,{ang:2.9,hand:[1.5,-25]}),0),u=(t-1.36)/.14;halo(p.x,p.y,8,'#ffffff',.8*(1-u));g.fillStyle='#ffffff';star4(p.x,p.y,3*(1-u),.8)}
   /* the click: a pinpoint of white on the heart, then the hole */
   if(t>=1.4&&t<1.7){const p=TG(),u=clamp((t-1.4)/.15,0,1),o=1-clamp((t-1.55)/.15,0,1);halo(p.x,p.y,2+5*u,'#ffffff',.95*o);g.fillStyle='#ffffff';star4(p.x,p.y,(2+2*u)*o,.3);if(cnt&&t<1.55){halo(p.x,p.y,9*u,deep,.8)}}
   scParts(c)}}};
sfxDef({
 fin_tri_gather:{w:'trident finisher: the storm gathers, a distant rumble',L:[{noise:'brown',lp:[300,500,200],a:.15,h:.2,d:.9,c:1.4,v:.55,trem:[7,.35]},{tone:'sine',f:[55,48],a:.1,d:.8,c:1.5,v:.2}]},
 fin_tri_bubble:{w:'trident finisher: the bubble swells and squashes, a wobbling rising hum',L:[{tone:'sine',f:[220,440],vib:[9,.8],a:.05,d:.4,c:1,v:.25},{noise:'pink',bp:[400,900],q:2,trem:[14,.5],a:.05,d:.4,c:1,v:.18}]},
 fin_tri_launch:{w:'trident finisher: the bubble bursts and throws the hero up, a splash and an upward whoosh',rv:.2,L:[{noise:'white',bp:[600,2200],q:1,a:.005,d:.35,c:2,v:.6},{noise:'pink',lp:[1500,500],d:.25,v:.5},{noise:'white',bp:[700,3200],q:1.4,t:.08,a:.05,d:.35,c:1.5,v:.35},{tone:'sine',f:[90,50],d:.15,c:3,v:.3}]},
 fin_tri_thunder:{w:'trident finisher: the storm answers, a close thunderclap',rv:.55,L:[{noise:'white',hp:900,d:.1,c:4,v:.51},{noise:'white',bp:2500,q:.8,d:.05,c:5,v:.30},{noise:'brown',lp:[1800,150],t:.02,d:1.5,c:2,v:.51,x:.35}]},
 fin_tri_dive:{w:'trident finisher: the dive down the bolt, a short tearing hiss',L:[{noise:'white',bp:[1500,5000],q:1.5,a:.01,d:.14,c:1.6,v:.55,x:.2},{tone:'saw',f:[700,1400],lp:3000,d:.1,v:.08}]},
 fin_tri_strike:{w:'trident finisher: the tines land, thunder and a big splash together',rv:.45,L:[{noise:'white',hp:700,lp:5000,d:.08,c:4,v:.45},{tone:'sine',f:[120,40],d:.3,c:3,v:.46,x:.3},{noise:'pink',bp:[1800,500],q:.8,t:.02,d:.45,c:1.8,v:.37},{noise:'brown',lp:[1200,160],t:.04,d:1.1,c:2,v:.37}]},
 fin_tri_crackle:{w:'trident finisher: the boss crackles with lightning, a sizzling buzz',L:[{tone:'saw',f:[110,95],lp:2500,trem:[33,.85],a:.01,d:.35,c:1.3,v:.22,x:.5},{noise:'white',hp:3500,trem:[47,.9],d:.35,c:1.4,v:.28}]},
 fin_tri_land:{w:'trident finisher: the hero lands from the backflip, a wet boot',L:[{tone:'sine',f:[130,55],d:.12,c:3,v:.5},{noise:'pink',bp:[1400,600],q:1.3,d:.14,v:.4},{noise:'white',hp:4000,t:.02,d:.07,v:.06}]},
 fin_tri_rain:{w:'trident finisher: a brief downpour',L:[{noise:'white',bp:[3500,2500],q:.7,a:.2,h:.4,d:1,c:1.3,v:.26,trem:[23,.25]},{noise:'pink',lp:1200,a:.2,d:.9,c:1.2,v:.12}]},
 fin_tri_splash:{w:'trident finisher: the boss falls back into a splash',rv:.25,L:[{noise:'pink',bp:[1200,450],q:1,a:.005,d:.4,c:2,v:.6},{tone:'sine',f:[100,40],d:.2,c:3,v:.55},{noise:'white',hp:3500,t:.05,d:.25,c:2,v:.18}]},
 fin_tri_quench:{w:'trident finisher: the golem\'s core is quenched, a huge hiss of steam',rv:.3,L:[{noise:'white',hp:[2500,1500],a:.02,h:.3,d:1,c:1.6,v:.48},{noise:'pink',bp:900,q:.8,a:.02,d:.6,v:.26},{tone:'sine',f:[180,70],d:.25,c:3,v:.26}]},
 fin_tri_golem_sit:{w:'trident finisher: the quenched golem sits down heavily, a grinding thud',rv:.2,L:[{tone:'sine',f:[70,35],d:.4,c:2.5,v:.58,x:.25},{noise:'brown',lp:[900,150],d:.5,v:.43},{noise:'pink',bp:300,q:2,trem:[25,.6],d:.3,v:.22}]},
 fin_count_bolt:{w:'trident finisher on the Count: a lightning strike through one tine',rv:.45,L:[{noise:'white',hp:1200,d:.08,c:4,v:.60},{tone:'saw',f:[160,70],lp:2200,d:.25,c:3,v:.21,x:.4},{noise:'brown',lp:[1400,180],t:.02,d:.8,c:2.2,v:.46}]},
 fin_count_ash:{w:'the Count crumbles to ash, a dry crumble under running water',L:[{noise:'pink',bp:[2500,1200],q:1,trem:[26,.7],a:.05,h:.3,d:.9,c:1.5,v:.51},{noise:'white',bp:[900,700],q:1.2,a:.2,d:.9,c:1.2,v:.32,trem:[6,.4]}]}});
/* the trident's bubble, squashed to rx,ry about its centre x,y (the look of the Tidal Aegis) */
function fcBub(x,y,rx,ry,a){if(!(a>0)||!(rx>1))return;const al=g.globalAlpha;g.globalAlpha=al*a;g.save();g.translate(x,y);g.scale(1,ry/rx);
 g.fillStyle=radg(0,0,rx*.3,rx,'rgba(79,224,200,0)','rgba(79,224,200,.22)','rgba(170,250,236,.6)');circ(0,0,rx);g.fill();g.lineWidth=2.4;g.strokeStyle='rgba(200,255,246,.9)';g.stroke();
 g.lineCap='round';g.lineWidth=1.6;g.strokeStyle='rgba(255,255,255,.85)';g.beginPath();g.arc(0,0,rx*.8,PI*1.12,PI*1.42);g.stroke();g.restore();
 g.strokeStyle='rgba(143,240,220,.6)';g.lineWidth=1.5;g.beginPath();g.ellipse(x,y+ry,rx*.85,rx*.14,0,0,TAU);g.stroke();g.globalAlpha=al}
/* ===== FIN[6], the trident: "a flying launched stab on the head or core or whatever". The storm gathers; the hero crouches in the trident's bubble, it bursts
   as a wave and a geyser throws him up; at the top the storm answers with a bolt into the raised trident; he rides the lightning down a long dive and
   the tines land on the crown of the head. The bolt grounds through the body (white and navy, a crown of water), he vaults off backward and plants the
   trident while a short shower falls, and the boss falls backward into a splash. The golem: the dive takes the core, steam bursts from every crack and it
   sits down heavily. The Count: he rises from the bubble, a waterspout lifts the hero level with him, a flat flying stab puts one tine on each of his three
   gold buttons, three bolts strike down the tines and he crumbles to ash that the water carries away. 3.4 s, the Count 4 s ===== */
FIN[6]=c=>{
 const cnt=c.cnt,gol=c.t==='golem',X=c.x,Yb=c.y,TL='#4fe0c8',LT='#eaf6ff',NV='#0a1430',inb=x=>x>=30&&x<=WW-30,LN=106;
 let f=c.hx<X?1:-1;const us=c.hw+120,uE=c.hw+70;if(!inb(X-f*us)||!inb(X-f*uE))f=-f;
 fcSet(c,f,'scx');
 const xs=clamp(X-f*us,30,WW-30),xe=clamp(X-f*uE,30,WW-30),y0=cnt?B.y:0,bd=c.fcB,d=cnt?4:3.4,tc=WP[6]?WP[6].lc:TL;
 let q={a:1,fl:Yb+3},dim=0,bub=null,gey=-1,wave=-1,bolts=[],kz=-1,rain=-1,spl=-1,el=-1,ash=[],flood=-1,spout=0,sil=-1,grey=0,quench=0,steam=-1,tk=-1;
 const at=(x,y,p)=>scHero(x,y,p);
 /* where the feet must be so that the middle tine's point is at world point T in pose p */
 const rel=p=>{const w=fcW(Object.assign({},p,{x:0,y:0}),LN);return{x:w.x-P.x,y:w.y-P.y}};
 const tipAt=(T,p)=>{const r=rel(p);return scHero(T.x-r.x,T.y-r.y,p)};
 const dir=p=>{const a=fcW(Object.assign({},p,{x:0,y:0}),0),b=fcW(Object.assign({},p,{x:0,y:0}),LN),l=Math.hypot(b.x-a.x,b.y-a.y)||1;return{x:(b.x-a.x)/l,y:(b.y-a.y)/l}};
 /* the poses: gathering, crouched in the bubble, tucked in the somersault, raised at the top (the trident overhead in both hands), the dive, the hang */
 const GA={f,ang:.3,legs:fcSTRIDE,lean:-.05},CR={f,ang:-1.4,hand:[9,-34],legs:fcLOW,sy:.8,lean:.05},TK={f,ang:-1.4,hand:[9,-36],legs:fcTUCK,air:1};
 const RA={f,ang:-.1,hand:[0,-60],back:[-7,-59],legs:fcAIR,air:1,sy:1.06,lean:-.04},DV={f,ang:.15,rot:.8,lean:.12,legs:fcTRAIL,air:1,back:[-14,-40]};
 const HG={f,ang:.35,rot:.55,lean:.5,legs:fcAIR,air:1,back:[-10,-46]},PL={f,ang:-1.57,hand:[9,-28],back:[-6,-26],legs:fcEASY};
 const yTop=camY+56;
 /* the target: the crown of the head, the golem's core, the Count's middle gold button (he has risen 26) */
 const C0=cnt?{x:c.px+c.pf*4,y:G-60-9.5}:gol?fcPt(c,bd.tg):fcPt(c,bd.cr);
 /* the strike pose and where the dive starts: along the trident's own line, as long as the storyboard asks but kept under the top bar */
 let SP=gol?Object.assign({},DV,{rot:0,air:0,legs:fcLOW,lean:.2,ang:-.2,back:[-12,-36]}):DV;
 if(gol){let lo=-1.2,hi=.5;for(let i=0;i<24;i++){const m=(lo+hi)/2,r=rel(Object.assign({},SP,{ang:m}));if(C0.y-r.y>Yb)lo=m;else hi=m}SP=Object.assign({},SP,{ang:(lo+hi)/2})}
 const dr=rel(DV),u0=dir(DV),dl=Math.max(50,Math.min(gol?170:140,(C0.y-dr.y-yTop-110)/Math.max(.3,u0.y)));
 const A={x:C0.x-u0.x*dl,y:C0.y-u0.y*dl},AF={x:A.x-dr.x,y:A.y-dr.y};
 const tines=p=>{const t=fcW(p,LN),h=fcW(p,0),l=Math.hypot(t.x-h.x,t.y-h.y)||1,nx=-(t.y-h.y)/l*8.4,ny=(t.x-h.x)/l*8.4;return[{x:t.x+nx,y:t.y+ny},t,{x:t.x-nx,y:t.y-ny}]};
 const zap=(x0,y0,x1,y1,l,w,sd)=>bolts.push({x0,y0,x1,y1,t:SCN.t,l,w,sd:sd===undefined?(rnd()*97|0):sd});
 const by=()=>c.py;
 const beats=[
  [0,()=>{sfx('fin_start',{x:X});SCN.z=1.1;SCN.fx=(xs+X)/2;SCN.fy=Yb-(cnt?80:110)}],
  [.05,()=>sfx('fin_tri_gather',{x:X})],
  [0,.15,u=>{const e=eOut(u);at(lerp(c.hx,xs,e),lerp(c.hy,Yb,e),Object.assign({},GA,{air:c.hy<Yb-2&&u<1?1:0}))}],
  [.15,()=>sfx('fin_tri_bubble',{x:xs})],
  [.15,.55,u=>{const e=ease(Math.min(1,u*2));at(xs,Yb,fcMix(GA,CR,e));const r=36*eOut(Math.min(1,u/.625)),k=clamp((u-.625)/.375,0,1),rx=lerp(r,42,k),ry=lerp(r,28,k);bub={x:xs,y:Yb-ry,rx,ry,a:1}}],
  [.3,()=>tk=SCN.t],[.4,()=>tk=SCN.t],[.5,()=>tk=SCN.t]];
 if(!cnt){
  beats.push(
   [0,.3,u=>{dim=.25*u}],
   /* burst and launch: a wave both ways along the floor, a geyser under him, and up in a forward somersault */
   [.55,()=>{bub=null;wave=SCN.t;gey=SCN.t;ring(xs,Yb,70,TL);spark(xs,Yb-24,TL,20);spark(xs,Yb-24,'#ffffff',8);sfx('fin_tri_launch',{x:xs});SCN.z=1.08;SCN.fy=Yb-150;SCN.fx=lerp(xs,X,.5)}],
   [.55,.9,u=>{const e=eOut(u);at(lerp(xs,AF.x,e),lerp(Yb,AF.y,e),Object.assign({},TK,{rot:TAU*ease(u)}))}],
   /* the top: the storm answers. The boss looks up */
   [.9,1.12,u=>at(AF.x,AF.y+Math.sin(u*PI*2)*1,RA)],
   [.9,1.25,u=>{q.rot=-.08*ease(Math.min(1,u*2));q.pv=bd.bh}],
   [1,()=>{const t=tines(PZ)[1],y0=Math.max(camY+48,t.y-130);zap(t.x+f*(t.y-y0)*1.1,y0,t.x,t.y,.16,1.2,7);flash=Math.max(flash,.25);shake=Math.max(shake,6);kz=SCN.t;sfx('fin_tri_thunder',{x:t.x})}],
   [1.12,1.25,u=>at(AF.x,AF.y,fcMix(RA,DV,ease(u)))],
   /* the dive, riding the bolt */
   [1.25,()=>{zap(A.x,A.y,C0.x,C0.y,.4,1.6,11);sfx('fin_tri_dive',{x:X});scGhost(c,.25)}],
   [1.25,1.35,u=>{const e=u*u,T0={x:lerp(A.x,C0.x,e),y:lerp(A.y,C0.y,e)};tipAt(T0,gol?fcMix(DV,SP,e):DV);if(u>.45&&c.gh.length<2)scGhost(c,.25)}],
   [1.35,()=>strike()],
   [1.35,1.75,u=>{const p=gol?SP:fcMix(DV,HG,eOut(Math.min(1,u*3)));tipAt(C0,p)}],
   [1.55,()=>sfx('fin_tri_crackle',{x:X})],
   /* he yanks it free and vaults off backward, lands on his mark and plants the trident; a short shower */
   [1.75,()=>{rain=SCN.t;SCN.z=1.12;SCN.fy=Yb-70;SCN.fx=lerp(xe,X,.5)}],
   [1.8,()=>sfx('fin_tri_rain',{x:X})],
   [gol?1.9:1.75,2.25,u=>{const p=PZ;if(!p)return;const s=c.fcV||(c.fcV={x:P.x+(p.x||0),y:P.y+(p.y||0)}),e=ease(u);
    at(lerp(s.x,xe,e),lerp(s.y,Yb,e)-50*Math.sin(PI*u),Object.assign({},TK,{rot:-TAU*ease(Math.min(1,u/.85)),ang:-.6}))}],
   [2.25,()=>{sfx('fin_tri_land',{x:xe});spark(xe,Yb-4,TL,8)}],
   [2.25,2.45,u=>at(xe,Yb,fcMix(Object.assign({},PL,{legs:fcLOW}),PL,ease(u)))],
   [2.45,()=>at(xe,Yb,PL)],
   [2.75,3.05,u=>{q.a=1-ease(u);dim=.25*(1-ease(u))}],
   [3.05,()=>sfx('fin_end')]);
  if(gol)beats.push(
   /* quenched: the core goes grey-blue, steam bursts from every crack and the core */
   [1.55,()=>{steam=SCN.t;sfx('fin_tri_quench',{x:X})}],
   [1.55,1.95,u=>{quench=ease(u)}],
   [2.3,2.7,u=>{const e=u*u;q.sy=1-.2*e;q.dy=10*e;q.rot=-.05*e;q.pv=[0,0]}],
   [2.4,()=>{sfx('fin_tri_golem_sit',{x:X});shake=Math.max(shake,10);debris(X,Yb,'#8a8690',10);ring(X,Yb,90,'#d8e0e6')}]);
  else beats.push(
   /* stiff, a last flicker, then it falls backward into a splash */
   [2.3,2.65,u=>{q.rot=-1.45*u*u;q.pv=bd.bh}],
   [2.65,()=>{spl=SCN.t;const t=fcPt(c,bd.cr,q);ring(t.x,Yb,70,TL);shake=Math.max(shake,6);for(let i=0;i<10;i++)scPart(c,{k:'drop',x:t.x+(rnd()-.5)*40,y:Yb-4,vx:(rnd()-.5)*160,vy:-90-rnd()*120,s:2.6,c:rnd()<.4?'#ffffff':TL,l:.7});sfx('fin_tri_splash',{x:t.x})}]);
 }else{
  beats.push(
   /* he rises out of reach; the bubble bursts downward into a waterspout that lifts the hero level with his buttons */
   [.55,.85,u=>{c.fcR=26*ease(u)}],
   [.55,()=>{bub=null;wave=SCN.t;ring(xs,Yb,70,TL);spark(xs,Yb-20,TL,16);sfx('fin_tri_launch',{x:xs});SCN.z=1.16;SCN.fx=lerp(xs,X,.5);SCN.fy=G-90}],
   [.55,.9,u=>{const e=eOut(u),r=rel(FLY);spout=Math.max(0,Yb-(C0.y-r.y)+12)*e;at(xs,Yb-spout,Object.assign({},CR,{sy:.8+.1*e}))}],
   /* the flying stab, flat: a teal trail and a thread of lightning; one tine on each gold button */
   [.9,()=>{sfx('fin_tri_dive',{x:X});scGhost(c,.2)}],
   [.9,1.12,u=>{const e=u*u*(1.6-.6*u),r=rel(FLY),x0=xs+r.x,y0=Yb-spout+r.y-10;tipAt({x:lerp(x0,C0.x,e),y:lerp(y0,C0.y,e)},FLY);if(u>.5&&c.gh.length<3)scGhost(c,.2)}],
   [1.12,()=>{const r=rel(FLY);zap(xs+r.x,C0.y,C0.x,C0.y,.35,1.2,5);streak(xs+r.x,C0.y,C0.x,C0.y,TL,6,.3);
    for(const b of bd.bt){const t=fcPt(c,[4,b[1]],q);impact(t.x,t.y,'#ffffff',0,PI*(f>0?0:1))}flash=Math.max(flash,.2);shake=Math.max(shake,10);sfx('fin_tri_strike',{x:X});el=SCN.t}],
   [1.12,1.9,u=>tipAt(C0,Object.assign({},FLY,{legs:fcAIR,rot:lerp(1.25,1.05,Math.min(1,u*4))}))],
   [1.3,()=>cbolt(0,.25,10)],[1.5,()=>cbolt(1,.3,12)],[1.7,()=>cbolt(2,.4,16)],
   /* he pulls free and backflips off; the spout falls as spray */
   [1.9,()=>{spark(xs,Yb-spout,TL,20);spark(xs,Yb-spout*.5,'#ffffff',8);spout=0;flood=SCN.t}],
   [1.9,2.25,u=>{const p=PZ;if(!p)return;const s=c.fcV||(c.fcV={x:P.x+(p.x||0),y:P.y+(p.y||0)}),e=ease(u);
    at(lerp(s.x,xe,e),lerp(s.y,Yb,e)-40*Math.sin(PI*u),Object.assign({},TK,{rot:-TAU*ease(Math.min(1,u/.85)),ang:-.6}))}],
   [2.25,()=>{sfx('fin_tri_land',{x:xe});spark(xe,Yb-4,TL,8)}],
   [2.25,2.45,u=>at(xe,Yb,fcMix(Object.assign({},PL,{legs:fcLOW}),PL,ease(u)))],
   [2.45,()=>at(xe,Yb,PL)],
   /* still hanging in the air he washes to grey and crumbles to ash, which the spreading water carries away */
   [2,2.4,u=>{grey=ease(u)}],
   [2.4,()=>sfx('fin_count_ash',{x:X})],
   [2.4,3,u=>{q.a=1-ease(u)}],
   [3.65,()=>sfx('fin_end')]);
 }
 const FLY={f,ang:-1.2,rot:1.25,lean:0,legs:fcTRAIL,air:1,back:[-12,-34]};
 /* the strike: the bolt grounds through the body, a crown of water, rings, three small stars at the tines, forks into the floor */
 function strike(){const ts=tines(PZ);el=SCN.t;kz=-1;flash=Math.max(flash,.4);shake=Math.max(shake,16);
  ring(X,Yb,110,TL);ring(X,Yb,60,'#ffffff');for(const t of ts)impact(t.x,t.y,'#ffffff',0);spark(C0.x,C0.y,'#ffffff',10);spark(C0.x,C0.y,TL,14);
  for(let i=0;i<18;i++){const a=-PI/2+(rnd()-.5)*2.2;scPart(c,{k:'drop',x:C0.x,y:C0.y,vx:Math.cos(a)*(120+rnd()*120),vy:Math.sin(a)*(160+rnd()*140),s:2.4+rnd()*1.4,c:rnd()<.4?'#ffffff':TL,l:1})}
  for(let i=0;i<3;i++)zap(C0.x+(i-1)*6,lerp(C0.y,Yb,.45),X+(i-1)*34,Yb,.3,.7,20+i);
  sfx('fin_tri_strike',{x:X})}
 /* the Count: one bolt down one tine, each bigger; he shows black against the flash */
 function cbolt(i,fl,sh){const ts=tines(PZ),t=ts[i];zap(t.x+f*(i-1)*20,camY-20,t.x,t.y,.16,1+.25*i,30+i);flash=Math.max(flash,fl);shake=Math.max(shake,sh);sil=SCN.t;
  spark(t.x,t.y,'#ffffff',8);spark(t.x,t.y,TL,8);sfx('fin_count_bolt',{x:X,p:1-.06*i})}
 /* the trident flying or winding up when the blow landed: put aside for the scene (it is shown in hand) and given back as it was */
 const TRK=['trO','trW','trA','trSw'],keep={};
 const back=()=>{for(const k in keep)P[k]=keep[k]};
 beats.push([d-.001,back]);
 return{d,beats,last:back,
  go(){for(const k of TRK)if(k in P){keep[k]=P[k];P[k]=k==='trO'?null:0}P.x=xe;P.y=Yb;P.f=f;P.on=true;P.vy=0;P.dash=0;SCN.fx=(xs+X)/2;SCN.fy=Yb-(cnt?80:110)},
  tick(dt){scTick(c,dt);const t=SCN.t;
   if(cnt){c.py=lerp(y0,G-34,ease(clamp(t/.3,0,1)))-(c.fcR||0);c.y=G;
    /* ash: grey flakes fall from all over him, then drift along the floor with the water */
    if(t>=2.3&&t<3.05&&ash.length<70)for(let i=0;i<2;i++){const p=fcPt(c,[(rnd()-.5)*36,-62+rnd()*92],q);ash.push({x:p.x,y:p.y,vx:(rnd()-.5)*20,vy:20+rnd()*40,s:2+rnd()*2,l:Math.min(1.4,d-.4-t),m:1.4})}
    for(const a of ash){a.l-=dt;if(a.y<Yb-1){a.vy=Math.min(a.vy+60*dt,70);a.x+=a.vx*dt;a.y+=a.vy*dt}else{a.y=Yb-1;if(!a.fl){a.fl=1;a.vx=(a.x<X?-1:1)*(30+rnd()*40)}a.x+=a.vx*dt;a.vx*=Math.pow(.5,dt)}}
    ash=ash.filter(a=>a.l>0)}
   else if(el>0&&t-el<.4){q.dx=(Math.floor(t*60)%2?1:-1)}else q.dx=0;
   if(gey>0&&t-gey<.35&&PZ&&Math.floor(t/.03)!==Math.floor((t-dt)/.03))spark(P.x+(PZ.x||0),P.y+(PZ.y||0)-10,TL,1);
   if(c.fcV&&t<1.7)c.fcV=null},
  bk(){const t=SCN.t;
   if(dim>0){g.fillStyle='rgba(6,10,28,'+dim.toFixed(3)+')';g.fillRect(cam-60,camY-60,W+120,H+120)}
   if(cnt&&q.a>0){g.globalAlpha=.25*q.a*clamp(1-(c.fcR||0)/40,.4,1);g.fillStyle='#000000';g.beginPath();g.ellipse(c.px,G+2,20,5,0,0,TAU);g.fill();g.globalAlpha=1}
   /* the water: the wave racing out both ways, the geyser, the spout, the spreading flood */
   if(wave>0&&t-wave<.35){const u=(t-wave)/.35,R=lerp(40,120,eOut(u));g.globalAlpha=1-u;crescent(xs,Yb,R,-1.35,-.05,TL,.3,.4);crescent(xs,Yb,R,PI+1.35,PI+.05,TL,.3,.4);g.globalAlpha=1}
   if(gey>0&&t-gey<.4){const u=(t-gey)/.4,a=1-u*u,h=150*eOut(Math.min(1,u*3));pillar(xs,Yb,40,h,TL,.8*a);pillar(xs,Yb,12,h,'#ffffff',.9*a)}
   if(cnt&&spout>0){const w=26+3*Math.sin(t*30);pillar(xs,Yb,w,spout+8,TL,.85);pillar(xs,Yb,10,spout+8,'#ffffff',.7);g.fillStyle='rgba(191,248,238,.75)';g.beginPath();g.ellipse(xs,Yb-spout,w*.6,5,0,0,TAU);g.fill()}
   if(flood>0){const u=clamp((t-flood-.3)/1,0,1);if(u>0&&u<1){g.globalAlpha=.4*(1-u);g.fillStyle=TL;g.beginPath();g.ellipse(X,Yb,lerp(20,140,eOut(u)),4,0,0,TAU);g.fill();g.globalAlpha=1}}
   /* the boss: electrified (white and navy), black against a bolt, washed grey; the golem's core quenched under a grey-blue disc */
   const e=el>0?t-el:-1,ed=cnt?.7:gol?.25:.4;let tint=null,ta=0;
   if(sil>0&&t-sil<.04){tint='#000000';ta=1}else if(e>=0&&e<ed){tint=Math.floor(t*24)%2?'#ffffff':NV;ta=.85}
   else if(!cnt&&e>=ed&&e<.95&&Math.floor(t*14)%5===0){tint='#ffffff';ta=.55}else if(grey>0){tint='#6a6470';ta=.85*grey}
   const disc=gol&&quench>0?{x:1,y:-26,r:7,c:mix(c.fcCore,'#50606c',quench),a:1}:null;
   fcPic(c,Object.assign({},q,{tint,ta,disc}));
   if(cnt)for(const a of ash){g.globalAlpha=clamp(a.l/.4,0,1)*.9;g.fillStyle=a.fl?'#8a8490':'#6a6470';g.fillRect(a.x-a.s/2,a.y-a.s/2,a.s,a.s*.7)}g.globalAlpha=1;
   /* the bolt grounds through the body */
   if(!cnt&&el>0&&t-el<.25){const a=1-(t-el)/.25;pillar(X,Yb,30,Yb-camY+20,TL,.7*a);pillar(X,Yb,12,Yb-camY+20,'#ffffff',a)}
   scGhosts(c,TL)},
  fr(){const t=SCN.t;
   if(bub)fcBub(bub.x,bub.y,bub.rx,bub.ry,bub.a);
   /* small sparks of lightning on the tines while it swells, and the crackle after the bolt */
   if(PZ&&(t-tk<.06&&t<.6||kz>0&&t-kz<.25&&t-kz>.1)){const ts=tines(PZ),k=Math.floor(t*20);if(kz>0&&t>kz)halo(ts[1].x,ts[1].y,24,'#ffffff',.6);
    for(let i=0;i<3;i++){const p=ts[i],a=hsh(i,k)*TAU,l=t<.6?6:10;fcZig(p.x,p.y,p.x+Math.cos(a)*l,p.y+Math.sin(a)*l,k+i,3,2,1,3,TL,1)}}
   for(const b of bolts){const u=(t-b.t)/b.l;if(u<0||u>=1)continue;fcZig(b.x0,b.y0,b.x1,b.y1,b.sd,b.w>1.3?7:6,b.w>1.3?14:10,3*b.w,7*b.w,TL,1-u*u)}
   /* electrified: little forks crawl over the body */
   const e=el>0?t-el:-1;if(e>=0&&e<(cnt?.75:.45)){const k=Math.floor(t*25);for(let i=0;i<2;i++){const a=fcPt(c,[(hsh(i,k)-.5)*30,-hsh(i+5,k)*(c.h/c.ps)],q),b=fcPt(c,[(hsh(i+9,k)-.5)*30,-hsh(i+13,k)*(c.h/c.ps)],q);fcZig(a.x,a.y,b.x,b.y,k+i*7,4,5,1.2,4,TL,1)}}
   if(spl>0&&t-spl<.25){const k=Math.floor(t*25);for(let i=0;i<2;i++){const a=fcPt(c,[(hsh(i,k)-.5)*20,-hsh(i+3,k)*30],q);fcZig(a.x,a.y,a.x+(hsh(i+7,k)-.5)*30,a.y-8,k+i,3,4,1,3,TL,.8)}}
   /* steam bursting from the golem's cracks and core */
   if(steam>0&&t-steam<.5&&Math.floor((t-steam)/.1)!==c.fcSm){c.fcSm=Math.floor((t-steam)/.1);const pts=[[1,-26],[-8,-32],[7,-35],[-6,-22],[1,-26]],p=fcPt(c,pts[c.fcSm%5],q);
    for(let i=0;i<3;i++)scPart(c,{k:'dust',x:p.x,y:p.y,vx:(rnd()-.5)*60,vy:-60-rnd()*50,s:12+rnd()*8,c:'rgba(235,240,245,.55)',l:.9})}
   if(steam>0&&t-steam<.6){const p=fcPt(c,[1,-26],q),a=1-(t-steam)/.6;pillar(p.x,p.y,16,90*(1-a*.5),'#ffffff',.4*a)}
   /* the shower: forty thin slanting lines over the view */
   if(rain>0&&!cnt){const u=(t-rain)/1;if(u<1){g.strokeStyle='rgba(200,230,255,'+(.5*Math.min(1,u*5)*(1-u*u)).toFixed(3)+')';g.lineWidth=1.2;g.beginPath();
    for(let i=0;i<40;i++){const x=cam+((hsh(i,3)*W+t*120+i*37)%W),y=camY+((hsh(i,9)*H+t*620)%H);g.moveTo(x,y);g.lineTo(x-5,y+16)}g.stroke()}}
   scParts(c)}}};
