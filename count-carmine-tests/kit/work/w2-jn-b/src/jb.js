/* ---------- three more journeys (prefix jb): the torch-lit cave (4), the graveyard path by lantern (5) and the lava crossing (6) ----------
   Built on the journey system above (jnDef, jnHero, jnLayer ...) after the director's storyboards. Every position in them is worked out from
   the scene clock s.t, so a skip, a slow frame or a test that only steps lands on the same picture. Shared helpers:
    jbHero(x,y,o,pz)  the real hero through jnHero in a pose of its own (pz: a PZ object, see drawP). PZ, the lean, the somersault and the draw
                      sweep are put back afterwards, so nothing of the journey stays on the hero
    jbWalk(ph)        the legs of the walk cycle at stride phase ph (under a PZ the hero does not walk by himself)
    jbHand(x,y,sc,f,pz,h)  where a body point h ([x,y] in body units, as the PZ hands) lands on screen for a hero drawn by jbHero at x,y
    jbBlend(a,b,u)    a pose part way from a to b (numbers and lists are lerped)
    jbDark(s,a,col,holes)  darkness over the screen at alpha a with soft lit holes [x,y,r,k]: painted at a quarter size, then one scaled copy
    jbAdd, jbStepPt, jbDrawPt  the journey's own particles in s.pt (the game's spark, ring ... are not drawn during a journey and would
                      pop up on the island afterwards)
    jbSil(s,k,fn)     a flat black silhouette of the hero, built once per pose key k (fn(x,y) draws the hero with the feet at x,y)
    jbBan(s,col)      the boss banner (a mini boss island's exit): 22 x 70, swallow-tailed, a gold ring for its emblem, built once */
const JBH={};
function jbHero(x,y,o,pz){const sv=[PZ,P.ln,P.flip,P.wsw,P.jt];PZ=pz?Object.assign({nb:1},pz):null;
 try{jnHero(x,y,o)}finally{PZ=sv[0];P.ln=sv[1];P.flip=sv[2];P.wsw=sv[3];P.jt=sv[4]}}
const jbWalk=ph=>[-.64*Math.sin(ph),.1+Math.max(0,Math.cos(ph)),.64*Math.sin(ph),.1+Math.max(0,-Math.cos(ph))];
function jbHand(x,y,sc,f,pz,h){const L=pz.legs||[0,0,0,0],e=(t,k)=>11*Math.cos(t)+14*Math.cos(t+k),hip=pz.air?0:(25-Math.max(e(L[0],L[1]),e(L[2],L[3])))*.9,
 a=pz.lean||0,c=Math.cos(a),sn=Math.sin(a),px=h[0],py=h[1]+hip;return[x+sc*f*(px*c-py*sn),y+sc*(px*sn+py*c)]}
function jbBlend(a,b,u){if(u<=0)return a;if(u>=1)return b;const o=Object.assign({},b);
 for(const k in b){const p=a[k],q=b[k];if(typeof q==='number'&&typeof p==='number')o[k]=lerp(p,q,u);else if(Array.isArray(q)&&Array.isArray(p))o[k]=q.map((v,i)=>lerp(p[i],v,u))}return o}
function jbHoleCv(){let h=JBH.h;if(!h){h=JBH.h=document.createElement('canvas');h.width=h.height=64;const c=h.getContext('2d'),q=c.createRadialGradient(32,32,0,32,32,32);
  q.addColorStop(0,'rgba(0,0,0,1)');q.addColorStop(.4,'rgba(0,0,0,.88)');q.addColorStop(.75,'rgba(0,0,0,.35)');q.addColorStop(1,'rgba(0,0,0,0)');c.fillStyle=q;c.fillRect(0,0,64,64)}return h}
function jbDark(s,a,col,holes){
 let d=s.dk;if(!d){d=s.dk=document.createElement('canvas');d.width=200;d.height=113}
 const x=d.getContext('2d');x.globalCompositeOperation='source-over';x.globalAlpha=1;x.clearRect(0,0,200,113);x.globalAlpha=clamp(a,0,1);x.fillStyle=col;x.fillRect(0,0,200,113);
 const h=jbHoleCv();x.globalCompositeOperation='destination-out';
 for(const o of holes){if(!(o[2]>0))continue;x.globalAlpha=o[3]===undefined?1:clamp(o[3],0,1);x.drawImage(h,(o[0]-o[2])/4,(o[1]-o[2])/4,o[2]/2,o[2]/2)}
 x.globalCompositeOperation='source-over';x.globalAlpha=1;g.drawImage(d,0,0,W,H)}
/* a copy of picture cv with the night painted in: colour col at alpha a over what it shows, less inside the soft holes [x,y,r,k] */
function jbDim(cv,col,a,holes){const w=cv.lw,h=cv.lh,p=mkCv(w,h),d=mkCv(w,h);
 onto(d[1],()=>{g.globalAlpha=a;g.fillStyle=col;g.fillRect(0,0,w,h);g.globalAlpha=1;g.globalCompositeOperation='destination-out';for(const o of holes||[]){g.globalAlpha=o[3];g.drawImage(jbHoleCv(),o[0]-o[2],o[1]-o[2],o[2]*2,o[2]*2)}});
 onto(p[1],()=>{g.drawImage(cv,0,0,w,h);g.globalCompositeOperation='source-atop';g.drawImage(d[0],0,0,w,h)});return p[0]}
/* the rim of a pool of light: clear in the middle, colour col at alpha a at the edge. A scene drawn darkened (jbDim) is drawn again in its
   true colours clipped to a circle round the light, and this ring over it shades the edge back into the dark: the same picture as a darkness
   over the screen with a soft hole, without laying a picture over the whole screen each frame */
function jbRing(col,a){const c=document.createElement('canvas');c.width=c.height=128;const x=c.getContext('2d'),q=x.createRadialGradient(64,64,0,64,64,64),k=rgbOf(col).join(',');
 q.addColorStop(0,'rgba('+k+',0)');q.addColorStop(.4,'rgba('+k+','+(a*.12).toFixed(3)+')');q.addColorStop(.75,'rgba('+k+','+(a*.62).toFixed(3)+')');q.addColorStop(1,'rgba('+k+','+a+')');x.fillStyle=q;x.fillRect(0,0,128,128);return c}
/* jnTile drawing only the part of the strip inside the box b=[x0,y0,x1,y1] (a small pool of light needs no whole strips) */
function jbTileR(cv,x,y,b){const w=cv.lw,k=cv.width/w;let a=x%w;if(a>0)a-=w;
 for(;a<W;a+=w){const x0=Math.max(b[0],a),x1=Math.min(b[2],a+w),y0=Math.max(b[1],y),y1=Math.min(b[3],y+cv.lh);if(x1>x0&&y1>y0)g.drawImage(cv,(x0-a)*k,(y0-y)*k,(x1-x0)*k,(y1-y0)*k,x0,y0,x1-x0,y1-y0)}}
/* particles: k 'sp' a dot, 'rg' a ring on the ground, 'dr' a falling drip, 'sm' a soft puff of steam (added light), 'mo' a rune mote ('bb', a lava bubble, is drawn by its journey); gl: glows;
   fl: the floor (a drip that reaches it is gone, and its on(p) runs) */
function jbAdd(s,o){if(s.pt.length<90)s.pt.push(Object.assign({vx:0,vy:0,gv:0,l:.5,s:2,c:'#ffd27a',k:'sp'},o,{m:o.l||.5}))}
function jbStepPt(s,dt){for(let i=s.pt.length-1;i>=0;i--){const p=s.pt[i];p.l-=dt;p.vy+=p.gv*dt;p.x+=p.vx*dt;p.y+=p.vy*dt;
 if(p.fl!==undefined&&p.y>=p.fl){p.l=0;if(p.on)p.on(p)}if(p.l<=0)s.pt.splice(i,1)}}
function jbDrawPt(s,ox,oy){const al=g.globalAlpha;oy=oy||0;
 for(const pass of [0,1]){if(pass)g.globalCompositeOperation='lighter';
  for(const p of s.pt){if(!p.gl!==!pass||p.k==='bb')continue;const u=p.l/p.m,x=p.x-ox*(p.p===undefined?1:p.p),y=p.y-oy;
   if(p.k==='rg'){const r=p.R*(1.15-u);g.globalAlpha=al*u*(p.a||.8);g.strokeStyle=p.c;g.lineWidth=1.2;g.beginPath();g.ellipse(x,y,r,r*.3,0,0,TAU);g.stroke()}
   else if(p.k==='dr'){g.globalAlpha=al*.85;g.fillStyle=p.c;g.fillRect(x-.8,y-5,1.6,5)}
   else if(p.k==='sm'){g.globalAlpha=al;halo(x,y,p.s*(1.7-u)*1.5,p.c,u*(p.a||.35))}
   else if(p.k==='mo'){g.globalAlpha=al*Math.min(1,u*2);g.fillStyle=p.c;g.beginPath();g.moveTo(x,y-p.s);g.lineTo(x+p.s*.7,y);g.lineTo(x,y+p.s);g.lineTo(x-p.s*.7,y);g.closePath();g.fill()}
   else{g.globalAlpha=al*Math.min(1,u*1.6);g.fillStyle=p.c;g.fillRect(x-p.s/2,y-p.s/2,p.s,p.s)}}}
 g.globalAlpha=al;g.globalCompositeOperation='source-over'}
function jbSil(s,k,fn){const L=s.sil||(s.sil={});let c=L[k];
 if(!c){const p=mkCv(160,150);onto(p[1],()=>{fn(80,140);g.globalCompositeOperation='source-in';g.fillStyle='#000000';g.fillRect(0,0,160,150)});c=L[k]=p[0]}return c}
function jbBan(s,col){return jnLayer(s,'ban',30,84,()=>{const d=mix(col,'#000000',.25);
 g.fillStyle='#2a1c14';g.fillRect(1,2,28,4);
 g.fillStyle=d;g.beginPath();g.moveTo(3,5);g.lineTo(27,5);g.lineTo(27,80);g.lineTo(15,70);g.lineTo(3,80);g.closePath();g.fill();
 g.fillStyle=col;g.beginPath();g.moveTo(6,5);g.lineTo(24,5);g.lineTo(24,74);g.lineTo(15,65);g.lineTo(6,74);g.closePath();g.fill();
 g.fillStyle='rgba(255,255,255,.14)';g.fillRect(6,5,5,62);
 g.strokeStyle='#ffd24a';g.lineWidth=2.2;circ(15,30,6.5);g.stroke();g.fillStyle='#ffd24a';circ(15,30,2);g.fill()})}
/* the hero's torch: the hand at x,y pointing at angle a (screen radians); returns where its flame sits */
function jbTorch(x,y,a,sc){const c=Math.cos(a),sn=Math.sin(a),L=14*sc;g.lineCap='round';
 g.strokeStyle='#5a3a1e';g.lineWidth=2.6*sc;g.beginPath();g.moveTo(x-c*4*sc,y-sn*4*sc);g.lineTo(x+c*L*.72,y+sn*L*.72);g.stroke();
 g.strokeStyle='#2e1a0c';g.lineWidth=3.8*sc;g.beginPath();g.moveTo(x+c*L*.68,y+sn*L*.68);g.lineTo(x+c*L,y+sn*L);g.stroke();
 return[x+c*L,y+sn*L]}

/* ---- (4) the waking cavern: a torch-lit tunnel for the quarry, arcane and volcano islands ----
   world units = screen units at zoom 1, the camera at cx, the floor at y 360. The hero kneels in the dark striking sparks off his weapon into a
   torch, walks with it raised, touches one dull crystal (a rune, a lava seam) and light runs from it through the whole cave while the camera
   pulls back; the sleeping bats flush over his head, and he walks out into the daylight of the exit with the boss's banners on either side.
   Departures from the storyboard: no camp flint branch exists outside camp, so he kneels and strikes his own weapon over the torch head */
const JBC={GY:360,EX:560,SC:1.2,
 /* the 16 dull nodes: x, y, parallax (1 the near walls, columns, ceiling and floor; .45 the far back wall), turn (0 grows up), size */
 N:[[366,303,1,-1.25,1],[384,205,1,-1.5,.85],[142,250,1,1.5,.8],[205,58,1,3.14,.9],[300,62,1,3.34,.75],[440,56,1,2.94,.95],[560,60,1,3.14,.8],[690,58,1,3.29,.9],[780,64,1,3.14,.75],
  [60,215,.45,.2,.65],[175,285,.45,-.2,.7],[262,190,.45,.1,.6],[345,262,.45,-.1,.7],[180,366,1,.15,.85],[470,368,1,-.2,.9],[640,366,1,.1,.8]],
 BAT:[[372,150],[398,160],[425,146],[448,163],[470,152],[494,160]]};
const jbCvx=t=>t<1.25?250:t<2.3?250+80*(t-1.25):t<4?334:334+100*(t-4);   /* the hero's x at time t */
const jbCvv=t=>t<1.25?0:t<2.3?80:t<4?0:100;                               /* and his speed */
const jbCvc=x=>Math.max(0,(x-300)*.75);                                  /* the camera for that x */
/* his poses: back = the torch hand, td = the torch's angle in the body (-1.57 straight up) */
const JBCP={kneel:{legs:[-1.2,1.5,.5,2.2],lean:.34,ang:.95,back:[9,-31],td:-.2},torch:{ang:.45,off:2,back:[10,-46],lean:.08,td:-1.35},
 reach:{ang:.15,off:0,back:[12,-41],legs:[-.46,.3,.4,.12],lean:.15,td:-.75},low:{ang:.15,off:0,back:[9,-31],legs:[-.55,1.1,.3,.9],lean:.25,td:-1.05},
 look:{ang:.15,off:0,back:[8,-42],legs:[-.46,.3,.4,.12],lean:.02,td:-1.45}};
/* the pose at time t (with the walk legs at stride phase ph) and a key for its silhouette */
function jbCvPose(t,ph){const C=JBCP,W8=Math.round(((ph%TAU)+TAU)%TAU/TAU*8)%8,walk=Object.assign({},C.torch,{legs:jbWalk(ph)});
 if(t<.95){const st=[.4,.6,.8].find(v=>t<v&&t>v-.14),up=st?clamp(1-(st-t)/.14,0,1):0;return[Object.assign({},C.kneel,{ang:1.05-1.35*up}),'kneel']}
 if(t<1.25)return[jbBlend(C.kneel,Object.assign({},C.torch,{legs:jbWalk(0)}),jnE((t-.95)/.3)),'rise'];
 if(t<2.3)return[walk,'w'+W8];
 if(t<2.85)return[jbBlend(walk,C.reach,jnE((t-2.3)/.12)),'reach'];
 if(t<3.2)return[jbBlend(C.reach,C.low,jnE((t-2.85)/.1)*jnE((3.2-t)/.1)),t<3.1?'low':'reach'];
 if(t<3.55)return[C.reach,'reach'];
 if(t<4)return[jbBlend(C.reach,C.look,jnE((t-3.55)/.15)),'look'];
 return[jbBlend(C.look,walk,jnE((t-4)/.15)),'w'+W8]}
/* one node at X,Y: dull (d), its lit picture at alpha u, a lava seam's veins grown to gw */
function jbNode(s,n,X,Y,d,u,gw){g.save();g.translate(X,Y);g.rotate(n.rot);g.scale(n.sz,n.sz);
 if(d)g.drawImage(s.nimg[0],-22,-40,44,44);
 if(u>0){if(s.nimg[1]){g.globalAlpha*=u;g.drawImage(s.nimg[1],-22,-40,44,44)}
  else{g.translate(0,-14);g.lineCap='round';const al=g.globalAlpha;
   for(const pass of [0,1]){g.strokeStyle=pass?'#ffd24a':s.GL;g.lineWidth=pass?1.2:3;g.globalAlpha=al*(pass?.5:.95)*Math.min(1,u*2);
    for(const v of n.vein){const m=Math.max(1,Math.round((v.length-1)*gw));g.beginPath();g.moveTo(v[0][0],v[0][1]);for(let j=1;j<=m;j++)g.lineTo(v[j][0],v[j][1]);g.stroke()}}}}
 g.restore()}
/* once the whole cave is awake its walls are painted again, lit: the darkness (.35) with the glow holes, the lit nodes and their halos baked in,
   so the last seconds need no darkness over the screen. One picture per frame from 2.6 s, all of them by 3.8 s */
function jbCvLit(s,k){
 const b=s[k],w=b.lw,h=b.lh,GY=JBC.GY,oy=k==='floor'?GY-50:0,ns=s.nd.filter(n=>n.h===k),p=mkCv(w,h),d=mkCv(w,h);
 onto(d[1],()=>{g.globalAlpha=.35;g.fillStyle=s.dark;g.fillRect(0,0,w,h);g.globalAlpha=1;g.globalCompositeOperation='destination-out';const hc=jbHoleCv();
  for(const n of ns){const r=50*n.sz*1.15;g.drawImage(hc,n.x-r,n.y-oy-r,r*2,r*2)}
  if(k==='exit'){archPath(140,92,124,228);g.fill()}});
 onto(p[1],()=>{g.drawImage(b,0,0,w,h);g.globalCompositeOperation='source-atop';g.drawImage(d[0],0,0,w,h);g.globalCompositeOperation='source-over';
  for(const n of ns)jbNode(s,n,n.x,n.y-oy,0,1,1);for(const n of ns)halo(n.x,n.y-oy,36*n.sz,s.GL,.35)});
 s.lit[k]=p[0]}
jnDef('cave',{pick:(f,t)=>t.goal==='rest'||t.goal==='boss'?0:t.th==='quarry'||t.th==='arcane'?2:t.th==='volcano'?1:0,dur:6.4,
 start(s){
  const c=s.th,GY=JBC.GY,GL=c.glow||c.orb||'#ffd27a',mt=c.mt,dk=c.dirt,gr=c.gr,kind=c.crys?'crys':c.rune?'rune':'lava',r=jnR(Math.floor(s.rd*1e5)+41);
  Object.assign(s,{GL,nk:kind,pt:[],wt:0,et:0,dt:1.3,dk:null,bats:JBC.BAT.map((b,i)=>({x:b[0],y:b[1],st:0,tw:r()*6,i,a:0,vx:0,vy:0,rt:PI,sx:.5})),
   dark:mix(dk[1],'#000000',.5),ban:s.to.goal==='mini'&&MB[s.to.mini]?MB[s.to.mini].col:''});
  /* the nodes and the order they wake in: by distance from the first, as seen when it is touched */
  const cx0=jbCvc(334);s.nd=JBC.N.map((n,i)=>({x:n[0],y:n[1],p:n[2],rot:n[3],sz:n[4],i,
   vein:kind==='lava'?[0,1,2].map(k=>{const pts=[[0,0]];let x=0,y=0,a=k?(k===1?-.7:2.4):(r()<.5?0:PI);for(let j=0;j<(k?3:5);j++){a+=(r()-.5)*.9;x+=Math.cos(a)*6;y+=Math.sin(a)*6;pts.push([x,y])}return pts}):null}));
  const sx=n=>n.x-cx0*n.p,o=s.nd[0];s.nd.slice(1).sort((a,b)=>Math.hypot(sx(a)-sx(o),a.y-o.y)-Math.hypot(sx(b)-sx(o),b.y-o.y)).forEach((n,k)=>{n.tw=2.55+(k+1)*.06});o.tw=2.5;
  /* the far back wall: rock in courses, deep arches, distant columns */
  s.bk=jnLayer(s,'bk',1100,H,()=>{const q=jnR(5);
   g.fillStyle=lg(0,0,0,H,mix(dk[1],'#000000',.3),mix(mt[0],dk[0],.5),mix(dk[1],'#000000',.2));g.fillRect(0,0,1100,H);
   g.strokeStyle=hexA(mix(dk[1],'#000000',.5),.5);g.lineWidth=1.5;for(let y=90;y<GY;y+=26+q()*10){g.beginPath();g.moveTo(0,y);for(let x=0;x<=1100;x+=55)g.lineTo(x,y+Math.sin(x*.011+y)*4);g.stroke()}
   for(let i=0;i<5;i++){const x=110+i*220+q()*30,w=110+q()*40,h=210+q()*50;
    g.fillStyle=mix(dk[1],'#000000',.45);archPath(x,GY-h,w,h);g.fill();g.strokeStyle=hexA(mix(mt[1],'#ffffff',.15),.5);g.lineWidth=3;archPath(x,GY-h-4,w+8,h+4);g.stroke();
    g.fillStyle=mix(dk[1],'#000000',.62);archPath(x,GY-h*.7,w*.55,h*.7);g.fill()}
   for(let i=0;i<4;i++){const x=q()*1100,w=26+q()*14;g.fillStyle=lg(x-w/2,0,x+w/2,0,mix(mt[1],dk[1],.3),mix(mt[0],'#ffffff',.08),mix(mt[1],'#000000',.3));g.fillRect(x-w/2,0,w,GY);
    for(const o of [-1100,1100])if(x+o>-w&&x+o<1100+w)g.fillRect(x+o-w/2,0,w,GY)}
   g.fillStyle=hexA(mix(mt[0],'#ffffff',.2),.25);for(let i=0;i<60;i++){g.beginPath();el(q()*1100,80+q()*(GY-80),2+q()*4,1+q()*2);g.fill()}
   g.fillStyle=mix(dk[1],'#000000',.25);g.fillRect(0,GY-6,1100,H-GY+6)});
  /* the ceiling with its stalactites, and the floor with pebbles, a puddle and little stalagmites (strips that repeat sideways) */
  s.ceil=jnLayer(s,'ceil',1300,150,()=>{const q=jnR(7),base=mix(mt[1],'#000000',.35);
   g.fillStyle=lg(0,0,0,70,mix(base,'#000000',.4),base);g.beginPath();g.moveTo(0,0);g.lineTo(1300,0);for(let x=1300;x>=0;x-=20)g.lineTo(x,52+Math.sin(x*.03)*6+q()*8);g.closePath();g.fill();
   for(let i=0;i<34;i++){const x=q()*1300,w=6+q()*14,l=30+q()*80;g.fillStyle=lg(x-w,0,x+w,0,mix(base,'#000000',.3),mix(mt[0],'#ffffff',.12),mix(base,'#000000',.2));
    for(const o of [-1300,0,1300]){const X=x+o;if(X<-w||X>1300+w)continue;g.beginPath();g.moveTo(X-w,50);g.quadraticCurveTo(X-w*.3,50+l*.6,X,50+l);g.quadraticCurveTo(X+w*.3,50+l*.6,X+w,50);g.closePath();g.fill()}}
   g.strokeStyle=hexA(mix(mt[0],'#ffffff',.3),.35);g.lineWidth=1;for(let i=0;i<30;i++){const x=q()*1300;g.beginPath();g.moveTo(x,8+q()*30);g.lineTo(x+8+q()*12,14+q()*30);g.stroke()}});
  s.floor=jnLayer(s,'floor',1300,H-GY+52,()=>{const q=jnR(9),h=H-GY+16;g.save();g.translate(0,36);
   g.fillStyle=lg(0,12,0,h,mix(gr[0],dk[1],.35),mix(gr[0],'#000000',.6));g.beginPath();g.moveTo(0,h);g.lineTo(0,14);for(let x=0;x<=1300;x+=16)g.lineTo(x,12+Math.sin(x*.05)*1.5+q()*2.5);g.lineTo(1300,h);g.closePath();g.fill();
   g.fillStyle=hexA(mix(gr[1],'#ffffff',.2),.4);g.fillRect(0,12,1300,2);
   for(let i=0;i<90;i++){const x=q()*1300,y=18+q()*(h-22);g.fillStyle=q()<.5?mix(gr[1],dk[1],.4):mix(gr[0],'#000000',.4);g.beginPath();el(x,y,1.5+q()*3.5,1+q()*1.6);g.fill()}
   for(let i=0;i<5;i++){const x=q()*1300;g.fillStyle=hexA(mix(GL,'#ffffff',.5),.12);g.beginPath();el(x,30+q()*30,30+q()*20,3+q()*2);g.fill()}
   for(let i=0;i<14;i++){const x=q()*1300,w=5+q()*8,hh=8+q()*22;g.fillStyle=lg(x-w,0,x+w,0,mix(mt[1],'#000000',.3),mix(mt[0],'#ffffff',.1),mix(mt[1],'#000000',.4));g.beginPath();g.moveTo(x-w,14);g.quadraticCurveTo(x-w*.2,14-hh*.6,x,14-hh);g.quadraticCurveTo(x+w*.2,14-hh*.6,x+w,14);g.closePath();g.fill()}g.restore()});
  /* a column, floor to ceiling (drawn at three places), and a dark stalagmite that passes close in front */
  s.col=jnLayer(s,'col',60,GY+4,()=>{const q=jnR(11),w=60;g.fillStyle=lg(0,0,w,0,mix(mt[1],'#000000',.45),mix(mt[0],'#ffffff',.12),mix(mt[0],dk[0],.3),mix(mt[1],'#000000',.5));
   g.beginPath();g.moveTo(2,GY+4);g.quadraticCurveTo(14,GY*.75,12,GY*.5);g.quadraticCurveTo(8,GY*.2,0,0);g.lineTo(w,0);g.quadraticCurveTo(w-9,GY*.25,w-12,GY*.5);g.quadraticCurveTo(w-14,GY*.75,w-2,GY+4);g.closePath();g.fill();
   g.strokeStyle=hexA(mix(mt[1],'#000000',.5),.6);g.lineWidth=1.4;for(let i=0;i<9;i++){const y=30+i*38+q()*10;g.beginPath();g.moveTo(14,y);g.quadraticCurveTo(30,y+5,w-14,y);g.stroke()}
   g.strokeStyle=hexA(mix(mt[0],'#ffffff',.35),.35);g.beginPath();g.moveTo(22,40);g.quadraticCurveTo(26,GY*.5,22,GY-20);g.stroke()});
  s.fg=jnLayer(s,'fg',110,150,()=>{g.fillStyle=mix(dk[1],'#000000',.55);g.beginPath();g.moveTo(0,150);g.quadraticCurveTo(30,90,48,8);g.quadraticCurveTo(58,60,76,90);g.quadraticCurveTo(92,110,110,150);g.closePath();g.fill();
   g.strokeStyle=hexA(mix(mt[0],'#ffffff',.2),.25);g.lineWidth=2;g.beginPath();g.moveTo(46,16);g.quadraticCurveTo(40,80,22,140);g.stroke()});
  /* the exit: a rock frame round an arch of daylight (the boss's banners hang either side on a mini boss island) */
  s.exit=jnLayer(s,'exit',280,320,()=>{const q=jnR(13),fr=mix(mt[0],dk[1],.4);
   g.fillStyle=lg(0,0,0,320,c.sky[1],c.sky[2]);archPath(140,92,124,228);g.fill();
   g.fillStyle=hexA(mix(mt[1],c.sky[2],.55),.9);g.beginPath();g.moveTo(78,320);for(let x=78;x<=202;x+=12)g.lineTo(x,262-Math.abs(Math.sin(x*.07))*24-q()*8);g.lineTo(202,320);g.closePath();g.fill();
   g.fillStyle=hexA(mix(gr[1],c.sky[2],.4),.9);g.fillRect(78,296,124,24);
   g.fillStyle=lg(0,0,280,0,mix(fr,'#000000',.3),fr,mix(fr,'#000000',.4));g.beginPath();g.moveTo(0,320);g.lineTo(0,60);g.quadraticCurveTo(60,0,140,10);g.quadraticCurveTo(230,0,280,70);g.lineTo(280,320);g.lineTo(202,320);g.lineTo(202,154);g.arc(140,154,62,0,PI,true);g.lineTo(78,320);g.closePath();g.fill();
   g.strokeStyle=hexA(mix(c.sky[2],'#ffffff',.3),.55);g.lineWidth=2.5;g.beginPath();g.moveTo(203,320);g.lineTo(203,154);g.arc(140,154,63,0,PI,true);g.lineTo(77,320);g.stroke();
   g.strokeStyle=hexA(mix(fr,'#000000',.5),.6);g.lineWidth=1.5;for(let i=0;i<12;i++){const x=q()*280,y=30+q()*260;if(Math.abs(x-140)<70&&y>90)continue;g.beginPath();g.moveTo(x,y);g.lineTo(x+10+q()*14,y+4);g.stroke()}
   if(s.ban){const b=jbBan(s,s.ban);g.fillStyle='#2a1c14';for(const x of [52,228]){g.fillRect(x-2,98,4,8);blit(b,x-15,102)}}});
  /* the node pictures: dull and lit (crystals and runes); a lava seam's dull crust (its veins grow each frame) */
  const pr=(x,w,h,a,b,f,e)=>{g.save();g.translate(x,0);g.rotate(a);g.fillStyle=b;g.beginPath();g.moveTo(-w/2,0);g.lineTo(-w/2,-h+w/2);g.lineTo(0,-h);g.lineTo(w/2,-h+w/2);g.lineTo(w/2,0);g.closePath();g.fill();
   g.fillStyle=f;g.beginPath();g.moveTo(-w/2,0);g.lineTo(-w/2,-h+w/2);g.lineTo(0,-h);g.lineTo(0,0);g.closePath();g.fill();g.strokeStyle=e;g.lineWidth=1.1;g.beginPath();g.moveTo(-w/2,0);g.lineTo(-w/2,-h+w/2);g.lineTo(0,-h);g.lineTo(w/2,-h+w/2);g.lineTo(w/2,0);g.moveTo(0,-h);g.lineTo(0,0);g.stroke();g.restore()};
  const node=(lit)=>()=>{g.translate(22,40);
   if(kind==='crys'){const b=lit?GL:mix(mt[1],'#ffffff',.2),f=lit?mix(GL,'#ffffff',.55):mix(mt[1],'#ffffff',.32),e=lit?'#ffffff':mix(mt[0],'#000000',.3);
    pr(-8,9,24,-.35,b,f,e);pr(7,8,20,.4,b,f,e);pr(0,11,32,0,b,f,e);g.fillStyle=mix(mt[1],'#000000',.3);g.beginPath();el(0,0,15,3);g.fill()}
   else if(kind==='rune'){g.translate(0,-18);const k=lit?GL:hexA(mix(mt[1],'#ffffff',.25),.9);
    if(!lit){g.strokeStyle=hexA('#000000',.5);g.lineWidth=2.6;g.beginPath();g.arc(1,1,12,0,TAU);g.stroke()}
    g.strokeStyle=k;g.lineWidth=lit?2.8:2.2;g.beginPath();g.arc(0,0,12,0,TAU);g.moveTo(0,-8);g.lineTo(6,0);g.lineTo(0,8);g.lineTo(-6,0);g.closePath();
    for(const a of [0,PI/2,PI,PI*1.5]){g.moveTo(Math.cos(a)*12,Math.sin(a)*12);g.lineTo(Math.cos(a)*16,Math.sin(a)*16)}g.stroke();
    if(lit){g.strokeStyle='#ffffff';g.lineWidth=1;g.beginPath();g.arc(0,0,12,0,TAU);g.stroke();g.fillStyle='#ffffff';circ(0,0,2);g.fill()}}
   else{g.translate(0,-14);g.strokeStyle=mix(dk[1],'#000000',.5);g.lineWidth=4.5;g.lineCap='round';g.beginPath();g.moveTo(-18,2);g.lineTo(-8,-2);g.lineTo(0,1);g.lineTo(9,-3);g.lineTo(18,0);g.stroke();
    g.strokeStyle='#6a1a0a';g.lineWidth=1;g.stroke()}};
  s.nimg=[jnLayer(s,'nd',44,44,node(0)),kind==='lava'?null:jnLayer(s,'nl',44,44,node(1))];
  /* the dull nodes are painted into the walls once: the back wall, the ceiling or the floor (the three on columns are drawn each frame) */
  for(const n of s.nd){n.h=n.i<3?'col':n.p<1?'bk':n.y<150?'ceil':'floor';if(n.h!=='col')onto(s[n.h].getContext('2d'),()=>jbNode(s,n,n.x,n.y-(n.h==='floor'?GY-50:0),1,0,0))}
  s.lit={};s.lq=['bk','ceil','floor','col','exit'];
  /* before the cave wakes it is drawn from darkened copies (.92), with the torch's pool of light drawn again in true colours */
  s.bkd=mix(s.dark,mix(mt[0],dk[0],.5),.1);s.DK={};for(const k of ['ceil','floor','col','exit','fg'])s.DK[k]=jbDim(s[k],s.dark,.92);s.ring=jbRing(s.dark,.92)},
 step(s,dt){
  const t=s.t,x=jbCvx(t),v=jbCvv(t),GY=JBC.GY;
  if(v>0){s.wt+=v*.085/JBC.SC*dt*1.2;jnStepSfx(s,s.wt,'jn_cave_step')}
  jnAt(s,'f1',.4,'jn_cave_flint');jnAt(s,'f2',.6,'jn_cave_flint',{v:.85});jnAt(s,'f3',.8,'jn_cave_flint');
  if(jnAt(s,'catch',.8,'jn_cave_catch'))sfx('jn_cave_torch',{v:.7});
  jnAt(s,'torch2',3.5,'jn_cave_torch',{v:.6});
  jnAt(s,'wake',2.55,'jn_cave_wake_'+(s.nk==='crys'?'crystal':s.nk==='rune'?'rune':'lava'));
  jnAt(s,'bats',2.85,'jn_cave_bats');jnAt(s,'exit',5.4,'jn_cave_exit');
  /* sparks off the three flint strikes */
  for(const k of [.4,.6,.8])if(jnAt(s,'sp'+k,k)&&s.tp)for(let i=0;i<(k===.8?9:5);i++)jbAdd(s,{x:s.tp[0],y:s.tp[1],vx:(rnd()-.3)*160,vy:-40-rnd()*120,gv:420,l:.25+rnd()*.25,s:1.8,c:'#ffd24a',gl:1});
  /* embers off the flame, drips from the roof */
  if(t>.85&&s.fp&&(s.et-=dt)<=0){s.et=.1;jbAdd(s,{x:s.fp[0]+(rnd()-.5)*4,y:s.fp[1]-10,vx:(rnd()-.5)*20-v*.3,vy:-40-rnd()*35,l:.6,s:1.6,c:'#ffd27a',gl:1})}
  if(t>1.25&&t<5.6&&(s.dt-=dt)<=0){s.dt=.7;const dx=x+(rnd()-.35)*170;jbAdd(s,{k:'dr',x:dx,y:120+rnd()*20,vy:0,gv:900,l:2,c:'#cfe6f0',fl:GY+4,on:p=>{jbAdd(s,{k:'rg',x:p.x,y:GY+5,R:10,l:.5,c:'#cfe6f0'});sfx('jn_cave_drip',{v:.5})}})}
  /* each node as it wakes: three sparks (and two rising rune motes) */
  for(const n of s.nd)if(!n.on&&t>=n.tw){n.on=1;const cx=jbCvc(x),nx=n.x+cx*(1-n.p);
   for(let i=0;i<3;i++)jbAdd(s,{x:nx,y:n.y,vx:(rnd()-.5)*120,vy:-30-rnd()*90,gv:200,l:.4+rnd()*.2,s:2,c:s.GL,gl:1});
   if(s.nk==='rune')for(let i=0;i<2;i++)jbAdd(s,{k:'mo',x:nx+(rnd()-.5)*10,y:n.y,vx:(rnd()-.5)*10,vy:-22-rnd()*14,l:1.4,s:3,c:s.GL,gl:1})}
  /* the bats: asleep, twitching now and then; at 2.85 they drop, turn upright and pour away up and left over his head */
  for(const b of s.bats){b.tw+=dt;
   if(t>=2.85+b.i*.05){const u=t-(2.85+b.i*.05);if(!b.st){b.st=1;b.vy=70;b.vx=0}
    b.rt=PI*(1-jnE(u/.22));b.sx=lerp(.5,1,jnE(u/.18));b.a+=dt*40;b.vx=lerp(0,-(300+b.i*16),jnE((u-.12)/.3));b.vy=u<.18?b.vy+500*dt:lerp(b.vy,-150,Math.min(1,dt*6));
    b.x+=b.vx*dt;b.y+=(b.vy+Math.cos(b.tw*9)*30)*dt}
   else b.a=Math.sin(b.tw*.8)>.93?Math.sin(b.tw*30)*1.2:0}
  jbStepPt(s,dt)},
 draw(s){
  const c=s.th,t=s.t,GY=JBC.GY,sc=JBC.SC,x=jbCvx(t),cx=jbCvc(x),hs=x-cx,lit=t>=.8;
  s.dx=cx-(s.pcx===undefined?cx:s.pcx);s.pcx=cx;
  /* the camera: close on the hero, pulling back while the cave wakes */
  const z=t<2.55?1.25:lerp(1.25,1,jnE((t-2.55)/.9)),q=(z-1)/.25,fx=clamp(lerp(W/2,hs+20,q),W/2/z,W-W/2/z),fy=clamp(lerp(H/2,GY-70,q),H/2/z,H-H/2/z);
  g.save();g.translate(W/2,H/2);g.scale(z,z);g.translate(-fx,-fy);
  /* three ways to light it: dark copies and the torch's pool (before the first node wakes), a darkness with holes (while the cave
     wakes), then the lit copies (jbCvLit) once it is all awake */
  if(t>=2.6&&s.lq.length)do jbCvLit(s,s.lq.shift());while(t>=3.8&&s.lq.length);
  const L=t>=3.8&&!s.lq.length?s.lit:null,DK=t<2.5?s.DK:null;
  /* the pose, the torch hand and where the flame will be */
  const [pz,key]=jbCvPose(t,s.wt),f=t>=3.68&&t<3.9?-1:1,hp=jbHand(hs,GY,sc,f,pz,pz.back),ta=f>0?pz.td+pz.lean:PI-(pz.td+pz.lean),
   tc=Math.cos(ta),tsn=Math.sin(ta),tp=[hp[0]+tc*14*sc,hp[1]+tsn*14*sc],fl=Math.sin(T*17)*5+Math.sin(T*29)*3,ex=JBC.EX-cx,ee=jnE((t-4)/.9);
  /* nodes: dull until woken, then lit (the halos all go together, in one change of blending) */
  const nds=[];for(const n of s.nd)if(!L||n.h==='col')nds.push([n,n.x-cx*n.p,n.y,n.on?clamp((t-n.tw)/.15,0,1):0]);
  const ndraw=(far)=>{for(const [n,X,Y,u] of nds){if((n.p<1)!==far||(!u&&n.h!=='col'))continue;jbNode(s,n,X,Y,n.h==='col',u,clamp((t-n.tw)/.5,0,1))}
   g.globalCompositeOperation='lighter';for(const [n,X,Y,u] of nds){if((n.p<1)!==far||!n.on)continue;const pop=Math.max(0,1-(t-n.tw)/.35);halo(X,Y,(36+pop*20)*n.sz,s.GL,.35+.45*pop)}g.globalCompositeOperation='source-over'};
  /* the cave behind the hero from the pictures P (dark: the dark copies, without what the dark hides anyway) */
  let pb=null;const TL=(cv,X,Y)=>pb?jbTileR(cv,X,Y,pb):jnTile(cv,X,Y);
  const cave=(P,dark)=>{if(dark){g.fillStyle=s.bkd;g.fillRect(0,0,W,H)}else TL(P.bk,-cx*.45,0);   /* (the far wall in the dark is a plain fill: 8% of it shows) */
   /* his shadow thrown huge on the back wall by the torch, swaying with the flame */
   if(!dark&&lit&&t>1.1&&t<5.6){const sil=jbSil(s,key+(f<0?'L':''),(X,Y)=>jbHero(X,Y,{f,sh:false},Object.assign({},pz))),k=1.6*sc*(1+Math.sin(T*11)*.02);
    g.globalAlpha=.4*clamp((t-1.1)/.3,0,1)*clamp((5.6-t)/.4,0,1);g.drawImage(sil,hs-70-80*k+Math.sin(T*7)*3,GY-46-140*k,160*k,150*k);g.globalAlpha=1}
   if(!dark)ndraw(true);
   /* the exit: dim until he walks on, then the daylight floods in */
   blit(P.exit,ex-140,GY-320+4);
   if(ee<1){g.fillStyle=hexA(s.dark,.8*(1-ee));archPath(ex,GY-224,124,228);g.fill()}
   if(ee>0){halo(ex,GY-110,200*ee,c.sky[2],.55*ee);halo(ex,GY-60,90,'#ffffff',.25*ee)}
   const cl=P.col;for(const X of [142,375,800])g.drawImage(cl,X-30-cx,0,60,cl.lh);
   TL(P.ceil,-cx,0);TL(P.floor,-cx,GY-50);
   if(dark)return;ndraw(false);
   /* the sleeping bats hang upside down; flushed, they flip and fly */
   for(const b of s.bats){const X=b.x-cx;if(b.st&&(X<-60||b.y<-40))continue;g.save();g.translate(X,b.y+(b.st?0:8));g.rotate(b.rt);g.scale(.85*b.sx,.85);dBat({a:b.a,hf:0});g.restore()}};
  if(DK){cave(DK,1);
   /* the pool of light: the torch's once it burns, a flash at each strike before */
   const pool=(X,Y,r,a)=>{if(!(r>1&&a>0))return;g.save();g.globalAlpha=a;g.beginPath();g.arc(X,Y,r,0,TAU);g.clip();pb=[X-r,Y-r,X+r,Y+r];cave(s,0);pb=null;g.drawImage(s.ring,X-r,Y-r,r*2,r*2);g.restore()};
   if(lit)pool(tp[0],tp[1]-8,(150+fl)*jnE((t-.8)/.15),1);
   for(const k of [.4,.6,.8])if(t>=k&&t<k+.12)pool(tp[0],tp[1],46,1-(t-k)/.12)}
  else cave(L||s,0);
  /* the torch (behind his hand), the hero, then the flame on top */
  jbTorch(hp[0],hp[1],ta,sc);s.tp=[tp[0]+cx,tp[1]];
  jbHero(hs,GY,{f,sc},pz);
  /* before the torch catches he is only a shape in the dark, lit for a moment by each spark */
  if(t<.95){let k=1;for(const v of [.4,.6,.8])if(t>=v&&t<v+.12)k=Math.min(k,(t-v)/.12);if(t>.8)k*=1-(t-.8)/.15;
   const sil=jbSil(s,key,(X,Y)=>jbHero(X,Y,{f,sh:false},Object.assign({},pz)));g.globalAlpha=.85*k;g.drawImage(sil,hs-80*sc,GY-140*sc,160*sc,150*sc);g.globalAlpha=1}
  if(t>5.1){const sil=jbSil(s,key,(X,Y)=>jbHero(X,Y,{f,sh:false},Object.assign({},pz)));g.globalAlpha=.75*clamp((t-5.1)/.6,0,1);g.drawImage(sil,hs-80*sc,GY-140*sc,160*sc,150*sc);g.globalAlpha=1}
  if(lit){const gr=jnE((t-.8)/.15),v=jbCvv(t);s.fp=s.tp;
   g.globalCompositeOperation='lighter';halo(tp[0],tp[1]-6,60*gr,'#ffa046',.5);if(L)halo(tp[0],tp[1]+20,110,'#ffa046',.22);g.globalCompositeOperation='source-over';
   g.save();g.translate(tp[0],tp[1]);g.transform(1,0,v*.06/20,1,0,0);g.scale(gr,gr);jnFlame(s,0,0,.72,.8,1);g.restore()}
  else{/* a flash of light at each strike, the only light in the dark */
   for(const k of [.4,.6,.8])if(t>=k&&t<k+.1){g.globalCompositeOperation='lighter';halo(tp[0],tp[1],26,'#ffd24a',1-(t-k)/.1);g.globalCompositeOperation='source-over'}}
  jbDrawPt(s,cx);
  for(const X of [70,990])blit((DK||s).fg,X-cx*1.35,GY-80);
  /* while the cave wakes: the darkness, lit by the torch, every woken node and the daylight of the exit */
  if(!L&&!DK){const H0=[[tp[0],tp[1]-8,150+fl]];for(const [n,X,Y,u] of nds)if(n.on)H0.push([X,Y,(50+Math.max(0,1-(t-n.tw)/.35)*14)*n.sz*1.15,u]);
   jbDark(s,lerp(.92,.35,jnE((t-2.55)/1)),s.dark,H0)}
  g.restore();
  if(t>2.6){g.globalAlpha=clamp((t-2.6)/.6,0,1);jnAmb(s.dx*.7);g.globalAlpha=1}}});
sfxDef({
 jn_cave_flint:{w:'cave journey: a weapon struck over the torch in the dark, a click and a spark',vr:[2,15],L:[{ring:'metal',f:2600,d:.12,c:3,v:.28},{noise:'white',hp:3500,d:.05,c:3,v:.45},{tone:'sine',f:[900,500],d:.03,c:3,v:.2}]},
 jn_cave_catch:{w:'cave journey: the torch catches (whoomph)',rv:.3,L:[{noise:'pink',bp:[300,1400,600],q:.9,a:.03,d:.45,c:1.6,v:.6},{tone:'sine',f:[90,160,110],a:.02,d:.35,v:.3},{noise:'white',hp:2500,trem:[30,.6],t:.1,d:.4,v:.12}]},
 jn_cave_torch:{w:'cave journey: the torch crackling as it burns',L:[{noise:'pink',bp:800,q:.7,a:.3,h:1.8,d:3,c:1,v:.2},{noise:'white',bp:2600,q:1,d:.02,c:5,n:12,s:.23,fa:.97,v:.32},{noise:'white',bp:1700,q:1,t:.11,d:.025,c:5,n:8,s:.37,fa:.95,v:.25}]},
 jn_cave_step:{w:'cave journey: a step on stone that echoes',rv:.5,vr:[1.5,20],L:[{noise:'pink',lp:[900,300],a:.002,d:.07,v:.5},{tone:'sine',f:[130,70],d:.05,c:3,v:.3},{noise:'pink',bp:700,t:.13,d:.06,v:.12}]},
 jn_cave_drip:{w:'cave journey: a drop of water plinks into a puddle',rv:.7,vr:[3,20],L:[{tone:'sine',f:[1400,2300],d:.07,c:3,v:.35},{tone:'sine',f:[1500,2400],t:.18,d:.06,c:3,v:.1}]},
 jn_cave_wake_crystal:{w:'cave journey: light runs through the crystals (a rising glassy arpeggio)',rv:.6,L:[{ring:'glass',f:880,n:8,s:.11,ps:[0,3,7,10,12,15,19,24],d:.8,v:.22},{tone:'sine',f:440,vib:[5,.2],a:.4,d:1.6,c:1.5,v:.1}]},
 jn_cave_wake_rune:{w:'cave journey: the runes light up one after another (a rising choir hum)',rv:.6,L:[{tone:'saw',f:[196,294],u:25,lp:[400,1400],vib:[4.5,.15],a:.4,h:.5,d:1.8,c:1.5,v:.22},{tone:'tri',f:[392,587],u:12,vib:[5,.2],a:.5,d:1.7,c:1.5,v:.15},{ring:'bell',f:784,t:.9,d:1,v:.12}]},
 jn_cave_wake_lava:{w:'cave journey: the lava seams split open (a deep crackle and hiss running away)',rv:.3,L:[{noise:'brown',lp:[600,200],a:.05,d:1.4,c:1.4,v:.5},{noise:'white',bp:[1200,5000],q:1,a:.1,d:1.3,c:1.2,v:.22},{noise:'white',bp:2500,d:.02,c:5,n:14,s:.08,fa:.9,v:.3},{tone:'sine',f:[70,45],d:.8,v:.3}]},
 jn_cave_bats:{w:'cave journey: the bats flush (squeaks and a flurry of wings)',L:[{noise:'white',bp:1800,q:2,trem:[36,.9],a:.03,d:1,c:1.5,v:.45},{tone:'sine',f:[3200,4200],n:6,s:.12,ps:[0,3,-2,5,1,4],d:.06,c:3,v:.1}]},
 jn_cave_exit:{w:'cave journey: out of the cave, the air opens out with a far wind',rv:.4,L:[{noise:'pink',bp:[300,900],q:.7,a:.6,d:2.4,c:1.2,v:.35},{noise:'white',bp:[1200,2400],q:3,a:.8,d:2.2,c:1.2,v:.08}]}});
