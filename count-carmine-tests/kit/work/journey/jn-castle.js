/* ---- the castle road: only on the way to Count Carmine. A causeway and a long stair up to his castle under the blood moon; torches
   flare as the hero passes, bats burst from the towers, the great doors swing open and the hero walks into the light of the hall ----
   world units: the causeway at y=0 up to x=520, the stair up to (880,-180), the landing and the doors (centre DX) at y=-180 */
const JNC={S0:520,S1:880,SY:-180,DX:1040,DW:92,DH:136,TOR:[30,150,270,390,500,610,700,790,975,1105]};
const jnCy=x=>x<=JNC.S0?0:x>=JNC.S1?JNC.SY:JNC.SY*(x-JNC.S0)/(JNC.S1-JNC.S0);   /* the height of the road at x */
jnDef('castle',{castle:1,pick:()=>1,dur:8.3,out:'255,240,214',
 start(s){
  Object.assign(s,{hx:20,mode:'walk',mt:0,wt:0,tl:JNC.TOR.map(()=>-1),bats:[],door:-1});
  const ST='#4a4258',SD='#2a2436',SL='#6a6080';
  /* stone blocks: courses every 14, joints staggered */
  const blocks=(x0,y0,x1,y1,a)=>{g.strokeStyle='rgba(10,6,16,'+a+')';g.lineWidth=1;g.beginPath();for(let y=y0;y<y1;y+=14){g.moveTo(x0,y);g.lineTo(x1,y);for(let x=x0+((y-y0)/14%2?14:0);x<x1;x+=28){g.moveTo(x,y);g.lineTo(x,Math.min(y1,y+14))}}g.stroke()};
  const merl=(x0,x1,y,h,w)=>{for(let x=x0;x<x1-4;x+=w*2)g.fillRect(x,y-h,w,h+1)};
  /* the castle on its crag: world x 840..1420, y -740..330 */
  s.cas=jnLayer(s,'cas',580,1070,()=>{g.translate(-840,740);
   g.fillStyle=lg(0,-180,0,330,'#2a2034','#120c18');g.beginPath();g.moveTo(862,-180);g.lineTo(1400,-180);g.lineTo(1380,0);g.lineTo(1330,150);g.lineTo(1250,330);g.lineTo(900,330);g.lineTo(880,120);g.lineTo(860,-60);g.closePath();g.fill();
   g.strokeStyle='rgba(120,90,140,.25)';g.lineWidth=2;g.beginPath();g.moveTo(870,-150);g.lineTo(900,40);g.lineTo(930,300);g.moveTo(1380,-120);g.lineTo(1340,120);g.stroke();
   /* the keep behind, darker, with a spire */
   g.fillStyle='#211a2c';g.fillRect(990,-610,210,440);g.fillStyle='#2a2238';merl(990,1200,-610,12,14);
   g.fillStyle='#3a1020';g.beginPath();g.moveTo(1060,-610);g.lineTo(1095,-735);g.lineTo(1130,-610);g.closePath();g.fill();
   for(const [x,y] of [[1015,-560],[1170,-560],[1015,-500],[1170,-480]]){g.fillStyle='#ffb84a';rr(x-4,y-9,8,14,4);g.fill();halo(x,y-2,16,'#ff9a3c',.5)}
   /* the front wall */
   g.fillStyle=lg(0,-430,0,-180,ST,SD);g.fillRect(900,-430,400,252);g.fillStyle=ST;merl(900,1300,-430,14,16);blocks(900,-430,1300,-180,.28);
   /* towers: shaded like round stone, conical roofs */
   for(const [x,w,top,rt] of [[915,74,-560,-650],[1290,84,-600,-700]]){
    g.fillStyle=lg(x-w/2,0,x+w/2,0,SD,SL,ST,SD);g.fillRect(x-w/2,top,w,-180-top);blocks(x-w/2,top,x+w/2,-180,.22);
    g.fillStyle=SL;g.fillRect(x-w/2-6,top-6,w+12,12);g.fillStyle=lg(x-w/2,0,x+w/2,0,'#3a0c18','#7a1a2e','#2a0810');g.beginPath();g.moveTo(x-w/2-10,top-6);g.lineTo(x,rt);g.lineTo(x+w/2+10,top-6);g.closePath();g.fill();
    g.strokeStyle='#c99a3a';g.lineWidth=1.5;g.beginPath();g.moveTo(x,rt);g.lineTo(x,rt-16);g.stroke();
    for(const yy of [top+50,top+130,top+220]){g.fillStyle='#120c18';rr(x-5,yy-12,10,22,5);g.fill();g.fillStyle='#ff9a3c';rr(x-3,yy-9,6,16,3);g.fill();halo(x,yy,18,'#ff9a3c',.45)}}
   /* the gatehouse round the door, with a rose window */
   g.fillStyle=lg(0,-480,0,-180,SL,ST);g.fillRect(975,-480,130,300);g.fillStyle=SL;merl(975,1105,-480,12,13);blocks(975,-480,1105,-180,.25);
   halo(JNC.DX,-400,46,'#ff2d55',.55);g.fillStyle='#1a0a12';circ(JNC.DX,-400,21);g.fill();g.fillStyle='#b01830';circ(JNC.DX,-400,17);g.fill();
   g.strokeStyle='#1a0a12';g.lineWidth=2;g.beginPath();for(let i=0;i<8;i++){const a=i*PI/4;g.moveTo(JNC.DX,-400);g.lineTo(JNC.DX+Math.cos(a)*17,-400+Math.sin(a)*17)}g.stroke();g.fillStyle='#ffcf6a';circ(JNC.DX,-400,4);g.fill();
   /* the arch of the doorway */
   g.fillStyle=SD;archPath(JNC.DX,-180-JNC.DH-12,JNC.DW+24,JNC.DH+12);g.fill();g.strokeStyle=SL;g.lineWidth=3;archPath(JNC.DX,-180-JNC.DH-10,JNC.DW+20,JNC.DH+10);g.stroke();
   g.fillStyle='#0c0610';archPath(JNC.DX,-180-JNC.DH,JNC.DW,JNC.DH);g.fill();
   /* the landing's front edge */
   g.fillStyle=SL;g.fillRect(862,-182,540,5);g.fillStyle=ST;g.fillRect(862,-177,540,12);blocks(862,-177,1400,-165,.3);
   /* the two braziers by the door (their fire is drawn each frame) */
   for(const x of JNC.TOR.slice(8)){const y=JNC.SY;g.fillStyle='#1c1622';g.fillRect(x-3,y-34,6,34);g.beginPath();g.moveTo(x-13,y-44);g.lineTo(x+13,y-44);g.lineTo(x+7,y-32);g.lineTo(x-7,y-32);g.closePath();g.fill()}});
  /* the causeway on its arches and the stair: world x -340..900, y -240..330 */
  s.road=jnLayer(s,'road',1240,570,()=>{g.translate(340,240);
   g.fillStyle=lg(0,0,0,330,ST,'#1a1424');g.beginPath();g.moveTo(-340,0);g.lineTo(JNC.S0,0);for(let i=0;i<20;i++){const x=JNC.S0+i*18,y=-i*9;g.lineTo(x,y-9);g.lineTo(x+18,y-9)}g.lineTo(JNC.S1+4,JNC.SY);g.lineTo(JNC.S1+4,330);g.lineTo(-340,330);g.closePath();g.fill();
   blocks(-340,16,JNC.S1,330,.22);
   g.globalCompositeOperation='destination-out';for(let x=-300;x<JNC.S0-60;x+=140)archPath(x+70,42,96,300),g.fill();archPath(640,40,70,300);g.fill();archPath(770,-10,60,350);g.fill();g.globalCompositeOperation='source-over';
   g.strokeStyle=SL;g.lineWidth=3;for(let x=-300;x<JNC.S0-60;x+=140){g.beginPath();g.arc(x+70,90,48,PI,0);g.stroke()}
   /* step noses and the deck edge */
   g.fillStyle=SL;g.fillRect(-340,-2,JNC.S0+340,4);for(let i=0;i<20;i++){g.fillRect(JNC.S0+i*18,-i*9-11,18,3)}
   g.fillStyle=SD;g.fillRect(-340,2,JNC.S0+340,14);
   /* the torch posts along the road (their fire is drawn each frame) */
   for(const x of JNC.TOR.slice(0,8)){const y=jnCy(x);g.fillStyle='#2a2232';g.fillRect(x-2.5,y-46,5,30);g.fillStyle='#4a3a2a';g.fillRect(x-5,y-48,10,4)}});
  /* the parapet behind the road: merlons along the causeway, a sloped wall up the stair */
  s.par=jnLayer(s,'par',1240,120,()=>{g.translate(340,100);g.fillStyle='#3a3448';g.fillRect(-340,-20,JNC.S0+340,20);merl(-340,JNC.S0,-20,12,14);
   g.beginPath();g.moveTo(JNC.S0,0);g.lineTo(JNC.S0,-20);g.lineTo(JNC.S1,JNC.SY-20);g.lineTo(JNC.S1,JNC.SY);g.closePath();g.fill()});
  const mt='#1c0a16';
  s.mt=jnLayer(s,'mt',1100,220,()=>{const q=jnR(4);g.fillStyle='#2a0e1c';g.beginPath();g.moveTo(0,220);for(let x=0;x<=1100;x+=40)g.lineTo(x,120-Math.abs(Math.sin(x*.0114+.5))*80-q()*20);g.lineTo(1100,220);g.closePath();g.fill();
   g.fillStyle=mt;g.beginPath();g.moveTo(0,220);for(let x=0;x<=1100;x+=30)g.lineTo(x,170-Math.abs(Math.sin(x*.0171+2))*50-q()*12);g.lineTo(1100,220);g.closePath();g.fill()});
  s.rc=jnLayer(s,'rc',1000,140,()=>jnClouds(1000,140,52,'rgba(120,30,50,.55)','rgba(60,10,30,.5)',8,1.3));
  s.mist=jnLayer(s,'mist',1100,150,()=>jnClouds(1100,150,61,'#3a1a34','#24101e',12,1.7));
  s.sky=jnLayer(s,'csky',W,H,()=>{g.fillStyle=lg(0,0,0,H,'#0a0410','#2a0a1e','#5a1426');g.fillRect(0,0,W,H);const q=jnR(9);
   for(let i=0;i<70;i++){g.globalAlpha=.2+q()*.6;g.fillStyle='#ffe8f0';g.fillRect(q()*W,q()*H*.55,1.2,1.2)}g.globalAlpha=1;
   const x=250,y=104;halo(x,y,190,'#ff2d40',.5);halo(x,y,90,'#ff5a50',.6);g.fillStyle=radg(x-14,y-14,4,64,'#ff8a70','#d8343a','#8a1020');circ(x,y,58);g.fill();
   g.fillStyle='rgba(90,10,20,.35)';for(const [a,b,r] of [[-18,-10,12],[14,8,16],[-6,22,9],[22,-20,7]]){circ(x+a,y+b,r);g.fill()}})},
 step(s,dt){
  const C=JNC;s.mt+=dt;
  if(s.mode==='walk'||s.mode==='stairs'||s.mode==='land'){const v=s.mode==='walk'?175:s.mode==='stairs'?135:150;s.hx+=v*dt;s.wt+=(s.mode==='stairs'?11:12)*dt;jnStepSfx(s,s.wt,'jn_step_stone');
   if(s.hx>=C.S1)s.mode='land';else if(s.hx>=C.S0)s.mode='stairs';
   if(s.hx>=985){s.hx=985;s.mode='wait';s.mt=0;s.door=s.t;sfx('jn_doors')}}
  else if(s.mode==='wait'){if(s.mt>.95){s.mode='enter';s.mt=0}}
  else if(s.mode==='enter'){s.hx=Math.min(1062,s.hx+95*dt);s.wt+=10*dt}
  C.TOR.forEach((x,i)=>{if(s.tl[i]<0&&s.hx>=x-(i>=8?95:40)){s.tl[i]=s.t;sfx('jn_torch',{v:.5})}});
  /* bats burst from the tower windows twice, a few at a time, swoop down past the moon and climb away */
  const swarm=(x,y,n,k)=>{for(let i=0;i<n;i++)s.bats.push({x:x+(rnd()-.5)*24,y:y+(rnd()-.5)*30,vx:-(150+rnd()*190)*k,vy:150+rnd()*150,dl:i*.045,a:rnd()*6,sc:.6+rnd()*.45,p:rnd()*6})};
  if(jnAt(s,'bats',2.9,'jn_bats'))swarm(915,-450,16,1);
  if(jnAt(s,'bats2',4.7,'jn_bats',{v:.6}))swarm(1290,-470,10,1.15);
  for(let i=s.bats.length-1;i>=0;i--){const b=s.bats[i];if((b.dl-=dt)>0)continue;b.a+=dt*24;b.x+=b.vx*dt;b.y+=(b.vy+Math.sin(s.t*6+b.p)*40)*dt;b.vy-=230*dt;if(b.y<-1300||b.x<-900)s.bats.splice(i,1)}
  if(s.t<.1)jnAt(s,'w',0,'jn_wind',{v:.4})},
 draw(s){
  const C=JNC,hy=jnCy(s.hx),e=jnE((s.t-.4)/6),z=lerp(.5,1.02,e),cx=lerp(640,s.hx+110,e),cy=lerp(-300,hy-95,e),pc=cx*z,da=s.door<0?0:jnE((s.t-s.door-.12)/.9);
  blit(s.sky,0,0);
  jnTile(s.rc,-pc*.05-s.t*14,40);
  jnTile(s.mt,-pc*.1,250);
  g.save();g.translate(W/2,H/2);g.scale(z,z);g.translate(-cx,-cy);
  const v=[cx-W/2/z-3,cy-H/2/z-3,cx+W/2/z+3,cy+H/2/z+3];jnPart(s.cas,840,-740,v);
  /* the hall behind the doors: warm light, a red carpet, columns, a chandelier */
  if(da>0){g.save();archPath(C.DX,-180-C.DH,C.DW,C.DH);g.clip();
   g.fillStyle=radg(C.DX,-205,6,120,'#fff4d0','#ffc060','#a0401a');g.fillRect(C.DX-C.DW/2,-180-C.DH,C.DW,C.DH);
   g.fillStyle='rgba(110,40,20,.45)';for(const d of [-1,1]){g.fillRect(C.DX+d*30-5,-300,10,120)}
   g.fillStyle='#a01830';g.beginPath();g.moveTo(C.DX-26,-180);g.lineTo(C.DX+26,-180);g.lineTo(C.DX+6,-222);g.lineTo(C.DX-6,-222);g.closePath();g.fill();
   halo(C.DX,-290,26,'#ffe08a',.8);g.restore()}
  /* the two great doors, swinging inwards */
  {const hw=C.DW/2,k=Math.cos(da*1.35);g.save();archPath(C.DX,-180-C.DH,C.DW,C.DH);g.clip();
   for(const d of [-1,1]){const x0=C.DX+d*hw,w=hw*k;if(w<1)continue;const xa=Math.min(x0,x0-d*w);
    g.fillStyle=lg(xa,0,xa+w,0,'#2a140c','#5a2e18','#3a1c10');g.fillRect(xa,-180-C.DH,w,C.DH);
    g.strokeStyle='rgba(15,6,4,.6)';g.lineWidth=1;g.beginPath();for(let j=1;j<4;j++){const xx=x0-d*w*j/4;g.moveTo(xx,-180-C.DH);g.lineTo(xx,-180)}g.stroke();
    g.fillStyle='#1a1214';for(const yy of [-208,-280])g.fillRect(xa,yy,w,6);g.fillStyle='#8a7a6a';for(const yy of [-205,-277])for(let j=1;j<4;j++)g.fillRect(x0-d*w*j/4-1,yy-1,2,2);
    if(k>.6){g.strokeStyle='#c99a3a';g.lineWidth=1.6;circ(x0-d*w*.82,-240,4.5*k);g.stroke()}}
   g.restore()}
  /* light spilling out over the landing and down the stair */
  if(da>0){g.save();g.globalCompositeOperation='lighter';g.globalAlpha=da;halo(C.DX,-230,150,'#ff9a3c',.7);halo(C.DX,-190,90,'#ffd27a',.6);
   g.translate(C.DX,-250);for(let i=0;i<5;i++){g.save();g.rotate(PI*.5+.25+i*.16+Math.sin(s.t*1.5+i)*.02);pillar(0,0,26+i*6,-420,'#ffb860',.22);g.restore()}g.restore()}
  jnPart(s.par,-340,-100,v);
  jnPart(s.road,-340,-240,v);
  /* banners on the castle wall, rippling in the wind */
  for(const [x,y,w,l,p] of [[945,-420,24,118,0],[1135,-420,24,118,1.3],[915,-548,18,80,2.1],[1290,-588,20,86,.7]])jnBanner(s,x,y,w,l,p);
  /* torches: an ember until the hero comes near, then a flare that settles to a steady flame */
  /* (their posts are part of the road picture; all the glows go first, in one change of blending, then the flames) */
  const fl=C.TOR.map((x,i)=>{const br=i>=8;return[x,(br?C.SY:jnCy(x))-(br?44:52),br?1.3:1,s.tl[i]]});
  jnGlows(s,fl);for(const f of fl)jnFlame(s,f[0],f[1],f[2],f[3],1);
  const ph=s.mode==='wait'?0:s.wt,mv=s.mode!=='wait';
  jnHero(s.hx,hy,{f:1,mv,wt:ph,sc:1.05});
  /* the hero walks into the light */
  if(s.mode==='enter'){g.save();g.globalCompositeOperation='lighter';halo(s.hx,hy-26,60,'#ffd27a',clamp(s.mt*1.4,0,1));g.restore()}
  for(const b of s.bats){if(b.dl>0)continue;g.save();g.translate(b.x,b.y);g.scale(-b.sc,b.sc);dBat({a:b.a,hf:0});g.restore()}
  g.restore();
  jnTile(s.mist,-pc*.4-s.t*12,346);
  if(s.t>s.dur-1.3){g.fillStyle='rgba(255,240,214,'+(clamp((s.t-(s.dur-1.3))/.85,0,1)*.85).toFixed(2)+')';g.fillRect(0,0,W,H)}
  s.dx=pc-(s.pc===undefined?pc:s.pc);s.pc=pc;jnAmb(s.dx*.5)}});
/* a torch at x,y (the top of its post), size k, lit at time tl (-1: still an ember); ng: its glow is drawn elsewhere (jnGlows) */
function jnFlame(s,x,y,k,tl,ng){
 if(!ng)jnGlows(s,[[x,y,k,tl]]);
 if(tl<0){g.fillStyle='#8a2a10';circ(x,y+3,2*k);g.fill();return}
 const a=s.t-tl,fl=Math.max(0,1-a/.6),f=Math.sin(T*13+x)*2.2,h=(15+fl*16)*k;
 /* the flame is one cached picture, stretched to its height and leaned by the flicker (its tip sways by f) */
 const sp=jnLayer(s,'flame',18,32,()=>{g.fillStyle='#ff7a2a';g.beginPath();g.moveTo(2,31);g.quadraticCurveTo(1,16,9,1);g.quadraticCurveTo(17,16,16,31);g.closePath();g.fill();
  g.fillStyle='#ffe9a0';g.beginPath();g.moveTo(6,31);g.quadraticCurveTo(6,22,9,13);g.quadraticCurveTo(12,22,12,31);g.closePath();g.fill()});
 g.save();g.translate(x,y+3);g.transform(1,0,-f/30,1,0,0);g.scale(k,h/30);g.drawImage(sp,-9,-31,sp.lw,sp.lh);g.restore();
 if(fl>0){g.fillStyle='#ffd27a';for(let i=0;i<4;i++){const u=(a*3+i*.25)%1;g.globalAlpha=fl;g.fillRect(x+Math.sin(i*2.1+a*9)*8*k,y-h-u*30*k,2,2)}g.globalAlpha=1}}
/* the glows of several torches [x,y,k,tl] drawn together: one change of blending for all of them */
function jnGlows(s,l){
 const e=haloCv('#ff5a1a'),f=haloCv('#ff9a3c'),al=g.globalAlpha;g.globalCompositeOperation='lighter';
 for(const [x,y,k,tl] of l){if(tl<0){const r=12*k;g.globalAlpha=al*.35;g.drawImage(e,x-r,y+2-r,r*2,r*2)}
  else{const fl=Math.max(0,1-(s.t-tl)/.6),r=(32+fl*80)*k;g.globalAlpha=al*(.55+.3*fl);g.drawImage(f,x-r,y-6-r,r*2,r*2)}}
 g.globalAlpha=al;g.globalCompositeOperation='source-over'}
function jnBanner(s,x,y,w,l,p){
 const n=6,pt=[];for(let i=0;i<=n;i++){const v=i/n;pt.push([Math.sin(s.t*2.4+p-v*3.4)*v*6,y+l*v])}
 g.fillStyle='#1a0a10';g.fillRect(x-w/2-4,y-3,w+8,4);
 g.fillStyle=lg(x-w/2,0,x+w/2,0,'#5a0814','#9a1428','#6a0a18');g.beginPath();g.moveTo(x-w/2,y);for(const q of pt)g.lineTo(x-w/2+q[0],q[1]);g.lineTo(x+pt[n][0],y+l-10);for(let i=n;i>=0;i--)g.lineTo(x+w/2+pt[i][0],pt[i][1]);g.closePath();g.fill();
 g.strokeStyle='#c99a3a';g.lineWidth=1.2;g.beginPath();for(const q of pt)g.lineTo(x-w/2+2+q[0],q[1]);g.stroke();g.beginPath();for(const q of pt)g.lineTo(x+w/2-2+q[0],q[1]);g.stroke();
 const m=pt[2],ex=x+m[0],ey=m[1]+4;g.fillStyle='#e8c27a';g.beginPath();g.moveTo(ex,ey-7);g.lineTo(ex+5,ey);g.lineTo(ex,ey+7);g.lineTo(ex-5,ey);g.closePath();g.fill();g.fillStyle='#7a0e1e';circ(ex,ey,1.8);g.fill()}
