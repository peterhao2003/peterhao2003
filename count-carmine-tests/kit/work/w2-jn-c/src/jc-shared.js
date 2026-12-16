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
