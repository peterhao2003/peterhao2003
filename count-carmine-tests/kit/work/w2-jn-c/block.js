/* ---------- more journeys (prefix jc): the sky ferry, the gate of a mini boss and the walk down to a rest stop ----------
   Built on the journey registry like the forest trail (static art drawn once with jnLayer, the real hero through jnHero). Every position is
   worked out from the scene clock s.t, so a slow frame or a test that only steps lands on the same picture. Shared helpers:
    jcHero(x,y,sc,pz,o)  the real hero with the feet at screen x,y in a pose it does not have (pz: a PZ object, see drawP): sitting, pointing,
                         catching. PZ, the lean, the jump stretch, the swim legs, the duck, the somersault and the draw sweep are put back after
    jcHip(pz)            how far drawP lowers the hips onto the legs pz.legs (0 for an 'air' pose, whose legs hang from the hips)
    jcPt(x,y,sc,pz,b)    where the body point b ([x,y], body units, as pz.hand and pz.back) lands on screen for a hero drawn by jcHero at x,y
    jcStow(x,y,sc,pz,hip) the weapon in hand put away (drawP only stows it while making camp): on the back (hip 0, drawn before the hero)
                         or at the belt (hip 1, drawn after it)
    jcCape(x,y,sc,l,k,t) a tail of the cape streaming back in the wind, k = strength 0..1 (under a pose drawP keeps the cape short)
    jcWalk(ph,a)         the legs of the walk cycle at stride phase ph, amplitude a (under a pose the hero does not walk by himself)
    jcKey(t,K)           a value eased between keyframes [[t,v],...] (numbers or lists);  jcMix(a,b,u) two poses blended
    jcPart/jcTick/jcParts the scene's own particles (the game's spark, ring and debris are not drawn during a journey and would pop up on
                         the island afterwards): k 'dot' (a square that falls with gv), 'puff' (a soft disc, or the picture cv, that grows and fades), 'ring' (a widening
                         ring, flat on the ground with fl), 'glow'
                         (an added light), 'line' (a speed streak along its velocity); wait: seconds before it starts
   Nothing here changes the game: the hero stands at the arrival spot all along, as in every journey. */
function jcHero(x,y,sc,pz,o){
 const sv=[PZ,P.ln,P.jt,P.wtSw,P.dk,P.flip,P.wsw];PZ=Object.assign({nb:1},pz);P.jt=1;P.wtSw=0;P.dk=0;P.flip=0;P.wsw=0;
 try{jnHero(x,y,Object.assign({sc,sh:false},o))}finally{[PZ,P.ln,P.jt,P.wtSw,P.dk,P.flip,P.wsw]=sv}}
function jcHip(pz){if(pz.air||!pz.legs)return 0;const L=pz.legs,e=(t,k)=>11*Math.cos(t)+14*Math.cos(t+k);return(25-Math.max(e(L[0],L[1]),e(L[2],L[3])))*.9}
function jcPt(x,y,sc,pz,b){const f=pz.f||1,a=pz.lean||0,c=Math.cos(a),sn=Math.sin(a),px=b[0],py=b[1]+jcHip(pz);
 return[x+sc*((pz.x||0)+f*(px*c-py*sn)),y+sc*((pz.y||0)+px*sn+py*c)]}
function jcStow(x,y,sc,pz,hip){
 const w=P.w,st=STOW[w];if(!st||!!st.hip!==!!hip)return;
 g.save();g.translate(x+sc*(pz.x||0),y+sc*(pz.y||0));g.scale(sc*(pz.f||1),sc);g.rotate(pz.lean||0);g.translate(st.x,st.y+jcHip(pz));g.scale(st.s,st.s);g.rotate(st.a);
 g.lineJoin='round';g.lineCap='round';g.strokeStyle=OL;g.lineWidth=1.3;weapon2(0,0,0,w,0,w===4?P.dg:2,0);g.lineJoin='round';
 /* the sheaths, as drawP draws them */
 if(w===0){g.fillStyle=lg(0,-4.6,0,4.6,'#8a5630','#4a2a12');rr(4.4,-4.7,51,9.4,2.4);g.fill();g.strokeStyle='#2a1608';g.lineWidth=1.1;g.stroke();g.fillStyle='#caa24a';rr(48,-4.7,7.4,9.4,2.4);g.fill();g.fillRect(4.4,-4.7,3.2,9.4)}
 else if(w===5){g.fillStyle=lg(0,-2.8,0,2.8,'#6a1428','#3a0812');rr(3.6,-2.8,61,5.6,2);g.fill();g.strokeStyle='#1c0408';g.lineWidth=1;g.stroke();g.fillStyle='#caa24a';rr(58,-2.8,6.6,5.6,2);g.fill()}
 else if(w===4){for(const dy of [-5,6]){g.fillStyle='#3a2414';rr(1.8,dy-3.4,30,6.8,2.2);g.fill();g.strokeStyle='#1a0e06';g.lineWidth=1;g.stroke();g.fillStyle='#caa24a';g.fillRect(27,dy-3.4,3.4,6.8)}}
 g.restore()}
function jcCape(x,y,sc,l,k,t){
 if(!(k>0))return;const L=8+26*k,f1=Math.sin(t*15)*2.6*k,f2=Math.sin(t*11+1.3)*3.2*k,f3=Math.sin(t*19+.7)*2*k;
 g.save();g.translate(x,y);g.scale(sc,sc);g.rotate(l);g.lineJoin='round';
 g.fillStyle=P.vamp?lg(-6,0,-12-L,0,'#7a1030','#14060c'):lg(-6,0,-12-L,0,'#e0344f','#8c1230');g.strokeStyle=OL;g.lineWidth=1.3;
 g.beginPath();g.moveTo(-4.4,-40.4);g.quadraticCurveTo(-10-L*.45,-42.5+f1,-12-L,-38+f2);g.lineTo(-9-L*.86,-33.5+f3);g.lineTo(-11-L*.92,-28+f2*.7);
 g.quadraticCurveTo(-9-L*.4,-25.5+f1*.5,-7.4,-27);g.closePath();g.fill();g.stroke();
 g.strokeStyle=P.vamp?'rgba(255,90,120,.55)':'rgba(255,214,90,.8)';g.lineWidth=1;g.beginPath();g.moveTo(-11.4-L,-37.6+f2);g.lineTo(-9.4-L*.86,-33.4+f3);g.lineTo(-10.6-L*.92,-28.4+f2*.7);g.stroke();
 g.restore()}
const jcWalk=(ph,a)=>{a=a===undefined?1:a;const sn=Math.sin(ph),cs=Math.cos(ph);return[-.64*a*sn,.1+a*Math.max(0,cs),.64*a*sn,.1+a*Math.max(0,-cs)]};
function jcKey(t,K){
 if(t<=K[0][0])return K[0][1];
 for(let i=1;i<K.length;i++)if(t<K[i][0]){const a=K[i-1],b=K[i],u=jnE((t-a[0])/(b[0]-a[0]));return Array.isArray(b[1])?b[1].map((v,j)=>lerp(a[1][j],v,u)):lerp(a[1],b[1],u)}
 return K[K.length-1][1]}
function jcMix(a,b,u){if(u<=0)return a;if(u>=1)return b;const o=Object.assign({},a,b);
 for(const k in b){const p=a[k],q=b[k];if(typeof q==='number'&&typeof p==='number')o[k]=lerp(p,q,u);else if(Array.isArray(q)&&Array.isArray(p))o[k]=q.map((v,i)=>lerp(p[i],v,u))}return o}
function jcPart(s,p){if(s.pt.length<80)s.pt.push(Object.assign({vx:0,vy:0,gv:0,s:2,c:'#ffffff',k:'dot',a:1,dr:1,gr:1.5},p,{m:p.l||1,l:p.l||1}))}
function jcTick(s,dt){
 for(let i=s.pt.length-1;i>=0;i--){const q=s.pt[i];if(q.wait>0){q.wait-=dt;continue}if((q.l-=dt)<=0){s.pt.splice(i,1);continue}
  q.vy+=q.gv*dt;if(q.dr!==1){const k=Math.pow(q.dr,dt);q.vx*=k;q.vy*=k}q.x+=q.vx*dt;q.y+=q.vy*dt}}
function jcParts(s){
 for(const q of s.pt){if(q.wait>0)continue;const u=q.l/q.m;
  if(q.k==='glow'){halo(q.x,q.y,q.s*(.6+.4*u),q.c,q.a*u);continue}
  g.fillStyle=q.c;g.strokeStyle=q.c;
  if(q.k==='puff'){g.globalAlpha=q.a*Math.min(1,u*1.5,(1-u)*8);const r=q.s*(1+(1-u)*q.gr);if(q.cv)g.drawImage(q.cv,q.x-r*1.6,q.y-r*1.6,r*3.2,r*3.2);else{circ(q.x,q.y,r);g.fill()}}
  else if(q.k==='ring'){g.globalAlpha=q.a*u;g.lineWidth=2.4*u+.6;const r=q.s*(1+(1-u)*(q.gr||1.5));g.beginPath();g.ellipse(q.x,q.y,r,q.fl?r*.28:r,0,0,TAU);g.stroke()}
  else if(q.k==='line'){g.globalAlpha=q.a*Math.min(1,u*2.5);g.lineWidth=q.s;g.beginPath();g.moveTo(q.x,q.y);g.lineTo(q.x-q.vx*.06,q.y-q.vy*.06);g.stroke()}
  else{g.globalAlpha=q.a*Math.min(1,u*3);const z=q.s*(.6+.4*u);g.fillRect(q.x-z/2,q.y-z/2,z,z)}}
 g.globalAlpha=1}
/* the scene's own camera around its drawing: the world point cx,cy at the screen's centre, zoom z, a shake of shk px (the card, "Enter skips"
   and the fades are never moved). jcView(s) is the visible world rectangle, for jnPart; jcCv a picture drawn once at a finer grain, for zooms */
function jcCam(s,fn){const z=s.z||1,k=s.shk>0?s.shk:0;g.save();
 if(k)g.translate(Math.sin(s.t*91)*k,Math.cos(s.t*77)*k);if(z!==1||s.cx!==undefined){g.translate(W/2,H/2);g.scale(z,z);g.translate(-(s.cx===undefined?W/2:s.cx),-(s.cy===undefined?H/2:s.cy))}
 try{fn()}finally{g.restore()}}
function jcView(s){const z=s.z||1,cx=s.cx===undefined?W/2:s.cx,cy=s.cy===undefined?H/2:s.cy;return[cx-W/2/z-2,cy-H/2/z-2,cx+W/2/z+2,cy+H/2/z+2]}
/* keeps the camera's view inside the w x h picture it looks at */
function jcClampCam(s,w,h){const z=s.z;s.cx=clamp(s.cx,W/2/z,w-W/2/z);s.cy=clamp(s.cy,H/2/z,h-H/2/z)}
/* a picture, taken once, of what fn draws (in world units) through the camera as it is now, covering the screen rectangle x,y,w,h: for a
   camera that has settled, blitted 1:1 at x,y instead of scaling the world's pictures every frame */
function jcSnap(s,k,fn,x,y,w,h,opq){let c=s.lay[k];if(!c){const p=mkCv(w,h,opq);onto(p[1],()=>{g.translate(-x,-y);g.translate(W/2,H/2);g.scale(s.z,s.z);g.translate(-s.cx,-s.cy);fn()});c=s.lay[k]=p[0]}return c}
function jcCv(s,k,w,h,q,fn){let c=s.lay[k];if(!c){q=Math.max(S,q);c=document.createElement('canvas');c.width=Math.ceil(w*q);c.height=Math.ceil(h*q);const x=c.getContext('2d',{alpha:false});x.scale(q,q);c.lw=w;c.lh=h;onto(x,fn);s.lay[k]=c}return c}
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
/* ---- the gate of a mini boss ("The Gauntlet"): on a mini boss island the hero walks a causeway toward the arena gate. Its banners in the
   boss's colour snap taut, the boss's challenge flies out of the arch and lands at his feet (the Warlord's axe, the Archmage's crystal, the
   Champion's burning brand stick in the stone; the Golem's boulder and the Necromancer's skull roll up to him; the Duelist's glove flutters
   down), he answers in guard, the boss's black silhouette appears in the arch, its eyes ignite, its name is written across the sky; then it
   turns away, the portcullis grinds up and the hero walks in. The boss only waits: no attack pose and no warning colours. The island card is
   not shown here: the scene writes the boss's name and the island line itself. Screen units: the causeway's top at GY, the gate's centre GX,
   its opening OW wide and OH tall; the hero stops at HS and the challenge lands at HS+50 ---- */
const JCG={GY:360,GX:590,OW:120,OH:170,HS:390,BX:600,PY:232,
 /* each boss's challenge: how it comes (stick, roll, flutter) and its sound */
 CH:{warlord:['stick','jn_gate_axe'],archmage:['stick','jn_gate_crystal'],champion:['stick','jn_gate_brand'],golem:['roll','jn_gate_boulder'],necro:['roll','jn_gate_skull'],duelist:['flutter','jn_gate_glove']}};
/* the hero's x at time t (a table every 1/120 s): walking, stopping dead at HS at 2.0 s, still until 4.4 s, then walking on into the arch */
function jcGx(s,t){const a=s.xt,i=clamp(t*120,0,a.length-1),k=Math.floor(i);return k>=a.length-1?a[a.length-1]:lerp(a[k],a[k+1],i-k)}
/* where the challenge is at time t: [x,y,turn]; it lands (or settles) at HS+50 on the causeway */
function jcGch(s,t){
 const m=s.cm,X=JCG.HS+50,GY=JCG.GY;
 if(m==='stick'){const u=clamp((t-1.8)/.35,0,1),x0=JCG.GX-6,y0=JCG.GY-JCG.OH+30;
  const tl=s.mb==='warlord'?-.5:0;   /* the axe bites in at a slant, the blades stand straight */
  if(u<1)return[lerp(x0,X,u),lerp(y0,GY-6,u)-150*u*(1-u),u*(3*TAU+tl)];
  const a=t-2.15,q=.1*Math.sin(a*18*TAU)*Math.exp(-a*5);return[X,GY-6,tl+q]}
 if(m==='roll'){/* thrown low out of the arch: lands, bounces twice, rolls to his boots and rocks to a stop */
  const r=s.cr,x0=JCG.GX-30,y0=GY-r-40;let x,y;
  if(t<2.15){const u=clamp((t-1.8)/.35,0,1);x=lerp(x0,X+60,u);y=lerp(y0,GY-r,u)-60*u*(1-u)}
  else if(t<2.6){const a=t-2.15,u=a/.45;x=X+60*(1-jnE(u));const b=a<.25?Math.sin(PI*a/.25)*16:Math.sin(PI*(a-.25)/.2)*5;y=GY-r-b}
  else{x=X+Math.sin((t-2.6)*12)*3*Math.exp(-(t-2.6)*5);y=GY-r}
  return[x,y,(x-x0)/r]}
 /* flutter: out of the arch, then drifting down like a leaf, swaying, until it settles flat at 2.4 s */
 const u=clamp((t-1.8)/.6,0,1),x=lerp(JCG.GX-20,X,jnE(u))+Math.sin(u*PI*3)*18*(1-u),y=lerp(GY-110,GY-7,u*u*(3-2*u)*.6+u*.4);
 return[x,y,u<1?Math.sin(u*PI*4)*.7*(1-u):0]}
function jcGpose(s,t){
 const x=jcGx(s,t),w=P.w,wt=.05*(x-s.x0);
 if(t<1.98||t>=4.4)return{legs:jcWalk(wt),lean:.05};
 const st=[-.46,.3,.4,.12],gd=[-.62,.42,.55,.22];
 const gu=w===3?{ang:-.2,off:10,hand:[13,-37]}:{ang:-.15,off:6,hand:[13,-35]};
 /* stop dead and rock back, look at it, then guard: weapon pointed at the gate; a micro flinch when the eyes ignite; back to rest at 4.4 */
 let p={legs:jnE(clamp((t-1.98)/.12,0,1))<1?jcWalk(wt).map((v,i)=>lerp(v,st[i],jnE((t-1.98)/.12))):st,lean:jcKey(t,[[1.98,.05],[2.06,-.08],[2.2,-.08],[2.45,.02]])};
 if(t>=2.45){const u=jnE((t-2.45)/.3);p=jcMix(p,Object.assign({legs:gd,lean:.1},gu),u);
  if(t>=2.9&&t<3.15)p.lean=.1+jcKey(t,[[2.9,0],[2.95,-.16],[3.15,0]]);
  if(t>=4.25)p=jcMix(p,{legs:st,lean:.04,ang:-.3,off:0,hand:[8,-28]},jnE((t-4.25)/.15))}
 return p}
jnDef('jcGate',{pick:(f,t)=>t.goal==='mini'&&MB[t.mini]?3:0,dur:6,
 start(s){
  const c=s.th,m=s.to.mini,col=MB[m].col,GY=JCG.GY,GX=JCG.GX,OW=JCG.OW,OH=JCG.OH,glow=c.glow||c.orb||'#ffd27a',sc=SC[m]||1;
  Object.assign(s,{pt:[],mb:m,col,cm:JCG.CH[m][0],cs:JCG.CH[m][1],cr:m==='golem'?18:14,eye:(ES[m]&&ES[m].eye)||col,sc,landed:0,glint:0,ban:0});
  if(m==='necro')s.cr=8;
  /* the hero's walk as a table of x: 140/s, easing to a stop at HS at 2.0 s, still, then on from 4.4 s at up to 150/s */
  const xt=[0];let x=0;for(let i=1;i<=Math.ceil(s.dur*120);i++){const t=i/120,v=t<1.85?140:t<2?140*(1-jnE((t-1.85)/.15)):t<4.4?0:150*jnE((t-4.4)/.25);x+=v/120;xt.push(x)}
  const x2=xt[Math.round(2*120)];s.x0=JCG.HS-x2;s.xt=xt.map(v=>s.x0+v);
  /* the card is not shown (an empty picture in its place): the scene writes the boss's name itself */
  s.cw=1;s.lay.card=mkCv(1,1)[0];
  /* the boss: its own sprite painted once on a stand-in (never one of the island's foes), kept as a flat black mask and its rim */
  const o=Object.assign(mk(m,0,0),{s:'idle',f:1,hf:0,af:0,guard:0,a:0,ph:1,tel:'',sv:null});o.px=o.x;
  const sp=eSprite(o),rim=eOutline(sp,col),cp=k=>{const v=document.createElement('canvas');v.width=sp.c.width;v.height=sp.c.height;const q=v.getContext('2d');q.drawImage(k,0,0);return[v,q]};
  const mk1=cp(sp.c);mk1[1].globalCompositeOperation='source-in';mk1[1].fillStyle='#06040a';mk1[1].fillRect(0,0,mk1[0].width,mk1[0].height);
  s.sil={m:mk1[0],r:cp(rim)[0],w:sp.c.width/sp.q,h:sp.c.height/sp.q};
  /* its eyes, in its own units (facing right): the golem's two core lights, a humanoid's eye at the front of the head */
  const tall=ES[m]&&ES[m].wide?4:0;s.ey=m==='golem'?[[2.2,-46.8],[-1.8,-46.8]]:[[2.6,-44.3-tall],[6.6,-44.3-tall]];
  /* the title: the boss's name in spaced capitals over the island line */
  s.tw=760;s.title=jnLayer(s,'title',s.tw,80,()=>{const nm=EN[m].nm.toUpperCase(),ch=Array.from(nm);let fs=30,sp=6,ws,tw;
   /* a long name gets smaller letters so it always fits across the sky (at most 600 wide; it is shown up to 1.2x as it lands) */
   for(;;){g.font='700 '+fs+'px '+FD;ws=ch.map(k=>g.measureText(k).width);tw=ws.reduce((a,b)=>a+b,0)+sp*(ch.length-1);if(tw<=600||fs<=18)break;fs-=1;sp=Math.max(3,sp-.3)}let cx=s.tw/2-tw/2;g.textAlign='left';g.lineJoin='round';g.lineWidth=4;g.strokeStyle='#000000';g.fillStyle='#f4efe6';
   ch.forEach((k,i)=>{g.strokeText(k,cx,36);g.fillText(k,cx,36);cx+=ws[i]+sp});
   g.textAlign='center';g.font='14px '+FB;g.globalAlpha=.85;g.lineWidth=3;g.strokeText(s.card[0],s.tw/2,70);g.fillStyle='#f4efe6';g.fillText(s.card[0],s.tw/2,70);g.globalAlpha=1});
  /* the portcullis: a grid of dark iron bars with spikes, slid up and down behind the gate's front */
  s.port=jnLayer(s,'port',OW,130,()=>{g.fillStyle='#262030';for(let x=6;x<OW;x+=13){g.fillRect(x-2,0,4,124);g.beginPath();g.moveTo(x-3,124);g.lineTo(x,131);g.lineTo(x+3,124);g.fill()}
   for(let y=10;y<124;y+=22)g.fillRect(0,y,OW,4);g.fillStyle='rgba(255,255,255,.22)';for(let x=6;x<OW;x+=13)g.fillRect(x-1.5,0,1,124);g.fillStyle=hexA(col,.35);for(let x=6;x<OW;x+=13)g.fillRect(x+1,0,1,124)});   /* lit from the arena behind */
  /* everything behind the gate in one opaque picture: the sky, far spires, the arena's curved wall, the dark inside of the arch, the causeway */
  const mt=c.mt,gr=c.gr,dk=c.dirt,haze=c.sky[1];
  s.bg=jcCv(s,'bg',W,H,1.4,()=>{
   jnSky(s);
   const q=jnR(41);
   /* far spires (or pillars, tombs and towers, as the island's own scenery) in the haze */
   g.fillStyle=mix(mt[0],haze,.45);for(let i=0;i<14;i++){const x=q()*W,hh=50+q()*110,w=10+q()*14;g.beginPath();
    if(c.ar==='towers'||c.ar==='pillars'){g.rect(x-w/2,GY-60-hh,w,hh+60);g.moveTo(x-w/2-3,GY-60-hh);g.lineTo(x,GY-80-hh);g.lineTo(x+w/2+3,GY-60-hh)}
    else{g.moveTo(x-w,GY);g.lineTo(x-2,GY-60-hh);g.lineTo(x+3,GY-52-hh);g.lineTo(x+w,GY)}g.fill()}
   g.fillStyle=mix(mt[1],haze,.3);g.beginPath();g.moveTo(0,GY);for(let x=0;x<=W;x+=40)g.lineTo(x,GY-40-Math.sin(x*.013)*14-q()*10);g.lineTo(W,GY);g.closePath();g.fill();
   /* the arena: a great curved wall behind the gate, two tiers of dark arches, a few lit by the light inside */
   const ac=mix(mt[1],'#000000',.15),top=x=>150+Math.pow((x-GX)/330,2)*90;
   g.fillStyle=lg(0,140,0,GY,mix(ac,haze,.15),mix(ac,'#000000',.3));g.beginPath();g.moveTo(250,GY);for(let x=250;x<=W;x+=10)g.lineTo(x,top(x));g.lineTo(W,GY);g.closePath();g.fill();
   g.strokeStyle=hexA(mix(ac,'#ffffff',.2),.5);g.lineWidth=2;g.beginPath();for(let x=250;x<=W;x+=10)g.lineTo(x,top(x)+2);g.stroke();
   for(const [y0,hh] of [[22,30],[66,34]])for(let x=270;x<W;x+=30){const y=top(x)+y0;if(y+hh>GY-6)continue;g.fillStyle=q()<.25?hexA(glow,.55):mix(ac,'#000000',.5);archPath(x,y,13,hh);g.fill()}
   g.fillStyle=hexA(mix(ac,'#000000',.4),.8);for(let x=258;x<W;x+=30)g.fillRect(x,top(x)+14,2,GY);
   /* the inside of the arch: dark, the far floor lit faintly by the arena */
   g.save();archPath(GX,GY-OH,OW,OH);g.clip();g.fillStyle=lg(0,GY-OH,0,GY,mix(dk[1],'#000000',.3),dk[1]);g.fillRect(GX-OW,GY-OH,OW*2,OH);
   g.fillStyle=lg(0,GY-40,0,GY,hexA(glow,0),hexA(glow,.28));g.fillRect(GX-OW,GY-40,OW*2,40);halo(GX,GY-6,70,glow,.35);g.restore();halo(GX,GY-30,80,col,.18);
   /* the causeway: flagstones on top, its stone face below with the dark of the drop showing through its arches */
   const sy=GY;g.fillStyle=mix(mt[1],'#000000',.2);g.fillRect(0,sy+8,W,H-sy);
   g.fillStyle=mix(c.sky[0],'#000000',.35);for(let x=-20;x<W;x+=170){archPath(x+85,sy+44,96,H-sy-44+4);g.fill()}
   g.strokeStyle=hexA(mix(mt[1],'#000000',.6),.6);g.lineWidth=1;g.beginPath();for(let y=sy+20;y<H;y+=14){g.moveTo(0,y);g.lineTo(W,y);for(let x=(y/14%2)*16;x<W;x+=32){g.moveTo(x,y);g.lineTo(x,y+14)}}g.stroke();
   g.fillStyle=mix(c.sky[0],'#000000',.35);for(let x=-20;x<W;x+=170){archPath(x+85,sy+48,88,H-sy-48+4);g.fill()}
   g.fillStyle=lg(0,sy-4,0,sy+10,gr[2],gr[1],gr[0]);g.fillRect(0,sy-3,W,13);g.fillStyle=hexA('#000000',.3);for(let x=0;x<W;x+=26+q()*14)g.fillRect(x,sy-3,1.5,13);
   g.fillStyle=hexA('#ffffff',.18);g.fillRect(0,sy-3,W,1.5);g.fillStyle=mix(gr[0],'#000000',.3);g.fillRect(0,sy+9,W,3)});
  /* the gate's front: two towers and the wall over the arch, the opening cut out (the silhouette and the portcullis show through) */
  const FX=430,FY=90;
  s.front=jnLayer(s,'front',320,282,()=>{g.translate(-FX,-FY);const st=mt[1],lt=mix(mt[1],'#ffffff',.14),dd=mix(mt[1],'#000000',.35);
   const block=(x0,y0,x1,y1)=>{g.fillStyle=lg(x0,0,x1,0,lt,st,dd);g.fillRect(x0,y0,x1-x0,y1-y0);g.strokeStyle=hexA(mix(st,'#000000',.6),.7);g.lineWidth=1;g.beginPath();
    for(let y=y0+14;y<y1;y+=14){g.moveTo(x0,y);g.lineTo(x1,y);for(let x=x0+((y-y0)/14%2?10:0);x<x1;x+=20){g.moveTo(x,y);g.lineTo(x,Math.min(y1,y+14))}}g.stroke()};
   block(530,165,650,GY);g.save();g.globalCompositeOperation='destination-out';archPath(GX,GY-OH,OW,OH);g.fill();g.restore();
   g.strokeStyle=mix(st,'#000000',.5);g.lineWidth=5;archPath(GX,GY-OH,OW+6,OH+2);g.stroke();g.strokeStyle=lt;g.lineWidth=1.5;archPath(GX,GY-OH,OW+10,OH+4);g.stroke();
   g.fillStyle=lt;g.beginPath();g.moveTo(GX-8,GY-OH-6);g.lineTo(GX+8,GY-OH-6);g.lineTo(GX+5,GY-OH+10);g.lineTo(GX-5,GY-OH+10);g.closePath();g.fill();   /* the keystone */
   for(let x=530;x<650;x+=16)g.fillRect(x,152,10,14);
   for(const tx of [454,650]){block(tx,112,tx+76,GY);g.fillStyle=dd;for(let x=tx-4;x<tx+80;x+=16){g.fillRect(x,98,10,15)}g.fillStyle=lt;g.fillRect(tx-4,108,84,6);
    g.fillStyle=mix(dk[1],'#000000',.3);rr(tx+34,140,8,22,4);g.fill();g.fillStyle=hexA(glow,.7);rr(tx+36,146,4,14,2);g.fill()}
   g.fillStyle=hexA('#000000',.25);g.fillRect(454,GY-6,272,6)});
  s.fxy=[FX,FY]},
 step(s,dt){
  const t=s.t,x=jcGx(s,t);
  jnAt(s,'bed',0,'jn_gate_wind');jnAt(s,'bed2',3,'jn_gate_wind',{v:.7});
  for(const [k,at,v] of [['d1',.6,1],['d2',1.2,.85],['d3',1.8,.7]])jnAt(s,k,at,'jn_gate_drum',{v});
  if(t<1.98||t>=4.4)jnStepSfx(s,.05*(x-s.x0),'jn_gate_step');
  jnAt(s,'ban',1.3,'jn_gate_banner');jnAt(s,'ch',1.8,s.cs);
  /* the landing: effects by boss (a stuck blade bites the stone, the boulder and the skull knock, the glove lands without a sound) */
  if(jnAt(s,'land',2.15)){const p=jcGch(s,2.15),m=s.mb,X=p[0],Y=JCG.GY;
   if(m==='warlord'||m==='champion'){s.shk=3;for(let i=0;i<7;i++)jcPart(s,{x:X,y:Y-4,vx:(rnd()-.5)*160,vy:-60-rnd()*120,gv:500,s:2.4,c:m==='warlord'?'#ff8a3a':'#ffd24a',l:.45});
    for(let i=0;i<6;i++)jcPart(s,{x:X+(rnd()-.5)*8,y:Y-2,vx:(rnd()-.5)*120,vy:-80-rnd()*100,gv:600,s:3,c:s.th.gr[0],l:.6})}
   if(m==='archmage'||m==='champion')jcPart(s,{k:'ring',fl:1,x:X,y:Y,s:30,c:m==='archmage'?'#b08aff':'#ff3a4a',a:.9,l:.5});
   if(m==='archmage')jcPart(s,{k:'glow',x:X,y:Y-8,s:26,c:'#b08aff',a:.9,l:.4});
   if(m==='golem'){s.shk=3;for(let i=0;i<5;i++)jcPart(s,{x:X+50,y:Y-2,vx:(rnd()-.5)*140,vy:-70-rnd()*90,gv:600,s:3,c:s.th.mt[0],l:.6})}
   if(m==='necro')for(let i=0;i<3;i++)jcPart(s,{x:X+50,y:Y-2,vx:(rnd()-.5)*90,vy:-40-rnd()*50,gv:500,s:2,c:'#d8d2c4',l:.4})}
  if(s.shk>0)s.shk=Math.max(0,s.shk-dt*10);
  /* the crystal trails a streak of light as it flies */
  if(s.mb==='archmage'&&t>=1.8&&t<2.15){const p=jcGch(s,t);jcPart(s,{k:'glow',x:p[0],y:p[1],s:12,c:'#b08aff',a:.7,l:.25})}
  if(s.mb==='champion'&&t>=1.8&&((s.em=(s.em||0)-dt)<=0)){s.em=.08;const p=jcGch(s,t);jcPart(s,{x:p[0]+(rnd()-.5)*4,y:p[1]-16,vx:(rnd()-.5)*20,vy:-50-rnd()*30,s:1.8,c:rnd()<.5?'#ffd24a':'#ff5a3a',l:.6})}
  if(jnAt(s,'ready',2.6,'jn_gate_ready'))s.glint=2.6;
  if(jnAt(s,'eyes',2.9,'jn_gate_eyes')){for(const k of [0,.18])jcPart(s,{k:'ring',x:JCG.BX,y:JCG.GY-24*s.sc,s:20*s.sc,gr:1.3,c:s.col,a:.7,l:.6+k,wait:k})}
  jnAt(s,'name',3.1,'jn_gate_name');jnAt(s,'port',4.15,'jn_gate_portcullis');
  jcTick(s,dt)},
 draw(s){
  const t=s.t,c=s.th,GY=JCG.GY,GX=JCG.GX,x=jcGx(s,t),col=s.col,glow=c.glow||c.orb||'#ffd27a';
  /* a slow push in on the gate; once it has settled (2.4 s) the background and the gate's front are copied 1:1 from pictures taken
     through the settled camera, which is much cheaper than scaling them every frame */
  const pu=jnE(t/2.4),set=t>=2.4;s.z=1+.16*pu;s.cx=lerp(W/2,480,pu);s.cy=lerp(H/2,262,pu);jcClampCam(s,W,H);
  if(set)blit(jcSnap(s,'bk',()=>jnPart(s.bg,0,0,jcView(s)),0,0,W,H,1),0,0);
  jcCam(s,()=>{
   if(!set)jnPart(s.bg,0,0,jcView(s));
   /* the light inside the arena, stronger as the gate opens */
   const op=jnE((t-4.15)/.5);if(op>0)halo(GX,GY-30,80+40*op,col,.3*op);   /* (its steady part is in the background picture) */
   /* the silhouette in the arch: fades in at 2.5 s, breathes, turns away at 4.1 s and fades */
   const sa=clamp((t-2.5)/.4,0,1)*(1-clamp((t-4.1)/.3,0,1));
   if(sa>0){const sv=s.sil,sc=s.sc,tr=t>=4.1,bx=JCG.BX+(tr?8*jnE((t-4.1)/.3):0),br=1+.01*Math.sin(t*.8*TAU),rp=t<2.9?.5:t<3.2?lerp(1,.5,(t-2.9)/.3):.5;
    g.save();g.translate(bx,GY);g.scale((tr?1:-1)*sc,sc*br);g.globalAlpha=sa*rp;g.drawImage(sv.r,-EX,-EY,sv.w,sv.h);g.globalAlpha=sa;g.drawImage(sv.m,-EX,-EY,sv.w,sv.h);g.restore();g.globalAlpha=1;
    /* the eyes ignite at 2.9 s: 0, then 1.3, then 1 in 0.15 s */
    if(t>=2.9&&!tr){const k=t<2.98?lerp(0,1.3,(t-2.9)/.08):t<3.05?lerp(1.3,1,(t-2.98)/.07):1;
     for(const e of s.ey){const ex=bx-e[0]*sc,ey=GY+e[1]*sc*br;halo(ex,ey,9*k,s.eye,.95*sa);g.fillStyle='#ffffff';g.globalAlpha=sa;g.fillRect(ex-k,ey-k,2*k,2*k);g.globalAlpha=1}}}
   /* the portcullis, half raised; it grinds up 40 from 4.15 s */
   jnPart(s.port,GX-JCG.OW/2,JCG.PY-130-40*op,[0,166,W,H]);   /* only the part below the wall's top: the front picture hides the rest */
   if(!set)blit(s.front,s.fxy[0],s.fxy[1])});
  if(set){const z=s.z,fx=Math.floor(W/2+(s.fxy[0]-s.cx)*z),fy=Math.floor(H/2+(s.fxy[1]-s.cy)*z);blit(jcSnap(s,'fk',()=>blit(s.front,s.fxy[0],s.fxy[1]),fx,fy,Math.ceil(320*z)+2,Math.ceil(282*z)+2),fx,fy)}
  jcCam(s,()=>{
   const op=jnE((t-4.15)/.5);
   /* the banners: limp, then streaming from 1.3 s; a flare of the boss's colour runs down each at 3.1 s */
   const bs=jnE((t-1.3)/.25);for(const [bx,ph] of [[492,0],[688,1.7]])jcGBan(s,bx,176,24,96,col,bs,t,ph);
   /* the challenge */
   if(t>=1.8)jcGchal(s,t);
   /* the hero; a glint runs along the raised weapon at 2.6 s */
   const pz=jcGpose(s,t),hy=GY;
   g.fillStyle='rgba(0,0,0,.28)';g.beginPath();g.ellipse(x,hy+1,15,3.5,0,0,TAU);g.fill();
   /* stepping over the boulder, the skull or the glove: a small hop as he passes it */
   const cx=JCG.HS+50,hop=s.cm!=='stick'&&t>4.4?Math.max(0,1-Math.abs(x-cx)/26)*(s.cm==='roll'?16:6):0;
   jcHero(x,hy-hop,1,pz);
   if(t>=2.6&&t<2.95&&P.w!==3){const L=(P.w===1||P.w===6?100:P.w===4?30:P.w===5?64:55),h=jcPt(x,hy,1,pz,pz.hand||[13,-35]),a=(pz.ang||0)+(pz.lean||0),u=(t-2.6)/.35,tx=h[0]+Math.cos(a)*L*(.3+.7*u),ty=h[1]+Math.sin(a)*L*(.3+.7*u);
    halo(tx,ty,16,'#ffffff',.8*(1-u));g.fillStyle='#ffffff';star4(tx,ty,7*(1-u*.6),t*3)}
   /* in the arch the hero is lit from inside */
   if(x>520)halo(x,hy-30,40,col,.3*clamp((x-520)/30,0,1));
   jcParts(s)});
  jnAmb(0);
  /* the name: 3.1 s, scaling 1.2 to 1 and fading in over 0.3 s; a rule line in the boss's colour grows under it */
  if(t>=3.1){const u=jnE((t-3.1)/.3),k=1.2-.2*u,tw=s.tw;g.save();g.globalAlpha=u;g.translate(W/2,110);g.scale(k,k);g.drawImage(s.title,-tw/2,-44,tw,80);g.restore();
   const rl=260*u;g.fillStyle=col;g.globalAlpha=u;g.fillRect(W/2-rl/2,113,rl,2);halo(W/2,114,40*u,col,.4*u);g.globalAlpha=1}}});
/* a banner hanging from its bar at x,y: w wide, l long, in colour col, with a darker border, a swallow-tail notch and a gold ring;
   st 0 hangs limp, 1 streams in the wind; at 3.1 s a flare of its own colour runs down it */
function jcGBan(s,x,y,w,l,col,st,t,ph){
 const n=7,pt=[];for(let i=0;i<=n;i++){const v=i/n,amp=(1.2+5*st)*v,dx=Math.sin(t*(2+5*st)+ph-v*3.4)*amp-st*v*v*l*.32;pt.push([dx,y+l*v*(1-.12*st*v)])}
 g.fillStyle='#1a1014';g.fillRect(x-w/2-4,y-4,w+8,4);g.fillStyle='#caa24a';circ(x-w/2-4,y-2,2.2);g.fill();circ(x+w/2+4,y-2,2.2);g.fill();
 const L=pt[n];g.fillStyle=col;g.strokeStyle=mix(col,'#000000',.25);g.lineWidth=2.4;g.lineJoin='round';g.beginPath();g.moveTo(x-w/2,y);
 for(const q of pt)g.lineTo(x-w/2+q[0],q[1]);g.lineTo(x+L[0],L[1]-12);for(let i=n;i>=0;i--)g.lineTo(x+w/2+pt[i][0],pt[i][1]);g.closePath();g.fill();g.stroke();
 g.fillStyle=hexA('#000000',.18);g.beginPath();for(const q of pt)g.lineTo(x+w/2-6+q[0],q[1]);for(let i=n;i>=0;i--)g.lineTo(x+w/2+pt[i][0],pt[i][1]);g.closePath();g.fill();
 const m=pt[2],ex=x+m[0],ey=m[1]+4;g.strokeStyle='#ffd24a';g.lineWidth=2.2;circ(ex,ey,6);g.stroke();g.fillStyle='#ffd24a';circ(ex,ey,1.6);g.fill();
 if(t>=3.1&&t<3.6){const u=(t-3.1)/.5,i=Math.min(n,Math.floor(u*n)),q=pt[i];halo(x+q[0],q[1],26,col,.8*(1-u*.6))}}
/* the boss's challenge at its place at time t */
function jcGchal(s,t){
 const p=jcGch(s,t),m=s.mb;g.save();g.translate(p[0],p[1]);g.rotate(p[2]);g.lineJoin='round';g.lineCap='round';
 if(m==='warlord'){/* his axe: a long haft and a broad grey head, the head buried in the stone once it lands */
  g.strokeStyle='#2a1608';g.lineWidth=6;g.beginPath();g.moveTo(0,-2);g.lineTo(0,-52);g.stroke();g.strokeStyle='#5a3a1e';g.lineWidth=4;g.stroke();
  g.strokeStyle='#caa24a';g.lineWidth=4.4;for(const y of [-40,-46]){g.beginPath();g.moveTo(-2.2,y);g.lineTo(2.2,y);g.stroke()}
  g.fillStyle='#8a9098';g.strokeStyle='#2a2a30';g.lineWidth=1.2;g.beginPath();g.moveTo(-3,-12);g.quadraticCurveTo(-11,-12,-14,-22);g.quadraticCurveTo(-24,-8,-20,8);g.quadraticCurveTo(-12,2,-3,2);g.closePath();g.fill();g.stroke();
  g.beginPath();g.moveTo(3,-10);g.quadraticCurveTo(10,-10,13,-18);g.quadraticCurveTo(20,-6,16,6);g.quadraticCurveTo(10,1,3,2);g.closePath();g.fill();g.stroke();
  g.strokeStyle='#e8ecf4';g.lineWidth=1.6;g.beginPath();g.moveTo(-14,-21);g.quadraticCurveTo(-23,-8,-19.5,7);g.stroke();g.fillStyle='#3a3a42';g.fillRect(-3.5,-14,7,17)}
 else if(m==='archmage'){/* a violet crystal, point first */
  halo(0,-6,16,'#b08aff',.7);g.fillStyle='#b08aff';g.strokeStyle='#ffffff';g.lineWidth=1.2;g.beginPath();g.moveTo(0,6);g.lineTo(5,-6);g.lineTo(0,-18);g.lineTo(-5,-6);g.closePath();g.fill();g.stroke();
  g.fillStyle='rgba(255,255,255,.5)';g.beginPath();g.moveTo(0,-16);g.lineTo(-3.5,-6);g.lineTo(0,4);g.closePath();g.fill()}
 else if(m==='champion'){/* a burning brand */
  g.strokeStyle='#2a1608';g.lineWidth=4.6;g.beginPath();g.moveTo(0,6);g.lineTo(0,-30);g.stroke();g.strokeStyle='#6a4426';g.lineWidth=3;g.stroke();g.fillStyle='#3a2414';g.fillRect(-3,-34,6,6);
  const f=Math.sin(T*13)*2;halo(0,-40,22,'#ff5a3a',.7);g.fillStyle='#ff5a3a';g.beginPath();g.moveTo(-5,-32);g.quadraticCurveTo(-7,-44,f,-54);g.quadraticCurveTo(7,-44,5,-32);g.closePath();g.fill();
  g.fillStyle='#ffd24a';g.beginPath();g.moveTo(-2.5,-32);g.quadraticCurveTo(-3,-39,f*.5,-45);g.quadraticCurveTo(3,-39,2.5,-32);g.closePath();g.fill()}
 else if(m==='golem'){/* a boulder with cracks that glow cyan */
  const r=s.cr;g.fillStyle=radg(-4,-4,2,r,mix(s.th.mt[0],'#ffffff',.35),mix(s.th.mt[1],'#000000',.1));g.strokeStyle='#14181c';g.lineWidth=1.2;circ(0,0,r);g.fill();g.stroke();
  const pu=.6+.4*Math.sin(t*6);halo(0,0,r*1.3,'#5ae8e0',.45*pu);g.strokeStyle='#5ae8e0';g.lineWidth=1.4;g.beginPath();g.moveTo(-9,-5);g.lineTo(-2,1);g.lineTo(3,-8);g.moveTo(2,1);g.lineTo(9,5);g.moveTo(-5,6);g.lineTo(0,10);g.stroke()}
 else if(m==='necro'){/* a skull that comes to rest face up; its sockets light green */
  const r=s.cr;g.rotate(-p[2]+Math.sin(p[2])*.6);g.fillStyle='#e8e2d4';g.strokeStyle='#2a2620';g.lineWidth=1.1;circ(0,-1,r);g.fill();g.stroke();g.fillStyle='#d8d2c4';rr(-4.5,4,9,5,2);g.fill();g.stroke();
  const lit=clamp((t-2.7)/.3,0,1);g.fillStyle='#1a1610';circ(-3,-1,2.3);g.fill();circ(3,-1,2.3);g.fill();if(lit>0){halo(0,-1,16,'#7dff9b',.7*lit);g.fillStyle='#7dff9b';g.globalAlpha=lit;circ(-3,-1,1.4);g.fill();circ(3,-1,1.4);g.fill();g.globalAlpha=1}
  g.strokeStyle='#2a2620';g.beginPath();for(let i=-3;i<=3;i+=2){g.moveTo(i,4);g.lineTo(i,8.6)}g.stroke()}
 else{/* the Duelist's white glove, a red ribbon settling across it */
  g.scale(1.7,1.7);g.fillStyle='#f4efe6';g.strokeStyle='#3a3440';g.lineWidth=1;g.beginPath();g.moveTo(-9,2);g.lineTo(5,2);for(let i=0;i<4;i++){g.lineTo(6+i*.4,-1-i*.2);g.lineTo(12-i,-2.4+i*1.1)}g.lineTo(6,3.5);g.lineTo(-9,4.5);g.closePath();g.fill();g.stroke();
  g.fillStyle='#e0d8cc';g.fillRect(-11,1.5,4,3.5);const rb=clamp((t-2.2)/.3,0,1);g.strokeStyle='#c81e3a';g.lineWidth=1.8;g.beginPath();g.moveTo(-6,-4+rb*5);g.quadraticCurveTo(-1,-3+rb*6,3,-6+rb*7);g.quadraticCurveTo(6,-2+rb*5,9,-5+rb*6);g.stroke()}
 g.restore();
 /* a stuck blade sits in a little crater of broken stone */
 if(s.cm==='stick'&&t>=2.15){g.fillStyle=hexA('#000000',.35);g.beginPath();g.ellipse(p[0],JCG.GY-1,10,2.5,0,0,TAU);g.fill();g.fillStyle=s.th.gr[0];for(const d of [-8,-4,5,9]){g.beginPath();g.moveTo(p[0]+d-2,JCG.GY-1);g.lineTo(p[0]+d,JCG.GY-4-Math.abs(d)*.1);g.lineTo(p[0]+d+2,JCG.GY-1);g.fill()}}}
/* the sounds of the gate (recipe format: see the SFX table). A challenge's sound starts as it is thrown (1.8 s) and lands 0.35 s later */
sfxDef({
 jn_gate_wind:{w:'gate of a mini boss: a cold, low wind bed',vr:[.3,8],L:[{noise:'pink',lp:[500,300,600],a:.6,h:1.2,d:2.9,c:1,v:.35},{noise:'white',bp:[700,1100,600],q:3,a:.8,d:2.8,c:1,v:.08},{tone:'sine',f:55,a:.8,d:2.8,c:1,v:.08}]},
 jn_gate_drum:{w:'gate of a mini boss: one low drum beat (three, slowing)',rv:.3,vr:[.3,5],L:[{tone:'sine',f:[90,45],d:.35,c:2.5,v:.7},{noise:'brown',lp:300,d:.2,v:.5}]},
 jn_gate_banner:{w:'gate of a mini boss: the banners snap taut',L:[{noise:'white',bp:1400,q:1.2,d:.06,c:3,n:2,s:.07,fa:.6,v:.55},{noise:'pink',bp:[600,1200],q:1,a:.02,d:.25,v:.3}]},
 jn_gate_axe:{w:'gate of a mini boss: the Warlord\'s axe whirls through the air and bites the stone',L:[{noise:'white',bp:900,q:2,trem:[14,.9],a:.05,d:.35,c:1,v:.4},{tone:'sine',f:[110,45],t:.35,d:.25,c:3,v:.5},{noise:'pink',lp:[2500,400],t:.35,d:.18,v:.42},{ring:'metal',f:520,t:.35,d:.3,v:.2}]},
 jn_gate_crystal:{w:'gate of a mini boss: the Archmage\'s crystal shrieks down and chimes',rv:.3,L:[{tone:'sine',f:[1800,3200],fm:[3.01,2,.2],a:.03,d:.35,c:1.2,v:.15},{ring:'glass',f:2400,t:.35,d:.8,v:.3},{ring:'glass',f:3600,t:.37,d:.6,v:.15}]},
 jn_gate_brand:{w:'gate of a mini boss: the Champion\'s burning brand whooshes down and stabs the stone',L:[{noise:'pink',bp:[400,1200],q:.9,trem:[22,.4],a:.05,d:.35,c:1,v:.45},{noise:'white',bp:2000,t:.35,d:.05,c:3,v:.5},{tone:'sine',f:[180,70],t:.35,d:.15,v:.5},{noise:'pink',lp:2000,trem:[18,.5],t:.37,a:.05,d:.5,v:.2}]},
 jn_gate_boulder:{w:'gate of a mini boss: the Golem\'s boulder lands, bounces and rolls to a stop',L:[{tone:'sine',f:[90,40],t:.35,d:.2,c:3,v:.6},{tone:'sine',f:[80,40],t:.6,d:.15,c:3,v:.35},{noise:'brown',lp:[300,150],trem:[16,.5],t:.35,a:.05,d:.5,c:1.5,v:.5}]},
 jn_gate_skull:{w:'gate of a mini boss: the Necromancer\'s skull bounces twice and its jaw clacks',L:[{ring:'wood',f:700,t:.35,d:.1,v:.4},{ring:'wood',f:760,t:.6,d:.08,v:.3},{noise:'white',bp:2500,q:2,t:.35,d:.02,n:2,s:.25,v:.3},{ring:'wood',f:1100,t:.9,d:.06,c:4,n:2,s:.06,v:.3}]},
 jn_gate_glove:{w:'gate of a mini boss: the Duelist\'s glove lands softly, one plucked string',rv:.25,L:[{noise:'pink',bp:900,q:.8,t:.6,d:.06,c:3,v:.5},{tone:'tri',f:392,lp:1800,t:.7,a:.005,d:.6,c:2.5,vib:[5,.2],v:.3}]},
 jn_gate_ready:{w:'gate of a mini boss: the hero raises his weapon, a bright metal ring',rv:.25,L:[{ring:'metal',f:1500,d:.9,v:.35},{noise:'white',hp:5000,d:.05,v:.2},{ring:'glass',f:3000,t:.02,d:.6,v:.1}]},
 jn_gate_eyes:{w:'gate of a mini boss: the boss\'s eyes ignite, a deep and sinister swell',rv:.4,L:[{tone:'saw',f:[55,52],lp:[200,700,300],u:20,a:.25,d:1.3,c:1.5,v:.4},{tone:'sine',f:[220,233],trem:[6,.3],a:.3,d:1.2,v:.12},{noise:'brown',lp:300,a:.2,d:1,v:.3}]},
 jn_gate_name:{w:'gate of a mini boss: the boss\'s name across the sky, a deep gong',rv:.5,L:[{ring:'gong',f:110,d:2.6,v:.36},{tone:'sine',f:55,a:.01,d:2,v:.18}]},
 jn_gate_portcullis:{w:'gate of a mini boss: the portcullis grinds up on its chains',L:[{noise:'white',bp:2500,q:4,trem:[24,.8],a:.05,d:.55,c:1,v:.25},{noise:'brown',lp:500,trem:[9,.5],a:.05,d:.55,c:1,v:.45},{ring:'metal',f:300,t:.52,d:.4,c:3,v:.3}]},
 jn_gate_step:{w:'gate of a mini boss: a step on flagstones',vr:[1.5,25],L:[{noise:'pink',bp:[700,350],q:1,d:.06,c:3,v:.45},{tone:'sine',f:[140,80],d:.04,v:.2},{noise:'white',hp:4000,d:.015,v:.08}]}});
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