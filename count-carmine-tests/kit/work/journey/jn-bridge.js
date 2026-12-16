/* ---- the rope bridge: a plank bridge sagging between two sky islands; the fallback for every island ----
   world units: the bridge hangs from x=0 (the island left behind) to x=L (the destination), its ends at y=0, sagging SAG in the middle.
   The camera starts wide on the whole bridge and closes in as the hero crosses, so the destination grows nearer */
const JNB={L:880,N:40,SAG:58,CR:17,PW:19};
const jnBy=x=>x<=0||x>=JNB.L?0:JNB.SAG*Math.sin(PI*x/JNB.L);
/* the bridge's surface at x: its sag, the dip under the hero's weight, and each plank's own spring */
function jnBdip(s,x){const h=s.hx;if(h<=0||h>=JNB.L)return 0;const d=(x-h)/85;return 15*Math.sin(PI*h/JNB.L)*Math.exp(-d*d)}
function jnBsway(s,x){const e=Math.sin(PI*clamp(x/JNB.L,0,1));return e*(Math.sin(s.t*1.6+x*.006)*2.6+s.gust*Math.sin(s.t*8.5+x*.012)*5.5)}
const jnBrope=(s,x,o)=>jnBy(x)*.8-36-o+jnBdip(s,x)*.55+jnBsway(s,x);
jnDef('bridge',{pick:()=>1,dur:6.4,
 start(s){
  const c=s.th,fc=TH[s.from.th]||c,r=jnR(Math.floor(s.rd*1e5)+3);
  Object.assign(s,{hx:-110,hy:0,jv:0,mode:'walk',mt:0,wt:0,f:1,lt:0,gust:0,gt:-9,cxs:0,
   pk:Array.from({length:JNB.N},()=>({d:0,v:0})),cr:{st:0,t:0,x:0,y:0,vy:0,a:0,va:0},sp:[],wd:[],
   birds:Array.from({length:5},(_,i)=>({x:W+30+i*26+r()*18,y:96+Math.abs(i-2)*13+r()*8,p:r()*6,s:.8+r()*.3}))});
  s.isA=jnLayer(s,'isA',640,330,()=>{g.translate(0,50);jnIsle(640,0,11,1,fc);jnPosts(628)});
  s.isB=jnLayer(s,'isB',680,330,()=>{g.translate(0,50);jnIsle(680,0,29+Math.floor(s.rd*50),-1,c);jnPosts(14)});
  const haze=mix(c.mt[1],c.sky[1],.5),haze2=mix(c.mt[0],c.sky[2],.55);
  s.far=jnLayer(s,'far',1100,260,()=>{const q=jnR(5);
   g.fillStyle=haze2;g.beginPath();g.moveTo(0,260);for(let x=0;x<=1100;x+=55)g.lineTo(x,200-Math.abs(Math.sin(x*.011+1))*70-q()*20);g.lineTo(1100,260);g.closePath();g.fill();
   /* far floating islets: a flat top with a few bumps of trees, a jagged rocky cone below */
   for(let i=0;i<6;i++){const x=50+i*180+q()*70,w=46+q()*60,y=40+q()*100,d=w*(.55+q()*.3);g.fillStyle=haze;g.beginPath();g.moveTo(x,y);
    for(let k=1;k<=6;k++){const u=k/7;g.lineTo(x+w*u+(q()-.5)*6,y+d*Math.pow(Math.sin(PI*u),.8)*(.6+q()*.4))}g.lineTo(x+w,y);g.closePath();g.fill();
    g.fillStyle=mix(haze,c.sky[2],.3);g.fillRect(x-1,y-2,w+2,3);for(let k=0;k<3;k++){g.beginPath();el(x+w*(.2+k*.28),y-4,4+q()*4,4+q()*3);g.fill()}}});
  const cb=mix(c.cl,c.sky[2],.25),cs=mix(c.cl,c.sky[0],.3);
  s.cl1=jnLayer(s,'cl1',1000,150,()=>jnClouds(1000,150,21,cb,mix(cb,c.sky[0],.35),11,1.5));
  s.cl2=jnLayer(s,'cl2',1200,130,()=>jnClouds(1200,130,33,c.cl,cs,10,1.9));
  s.mid=[0,1].map(i=>jnLayer(s,'mid'+i,180,140,()=>{g.translate(8,30);g.scale(.32,.32);jnIsle(500,0,41+i*17,i?-1:1,c);g.setTransform(S,0,0,S,0,0);
   g.globalCompositeOperation='source-atop';g.fillStyle=hexA(c.sky[1],.5);g.fillRect(0,0,180,140)}));
  s.pl=jnLayer(s,'plank',JNB.PW+2,8,()=>{g.fillStyle='#4a2c16';rr(0,0,JNB.PW+2,8,2);g.fill();g.fillStyle=lg(0,1,0,7,'#b07c48','#8a5a32');rr(1,1,JNB.PW,6,1.5);g.fill();
   g.fillStyle='rgba(255,230,190,.35)';g.fillRect(2,1.5,JNB.PW-2,1.2);g.fillStyle='#3a2210';g.fillRect(3,3.5,1.4,1.4);g.fillRect(JNB.PW-2.4,3.5,1.4,1.4)})},
 step(s,dt){
  const L=JNB.L,on=s.hx>0&&s.hx<L,sy=()=>jnBy(s.hx)+jnBdip(s,s.hx);
  s.mt+=dt;s.lt=Math.max(0,s.lt-dt);
  if(s.mode==='walk'||s.mode==='hurry'){const v=s.mode==='walk'?170:235;s.hx+=v*dt;s.wt+=(s.mode==='walk'?12:16)*dt;s.hy=sy();
   const ci=JNB.CR,cx=(ci+.5)*L/JNB.N;if(s.mode==='walk'&&s.hx>=cx-5){s.mode='hop';s.mt=0;s.jv=-250;s.cr.st=1;s.cr.t=0;sfx('jn_plank_crack');jnSplint(s,cx,jnBy(cx),10)}
   if(s.hx>=L+95){s.hx=L+95;s.mode='end'}
   jnStepSfx(s,s.wt,on?'jn_step_wood':'jn_step_grass');
   if(on&&Math.floor(s.wt/PI)!==s.lastN){s.lastN=Math.floor(s.wt/PI);const i=clamp(Math.floor(s.hx/L*JNB.N),0,JNB.N-1);s.pk[i].v+=60}}
  else if(s.mode==='hop'){s.hx+=150*dt;s.jv+=900*dt;s.hy+=s.jv*dt;const y=sy();
   if(s.cr.st===1&&s.mt>.16){s.cr.st=2;const cx=(JNB.CR+.5)*L/JNB.N;Object.assign(s.cr,{x:cx,y:jnBy(cx)+jnBdip(s,cx),vy:-40,a:0,va:(rnd()<.5?-1:1)*(3+rnd()*2)});jnSplint(s,cx,s.cr.y,14)}
   if(s.jv>0&&s.hy>=y){s.hy=y;s.mode='look';s.mt=0;s.lt=.14;s.pk[clamp(Math.floor(s.hx/L*JNB.N),0,JNB.N-1)].v+=140;sfx('jn_step_wood',{v:.5})}}
  else if(s.mode==='look'){s.hy=sy();s.f=s.mt>.12&&s.mt<.62?-1:1;if(s.mt>.75){s.mode='hurry';s.f=1}}
  else s.hy=sy();
  /* the planks spring back after each step */
  for(const p of s.pk){p.v+=(-170*p.d-9*p.v)*dt;p.d+=p.v*dt}
  if(s.cr.st===2){const q=s.cr;q.vy+=760*dt;q.y+=q.vy*dt;q.a+=q.va*dt}
  for(let i=s.sp.length-1;i>=0;i--){const p=s.sp[i];p.l-=dt;if(p.l<=0){s.sp.splice(i,1);continue}p.vy+=700*dt;p.x+=p.vx*dt;p.y+=p.vy*dt;p.a+=p.va*dt}
  /* two gusts: the ropes swing harder and streaks of wind race past */
  for(const t0 of [1.9,4.2])if(s.t>=t0&&s.t<t0+1.4){if(jnAt(s,'g'+t0,t0,'jn_wind',{v:.6}))s.gt=t0}
  s.gust=s.t>=s.gt&&s.t<s.gt+1.4?Math.sin(PI*(s.t-s.gt)/1.4):0;
  if(s.gust>.25&&rnd()<dt*18)s.wd.push({x:-60,y:40+rnd()*330,v:900+rnd()*500,l:30+rnd()*70});
  for(let i=s.wd.length-1;i>=0;i--){const w=s.wd[i];w.x+=w.v*dt;if(w.x>W+120)s.wd.splice(i,1)}
  if(s.t>1.3){jnAt(s,'bird',1.5,'jn_bird',{v:.5});for(const b of s.birds)b.x-=110*b.s*dt}},
 draw(s){
  const c=s.th,L=JNB.L,e=jnE((s.t-.2)/4.9),z=lerp(.64,1,e),cx=Math.min(lerp(L*.5,s.hx+150,e),L+330),Y0=250-18*e,pc=cx*z;
  s.dx=pc-(s.pc===undefined?pc:s.pc);s.pc=pc;
  jnSky(s);
  /* sun rays slanting down from the sun (baked once, breathing slowly); none under a night sky */
  if(c.orb&&!c.stars){const r=jnRays(s,'rays',600,420,560,10,4,PI+.5,.21,40,14,440,c.orb,.5);g.globalCompositeOperation='lighter';g.globalAlpha=.32+.1*Math.sin(s.t*1.3);blit(r,50,82);g.globalAlpha=1;g.globalCompositeOperation='source-over'}
  jnTile(s.far,-pc*.08,120);
  jnTile(s.cl1,-pc*.22-s.t*10,318);
  s.mid.forEach((m,i)=>{const x=(i?560:120)-pc*.3,y=(i?115:300)+Math.sin(s.t*1.1+i*2)*5;g.drawImage(m,(((x+300)%1300)+1300)%1300-300,y,m.lw,m.lh)});
  /* birds crossing, wings beating */
  if(s.t>1.3){g.strokeStyle=hexA(mix(c.sky[0],'#000000',.55),.8);g.lineWidth=1.6;g.lineCap='round';g.beginPath();
   for(const b of s.birds){const w=Math.sin(s.t*11+b.p)*4.5,x=b.x,y=b.y+Math.sin(s.t*2+b.p)*3;g.moveTo(x-7,y-w);g.quadraticCurveTo(x-3,y-1,x,y+1);g.quadraticCurveTo(x+3,y-1,x+7,y-w)}g.stroke()}
  /* the near world, zoomed: the islands, the bridge and the hero */
  g.save();g.translate(W/2,Y0);g.scale(z,z);g.translate(-cx,0);
  const v=[cx-W/2/z-3,-Y0/z-3,cx+W/2/z+3,(H-Y0)/z+3];jnPart(s.isA,-628,-50,v);jnPart(s.isB,L-14,-50,v);
  const n=JNB.N,dx=L/n,px=i=>(i+.5)*dx,py=i=>jnBy(px(i))+jnBdip(s,px(i))+s.pk[i].d;
  jnRope(s,-4,'#7a5a36',1.8);   /* the far rope, behind the planks */
  g.strokeStyle='#6a4a2a';g.lineWidth=1;g.beginPath();for(let i=1;i<n;i+=2){if(i===JNB.CR&&s.cr.st>=2)continue;const x=px(i);g.moveTo(x,py(i));g.lineTo(x,jnBrope(s,x,4))}g.stroke();
  for(let i=0;i<n;i++){if(i===JNB.CR&&s.cr.st>=2)continue;const x=px(i),y=py(i),a=Math.atan2(py(Math.min(n-1,i+1))-py(Math.max(0,i-1)),dx*2);
   g.save();g.translate(x,y);g.rotate(a+(i===JNB.CR&&s.cr.st===1?.18*Math.sin(s.t*40):0));g.drawImage(s.pl,-dx/2+1,-3,s.pl.lw,s.pl.lh);
   if(i===JNB.CR&&s.cr.st===1){g.strokeStyle='#2a1406';g.lineWidth=1.2;g.beginPath();g.moveTo(-2,-3);g.lineTo(1,0);g.lineTo(-1,2);g.lineTo(2,5);g.stroke()}g.restore()}
  /* the loose plank tumbling into the clouds */
  if(s.cr.st===2&&s.cr.y<900){g.save();g.translate(s.cr.x,s.cr.y);g.rotate(s.cr.a);g.drawImage(s.pl,-dx/2,-4,s.pl.lw,s.pl.lh);g.restore()}
  for(const p of s.sp){g.save();g.translate(p.x,p.y);g.rotate(p.a);g.fillStyle=p.c;g.fillRect(-p.w/2,-1,p.w,2.2);g.restore()}
  const hm=s.mode==='walk'||s.mode==='hurry';
  jnHero(s.hx,s.hy-3,{f:s.f,mv:hm,wt:s.wt,on:s.mode!=='hop',vy:s.jv,lt:s.lt,sc:1.05});
  jnRope(s,0,'#c9a46b',2.4);   /* the near rope, in front of the hero */
  g.restore();
  jnTile(s.cl2,-pc*.55-s.t*16,352);
  /* wind streaks */
  if(s.wd.length){g.strokeStyle='rgba(255,255,255,.55)';g.lineWidth=1.3;g.beginPath();for(const w of s.wd){g.moveTo(w.x,w.y);g.lineTo(w.x+w.l,w.y-w.l*.05)}g.stroke()}
  jnAmb(s.dx*.5)}});
function jnPosts(x){g.fillStyle='#4a2c16';g.fillRect(x-4,-50,8,52);g.fillStyle='#7a4e2a';g.fillRect(x-3,-50,6,50);g.fillStyle='#c9a46b';g.fillRect(x-4.5,-40,9,3);g.fillRect(x-4.5,-26,9,3);g.fillStyle='#5a3a1e';g.fillRect(x-5,-53,10,4)}
function jnRope(s,o,col,w){const L=JNB.L;g.strokeStyle=col;g.lineWidth=w;g.lineJoin='round';g.beginPath();g.moveTo(-14,-46-o*.2);for(let x=0;x<=L;x+=L/20)g.lineTo(x,jnBrope(s,x,o));g.lineTo(L+14,-46-o*.2);g.stroke()}
function jnSplint(s,x,y,n){for(let i=0;i<n;i++)s.sp.push({x:x+(rnd()-.5)*16,y,vx:(rnd()-.5)*160,vy:-60-rnd()*160,a:rnd()*6,va:(rnd()-.5)*20,w:3+rnd()*5,l:1.2,c:rnd()<.5?'#8a5a32':'#c08a52'})}
