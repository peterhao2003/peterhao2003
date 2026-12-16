/* ---- the forest trail: a walk along a path through layered woods, for meadow, autumn, dusk, sunset and night islands ----
   screen units; the camera scrolls at a steady pace while the hero walks a little faster, drifting from the left towards the middle */
const JNF={GY:380,TH:['meadow','autumn','dusk','sunset','night']};
const jnFx=(s,t)=>150+178*t,jnFc=t=>118*t;   /* the hero's world x and the camera's at time t */
jnDef('forest',{pick:(f,t)=>JNF.TH.includes(t.th)?2:0,dur:6.2,
 start(s){
  const c=s.th,r=jnR(Math.floor(s.rd*1e5)+9),GY=JNF.GY,dark=!!c.stars||s.to.th==='dusk',lf=c.leaf,haze=c.sky[1];
  const an=s.to.th==='night'||s.to.th==='dusk'?'owl':s.to.th==='meadow'?(s.rd<.5?'rabbit':'deer'):'deer';
  Object.assign(s,{wt:0,an:{k:an,x:jnFx(s,1.05)+300,st:'graze',t:0,f:-1,ph:0,y:0,vy:0},lv:[],ff:[],dark});
  /* far: a ridge, then a row of hazy trees */
  s.ridge=jnLayer(s,'ridge',1100,200,()=>{const q=jnR(3);g.fillStyle=mix(c.mt[0],haze,.35);g.beginPath();g.moveTo(0,200);for(let x=0;x<=1100;x+=44)g.lineTo(x,90-Math.sin(x*.0057*TAU/6.2)*30-q()*16);g.lineTo(1100,200);g.closePath();g.fill();
   g.fillStyle=mix(c.mt[1],haze,.3);g.beginPath();g.moveTo(0,200);for(let x=0;x<=1100;x+=30)g.lineTo(x,130-Math.sin(x*.0114*TAU/12.5+2)*22-q()*10);g.lineTo(1100,200);g.closePath();g.fill()});
  const trees=(w,base,n,s0,s1,seed)=>{const q=jnR(seed),t0=th;th=c;try{for(let i=0;i<n;i++){const x=(i+.2+q()*.6)*w/n,sc=s0+q()*(s1-s0);for(const ox of [-w,0,w]){const X=x+ox;if(X<-90*sc||X>w+90*sc)continue;g.save();g.translate(0,base);const qq=jnR(seed*7+i);tree(X,sc,qq);g.restore()}}}finally{th=t0}};
  s.far=jnLayer(s,'far',1000,260,()=>{trees(1000,250,13,.75,1.05,5);g.globalCompositeOperation='source-atop';g.fillStyle=hexA(haze,.55);g.fillRect(0,0,1000,260)});
  s.mid=jnLayer(s,'mid',1300,350,()=>{trees(1300,330,7,1.35,1.75,8);
   g.fillStyle=mix(lf[0],'#000000',.15);for(let i=0;i<14;i++){const x=r()*1300;g.beginPath();el(x,330,26+r()*20,14+r()*6);el(x+20,326,18,12);g.fill()}
   g.globalCompositeOperation='source-atop';g.fillStyle=hexA(haze,.16);g.fillRect(0,0,1300,350)});
  /* the path: a grass bank behind, the trodden dirt, the grass in front with flowers, ferns, stones and mushrooms */
  s.path=jnLayer(s,'path',1200,110,()=>{const q=jnR(13),gr=c.gr,dk=c.dirt,y0=GY-40;
   g.fillStyle=gr[0];g.fillRect(0,0,1200,110);g.fillStyle=gr[1];for(let x=0;x<1200;x+=4){const h=4+q()*9;g.beginPath();g.moveTo(x,6);g.lineTo(x+2,6-h);g.lineTo(x+4,6);g.fill()}
   g.fillStyle=lg(0,6,0,30,gr[1],gr[0]);g.fillRect(0,6,1200,24);
   g.fillStyle=lg(0,30,0,58,mix(dk[0],'#ffffff',.12),dk[0],mix(dk[0],dk[1],.4));g.beginPath();g.moveTo(0,32);for(let x=0;x<=1200;x+=60)g.lineTo(x,31+Math.sin(x*.0105)*2.5);g.lineTo(1200,58);for(let x=1200;x>=0;x-=60)g.lineTo(x,57+Math.sin(x*.0157)*2.5);g.closePath();g.fill();
   g.fillStyle=hexA(mix(dk[0],'#ffffff',.3),.35);g.fillRect(0,40,1200,5);
   for(let i=0;i<70;i++){const x=q()*1200,y=34+q()*22;g.fillStyle=q()<.5?mix(dk[1],dk[0],.5):mix(dk[0],'#ffffff',.25);g.beginPath();el(x,y,1.5+q()*2.5,1+q()*1.4);g.fill()}
   g.fillStyle=lg(0,56,0,110,gr[1],mix(gr[0],'#000000',.25));g.beginPath();g.moveTo(0,110);g.lineTo(0,58);for(let x=0;x<=1200;x+=6)g.lineTo(x,58-(x%12?5+q()*5:0));g.lineTo(1200,110);g.closePath();g.fill();
   g.fillStyle=gr[2];for(let x=0;x<1200;x+=9){const h=5+q()*10;g.beginPath();g.moveTo(x,64);g.lineTo(x+2,64-h);g.lineTo(x+4.5,64);g.fill()}
   for(let i=0;i<18;i++){const x=q()*1200,y=78+q()*24;g.strokeStyle=mix(lf[0],'#000000',.1);g.lineWidth=2;for(let k=-2;k<=2;k++){g.beginPath();g.moveTo(x,y);g.quadraticCurveTo(x+k*7,y-14,x+k*12,y-10+Math.abs(k)*3);g.stroke()}}
   for(let i=0;i<10;i++){const x=q()*1200,y=70+q()*10;g.fillStyle='#efe6d8';g.fillRect(x-1,y-6,2.4,7);g.fillStyle=q()<.5?'#d0402a':'#c8925a';g.beginPath();g.ellipse(x+.2,y-6,5,3.4,0,PI,TAU);g.fill();g.fillStyle='#ffffff';g.fillRect(x-2,y-8,1.4,1.4)}
   for(let i=0;i<12;i++){const x=q()*1200;g.fillStyle=mix('#8a8a90',dk[0],.4);g.beginPath();el(x,62+q()*30,4+q()*5,3+q()*2);g.fill()}
   if(c.fl||s.to.th==='meadow'){const fc=['#ffffff','#ffe14a','#ff8ab0','#b08aff'];for(let i=0;i<40;i++){const x=q()*1200,y=62+q()*40;g.strokeStyle=gr[0];g.lineWidth=1;g.beginPath();g.moveTo(x,y);g.lineTo(x,y+6);g.stroke();g.fillStyle=fc[i%4];circ(x,y,2);g.fill()}}});
  /* hanging leaves along the top, and dark trunks and bushes that pass close in front */
  s.can=jnLayer(s,'can',1200,120,()=>{const q=jnR(17),cc=mix(lf[0],'#000000',.35);g.fillStyle=cc;g.beginPath();for(let x=0;x<1200;x+=22){el(x,0,26+q()*10,18+q()*26)}g.fill();
   g.fillStyle=mix(lf[0],'#000000',.15);g.beginPath();for(let x=8;x<1200;x+=34)el(x,6,14+q()*8,10+q()*14);g.fill();
   g.strokeStyle=mix(lf[0],'#000000',.3);g.lineWidth=1.4;for(let i=0;i<9;i++){const x=q()*1200,l=40+q()*60;g.beginPath();g.moveTo(x,10);g.quadraticCurveTo(x+6,l*.5,x+2,l);g.stroke();g.fillStyle=lf[1];for(let k=14;k<l;k+=10){g.beginPath();el(x+3+Math.sin(k)*3,k,3.2,1.8);g.fill()}}});
  /* (the trunk and the bushes are separate small pictures: one transparent picture the size of the screen would cost a full-screen copy each frame) */
  s.trunk=jnLayer(s,'trunk',64,H+12,()=>{const x=32,dk=mix(c.trunk,'#000000',.55);g.fillStyle=lg(x-30,0,x+30,0,dk,mix(c.trunk,'#000000',.35),dk);g.beginPath();g.moveTo(x-26,H);g.quadraticCurveTo(x-18,H*.5,x-22,0);g.lineTo(x+22,0);g.quadraticCurveTo(x+16,H*.5,x+30,H);g.closePath();g.fill();
   g.strokeStyle=hexA(mix(c.trunk,'#000000',.7),.7);g.lineWidth=2;for(let k=0;k<6;k++){g.beginPath();g.moveTo(x-12+k*5,40+k*50);g.lineTo(x-10+k*5,90+k*50);g.stroke()}});
  s.bush=jnLayer(s,'bush',1700,52,()=>{const q=jnR(23);g.fillStyle=mix(lf[0],'#000000',.6);for(let i=0;i<9;i++){const x=q()*1700,w=50+q()*40,h=26+q()*20;g.beginPath();for(const ox of [-1700,0,1700]){el(x+ox,52,w,h);el(x+ox+40,56,40,22)}g.fill()}});
  s.sign=jnLayer(s,'sign',190,110,()=>{
   g.font='700 11px '+FD;const n1=s.to.name,n2=s.from.name||'',w1=Math.min(150,g.measureText(n1).width+22),w2=Math.min(130,g.measureText(n2).width+18);
   g.fillStyle='#4a2c16';g.fillRect(91,14,8,96);g.fillStyle='#7a4e2a';g.fillRect(92,14,5,96);
   const board=(x,y,w,d,txt,f)=>{g.fillStyle='#3a2210';g.beginPath();g.moveTo(x,y-1);g.lineTo(x+d*w,y-1);g.lineTo(x+d*(w+10),y+9);g.lineTo(x+d*w,y+19);g.lineTo(x,y+19);g.closePath();g.fill();
    g.fillStyle=lg(0,y,0,y+18,'#c89a62','#9a6a3a');g.beginPath();g.moveTo(x,y+1);g.lineTo(x+d*(w-1),y+1);g.lineTo(x+d*(w+7),y+9);g.lineTo(x+d*(w-1),y+17);g.lineTo(x,y+17);g.closePath();g.fill();
    g.fillStyle='#3a2210';g.font=f;g.textAlign='center';g.fillText(txt,x+d*w/2,y+13,w-8)};
   board(95,18,w1,1,n1,'700 11px '+FD);if(n2)board(95,42,w2,-1,n2,'700 9px '+FD)});
  if(lf)for(let i=0;i<16;i++)s.lv.push({x:rnd()*W,y:rnd()*H,vy:28+rnd()*22,p:rnd()*6,sz:3+rnd()*2.5,c:lf[i%3]});
  if(s.dark)for(let i=0;i<20;i++)s.ff.push({x:rnd()*W,y:170+rnd()*200,p:rnd()*6,q:rnd()*6})},
 step(s,dt){
  const a=s.an,hx=jnFx(s,s.t);s.wt+=11*dt;jnStepSfx(s,s.wt,'jn_step_grass');a.t+=dt;a.ph+=dt;
  if(a.st==='graze'&&a.x-hx<250){a.st='alert';a.t=0}
  else if(a.st==='alert'&&a.t>.6){a.st='bolt';a.t=0;a.f=1;a.vy=a.k==='owl'?-60:0;sfx('jn_animal')}
  else if(a.st==='bolt'){a.x+=(a.k==='owl'?190:a.k==='rabbit'?300:340)*dt;if(a.k==='owl'){a.vy-=40*dt;a.y+=a.vy*dt}}
  for(const l of s.lv){l.y+=l.vy*dt;l.x+=(Math.sin(s.t*1.8+l.p)*30-38)*dt;if(l.y>H+10){l.y=-10;l.x=rnd()*W*1.2}if(l.x<-10)l.x+=W+20}},
 draw(s){
  const c=s.th,GY=JNF.GY,cx=jnFc(s.t),hx=jnFx(s,s.t),a=s.an,lf=c.leaf;s.dx=cx-(s.pcx===undefined?cx:s.pcx);s.pcx=cx;
  jnSky(s);jnTile(s.ridge,-cx*.08,150);jnTile(s.far,-cx*.22,112);
  /* shafts of light through the trees: warm by day, pale moonbeams at night */
  const lc=s.dark?'#cfe0ff':(c.orb||'#fff6b0');
  const sh=jnLayer(s,'shaft',1320,H,()=>{for(let i=0;i<3;i++)for(const o of [-1320,0,1320]){g.save();g.translate(180+i*440+o,-20);g.rotate(PI+.36);pillar(0,0,56+i%2*26,470,lc,1);g.restore()}});
  g.globalCompositeOperation='lighter';g.globalAlpha=(s.dark?.1:.17)+.04*Math.sin(s.t*.9);jnTile(sh,-cx*.6-160,0);g.globalAlpha=1;g.globalCompositeOperation='source-over';
  jnTile(s.mid,-cx*.55,32);
  jnTile(s.path,-cx,GY-46);
  blit(s.sign,820-cx-95,GY-112);
  jnAnimal(s,a.x-cx,GY-6,a);   /* the owl rises off its stump inside jnAnimal (a.y) */
  jnHero(hx-cx,GY,{f:1,mv:true,wt:s.wt,sc:1.25});
  /* leaves tumbling down, fireflies blinking */
  if(s.lv.length){for(const l of s.lv){const k=Math.cos(s.t*3+l.p);g.fillStyle=l.c;g.beginPath();g.ellipse(l.x,l.y,l.sz*Math.max(.2,Math.abs(k)),l.sz*.55,s.t*1.5+l.p,0,TAU);g.fill()}}
  for(const f of s.ff){const x=f.x+Math.sin(s.t*.9+f.p)*24-s.dx,y=f.y+Math.sin(s.t*1.3+f.q)*14,b=.5+.5*Math.sin(s.t*3.4+f.p*3);f.x=((f.x-s.dx)%W+W)%W;halo(x,y,10,'#d8ff7a',b*.9);g.fillStyle='#f4ffc0';g.globalAlpha=b;g.fillRect(x-1,y-1,2,2);g.globalAlpha=1}
  jnTile(s.can,-cx*.8,0);
  for(const x of [380,1260]){const X=((x-cx*1.5)%1700+1700)%1700-32;if(X<W+40)blit(s.trunk,X,-4);if(X-1700>-70)blit(s.trunk,X-1700,-4)}
  jnTile(s.bush,-cx*1.5,H-46);
  jnAmb(s.dx*.7)}});
/* the forest animal: a deer, a rabbit or an owl. It grazes (or dozes), looks up at the hero, then bolts away */
function jnAnimal(s,x,y,a){
 g.save();g.translate(x,y);const up=a.st==='graze'?0:1,b=a.st==='bolt';
 if(a.k==='owl'){
  g.fillStyle='#4a2c16';g.fillRect(-14-(a.y?0:0),-2,28,10);g.fillStyle='#6b4428';rr(-12,-34,24,34,3);g.fill();g.fillStyle='#a87a4a';g.beginPath();el(0,-34,12,4);g.fill();   /* the stump */
  g.translate(0,-38+a.y);const fl=b?Math.sin(a.ph*16):0;
  if(b){g.fillStyle='#5a4030';for(const d of [-1,1]){g.beginPath();g.moveTo(d*4,-10);g.quadraticCurveTo(d*20,-26-fl*12,d*30,-8-fl*14);g.quadraticCurveTo(d*16,-2,d*4,-2);g.fill()}}
  g.fillStyle='#7a5a3a';g.beginPath();el(0,-11,9,12);g.fill();g.fillStyle='#c8a878';g.beginPath();el(0,-8,5.5,7.5);g.fill();
  const tn=a.st==='alert'?Math.sin(clamp(a.t/.3,0,1)*PI*.5)*3:0;
  g.fillStyle='#7a5a3a';g.beginPath();el(tn,-24,8.5,7.5);g.moveTo(tn-8,-28);g.lineTo(tn-6,-34);g.lineTo(tn-3,-29);g.moveTo(tn+8,-28);g.lineTo(tn+6,-34);g.lineTo(tn+3,-29);g.fill();
  const op=up?3:.8;g.fillStyle='#ffe14a';g.beginPath();el(tn-3.4,-24,2.8,op);el(tn+3.4,-24,2.8,op);g.fill();g.fillStyle='#1a1008';g.fillRect(tn-4,-25,1.6,1.6);g.fillRect(tn+2.8,-25,1.6,1.6);
  g.fillStyle='#e0a030';g.beginPath();g.moveTo(tn-1.2,-21.5);g.lineTo(tn+1.2,-21.5);g.lineTo(tn,-19);g.fill()}
 else if(a.k==='rabbit'){
  const hop=b?Math.abs(Math.sin(a.t*11))*16:0;g.translate(0,-hop);g.scale(a.f,1);
  g.fillStyle='rgba(0,0,0,.2)';g.beginPath();el(0,hop+1,12,3);g.fill();
  g.fillStyle='#b8a090';g.beginPath();el(0,-8,11,8);g.fill();g.fillStyle='#ffffff';circ(-10,-9,3.5);g.fill();
  const hy=up?-20:-12,hx=up?7:9;g.fillStyle='#b8a090';g.beginPath();el(hx,hy,6,5.4);g.fill();
  g.beginPath();g.ellipse(hx-2,hy-9,2.2,7,-.2-(b?.5:0),0,TAU);g.ellipse(hx+1.5,hy-9,2.2,7,.15-(b?.5:0),0,TAU);g.fill();g.fillStyle='#e8b0b0';g.beginPath();g.ellipse(hx+1.5,hy-9,1,5,.15-(b?.5:0),0,TAU);g.fill();
  g.fillStyle='#1a1008';g.fillRect(hx+2,hy-1.5,1.8,1.8)}
 else{
  const ph=b?a.t*12:0,leap=b?Math.abs(Math.sin(a.t*6))*24:0;g.translate(0,-leap);g.scale(a.f,1);const k=b?Math.sin(ph):0;
  g.fillStyle='rgba(0,0,0,.2)';g.beginPath();el(0,leap+1,20,3.5);g.fill();
  g.strokeStyle='#6a3e1e';g.lineWidth=3;g.lineCap='round';
  for(const [lx,o] of [[-12,0],[-9,1.6],[10,.8],[13,2.4]]){const sw=b?Math.sin(ph+o)*9:0;g.beginPath();g.moveTo(lx,-16);g.lineTo(lx+sw*.6,-8);g.lineTo(lx+sw,0);g.stroke()}
  g.fillStyle='#9a6038';g.beginPath();el(0,-20,18,8.5);g.fill();g.fillStyle='#d8b088';g.beginPath();el(1,-15,12,3.5);g.fill();
  g.fillStyle='#ffffff';g.beginPath();el(-18,-22,3,4);g.fill();
  const nx=13,ny=-24,hx2=up?nx+9:nx+12,hy2=up?ny-20:ny+8;g.strokeStyle='#9a6038';g.lineWidth=7;g.beginPath();g.moveTo(nx,ny);g.lineTo(hx2-2,hy2+3);g.stroke();
  g.fillStyle='#9a6038';g.beginPath();g.ellipse(hx2+2,hy2,7,4.4,up?.25:.9,0,TAU);g.fill();g.fillStyle='#2a1808';circ(hx2+(up?8:5),hy2+(up?2:5),1.6);g.fill();
  g.fillStyle='#7a4a28';g.beginPath();g.ellipse(hx2-3,hy2-5,2.2,4.5,-.7+(a.st==='alert'?Math.sin(a.t*20)*.3:0),0,TAU);g.fill();
  g.strokeStyle='#e8d8b8';g.lineWidth=1.6;g.beginPath();g.moveTo(hx2-1,hy2-4);g.lineTo(hx2-5,hy2-14);g.lineTo(hx2-10,hy2-17);g.moveTo(hx2-4,hy2-11);g.lineTo(hx2,hy2-16);g.stroke()}
 g.restore()}
