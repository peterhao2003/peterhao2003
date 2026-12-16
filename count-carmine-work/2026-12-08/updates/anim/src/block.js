/* ---------- throw animations: the Q throwing knives, thrown daggers and blood orbs ----------
   Looks only: a throw still happens on the key press (throwQ) and nothing here changes what it does. The pose is read from the recharge
   timers the throw already sets (knives: P.ktk counting down from P.ktkM; daggers and orbs: P.kt from P.ktM), so the hero gets no new state
   and no move ever waits for it: a swing, a skill, a block or a dash simply takes the body over.
   The wind-up and the snap of the arm play in the first frames after the press; for those frames drawKnife draws the projectile in the
   hand and leaving it (thwH, where drawP last put the throwing hand), then where it really is. thwL holds what an impact leaves for a moment */
let thwH=null,thwL=[];
const THW={K:.34,D:.3,O:.44};
function thwAge(){
 if(!P)return null;let k='',u=9;const a=P.ktkM-P.ktk,b=P.ktM-P.kt;
 if(a>=0&&a<THW.K){k='K';u=a}
 if(P.kt>0&&b>=0&&b<u){if(P.w===4&&P.ktM<1&&b<THW.D){k='D';u=b}else if(P.w===5&&P.vamp&&P.ktM>=1&&b<THW.O){k='O';u=b}}
 return k?{k,u,dg:P.dg}:null}
/* drawP asks for the pose before it leans the body: null when nothing is being thrown or something else owns the body */
function thwPose(sp,k0,cp,dw,w,lean){
 if(sp||k0||FG||cp>=0||dw>0||P.blk||P.dash>0||cut||P.stun>0)return null;
 const t=thwAge();if(!t)return null;
 const r=t.k==='O'?.08:.05;
 t.ln=t.u<r?(t.k==='O'?-.03:-.07):(t.k==='K'?.15:t.k==='D'?.12:.09)*(1-ease((t.u-r)/(THW[t.k]-r)));
 /* knives and orbs leave the weapon hand free to balance the throw: held out towards the target for the wind-up, then dropped clear of
    the throwing arm, but never so far that its tip (weapon length L, the body leaning by ln; the axe's lower blade) goes below the feet */
 if(t.k!=='D'&&w!==3){const K=t.k==='K',v=thwKey(K?[[0,-.25],[.05,.9],[.13,.95],[THW.K,.95]]:[[0,-.15],[.08,1],[.17,1],[THW.O,1]],t.u),L=[57,107,64,0,32,66][w]||0,ln=Math.max(P.ln||0,lean+t.ln),sl=Math.sin(ln),cl=Math.cos(ln);
  let a=v[0];for(let i=0;i<40&&a>-1.5;i++){const aa=clamp(a,-2.8,1.8)*.7+.35,tx=3.9+Math.cos(aa)*9.8+Math.cos(a)*L,ty=-38.6+Math.sin(aa)*9.8+Math.sin(a)*L;if(tx*sl+ty*cl<=(w===2?-32:-6))break;a-=.05}
  t.wa=a;t.ww=1-ease((t.u-(K?.13:.17))/(THW[t.k]-(K?.13:.17)))}
 t.bk=t.k!=='D';t.fk=t.k==='D';return t}
/* keyframes [time, a, b, c]: eased from one to the next */
function thwKey(ks,u){let i=0;while(i<ks.length-2&&u>ks[i+1][0])i++;const A=ks[i],B=ks[i+1],q=ease((u-A[0])/(B[0]-A[0]));return[lerp(A[1],B[1],q),lerp(A[2],B[2],q),lerp(A[3]||0,B[3]||0,q)]}
/* where the free (back) arm hangs when nothing else moves it: the same swing drawP gives it */
const thwAb=(mv,ph,air,vy,crouch,st)=>mv?-.75*Math.sin(ph):(air?(vy<0?-2.3:-1.4-vy*.3):(crouch?.5*crouch:-.55*st+Math.sin(T*2.6)*.04));
/* the throwing hand on the back arm (knives, orbs). Keys are an angle and a reach around the shoulder, so the hand swings over the shoulder
   rather than through the head; the last key is wherever the arm would be anyway (at the side, or holding the shield) */
function thwBack(t,bsy,rx,ry,ab){
 if(rx===null){rx=-3.9-13.2*Math.sin(ab);ry=bsy+13.2*Math.cos(ab)}
 const ra=Math.atan2(ry-bsy,rx+3.9),rl=Math.hypot(rx+3.9,ry-bsy),
  ks=t.k==='K'?[[0,-2,13.5],[.025,-2.3,13],[.05,-.3,18.5],[.13,.62,15.6],[THW.K,ra,rl]]   /* overhand flick: cocked behind the head, snapped out, carried down */
   :[[0,.62,14.5],[.04,.78,13.5],[.08,-.6,16.5],[.17,-.8,16.3],[THW.O,ra,rl]];   /* orb: palm up in front of the belt, dipped, flung up and out */
 const v=thwKey(ks,t.u);t.ha=v[0];t.hx=-3.9+Math.cos(v[0])*v[1];t.hy=bsy+Math.sin(v[0])*v[1]}
/* the dagger hand: a side-arm throw from behind the hip for the first dagger, a backhand flick across the chest for the second.
   x, y, blade angle; the last key is the pose the hand would have anyway */
function thwFront(t,by,hX,hY,ang){
 const ks=t.dg>=1?[[0,-8.5,-30.5,2.75],[.02,-10,-30,2.95],[.05,17,-33,.02],[.12,15.5,-40.5,-.6],[THW.D,hX,hY-by,ang]]
  :[[0,5,-46,-2.5],[.02,4,-47,-2.75],[.05,17.5,-32,.12],[.12,14,-25,.75],[THW.D,hX,hY-by,ang]];
 const v=thwKey(ks,t.u);t.hx=v[0];t.hy=v[1]+by;t.fa=v[2]}
/* a point of the hero's leaned frame (drawP, after P.ln) in the world */
function thwW(x,y,dx,dy){
 const c=Math.cos(P.ln),s=Math.sin(P.ln);let X=x*c-y*s+dx,Y=x*s+y*c+dy;
 if(P.flip>0){const r=ease(1-P.flip/.42)*TAU,cr=Math.cos(r),sr=Math.sin(r),yy=Y+30,X2=X*cr-yy*sr;Y=X*sr+yy*cr-30;X=X2}
 return[P.x+P.f*X,P.y+Y]}
/* blood gathering in the vampire's free hand as the orbs come back (q 0..1), then held there, pulsing, while they are ready */
function thwPalm(x,y,q,ready){
 const al=g.globalAlpha,pu=Math.sin(T*6),n=ready?3:5;
 halo(x,y,ready?7+1.4*pu:3+6*q,'#ff2d55',ready?.55:.3+.45*q);
 g.fillStyle='#ff3b5c';
 for(let i=0;i<n;i++){const a=(ready?T*4:q*7)+i*TAU/n,r=ready?4.6+.6*Math.sin(T*5+i*2):2.5+15*(1-q)*(1-q);g.globalAlpha=al*(ready?.85:.45+.55*q);circ(x+Math.cos(a)*r,y+Math.sin(a)*r*.8,ready?.9:.9+.7*q);g.fill()}
 g.globalAlpha=al;if(ready||q>.6){const b=ready?1.9+.3*pu:1.9*(q-.6)/.4;g.fillStyle='#c4142e';circ(x,y-1,b);g.fill();g.fillStyle='#ffd0d8';circ(x-.5,y-1.6,b*.35);g.fill()}}
/* drawn over the hero at the end of drawP, in the hero's own frame (facing right, after the lean): the smear of the arm, the release glint,
   the blood in the palm. It also notes where the throwing hand is in the world (thwH) for the projectile's first frames */
function thwOver(t,by,bsx,sy,dx,dy,busy,ab){
 const kx=bsx/sy,al=g.globalAlpha;
 if(!t){thwH=null;
  if(!busy&&P.w===5&&P.vamp){const rk=P.kt<=0?1:(P.ktM>=1&&P.kt<.5?1-P.kt/.5:0),bsy=-38.9+by;if(rk>0)thwPalm((-3.9-13.2*Math.sin(ab))*kx,(bsy+13.2*Math.cos(ab))*sy,rk,P.kt<=0)}
  return}
 const u=t.u,hx=t.hx*kx,hy=t.hy*sy,w0=thwW(hx,hy,dx,dy);
 let a=0,px=hx,py=hy;
 if(t.k==='K')a=t.ha;
 else if(t.k==='D'){a=t.fa;const o=t.dg>=1?6:-5;px=hx-Math.sin(a)*o;py=hy+Math.cos(a)*o}
 else py=hy-3;
 const p0=thwW(px,py,dx,dy),p1=thwW(px+Math.cos(a),py+Math.sin(a),dx,dy);
 thwH={k:t.k,u,x:p0[0],y:p0[1],a:Math.atan2(p1[1]-p0[1],p1[0]-p0[0]),hx:w0[0],hy:w0[1]};
 g.lineCap='round';
 if(t.k==='K'){const cx=-3.9*kx,cy=(-38.9+by)*sy;
  /* the arm's smear over the shoulder, its leading edge at the hand, fading once the knife is gone */
  if(u>.026&&u<.1){const f=u<.05?1:1-(u-.05)/.05,a1=t.ha;g.globalAlpha=al*.5*f;crescent(cx,cy,22,lerp(-2.35,a1-.25,u<.05?0:(u-.05)/.05),a1,'#cfe0ff',1,.34)}
  if(u>.04&&u<.085){const q=Math.sin((u-.04)/.045*PI),rx=-3.9+Math.cos(-.3)*24,ry=(-38.9+by+Math.sin(-.3)*24)*sy;g.globalAlpha=al;halo(rx,ry,4+5*q,'#dfe8ff',.7*q);g.fillStyle='#ffffff';star4(rx,ry,1+3.5*q,.6)}}
 else if(t.k==='D'){
  if(t.dg>=1){/* side-arm: a flat swoosh round the hip, from behind to the front */
   if(u>.02&&u<.13){const f=u<.05?1:1-(u-.05)/.08,a1=lerp(PI*.97,.04,clamp((u-.02)/.03,0,1));g.globalAlpha=al*.85*f;crescent(3.5,(-33+by)*sy,16,PI*.97,a1,'#c58bff',.42,.5)}}
  else if(u>.02&&u<.13){/* backhand: a diagonal arc down across the chest */
   const f=u<.05?1:1-(u-.05)/.08,sx=2.9,sy0=(-38.6+by)*sy,a1=Math.atan2(hy-sy0,hx-sx);g.globalAlpha=al*.85*f;crescent(sx,sy0,22,-2.75,a1,'#c58bff',1,.42)}
  if(u>.035&&u<.11){const q=Math.sin((u-.035)/.075*PI);g.globalAlpha=al;halo(hx+4,hy,5+8*q,'#c58bff',.85*q);g.fillStyle='#ffffff';star4(hx+4,hy,1+5.5*q,.3);star4(hx+4,hy,.6+2.5*q,1.08)}}
 else{
  if(u<.08){/* wind-up: blood spirals into the open palm */
   const q=u/.08;halo(hx,hy-3,6+6*q,'#ff2d55',.6+.3*q);g.fillStyle='#ff3b5c';
   for(let i=0;i<5;i++){const an=u*55+i*TAU/5,r=11*(1-q)+3;g.globalAlpha=al*(.5+.5*q);circ(hx+Math.cos(an)*r,hy-3+Math.sin(an)*r*.7,1.1+.5*q);g.fill()}}
  else if(u<.26){/* the cast: a ring bursts from the hand and drops of blood are flung up and out */
   const q=(u-.08)/.18;g.globalAlpha=al*(1-q);g.strokeStyle='#ff3b5c';g.lineWidth=2.4*(1-q)+.5;circ(hx,hy-2,3+15*eOut(q));g.stroke();
   halo(hx,hy-2,14*(1-q)+4,'#ff2d55',.8*(1-q));g.fillStyle='#c4142e';
   for(let i=0;i<6;i++){const an=-1.15+(hsh(i,3)-.5)*1.5,v=26+26*hsh(i,7),x=hx+Math.cos(an)*v*q,y=hy-2+Math.sin(an)*v*q+30*q*q;circ(x,y,1.6*(1-q)+.4);g.fill()}}
  if(u>.12&&u<THW.O){const q=(u-.12)/(THW.O-.12);g.globalAlpha=al;halo(hx,hy-4-8*q,8,'#ff2d55',.35*(1-q))}}
 g.globalAlpha=al;g.lineCap='butt'}
/* a throwing knife centred on its guard, pointing along a; its steel is lit from the upper left at any angle */
function thwKnife(x,y,a,s){
 const lx=Math.cos(-2.36-a)*3,ly=Math.sin(-2.36-a)*3;
 g.save();g.translate(x,y);g.rotate(a);g.scale(s,s);g.lineJoin='round';g.strokeStyle=OL;g.lineWidth=1;
 g.fillStyle='#3a2414';rr(-9.4,-1.6,8,3.2,1.3);g.fill();g.stroke();
 g.strokeStyle='#caa24a';g.lineWidth=1.2;circ(-11.2,0,1.7);g.stroke();
 g.fillStyle=lg(lx,ly,-lx,-ly,'#ffffff','#b9c4d4','#5e6a7c');g.beginPath();g.moveTo(-1,-2.2);g.lineTo(7.4,-1.7);g.lineTo(12,0);g.lineTo(7.4,1.7);g.lineTo(-1,2.2);g.closePath();g.fill();g.strokeStyle=OL;g.lineWidth=.9;g.stroke();
 g.fillStyle='#caa24a';rr(-2.2,-3.1,2.2,6.2,.8);g.fill();g.lineWidth=.7;g.stroke();
 g.restore()}
/* a thrown dagger, drawn like the ones in hand (weapon2): grip, gold guard, curved blade. fl keeps its lit edge on top when it flies left,
   rl squeezes it as it rolls on its long axis */
function thwDag(x,y,a,s,fl,rl){
 g.save();g.translate(x,y);g.rotate(a);g.scale(s,s*fl*rl);g.lineJoin='round';
 g.fillStyle=steel(-4,4);g.beginPath();g.moveTo(2,-3);g.quadraticCurveTo(18,-6,32,1);g.quadraticCurveTo(16,2,2,3);g.closePath();g.fill();g.strokeStyle=OL;g.lineWidth=.9;g.stroke();
 g.strokeStyle='rgba(255,255,255,.75)';g.lineWidth=.8;g.beginPath();g.moveTo(5,-1.7);g.quadraticCurveTo(17,-3.6,27,-.4);g.stroke();
 g.fillStyle='#caa24a';g.fillRect(0,-5,3,10);g.fillStyle='#3a2414';g.fillRect(-7,-2,7,4);
 g.restore()}
/* your throws in flight (drawKnife hands them over; arrows, crescents and the Sky Shot keep their own look) */
function thwDraw(k){
 const age=k.a/20,vy=k.vy||0,va=Math.atan2(vy,k.vx),d=k.vx<0?-1:1,ty=k.orb?'O':k.dag?'D':'K',al=g.globalAlpha;
 /* held for the wind-up, then let go: blended from the hand to where the projectile really is */
 const pe=ty==='O'?.045:ty==='K'?.028:.025,le=ty==='O'?.08:.05,ta=thwH&&age<.2&&thwH.u<le?thwAge():null,h=ta&&ta.k===ty&&ta.u===thwH.u?thwH:null,q=h?ease((h.u-pe)/(le-pe)):1;   /* thwH only counts if drawP set it for this very moment of the throw */
 if(ty==='K'){
  const sa=va+d*(k.a-1)*1.7;let x=k.x,y=k.y,a=sa;
  if(h){const c=Math.cos(h.a),s=Math.sin(h.a);x=lerp(h.x+c*5,k.x,q);y=lerp(h.y+s*5,k.y,q);a=lerp(h.a,sa,q)}
  if(q>.4){const f=(q-.4)/.6;
   /* a faint streak along its path and a blur disc where it turns end over end */
   g.save();g.translate(x,y);g.rotate(va);g.globalAlpha=al*f;g.fillStyle=lg(-38,0,-4,0,'rgba(223,232,255,0)','rgba(223,232,255,.42)');g.beginPath();g.moveTo(-38,0);g.lineTo(-4,-2.6);g.lineTo(-4,2.6);g.closePath();g.fill();g.restore();
   g.globalAlpha=al*.3*f;g.strokeStyle='#dfe8ff';g.lineWidth=2.2;g.lineCap='round';g.beginPath();g.arc(x,y,10.5,a-d*1.5,a-d*.15,d<0);g.stroke();g.beginPath();g.arc(x,y,10.5,a+PI-d*1.5,a+PI-d*.15,d<0);g.stroke();
   for(let n=2;n>=1;n--){g.globalAlpha=al*.2*f/n;thwKnife(x-k.vx/560*n*4,y-vy/560*n*4,a-d*n*.45,.9)}
   g.globalAlpha=al;halo(x,y,10,'#dfe8ff',.45*f)}
  g.globalAlpha=al;thwKnife(x,y,a,.9);
  /* the blade flashes each time its point swings up to the light */
  const gl=Math.pow(Math.max(0,Math.cos(a+2.36)),10);if(gl>.05&&q>.4){const tx=x+Math.cos(a)*10,ty2=y+Math.sin(a)*10;halo(tx,ty2,9*gl,'#ffffff',.7*gl);g.fillStyle='#ffffff';star4(tx,ty2,4.5*gl,.3)}
  g.lineCap='butt';return}
 if(ty==='D'){
  const s=lerp(1,.85,q);let ox=k.x-Math.cos(va)*15*s,oy=k.y-Math.sin(va)*15*s,a=va,fl=d;
  if(h){ox=lerp(h.x,ox,q);oy=lerp(h.y,oy,q);a=h.a+((va-h.a+PI*3)%TAU-PI)*q;fl=P.f}
  const rl=Math.cos(k.tr*.075),rw=.45+.55*Math.abs(rl),c=Math.cos(a),sn=Math.sin(a);
  if(q>.4){const f=(q-.4)/.6;
   /* a straight streak behind it, violet with a white core */
   g.save();g.translate(ox,oy);g.rotate(a);g.globalAlpha=al*f;g.fillStyle=lg(-60,0,2,0,'rgba(197,139,255,0)','rgba(197,139,255,.6)');g.fillRect(-60,-1.6,62,3.2);
   g.fillStyle=lg(-40,0,2,0,'rgba(255,255,255,0)','rgba(255,255,255,.85)');g.fillRect(-40,-.5,42,1);g.restore();g.globalAlpha=al;halo(ox+c*16,oy+sn*16,12,'#c58bff',.55*f)}
  thwDag(ox,oy,a,s,fl,rw);
  if(q>.4){/* a glint runs down the edge every so often, and the flat flashes as it rolls to face the light */
   const gp=(k.tr%120)/120;if(gp<.3){const v=Math.sin(gp/.3*PI),gx=ox+c*lerp(6,30,gp/.3)*s,gy=oy+sn*lerp(6,30,gp/.3)*s-1;halo(gx,gy,8*v,'#ffffff',.8*v);g.fillStyle='#ffffff';star4(gx,gy,4.5*v,.4)}
   const fv=Math.pow(Math.abs(rl),12);if(fv>.1)halo(ox+c*16*s,oy+sn*16*s,10*fv,'#ffffff',.45*fv)}
  return}
 /* blood orb: a wobbling, pulsing drop of blood with a fading red trail and drops falling from it */
 let x=k.x,y=k.y;if(h){x=lerp(h.x,k.x,q);y=lerp(h.y,k.y,q)}
 const pu=Math.sin(age*23+k.x*.013),wb=Math.sin(age*17+k.y*.02),sc=h?.55+.45*q:1,r=(5.1+.7*pu)*sc;
 if(q>.5){/* the trail: a ribbon through the last places it has been (thwStep), thinning and fading towards its end */
  const hh=k.h,f=(q-.5)/.5,pts=[];if(hh&&hh.length>=4){for(let i=0;i<hh.length;i+=2)pts.push(hh[i],hh[i+1])}else for(let i=4;i>=1;i--)pts.push(x-k.vx*.016*i,y-vy*.016*i);
  pts.push(x,y);const n=pts.length/2,L=[],R=[];
  for(let i=0;i<n;i++){const a0=Math.max(0,i-1),a1=Math.min(n-1,i+1),tx=pts[a1*2]-pts[a0*2],ty=pts[a1*2+1]-pts[a0*2+1],tl=Math.hypot(tx,ty)||1,w=r*.85*Math.pow(i/(n-1),1.3);
   L.push(pts[i*2]-ty/tl*w,pts[i*2+1]+tx/tl*w);R.push(pts[i*2]+ty/tl*w,pts[i*2+1]-tx/tl*w)}
  g.globalAlpha=al*f;g.fillStyle=lg(pts[0],pts[1],x,y,'rgba(196,20,46,0)','rgba(196,20,46,.62)');g.beginPath();g.moveTo(L[0],L[1]);
  for(let i=1;i<n;i++)g.lineTo(L[i*2],L[i*2+1]);for(let i=n-1;i>=0;i--)g.lineTo(R[i*2],R[i*2+1]);g.closePath();g.fill();g.globalAlpha=al}
 halo(x,y,(15+2.5*pu)*sc,'#ff3b5c',.8);
 g.save();g.translate(x,y);g.rotate(va);g.scale(1+.17*wb,1-.13*wb);
 const lx=Math.cos(-2.36-va)*r*.42,ly=Math.sin(-2.36-va)*r*.42;
 g.fillStyle=radg(lx,ly,0,r*1.3,'#ff8ea2','#e0203f','#6a0618');circ(0,0,r);g.fill();g.strokeStyle='#3a0612';g.lineWidth=1;g.stroke();
 g.strokeStyle='rgba(120,0,24,.6)';g.lineWidth=1.1;g.beginPath();g.arc(0,0,r*.55,age*9,age*9+2.3);g.stroke();
 g.restore();
 g.fillStyle='rgba(255,230,236,.9)';g.beginPath();g.ellipse(x-r*.36,y-r*.42,r*.3,r*.2,-.6,0,TAU);g.fill();
 g.globalAlpha=al}
/* what impacts leave: a knife glancing off (rk), a knife stuck in the floor (gk), glints (gl), a thunk ring (th), a splash of blood (bs) */
function thwPush(p){if(thwL.length<48)thwL.push(p)}
function thwSplash(x,y,ux,big){
 thwPush({t:'bs',x,y,l:big?.34:.26,m:big?.34:.26,a:rnd()*TAU,s:big?1:.65});
 if(fx.length<600)for(let i=0,n=big?9:5;i<n;i++){const an=-PI/2+(rnd()-.5)*2.8+ux*.5,v=70+rnd()*170;fx.push({x:x+(rnd()-.5)*4,y:y+(rnd()-.5)*4,vx:Math.cos(an)*v+ux*50,vy:Math.sin(an)*v,l:.4+rnd()*.35,c:['#ff3b5c','#c4142e','#8a0a22'][i%3],s:2+rnd()*2.2,rd:1})}}
/* called by the knives' update when one of your throws strikes a foe (after its usual spark) */
function thwHit(k,o){
 if(k.ar||k.cres||k.sky)return;
 const sp=Math.hypot(k.vx,k.vy||0)||1,ux=k.vx/sp,uy=(k.vy||0)/sp,x=k.x,y=k.y;
 if(k.orb){thwSplash(x,y,ux,1);return}
 if(k.dag){/* metal: a bright ting where the blade bites, two smaller glints after it and steel flecks bouncing back */
  thwPush({t:'gl',x:x-ux*3,y:y-uy*3,l:.24,m:.24,r:10,a:.3});thwPush({t:'gl',x:x-ux*6+(rnd()-.5)*10,y:y-12-rnd()*8,l:.26,m:.26,d:.1,r:7,a:.8});thwPush({t:'gl',x:x-ux*8,y:y+2,l:.3,m:.3,d:.24,r:8,a:.1});
  thwPush({t:'th',x,y,l:.2,m:.2,c:'#c58bff',R:16});
  if(fx.length<600)for(let i=0;i<5;i++)fx.push({x,y,vx:-ux*(50+rnd()*110)+(rnd()-.5)*110,vy:-50-rnd()*140,l:.22+rnd()*.15,c:i%2?'#ffffff':'#d8c8ff',s:1.6+rnd()*1.3,rd:1,gl:1});
  return}
 /* knife: a thunk, sparks thrown back off the blow and the knife itself glancing off end over end */
 thwPush({t:'th',x,y,l:.16,m:.16,c:'#fff0c8',R:13});
 if(fx.length<600)for(let i=0;i<6;i++){const an=Math.atan2(-uy,-ux)+(rnd()-.5)*2,v=140+rnd()*200;fx.push({x,y,vx:Math.cos(an)*v,vy:Math.sin(an)*v-60,l:.16+rnd()*.14,c:i%2?'#ffd88a':'#ffffff',s:1.5+rnd()*1.3,rd:1,gl:1})}
 thwPush({t:'rk',x,y,vx:-ux*(60+rnd()*50),vy:-170-rnd()*70,g:760,a:Math.atan2(uy,ux)+(k.a-1)*1.7*sgn(ux),va:-sgn(ux)*22,l:.55,m:.55})}
/* called when one of your throws ends without striking anything: a knife that comes down on the floor sticks in it, an orb bursts */
function thwEnd(k,out){
 if(k.ar||k.cres||k.sky||k.dag)return;
 if(k.orb){if(k.x>cam-30&&k.x<cam+W+30&&k.y>camY-10&&k.y<G+4)thwSplash(k.x,k.y,0,0);return}
 if(out&&k.y>G&&(k.vy||0)>0&&k.x>0&&k.x<WW){const a=Math.atan2(k.vy,k.vx),x=k.x-(k.y-G)*k.vx/k.vy;
  thwPush({t:'gk',x,y:G,a,l:1.1,m:1.1});thwPush({t:'th',x,y:G-1,l:.2,m:.2,c:'#fff0c8',R:14,fl:1});
  if(fx.length<600)for(let i=0;i<5;i++)fx.push({x:x+(rnd()-.5)*8,y:G-1,vx:(rnd()-.5)*90,vy:-40-rnd()*90,l:.3+rnd()*.2,c:'#c9a46b',s:2+rnd()*2,rd:1})}}
/* frame by frame (fxStep): impact pieces move and fade; each orb remembers a short trail and sheds drops */
function thwStep(dt){
 if(thwL.length)thwL=thwL.filter(p=>{if(p.d>0){p.d-=dt;return true}p.l-=dt;if(p.g)p.vy+=p.g*dt;if(p.vx)p.x+=p.vx*dt;if(p.vy)p.y+=p.vy*dt;if(p.va)p.a+=p.va*dt;
  if(p.t==='rk'&&p.y>G-3&&p.vy>0){p.y=G-3;p.vy*=-.35;p.vx*=.5;p.va*=.5}return p.l>0});
 if(mode!=='play'||menuOpen||hst>0)return;
 for(const k of knives){if(!k.orb)continue;const h=k.h||(k.h=[]),n=h.length;
  if(!n||Math.abs(h[n-2]-k.x)+Math.abs(h[n-1]-k.y)>1.5){h.push(k.x,k.y);if(h.length>18)h.splice(0,2)}
  if(fx.length<520&&rnd()<dt*14)fx.push({x:k.x+(rnd()-.5)*4,y:k.y+4,vx:k.vx*.06,vy:(k.vy||0)*.06+20,l:.35+rnd()*.25,c:rnd()<.5?'#c4142e':'#8a0a22',s:1.8+rnd()*1.2,rd:1})}}
function thwDrawL(){
 if(!thwL.length)return;const al=g.globalAlpha;
 for(const p of thwL){if(p.d>0)continue;const u=1-p.l/p.m;
  if(p.t==='rk'){g.globalAlpha=al*Math.min(1,p.l/p.m*2.2);thwKnife(p.x,p.y,p.a,.8)}
  else if(p.t==='gk'){const age=p.m-p.l,a=p.a+Math.sin(age*70)*.32*Math.exp(-age*7),L=12*.85-3;g.globalAlpha=al*Math.min(1,p.l/.3);
   g.save();g.beginPath();g.rect(p.x-30,p.y-40,60,41);g.clip();thwKnife(p.x-Math.cos(a)*L,p.y-Math.sin(a)*L,a,.85);g.restore()}
  else if(p.t==='th'){const R=p.R*(.3+.7*eOut(u));g.globalAlpha=al*(1-u);g.strokeStyle=p.c;g.lineWidth=2.6*(1-u)+.5;g.beginPath();g.ellipse(p.x,p.y,R,R*(p.fl?.3:1),0,0,TAU);g.stroke()}
  else if(p.t==='gl'){const s=p.r*Math.sin(u*PI);g.globalAlpha=al;halo(p.x,p.y,s*2.6,'#c58bff',.85);g.fillStyle='#ffffff';star4(p.x,p.y,s,p.a);g.globalAlpha=al*.7;star4(p.x,p.y,s*.55,p.a+PI/4)}
  else if(p.t==='bs'){/* a splash: uneven spurts shoot out and pull back while their drops fly on, round a blob that shrinks away */
   const s=p.s,f=1-u,sd=(p.a*100)|0,gr=eOut(Math.min(1,u*3.2));halo(p.x,p.y,(18+10*u)*s,'#ff2d55',.85*f);g.globalAlpha=al*Math.min(1,f*1.6);
   for(let i=0;i<9;i++){const an=p.a+i*TAU/9+(hsh(i,sd)-.5)*.55,len=(5+13*hsh(i+3,sd))*s,wd=(1.1+1.7*hsh(i+5,sd))*s*(1-u*.6),r0=2.5*s,tip=r0+len*gr*(1-u*.55),cx=Math.cos(an),sn=Math.sin(an);
    g.fillStyle=i%3?'#c4142e':'#a00c28';g.beginPath();g.moveTo(p.x+cx*r0-sn*wd,p.y+sn*r0+cx*wd);g.quadraticCurveTo(p.x+cx*tip*.6-sn*wd*.5,p.y+sn*tip*.6+cx*wd*.5,p.x+cx*tip,p.y+sn*tip);
    g.quadraticCurveTo(p.x+cx*tip*.6+sn*wd*.5,p.y+sn*tip*.6-cx*wd*.5,p.x+cx*r0+sn*wd,p.y+sn*r0-cx*wd);g.closePath();g.fill();
    if(i%2===0){const dd=r0+len*(.75+1.3*u)*gr;circ(p.x+cx*dd,p.y+sn*dd+18*u*u*s,wd*.75);g.fill()}}
   g.fillStyle=radg(p.x-2*s,p.y-2*s,0,7*s,'#ff7a90','#c4142e','#7a0a22');const b=(5.5*(1-u*.8)+.6)*s;circ(p.x,p.y,b);g.fill();circ(p.x+b*.55,p.y+b*.35,b*.7);g.fill();circ(p.x-b*.5,p.y+b*.45,b*.6);g.fill()}}
 g.globalAlpha=al}
