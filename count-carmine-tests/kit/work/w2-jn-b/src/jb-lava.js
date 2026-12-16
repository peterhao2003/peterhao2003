/* ---- (6) the sinking steps: a lava crossing for volcano, crimson and sunset islands ----
   a still, wide camera on the whole crossing (screen units; the river's surface at y 360). The hero hops from basalt column to column; each one
   he leaves sinks into the glowing river behind him like a piano key. The fifth lurches and is blown away by a lava geyser, so he crouches and
   leaps from the fourth to the sixth, somersaulting over the geyser as a dark curl against its glow (the clock runs at half speed at the top of
   the arc), lands heavily, hops on to the far bank, looks back at the empty river and walks out.
   Clock: every beat is in real seconds; the leap and the geyser run on jbLt(t), which is half speed from 2.55 to 2.75 s */
const JBL={Y:360,SC:1,X:[130,200,270,340,410,480,550,620],
 /* the hops: start, from x, to x (column index or -1 left bank, 8 right bank); the fifth is the leap */
 HOP:[[.4,-1,0],[.86,0,1],[1.32,1,2],[1.78,2,3],[2.37,3,5],[3.3,5,6],[3.76,6,7],[4.22,7,8]],
 LV:{volcano:['#ffcf5a','#ff5a1a','#8a1a08'],crimson:['#ffb0a0','#ff3a4a','#5a0c1c'],sunset:['#ffe1a0','#ff7a2a','#7a2a10']}};   /* (sunset: a deeper body than the storyboard's, so it reads as lava, not sand) */
const jbLt=t=>t<2.55?t:t<2.75?2.55+(t-2.55)*.5:t-.1;
/* when each column starts to sink: a quarter second after he leaves it (the fifth goes with the geyser) */
const JBLS=[1.11,1.57,2.03,2.62,2.4,3.55,4.01,4.47];
/* how far column i has gone down at time t, and its tilt */
function jbLd(i,t){let d=t>=JBLS[i]?70*Math.min(1,((t-JBLS[i])/.6)**2)+Math.max(0,t-JBLS[i]-.6)*40:0;
 if(i===4){d=(t>=2.05?10*jnE((t-2.05)/.08):0)+(jbLt(t)>=2.4?100*jnE((jbLt(t)-2.4)/.12):0)}
 if(i===5&&t>=3.07&&t<JBLS[5])d+=6*Math.exp(-(t-3.07)*5)*(1+Math.sin((t-3.07)*30)*.3);
 return d}
const jbLtilt=(i,t)=>i===5&&t>=3.07?.12*Math.exp(-(t-3.07)*4):0;
/* the column tops (seeded per trip) */
function jbLtop(s,i){return i<0||i>7?300:s.ty[i]}
/* the hero: x, y (his feet), in the air or not, time since he landed, the hop index */
function jbLh(s,t){
 for(let k=JBL.HOP.length-1;k>=0;k--){const [t0,a,b]=JBL.HOP[k];if(t<t0)continue;
  const xa=a<0?60:JBL.X[a],xb=b>7?720:JBL.X[b],ya=jbLtop(s,a)+(a>=0&&a<8?jbLd(a,t0):0),yb=jbLtop(s,b);
  if(k===4){const u=(jbLt(t)-2.37)/.6;if(u<1)return{x:lerp(xa,xb,u),y:lerp(ya,yb,u)-60*4*u*(1-u),air:1,k,u}}
  else{const u=(t-t0)/.34;if(u<1)return{x:lerp(xa,xb,jnE(u)*.3+u*.7),y:lerp(ya,yb,u)-30*4*u*(1-u),air:1,k,u}}
  const tl=k===4?3.07:t0+.34;let x=xb;if(b>7&&t>=5.15)x=720+85*(t-5.15);
  return{x,y:yb+(b<=7?jbLd(b,t):0),air:0,k,land:t-tl,on:b}}
 return{x:60,y:300,air:0,k:-1,land:9,on:-1}}
function jbLPose(s,t,h){
 const crouch=c=>[-.55*c,1.1*c,.3*c,.9*c];
 if(h.air){if(h.k===4){const tu=jbLt(t),fr=clamp((tu-2.45)/.42,0,1);return{ang:-.9,back:[-12,-30],air:1,legs:[-1.3,2,-1,1.9],lean:.1,rot:Math.round(jnE(fr)*32)/32*TAU,piv:30,q:Math.round(jnE(fr)*32)}}
  return{ang:-.9,back:[-14,-38],air:1,legs:[-.8,1.4,.25,1.35],lean:.05}}
 if(h.k<0)return{ang:-.9,back:[-6,-30],legs:[-.3,.25,.3,.15],lean:t<.3?.12:.12-.1*clamp((t-.3)/.1,0,1)};
 if(h.k===3&&t>=2.05){if(t<2.2)return{ang:-.9,back:[-15,-44],legs:[-.4,.35,.45,.2],lean:-.1+Math.sin(t*40)*.02};
  const c=jnE((t-2.2)/.1);return{ang:-.9,back:[-12,-30],legs:[lerp(-.4,-.9,c),lerp(.35,1.5,c),lerp(.45,.4,c),lerp(.2,1.3,c)],lean:lerp(-.1,.2,c)}}
 const big=h.k===4,c=clamp(big?(h.land<.17?1:1-(h.land-.17)/.25):1-h.land/.12,0,1);
 if(h.on===8&&t>=5.15)return{ang:-.3,back:[-4,-28],legs:jbWalk(s.wt),lean:.06};
 if(h.on===8&&t>=4.7)return{ang:-.3,back:[-4,-30],legs:[-.3,.25,.3,.15],lean:-.05};
 return{ang:-.9+(big?.6*c:0),back:[-14,-38],legs:crouch(c),lean:big?.3*c:.08*c}}
jnDef('lava',{pick:(f,t)=>t.goal==='rest'||t.goal==='boss'?0:t.th==='volcano'||t.th==='crimson'?2:t.th==='sunset'?(t.name==='Ember Fields'||t.name==='Ashen Span'?2:1):0,dur:6,
 start(s){
  const c=s.th,LV=JBL.LV[s.to.th]||JBL.LV.volcano,r=jnR(Math.floor(s.rd*1e5)+73),mt=c.mt,dk=c.dirt,gr=c.gr,Y=JBL.Y;
  Object.assign(s,{LV,pt:[],wt:0,bt:.25,shk:0,ty:JBL.X.map(()=>300+Math.round((r()-.5)*16)),ban:s.to.goal==='mini'&&MB[s.to.mini]?MB[s.to.mini].col:''});
  /* the far crags (with spires, towers or soft hills), lit from below; drawn in strips for the heat shimmer */
  s.far=jnLayer(s,'far',W,220,()=>{const q=jnR(5),hz=c.sky[1];
   g.fillStyle=mix(mt[1],hz,.45);g.beginPath();g.moveTo(0,220);for(let x=0;x<=W;x+=36)g.lineTo(x,90-Math.abs(Math.sin(x*.009+1))*60-q()*18);g.lineTo(W,220);g.closePath();g.fill();
   if(c.ar==='spires'||c.ar==='towers'){g.fillStyle=mix(mt[0],hz,.3);for(let i=0;i<7;i++){const x=40+i*120+q()*40,h=60+q()*70,w=c.ar==='towers'?16:12;
    if(c.ar==='towers'){g.fillRect(x-w/2,130-h,w,h+90);g.beginPath();g.moveTo(x-w/2-3,130-h);g.lineTo(x,112-h);g.lineTo(x+w/2+3,130-h);g.fill()}
    else{g.beginPath();g.moveTo(x-w,220);g.lineTo(x-2,130-h);g.lineTo(x+3,136-h);g.lineTo(x+w,220);g.closePath();g.fill()}
    if(c.glow){g.fillStyle=c.glow;circ(x,c.ar==='towers'?140-h:134-h,2.2);g.fill();g.fillStyle=mix(mt[0],hz,.3)}}}
   /* a smoking cone far off on the volcano */
   if(s.to.th==='volcano'){g.fillStyle=mix(mt[0],hz,.2);g.beginPath();g.moveTo(460,220);g.lineTo(560,60);g.lineTo(590,60);g.lineTo(700,220);g.fill();halo(575,62,30,LV[1],.7)}
   g.fillStyle=mix(mt[0],hz,.15);g.beginPath();g.moveTo(0,220);for(let x=0;x<=W;x+=24)g.lineTo(x,160-Math.abs(Math.sin(x*.017+2))*34-q()*10);g.lineTo(W,220);g.closePath();g.fill();
   g.globalCompositeOperation='source-atop';g.fillStyle=lg(0,120,0,220,'rgba(0,0,0,0)',hexA(LV[1],.35));g.fillRect(0,0,W,220)});
  /* the river: lit from within, bright at the surface; the dark crust plates that drift on it */
  s.riv=jnLayer(s,'riv',W,H-Y,()=>{{const q=g.createLinearGradient(0,0,0,H-Y);q.addColorStop(0,LV[0]);q.addColorStop(.18,LV[1]);q.addColorStop(1,mix(LV[2],'#000000',.25));g.fillStyle=q}g.fillRect(0,0,W,H-Y);const q=jnR(7);
   g.strokeStyle=hexA(LV[0],.5);g.lineWidth=1.5;for(let i=0;i<14;i++){const x=q()*W,y=10+q()*70;g.beginPath();g.moveTo(x,y);g.quadraticCurveTo(x+20,y-3,x+44,y+1);g.stroke()}});
  s.crust=jnLayer(s,'crust',1000,H-Y,()=>{const q=jnR(9);for(let i=0;i<26;i++){const x=q()*1000,y=8+q()*(H-Y-14),w=30+q()*40,h=5+q()*7;
   for(const o of [-1000,0,1000]){if(x+o<-w||x+o>1000+w)continue;g.fillStyle=mix(LV[2],'#000000',.55);g.beginPath();g.moveTo(x+o-w/2,y);g.lineTo(x+o-w/3,y-h/2);g.lineTo(x+o+w/3,y-h/2-1);g.lineTo(x+o+w/2,y);g.lineTo(x+o+w/4,y+h/2);g.lineTo(x+o-w/3,y+h/2);g.closePath();g.fill();
    g.strokeStyle=hexA(LV[0],.6);g.lineWidth=1;g.beginPath();g.moveTo(x+o-w/4,y-1);g.lineTo(x+o,y+1);g.lineTo(x+o+w/5,y-1);g.stroke()}}});
  /* the glow rising off the river (one picture, added) */
  s.heat=jnLayer(s,'heat',W,140,()=>{g.fillStyle=lg(0,0,0,140,hexA(LV[1],0),hexA(LV[1],.4));g.fillRect(0,0,W,140)});
  /* a basalt column: a flat hexagonal top with a lighter face, ribs down its sides, its foot lit by the lava */
  s.col=jnLayer(s,'col',40,150,()=>{const w=34,x0=3,T0=8;g.fillStyle=lg(x0,0,x0+w,0,mix(mt[0],'#000000',.25),mix(mt[0],'#ffffff',.16),mix(mt[0],'#000000',.35));g.fillRect(x0,T0,w,142);
   g.strokeStyle=hexA('#000000',.35);g.lineWidth=1.2;for(const x of [x0+9,x0+17,x0+25]){g.beginPath();g.moveTo(x,T0+4);g.lineTo(x,150);g.stroke()}
   g.fillStyle=mix(mt[0],'#ffffff',.3);g.beginPath();g.moveTo(x0,T0);g.lineTo(x0+8,T0-6);g.lineTo(x0+w-8,T0-6);g.lineTo(x0+w,T0);g.lineTo(x0+w-8,T0+5);g.lineTo(x0+8,T0+5);g.closePath();g.fill();
   g.strokeStyle=hexA(LV[0],.55);g.lineWidth=1;g.beginPath();g.moveTo(x0,T0);g.lineTo(x0+8,T0+5);g.lineTo(x0+w-8,T0+5);g.lineTo(x0+w,T0);g.stroke();
   g.fillStyle=lg(0,30,0,70,hexA(LV[1],0),hexA(LV[1],.5));g.fillRect(x0,30,w,120)});
  /* the banks: earth with a crumbling lip lit from below; the far one carries the boss's banner on a pole */
  const bank=(w,right)=>()=>{g.save();g.scale(1,1.25);const q=jnR(right?13:11),e=right?0:w;g.fillStyle=lg(0,0,0,130,mix(dk[0],'#000000',.15),mix(dk[1],'#000000',.3));g.beginPath();g.moveTo(right?w:0,130);g.lineTo(right?w:0,8);g.lineTo(right?14:w-14,8);
   for(let y=8;y<=130;y+=10)g.lineTo(e+(right?1:-1)*(q()*8)+(right?y*.05:-y*.05),y);g.closePath();g.fill();
   g.fillStyle=gr[0];g.fillRect(right?6:0,4,w-6,6);g.fillStyle=gr[1];for(let x=right?6:0;x<(right?w:w-6);x+=5){const h=3+q()*5;g.beginPath();g.moveTo(x,5);g.lineTo(x+2,5-h);g.lineTo(x+4,5);g.fill()}
   g.fillStyle=hexA(LV[0],.35);g.fillRect(right?0:w-8,40,8,90);for(let i=0;i<8;i++){g.fillStyle=q()<.5?mix(dk[0],'#ffffff',.2):mix(dk[1],'#000000',.2);circ(q()*w,20+q()*100,1.5+q()*2.5);g.fill()}g.restore()};
  s.bl=jnLayer(s,'bl',100,130,bank(100,0));s.br=jnLayer(s,'br',110,130,bank(110,1));
  if(s.ban)s.pole=jnLayer(s,'pole',34,120,()=>{g.fillStyle='#3a2a1c';g.fillRect(15,6,4,114);g.fillStyle='#ffd24a';circ(17,5,3);g.fill();blit(jbBan(s,s.ban),2,14)})},
 step(s,dt){
  const t=s.t,h=jbLh(s,t),LV=s.LV,Y=JBL.Y;
  jnAt(s,'bed',0,'jn_lava_bed');jnAt(s,'bed2',3,'jn_lava_bed',{v:.7});
  /* a landing: a stone tap and a puff of ash; the big one shakes the screen */
  JBL.HOP.forEach(([t0,a,b],k)=>{const tl=k===4?3.07:t0+.34;if(jnAt(s,'l'+k,tl,k===4?'jn_lava_land':'jn_lava_hop')){const x=b>7?720:JBL.X[b],y=jbLtop(s,b);
   for(let i=0;i<(k===4?6:3);i++)jbAdd(s,{x:x+(rnd()-.5)*20,y,vx:(rnd()-.5)*90,vy:-30-rnd()*60,gv:300,l:.4+rnd()*.2,s:2.5,c:s.th.dirt[0]});
   if(k===4){s.shk=3;jbAdd(s,{k:'rg',x,y:y+2,R:28,l:.4,c:LV[0],gl:1})}}});
  /* the columns: sinking with a hiss, a glowing splash and a puff of steam where they go under */
  for(let i=0;i<8;i++){if(i!==4&&jnAt(s,'sk'+i,JBLS[i],'jn_lava_sink',{v:.5})){}
   if(jbLtop(s,i)-8+jbLd(i,t)>=Y&&jnAt(s,'sp'+i,0)){const x=JBL.X[i];for(let k=0;k<6;k++)jbAdd(s,{x:x+(rnd()-.5)*34,y:Y,vx:(rnd()-.5)*120,vy:-60-rnd()*120,gv:420,l:.5,s:2.4,c:LV[0],gl:1});
    jbAdd(s,{k:'sm',x,y:Y-10,vy:-30,l:1.1,s:16,c:'#b8b0a8',a:.35})}}
  jnAt(s,'lurch',2.05,'jn_lava_lurch');jnAt(s,'rumble',2.1,'jn_lava_rumble');
  if(jnAt(s,'lurchsp',2.05))for(let k=0;k<6;k++)jbAdd(s,{x:410+(rnd()-.5)*30,y:Y,vx:(rnd()-.5)*120,vy:-60-rnd()*100,gv:420,l:.5,s:2.4,c:LV[0],gl:1});
  if(jnAt(s,'gey',2.4,'jn_lava_geyser')){for(let k=0;k<16;k++)jbAdd(s,{x:410,y:Y,vx:(rnd()-.5)*340,vy:-rnd()*280,gv:500,l:.5+rnd()*.3,s:3,c:LV[0],gl:1});
   for(let k=0;k<6;k++)jbAdd(s,{x:410,y:Y-40,vx:(rnd()-.5)*260,vy:-180-rnd()*160,gv:520,l:1.2,s:5,c:LV[1],gl:1,fl:Y+4})}
  jnAt(s,'flip',2.45,'jn_lava_flip');
  if(jnAt(s,'last',4.7,'jn_lava_bubble'))s.lb=1;
  /* bubbles: one every half second somewhere on the river, swelling for 0.4 s, then popping into sparks */
  if((s.bt-=dt)<=0&&t<5.6){s.bt=.5;jbAdd(s,{k:'bb',x:100+rnd()*590,y:Y+6+rnd()*30,l:.4,s:5+rnd()*4,c:LV[0],on:null})}
  if(s.lb===1){s.lb=2;jbAdd(s,{k:'bb',x:480,y:Y+4,l:.4,s:9,c:LV[0]})}
  for(const p of s.pt)if(p.k==='bb'&&p.l<=dt&&!p.pp){p.pp=1;for(let k=0;k<4;k++)jbAdd(s,{x:p.x,y:p.y-p.s,vx:(rnd()-.5)*80,vy:-40-rnd()*80,gv:300,l:.4,s:2,c:p.c,gl:1})}
  if(!h.air&&h.on===8&&t>=5.15){s.wt+=85*.085/JBL.SC*dt*.9;jnStepSfx(s,s.wt,'jn_lava_step')}
  s.shk=Math.max(0,s.shk-10*dt);
  jbStepPt(s,dt)},
 draw(s){
  const c=s.th,t=s.t,tu=jbLt(t),LV=s.LV,Y=JBL.Y,sc=JBL.SC,h=jbLh(s,t);
  s.dx=0;jnSky(s);
  /* the camera: closing in on him in the air over the geyser, a small shake on the heavy landing */
  const z=1+.12*jnE((t-2.37)/.25)*(1-jnE((t-3.07)/.43));
  g.save();if(s.shk>0)g.translate((rnd()-.5)*2*s.shk,(rnd()-.5)*2*s.shk);
  if(z>1.001){const fx=clamp(h.x,W/2/z,W-W/2/z),fy=clamp(h.y-50,H/2/z,H-H/2/z);g.translate(W/2,H/2);g.scale(z,z);g.translate(-fx,-fy)}
  /* the heat shimmer: the far crags in 20 strips, each shifted a little */
  const fv=s.far,k=fv.width/fv.lw;for(let i=0;i<20;i++){const y=i*11,dx=Math.sin(t*6+(150+y)*.1)*1.5;g.drawImage(fv,0,y*k,fv.width,11*k,dx-2,150+y,W+4,11.5)}
  g.globalCompositeOperation='lighter';blit(s.heat,0,Y-140);g.globalCompositeOperation='source-over';
  /* the columns, then the river over their feet */
  for(let i=0;i<8;i++){const d=jbLd(i,t),top=s.ty[i]+d;if(top-8>Y+4)continue;const x=JBL.X[i],tl=jbLtilt(i,t);
   g.save();if(tl){g.translate(x,Y);g.rotate(tl);g.translate(-x,-Y)}blit(s.col,x-20,top-8);
   if(d>0){const u=clamp(d/70,0,1);g.fillStyle=lg(0,Y-u*60,0,Y,hexA(LV[1],0),hexA(LV[1],.85));g.fillRect(x-17,top-3,34,Y-top+3)}g.restore()}
  /* the geyser out of the fifth column's hole: the dome swelling, then a column of lava with a white-hot core */
  if(tu>=2.2&&tu<2.4){const r=24*jnE((tu-2.2)/.2);g.fillStyle=LV[1];g.beginPath();g.ellipse(410,Y,r+4,r*.7,0,PI,TAU);g.fill();g.fillStyle=LV[0];g.beginPath();g.ellipse(410,Y,r*.6,r*.45,0,PI,TAU);g.fill();halo(410,Y-6,r*2.2,LV[0],.6)}
  const gh=tu>=2.4&&tu<3?150*eOut((tu-2.4)/.15)*(1-jnE((tu-2.85)/.15)):0;
  if(gh>1){const w=Math.sin(t*40)*2;g.fillStyle=LV[1];g.beginPath();g.moveTo(388,Y);g.quadraticCurveTo(398+w,Y-gh*.5,396,Y-gh);g.quadraticCurveTo(410,Y-gh-18,424,Y-gh);g.quadraticCurveTo(422-w,Y-gh*.5,432,Y);g.closePath();g.fill();
   g.fillStyle=LV[0];g.beginPath();g.moveTo(404,Y);g.quadraticCurveTo(407-w,Y-gh*.5,406,Y-gh+6);g.quadraticCurveTo(410,Y-gh-2,414,Y-gh+6);g.quadraticCurveTo(413+w,Y-gh*.5,416,Y);g.closePath();g.fill();
   pillar(410,Y,60,gh,LV[1],.9);pillar(410,Y,14,gh*.8,'#fff3c0',.8);halo(410,Y-gh*.47,110*gh/150,LV[1],.6)}
  blit(s.riv,0,Y);jnTile(s.crust,-20*t,Y);
  /* glowing rings where columns went under, cooling to dark */
  for(let i=0;i<8;i++){const a=t-JBLS[i]-.5;if(a<0||a>1.2)continue;const u=a/1.2;g.lineWidth=2;g.strokeStyle=hexA(LV[0],.9*(1-u));g.beginPath();g.ellipse(JBL.X[i],Y+1,18+u*6,4,0,0,TAU);g.stroke();
   g.strokeStyle=hexA(LV[2],.7*(1-u));g.beginPath();g.ellipse(JBL.X[i],Y+1,12+u*4,2.5,0,0,TAU);g.stroke()}
  /* bubbles */
  for(const p of s.pt)if(p.k==='bb'){const u=1-p.l/p.m;g.fillStyle=LV[1];g.beginPath();g.arc(p.x,p.y,p.s*u,PI,TAU);g.fill();g.strokeStyle=LV[0];g.lineWidth=1.2;g.stroke()}
  blit(s.bl,0,292);blit(s.br,700,292);if(s.pole)blit(s.pole,758,182);
  /* the warm light from below at his feet, the hero, and his dark mask in front of the geyser */
  g.globalCompositeOperation='lighter';halo(h.x,h.y,40,LV[1],.25);g.globalCompositeOperation='source-over';
  const pz=jbLPose(s,t,h),f=h.on===8&&t>=4.7&&t<5.15?-1:1;
  jbHero(h.x,h.y,{f,sc,sh:!h.air},pz);
  if(t>=2.48&&t<2.85&&pz.q!==undefined){const sil=jbSil(s,'r'+pz.q,(X,Y0)=>jbHero(X,Y0,{f:1,sh:false},Object.assign({},pz))),a=.6*Math.min(1,(t-2.48)/.06,(2.85-t)/.06);
   g.globalAlpha=a;g.drawImage(sil,h.x-80*sc,h.y-140*sc,160*sc,150*sc);g.globalAlpha=1}
  jbDrawPt(s,0);
  g.restore();
  jnAmb(0)}});
sfxDef({
 jn_lava_bed:{w:'lava journey: the river bubbling and a deep rumble',L:[{noise:'brown',lp:[300,180,260],a:.4,h:1.6,d:3,c:1.2,v:.45},{tone:'sine',f:[48,44,50],a:.5,d:2.8,c:1.2,v:.25},{noise:'pink',bp:500,q:2,d:.08,c:3,n:9,s:.31,fa:.95,v:.25},{noise:'pink',bp:380,q:2,t:.15,d:.09,c:3,n:6,s:.43,fa:.95,v:.2}]},
 jn_lava_hop:{w:'lava journey: boots tapping onto a basalt column',vr:[2,15],L:[{noise:'pink',bp:1400,q:1.2,a:.002,d:.05,c:3,v:.45},{tone:'sine',f:[260,140],d:.05,c:3,v:.3},{ring:'wood',f:520,d:.08,v:.12}]},
 jn_lava_sink:{w:'lava journey: a column grinds down into the lava with a hiss',L:[{noise:'brown',lp:[500,200],trem:[18,.5],a:.05,d:.6,c:1.5,v:.45},{noise:'white',hp:[2500,4000],a:.3,d:.9,c:1.5,v:.25}]},
 jn_lava_lurch:{w:'lava journey: a bubble bursts and a column lurches',L:[{tone:'sine',f:[140,60],d:.18,c:3,v:.5},{noise:'pink',bp:[700,300],q:1.2,d:.2,v:.45},{noise:'brown',lp:300,t:.05,d:.3,v:.35}]},
 jn_lava_rumble:{w:'lava journey: a rumble building under the river',L:[{noise:'brown',lp:[150,400],a:.25,d:.4,c:1,v:.6},{tone:'sine',f:[40,70],trem:[14,.5],a:.2,d:.4,c:1,v:.35}]},
 jn_lava_geyser:{w:'lava journey: the lava geyser erupts (a roar)',rv:.3,L:[{noise:'brown',lp:[1200,300],a:.01,d:1.2,c:1.5,v:.45,x:.3},{noise:'white',bp:[800,2500,600],q:.8,a:.02,d:1,c:1.5,v:.3},{tone:'sine',f:[80,40],d:.6,c:2,v:.28}]},
 jn_lava_flip:{w:'lava journey: the somersault, cloth whipping through the air',L:[{noise:'white',bp:[500,1500],q:1.5,trem:[12,.8],a:.05,d:.45,c:1.5,v:.4}]},
 jn_lava_land:{w:'lava journey: a heavy landing on stone',L:[{tone:'sine',f:[110,40],d:.2,c:3,v:.65,x:.2},{noise:'pink',lp:[2500,350],d:.15,v:.55},{noise:'white',bp:2500,q:1,t:.02,d:.05,n:3,s:.04,v:.2}]},
 jn_lava_bubble:{w:'lava journey: a thick blorp of a bubble',vr:[2,10],L:[{tone:'sine',f:[90,240,120],d:.16,c:2,v:.5},{noise:'pink',bp:[400,900],q:3,t:.1,d:.06,c:3,v:.2}]},
 jn_lava_step:{w:'lava journey: a crunchy step on cinders',vr:[1.5,20],L:[{noise:'white',bp:2600,q:.7,a:.002,d:.06,c:2.5,v:.35},{noise:'pink',lp:[800,300],d:.05,v:.35}]}});
