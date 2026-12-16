/* ---------- more journeys: the mountain climb, the snow pass and the storm crossing (jaClimb, jaSnow, jaStorm) ----------
   Built on the journey registry like the forest trail (static art drawn once with jnLayer, the real hero through jnHero). Shared helpers:
    jaHero(x,y,sc,pz,o)  the real hero with the feet at screen x,y in a pose it does not have (a PZ object, see drawP): climbing, wading,
                         bracing. pz.sp=1: pz.hand and pz.back were measured from the feet (jaLoc), so the hips settling onto standing legs
                         is taken out and a hand stays on its hold. PZ, P.ln, P.jt, P.wtSw and P.dk are put back afterwards
    jaLoc(x,y,sc,l,p)    a screen point p as a body point of a hero drawn at x,y with lean l;  jaScr(x,y,sc,l,bx,by) the reverse
    jaStow(x,y,sc,l,hip) the hero's weapon put away on the back (hip 0, drawn before the hero) or at the belt (hip 1, after): drawP only
                         stows the weapon in hand while making camp
    jaCape(x,y,sc,l,k,t) a tail of the cape streaming back in the wind behind the hero, k = strength 0..1 (jnHero keeps the cape short)
    jaClock(s,dt)        the scene clock s.c, which stops while s.hd>0 (a hold); s.shk is a shake in px that dies away (jaShk)
    jaAt(s,k,t,name,o)   like jnAt on the scene clock;  jaKey(c,keys) a value eased between keyframes [[t,v],...] (numbers or lists)
    jaPart/jaTick/jaParts the scene's own particles (fx do not draw during a journey): k 'dot' falls with gv, 'puff' grows and fades
   Nothing here changes the game: the hero stands at the arrival spot all along, as in every journey. */
function jaHero(x,y,sc,pz,o){
 const p0=PZ,sv=[P.ln,P.jt,P.wtSw,P.dk],z=Object.assign({nb:1},pz);
 if(pz.sp&&!pz.air){const L=pz.legs||[0,0,0,0],ex=(t,k)=>11*Math.cos(t)+14*Math.cos(t+k),by=(25-Math.max(ex(L[0],L[1]),ex(L[2],L[3])))*.9+Math.sin(T*2.6)*.7;
  if(pz.hand)z.hand=[pz.hand[0],pz.hand[1]-by];if(pz.back)z.back=[pz.back[0],pz.back[1]-by]}
 PZ=z;P.jt=1;P.wtSw=0;P.dk=0;
 try{jnHero(x,y,Object.assign({sc,sh:false},o))}finally{PZ=p0;[P.ln,P.jt,P.wtSw,P.dk]=sv}}
function jaLoc(x,y,sc,l,p){const dx=(p[0]-x)/sc,dy=(p[1]-y)/sc,c=Math.cos(l),s=Math.sin(l);return[dx*c+dy*s,-dx*s+dy*c]}
function jaScr(x,y,sc,l,bx,by){const c=Math.cos(l),s=Math.sin(l);return[x+sc*(bx*c-by*s),y+sc*(bx*s+by*c)]}
function jaStow(x,y,sc,l,hip){
 const w=P.w,st=STOW[w];if(!st||!!st.hip!==!!hip)return;
 g.save();g.translate(x,y);g.scale(sc,sc);g.rotate(l);g.translate(st.x,st.y);g.scale(st.s,st.s);g.rotate(st.a);
 g.lineJoin='round';g.lineCap='round';g.strokeStyle=OL;g.lineWidth=1.3;weapon2(0,0,0,w,0,w===4?P.dg:2,0);g.lineJoin='round';
 /* the sheaths, as drawP draws them */
 if(w===0){g.fillStyle=lg(0,-4.6,0,4.6,'#8a5630','#4a2a12');rr(4.4,-4.7,51,9.4,2.4);g.fill();g.strokeStyle='#2a1608';g.lineWidth=1.1;g.stroke();g.fillStyle='#caa24a';rr(48,-4.7,7.4,9.4,2.4);g.fill();g.fillRect(4.4,-4.7,3.2,9.4)}
 else if(w===5){g.fillStyle=lg(0,-2.8,0,2.8,'#6a1428','#3a0812');rr(3.6,-2.8,61,5.6,2);g.fill();g.strokeStyle='#1c0408';g.lineWidth=1;g.stroke();g.fillStyle='#caa24a';rr(58,-2.8,6.6,5.6,2);g.fill()}
 else if(w===4){for(const dy of [-5,6]){g.fillStyle='#3a2414';rr(1.8,dy-3.4,30,6.8,2.2);g.fill();g.strokeStyle='#1a0e06';g.lineWidth=1;g.stroke();g.fillStyle='#caa24a';g.fillRect(27,dy-3.4,3.4,6.8)}}
 g.restore()}
function jaCape(x,y,sc,l,k,t){
 if(!(k>0))return;const L=8+24*k,f1=Math.sin(t*15)*2.6*k,f2=Math.sin(t*11+1.3)*3.2*k,f3=Math.sin(t*19+.7)*2*k;
 g.save();g.translate(x,y);g.scale(sc,sc);g.rotate(l);g.lineJoin='round';
 g.fillStyle=P.vamp?lg(-6,0,-12-L,0,'#7a1030','#14060c'):lg(-6,0,-12-L,0,'#e0344f','#8c1230');g.strokeStyle=OL;g.lineWidth=1.3;
 g.beginPath();g.moveTo(-4.4,-40.4);g.quadraticCurveTo(-10-L*.45,-42.5+f1,-12-L,-38+f2);g.lineTo(-9-L*.86,-33.5+f3);g.lineTo(-11-L*.92,-28+f2*.7);
 g.quadraticCurveTo(-9-L*.4,-25.5+f1*.5,-7.4,-27);g.closePath();g.fill();g.stroke();
 g.strokeStyle=P.vamp?'rgba(255,90,120,.55)':'rgba(255,214,90,.8)';g.lineWidth=1;g.beginPath();g.moveTo(-11.4-L,-37.6+f2);g.lineTo(-9.4-L*.86,-33.4+f3);g.lineTo(-10.6-L*.92,-28.4+f2*.7);g.stroke();
 g.restore()}
function jaClock(s,dt){if(s.hd>0)s.hd-=dt;else s.c+=dt;if(s.shk>0)s.shk=Math.max(0,s.shk-s.shv*dt)}
function jaShk(s,a,d){s.shk=a;s.shv=a/d}
function jaAt(s,k,t,name,o){if(s.once[k]||s.c<t)return false;s.once[k]=1;if(name)sfx(name,o);return true}
function jaKey(c,K){
 if(c<=K[0][0])return K[0][1];
 for(let i=1;i<K.length;i++)if(c<K[i][0]){const a=K[i-1],b=K[i],u=jnE((c-a[0])/(b[0]-a[0]));return Array.isArray(b[1])?b[1].map((v,j)=>lerp(a[1][j],v,u)):lerp(a[1],b[1],u)}
 return K[K.length-1][1]}
function jaPart(s,p){if(s.pt.length<90)s.pt.push(Object.assign({vx:0,vy:0,gv:0,s:2,c:'#ffffff',k:'dot',a:1,dr:1,gr:1.5,sh:1},p,{m:p.l||1,l:p.l||1}))}
function jaTick(s,dt,dx){
 for(let i=s.pt.length-1;i>=0;i--){const q=s.pt[i];if((q.l-=dt)<=0){s.pt.splice(i,1);continue}
  q.vy+=q.gv*dt;if(q.dr!==1){const k=Math.pow(q.dr,dt);q.vx*=k;q.vy*=k}q.x+=q.vx*dt-(q.w?dx||0:0);q.y+=q.vy*dt}}
function jaParts(s){
 for(const q of s.pt){const u=q.l/q.m;g.fillStyle=q.c;
  if(q.k==='puff'){g.globalAlpha=q.a*u;circ(q.x,q.y,q.s*(1+(1-u)*q.gr));g.fill()}
  else{g.globalAlpha=q.a*Math.min(1,u*3);const z=q.s*(q.sh?.6+.4*u:1);g.fillRect(q.x-z/2,q.y-z/2,z,z)}}
 g.globalAlpha=1}
/* a walking stride as leg angles (drawP's run cycle), amplitude a: a 1 = a full stride, high knees with kn > 1 */
const jaWalk=(ph,a,kn)=>{const sn=Math.sin(ph),cs=Math.cos(ph);return[-.64*a*sn*(kn||1),.1+a*Math.max(0,cs)*(kn||1),.64*a*sn,.1+a*Math.max(0,-cs)]};

/* ---- the mountain climb ("The Last Handhold"): hand over hand up a rock face, a piton set by hand that then catches a slip, an eagle,
   falling pebbles and the pull over the sunlit top. For climb islands (it nearly always plays there) and now and then a high sky island.
   Screen units. The wall's face is at x WX; everything fixed to the wall scrolls down by wy (world y + wy = screen y) as the hero climbs.
   A pull: the lower hand reaches up to a hold one spacing SP above the other hand, then the wall scrolls down one spacing, so both hands
   stay on their holds (high hold HI, low hold HI+SP on screen between pulls). After six pulls the lip (the top edge) is at screen y LS ---- */
const JAC={WX:430,HX:416,HY:340,SC:1.4,SP:33.6,HI:265,BE:306.4,PS:284,LS:267,
 PU:[[.30,.38],[.68,.38],[1.06,.38],[2.05,.42],[3.70,.36],[4.06,.36]],   /* the pulls: start and length; the reach is the first 0.18 s (0.16 s for the quick ones) */
 LA:[-1.2,1.4,-.6,1],LB:[-.6,1,-1.3,1.6]};   /* the legs of the two climbing poses (front thigh, knee, back thigh, knee): both boots on the rock */
JAC.LIP=JAC.LS-6*JAC.SP;
const jaRc=d=>d<.37?.16:.18;
/* how far the wall has scrolled at time c: one spacing per pull, then the summit frame lifts 60 */
function jaWy(c){let y=0;for(const [t,d] of JAC.PU){const r=jaRc(d);y+=JAC.SP*jnE((c-t-r)/(d-r))}return y+60*jnE((c-5.05)/.45)}
/* a hand's path: [t0,t1,x,y,arc] = from t0 to t1 it moves to x,y (world), bowing arc px out from the wall on the way */
function jaTrack(tr,c){let p=tr[0];for(let i=1;i<tr.length;i++){const q=tr[i];if(c<q[0])break;const u=jnE((c-q[0])/(q[1]-q[0]));if(u<1)return[lerp(p[2],q[2],u)-(q[4]||0)*Math.sin(PI*u),lerp(p[3],q[3],u)];p=q}return[p[2],p[3]]}
/* the hero at time c: feet x,y, lean l, legs, hands (body points), air (legs hang) */
function jaCq(s,c){
 const J=JAC,wy=jaWy(c),q={wy};
 let x=J.HX,y=J.HY,rise=0,li=0;
 J.PU.forEach(([t,d],i)=>{const r=jaRc(d),u=clamp((c-t-r)/(d-r),0,1);if(u>0)li=i+jnE(u);if(u>0&&u<1)rise-=6*Math.sin(PI*u)});
 if(c>=3.15&&c<3.67)rise+=c<3.55?6*jnE((c-3.15)/.07):6*(1-jnE((c-3.55)/.12));   /* the slip: the body drops onto the gripping arm */
 y+=rise;
 /* the legs: the two climbing poses take turns, pull after pull (after the slip the turn starts over from the second pose) */
 const LA=J.LA,LB=J.LB,pl=k=>(k+(c>=3.55?1:0))%2?LB:LA,fl=Math.floor(li),fr=li-fl;let legs=fr>0?pl(fl).map((v,j)=>lerp(v,pl(fl+1)[j],fr)):pl(fl);
 if(c>=3.15&&c<3.67){const a=c-3.15,sw=.15*Math.sin(TAU*1.6*a)*Math.exp(-a*3),dg=[.15+sw,.25,.35-sw,.15];   /* both feet kicked free, swinging */
  legs=c<3.55?legs.map((v,j)=>lerp(v,dg[j],jnE(a/.07))):dg.map((v,j)=>lerp(v,LB[j],jnE((c-3.55)/.12)))}
 const l=jaKey(c,[[0,.06],[2.30,.06],[2.40,-.04],[2.55,-.04],[2.70,.15],[2.95,.15],[3.10,.06],[3.15,.06],[3.22,-.1],[3.55,-.1],[3.67,.06],[4.42,.06],[4.50,.1],[4.60,.1],[4.82,.3],[5.00,.55],[5.12,.15],[5.30,-.06],[5.65,0],[5.85,.1]]);
 if(c>=4.42)legs=jaKey(c,[[4.42,legs],[4.50,[.2,.4,-.1,.5]],[4.60,[.2,.4,-.1,.5]],[4.82,[-.6,1.2,.2,.5]],[5.00,[-1.3,2,.3,.6]],[5.12,[-.55,1.1,.3,.9]],[5.35,[0,0,0,0]]]);
 if(c>=4.60){x=jaKey(c,[[4.82,J.HX],[5.00,J.HX+6],[5.12,J.HX+20]]);y=jaKey(c,[[4.60,J.HY],[4.82,300],[5.00,296],[5.12,J.LS]])}
 y+=60*jnE((c-5.05)/.45);   /* the summit frame lifts */
 if(c>=5.70){x+=110*(c-5.70);legs=jaWalk(s.wt,1)}
 q.air=c<5.0;q.x=x;q.y=y;q.l=l;q.legs=legs;
 /* the hands: on their holds (world points scrolled by wy), then on the lip, then at the sides once standing */
 const hp=tr=>{const p=jaTrack(tr,c);return jaLoc(x,y,J.SC,l,[p[0],p[1]+wy])};
 let F=hp(s.hF),Bk=hp(s.hB);
 for(const tt of [1.74,1.86])F[0]-=4/J.SC*Math.max(0,1-Math.abs(c-(tt-.05))/.05);   /* tapping the piton home: the heel of the hand draws back and strikes */
 if(c>=3.15&&c<3.67){   /* the back hand is torn off its hold, windmills once and hangs, then swings up and grabs */
  const th0=2.36,u=jnE((c-3.15)/.4),th=th0+(TAU+PI-th0)*u,hang=[-3.9+13*Math.sin(th),-38.9-13*Math.cos(th)];
  Bk=c<3.55?hang:hang.map((v,j)=>lerp(v,Bk[j],jnE((c-3.55)/.12)))}
 if(c>=5.0){const u=jnE((c-5.0)/.12),walk=c>=5.7?Math.sin(s.wt):0;F=F.map((v,j)=>lerp(v,[4+2*walk,-23][j],u));Bk=Bk.map((v,j)=>lerp(v,[-4-4*walk,-24][j],u))}
 q.F=F;q.B=Bk;q.sp=c<5.0;return q}
jnDef('jaClimb',{pick:(f,t)=>t.goal==='rest'?0:t.goal==='climb'?60:t.th==='highsky'?1:0,dur:6.4,
 start(s){
  const c=s.th,J=JAC,fc=TH[s.from&&s.from.th]||c,snow=c.amb==='snow',R=c.mt[1],D=c.dirt,cl=c.cl||'#ffffff',SP=J.SP,HI=J.HI;
  Object.assign(s,{c:0,hd:0,shk:0,shv:0,pt:[],wt:0,peb:[],fe:null});
  /* the hands' holds (world points): the first holds, the reaches of the six pulls, the piton set by hand, the lip */
  s.hF=[[0,0,429,HI],[.68,.86,429,HI-2*SP,3.6],[1.44,1.54,423,J.BE-3*SP],[1.54,1.69,429,J.PS-3*SP],[2.05,2.23,429,HI-4*SP,3.6],[4.06,4.22,432,J.LIP-1,3.6],[4.82,5.0,455,J.LIP-1]];
  s.hB=[[0,0,427,HI+SP],[.30,.48,427,HI-SP,3.6],[1.06,1.24,427,HI-3*SP,3.6],[3.55,3.67,427,HI-4*SP+20],[3.70,3.86,427,HI-5*SP,3.6],[4.42,4.50,426,J.LIP-1],[4.82,5.0,450,J.LIP-1]];
  s.holds=[HI,HI+SP,HI-SP,HI-2*SP,HI-3*SP,HI-4*SP,HI-4*SP+20,HI-5*SP,HI+2*SP,HI+3*SP];
  /* pitons: three old ones below (clipped before the scene), the one he sets (t: driven in, k: clipped), an old one near the top */
  s.pit=[{y:J.BE+60},{y:J.BE+128},{y:J.BE+196},{y:J.PS-3*SP,t:1.74,k:1.96},{y:J.PS-3*SP-66}];
  s.foot=J.HY-10-4*SP;   /* the foothold that breaks under the front boot (world y) */
  /* the drop on the left: far ranges, the island just left behind far below, loose clouds, and a floor of cloud */
  s.far=jnLayer(s,'far',450,260,()=>{const q=jnR(5),hz=c.sky[2];
   g.fillStyle=mix(c.mt[0],hz,.45);g.beginPath();g.moveTo(0,260);for(let x=0;x<=450;x+=30)g.lineTo(x,70-Math.sin(x*.013)*30-q()*18);g.lineTo(450,260);g.closePath();g.fill();
   if(snow){g.fillStyle=hexA('#ffffff',.55);g.beginPath();for(let x=0;x<=450;x+=30)g.lineTo(x,74-Math.sin(x*.013)*30);g.lineTo(450,90);g.lineTo(0,90);g.closePath();g.fill()}
   g.fillStyle=mix(c.mt[1],hz,.3);g.beginPath();g.moveTo(0,260);for(let x=0;x<=450;x+=22)g.lineTo(x,125-Math.sin(x*.021+2)*22-q()*10);g.lineTo(450,260);g.closePath();g.fill()});
  s.isle=jnLayer(s,'isle',270,420,()=>{g.translate(5,0);jnIsle(250,150,11,1,fc)});
  s.cl=jnLayer(s,'cl',450,140,()=>{const q=jnR(7);for(let i=0;i<5;i++){const x=20+q()*410,y=30+q()*80,k=.6+q()*.5;cloud(x,y,k,cl,mix(cl,'#000000',.16))}});
  s.floor=jnLayer(s,'floor',450,110,()=>jnClouds(450,110,9,cl,mix(cl,'#000000',.12),5,1.1));
  /* the rock face: a tile that repeats every 420 down the screen. Its left edge (tile x 14) is the wall line */
  s.rock=jnLayer(s,'rock',384,420,()=>{const q=jnR(31),E=y=>14+Math.sin(y*TAU/420*3)*3+Math.sin(y*TAU/420*7+1)*2,wrap=fn=>{for(const oy of [-420,0,420]){g.save();g.translate(0,oy);fn();g.restore()}};
   g.beginPath();g.moveTo(E(0),0);for(let y=0;y<=420;y+=10)g.lineTo(E(y),y);g.lineTo(384,420);g.lineTo(384,0);g.closePath();
   g.fillStyle=lg(0,0,384,0,mix(R,'#ffffff',.08),mix(R,D[0],.3),mix(D[0],'#000000',.35));g.fill();g.save();g.clip();
   /* big facets of slightly different shade, so it reads as broken rock and not as a wall */
   const fac=[];for(let i=0;i<22;i++){const x=q()*384,y=q()*420,w=40+q()*80,h=30+q()*70,dk=q()<.55;fac.push([x,y,w,h,dk,q()*.4-.2])}
   wrap(()=>{for(const [x,y,w,h,dk,sk] of fac){g.fillStyle=dk?'rgba(0,0,0,.09)':'rgba(255,255,255,.07)';g.beginPath();g.moveTo(x,y);g.lineTo(x+w,y+h*sk);g.lineTo(x+w*.8,y+h);g.lineTo(x-w*.15,y+h*.8);g.closePath();g.fill()}});
   /* broken ledges: a lighter top, a shadow under, moss or snow on them */
   const led=[];for(let i=0;i<9;i++)led.push([30+q()*300,q()*420,40+q()*110]);
   wrap(()=>{for(const [x,y,w] of led){g.fillStyle=hexA(mix(R,'#ffffff',.45),.6);g.beginPath();g.moveTo(x,y);g.lineTo(x+w,y+2);g.lineTo(x+w-6,y+5);g.lineTo(x+4,y+5);g.closePath();g.fill();
    g.fillStyle='rgba(0,0,0,.28)';g.beginPath();g.moveTo(x+4,y+5);g.lineTo(x+w-6,y+5);g.lineTo(x+w-14,y+11);g.lineTo(x+10,y+10);g.closePath();g.fill();
    if(snow){g.fillStyle='#ffffff';g.beginPath();el(x+w*.5,y,w*.45,2.6);g.fill()}else if(c.leaf){g.fillStyle=hexA(c.gr[0],.7);for(let k=0;k<3;k++){g.beginPath();el(x+8+k*w*.3,y+1,6+k*2,2.4);g.fill()}}}});
   /* long fissures and short cracks */
   const fis=[];for(let i=0;i<7;i++){let x=40+q()*320,y=q()*420;const p=[[x,y]];for(let k=0;k<7;k++){x+=(q()-.5)*14;y+=14+q()*18;p.push([x,y])}fis.push(p)}
   const crk=[];for(let i=0;i<16;i++){let x=24+q()*350,y=q()*420;const p=[[x,y]];for(let k=0;k<3;k++){x+=(q()-.5)*16;y+=8+q()*12;p.push([x,y])}crk.push(p)}
   wrap(()=>{g.lineCap='round';g.strokeStyle=hexA(mix(D[1],'#000000',.3),.8);g.lineWidth=2.4;for(const p of fis){g.beginPath();p.forEach((v,j)=>g[j?'lineTo':'moveTo'](v[0],v[1]));g.stroke()}
    g.strokeStyle=hexA(mix(R,'#ffffff',.5),.35);g.lineWidth=1;for(const p of fis){g.beginPath();p.forEach((v,j)=>g[j?'lineTo':'moveTo'](v[0]+2,v[1]));g.stroke()}
    g.strokeStyle=hexA(D[1],.6);g.lineWidth=1.2;for(const p of crk){g.beginPath();p.forEach((v,j)=>g[j?'lineTo':'moveTo'](v[0],v[1]));g.stroke()}});
   rockTex(384,410,q);
   /* the face catches the light along its edge */
   g.fillStyle=hexA('#ffffff',.2);g.fillRect(8,0,9,420);g.fillStyle='rgba(0,0,0,.2)';g.fillRect(17,0,7,420);g.restore();
   g.strokeStyle=hexA(mix(R,'#000000',.45),.9);g.lineWidth=1.6;g.beginPath();g.moveTo(E(0),0);for(let y=0;y<=420;y+=10)g.lineTo(E(y),y);g.stroke()});
  /* the top: the lip (y 140 in this picture), its grass cap overhanging the wall, the plateau, and (climb islands) the far peak where
     the beacon of the island ahead stands */
  s.top=jnLayer(s,'top',400,180,()=>{const q=jnR(41),gr=c.gr,Y=140;
   if(s.to.goal==='climb'){g.fillStyle=mix(c.mt[1],c.sky[2],.45);g.beginPath();g.moveTo(150,Y);g.lineTo(230,96);g.lineTo(262,78);g.lineTo(284,66);g.lineTo(306,82);g.lineTo(340,100);g.lineTo(400,Y);g.closePath();g.fill();
    g.fillStyle=hexA('#ffffff',snow?.7:.22);g.beginPath();g.moveTo(258,80);g.lineTo(284,66);g.lineTo(302,79);g.lineTo(290,76);g.lineTo(280,82);g.closePath();g.fill()}
   g.fillStyle=lg(0,Y,0,180,mix(R,'#000000',.1),mix(R,D[0],.4));g.fillRect(14,Y,386,40);
   g.fillStyle='rgba(0,0,0,.28)';g.fillRect(14,Y+7,386,9);
   /* roots and grass hanging over the edge */
   g.strokeStyle=mix(c.trunk||D[1],'#000000',.2);g.lineWidth=1.4;for(let i=0;i<8;i++){const x=6+q()*70,l=8+q()*24;g.beginPath();g.moveTo(x,Y+5);g.quadraticCurveTo(x-4+q()*8,Y+5+l*.6,x-3+q()*6,Y+5+l);g.stroke()}
   g.fillStyle=gr[0];g.beginPath();g.moveTo(2,Y-3);g.lineTo(400,Y-3);g.lineTo(400,Y+8);for(let x=400;x>=2;x-=10)g.quadraticCurveTo(x-5,Y+13+q()*5,x-10,Y+7);g.closePath();g.fill();
   g.fillStyle=gr[1];g.fillRect(2,Y-4,398,7);g.fillStyle=gr[2];g.fillRect(2,Y-4,398,2.5);
   g.fillStyle=gr[1];for(let x=2;x<400;x+=4){const h=3+q()*7;g.beginPath();g.moveTo(x,Y-3);g.lineTo(x+1.5,Y-3-h);g.lineTo(x+3.4,Y-3);g.fill()}
   for(let i=0;i<6;i++){const x=70+q()*310,w=5+q()*8;g.fillStyle=mix(R,'#ffffff',.15);g.beginPath();el(x,Y-4,w,3+q()*3);g.fill();g.fillStyle='rgba(255,255,255,.25)';g.beginPath();el(x-w*.3,Y-6,w*.4,1.2);g.fill()}
   if(c.fl){const fcl=['#ffffff','#ffe14a','#ff8ab0'];for(let i=0;i<12;i++){g.fillStyle=fcl[i%3];circ(20+q()*370,Y-6-q()*4,1.8);g.fill()}}});
  /* pebbles that fall when the foothold breaks: 6 small and one rock */
  for(let i=0;i<7;i++)s.peb.push({x:426+rnd()*8,y:0,vx:8+rnd()*20,vy:-40-rnd()*50,b:0,s:i<6?2.6+rnd()*1.8:6,c:i%2?D[0]:mix(R,'#000000',.25)})},
 step(s,dt){
  jaClock(s,dt);const c=s.c,J=JAC,D=s.th.dirt;
  jaAt(s,'wd',0,'jn_climb_wind',{v:.7});jaAt(s,'wd2',3,'jn_climb_wind',{v:.55});
  /* a grip at the end of every reach, with a little dust falling from the new hold */
  J.PU.forEach(([t,d],i)=>{if(jaAt(s,'g'+i,t+jaRc(d),'jn_climb_grip',{p:i%2?1.08:1})){const p=jaTrack(i%2?s.hF:s.hB,c+.01),wy=jaWy(c);for(let k=0;k<2;k++)jaPart(s,{x:p[0]-2+rnd()*4,y:p[1]+wy+3,vx:(rnd()-.5)*12,vy:10,gv:300,l:1,s:2,c:D[0]})}});
  for(const [k,tt] of [['t1',1.74],['t2',1.86]])if(jaAt(s,k,tt,'jn_climb_tink')){const y=J.PS-3*J.SP+jaWy(c);s.gl=[426,J.PS-3*J.SP,c,3];for(let i=0;i<4;i++)jaPart(s,{x:426,y,vx:-40-rnd()*80,vy:-60+rnd()*80,gv:200,l:.3,s:1.6,c:'#e8ecf4'})}
  jaAt(s,'clip',1.96,'jn_climb_clip');
  jaAt(s,'cry',2.35,'jn_eagle_cry');jaAt(s,'wh',2.80,'jn_eagle_whoosh');
  if(jaAt(s,'fe',2.85)){const e=jaEagleAt(2.85);s.fe={x:e[0],y:e[1],t:2.85}}
  jaAt(s,'crk',3.05,'jn_climb_crack');
  if(jaAt(s,'slip',3.15,'jn_climb_slip')){s.hd=.08;jaShk(s,4,.3);const y=s.foot+jaWy(c);s.gl=[426,J.PS-3*J.SP,c,4.5];
   for(const p of s.peb){p.y=y+rnd()*4;p.t=c}for(let i=0;i<5;i++)jaPart(s,{x:428,y,vx:-20-rnd()*60,vy:-30+rnd()*40,gv:400,l:.7,s:2.4,c:D[0]})}
  jaAt(s,'rope',3.17,'jn_climb_rope');jaAt(s,'peb',3.20,'jn_climb_pebbles');
  jaAt(s,'g5',3.55,'jn_climb_grip',{p:.9});jaAt(s,'gr',4.06,'jn_climb_grunt');
  if(jaAt(s,'slap',4.42,'jn_climb_slap'))for(let i=0;i<4;i++)jaPart(s,{x:424+rnd()*12,y:J.LS-3,vx:(rnd()-.5)*70,vy:-50-rnd()*50,gv:300,l:.8,s:2,c:s.th.gr[1]});
  jaAt(s,'hv',4.60,'jn_climb_heave');
  if(jaAt(s,'top',5.05,'jn_climb_top'))for(let i=0;i<6;i++)jaPart(s,{k:'puff',x:J.HX+10+rnd()*20,y:J.LS,vx:(rnd()-.5)*60,vy:-8-rnd()*10,dr:.2,l:.6,s:2.5,gr:1.5,a:.6,c:s.th.gr[1]});
  if(c>=5.70){s.wt+=5.1*dt;jnStepSfx(s,s.wt,'jn_climb_step')}
  if(s.hd>0)return;
  /* pebbles: fall along the wall, bounce off it once, then tumble away into the drop */
  for(const p of s.peb){if(p.t===undefined)continue;p.vy+=620*dt;p.x+=p.vx*dt;p.y+=p.vy*dt;if(!p.b&&c-p.t>.2){p.b=1;p.vx=-40-rnd()*50;p.vy*=.5}}
  jaTick(s,dt,0)},
 draw(s){
  const c=s.c,J=JAC,th0=s.th,q=jaCq(s,c),wy=q.wy,lipY=J.LIP+wy,ORB=th0.orb;
  if(s.shk>0){g.fillStyle=th0.sky[1];g.fillRect(0,0,W,H);g.translate((rnd()-.5)*2*s.shk,(rnd()-.5)*2*s.shk)}
  jnSky(s);
  blit(s.far,0,240+wy*.15);blit(s.isle,25,250+wy*.3);
  for(const o of [70,-250]){const y=((o+wy*.5+250)%640+640)%640-250;blit(s.cl,0,y)}
  blit(s.floor,0,372+wy*.6);
  /* the sun (the storm's cloud break) glows up behind the top as he nears it */
  const ga=.45*jnE((c-4.10)/.5);if(ga>0){if(ORB)halo(452,lipY-42,110,ORB,ga);else{halo(452,lipY-42,110,'#ffffff',ga);pillar(470,lipY,60,260,'#ffffff',ga*.6)}}
  for(let y=lipY;y<H;y+=420)blit(s.rock,J.WX-14,y);
  blit(s.top,J.WX-14,lipY-140);
  if(c>=5.30&&s.to.goal==='climb'){const a=jnE((c-5.30)/.4);pillar(700,lipY-70,24,220,'#ffdc78',.35*a);halo(700,lipY-72,26,'#ffdc78',.8*a)}
  /* the holds: small knobs of rock where the hands grip; the foothold that breaks, its crack growing */
  g.fillStyle=mix(th0.mt[1],'#ffffff',.22);for(const h of s.holds){const y=h+wy;if(y>lipY+6&&y<H){g.beginPath();g.moveTo(J.WX+1,y-3);g.lineTo(J.WX-4,y+1);g.lineTo(J.WX+1,y+4);g.fill()}}
  if(c<3.15){const y=s.foot+wy;g.fillStyle=mix(th0.mt[1],'#ffffff',.18);g.beginPath();g.moveTo(J.WX+1,y-3);g.lineTo(J.WX-8,y);g.lineTo(J.WX-6,y+4);g.lineTo(J.WX+1,y+5);g.closePath();g.fill();
   g.fillStyle='rgba(0,0,0,.3)';g.fillRect(J.WX-6,y+4,7,2);
   const k=clamp((c-3.05)/.1,0,1);if(k>0){g.strokeStyle='#1a1418';g.lineWidth=1.3;g.beginPath();g.moveTo(J.WX-7,y+1);g.lineTo(J.WX-7+8*k,y+1+2.5*k*Math.sin(k*9));g.stroke()}}
  jaRope(s,q,c,wy,lipY);
  /* the eagle's shadow slides over the rock */
  const e=jaEagleAt(c);if(e&&e[0]>330){g.fillStyle='rgba(0,0,0,.15)';g.beginPath();el(J.WX+12+(e[0]-330)*.6,e[1]+20,24,5);g.fill()}
  jaStow(q.x,q.y,J.SC,q.l,0);
  jaCape(q.x,q.y,J.SC,q.l,c>2.70&&c<3.0?.35*Math.sin(PI*(c-2.70)/.3):c>5.3?.3:0,s.t);
  const cl=c>2.70&&c<3.0?500*Math.sin(PI*(c-2.70)/.3):0;   /* the eagle's wind lifts the cape */
  jaHero(q.x,q.y,J.SC,{air:q.air?1:0,legs:q.legs,lean:q.l,hand:q.F,back:q.B,nw:1,sp:q.sp?1:0},{vy:cl});
  jaStow(q.x,q.y,J.SC,q.l,1);
  /* the piton carried in the hand before it is set */
  if(c>=1.54&&c<1.74){const p=jaScr(q.x,q.y,J.SC,q.l,q.F[0],q.F[1]);jaPiton(p[0]+2,p[1]-1,0)}
  if(e)jaEagle(e[0],e[1],e[2],e[3]);
  /* the feather zigzags down; pebbles bounce away and shrink into the drop */
  if(s.fe){const a=c-s.fe.t,x=s.fe.x+Math.sin(a*2.6)*18-a*4,y=s.fe.y+a*30,r=Math.cos(a*2.6)*.9;g.save();g.translate(x,y);g.rotate(r);g.scale(1.4,1.4);g.fillStyle='#f4efe6';g.beginPath();el(-1.6,0,3.4,2);g.fill();g.fillStyle='#6a4428';g.beginPath();el(2.4,0,2.6,1.6);g.fill();g.strokeStyle='#3a2414';g.lineWidth=.6;g.beginPath();g.moveTo(-5,0);g.lineTo(5,0);g.stroke();g.restore()}
  for(const p of s.peb){if(p.t===undefined||p.y>H+10)continue;const z=p.s*lerp(1,.6,clamp((c-p.t)/.8,0,1));g.fillStyle=p.c;g.beginPath();el(p.x,p.y,z,z*.8);g.fill()}
  jaParts(s);
  /* glints: on the piton as it is tapped home and as the rope catches, and on the two pitons below once he is at the top */
  if(s.gl&&c-s.gl[2]<.2){const u=1-(c-s.gl[2])/.2,y=s.gl[1]+wy+1;g.fillStyle='#ffffff';g.globalAlpha=u;star4(s.gl[0],y,s.gl[3]*(.6+u),c*3);g.globalAlpha=1;if(s.gl[3]>3)halo(s.gl[0],y,12,'#ffffff',u)}
  for(const [t0,i] of [[4.75,4],[4.90,3]]){const u=1-Math.abs(c-t0)/.12;if(u>0){const y=s.pit[i].y+wy;g.fillStyle='#ffffff';g.globalAlpha=u;star4(425,y+1,5*u+1,c*4);g.globalAlpha=1}}
  jnAmb(0)}});
/* where the eagle is at time c: [x,y,heading,flap] or null. It glides in across the open sky, banks at the wall and soars straight up past
   the hero's helmet with two wing beats */
function jaEagleAt(c){
 const u=(c-2.30)/.8;if(u<0||u>1)return null;
 const P0=[-40,150],P1=[300,340],P2=[410,320],P3=[400,-60],b=(i,v)=>{const w=1-v;return w*w*w*P0[i]+3*w*w*v*P1[i]+3*w*v*v*P2[i]+v*v*v*P3[i]};
 const v=jnE(u)*.35+u*.65,x=b(0,v),y=b(1,v),dx=b(0,v+.01)-x,dy=b(1,v+.01)-y;
 return[x,y,Math.atan2(dy,dx),v>.55?Math.sin((v-.55)/.45*TAU*2)*.6:.1]}
/* the eagle: body 14 x 5 (scale 1.2), white head, hooked yellow beak, a fan of three tail feathers, two wings of three segments with
   finger feathers at the tips. ang: heading; fl: the wing beat */
function jaEagle(x,y,ang,fl){
 g.save();g.translate(x,y);g.rotate(ang);g.scale(2,Math.cos(ang)<-.2?-2:2);g.lineCap='round';g.lineJoin='round';
 const a0=lerp(.9,-1.8,(fl+.6)/1.2);   /* the wing's angle: raised at fl .6, lowered at -.6, spread a little up while gliding */
 const wing=(an,L,col)=>{let px=0,py=0;const sg=[];for(let i=0;i<3;i++){px+=Math.cos(an)*L;py+=Math.sin(an)*L;sg.push([px,py]);an-=.2}
  const tp=sg[2];g.fillStyle=col;g.beginPath();g.moveTo(6,0);g.lineTo(sg[0][0]+2,sg[0][1]);g.lineTo(sg[1][0]+1,sg[1][1]);g.lineTo(tp[0],tp[1]);g.lineTo(sg[1][0]-6,sg[1][1]*.9);g.lineTo(sg[0][0]-7,sg[0][1]*.8);g.lineTo(-6,0);g.closePath();g.fill();
  g.strokeStyle=col;g.lineWidth=1.4;for(let k=0;k<3;k++){const fa=an-.25-k*.35;g.beginPath();g.moveTo(tp[0]-k*1.6,tp[1]);g.lineTo(tp[0]-k*1.6+Math.cos(fa)*4.5,tp[1]+Math.sin(fa)*4.5);g.stroke()}};
 wing(a0-.35,6,'#2e1c10');   /* the far wing */
 g.fillStyle='#4a2e1c';g.beginPath();g.moveTo(-12,0);g.lineTo(-20,-3.6);g.lineTo(-21.5,0);g.lineTo(-20,3.6);g.closePath();g.fill();
 g.strokeStyle='#2e1c10';g.lineWidth=.8;g.beginPath();g.moveTo(-13,0);g.lineTo(-21,-2);g.moveTo(-13,0);g.lineTo(-21,2);g.stroke();
 g.beginPath();el(0,0,14,5);g.fill();
 g.fillStyle='#f4efe6';circ(12.5,-.6,3.5);g.fill();
 g.fillStyle='#ffd040';g.beginPath();g.moveTo(15.2,-1.8);g.lineTo(19.6,-.6);g.lineTo(18.2,.6);g.lineTo(16.4,1.6);g.closePath();g.fill();
 g.fillStyle='#1a1008';g.fillRect(13.2,-2.1,1.4,1.4);
 wing(a0,7.3,'#5a3a22');   /* the near wing */
 g.restore()}
/* a piton: a grey wedge driven into the wall with a ring */
function jaPiton(x,y,out){g.save();g.translate(x+6,y);g.scale(1.6,1.6);g.translate(-x-6,-y);g.fillStyle='#98a0b2';g.beginPath();g.moveTo(x+6+out,y-1.5);g.lineTo(x-out*.3,y-1);g.lineTo(x-out*.3,y+1.6);g.lineTo(x+6+out,y+1.5);g.closePath();g.fill();
 g.strokeStyle='#5a6070';g.lineWidth=1.2;circ(x-out*.3-1.5,y+2.4,2.5);g.stroke();g.fillStyle='rgba(255,255,255,.5)';g.fillRect(x,y-1.2,6+out,.8);g.restore()}
/* the rope: from the belt to the last piton passed, then piton to piton (each sagging 6 out from the wall) and off the bottom of the screen.
   Taut (a straight line) while the slip hangs on it; once the hero is up, it runs over the lip */
function jaRope(s,q,c,wy,lipY){
 const J=JAC,b=jaScr(q.x,q.y,J.SC,q.l,0,-24),pts=[b];
 for(const p of s.pit){if(p.t!==undefined&&c<p.t)continue;jaPiton(J.WX-6,p.y+wy,p.t!==undefined&&c<1.86?3:0)}
 if(c>=5.0)pts.push([J.WX-6,lipY+2]);
 const live=s.pit.filter(p=>(p.k===undefined||c>=p.k)&&p.y+wy>pts[pts.length-1][1]+3).sort((a,b)=>a.y-b.y);
 for(const p of live)pts.push([J.WX-7.5,p.y+wy+4]);pts.push([J.WX-4,Math.max(H+30,pts[pts.length-1][1]+40)]);
 const taut=c>=3.15&&c<3.55,wob=c>=1.96&&c<2.6?6*Math.exp(-(c-1.96)*7)*Math.sin((c-1.96)*30):0;
 for(const [col,wd,oy] of [['#6a4a26',2.6,.8],['#c9a46b',1.6,0]]){g.strokeStyle=col;g.lineWidth=wd;g.lineCap='round';g.beginPath();g.moveTo(pts[0][0],pts[0][1]+oy);
  for(let i=1;i<pts.length;i++){const a=pts[i-1],z=pts[i],first=i===1;
   if(first&&taut)g.lineTo(z[0],z[1]+oy);
   else g.quadraticCurveTo((a[0]+z[0])/2-(first?10+wob:6),(a[1]+z[1])/2+(first?8:0)+oy,z[0],z[1]+oy)}
  g.stroke()}}
sfxDef({
 jn_climb_wind:{w:'the mountain climb: a high, thin mountain wind',vr:[0,5],L:[{noise:'pink',bp:[800,1300,900],q:2,trem:[.7,.4],a:.6,h:1,d:3,c:1.3,v:.6},{noise:'white',bp:[1900,2500,2000],q:7,a:.9,d:2.8,c:1.2,v:.35}]},
 jn_climb_grip:{w:'the mountain climb: a palm closes on rock, with grit',vr:[2,15],L:[{noise:'pink',bp:1200,q:1.2,a:.002,d:.07,c:3,v:.6},{noise:'white',bp:3500,q:1,t:.01,d:.04,c:2,n:3,s:.016,fa:.6,v:.3},{tone:'sine',f:[180,120],d:.04,v:.2}]},
 jn_climb_tink:{w:'the mountain climb: the piton tapped home, a bright metal tap',L:[{ring:'metal',f:2100,a:.001,d:.3,v:.3},{noise:'white',hp:5000,d:.02,v:.22}]},
 jn_climb_clip:{w:'the mountain climb: the rope clipped in, a carabiner snick',L:[{noise:'white',bp:6000,q:2,d:.02,v:.4},{ring:'metal',f:3200,d:.08,c:4,v:.3},{ring:'metal',f:2600,t:.05,d:.12,v:.28}]},
 jn_eagle_cry:{w:'the mountain climb: an eagle screeches, a little distant',rv:.4,L:[{tone:'saw',f:[2200,2900,1700],lp:4000,vib:[18,1.2],a:.03,d:.55,c:1.5,v:.2},{tone:'sine',f:[2600,3300,2000],vib:[18,1],t:.02,d:.5,v:.14}]},
 jn_eagle_whoosh:{w:'the mountain climb: big wings beat past close by',L:[{noise:'pink',bp:[400,1300,500],q:1.2,trem:[7,.7],a:.08,d:.6,c:1.3,v:.7},{noise:'white',bp:[900,2400,800],q:1.5,a:.1,d:.5,v:.3}]},
 jn_climb_crack:{w:'the mountain climb: the foothold cracks, dry stone',L:[{noise:'white',bp:2500,q:1.5,d:.03,n:4,s:.035,fa:.8,v:.55},{ring:'wood',f:900,n:3,s:.04,ps:[0,-3,2],d:.06,v:.3},{noise:'brown',lp:600,d:.15,v:.4}]},
 jn_climb_slip:{w:'the mountain climb: the slip, a boot scraping and a gasp',L:[{noise:'pink',bp:[1500,700],q:1.2,d:.25,c:1.5,v:.65,x:.2},{noise:'white',bp:[1200,2200],q:3,t:.05,a:.03,d:.2,c:1.5,v:.3},{tone:'saw',f:[420,560],lp:1500,t:.05,d:.15,v:.1}]},
 jn_climb_rope:{w:'the mountain climb: the rope snaps taut, a deep thrum',L:[{tone:'tri',f:[110,98],vib:[9,.4],a:.003,d:.6,c:2,v:.55},{tone:'sine',f:220,d:.4,v:.22},{noise:'pink',lp:800,d:.04,v:.35}]},
 jn_climb_pebbles:{w:'the mountain climb: pebbles clatter away below, fading',L:[{ring:'wood',f:1300,n:10,s:.09,fa:.8,ps:[0,-3,4,-1,2,-5,3,-2,1,-4],d:.05,v:.35},{noise:'white',bp:3000,q:1,n:10,s:.09,fa:.8,d:.03,v:.35},{noise:'brown',lp:400,d:1.2,c:1.2,v:.2}]},
 jn_climb_grunt:{w:'the mountain climb: a short breath of effort',L:[{noise:'pink',bp:[700,500],q:2,a:.02,d:.18,c:2,v:.6},{tone:'saw',f:[150,120],lp:900,a:.02,d:.14,v:.16}]},
 jn_climb_slap:{w:'the mountain climb: both palms land on the turf at the top',L:[{noise:'pink',lp:1800,d:.05,c:3,n:2,s:.04,fa:.8,v:.65},{tone:'sine',f:[150,90],d:.06,v:.3}]},
 jn_climb_heave:{w:'the mountain climb: the heave over the top, cloth scraping',L:[{noise:'pink',bp:[500,800],q:1.5,a:.06,d:.4,c:1.5,v:.55},{noise:'white',bp:[2000,3500],q:2,trem:[18,.5],t:.05,d:.3,v:.25},{tone:'saw',f:[130,170],lp:800,a:.05,d:.3,v:.14}]},
 jn_climb_top:{w:'the mountain climb: on top, a big exhale as the wind opens up',L:[{noise:'pink',bp:[900,500],q:1.2,a:.05,d:.6,c:1.6,v:.55},{noise:'white',bp:[600,1600],q:1,a:.4,d:1.8,c:1.3,v:.35}]},
 jn_climb_step:{w:'the mountain climb: a soft step on the grass at the top',vr:[1.5,20],L:[{noise:'pink',lp:[900,300],a:.002,d:.07,v:.5},{noise:'white',hp:3000,d:.03,v:.1}]}});

/* ---- the snow pass: a knee-deep trudge through a snowfield; a blizzard gust hits, the hero braces behind his planted weapon in a white
   wall of snow while his footprints fill in behind; then a laden bough dumps its snow on his head, a long sigh, a shake-off, and on he goes.
   For snow islands. Screen units; the hero's world x is hx, the camera's cx; the snow's surface is at GY
   and his feet at GY+12: the snow band drawn after him hides his boots and shins ---- */
const JAS={GY:350,SK:12,SC:1.3,PX:395};   /* PX: the world x of the big pine he stops under */
const jaSx=c=>c<2.2?230+55*c:c<4.7?351-6*jnE((c-2.2)/.2):345+75*(c-4.7)-30*(1-jnE((c-4.7)/.4))*Math.min(1,(c-4.7)/.4);
const jaScx=c=>c<2.2?30*c:c<4.7?66:66+45*(c-4.7)-22*(1-jnE((c-4.7)/.4))*Math.min(1,(c-4.7)/.4);
/* the snow pass's white wall: the share of the screen it covers from the right (in) and how far it has slid off to the left (out) */
const jaWall=c=>[jnE((c-2.2)/.4),jnE((c-3.3)/.4)];
jnDef('jaSnow',{pick:(f,t)=>t.goal==='rest'?0:t.th==='snow'?5:0,dur:6.2,
 start(s){
  const c=s.th,J=JAS,GY=J.GY,r=jnR(Math.floor(s.rd*1e5)+3);
  /* snow colours on any theme: the snow theme's own, others pushed towards white */
  const SN=[mix(c.gr[0],'#b8cce0',.6),mix(c.gr[1],'#dcecf8',.75),'#ffffff'],LF=[mix(c.leaf?c.leaf[0]:'#2a5a4a','#1a3a34',.2),c.leaf?c.leaf[1]:'#3f7a64','#f4f8ff'],TR=c.trunk||'#4a3a30',haze=c.sky[2];
  const tp=Object.assign({},c,{pine:1,leaf:LF,trunk:TR});
  Object.assign(s,{c:0,hd:0,shk:0,shv:0,pt:[],wt:0,pn:-1,pr:[],fk:[],sk:[],hat:0,SN,z:1});
  /* far: snowy peaks */
  s.pk=jnLayer(s,'pk',1000,230,()=>{const q=jnR(5);
   for(const [col,b,a,st] of [[mix(c.mt[0],haze,.35),90,60,44],[mix(c.mt[1],haze,.2),140,40,30]]){g.fillStyle=col;g.beginPath();g.moveTo(0,230);const pts=[];for(let x=0;x<=1000;x+=st){const y=b-Math.abs(Math.sin(x*.009+a))*a-q()*14;pts.push([x,y]);g.lineTo(x,y)}g.lineTo(1000,230);g.closePath();g.fill();
    g.fillStyle=hexA('#ffffff',.75);g.beginPath();pts.forEach((p,i)=>{if(i&&p[1]<b-a*.5){g.moveTo(p[0]-st*.5,p[1]+12);g.lineTo(p[0],p[1]);g.lineTo(p[0]+st*.5,p[1]+12);g.lineTo(p[0],p[1]+7)}});g.fill()}});
  /* the pine row, hazy, then rolling drifts */
  s.pr2=jnLayer(s,'prow',1100,200,()=>{const t0=th;th=tp;try{const q=jnR(8);for(let i=0;i<16;i++){const x=(i+.2+q()*.6)*1100/16,sc=.55+q()*.35;for(const ox of [-1100,0,1100]){g.save();g.translate(0,190);tree(x+ox,sc,jnR(30+i));g.restore()}}}finally{th=t0}
   g.globalCompositeOperation='source-atop';g.fillStyle=hexA(haze,.45);g.fillRect(0,0,1100,200)});
  s.dr=jnLayer(s,'dr',1200,90,()=>{g.fillStyle=lg(0,0,0,90,SN[2],SN[1]);g.beginPath();g.moveTo(0,90);for(let x=0;x<=1200;x+=20)g.lineTo(x,30-Math.sin(x*TAU/600)*10-Math.sin(x*TAU/300+1)*6);g.lineTo(1200,90);g.closePath();g.fill();
   g.fillStyle=hexA(SN[0],.35);g.beginPath();for(let x=0;x<=1200;x+=20)g.lineTo(x,46-Math.sin(x*TAU/600)*8);g.lineTo(1200,90);g.lineTo(0,90);g.closePath();g.fill()});
  /* the big pine, its trunk and lower tiers (the bough that dumps its snow is drawn live) */
  s.pine=jnLayer(s,'pine',170,300,()=>{const x=85,B=296;g.fillStyle=lg(x-8,0,x+8,0,mix(TR,'#000000',.2),TR);g.fillRect(x-7,B-150,14,152);
   for(let i=0;i<5;i++){const y0=B-110-i*40,w=62-i*10;g.fillStyle=i%2?LF[0]:LF[1];g.beginPath();g.moveTo(x-w,y0);g.lineTo(x,y0-62);g.lineTo(x+w,y0);g.closePath();g.fill();
    g.fillStyle='#ffffff';g.beginPath();g.moveTo(x-w*.8,y0-8);g.quadraticCurveTo(x-w*.3,y0-34,x,y0-62);g.quadraticCurveTo(x+w*.2,y0-38,x+w*.7,y0-10);g.quadraticCurveTo(x+w*.1,y0-22,x-w*.8,y0-8);g.fill()}
   g.fillStyle='#ffffff';g.beginPath();el(x,B,40,7);g.fill()});
  /* the snow band in front of the hero (surface at y 4 of it) and the near drifts */
  s.band=jnLayer(s,'band',1200,112,()=>{const q=jnR(13);g.fillStyle=lg(0,0,0,112,SN[2],SN[1],SN[0]);g.beginPath();g.moveTo(0,112);for(let x=0;x<=1200;x+=12)g.lineTo(x,4-Math.max(0,Math.sin(x*TAU/240))*3-q()*1.5);g.lineTo(1200,112);g.closePath();g.fill();
   g.fillStyle=hexA(SN[0],.25);for(let i=0;i<30;i++){g.beginPath();el(q()*1200,20+q()*80,20+q()*40,3+q()*3);g.fill()}
   g.fillStyle='#ffffff';for(let i=0;i<90;i++){const x=q()*1200,y=8+q()*90;g.globalAlpha=.4+q()*.6;g.fillRect(x,y,1.4,1.4)}g.globalAlpha=1});
  s.near=jnLayer(s,'near',1300,60,()=>{const q=jnR(17);g.fillStyle=SN[1];g.beginPath();g.moveTo(0,60);for(let x=0;x<=1300;x+=26)g.lineTo(x,22-Math.max(0,Math.sin(x*TAU/650+q()*.3))*20);g.lineTo(1300,60);g.closePath();g.fill();
   g.fillStyle='#ffffff';g.beginPath();for(let x=0;x<=1300;x+=26)g.lineTo(x,24-Math.max(0,Math.sin(x*TAU/650))*20);g.lineTo(1300,30);g.lineTo(0,30);g.closePath();g.fill()});
  for(let i=0;i<60;i++)s.fk.push({x:rnd()*W,y:rnd()*H,vy:30+rnd()*40,s:1.4+rnd()*1.8,p:rnd()*6});
  for(let i=0;i<30;i++)s.sk.push({x:rnd()*W,y:40+rnd()*(H-60),l:10+rnd()*30})},
 step(s,dt){
  const J=JAS;jaClock(s,dt);const c=s.c,x0=s.hx===undefined?jaSx(c):s.hx;s.hx=jaSx(c);const cx=jaScx(c),dcx=cx-(s.cx===undefined?cx:s.cx);s.cx=cx;
  jaAt(s,'wd',0,'jn_snow_wind',{v:.6});jaAt(s,'wd2',3.1,'jn_snow_wind',{v:.5});
  /* trudging: a deep crunch, a print and (every second step) a staff hole and a puff of breath at each plant */
  const walk=c<2.2||c>=4.7;if(walk&&s.hd<=0){s.wt+=(c<2.2?4.1:4.6)*dt;const n=Math.floor(s.wt/PI);if(n!==s.pn){if(s.pn>=0){sfx('jn_snow_step',{v:.4});
   s.pr.push({x:s.hx+(n%2?7:-3),t:c,k:0});if(n%2&&P.w!==3)s.pr.push({x:s.hx+30,t:c,k:1});if(n%2)jaBreath(s,4,0)}s.pn=n}}
  /* the wind: flakes driven harder as the gust rises, roars and falls away */
  const wv=c<1.8?-20:c<2.2?lerp(-20,-380,jnE((c-1.8)/.4)):c<3.3?-500:c<3.9?lerp(-500,-20,jnE((c-3.3)/.6)):-20;s.wv=wv;
  if(s.hd<=0)for(const f of s.fk){f.x+=(wv+Math.sin(s.t*2+f.p)*12)*dt-dcx;f.y+=f.vy*dt*(wv<-200?.5:1);if(f.x<-10)f.x+=W+20;if(f.x>W+10)f.x-=W+20;if(f.y>H+6){f.y=-6;f.x=rnd()*W}}
  jaAt(s,'rise',1.8,'jn_snow_gust_rise');
  if(jaAt(s,'gust',2.2,'jn_snow_gust')){s.hd=.06;jaShk(s,3,.3);const f=s.hx-cx;for(let i=0;i<8;i++)jaPart(s,{k:'puff',x:f+rnd()*10,y:J.GY,vx:-120-rnd()*160,vy:-30-rnd()*40,dr:.15,l:.6,s:3,gr:1.4,a:.8,c:'#ffffff',w:1})}
  if(c>2.3&&c<3.3&&jaAt(s,'b'+Math.floor(c*2.5)))jaBreath(s,3,1);
  jaAt(s,'br',2.8,'jn_snow_breath');jaAt(s,'gf',3.3,'jn_snow_gust_fade');
  if(jaAt(s,'pull',3.4,'jn_snow_pull')){const f=s.hx-cx+26;for(let i=0;i<5;i++)jaPart(s,{k:'puff',x:f+rnd()*8,y:J.GY-2,vx:(rnd()-.5)*40,vy:-20-rnd()*30,dr:.2,l:.5,s:2.5,a:.8,c:'#ffffff',w:1})}
  if(jaAt(s,'flump',3.55,'jn_snow_flump'))s.dump=c;
  if(s.dump&&s.hat===0&&c>=s.dump+.12){s.hat=1;const h=jaSnowHead(s,c);for(let i=0;i<8;i++)jaPart(s,{x:h[0]+(rnd()-.5)*20,y:h[1]-4,vx:(rnd()-.5)*90,vy:-40-rnd()*60,gv:260,l:.5,s:2.2,c:'#ffffff',w:1});
   for(let i=0;i<3;i++)jaPart(s,{x:h[0]-8-i*3,y:h[1]+14+i*6,vx:-6,vy:16,gv:40,l:.8,s:1.8,c:'#ffffff',w:1})}
  if(jaAt(s,'sigh',3.95,'jn_snow_sigh'))jaBreath(s,5,2);
  if(jaAt(s,'shake',4.25,'jn_snow_shake')){s.hat=2;const h=jaSnowHead(s,c);for(let i=0;i<14;i++)jaPart(s,{x:h[0]+(rnd()-.5)*16,y:h[1]-4,vx:(rnd()-.5)*220,vy:-60-rnd()*120,gv:420,l:.7,s:2.4,c:'#ffffff',w:1});
   for(let i=0;i<6;i++)jaPart(s,{x:h[0]-14-rnd()*12,y:h[1]+20+rnd()*20,vx:-60-rnd()*80,vy:-30-rnd()*50,gv:420,l:.6,s:2,c:'#ffffff',w:1})}
  if(s.hd<=0)jaTick(s,dt,dcx);
  if(s.pr.length>40)s.pr.splice(0,s.pr.length-40)},
 draw(s){
  const J=JAS,c=s.c,th0=s.th,GY=J.GY,cx=jaScx(c),hx=jaSx(c),q=jaSnowQ(s,c),SN=s.SN,[wi,wo]=jaWall(c);
  if(s.shk>0){g.fillStyle=th0.sky[2];g.fillRect(0,0,W,H);g.translate((rnd()-.5)*2*s.shk,(rnd()-.5)*2*s.shk)}
  /* the camera leans in on his face under the snow hat, then back */
  const z=1+.15*jnE((c-3.6)/.3)*(1-jnE((c-4.0)/.6));if(z>1.001){const h=jaSnowHead(s,c);g.translate(h[0],h[1]);g.scale(z,z);g.translate(-h[0],-h[1])}
  jnSky(s);jnTile(s.pk,-cx*.15,130);
  const hz=c<2.2?.35*jnE((c-1.8)/.4):.35*(1-jnE((c-3.3)/.5));if(hz>0){g.fillStyle=hexA('#ffffff',hz);g.fillRect(-20,0,W+40,330)}
  jnTile(s.pr2,-cx*.5,150);jnTile(s.dr,-cx*.7,292);
  if(c>=4.7){const a=jnE((c-4.7)/.4);halo(700-(cx-66)*.15,258,6*a+4,th0.glow||'#ffd27a',.9*a);halo(700-(cx-66)*.15,258,26,th0.glow||'#ffd27a',.35*a)}
  const px=J.PX-cx;blit(s.pine,px-85,GY-296);jaBough(s,c,px);
  const hero=a=>{jaCape(q.x,q.y,J.SC,q.l,q.k,s.t);jaHero(q.x,q.y,J.SC,Object.assign({lean:q.l,legs:q.legs,a},q.pz),{})};
  hero(1);
  jnTile(s.band,-cx,GY-4);
  /* the trench he breaks, his prints and staff holes, filling in with snow */
  const PC=mix(SN[0],'#4a6080',.45);g.fillStyle=hexA(PC,.18);const t0=200-cx,t1=hx-cx-4;if(t1>t0)g.fillRect(t0,GY,t1-t0,4);
  const fill=c<2.3?1:c<3.3?lerp(1,.27,jnE((c-2.3)/1)):.27;g.fillStyle=PC;
  for(const p of s.pr){const a=.6*fill*clamp(1-(c-p.t)/5,0,1);if(a<=.01)continue;g.globalAlpha=a;g.beginPath();if(p.k)el(p.x-cx,GY+1,1.5,1.5);else el(p.x-cx,GY+2.5,7,2.5);g.fill()}g.globalAlpha=1;
  if(s.dump&&s.hat===0){const u=clamp((c-s.dump)/.12,0,1),h=jaSnowHead(s,c);if(u<1){g.fillStyle='#ffffff';g.beginPath();el(h[0]+2,h[1]-22*(1-u)-4,12,9);g.fill()}}
  if(s.hat===1)jaHat(s,c);
  jaParts(s);
  jnTile(s.near,-cx*1.25,H-40);
  /* the white wall: it sweeps in from the right, holds as a whiteout, then slides off to the left; through it the hero still reads */
  if(wi>0&&wo<1){const x0=lerp(W+60,-60,wi),x1=lerp(W+60,-60,wo),A=.62;g.fillStyle=hexA(mix(th0.sky[2],'#ffffff',.4),A);g.fillRect(Math.max(x0,-20),-20,Math.min(x1,W+20)-Math.max(x0,-20),H+40);
   if(x0>-60){g.fillStyle=lg(x0-60,0,x0,0,hexA('#ffffff',0),hexA(mix(th0.sky[2],'#ffffff',.4),A));g.fillRect(x0-60,-20,60,H+40)}
   const ins=x0<q.x-30&&x1>q.x+30;if(ins){g.save();g.beginPath();g.rect(-20,-20,W+40,GY+20);g.clip();hero(.6);g.restore()}}
  /* flakes and, in the gust, streaks of driven snow (over the white wall, each with a blue-grey edge so it reads on white) */
  g.fillStyle='#ffffff';g.beginPath();for(const f of s.fk){g.rect(f.x,f.y,f.s,f.s)}g.globalAlpha=.9;g.fill();
  if(c>2.0&&c<3.7){const a=clamp(Math.min((c-2.0)/.3,(3.7-c)/.4),0,1);g.lineWidth=1.4;
   for(const [col,oy,al] of [['#8ea4c0',1.2,.45],['#ffffff',0,.8]]){g.globalAlpha=al*a;g.strokeStyle=col;g.beginPath();for(const k of s.sk){const x=((k.x-s.t*900)%(W+80)+W+80)%(W+80)-40;g.moveTo(x,k.y+oy);g.lineTo(x+k.l,k.y+oy)}g.stroke()}}
  g.globalAlpha=1;},
});
/* the snow pass's hero at time c: feet, lean, legs, the weapon (a staff in the snow), the hands, the cape's wind */
function jaSnowQ(s,c){
 const J=JAS,w=P.w,cx=jaScx(c),ph=s.wt,sink=c<2.2||c>=4.7?3*Math.pow(Math.cos(ph),2):0,dk=c<4.7?J.SK:lerp(J.SK,6,jnE((c-4.7)/1));
 let x=jaSx(c)-cx,y=J.GY+dk+sink,l=.18,k=.25,legs=jaWalk(ph,.9,1.35),pz={},walk=Math.sin(ph);
 const st=(a,o)=>w===4?{ang:a+.1,hand:[4,-34]}:w===3?{}:{ang:a,off:o};
 const wade=Object.assign(st(1.2,6+6*Math.max(0,Math.sin(ph*.5))),{back:[-3.9+8*walk,-26]});
 const brace=Object.assign(st(1.2,8),{back:[7,-50]});
 if(c<2.2){l=c<1.8?.18:jaKey(c,[[1.8,.18],[1.9,.06],[2.1,.06],[2.2,.18]]);pz=wade}
 else if(c<3.4){const u=jnE((c-2.2)/.12);l=lerp(.18,.3,u);legs=legs.map((v,j)=>lerp(v,[-.5,.4,.6,.2][j],u));pz=u<1?jaMix(wade,brace,u):brace;k=lerp(.25,1,u);
  if(c>2.3&&c<3.3)x+=Math.sin(c*TAU*30)*.6;if(c>=3.3){const v=jnE((c-3.3)/.1);l=lerp(.3,.06,v);k=lerp(1,.3,v)}}
 else if(c<4.7){const u=jnE((c-3.4)/.2),still=[-.15,.2,.15,.1];l=c<4.25?lerp(.06,0,u):.12*Math.sin((c-4.25)*TAU*9)*clamp(1-(c-4.25)/(P.wolf?.6:.4),0,1);
  legs=still;pz=w===3?{}:{ang:lerp(1.2,-.3,u),off:lerp(8,0,u),hand:w===4?[4,-34]:undefined,back:[-3.4,-25]};k=c<4.25?.15:.4}
 else{l=.12;legs=jaWalk(ph,.8);pz={back:[-3.9+9*walk,-26],ang:-.2};k=.3}
 return{x,y,l,k,legs,pz}}
/* blend two poses (numbers and lists) */
function jaMix(a,b,u){const o=Object.assign({},a,b);for(const k in b){const p=a[k],q=b[k];if(typeof q==='number'&&typeof p==='number')o[k]=lerp(p,q,u);else if(Array.isArray(q)&&Array.isArray(p))o[k]=q.map((v,i)=>lerp(p[i],v,u))}return o}
/* the top of the hero's head (helmet) on screen, where the snow lands */
function jaSnowHead(s,c){const q=jaSnowQ(s,c);return jaScr(q.x,q.y,JAS.SC,q.l,1.5,-61)}
/* puffs of breath from the mouth: still air drifts them up and forward, the gust blows them back; k 2 = the long slow sigh */
function jaBreath(s,n,k){const q=jaSnowQ(s,s.c),m=jaScr(q.x,q.y,JAS.SC,q.l,8,-49);for(let i=0;i<n;i++)jaPart(s,{k:'puff',x:m[0]+i*2,y:m[1],vx:k===1?-200-rnd()*60:10+rnd()*8,vy:k===2?-22-i*3:-12,dr:k===1?.4:1,l:k===2?1:.8,s:2+rnd()*2,gr:k===2?2.2:1.5,a:.6,c:'#ffffff',w:1})}
/* the bough of the big pine, laden with snow: it bends in the gust, sags and dumps its load, then springs back with an overshoot */
function jaBough(s,c,px){
 const ld=c<2.2?0:c<3.55?.08*jnE((c-2.2)/.3):0,dp=c<3.55?0:c<3.7?.15*jnE((c-3.55)/.15):.15,sp=c<3.7?0:-.4*Math.sin(clamp((c-3.7)/.4,0,1)*PI*1.3)*Math.exp(-(c-3.7)*3),
  rot=ld+(c<3.7?dp:.15*(1-jnE((c-3.7)/.4)))+sp,y=JAS.GY-92;
 g.save();g.translate(px,y);g.rotate(-rot);g.scale(-1,1);
 const LF=s.th.leaf?s.th.leaf[0]:'#2a5a4a';g.fillStyle=mix(LF,'#000000',.2);g.beginPath();g.moveTo(0,-4);g.quadraticCurveTo(30,-8,62,4);g.lineTo(58,10);g.quadraticCurveTo(30,6,0,6);g.closePath();g.fill();
 g.strokeStyle=mix(LF,'#000000',.35);g.lineWidth=1.4;for(let i=0;i<7;i++){const x=10+i*8;g.beginPath();g.moveTo(x,2);g.lineTo(x+6,10);g.stroke()}
 if(c<3.6){g.fillStyle='#ffffff';g.beginPath();g.moveTo(12,-3);g.quadraticCurveTo(20,-16,34,-14);g.quadraticCurveTo(48,-15,56,0);g.quadraticCurveTo(34,-4,12,-3);g.fill();g.fillStyle=hexA('#c8d8ec',.7);g.fillRect(16,-4,38,2)}
 else{g.fillStyle='#ffffff';g.beginPath();el(30,-3,14,2.4);g.fill()}
 g.restore()}
/* the snow hat: a white heap 20 wide and 16 high with three bumps on top, on the helmet */
function jaHat(s,c){const h=jaSnowHead(s,c);g.save();g.translate(h[0],h[1]);g.fillStyle='#ffffff';g.strokeStyle=hexA('#9ab0c8',.9);g.lineWidth=1;
 g.beginPath();g.moveTo(-11,4);g.quadraticCurveTo(-12,-6,-6,-8);g.quadraticCurveTo(-4,-14,0,-11);g.quadraticCurveTo(3,-16,6,-10);g.quadraticCurveTo(12,-8,11,4);g.quadraticCurveTo(0,7,-11,4);g.closePath();g.fill();g.stroke();
 g.fillStyle=hexA('#c8d8ec',.8);g.beginPath();el(2,2,8,2);g.fill();g.restore()}
sfxDef({
 jn_snow_wind:{w:'the snow pass: a soft wind over the snowfield',vr:[0,5],L:[{noise:'pink',bp:[500,800,600],q:1.5,trem:[.6,.35],a:.6,h:1,d:3,c:1.3,v:.6},{noise:'white',bp:1800,q:5,a:1,d:2.6,c:1.2,v:.2}]},
 jn_snow_step:{w:'the snow pass: a deep crunch in knee-deep snow',vr:[1.5,15],L:[{noise:'white',bp:[1800,900],q:1.2,trem:[60,.7],a:.01,d:.16,c:1.6,v:.5},{noise:'brown',lp:500,d:.12,v:.45},{tone:'sine',f:[90,60],d:.08,v:.2}]},
 jn_snow_gust_rise:{w:'the snow pass: a howl building as the gust comes',L:[{noise:'pink',bp:[300,1400],q:2.5,a:.38,h:0,d:.5,c:1,v:.65},{tone:'sine',f:[300,620],vib:[5,.6],a:.35,d:.45,c:1,v:.08}]},
 jn_snow_gust:{w:'the snow pass: the blizzard gust roars, a white hiss',L:[{noise:'white',bp:[1400,2200,1000],q:.8,a:.04,h:.3,d:1.4,c:1.4,v:.6},{noise:'pink',lp:[900,500],trem:[3,.3],a:.06,d:1.4,c:1.3,v:.6}]},
 jn_snow_breath:{w:'the snow pass: a strained breath against the wind',L:[{noise:'pink',bp:[900,600],q:2.2,a:.05,d:.45,c:1.4,v:.55},{noise:'white',bp:2600,q:3,a:.05,d:.35,v:.15}]},
 jn_snow_gust_fade:{w:'the snow pass: the wind drops away',L:[{noise:'pink',bp:[900,350],q:1.2,a:.02,d:1.2,c:1.6,v:.5}]},
 jn_snow_pull:{w:'the snow pass: the weapon pulled out of packed snow',L:[{noise:'white',bp:[900,2400],q:1.4,trem:[45,.6],a:.02,d:.22,c:1.5,v:.55},{tone:'sine',f:[140,90],d:.08,v:.2}]},
 jn_snow_flump:{w:'the snow pass: a heavy, soft dump of snow on the head',L:[{noise:'brown',lp:[900,250],a:.005,d:.3,c:2,v:.75},{noise:'white',bp:1500,q:.8,t:.02,d:.15,c:2,v:.25},{tone:'sine',f:[110,60],d:.12,v:.3}]},
 jn_snow_sigh:{w:'the snow pass: a muffled "pff" under the snow hat',L:[{noise:'pink',bp:[700,450],q:2,lp:1500,a:.04,d:.6,c:1.5,v:.55},{tone:'sine',f:[220,160],lp:600,a:.04,d:.3,v:.06}]},
 jn_snow_shake:{w:'the snow pass: a "brrr" and a flick of spray',L:[{tone:'saw',f:[180,150],lp:900,trem:[26,.8],a:.01,d:.35,c:1.4,v:.25},{noise:'white',bp:2800,q:1.2,t:.2,d:.25,c:1.6,v:.4}]}});

/* ---- the storm crossing: head down into wind and rain along a bare ridge; far lightning lights the clouds behind the ridges, then a bolt
   strikes the dead tree ahead: for a heartbeat the world is black ink on white, the hero flinches, the tree splits and burns in the rain,
   and his black afterimage fades where he stood. Ahead the clouds break. For storm islands. Screen units: the hero's world x hx, the
   camera cx follows him; the path at GY, the dead tree at world x TX ---- */
const JAT={GY:360,SC:1.25,TX:430,TY:168,SY:270};   /* TY: the tree top, SY: where it splits (screen y) */
const jaTx=c=>180+70*(c<2.3?c:c<2.9?2.3:c-.6)-6*jnE((c-2.4)/.12);
const jaTcx=c=>{const d=jaTx(c)-264;return 20*Math.log(1+Math.exp(d/20))};
/* the bolt's jagged path, seeded: the faint pre-light and the bolt follow the same line. [points, fork points] */
function jaBolt(s){if(s.bl)return s.bl;const r=jnR(Math.floor(s.rd*1e4)+77),x1=JAT.TX+6,y1=JAT.TY,x0=x1+40+r()*40,p=[];
 for(let i=0;i<=9;i++){const u=i/9;p.push([lerp(x0,x1,u)+(i&&i<9?(r()-.5)*36:0),lerp(-10,y1,u)])}
 const f=[p[4]];let fx=p[4][0],fy=p[4][1];for(let i=0;i<4;i++){fx+=10+r()*14;fy+=14+r()*10;f.push([fx,fy])}
 return s.bl=[p,f]}
jnDef('jaStorm',{pick:(f,t)=>t.goal==='rest'?0:t.th==='storm'?5:0,dur:5.8,
 start(s){
  const c=s.th,J=JAT,GY=J.GY,WOOD=c.trunk||'#6b4428',HILL=c.hill||c.mt,dk=c.dirt,gr=c.gr;
  Object.assign(s,{c:0,hd:0,shk:0,shv:0,pt:[],wt:0,pn:-1,rn:[],fe:0});
  /* dark rolling clouds, the far ridges (a layer of their own: the far lightning lights the sky behind them), the hills */
  s.cl=jnLayer(s,'cl',1000,170,()=>{const q=jnR(3),cc=c.cl||'#7a869a';for(let i=0;i<9;i++){const x=q()*1000,y=20+q()*90,k=1.1+q()*.9;for(const ox of [-1000,0,1000])cloud(x+ox,y,k,mix(cc,'#000000',.25),mix(cc,'#000000',.45))}
   g.fillStyle=mix(cc,'#000000',.35);g.fillRect(0,0,1000,34)});
  const ridges=col=>{const q=jnR(5);g.fillStyle=col||mix(c.mt[0],c.sky[1],.3);g.beginPath();g.moveTo(0,200);for(let x=0;x<=1000;x+=26)g.lineTo(x,80-Math.abs(Math.sin(x*.008+1))*44-q()*16);g.lineTo(1000,200);g.closePath();g.fill();
   g.fillStyle=col||mix(c.mt[1],'#000000',.1);g.beginPath();g.moveTo(0,200);for(let x=0;x<=1000;x+=20)g.lineTo(x,120-Math.abs(Math.sin(x*.013+3))*30-q()*10);g.lineTo(1000,200);g.closePath();g.fill()};
  s.rg=jnLayer(s,'rg',1000,200,()=>ridges());s.rgM=jnLayer(s,'rgM',1000,200,()=>ridges('#1a1e2a'));s.rgL=jnLayer(s,'rgL',1000,200,()=>ridges('#c4ccdc'));
  s.hl=jnLayer(s,'hl',1100,120,()=>{const q=jnR(9);g.fillStyle=mix(HILL[1],'#000000',.35);g.beginPath();g.moveTo(0,120);for(let x=0;x<=1100;x+=30)g.lineTo(x,40-Math.sin(x*TAU/550)*16-q()*8);g.lineTo(1100,120);g.closePath();g.fill();
   g.strokeStyle=mix(WOOD,'#000000',.4);g.lineWidth=1.4;for(let i=0;i<8;i++){const x=q()*1100,y=36-Math.sin(x*TAU/550)*16;g.beginPath();g.moveTo(x,y);g.lineTo(x-3,y-12);g.moveTo(x-1,y-6);g.lineTo(x+4,y-10);g.stroke()}});
  /* the ridge path: grass tufts bent into the wind, the trodden mud, puddles holding the sky (one where a step lands at 1.7 s) */
  const path=m=>{const q=jnR(13),M=m?'#0a0c14':null;
   g.fillStyle=M||gr[0];g.fillRect(0,14,1200,96);
   g.fillStyle=M||lg(0,20,0,48,mix(dk[0],'#ffffff',.06),dk[0],dk[1]);g.beginPath();g.moveTo(0,22);for(let x=0;x<=1200;x+=40)g.lineTo(x,21+Math.sin(x*.02)*2);g.lineTo(1200,48);for(let x=1200;x>=0;x-=40)g.lineTo(x,47+Math.sin(x*.03)*2);g.closePath();g.fill();
   if(!m){for(let i=0;i<60;i++){g.fillStyle=q()<.5?hexA(dk[1],.6):hexA(mix(dk[0],'#ffffff',.25),.5);g.beginPath();el(q()*1200,24+q()*20,1.5+q()*2.5,1+q()*1.2);g.fill()}
    for(const [x,w] of [[300,34],[700,26],[960,40],[1130,22]]){g.fillStyle=hexA(mix(c.sky[1],'#000000',.15),.95);g.beginPath();el(x,36,w,4.5);g.fill();g.strokeStyle=hexA(c.sky[2],.6);g.lineWidth=1;g.beginPath();g.ellipse(x,36,w,4.5,0,PI*1.1,TAU*.98);g.stroke();g.fillStyle=hexA('#ffffff',.25);g.fillRect(x-w*.5,34.5,w*.4,1)}}
   g.fillStyle=M||gr[1];g.fillRect(0,48,1200,62);g.fillStyle=M||gr[0];g.fillRect(0,64,1200,46);
   /* tufts, three blades each, tips leaning back into the wind */
   for(const [y0,n,h0] of [[14,70,9],[52,60,11]]){g.fillStyle=M||gr[y0>20?2:1];for(let i=0;i<n;i++){const x=(i+q()*.6)*1200/n,h=h0+q()*6;g.beginPath();for(let b=-1;b<=1;b++){g.moveTo(x+b*3,y0+2);g.lineTo(x+b*3-h*.45,y0-h+Math.abs(b));g.lineTo(x+b*3+2.4,y0+2)}g.fill()}}};
  s.path=jnLayer(s,'path',1200,110,()=>path(0));s.pathM=jnLayer(s,'pathM',1200,110,()=>path(1));
  /* the dead tree: the trunk below the split, and the crown that will swing away (both in ink too, for the flash) */
  const tree=(top,m)=>{const col=m?'#0a0c14':WOOD,dkw=m?'#0a0c14':mix(WOOD,'#000000',.35);g.lineCap='round';g.lineJoin='round';
   if(!top){g.fillStyle=lg(28,0,52,0,col,dkw);g.beginPath();g.moveTo(26,102);g.quadraticCurveTo(34,60,36,0);g.lineTo(46,0);g.quadraticCurveTo(46,60,56,102);g.closePath();g.fill();
    g.strokeStyle=dkw;g.lineWidth=5;g.beginPath();g.moveTo(38,40);g.quadraticCurveTo(22,30,14,14);g.stroke();g.lineWidth=2;g.beginPath();g.moveTo(16,18);g.lineTo(8,16);g.stroke();
    if(!m){g.strokeStyle=hexA('#000000',.3);g.lineWidth=1.2;for(let k=0;k<4;k++){g.beginPath();g.moveTo(40+k*2,8+k*20);g.lineTo(41+k*2,30+k*20);g.stroke()}}}
   else{g.fillStyle=col;g.beginPath();g.moveTo(36,104);g.quadraticCurveTo(38,60,40,20);g.lineTo(44,20);g.quadraticCurveTo(46,60,46,104);g.closePath();g.fill();
    g.strokeStyle=col;for(const [x0,y0,x1,y1,x2,y2,w] of [[42,70,20,50,6,52,4],[43,52,62,34,74,26,3.4],[42,36,30,18,24,4,3],[44,30,54,12,60,2,2.4]]){g.lineWidth=w;g.beginPath();g.moveTo(x0,y0);g.quadraticCurveTo(x1,y1,x2,y2);g.stroke();g.lineWidth=w*.5;g.beginPath();g.moveTo((x1+x2)/2,(y1+y2)/2);g.lineTo((x1+x2)/2+6,(y1+y2)/2-7);g.stroke()}}};
  s.tb=jnLayer(s,'tb',80,104,()=>tree(0,0));s.tbM=jnLayer(s,'tbM',80,104,()=>tree(0,1));
  s.tt=jnLayer(s,'tt',80,106,()=>tree(1,0));s.ttM=jnLayer(s,'ttM',80,106,()=>tree(1,1));
  for(let i=0;i<143;i++)s.rn.push({x:rnd()*(W+200),y:rnd()*H,v:620+rnd()*140})},
 step(s,dt){
  const J=JAT;jaClock(s,dt);const c=s.c,cx=jaTcx(c),dcx=cx-(s.cx===undefined?cx:s.cx);s.cx=cx;
  jaAt(s,'rn',0,'jn_storm_rain',{v:.7});jaAt(s,'rn2',2.9,'jn_storm_rain',{v:.6});
  /* walking head down: a wet step and two tiny splashes at each plant */
  const walk=c<2.3||c>=2.9;if(walk&&s.hd<=0){s.wt+=3.0*dt;const n=Math.floor(s.wt/PI);if(n!==s.pn){if(s.pn>=0){sfx('jn_storm_step',{v:.35});const x=jaTx(c)-cx+(n%2?6:-2);
   for(let i=0;i<2;i++)jaPart(s,{x:x+(rnd()-.5)*6,y:J.GY+2,vx:(rnd()-.5)*40,vy:-60-rnd()*20,gv:500,l:.2,s:1.6,c:'#c8d8f0',w:1})}s.pn=n}}
  jaAt(s,'far',1.55,'jn_storm_thunder_far');
  if(jaAt(s,'spl',1.70,'jn_storm_splash')){const x=300-cx;for(let i=0;i<6;i++)jaPart(s,{x:x+(rnd()-.5)*20,y:J.GY+2,vx:(rnd()-.5)*90,vy:-70-rnd()*60,gv:500,l:.35,s:2,c:'#c8d8f0',w:1})}
  jaAt(s,'st',2.10,'jn_storm_static');
  if(jaAt(s,'bolt',2.30,'jn_storm_crack')){s.hd=.10}
  if(jaAt(s,'flinch',2.40)){jaShk(s,6,.35);const tx=J.TX-cx+42;for(let i=0;i<12;i++)jaPart(s,{x:tx,y:J.TY+10,vx:(rnd()-.5)*220,vy:-80-rnd()*120,gv:400,l:.6,s:2,c:'#ffe9a0',w:1});
   for(let i=0;i<4;i++)jaPart(s,{k:'puff',x:tx+(rnd()-.5)*20,y:J.TY+20,vx:-20-rnd()*20,vy:-30-rnd()*20,dr:.6,l:1.4,s:5+rnd()*3,gr:1,a:.35,c:'#282832',w:1})}
  jaAt(s,'split',2.42,'jn_storm_split');jaAt(s,'near',2.50,'jn_storm_thunder_near');jaAt(s,'hiss',2.70,'jn_storm_hiss');
  if(c>2.4&&c<2.9&&jaAt(s,'sm'+Math.floor(c*10))){const p=jaCrown(s,c);for(let i=0;i<2;i++)jaPart(s,{k:'puff',x:p[0]-cx+(rnd()-.5)*16,y:p[1]-6,vx:-30,vy:-40,dr:.7,l:.9,s:4,gr:1,a:.4,c:'#dce0e8',w:1})}
  jaAt(s,'far2',4.50,'jn_storm_thunder_far',{p:.85});
  /* slanting rain, thinning as the clouds break ahead */
  const vx=c<4.2?-260:lerp(-260,-140,jnE((c-4.2)/.6));s.vx=vx;
  if(s.hd<=0)for(const d of s.rn){d.x+=vx*dt-dcx;d.y+=d.v*dt;if(d.y>H+10){d.y-=H+20;d.x=rnd()*(W+200)}if(d.x<-20)d.x+=W+200;if(d.x>W+180)d.x-=W+200}
  if(s.hd<=0)jaTick(s,dt,dcx)},
 draw(s){
  const J=JAT,c=s.c,th0=s.th,GY=J.GY,cx=jaTcx(c),q=jaStormQ(s,c),flash=s.hd>0&&c>=2.3&&c<2.36,tx=J.TX-cx,cr=jaCrown(s,c),split=jnE((c-2.4)/.25)*.35;
  if(s.shk>0){g.fillStyle='#0a0c14';g.fillRect(0,0,W,H);g.translate((rnd()-.5)*2*s.shk,(rnd()-.5)*2*s.shk)}
  if(flash){
   /* the bolt: one frame of black ink on white */
   g.fillStyle='#f4f8ff';g.fillRect(-10,-10,W+20,H+20);jnTile(s.rgL,-cx*.1,150);g.fillStyle='#c4ccdc';g.fillRect(-10,340,W+20,30);jnTile(s.pathM,-cx,GY-14);blit(s.tbM,tx,GY-102);blit(s.ttM,tx,J.SY-104);
   jaStormHero(s,q,1);jaBoltDraw(s,cx,1,1);return}
  jnSky(s);g.fillStyle='rgba(10,14,24,.25)';g.fillRect(0,0,W,H);
  /* the far lightning lights the clouds behind the ridges, twice */
  const fa=c>=1.0&&c<1.06?.25:c>=1.11&&c<1.16?.12:0;if(fa>0){g.fillStyle=hexA('#ffffff',fa);g.fillRect(0,0,W,H)}
  if(c>=1.0&&c<1.12){g.save();g.globalAlpha=1-(c-1.0)/.12;g.strokeStyle='#ffffff';g.lineWidth=1.5;g.beginPath();g.moveTo(640,70);for(let i=1;i<=6;i++)g.lineTo(640+(i%2?-10:8)+i*2,70+i*32);g.stroke();g.restore()}
  /* the clouds part ahead: a soft shaft of white light falls far off */
  if(c>=4.2){const a=jnE((c-4.2)/.6);pillar(720,GY,110,380,'#ffffff',.22*a);halo(720,200,120,'#ffffff',.35*a)}
  jnTile(s.cl,-s.t*40-cx*.1,-12);
  jnTile(fa>0?s.rgM:s.rg,-cx*.1,150);
  jnTile(s.hl,-cx*.4,270);
  jnTile(s.path,-cx,GY-14);
  /* the dead tree, split and burning after the strike */
  blit(s.tb,tx,GY-102);
  g.save();g.translate(tx+44,J.SY);g.rotate(split);blit(s.tt,-44,-104);g.restore();
  if(c>=2.4){const k=c<3.4?.8:lerp(.8,.3,jnE((c-3.4)/1.2));jnGlows(s,[[cr[0]-cx,cr[1],k,2.4]]);for(const [dx,dy,kk] of [[0,0,1],[-8,6,.7],[9,4,.6]])jnFlame(s,cr[0]-cx+dx,cr[1]+dy,k*kk,2.4,1)}
  /* the hero, and the black afterimage of the flash fading where he stood */
  if(c>=2.3&&c<2.8&&s.lay.hm){g.globalAlpha=.3*(1-(c-2.3)/.5);blit(s.lay.hm,s.hmx,s.hmy);g.globalAlpha=1}
  /* firelight on his near side while the tree burns */
  if(c>=2.4&&c<4.6){const d=Math.abs(cr[0]-cx-q.x),a=clamp(1-d/240,0,1)*(c<3.4?1:1-(c-3.4)/1.2);if(a>0)halo(q.x+8,q.y-34,46,'#ffa046',.45*a)}
  jaStormHero(s,q,0);
  jaParts(s);
  /* the bolt (and before it, the faint pre-light) */
  jaBoltDraw(s,cx,0,0);
  /* rain */
  const n=c<4.2?s.rn.length:Math.floor(s.rn.length*lerp(1,.7,jnE((c-4.2)/.6)));g.strokeStyle='#c8d8f0';g.globalAlpha=.45;g.lineWidth=1.1;g.beginPath();
  for(let i=0;i<n;i++){const d=s.rn[i];g.moveTo(d.x,d.y);g.lineTo(d.x-s.vx*.025,d.y-d.v*.025)}g.stroke();g.globalAlpha=1;
  /* the colours come back through a white veil */
  if(c>=2.3&&c<2.65){g.fillStyle=hexA('#ffffff',.8*(1-jnE((c-2.4)/.25)));g.fillRect(-10,-10,W+20,H+20)}}});
/* the storm's hero: feet, lean, legs, the arm across the face, the cape torn back */
function jaStormQ(s,c){
 const J=JAT,ph=s.wt,walk=Math.sin(ph),cx=jaTcx(c);const lo=P.w===1||P.w===6?.15:.9;let x=jaTx(c)-cx,y=J.GY+2,l=.3,k=.8,legs=jaWalk(ph,.8),pz={ang:lo,back:[5,-47]};
 if(c>=2.3&&c<2.4)legs=jaWalk(ph,.8);
 else if(c>=2.4&&c<3.15){const u=jnE((c-2.4)/.08),v=jnE((c-2.9)/.25);const fl={ang:-.3,back:[8,-55]};pz=jaMix(jaMix({ang:lo,back:[5,-47]},fl,u),{ang:lo,back:[5,-47]},v);
  l=lerp(lerp(.3,-.12,u),.3,v);legs=jaKey(c,[[2.4,legs],[2.48,[-.3,.5,.25,.4]],[2.9,[-.3,.5,.25,.4]],[3.15,jaWalk(ph,.8)]]);k=c<2.8?1.3:lerp(1.3,.8,jnE((c-2.8)/.3))}
 if(c>=4.2)l=lerp(.3,.12,jnE((c-4.2)/.4));
 return{x,y,l,k,legs,pz,walk}}
function jaStormHero(s,q,ink){
 const J=JAT;
 if(ink){/* the hero as one flat black shape, built once at the flash and kept for the afterimage */
  s.hmx=q.x-80;s.hmy=q.y-120;const hm=jnLayer(s,'hm',160,140,()=>{jaCape(80,120,J.SC,q.l,q.k,s.t);jaHero(80,120,J.SC,Object.assign({lean:q.l,legs:q.legs},q.pz),{});g.globalCompositeOperation='source-in';g.fillStyle='#0a0c14';g.fillRect(0,0,160,140)});
  blit(hm,s.hmx,s.hmy);return}
 g.fillStyle='rgba(0,0,0,.25)';g.beginPath();g.ellipse(q.x,q.y+2,16,4,0,0,TAU);g.fill();
 jaCape(q.x,q.y,J.SC,q.l,q.k,s.t);jaHero(q.x,q.y,J.SC,Object.assign({lean:q.l,legs:q.legs},q.pz),{})}
/* the split crown's burning point (world x, screen y) */
function jaCrown(s,c){const a=jnE((c-2.4)/.25)*.35,dx=-2,dy=-80;return[JAT.TX+44+dx*Math.cos(a)-dy*Math.sin(a),JAT.SY+dx*Math.sin(a)+dy*Math.cos(a)]}
/* the bolt from the cloud base to the tree top: a pale glow under a white core, with one fork; ink: the flash frame. Before it, at 2.1 s,
   the pre-light flickers twice along the same line */
function jaBoltDraw(s,cx,on,ink){
 const c=s.c,[p,f]=jaBolt(s),pre=(c>=2.10&&c<2.14)||(c>=2.18&&c<2.22),hit=on||(c>=2.3&&c<2.42);if(!pre&&!hit)return;
 const line=(pts)=>{g.beginPath();pts.forEach((v,i)=>g[i?'lineTo':'moveTo'](v[0]-cx,v[1]));g.stroke()};
 g.save();g.lineCap='round';g.lineJoin='round';
 if(pre&&!hit){g.globalAlpha=.25;g.strokeStyle='#ffffff';g.lineWidth=1;line(p);g.restore();return}
 const a=on?1:1-clamp((c-2.3)/.12,0,1);g.globalAlpha=a;
 g.strokeStyle=hexA('#cfe4ff',.5);g.lineWidth=8;line(p);g.lineWidth=5;line(f);
 g.strokeStyle=ink?'#9ab8ff':'#ffffff';g.lineWidth=3;line(p);g.lineWidth=1.6;line(f);
 g.restore();if(!ink)halo(JAT.TX-cx+42,JAT.TY,70,'#ffffff',a)}
sfxDef({
 jn_storm_rain:{w:'the storm crossing: heavy rain, a long hiss',vr:[0,5],L:[{noise:'white',bp:[3500,3000],q:.7,a:.4,h:1.6,d:3,c:1.2,v:.45},{noise:'pink',lp:900,trem:[9,.25],a:.4,h:1.6,d:3,c:1.2,v:.4}]},
 jn_storm_step:{w:'the storm crossing: a wet footstep',vr:[1.5,15],L:[{noise:'pink',lp:[1200,400],a:.002,d:.08,v:.5},{noise:'white',bp:[2500,1500],q:2,t:.02,d:.08,c:2,v:.3}]},
 jn_storm_thunder_far:{w:'the storm crossing: thunder far away, a long low roll',rv:.4,L:[{noise:'brown',lp:[500,180],a:.15,d:2.2,c:1.5,trem:[3,.4],v:.75},{tone:'sine',f:[55,40],a:.2,d:1.6,c:1.5,v:.2}]},
 jn_storm_splash:{w:'the storm crossing: a boot lands in a puddle',L:[{noise:'white',bp:[1800,900],q:1.4,a:.005,d:.18,c:2,v:.6},{tone:'sine',f:[500,250],d:.07,v:.15},{noise:'white',bp:3000,q:2,t:.08,n:3,s:.04,fa:.6,d:.04,v:.2}]},
 jn_storm_static:{w:'the storm crossing: a faint electric crackle before the strike',L:[{noise:'white',hp:[3000,5000],trem:[35,.8],a:.05,d:.3,c:1.2,v:.3},{tone:'square',f:[60,64],lp:1500,a:.05,d:.25,v:.05}]},
 jn_storm_crack:{w:'the storm crossing: the lightning strikes, an instant deafening crack',rv:.5,L:[{noise:'white',hp:700,a:.001,d:.14,c:4,v:.44,x:.3},{noise:'brown',lp:[2500,300],t:.01,d:1.4,c:2,v:.36,x:.3},{tone:'sine',f:[90,40],d:.4,v:.15}]},
 jn_storm_split:{w:'the storm crossing: the dead tree splits, splintering wood',L:[{ring:'wood',f:500,n:5,s:.05,ps:[0,-3,2,-5,-1],d:.1,v:.4},{noise:'pink',bp:[1500,600],q:1,d:.45,c:1.6,v:.5,x:.2}]},
 jn_storm_thunder_near:{w:'the storm crossing: thunder right overhead, a long heavy roll',rv:.5,L:[{noise:'brown',lp:[1200,150],a:.03,d:2.6,c:1.4,trem:[4,.35],v:.38,x:.2},{tone:'sine',f:[60,35],a:.05,d:2,c:1.5,v:.13}]},
 jn_storm_hiss:{w:'the storm crossing: rain sizzling on the burning tree',L:[{noise:'white',hp:[2500,4000],trem:[25,.6],a:.1,d:1.2,c:1.4,v:.4},{noise:'brown',lp:400,trem:[11,.5],a:.1,d:.9,v:.2}]}});
