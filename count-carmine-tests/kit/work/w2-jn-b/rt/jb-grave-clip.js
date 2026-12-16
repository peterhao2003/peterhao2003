/* ---- (5) Grandmother's footsteps: the graveyard path by lantern, for night, dusk and grave islands ----
   world units = screen units, the camera drifting right at 12 a second; the path at y 360. Five will-o'-the-wisps sneak after the hero in
   single file; when he spins round with his lantern raised they freeze, dimmed, and the last one bumps into the one ahead. Caught a second
   time they freeze all crooked, the front one ducked behind a headstone. Then the iron gate creaks open by itself, the wisps rush over his
   head through it, ring the arch and burst into motes, and he walks on through; the gate swings shut behind him.
   Departures from the storyboard: the camera only drifts (the hero walks across the screen to reach the gate at x 420 in time); the gate
   is seen face on with its right post in front of the path, so he passes behind it */
const JBG={GY:360,GX:420,SC:1.1,HS:244};
const jbGx=t=>t<2.35?100+80*t:t<3.2?288:t<3.55?288+22*jnE((t-3.2)/.35):t<3.9?310:310+110*(t-3.9);   /* the hero's x */
const jbGv=t=>t<2.35?80:t>=3.2&&t<3.55?63:t>=3.9?110:0;                                              /* his speed */
const jbGf=t=>t>=2.5&&t<3.2||t>=3.55&&t<3.9?-1:1;                                                  /* his facing */
/* the gate's leaves: shut, a creak that stalls at .4, then swinging free to 1.3 with a little bounce; shut again at 5.6 */
const jbGa=t=>t<4.1?0:t<4.3?.4*jnE((t-4.1)/.2):t<4.42?.4+Math.sin(t*90)*.01:t<4.9?.4+1*eOut((t-4.42)/.48):t<5.05?1.4-.1*jnE((t-4.9)/.15):t<5.6?1.3:1.3*(1-clamp((t-5.6)/.22,0,1)**2);
/* wisp i at time t: [x, y, alpha, glow] or null before it appears */
function jbGw(t,i){
 const ap=.9+.3*i;if(t<ap)return null;
 const fa=clamp((t-ap)/.3,0,1),d=90+28*i,bob=k=>Math.sin(TAU*1.5*k-i*.7)*6,fol=(k,dd)=>jbGx(Math.max(0,k-.08*i))-dd;
 if(t<2.5)return[t<2.35?fol(t,d):fol(2.35,d)+6*jnE((t-2.35)/.15),300+bob(Math.min(t,2.5)),fa,1];
 /* caught once: frozen and dimmed; the last one bumps into the one ahead, and they jolt apart */
 const x1=fol(2.35,d)+6+(i===4?(t<2.6?22*jnE((t-2.5)/.1):19):0)+(i===3&&t>=2.6?3*jnE((t-2.6)/.05):0),y1=300+bob(2.5)+2;
 if(t<3.2)return[x1,y1,fa,.4];
 /* the moment he turns away they snap 20 closer and follow again */
 const fx=k=>x1+20*jnE((k-3.2)/.08)+jbGx(k)-jbGx(3.2);
 if(t<3.55)return[fx(t),300+bob(t),1,lerp(.4,1,clamp((t-3.2)/.1,0,1))];
 /* caught again, crooked: the front one ducked behind a headstone, two stacked, the others out of line */
 const x2=fx(3.55),y2=300+bob(3.55),u=jnE((t-3.55)/.06),cr=[[JBG.HS-x2,22],[0,0],[28,-13],[0,10],[0,-8]][i];
 const xc=x2+cr[0]*u,yc=y2+cr[1]*u;
 if(t<3.9)return[xc,yc,1,.4];
 /* following again, then the rush over his head, through the gate, once round the arch, up and gone */
 const xf=jbGx(t)-d+20,yf=300+bob(t),k=jnE((t-3.9)/.3);
 if(t<4.4+.06*i)return[lerp(xc,xf,k),lerp(yc,yf,k),1,lerp(.4,1,k)];
 const t0=4.4+.06*i,a0=[jbGx(t0)-d+20,300+bob(t0)],v=(t-t0)/.35;
 if(v<1){const e=jnE(v),c=[jbGx(t)+10,245],q=1-e;return[q*q*a0[0]+2*q*e*c[0]+e*e*(JBG.GX-48),q*q*a0[1]+2*q*e*c[1]+e*e*250,1,1]}
 const w=(t-t0-.35)/.3;if(w<1){const a=PI+w*TAU;return[JBG.GX+48*Math.cos(a),250+20*Math.sin(a),1,1]}
 const r=(t-t0-.65)/.2;return r<1?[JBG.GX-48,250-60*jnE(r),1-r,1]:null}
const JBGP={walk:{ang:.6,back:[10,-36],lean:.04},stand:{ang:.6,back:[10,-36],legs:[-.25,.2,.25,.12],lean:0},high:{ang:.6,back:[6,-52],legs:[-.46,.3,.4,.12],lean:-.05}};
function jbGPose(t,ph){const C=JBGP,wk=Object.assign({},C.walk,{legs:jbWalk(ph)});
 if(t<2.35)return wk;
 if(t<2.5)return jbBlend(wk,C.stand,jnE((t-2.35)/.12));
 if(t<3.2)return jbBlend(C.stand,C.high,jnE((t-2.5)/.08));
 if(t<3.55)return jbBlend(C.high,wk,jnE((t-3.2)/.1));
 if(t<3.9)return jbBlend(wk,C.high,jnE((t-3.55)/.06));
 const p=jbBlend(C.high,wk,jnE((t-3.9)/.12));if(t>4.4&&t<4.7)p.lean+=.1*Math.sin((t-4.4)/.3*PI);return p}
jnDef('grave',{pick:(f,t)=>t.goal==='rest'||t.goal==='boss'?0:t.th==='night'?3:t.th==='grave'||t.th==='dusk'?2:0,dur:6.4,
 start(s){
  const c=s.th,GY=JBG.GY,GX=JBG.GX,mt=c.mt,dk=c.dirt,gr=c.gr,r=jnR(Math.floor(s.rd*1e5)+57),WC=s.to.th==='grave'?'#4aff8a':c.glow||'#9affc0',
   ST=mix(mt[0],'#ffffff',.28),SD=mix(mt[1],'#ffffff',.12),IR=mix(dk[1],'#000000',.25),moon=c.orb?mix(c.orb,'#ffffff',.3):'#ffffff';
  Object.assign(s,{WC,pt:[],wt:0,la:0,dark:mix(c.sky[0],'#000000',.35),ban:s.to.goal==='mini'&&MB[s.to.mini]?MB[s.to.mini].col:'',IR,skull:s.to.th==='grave'});
  /* a headstone at x (its foot on y): k 0 a rounded slab, 1 a cross, 2 a slab leaning, 3 a broken one; moonlight on its left edge */
  const stone=(x,y,h,k,a,c0,c1)=>{g.save();g.translate(x,y);g.rotate(a||0);const w=h*.55;
   g.fillStyle=lg(-w/2,0,w/2,0,c0,c1);
   if(k===1){g.fillRect(-w*.16,-h,w*.32,h);g.fillRect(-w*.5,-h*.78,w,w*.3)}
   else if(k===3){g.beginPath();g.moveTo(-w/2,0);g.lineTo(-w/2,-h*.7);g.lineTo(-w*.2,-h*.55);g.lineTo(0,-h*.8);g.lineTo(w*.25,-h*.5);g.lineTo(w/2,-h*.6);g.lineTo(w/2,0);g.closePath();g.fill()}
   else{archPath(0,-h,w,h);g.fill()}
   g.fillStyle=hexA(moon,.22);g.fillRect(-w/2,-h*(k===1?.78:.85),2,h*.8);
   if(k!==1&&k!==3){g.strokeStyle=hexA('#000000',.35);g.lineWidth=1;for(let j=0;j<3;j++){g.beginPath();g.moveTo(-w*.28,-h*.62+j*h*.12);g.lineTo(w*.28,-h*.62+j*h*.12);g.stroke()}}
   g.fillStyle=hexA(mix(gr[0],'#000000',.2),.9);g.beginPath();el(0,0,w*.7,3);g.fill();g.restore()};
  s.stone=stone;
  s.far=jnLayer(s,'far',1100,170,()=>{const q=jnR(3),hz=mix(mt[1],c.sky[1],.45);g.fillStyle=hz;g.beginPath();g.moveTo(0,170);for(let x=0;x<=1100;x+=44)g.lineTo(x,90-Math.sin(x*.0057)*24-q()*12);g.lineTo(1100,170);g.closePath();g.fill();
   /* a chapel on the hill: nave, bell tower and a lit window */
   const X=620;g.fillStyle=mix(hz,'#000000',.35);g.fillRect(X,50,70,60);g.beginPath();g.moveTo(X-4,52);g.lineTo(X+35,26);g.lineTo(X+74,52);g.fill();g.fillRect(X+52,8,18,60);g.beginPath();g.moveTo(X+49,10);g.lineTo(X+61,-14);g.lineTo(X+73,10);g.fill();g.fillRect(X+60,-22,2,10);g.fillRect(X+56,-19,10,2);
   g.fillStyle='#ffcf7a';archPath(X+25,70,9,16);g.fill();halo(X+29,78,14,'#ffcf7a',.5);
   g.fillStyle=mix(hz,'#000000',.2);for(let i=0;i<9;i++){const x=q()*1100,h=8+q()*8;g.fillRect(x,96-h,3,h);g.fillRect(x-3,93-h,9,2.5)}});
  s.mid=jnLayer(s,'mid',1300,220,()=>{const q=jnR(5),base=210,col=mix(mt[1],c.sky[1],.25);
   /* the dead tree */
   g.strokeStyle=mix(col,'#000000',.45);g.lineCap='round';const br=(x,y,a,l,w,n)=>{const x2=x+Math.cos(a)*l,y2=y+Math.sin(a)*l;g.lineWidth=w;g.beginPath();g.moveTo(x,y);g.lineTo(x2,y2);g.stroke();if(n>0){br(x2,y2,a-.45-q()*.3,l*.68,w*.62,n-1);br(x2,y2,a+.35+q()*.3,l*.62,w*.6,n-1)}};
   for(const x of [300,980])br(x,base,-PI/2+(q()-.5)*.2,62,9,4);
   /* the back row of stones and the low iron fence */
   for(let i=0;i<22;i++){const x=20+i*58+q()*20;stone(x,base,22+q()*14,Math.floor(q()*4)%3,(q()-.5)*.25,mix(col,'#ffffff',.08),mix(col,'#000000',.25))}
   g.fillStyle=mix(dk[1],'#000000',.15);g.fillRect(0,base-26,1300,2.5);g.fillRect(0,base-10,1300,2);for(let x=0;x<1300;x+=13){g.fillRect(x,base-34,2,34);g.beginPath();g.moveTo(x-2,base-34);g.lineTo(x+1,base-40);g.lineTo(x+4,base-34);g.fill()}
   g.fillStyle=mix(gr[0],'#000000',.35);g.fillRect(0,base,1300,10)});
  s.path=jnLayer(s,'path',1300,104,()=>{const q=jnR(9),y0=10;
   g.fillStyle=mix(gr[0],'#000000',.25);g.fillRect(0,0,1300,104);g.fillStyle=gr[1];for(let x=0;x<1300;x+=4){const h=3+q()*7;g.beginPath();g.moveTo(x,y0);g.lineTo(x+2,y0-h);g.lineTo(x+4,y0);g.fill()}
   g.fillStyle=lg(0,y0+6,0,y0+34,mix(dk[0],'#ffffff',.18),mix(dk[0],dk[1],.3));g.fillRect(0,y0+6,1300,28);
   for(let i=0;i<160;i++){g.fillStyle=q()<.5?mix(dk[0],'#ffffff',.3):mix(dk[1],'#000000',.1);g.beginPath();el(q()*1300,y0+8+q()*25,1+q()*1.8,.8+q());g.fill()}
   g.fillStyle=lg(0,y0+34,0,104,mix(gr[0],'#000000',.1),mix(gr[0],'#000000',.5));g.fillRect(0,y0+34,1300,70);
   g.fillStyle=gr[1];for(let x=0;x<1300;x+=7){const h=4+q()*8;g.beginPath();g.moveTo(x,y0+38);g.lineTo(x+2,y0+38-h);g.lineTo(x+4,y0+38);g.fill()}});
  /* the near row along the back of the path, the hiding stone, the dark stones that pass in front */
  s.near=jnLayer(s,'near',1300,90,()=>{const q=jnR(11);let k=0;for(let x=30;x<1300;x+=70+q()*40){if(Math.abs(x-JBG.HS)<50||Math.abs(x-GX)<90){continue}
    stone(x,86,34+q()*20,k%4,k%4===2?.2:(q()-.5)*.08,ST,SD);if(q()<.5){g.fillStyle=['#c8c0d8','#e8d0a0','#b0d8c0'][k%3];for(let j=0;j<3;j++){circ(x+8+j*3,84-q()*3,1.6);g.fill()}}k++}});
  s.hide=jnLayer(s,'hide',50,72,()=>stone(25,70,60,1,0,ST,SD));
  s.front=jnLayer(s,'front',1500,70,()=>{const q=jnR(15),c0=mix(dk[1],'#000000',.35);for(let i=0;i<7;i++){const x=q()*1500;for(const o of [-1500,0,1500])stone(x+o,72,46+q()*26,i%4,(q()-.5)*.3,c0,mix(c0,'#000000',.3))}
   g.fillStyle=c0;g.fillRect(0,62,1500,10)});
  for(let i=0;i<3;i++)s['fog'+i]=jnLayer(s,'fog'+i,1000,80,()=>jnClouds(1000,80,21+i*7,c.cl,mix(c.cl,'#000000',.15),9,.9+i*.3));
  /* the gate: two stone posts, an arch of iron spikes (with skulls on a grave island) and the boss's banners on a mini boss island */
  const post=(x,dx)=>{g.fillStyle=lg(x-9,0,x+9,0,SD,ST,SD);g.fillRect(x-9,46,18,124);g.fillStyle=ST;g.fillRect(x-12,40,24,8);g.beginPath();g.moveTo(x-10,40);g.lineTo(x,26);g.lineTo(x+10,40);g.fill();
   g.strokeStyle=hexA('#000000',.3);g.lineWidth=1;for(let y=70;y<170;y+=22){g.beginPath();g.moveTo(x-9,y);g.lineTo(x+9,y);g.stroke()}
   if(s.ban)blit(jbBan(s,s.ban),x-15+dx*22,54)};
  s.gateB=jnLayer(s,'gateB',160,170,()=>{post(28,-1);g.strokeStyle=IR;g.lineWidth=3;g.beginPath();g.moveTo(28,48);g.quadraticCurveTo(80,0,132,48);g.stroke();g.beginPath();g.moveTo(32,58);g.quadraticCurveTo(80,22,128,58);g.stroke();
   g.lineWidth=1.6;for(let x=40;x<=120;x+=10){const y=52-Math.sin((x-28)/104*PI)*26;g.beginPath();g.moveTo(x,y+6);g.lineTo(x,y-8);g.stroke();g.fillStyle=IR;g.beginPath();g.moveTo(x-2,y-6);g.lineTo(x,y-12);g.lineTo(x+2,y-6);g.fill()}
   if(s.skull)for(const x of [50,110]){g.fillStyle='#e8e0cc';circ(x,26,5.5);g.fill();g.fillRect(x-3,29,6,4);g.fillStyle='#1a1410';circ(x-2,25.5,1.5);g.fill();circ(x+2,25.5,1.5);g.fill()}});
  s.gateF=jnLayer(s,'gateF',50,170,()=>post(25,1));
  /* the night is painted into copies of the pictures once (darkness .7, the moon lit, the gate a little), not laid over the screen each frame */
  const dim=(cv,a,holes)=>{const w=cv.lw,h=cv.lh,p=mkCv(w,h),d=mkCv(w,h);onto(d[1],()=>{g.globalAlpha=a;g.fillStyle=s.dark;g.fillRect(0,0,w,h);g.globalAlpha=1;g.globalCompositeOperation='destination-out';
    for(const o of holes||[]){g.globalAlpha=o[3];g.drawImage(jbHoleCv(),o[0]-o[2],o[1]-o[2],o[2]*2,o[2]*2)}});
   onto(p[1],()=>{g.drawImage(cv,0,0,w,h);g.globalCompositeOperation='source-atop';g.drawImage(d[0],0,0,w,h)});return p[0]};
  const sk=mkCv(W,H);onto(sk[1],()=>jnSky(s));
  s.D={sky:dim(sk[0],.7,c.orb?[[610,92,110,.85]]:[]),gateB:dim(s.gateB,.4),gateF:dim(s.gateF,.4)};
  for(const k of ['far','mid','path','near','hide','front','fog0','fog1','fog2'])s.D[k]=dim(s[k],.7);
  s.IRd=mix(IR,s.dark,.4);
  /* the rim of the lantern's light: clear in the middle, the night's .7 at the edge */
  s.rv=document.createElement('canvas');s.rv.width=s.rv.height=128;{const x=s.rv.getContext('2d'),q=x.createRadialGradient(64,64,0,64,64,64),k=rgbOf(s.dark).join(',');
   q.addColorStop(0,'rgba('+k+',0)');q.addColorStop(.4,'rgba('+k+',.08)');q.addColorStop(.75,'rgba('+k+',.45)');q.addColorStop(1,'rgba('+k+',.7)');x.fillStyle=q;x.fillRect(0,0,128,128)}
  s.lv=[];if(c.leaf)for(let i=0;i<6;i++)s.lv.push({x:rnd()*W,y:rnd()*H,vy:20+rnd()*16,p:rnd()*6,sz:2.5+rnd()*2,c:c.leaf[i%3]})},
 step(s,dt){
  const t=s.t,v=jbGv(t),GX=JBG.GX;
  if(v>0){s.wt+=v*.085*dt;jnStepSfx(s,s.wt,'jn_grave_step')}
  /* the lantern swings like a pendulum while he walks and settles when he stops; a turn gives it a kick */
  const tg=v>0?-.25*Math.sin(s.wt):0;s.la+=(tg-s.la)*Math.min(1,dt*(v>0?14:4));
  if(jnAt(s,'k1',2.5)||jnAt(s,'k2',3.55))s.la+=.35;
  if(jnAt(s,'wind',0,'jn_grave_wind',{v:.7})){}jnAt(s,'wind2',3.3,'jn_grave_wind',{v:.5});
  for(let i=0;i<5;i++)jnAt(s,'w'+i,.9+.3*i,'jn_grave_wisp',{v:.3});
  jnAt(s,'fz1',2.5,'jn_grave_freeze');jnAt(s,'fz2',3.55,'jn_grave_freeze',{v:.6});
  if(jnAt(s,'creak',4.1,'jn_grave_gate_creak'))for(let i=0;i<4;i++)jbAdd(s,{x:GX+44,y:JBG.GY-80+rnd()*60,vx:(rnd()-.5)*30,vy:-10,gv:300,l:.6,s:2.4,c:'#8a5a3a'});
  jnAt(s,'rush',4.4,'jn_grave_rush');jnAt(s,'clank',5.8,'jn_grave_gate_clank');
  /* each wisp bursts into motes at the top of its rise */
  for(let i=0;i<5;i++)if(jnAt(s,'b'+i,4.4+.06*i+.85))for(let k=0;k<6;k++)jbAdd(s,{x:GX-48+(rnd()-.5)*8,y:190,vx:(rnd()-.5)*90,vy:-20-rnd()*60,gv:40,l:.5+rnd()*.4,s:2,c:s.WC,gl:1});
  for(const l of s.lv){l.y+=l.vy*dt;l.x+=(Math.sin(s.t*1.8+l.p)*20-20)*dt;if(l.y>H+10){l.y=-10;l.x=rnd()*W*1.2}if(l.x<-10)l.x+=W+20}
  jbStepPt(s,dt)},
 draw(s){
  const c=s.th,t=s.t,GY=JBG.GY,GX=JBG.GX,sc=JBG.SC,cx=12*t,hx=jbGx(t),hs=hx-cx,f=jbGf(t),WC=s.WC,D=s.D;
  s.dx=cx-(s.pcx===undefined?cx:s.pcx);s.pcx=cx;
  blit(D.sky,0,0);
  /* the camera closes in on the glance, between him and the frozen line */
  const z=t<2.5?1:t<3.2?lerp(1,1.15,jnE((t-2.5)/.2)):lerp(1.15,1,jnE((t-3.2)/.3));
  g.save();if(z>1.001){const fx=clamp(hs-80,W/2/z,W-W/2/z),fy=clamp(300,H/2/z,H-H/2/z);g.translate(W/2,H/2);g.scale(z,z);g.translate(-fx,-fy)}
  /* the pose first: the lantern's place decides where the night is lit */
  const pz=jbGPose(t,s.wt),hp=jbHand(hs,GY,sc,f,pz,pz.back),ca=Math.sin(s.la),co=Math.cos(s.la),lx=hp[0]-ca*7*sc,ly=hp[1]+co*7*sc;
  const gx=GX-cx,ga=jbGa(t);
  const leaf=(hx0,d,col)=>{const w=44*Math.cos(ga),k=1+.1*Math.sin(ga),y0=GY-94*k,h=90*k;if(w<1)return;g.strokeStyle=col;g.fillStyle=col;g.lineWidth=2;
   g.beginPath();for(const y of [y0+12,y0+h-16]){g.moveTo(hx0,y);g.lineTo(hx0+d*w,y+(k-1)*8)}g.stroke();
   for(let j=0;j<6;j++){const x=hx0+d*w*(j+.5)/6;g.beginPath();g.moveTo(x,GY-4);g.lineTo(x,y0+4);g.stroke();g.beginPath();g.arc(x+d*1.5,y0+4,2.2,PI,TAU*.9);g.stroke();g.beginPath();g.moveTo(x-1.6,y0+1);g.lineTo(x,y0-4);g.lineTo(x+1.6,y0+1);g.fill()}};
  /* the graveyard behind the hero, from a set of pictures L: the night-darkened ones, or the true colours inside the lantern's light */
  const bg=(L,ir)=>{jnTile(L.far,-cx*.15,130);g.globalAlpha=.22;jnTile(L.fog0,-cx*.3-8*t,170);g.globalAlpha=1;jnTile(L.mid,-cx*.6,GY-200);
   g.globalAlpha=.2;jnTile(L.fog1,-cx*.8-15*t,GY-48);g.globalAlpha=1;jnTile(L.path,-cx,GY-10);jnTile(L.near,-cx,GY-86);blit(L.gateB,gx-80,GY-170);leaf(gx-44,1,ir)};
  bg(D,s.IRd);
  /* the lantern's pool of light: the same scene again in its true colours inside a circle, its rim shaded back to the night with a ring
     (so no darkness is laid over the whole screen) */
  const R=112+Math.sin(T*9)*3,ly2=ly+9;g.save();g.beginPath();g.arc(lx,ly2,R,0,TAU);g.clip();bg(s,s.IR);g.drawImage(s.rv,lx-R,ly2-R,R*2,R*2);g.restore();
  /* the wisps (with their trails), then the headstone the first one hides behind */
  const wp=[];for(let i=0;i<5;i++){const p=jbGw(t,i);if(p)wp.push([i,p])}
  g.globalCompositeOperation='lighter';for(const [i,p] of wp)halo(p[0]-cx,p[1],24,WC,.8*p[2]*p[3]);g.globalCompositeOperation='source-over';
  for(const [i,p] of wp){const x=p[0]-cx,y=p[1],a=p[2]*(.45+.55*p[3]);
   g.fillStyle=WC;for(let k=1;k<=3;k++){const q=jbGw(t-.05*k,i);if(!q)continue;g.globalAlpha=a*(.5-.12*k);circ(q[0]-cx,q[1]+3,4-k*.8);g.fill()}
   if(t>4.4){const q=jbGw(t-.12,i);if(q){g.globalAlpha=a*.5;g.strokeStyle=WC;g.lineWidth=1.4;g.beginPath();g.moveTo(q[0]-cx,q[1]);g.lineTo(x,y);g.stroke()}}
   const fk=Math.sin(T*14+i*2)*1.5;g.globalAlpha=a;g.beginPath();g.moveTo(x+fk,y-15);g.quadraticCurveTo(x+6,y-5,x+4.5,y+1.5);g.arc(x,y+1.5,4.5,0,PI);g.quadraticCurveTo(x-6,y-5,x+fk,y-15);g.fill();
   g.fillStyle='#ffffff';g.beginPath();el(x,y+.5,2,3.4);g.fill();g.fillStyle='#10202a';g.globalAlpha=a*.7*p[3];g.fillRect(x-2.2,y-2,1.3,1.6);g.fillRect(x+.9,y-2,1.3,1.6);g.globalAlpha=1}
  const hx2=JBG.HS-cx;blit(D.hide,hx2-25,GY-70);{const k=clamp(1-Math.hypot(hx2-lx,GY-35-ly)/130,0,1);if(k>0){g.globalAlpha=k;blit(s.hide,hx2-25,GY-70);g.globalAlpha=1}}
  /* the hero with the lantern hanging from his free hand on its bail */
  jbHero(hs,GY,{f,sc},pz);
  const fl=t>4.4&&t<4.7,lc=fl?WC:'#ffd27a';
  g.strokeStyle='#2a2420';g.lineWidth=1.2;g.beginPath();g.moveTo(hp[0],hp[1]);g.lineTo(lx-co*3*sc,ly-ca*3*sc);g.moveTo(hp[0],hp[1]);g.lineTo(lx+co*3*sc,ly+ca*3*sc);g.stroke();
  g.save();g.translate(lx,ly);g.rotate(s.la);g.scale(sc,sc);g.fillStyle='#2a2420';g.beginPath();g.moveTo(-5,2.5);g.lineTo(0,-1.5);g.lineTo(5,2.5);g.fill();g.fillRect(-5,2,10,2);g.fillRect(-4.5,13,9,2.4);
  g.fillStyle=lc;g.fillRect(-4,4,8,9);g.fillStyle='#ffffff';g.globalAlpha=.8;g.beginPath();el(0,9,1.6,2.6);g.fill();g.globalAlpha=1;g.fillStyle='#2a2420';g.fillRect(-.7,4,1.4,9);g.fillRect(-4.6,4,1.2,9);g.fillRect(3.4,4,1.2,9);
  g.strokeStyle='#2a2420';g.lineWidth=1.1;circ(0,-2.6,1.6);g.stroke();g.restore();
  g.globalCompositeOperation='lighter';halo(lx,ly+9,70,fl?WC:'#ffcf7a',.55);g.globalCompositeOperation='source-over';
  /* the front post and leaf, the near fog over his boots, the dark stones passing in front */
  leaf(gx+44,-1,s.IRd);blit(D.gateF,gx+52-25,GY-170);
  jbDrawPt(s,cx);
  g.globalAlpha=.26;jnTile(D.fog2,-cx*1.1-25*t,GY-26);g.globalAlpha=1;
  jnTile(D.front,-cx*1.3,H-64);
  g.restore();
  for(const l of s.lv){const k=Math.cos(s.t*3+l.p);g.fillStyle=l.c;g.beginPath();g.ellipse(l.x,l.y,l.sz*Math.max(.2,Math.abs(k)),l.sz*.55,s.t*1.5+l.p,0,TAU);g.fill()}
  g.globalAlpha=.5;jnAmb(s.dx*.7);g.globalAlpha=1}});
sfxDef({
 jn_grave_wind:{w:'graveyard journey: a low moaning wind',L:[{noise:'pink',bp:[280,420,300],q:3,a:.8,h:.6,d:3,c:1.2,v:.35},{tone:'sine',f:[180,240,190],vib:[.7,1.5],a:.9,d:2.8,c:1.2,v:.08},{noise:'white',bp:[700,900,650],q:6,a:1,d:2.6,c:1.2,v:.07}]},
 jn_grave_step:{w:'graveyard journey: a soft step on gravel',vr:[1.5,20],L:[{noise:'white',bp:2200,q:.8,a:.003,d:.06,c:2,v:.3},{noise:'pink',lp:[700,300],d:.05,v:.35},{noise:'white',bp:3500,q:1,t:.02,d:.03,n:2,s:.025,v:.15}]},
 jn_grave_wisp:{w:'graveyard journey: a will-o\'-the-wisp appears (a tiny bell)',rv:.5,vr:[2,10],L:[{ring:'bell',f:1568,d:.7,v:.3},{tone:'sine',f:[2400,2600],a:.05,d:.3,v:.05}]},
 jn_grave_freeze:{w:'graveyard journey: he spins round and the wisps freeze (a hush, then one small tink)',rv:.4,L:[{noise:'pink',bp:[600,250],q:1,a:.005,d:.25,c:3,v:.3},{ring:'glass',f:2093,t:.3,d:.45,v:.28}]},
 jn_grave_gate_creak:{w:'graveyard journey: the iron gate creaks open by itself, stalling in the middle',rv:.3,L:[{tone:'saw',f:[300,420,330,330,560,470],bp:900,q:5,trem:[34,.7],a:.05,h:.9,d:1.2,c:1,v:.3,x:.2},{noise:'white',bp:[1200,1800],q:4,trem:[30,.6],a:.05,d:1.1,c:1,v:.15},{ring:'metal',f:220,t:1.05,d:.3,v:.15}]},
 jn_grave_rush:{w:'graveyard journey: the wisps rush over his head (a whoosh threaded with tiny bells)',rv:.4,L:[{noise:'white',bp:[600,3200,900],q:1.4,a:.08,d:.6,c:1.5,v:.45},{ring:'bell',f:1760,n:5,s:.07,ps:[0,4,7,12,16],d:.5,v:.15}]},
 jn_grave_gate_clank:{w:'graveyard journey: the iron gate swings shut (a clank)',rv:.45,L:[{ring:'metal',f:190,d:.7,v:.3},{noise:'pink',lp:[2000,400],d:.12,v:.32},{tone:'sine',f:[110,60],d:.15,c:3,v:.22},{ring:'metal',f:410,t:.09,d:.3,v:.18}]}});
