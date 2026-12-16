/* the plain journey, used when a scene kind is missing: a walk along a grassy ridge, a stop to look ahead, and on.
   Trees behind (stones and spires in the rocky themes), flowers and grass that sway, birds, dust at the heels */
function walk_build(J){
 const th=J.th,r=RNG(J.seed+7),y0=G-170,pair=mkCv(J.x1-J.x0,H-y0);
 onto(pair[1],()=>{g.translate(-J.x0,-y0);
  for(const p of J.wk.bk){g.save();g.translate(0,J.gy(p.x)+5);
   if(th.leaf&&th.trunk)tree(p.x,p.s,r);
   else{g.fillStyle=mix(th.mt[0],th.gr[0],.4);g.beginPath();g.moveTo(p.x-16*p.s,2);g.lineTo(p.x-5*p.s,-60*p.s);g.lineTo(p.x+4*p.s,-48*p.s);g.lineTo(p.x+15*p.s,2);g.closePath();g.fill();
    g.strokeStyle='rgba(255,255,255,.12)';g.lineWidth=2;g.beginPath();g.moveTo(p.x-5*p.s,-58*p.s);g.lineTo(p.x-12*p.s,0);g.stroke();
    if(th.glow){g.fillStyle=hexA(th.glow,.7);g.beginPath();g.moveTo(p.x+2,-30*p.s);g.lineTo(p.x+5,-24*p.s);g.lineTo(p.x+2,-18*p.s);g.lineTo(p.x-1,-24*p.s);g.closePath();g.fill()}}
   g.restore()}
  const xs=[];for(let x=J.x0;x<=J.x1;x+=10)xs.push(x);
  g.beginPath();g.moveTo(J.x0,H+2);xs.forEach(x=>g.lineTo(x,J.gy(x)));g.lineTo(J.x1,H+2);g.closePath();g.fillStyle=lg(0,G-40,0,H,th.dirt[0],th.dirt[1]);g.fill();
  g.save();g.clip();for(let i=0;i<70;i++){const x=J.x0+r()*(J.x1-J.x0),y=J.gy(x)+16+r()*70,w=3+r()*7;g.fillStyle='rgba(0,0,0,.2)';g.beginPath();g.ellipse(x,y,w,w*.6,0,0,TAU);g.fill();g.fillStyle='rgba(255,255,255,.08)';g.beginPath();g.ellipse(x-w*.2,y-w*.25,w*.55,w*.3,0,0,TAU);g.fill()}g.restore();
  g.beginPath();xs.forEach((x,i)=>i?g.lineTo(x,J.gy(x)-3):g.moveTo(x,J.gy(x)-3));for(let i=xs.length-1;i>=0;i--){const x=xs[i];g.lineTo(x,J.gy(x)+8+3*Math.sin(x*.31))}g.closePath();
  g.fillStyle=lg(0,G-30,0,G+10,th.gr[1],th.gr[0]);g.fill();
  g.strokeStyle=hexA(th.gr[2],.85);g.lineWidth=2.5;g.beginPath();xs.forEach((x,i)=>i?g.lineTo(x,J.gy(x)-2):g.moveTo(x,J.gy(x)-2));g.stroke();
  for(const p of J.wk.rk){const y=J.gy(p.x)+2,w=p.w;g.fillStyle=lg(p.x-w,y-w,p.x+w,y,mix(th.dirt[0],'#ffffff',.25),th.dirt[1]);g.beginPath();g.moveTo(p.x-w,y+2);g.quadraticCurveTo(p.x-w,y-w*.8,p.x-w*.2,y-w*.9);g.quadraticCurveTo(p.x+w*.9,y-w*.85,p.x+w,y+2);g.closePath();g.fill();g.strokeStyle=OL;g.lineWidth=1.3;g.stroke();
   g.fillStyle='rgba(255,255,255,.18)';g.beginPath();g.ellipse(p.x-w*.35,y-w*.55,w*.3,w*.15,-.3,0,TAU);g.fill()}});
 return pair[0]}
const JWALK={
 init(J){const r=RNG(J.seed),a=r()*6,b=r()*6;
  J.x0=0;J.x1=1500;J.y0=0;J.y1=H;
  J.gy=x=>G-10-14*Math.sin(x*.0045+a)-6*Math.sin(x*.013+b);
  J.segs=[{k:'walk',x0:40,x1:640,d:3},{k:'look',d:1.4},{k:'walk',x0:640,x1:1040,d:2.1}];J.dur=6.5;
  const bk=[],rk=[],fl=[];for(let x=60;x<J.x1;x+=120+r()*150)bk.push({x,s:.75+r()*.45});
  for(let x=200;x<J.x1;x+=260+r()*260)rk.push({x,w:8+r()*9});
  for(let i=0;i<46;i++)fl.push({x:J.x0+r()*(J.x1-J.x0),h:7+r()*9,p:r()*6,c:r()});
  J.wk={bk,rk,fl,ft:0}},
 world(J){
  const c=J.cv.walk||(J.cv.walk=walk_build(J));blit(c,J.x0,G-170);
  const th=J.th,cx=J.cx,fc=th.fl?['#ffffff','#ffd24a','#ff7aa8']:[mix(th.gr[2],'#ffffff',.4),th.glow||th.gr[2],th.gr[2]];
  /* grass and flowers that sway in the breeze */
  g.lineWidth=1.4;for(const f of J.wk.fl){if(f.x<cx-20||f.x>cx+W+20)continue;const y=J.gy(f.x),sw=Math.sin(T*2.2+f.p)*2.5+Math.sin(T*.7+f.x*.01)*1.5;
   g.strokeStyle=th.gr[0];g.beginPath();g.moveTo(f.x,y+1);g.quadraticCurveTo(f.x+sw*.3,y-f.h*.5,f.x+sw,y-f.h);g.stroke();
   g.fillStyle=fc[Math.floor(f.c*3)];circ(f.x+sw,y-f.h,1.9);g.fill()}
  /* a few birds far off */
  g.strokeStyle='rgba(30,20,40,.55)';g.lineWidth=1.3;for(let i=0;i<4;i++){const x=cx+((J.t*(38+i*9)+i*260)%(W+200))-100,y=90+i*26+Math.sin(J.t*1.3+i*2)*8,f=Math.sin(J.t*9+i*1.7)*4;
   g.beginPath();g.moveTo(x-6,y-f);g.quadraticCurveTo(x-2,y-2,x,y);g.quadraticCurveTo(x+2,y-2,x+6,y-f);g.stroke()}
  g.strokeStyle=OL;g.lineWidth=1.3},
 front(J){
  /* dark tufts close to the eye, below the path */
  const th=J.th,c0=Math.floor((J.cx-60)/90),c1=Math.ceil((J.cx+W+60)/90);g.fillStyle=mix(th.gr[0],'#000000',.45);
  for(let i=c0;i<=c1;i++){const x=i*90+hsh(i,4)*60,y=J.gy(x)+30+hsh(i,5)*22,h=12+hsh(i,6)*12,sw=Math.sin(T*1.8+i)*2;
   g.beginPath();g.moveTo(x-10,y+40);g.quadraticCurveTo(x-6,y-h*.5,x-3+sw,y-h);g.quadraticCurveTo(x,y-h*.4,x+2,y-h*.6+sw*.3);g.quadraticCurveTo(x+5,y-h*.3,x+9+sw,y-h*.8);g.quadraticCurveTo(x+8,y,x+12,y+40);g.closePath();g.fill()}},
 step(J,dt){
  if(P.mv&&P.on&&(J.wk.ft-=dt)<=0){J.wk.ft=.28;jDust(J,P.x-5,P.y,2)}}};
const JNY={};JNY.walk=JWALK;