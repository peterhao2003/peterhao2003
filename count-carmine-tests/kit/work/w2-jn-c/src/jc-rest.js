/* ---- down to the fire: the walk down to a rest stop. At dusk the hero strolls down a hillside with the weapon over his shoulder, the
   merchant waves and tosses him a potion that he catches without breaking stride, toasts the camp and pockets it, puts the weapon away
   and sits on the log with both hands held out to the fire while sparks rise into the violet sky. The only journey for rest stops, on any
   theme: the destination's own colours graded to dusk. The camp is drawn with the very shapes of the rest island's props (runProps, anchor
   x = AX on the ground GY), so the island that follows looks the same. Nothing is given here: the island heals and trades by itself.
   Screen units; the hillside runs down from (0,255) to (470,360), then the hollow is flat ---- */
const JCR={AX:681,GY:360,X0:60,XS:532,LOG:525,FIRE:561,MER:655,LX:677,LY:284};
const jcRy=x=>x>=470?JCR.GY:255+105*jnE(x/470);   /* the ground under x */
/* the hero's x at time t: a stroll, a little faster into the hollow from 3.35, slowing to stand at the log (XS) at 4.30 */
function jcRx(s,t){const a=s.xt,i=clamp(t*120,0,a.length-1),k=Math.floor(i);return k>=a.length-1?a[a.length-1]:lerp(a[k],a[k+1],i-k)}
/* the hero's pose at time t (a PZ object) */
function jcRpose(s,t){
 const w=P.w,x=jcRx(s,t),wt=s.ph0+.052*(x-JCR.X0),slope=x<470,st=STOW[w];
 /* the weapon over the shoulder (the bow stays at rest, the daggers hang at the belt) */
 const sh=w===3?{}:w===4?{hand:[2,-26],ang:1.3}:{hand:[6,-37],ang:-2.5,off:-6};
 const sw=Math.sin(wt);let p=Object.assign({legs:jcWalk(wt,t<3.35?.8:1),lean:slope?-.06:-.02,back:[-2+7*sw,-24.5+1.5*Math.abs(sw)]},sh);
 /* the catch: the back hand snaps up to meet the bottle, toasts the camp, tucks it in the pouch, then swings again */
 if(t>=2.6&&t<3.6){const B=jcKey(t,[[2.65,p.back],[2.75,[6,-52]],[2.85,[6,-52]],[2.95,[1,-55]],[3.15,[1,-55]],[3.3,[-2,-26]],[3.38,[-2,-26]],[3.6,p.back]]);p.back=B}
 /* the weapon is put away: the hand takes it back to where it rides, then it is stowed and the hand is free */
 if(t>=3.9&&(w!==3||t>=4.05)){const u=clamp((t-3.9)/.15,0,1);if(u<1&&w!==3){const sa=Math.abs(st.a-TAU-p.ang)<Math.abs(st.a-p.ang)?st.a-TAU:st.a;p.hand=[lerp(p.hand[0],st.x+2,u),lerp(p.hand[1],st.y,u)];p.ang=lerp(p.ang,sa,u)}else{p.nw=1;p.hand=[5,-24];delete p.ang;delete p.off}}
 if(t>=4.3){
  /* knees bend and arms drift back, then he lowers onto the log, hands on the knees, then out to the fire with a slow breath */
  const pre={legs:[-.3,.6,.25,.5],lean:.1,hand:[1,-25],back:[-7,-26],nw:1},sit={legs:[-1.4,1.4,-1.2,1.5],lean:.18,hand:[10,-22],back:[7,-23],nw:1};
  const fire={legs:sit.legs,lean:.18,hand:[14,-30],back:[10,-33],nw:1};
  if(t<4.4)p=jcMix(Object.assign({},p,{nw:1,hand:[5,-24]}),pre,(t-4.3)/.1);
  else if(t<4.75)p=jcMix(pre,sit,jnE((t-4.4)/.35));
  else p=jcMix(sit,fire,jnE((t-4.75)/.15));
  if(t>=4.9){const b=Math.sin((t-4.9)*TAU*.4)*.015,fl=Math.sin(PI*clamp((t-5.4)/.4,0,1));p.lean=.18+b;p.hand=[14+1.6*fl,-30-fl];p.back=[10+1.2*fl,-33-fl*.6]}
  p.y=t>=4.75?Math.min(1,(t-4.75)/.08):0;p.nw=1}   /* settles 1 px onto the log */
 return p}
jnDef('jcRest',{pick:(f,t)=>t.goal==='rest'?60:0,dur:6.4,out:'26,14,8',
 start(s){
  const c=s.th,GY=JCR.GY,AX=JCR.AX,dk=k=>mix(mix(k,'#000000',.25),'#ff9a5a',.08);
  const sky=c.sky.map((k,i)=>mix(k,['#33246e','#c86a7a','#ffb070'][i],.55)),orb=mix(c.orb||'#ffd9a0','#ff9a5a',.5),haze=sky[1],lf=c.leaf;
  Object.assign(s,{pt:[],sp:0,sm:0,bt:-1,ff:[],st:[],ph0:0});
  /* the stroll as a table of x every 1/120 s: speed 1, ramping to 1.23 from 3.35, then easing to a stop at 4.30, scaled to reach XS */
  const xt=[0];let x=0;for(let i=1;i<=Math.ceil(s.dur*120);i++){const t=i/120,v=t<3.35?1:t<3.6?lerp(1,1.23,jnE((t-3.35)/.25)):t<4.05?1.23:t<4.3?1.23*(1-jnE((t-4.05)/.25)):0;x+=v/120;xt.push(x)}
  const k=(JCR.XS-JCR.X0)/xt[Math.round(4.3*120)];s.xt=xt.map(v=>JCR.X0+Math.min(v*k,JCR.XS-JCR.X0));
  /* where the back hand will be at the catch (2.75 s): the bottle is thrown there in a high arc peaking at y 170 */
  const pc=jcRpose(s,2.75),xc=jcRx(s,2.75),cp=jcPt(xc,jcRy(xc),1,pc,[6,-52]);
  let h=0;const y0=330,yAt=(u,h)=>lerp(y0,cp[1],u)-4*h*u*(1-u);for(;h<400;h+=2){let m=1e9;for(let u=0;u<=1;u+=.05)m=Math.min(m,yAt(u,h));if(m<=170)break}
  s.bot={x0:JCR.MER+8,y0,x1:cp[0],y1:cp[1],h};
  for(let i=0;i<12;i++)s.st.push([20+rnd()*760,14+rnd()*150,rnd()<.25?1.8:1.2]);
  for(let i=0;i<6;i++)s.ff.push({x:rnd()*W,y:200+rnd()*150,p:rnd()*6,q:rnd()*6});
  /* everything that stays still, in one opaque picture: the dusk sky with the half-set sun, far ridges, the hillside and its path, the camp */
  s.bg=jcCv(s,'bg',W,H,1.4,()=>{
   g.fillStyle=lg(0,0,0,320,sky[0],sky[1],sky[2]);g.fillRect(0,0,W,H);
   halo(650,300,190,orb,.5);halo(650,300,90,orb,.65);g.fillStyle=orb;circ(650,300,26);g.fill();g.fillStyle=mix(orb,'#ffffff',.4);circ(650,300,18);g.fill();
   /* thin clouds lit pink from below */
   const q=jnR(31);g.fillStyle=hexA(mix(sky[2],'#ff8a8a',.3),.55);for(let i=0;i<5;i++){const cx=q()*800,cy=150+q()*90,w=60+q()*90;g.beginPath();el(cx,cy,w,3+q()*2);el(cx+w*.3,cy-3,w*.5,2.5);g.fill()}
   const ridge=(col,base,amp,step,seed)=>{const r=jnR(seed);g.fillStyle=col;g.beginPath();g.moveTo(0,H);for(let x=0;x<=W;x+=step)g.lineTo(x,base-amp*(.5+.5*Math.sin(x*.011+seed))-r()*amp*.4);g.lineTo(W,H);g.closePath();g.fill()};
   ridge(mix(c.mt[0],haze,.55),300,26,40,3);ridge(mix(dk(c.mt[1]),haze,.35),330,20,30,5);
   /* a far line of trees on the near ridge (or spires on the darker themes), in silhouette */
   g.fillStyle=mix(dk(lf?lf[0]:c.mt[1]),haze,.3);for(let x=480;x<800;x+=11+q()*9){const hh=8+q()*14;g.beginPath();g.moveTo(x-5,336);g.lineTo(x,336-hh);g.lineTo(x+5,336);g.fill()}
   /* the hillside: grass over earth, the trodden path along its top, tufts, stones and flowers */
   const gr=c.gr.map(dk),dt=c.dirt.map(dk);
   g.fillStyle=lg(0,250,0,H,gr[0],mix(gr[0],'#000000',.35));g.beginPath();g.moveTo(0,H);for(let x=0;x<=W;x+=10)g.lineTo(x,jcRy(x)-2);g.lineTo(W,H);g.closePath();g.fill();
   g.fillStyle=dt[0];g.beginPath();for(let x=0;x<=W;x+=10)g.lineTo(x,jcRy(x)-1);for(let x=W;x>=0;x-=10)g.lineTo(x,jcRy(x)+7+Math.sin(x*.05)*1.5);g.closePath();g.fill();
   g.fillStyle=hexA(mix(dt[0],'#ffffff',.3),.45);g.beginPath();for(let x=0;x<=W;x+=10)g.lineTo(x,jcRy(x));for(let x=W;x>=0;x-=10)g.lineTo(x,jcRy(x)+2);g.closePath();g.fill();
   for(let i=0;i<60;i++){const x=q()*W,y=jcRy(x)+1+q()*6;g.fillStyle=q()<.5?dt[1]:mix(dt[0],'#ffffff',.2);g.beginPath();el(x,y,1.2+q()*1.8,.8+q());g.fill()}
   for(let x=0;x<W;x+=2+q()*4){const y=jcRy(x)-1,hh=2+q()*q()*9,lx=(q()-.5)*3;g.fillStyle=q()<.6?gr[1]:gr[0];g.beginPath();g.moveTo(x,y);g.lineTo(x+1.2+lx,y-hh);g.lineTo(x+2.6,y);g.fill()}
   g.fillStyle=gr[2];for(let x=2;x<W;x+=5+q()*9){const y=jcRy(x)+9+q()*3,hh=3+q()*q()*10;g.beginPath();g.moveTo(x,y);g.lineTo(x+2,y-hh);g.lineTo(x+4,y);g.fill()}
   for(let i=0;i<10;i++){const x=q()*W,y=jcRy(x)+16+q()*50;g.fillStyle=mix('#7a7480',dt[0],.45);g.beginPath();el(x,y,4+q()*6,3+q()*2.5);g.fill();g.fillStyle=hexA('#ffffff',.12);g.beginPath();el(x-1,y-1.5,2.5,1.2);g.fill()}
   if(c.fl){const fc=['#ffffff','#ffe14a','#ff8ab0','#b08aff'];for(let i=0;i<26;i++){const x=q()*W,y=jcRy(x)+12+q()*40;g.fillStyle=dk(fc[i%4]);circ(x,y,1.8);g.fill()}}
   /* a tree up the slope behind the path (a pine on snow, a rock spire where nothing grows) */
   const t0=th;th=Object.assign({},c,{leaf:lf&&lf.map(dk),trunk:dk(c.trunk||'#6b4428')});try{
    for(const [tx,sc] of [[130,1.05],[300,.8]]){g.save();g.translate(0,jcRy(tx)-4);if(lf)tree(tx,sc,jnR(tx));else{g.fillStyle=dk(c.mt[1]);g.beginPath();g.moveTo(tx-14,2);g.lineTo(tx-3,-70*sc);g.lineTo(tx+4,-62*sc);g.lineTo(tx+14,2);g.closePath();g.fill()}g.restore()}}finally{th=t0}
   /* the camp hollow: packed earth, a ring of fire stones, the log seat, a bedroll and a woodpile */
   g.fillStyle=hexA(mix(dt[0],'#ffb070',.2),.5);g.beginPath();el(600,GY+6,150,9);g.fill();
   g.strokeStyle='#2a1608';g.lineWidth=1.4;g.lineJoin='round';
   g.fillStyle='#5a3a1e';rr(JCR.LOG-22,GY-15,44,15,7);g.fill();g.stroke();g.fillStyle='#7a5230';rr(JCR.LOG-20,GY-14,40,4,2);g.fill();
   g.fillStyle='#b88a5a';g.beginPath();el(JCR.LOG+21,GY-7.5,4,7.2);g.fill();g.stroke();g.strokeStyle='#7a5230';g.lineWidth=1;g.beginPath();el(JCR.LOG+21,GY-7.5,2,4);g.stroke();
   g.fillStyle='#8c2a3a';g.strokeStyle='#2a1608';g.lineWidth=1.2;rr(462,GY-9,30,9,4.5);g.fill();g.stroke();g.fillStyle='#e8d8b8';g.fillRect(470,GY-9,3,9);g.fillRect(482,GY-9,3,9);
   for(const [lx,ly] of [[603,GY-5],[617,GY-5],[610,GY-13]]){g.fillStyle='#6a4426';g.beginPath();el(lx,ly,8,4.5);g.fill();g.stroke();g.fillStyle='#c8a070';g.beginPath();el(lx+6,ly,2,3.8);g.fill()}
   for(let i=0;i<9;i++){const a=PI*(.05+.9*i/8),sx=JCR.FIRE-Math.cos(a)*20,sy=GY-1+Math.sin(a)*2;g.fillStyle=i%2?'#6a6470':'#857e8a';g.beginPath();el(sx,sy,4.5,3.4);g.fill()}
   /* the merchant's wagon, exactly as on the rest island (runProps), anchored at AX on GY */
   const x=AX,G2=GY;
   g.fillStyle='rgba(0,0,0,.22)';g.beginPath();g.ellipse(x+40,G2+2,58,6,0,0,TAU);g.fill();
   g.strokeStyle='#2a1608';g.lineWidth=1.4;g.lineJoin='round';
   g.fillStyle=lg(0,G2-46,0,G2-12,'#b8763a','#7a4a22');rr(x+2,G2-46,78,34,4);g.fill();g.stroke();
   g.fillStyle='#3a2414';for(const wx of [x+18,x+64]){circ(wx,G2-9,9);g.fill();g.stroke()}g.fillStyle='#caa24a';for(const wx of [x+18,x+64]){circ(wx,G2-9,2.5);g.fill()}
   for(let i=0;i<6;i++){g.fillStyle=i%2?'#f4efe6':'#d1103a';g.beginPath();g.moveTo(x-4+i*15,G2-76);g.lineTo(x+11+i*15,G2-76);g.lineTo(x+9+i*15,G2-60);g.lineTo(x-2+i*15,G2-60);g.closePath();g.fill()}
   g.strokeStyle='#5a3a1e';g.lineWidth=3;g.beginPath();g.moveTo(x,G2-60);g.lineTo(x,G2-46);g.moveTo(x+82,G2-60);g.lineTo(x+82,G2-46);g.stroke();
   g.fillStyle='#ffd24a';circ(x+24,G2-52,4);g.fill();g.fillStyle='#8fdcff';circ(x+42,G2-52,4);g.fill();g.fillStyle='#ff5d7a';circ(x+60,G2-52,4);g.fill();
   halo(JCR.FIRE,GY-18,70,'#ffa046',.45);
   /* the dusk: the whole picture a touch warmer and darker toward the ground */
   g.fillStyle=lg(0,200,0,H,'rgba(40,10,40,0)','rgba(30,8,24,.3)');g.fillRect(0,200,W,H-200)});
  s.smk=jnLayer(s,'smk',32,32,()=>{g.fillStyle=radg(16,16,0,16,'rgba(110,96,110,.55)','rgba(110,96,110,.28)','rgba(110,96,110,0)');g.fillRect(0,0,32,32)});
  /* the lantern on its hook at the awning's corner, and its glass when lit */
  s.lan=jnLayer(s,'lan',16,22,()=>{g.strokeStyle='#2a1a10';g.lineWidth=1.2;g.beginPath();g.moveTo(8,0);g.lineTo(8,4);g.stroke();g.fillStyle='#3a2a1a';rr(3,4,10,3,1);g.fill();rr(3,17,10,3,1);g.fill();
   g.fillStyle='rgba(255,230,160,.25)';g.fillRect(4,7,8,10);g.strokeStyle='#3a2a1a';g.beginPath();g.moveTo(4,7);g.lineTo(4,17);g.moveTo(12,7);g.lineTo(12,17);g.moveTo(8,7);g.lineTo(8,17);g.stroke()})},
 step(s,dt){
  const t=s.t,x=jcRx(s,t);
  jnAt(s,'bed',0,'jn_rest_crickets');jnAt(s,'bed2',3.1,'jn_rest_crickets',{v:.8});
  if(t<4.3)jnStepSfx(s,s.ph0+.052*(x-JCR.X0),'jn_rest_step');
  jnAt(s,'lan',1.1,'jn_rest_lantern');jnAt(s,'hail',1.4,'jn_rest_hail');jnAt(s,'toss',1.9,'jn_rest_toss');jnAt(s,'glint',2.3,'jn_rest_glint');
  if(jnAt(s,'catch',2.75,'jn_rest_catch'))for(let i=0;i<4;i++)jcPart(s,{x:s.bot.x1,y:s.bot.y1,vx:(rnd()-.5)*90,vy:-30-rnd()*50,gv:160,s:2.2,c:'#ffb0c0',l:.4});
  if(jnAt(s,'pocket',3.35,'jn_rest_pocket'))s.pk=1;
  jnAt(s,'stow',4.05,'jn_rest_stow');jnAt(s,'sit',4.55,'jn_rest_sit');
  /* the fire: smoke puffs drift up and sideways; a spark now and then, a pop of 8 at 4.85, then a steady stream rising to about y 220 */
  const F=JCR.FIRE,GY=JCR.GY;
  if((s.sm-=dt)<=0){s.sm=.3;jcPart(s,{k:'puff',x:F+(rnd()-.5)*6,y:GY-34,vx:10+rnd()*8,vy:-26-rnd()*8,s:6+rnd()*2,gr:2.4,c:'#6a5a68',a:.5,l:2.4,cv:s.smk})}
  if(jnAt(s,'pop',4.85,'jn_rest_pop'))for(let i=0;i<8;i++)jcPart(s,{x:F+(rnd()-.5)*10,y:GY-20,vx:(rnd()-.5)*70,vy:-110-rnd()*80,gv:30,s:2.4,c:'#ffd24a',l:1+rnd()*.4,dr:.6});
  if((s.sp-=dt)<=0){s.sp=t>=4.85?.15:.45;jcPart(s,{x:F+(rnd()-.5)*8,y:GY-26,vx:(rnd()-.5)*24,vy:-90-rnd()*20,s:1.8,c:rnd()<.5?'#ffd24a':'#ff8a3a',l:1.3})}
  /* the bottle's sparkle trail: one pink mote every 0.05 s while it flies */
  if(t>=1.9&&t<2.75){s.bt-=dt;if(s.bt<=0){s.bt=.05;const b=jcRbot(s,t);jcPart(s,{x:b[0],y:b[1],s:2,c:'#ffb0c8',l:.3})}}
  if(jnAt(s,'vanish',3.35)){const pz=jcRpose(s,3.35),x1=jcRx(s,3.35),p=jcPt(x1,jcRy(x1),1,pz,[-2,-26]);jcPart(s,{k:'glow',x:p[0],y:p[1],s:16,c:'#ff5d7a',a:.9,l:.35})}
  jcTick(s,dt)},
 draw(s){
  const t=s.t,c=s.th,x=jcRx(s,t),y=jcRy(x),GY=JCR.GY,F=JCR.FIRE;
  /* the camera: a wide view of the valley with the camp lit below, closing in on the hero as he walks down (a little more for the catch),
     then on the fireside: the hero, the fire, the merchant and the wagon */
  const k=jnE((t-3.2)/1.2);s.z=jcKey(t,[[0,1],[.6,1],[2.55,1.3],[2.8,1.36],[3.3,1.32],[4.4,1.55]]);
  s.cx=lerp(x+110,590,k);s.cy=lerp(y-30,316,k);jcClampCam(s,W,H);
  /* once the camera has settled on the fireside (4.4 s) the background is copied 1:1 from a picture taken through it */
  const set=t>=4.4;if(set)blit(jcSnap(s,'bk',()=>jnPart(s.bg,0,0,jcView(s)),0,0,W,H,1),0,0);
  jcCam(s,()=>{
   if(!set)jnPart(s.bg,0,0,jcView(s));
   const sa=.5*clamp(t-1,0,1);if(sa>0){g.fillStyle='#ffffff';for(const q of s.st){g.globalAlpha=sa*(.6+.4*Math.sin(t*3+q[0]));g.fillRect(q[0],q[1],q[2],q[2])}g.globalAlpha=1}
   /* the lantern: dark until 1.1 s, then its glow grows in 0.2 s and flickers */
   blit(s.lan,JCR.LX-8,JCR.LY);const la=clamp((t-1.1)/.2,0,1);
   if(la>0){const fl=.85+.15*Math.sin(t*17);halo(JCR.LX,JCR.LY+12,30*la,'#ffd24a',.75*fl);g.fillStyle='#fff3c0';g.globalAlpha=la;g.fillRect(JCR.LX-2,JCR.LY+9,4,6);g.globalAlpha=1}
   /* the merchant, as on the island, facing the hero; he hops twice to wave */
   const hop=3*(Math.sin(PI*clamp((t-1.4)/.1,0,1))+Math.sin(PI*clamp((t-1.55)/.1,0,1)));
   jcMerch(s);g.save();g.translate(JCR.MER,GY-hop);g.scale(-1,1);g.drawImage(s.mc,-40,-80,80,90);g.restore();
   /* the campfire, as on the island: its glow, the outer flame and the bright core */
   const f=Math.sin(T*11)*3;halo(F,GY-18,40,'#ffa046',.2+.1*Math.sin(T*13));   /* the flicker (the steady glow is in the background picture) */
   g.fillStyle='#5a3a1e';g.fillRect(F-14,GY-6,28,5);
   g.fillStyle='#ff8a3a';g.beginPath();g.moveTo(F-10,GY-5);g.quadraticCurveTo(F-11,GY-22,F+f*.5,GY-36-f);g.quadraticCurveTo(F+11,GY-22,F+10,GY-5);g.closePath();g.fill();
   g.fillStyle='#fff3c0';g.beginPath();g.moveTo(F-4,GY-5);g.quadraticCurveTo(F-4,GY-14,F+f*.3,GY-21);g.quadraticCurveTo(F+4,GY-14,F+4,GY-5);g.closePath();g.fill();
   /* the hero's long dusk shadow, stretched uphill away from the low sun, shorter and darker by the fire */
   const nf=clamp((x-430)/100,0,1),ang=x<470?Math.atan(105*6*(x/470)*(1-x/470)/470):0;
   g.save();g.translate(x,y+1);g.rotate(ang);g.fillStyle='rgba(10,0,10,'+(.22+.12*nf).toFixed(2)+')';g.beginPath();g.ellipse(-lerp(28,14,nf),0,lerp(32,18,nf),3.5,0,0,TAU);g.fill();g.restore();
   const pz=jcRpose(s,t);
   if(pz.nw)jcStow(x,y,1,pz,0);
   jcHero(x,y,1,pz);
   if(pz.nw)jcStow(x,y,1,pz,1);
   /* the potion: flying, then in the back hand until it goes in the pouch */
   if(t>=1.9&&t<3.35){const b=t<2.75?jcRbot(s,t):jcPt(x,y,1,pz,pz.back),sp=t<2.75?(t-1.9)/.85*2*TAU:0;jcBottle(b[0],b[1]+(t<2.75?0:-2),sp)}
   /* the firelight on him grows as he nears the fire */
   const fa=clamp((x-300)/230,0,1);if(fa>0)halo(x+8,y-28,44,'#ffa046',.42*fa*(.9+.1*Math.sin(T*13)));
   jcParts(s);
   for(const q of s.ff){const fx=q.x+Math.sin(t*.9+q.p)*24,fy=q.y+Math.sin(t*1.3+q.q)*14,b=.5+.5*Math.sin(t*3.4+q.p*3);halo(fx,fy,9,'#ffe07a',b*.8);g.fillStyle='#fff6c0';g.globalAlpha=b;g.fillRect(fx-1,fy-1,2,2);g.globalAlpha=1}});
  /* the island's own weather on top (light at a rest stop: rain at 40%) */
  const A=AMB[c.amb],a0=A&&A.a;if(A&&c.amb==='rain')A.a=a0*.4;try{jnAmb(0)}finally{if(A)A.a=a0}}});
/* the merchant, as on the island (human() in his hood and robe), painted into a small picture 15 times a second and copied in between */
function jcMerch(s){let c=s.mc;if(!c){const q=Math.max(1,S)*1.6;c=s.mc=document.createElement('canvas');c.width=Math.ceil(80*q);c.height=Math.ceil(90*q);c.q=q;s.mct=-9}
 if(T-s.mct<1/15&&T>=s.mct)return;s.mct=T;const x=c.getContext('2d'),o0=g;x.setTransform(c.q,0,0,c.q,40*c.q,80*c.q);x.clearRect(-40,-80,80,90);g=x;
 try{human({hf:0,x:JCR.MER,px:JCR.MER,a:1,s:'idle',af:0,guard:0},{b:['#3a2a5a','#7a5ab0'],sk:'#e8c8a8',gear:'hood',wp:'none',eye:'#ffffff',robe:1})}finally{g=o0}}
/* the bottle in flight at time t: from the merchant's hand to where the hero's back hand will be at 2.75 s, two turns of spin */
function jcRbot(s,t){const b=s.bot,u=clamp((t-1.9)/.85,0,1);return[lerp(b.x0,b.x1,u),lerp(b.y0,b.y1,u)-4*b.h*u*(1-u)]}
/* the pink potion: a round bottle with a neck and a cork, glowing */
function jcBottle(x,y,a){halo(x,y,14,'#ff5d7a',.55);g.save();g.translate(x,y);g.rotate(a);g.strokeStyle='#3a1020';g.lineWidth=1;
 g.fillStyle='#ff5d7a';circ(0,1,4);g.fill();g.stroke();g.fillStyle='#ffd0dc';g.fillRect(-1,-5,2,3);g.fillStyle='#8a5a32';g.fillRect(-1.3,-6.5,2.6,1.8);g.fillStyle='rgba(255,255,255,.8)';g.fillRect(-2.2,-.8,1.3,1.3);g.restore()}
/* the sounds of the walk down to the fire (recipe format: see the SFX table) */
sfxDef({
 jn_rest_crickets:{w:'walk down to a rest stop: an evening bed of crickets with a far crackle of the fire',vr:[.3,8],L:[{tone:'sine',f:4300,trem:[28,.95],a:.02,d:.25,c:1,n:8,s:.36,v:.07},{tone:'sine',f:3750,trem:[24,.9],t:.17,a:.02,d:.2,c:1,n:7,s:.41,v:.05},{noise:'pink',lp:500,a:.4,h:1.6,d:2.9,c:1,v:.1},{noise:'white',bp:2600,q:1,t:.1,d:.015,c:4,n:6,s:.43,fa:.85,v:.18}]},
 jn_rest_step:{w:'walk down to a rest stop: a soft step on grass',vr:[1.5,25],L:[{noise:'pink',bp:[900,500],q:.8,a:.005,d:.07,v:.45},{noise:'white',hp:3000,d:.04,v:.08}]},
 jn_rest_lantern:{w:'walk down to a rest stop: the merchant\'s lantern lights, a clink and a soft whump',L:[{ring:'glass',f:2100,d:.25,v:.18},{noise:'pink',lp:[400,900],a:.04,t:.06,d:.3,c:1.5,v:.35},{tone:'sine',f:[90,140],t:.06,a:.03,d:.25,v:.15}]},
 jn_rest_hail:{w:'walk down to a rest stop: the merchant waves, a small bell rung twice',rv:.2,L:[{ring:'bell',f:880,d:.6,v:.22,n:2,s:.15,ps:[0,4]}]},
 jn_rest_toss:{w:'walk down to a rest stop: a potion tossed high, a whoosh going up',L:[{noise:'white',bp:[500,2400],q:1.4,a:.05,d:.3,c:1.5,v:.4},{tone:'sine',f:[300,700],d:.2,v:.06}]},
 jn_rest_glint:{w:'walk down to a rest stop: the potion glints at the top of its arc, a tiny chime',L:[{ring:'glass',f:3200,d:.35,v:.15},{tone:'sine',f:4800,a:.005,d:.15,v:.04}]},
 jn_rest_catch:{w:'walk down to a rest stop: the hero catches the potion, glass in a glove',L:[{noise:'pink',lp:1200,d:.05,v:.45},{ring:'glass',f:1500,t:.01,d:.18,c:3,v:.16},{tone:'sine',f:[180,110],d:.05,v:.2}]},
 jn_rest_pocket:{w:'walk down to a rest stop: the potion goes in the pouch, a clink',L:[{ring:'glass',f:1900,d:.12,c:3,v:.15,n:2,s:.06,fa:.5},{noise:'pink',bp:800,q:.8,a:.01,d:.12,v:.25}]},
 jn_rest_stow:{w:'walk down to a rest stop: the weapon put away, sliding home',L:[{noise:'white',bp:[2500,5000],q:2,a:.05,d:.28,c:1,v:.3},{ring:'metal',f:1400,t:.27,d:.2,v:.22}]},
 jn_rest_sit:{w:'walk down to a rest stop: sitting down on the log, a soft thump on wood',L:[{tone:'sine',f:[130,70],d:.12,c:3,v:.45},{noise:'pink',lp:600,d:.08,v:.35},{ring:'wood',f:260,d:.12,v:.15}]},
 jn_rest_pop:{w:'walk down to a rest stop: a log pops in the fire and throws sparks',L:[{noise:'white',bp:1800,q:.9,d:.03,c:4,v:.6},{noise:'white',hp:3500,t:.02,d:.012,n:5,s:.05,fa:.7,v:.25},{tone:'sine',f:[260,120],d:.04,v:.2}]}});
