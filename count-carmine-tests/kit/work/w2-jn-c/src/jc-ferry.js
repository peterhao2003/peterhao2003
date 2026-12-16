/* ---- the sky ferry: a little sailing sky-boat between the islands. The hero sits on the gunwale with his legs dangling over the drop,
   a gust fills the sail and the boat surges, his boot dips through a cloud top, the destination rises out of the clouds ahead and he stands
   at the bow with one boot up on the rail, pointing his weapon at it, cape streaming. The sail spills, the bow bumps the island's edge and he
   hops onto the grass. The helmsman, in the merchant's hood and robe, steers from the stern. For high sky and meadow islands, now and then
   sunset, autumn and moon ones.
   Screen units. The boat is drawn in its own units (origin at its centre, x toward the bow), placed at screen (BX,BY) with a bob and a roll;
   the hero and the helmsman are drawn inside that transform, so they ride every bob and roll. The boat and the island are drawn close up, then
   under a slow zoom out (1.4 to 1.05) that takes in both; the sky and the clouds are not zoomed (they fill the screen) ---- */
const JCF={BX:300,BY:300,HX:38,SX:46,IL0:560,IL1:372,IT:310,IW:250};
/* the top of the hull (the gunwale) at boat x: a crescent, swept up at the bow (right) and a little at the stern */
const jcFg=x=>-12-(x>30?Math.pow((x-30)/44,2)*22:0)-(x<-40?Math.pow((-40-x)/26,2)*6:0);
const jcFk=x=>-12+30*Math.pow(Math.sin(PI*clamp((x+68)/142,0,1)),.7);   /* its keel */
/* the boat's speed at t (sky units a second) and how far it has come (a table every 1/120 s) */
const jcFv=t=>t<1.05?60:t<1.55?lerp(60,280,1-Math.pow(1-(t-1.05)/.5,2)):t<4.3?280:t<4.9?lerp(280,40,jnE((t-4.3)/.6)):40*(1-clamp((t-4.9)/.6,0,1));
function jcFo(s,t){const a=s.ot,i=clamp(t*120,0,a.length-1),k=Math.floor(i);return k>=a.length-1?a[a.length-1]:lerp(a[k],a[k+1],i-k)}
/* the boat's place at t: centre x,y and its turn r (a bob, a roll, the nose lifting as it surges, the bump on the island's edge) */
function jcFb(t){
 const sg=t>1.05&&t<1.9?-.06*Math.sin(PI*(t-1.05)/.85):0,bp=t>4.9&&t<5.4?-.05*Math.sin(PI*(t-4.9)/.25)*Math.exp(-(t-4.9)*4):0;
 return{x:JCF.BX-(t>5.3?36*(t-5.3)*(t-5.3+.6):0),y:JCF.BY+3*Math.sin(1.2*TAU*t),r:.03*Math.sin(.9*TAU*t)+sg+bp}}
const jcFp=(b,x,y)=>[b.x+x*Math.cos(b.r)-y*Math.sin(b.r),b.y+x*Math.sin(b.r)+y*Math.cos(b.r)];   /* a boat point on the screen */
const jcFil=t=>JCF.IL0+(JCF.IL1-JCF.IL0)*jnE((t-3.15)/1.75);   /* the island's left edge */
const jcFit=t=>t<2.5?470:lerp(470,JCF.IT,1-Math.pow(1-clamp((t-2.5)/1.2,0,1),3));   /* its grass top, rising out of the clouds */
/* how full the sail is at t: luffing, filling with an overshoot at 1.05 s, full, spilling at 4.3 s */
function jcFbelly(t){if(t<1.05)return 4*Math.sin(t*16);if(t<1.15)return lerp(0,16,(t-1.05)/.1);if(t<1.3)return lerp(16,14,(t-1.15)/.15);if(t<4.3)return 14+Math.sin(t*9)*.6;
 const u=clamp((t-4.3)/.35,0,1);return lerp(14,2,u)+(u>=1?3*Math.sin(t*16):0)}
/* the hero at t: {x,y} his feet in boat units (or on the screen once he has hopped off: sc:1), and his pose */
function jcFhero(s,t){
 const w=P.w,G=jcFg,sw=t<1.05?1.3:t<2.4?2.1:1.5,q=Math.sin(t*sw*TAU);
 /* sitting on the gunwale, hips on it, legs dangling over the drop and swinging; the weapon across his lap */
 const lap=w===3?{back:[-8,-24]}:{ang:0,off:-4,hand:[7,-26],back:[-8,-24]};
 const sit=Object.assign({air:1,legs:[-1.45,1.5+.2*q,-1.3,1.4-.2*q],lean:jcKey(t,[[0,.05],[.9,.05],[1,-.05],[1.05,-.05],[1.13,-.18],[1.4,.05]])},lap);
 if(t>=1.9&&t<2.2){const u=Math.sin(PI*(t-1.9)/.3);sit.legs=[-1.45-.15*u,lerp(sit.legs[1],.6,u),-1.3-.1*u,lerp(sit.legs[3],.7,u)]}
 const hx=JCF.HX,sy=G(hx)+23;
 if(t<2.8)return{x:hx,y:sy,pz:sit};
 /* up from the gunwale, a step to the bow, then the boot up on the rail and the weapon pointed at the island */
 const fx=JCF.SX,fy=G(fx)+.5,st={air:1,legs:[-.46,.3,.4,.12],lean:.04,back:[-6,-25]};
 if(t<3.15){const u=jnE((t-2.8)/.3),x=lerp(hx,fx,jnE((t-2.9)/.25)),y=lerp(sy,fy,u);return{x,y,pz:jcMix(sit,st,u)}}
 const sx=fx+9,sty=-80+(sx+5)*(46/79);   /* the stay where his back hand grips it */
 const pa=-.35+jcKey(t,[[3.15,.5],[3.35,-.05],[3.45,0]]);
 const pt={air:1,legs:[-1.5,1.42,.15,.1],lean:.12,ang:w===3?undefined:pa,off:w===3?0:2,hand:w===3?undefined:[15,-44+((pa+.35)*10)],back:[-1,sty-fy]};
 if(w===3){pt.hand=[16,-40];pt.ang=-.25}
 if(t<4.3){const u=jnE((t-3.15)/.2);return{x:fx,y:fy,pz:jcMix(st,pt,u)}}
 if(t<4.9){const u=jnE((t-4.3)/.25);return{x:fx,y:fy,pz:jcMix(pt,st,u)}}
 /* the bump (a knee dip), then the hop from the bow onto the grass, then walking right on the island */
 if(t<5){const d=Math.sin(PI*(t-4.9)/.1);return{x:fx,y:fy,pz:Object.assign({},st,{legs:[-.46-.2*d,.3+.5*d,.4+.15*d,.12+.45*d]})}}
 return null}
jnDef('jcFerry',{pick:(f,t)=>t.goal==='rest'||t.goal==='boss'?0:t.th==='highsky'?3:t.th==='meadow'?2:t.th==='sunset'||t.th==='autumn'||t.th==='moon'?1:0,dur:6.2,
 start(s){
  const c=s.th,cl=c.cl||'#ffffff',sh=mix(cl,c.sky[0],.35),haze=c.sky[1];
  Object.assign(s,{pt:[],stk:0,wk:0});
  const ot=[0];let o=0;for(let i=1;i<=Math.ceil(s.dur*120);i++){o+=jcFv(i/120)/120;ot.push(o)}s.ot=ot;
  const pk=rgbOf(cl).join(',');s.puf=jnLayer(s,'puf',32,32,()=>{g.fillStyle=radg(16,16,0,16,'rgba('+pk+',.95)','rgba('+pk+',.6)','rgba('+pk+',0)');g.fillRect(0,0,32,32)});   /* a soft wisp of cloud */
  /* three banks of cloud, far to near, and small islands far off */
  s.c0=jnLayer(s,'c0',1000,130,()=>{g.globalAlpha=.55;jnClouds(1000,130,3,mix(cl,haze,.45),mix(sh,haze,.45),7,.7)});
  s.c1=jnLayer(s,'c1',1100,150,()=>{g.globalAlpha=.85;jnClouds(1100,150,7,mix(cl,haze,.2),mix(sh,haze,.2),7,1)});
  s.c2=jnLayer(s,'c2',1300,170,()=>jnClouds(1300,170,11,cl,sh,8,1.35));
  s.far=jnLayer(s,'far',1400,170,()=>{for(const [x,y,k,sd] of [[120,40,.26,5],[640,70,.2,9],[1040,30,.3,13]]){g.save();g.translate(x,y);g.scale(k,k);jnIsle(300,30,sd,1,c);g.restore()}
   g.globalCompositeOperation='source-atop';g.fillStyle=hexA(haze,.5);g.fillRect(0,0,1400,170)});
  /* the destination, rising out of the clouds: its edge faces the boat */
  s.isl=jnLayer(s,'isl',JCF.IW+20,420,()=>{g.translate(10,0);jnIsle(JCF.IW,130,Math.floor(s.rd*1e4)+3,-1,c)});
  /* the hull: planks with lighter seams, a gold trim, the low rail along the bow and the mast's foot */
  const WOOD=c.trunk||'#6b4428';
  s.hull=jnLayer(s,'hull',170,90,()=>{g.translate(80,50);const top=[],bot=[];for(let x=-68;x<=76;x+=4){top.push([x,jcFg(x)]);bot.push([x,jcFk(x)])}
   const path=()=>{g.beginPath();top.forEach((p,i)=>g[i?'lineTo':'moveTo'](p[0],p[1]));for(let i=bot.length-1;i>=0;i--)g.lineTo(bot[i][0],bot[i][1]);g.closePath()};
   g.fillStyle=lg(0,-30,0,20,mix(WOOD,'#ffffff',.18),WOOD,mix(WOOD,'#000000',.45));path();g.fill();
   g.save();path();g.clip();g.strokeStyle=hexA(mix(WOOD,'#ffffff',.4),.55);g.lineWidth=1.2;for(const k of [.3,.55,.78]){g.beginPath();for(let x=-70;x<=78;x+=4)g.lineTo(x,lerp(jcFg(x),jcFk(x),k));g.stroke()}
   g.strokeStyle=hexA('#000000',.3);for(let x=-50;x<70;x+=26){g.beginPath();g.moveTo(x,-20);g.lineTo(x+2,20);g.stroke()}g.restore();
   g.strokeStyle='#2a1608';g.lineWidth=1.4;path();g.stroke();
   g.strokeStyle='#caa24a';g.lineWidth=2.4;g.beginPath();top.forEach((p,i)=>g[i?'lineTo':'moveTo'](p[0],p[1]+1.6));g.stroke();
   g.strokeStyle='#8a6a2a';g.lineWidth=1.6;g.beginPath();for(let x=40;x<=72;x+=2)g.lineTo(x,jcFg(x)-3.5);g.stroke();for(let x=44;x<=70;x+=9){g.beginPath();g.moveTo(x,jcFg(x)+1);g.lineTo(x,jcFg(x)-3.5);g.stroke()}
   g.fillStyle='#caa24a';circ(75,jcFg(75),2.6);g.fill();
   /* a little lantern hung at the stern post and a coil of rope */
   g.fillStyle='#3a2414';g.fillRect(-67,jcFg(-67)-12,3,14);g.fillStyle='#ffd24a';rr(-71,jcFg(-67)-6,6,7,2);g.fill()});
  const b5=jcFb(5),p5=jcFp(b5,JCF.SX,jcFg(JCF.SX));s.hop=[p5[0],p5[1],p5[0]+80];   /* where the hop off the bow starts and lands */
  s.helm=Object.assign(mk('rogue',0,0),{s:'idle',f:1,hf:0,af:0,guard:0,a:1,x:0,px:0})},
 step(s,dt){
  const t=s.t;
  jnAt(s,'bed',0,'jn_ferry_wind');jnAt(s,'bed2',3,'jn_ferry_wind',{v:.8});
  jnAt(s,'f1',.2,'jn_ferry_flap');jnAt(s,'f2',.6,'jn_ferry_flap',{v:.7});
  /* the gust: three thin streaks race right to left above the boat */
  if(jnAt(s,'gust',.9,'jn_ferry_gust'))for(let i=0;i<3;i++)jcPart(s,{k:'line',x:W+40+i*60,y:150+i*22,vx:-1100,s:1.2,c:'#ffffff',a:.7,l:.8,z:1});
  jnAt(s,'whump',1.05,'jn_ferry_whump');jnAt(s,'creak',1.15,'jn_ferry_creak');
  /* speed streaks while the boat flies fast */
  if(jcFv(t)>200&&(s.stk-=dt)<=0){s.stk=.25;for(let i=0;i<6;i++)jcPart(s,{k:'line',x:W+20+rnd()*200,y:90+rnd()*300,vx:-1300-rnd()*500,s:1,c:'#ffffff',a:.45,l:.7,z:1})}
  /* the boot in the cloud: a trail of small cloud puffs from the dangling boot */
  if(jnAt(s,'wake',1.9,'jn_ferry_wake'))s.wk=6;
  if(s.wk>0&&t>=1.9&&(s.wt0=(s.wt0||0)-dt)<=0){s.wt0=.05;s.wk--;const b=jcFb(t),p=jcFp(b,JCF.HX+24,jcFg(JCF.HX)+24);jcPart(s,{k:'puff',x:p[0],y:p[1],vx:-150-rnd()*60,vy:-10-rnd()*20,s:5+rnd()*3,gr:1.4,a:.9,l:.7,cv:s.puf})}
  /* the island rises shedding wisps of cloud and a few pebbles */
  if(jnAt(s,'isl',2.5,'jn_ferry_island'))s.shed=1;
  if(s.shed&&t<3.8&&(s.sd=(s.sd||0)-dt)<=0){s.sd=.08;const x=jcFil(t)+40+rnd()*(JCF.IW-80),y=jcFit(t)+90+rnd()*70;
   jcPart(s,rnd()<.6?{k:'puff',x,y,vx:-20,vy:30+rnd()*30,s:6+rnd()*5,gr:1.5,a:.8,l:1,cv:s.puf}:{x,y,vy:40,gv:500,s:2.5,c:s.th.dirt[0],l:1})}
  jnAt(s,'luff',4.3,'jn_ferry_luff');
  if(jnAt(s,'bump',4.9,'jn_ferry_bump')){s.shk=2;const b=jcFb(4.9),p=jcFp(b,74,jcFg(74));for(let i=0;i<5;i++)jcPart(s,{x:p[0]+6,y:p[1]+4,vx:20+rnd()*80,vy:-60-rnd()*80,gv:500,s:2.5,c:s.th.gr[1],l:.6})}
  if(jnAt(s,'land',5.3,'jn_ferry_land')){const h=s.hop;for(let i=0;i<6;i++)jcPart(s,{k:'puff',x:h[2]+(rnd()-.5)*14,y:JCF.IT-2,vx:(rnd()-.5)*50,vy:-10-rnd()*15,s:3,gr:1.4,c:s.th.dirt[0],a:.6,l:.5})}
  if(t>=5.3)jnStepSfx(s,(t-5.3)*12,'jn_ferry_step');
  if(s.shk>0)s.shk=Math.max(0,s.shk-dt*10);
  jcTick(s,dt)},
 draw(s){
  const t=s.t,c=s.th,o=jcFo(s,t),b=jcFb(t),w=P.w;s.dx=o-(s.po===undefined?o:s.po);s.po=o;
  jnSky(s);
  jnTile(s.far,-o*.1,110);jnTile(s.c0,-o*.2,175);jnTile(s.c1,-o*.5,255);
  /* the boat and the island: close on the boat, then a slow zoom out (1.4 to 1.05 between 2.5 and 3.5 s) to take in the island */
  const zu=jnE((t-2.5)/1);s.z=1.4-.35*zu;s.cx=lerp(300,440,zu);s.cy=lerp(285,300,zu);
  jcCam(s,()=>{
   /* the island, its grass top at it, rising out of the clouds and sliding in to meet the bow */
   if(t>=2.5)blit(s.isl,jcFil(t)-10,jcFit(t)-130);
   /* the helmsman at the stern, the hull in front of his legs, the tiller in his hand */
   g.save();g.translate(b.x,b.y);g.rotate(b.r);
   /* the mast and the boom, the stay to the bow, the pennant, then the sail */
   const mx=-5,mt=-82;g.strokeStyle='#3a2414';g.lineWidth=4;g.lineCap='round';g.beginPath();g.moveTo(mx,jcFg(mx)+6);g.lineTo(mx,mt);g.stroke();g.strokeStyle=c.trunk||'#6b4428';g.lineWidth=2.4;g.stroke();
   g.strokeStyle='#3a2414';g.lineWidth=3;g.beginPath();g.moveTo(mx,-28);g.lineTo(-58,-27);g.stroke();
   g.strokeStyle='rgba(40,24,16,.8)';g.lineWidth=1;g.beginPath();g.moveTo(mx,mt+2);g.lineTo(75,jcFg(75));g.stroke();
   const pf=t<.9?Math.sin(t*20)*4:Math.sin(t*30)*1.2,pl=t<.9?14:20;g.fillStyle=c.gr[1];g.beginPath();g.moveTo(mx,mt);g.quadraticCurveTo(mx-pl*.5,mt+2+pf,mx-pl,mt+3+pf*1.5);g.lineTo(mx,mt+7);g.closePath();g.fill();
   jcFsail(t,mx,mt,c);
   const nod=t>5&&t<5.35?.1*Math.abs(Math.sin((t-5)/.35*TAU)):0;
   g.save();g.translate(-50,-4);g.rotate(nod);g.scale(.95,.95);human(s.helm,{b:['#3a2a5a','#7a5ab0'],sk:'#e8c8a8',gear:'hood',wp:'none',eye:'#ffffff',robe:1});g.restore();
   blit(s.hull,-80,-50);
   g.strokeStyle='#3a2414';g.lineWidth=2.4;g.beginPath();g.moveTo(-66,jcFg(-66)-2);g.lineTo(-40,-26);g.stroke();
   /* the hero, riding the boat */
   const h=jcFhero(s,t);
   if(h){const pz=h.pz,cs=jcKey(t,[[0,.25],[1.05,.25],[1.15,1],[4.3,1],[4.6,.4]]);
    jcCape(h.x,h.y,1,pz.lean||0,cs,t);
    jcHero(h.x,h.y,1,pz)}
   g.restore();
   /* the hop off the bow: 80 across in an arc 30 high, then walking right on the island */
   if(!h){const [x0,y0,x1]=s.hop,u=clamp((t-5)/.3,0,1),y1=JCF.IT;
    if(t<5.3){const x=lerp(x0,x1,u),y=lerp(y0,y1,u)-30*Math.sin(PI*u);jcHero(x,y,1,{air:1,legs:[-.8,1.3,.2,1.35],ang:-.9,back:[-14,-38],lean:0})}
    else{const a=t-5.3,x=x1+90*a+20*Math.min(a,.3);g.fillStyle='rgba(0,0,0,.25)';g.beginPath();g.ellipse(x,y1+2,15,4,0,0,TAU);g.fill();
     const pz=a<.1?{legs:[-.55,1.1,.3,.9],lean:.06}:{legs:jcWalk(a*12),lean:.06};jcHero(x,y1,1,pz)}}
   /* the sail lit from the sun's side while he points */
   if(t>3.15&&t<4.4){const k=Math.sin(PI*(t-3.15)/1.25),sp=jcFp(b,-30,-50);halo(sp[0],sp[1],60,c.orb||'#ffffff',.3*k)}
   jcParts(s)});
  /* the near clouds race below and in front of the hull's lower edge */
  jnTile(s.c2,-o*1.2,282);
  jnAmb(s.dx*.6)}});
/* the sail: a triangle from the masthead to the boom, white with the merchant's red stripe; its free edge bellies out by jcFbelly */
function jcFsail(t,mx,mt,c){
 const be=jcFbelly(t),A=[mx-1,mt+4],B=[mx-1,-29],C=[-56,-29],mxp=(A[0]+C[0])/2,myp=(A[1]+C[1])/2,dx=C[0]-A[0],dy=C[1]-A[1],n=Math.hypot(dx,dy),nx=dy/n,ny=-dx/n;
 const cx=mxp+nx*be*1.6,cy=myp+ny*be*1.6,fy=-29+be*.35;
 const path=()=>{g.beginPath();g.moveTo(A[0],A[1]);g.lineTo(B[0],B[1]);g.quadraticCurveTo((B[0]+C[0])/2,fy+3,C[0],C[1]);g.quadraticCurveTo(cx,cy,A[0],A[1]);g.closePath()};
 g.fillStyle=lg(mx,0,-56-be,0,'#f4efe6','#ddd4c6');path();g.fill();
 g.save();path();g.clip();g.fillStyle='#d1103a';g.beginPath();g.moveTo(-70,-44);g.lineTo(mx+2,-50);g.lineTo(mx+2,-43);g.lineTo(-70,-37);g.closePath();g.fill();
 g.fillStyle=hexA('#000000',.1);g.beginPath();g.moveTo(A[0],A[1]);g.quadraticCurveTo(cx*.6+A[0]*.4,cy*.6+A[1]*.4,C[0],C[1]);g.lineTo(B[0],B[1]);g.closePath();g.fill();g.restore();
 g.strokeStyle='#8a7a68';g.lineWidth=1;path();g.stroke();
 g.strokeStyle=hexA('#8a7a68',.5);g.beginPath();for(let k=1;k<4;k++){const u=k/4;g.moveTo(lerp(A[0],B[0],u),lerp(A[1],B[1],u));g.lineTo(lerp(A[0],C[0],u)+nx*be*u*(1-u)*2.4,lerp(A[1],C[1],u)+ny*be*u*(1-u)*2.4)}g.stroke()}
sfxDef({
 jn_ferry_wind:{w:'sky ferry: a high, soft wind bed',vr:[.3,8],L:[{noise:'white',bp:[1400,2200,1600],q:2.5,a:.5,h:1.3,d:2.9,c:1,v:.14},{noise:'pink',lp:900,a:.6,h:1,d:2.8,c:1,v:.2}]},
 jn_ferry_flap:{w:'sky ferry: the slack sail flaps',vr:[1,15],L:[{noise:'pink',bp:1100,q:1.2,d:.05,c:3,n:3,s:.07,fa:.7,v:.75}]},
 jn_ferry_gust:{w:'sky ferry: the wind rises in a gust',L:[{noise:'white',bp:[600,2600,1400],q:1.4,a:.15,d:.6,c:1.4,v:.4},{noise:'pink',lp:[400,1200],a:.2,d:.6,v:.25}]},
 jn_ferry_whump:{w:'sky ferry: the sail fills with a deep thump',L:[{tone:'sine',f:[120,55],d:.22,c:3,v:.7},{noise:'pink',bp:[300,700],q:.9,d:.25,c:2,v:.55},{noise:'white',bp:1600,q:1,d:.05,v:.2}]},
 jn_ferry_creak:{w:'sky ferry: the hull\'s wood creaks as it surges',L:[{tone:'saw',f:[180,150,175],lp:900,trem:[45,.7],a:.04,d:.45,c:1.2,v:.18},{ring:'wood',f:320,t:.05,d:.2,v:.2}]},
 jn_ferry_wake:{w:'sky ferry: the hero\'s boot drags through a cloud, a soft whoosh',L:[{noise:'white',bp:[900,500],q:.8,a:.06,d:.4,c:1.6,v:.35}]},
 jn_ferry_island:{w:'sky ferry: the island rises out of the clouds, a deep rising whoom',rv:.35,L:[{tone:'sine',f:[45,80],a:.4,d:1.4,c:1.6,v:.45},{tone:'saw',f:[60,95],lp:[200,500],u:15,a:.5,d:1.3,c:1.6,v:.18},{noise:'brown',lp:400,a:.4,d:1.2,v:.25}]},
 jn_ferry_luff:{w:'sky ferry: the sail spills and goes slack',L:[{noise:'pink',bp:[900,500],q:1,a:.03,d:.4,c:1.5,v:.5},{noise:'pink',bp:1100,q:1.2,t:.2,d:.05,c:3,n:3,s:.08,fa:.6,v:.3}]},
 jn_ferry_bump:{w:'sky ferry: the bow bumps the island\'s edge, a hollow wooden thunk',rv:.2,L:[{tone:'sine',f:[150,70],d:.2,c:3,v:.5},{ring:'wood',f:180,d:.35,v:.3},{noise:'pink',lp:900,d:.08,v:.4}]},
 jn_ferry_step:{w:'sky ferry: a step on the island\'s grass',vr:[1.5,25],L:[{noise:'pink',bp:[900,500],q:.8,a:.005,d:.07,v:.45},{noise:'white',hp:3000,d:.04,v:.08}]},
 jn_ferry_land:{w:'sky ferry: the hero lands on the grass',L:[{tone:'sine',f:[120,50],d:.12,c:3,v:.55},{noise:'pink',lp:[1200,300],d:.12,v:.5},{noise:'white',hp:3500,d:.05,v:.1}]}});
