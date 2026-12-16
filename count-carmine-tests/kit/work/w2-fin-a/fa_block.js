/* ===== w2-fin-a: the spear's and the axe's finishing moves, FIN[1] "One Line" and FIN[2] "Timber" (storyboards: KIT/work/story-finishers/FINAL.md 1 and 2).
   The boss itself is never moved or changed: only its picture is drawn, so a skip leaves everything as the old code expects.
   Helpers: faM/faPt/faPic draw the boss's picture turned about any point of it, squashed about its feet, flashed white, clipped at a floor line and with an
   overlay drawn in its own units; faCnt paints extra pictures of Count Carmine, always facing right ('wind': rapier raised to parry; nob: without his blade);
   faHand says where the hero's weapon sits for a pose (PZ) and faAim turns the weapon so that its line passes a world point. ===== */
const faMul=(A,Q)=>[A[0]*Q[0]+A[2]*Q[1],A[1]*Q[0]+A[3]*Q[1],A[0]*Q[2]+A[2]*Q[3],A[1]*Q[2]+A[3]*Q[3],A[0]*Q[4]+A[2]*Q[5]+A[4],A[1]*Q[4]+A[3]*Q[5]+A[5]];
/* picture units -> world. q: dx,dy shift (world), pf facing (default c.pf), pv [x,y] the point it turns about by rot (+ tips toward its front), sy squash about
   its feet, sx width (a spin seen edge-on) */
function faM(c,q){
 const ps=c.ps,pv=q.pv||[0,0],fy=c.cnt?30:0,r=q.rot||0,co=Math.cos(r),si=Math.sin(r),sy=q.sy||1;
 let M=[q.pf||c.pf,0,0,1,c.px+(q.dx||0),c.py+(q.dy||0)];
 M=faMul(M,[co,si,-si,co,pv[0]*ps-co*pv[0]*ps+si*pv[1]*ps,pv[1]*ps-si*pv[0]*ps-co*pv[1]*ps]);
 return faMul(M,[ps*(q.sx||1),0,0,ps*sy,0,fy*ps*(1-sy)])}
const faPt=(M,p)=>[M[0]*p[0]+M[2]*p[1]+M[4],M[1]*p[0]+M[3]*p[1]+M[5]];
function faWh(p){if(!p.wh){const v=document.createElement('canvas');v.width=p.cv.width;v.height=p.cv.height;const x=v.getContext('2d');x.drawImage(p.cv,0,0);x.globalCompositeOperation='source-in';x.fillStyle='#ffffff';x.fillRect(0,0,v.width,v.height);p.wh=v}return p.wh}
/* the picture as q says, faded to q.a, flashed white by q.wh, cut off below the world line y=q.clip, then q.ov() drawn in picture units */
function faPic(c,q){
 if(!(q.a>0))return;const p=q.pic||scSnap(c),M=faM(c,q),al=g.globalAlpha,a=al*Math.min(1,q.a);g.save();
 if(q.clip!==undefined){g.beginPath();g.rect(cam-W,q.clip-3000,W*3,3000);g.clip()}
 g.transform(M[0],M[1],M[2],M[3],M[4],M[5]);g.globalAlpha=a;g.drawImage(p.cv,p.ox,p.oy,p.w,p.h);
 if(q.wh>0){g.globalAlpha=a*Math.min(1,q.wh);g.drawImage(faWh(p),p.ox,p.oy,p.w,p.h)}
 if(q.ov){g.globalAlpha=a;q.ov(a)}
 g.restore()}
function faCnt(c,st,nob){
 const ox=-62,oy=-70,w=124,h=102,q=Math.max(1,S),cv=document.createElement('canvas');cv.width=Math.round(w*q);cv.height=Math.round(h*q);
 const x=cv.getContext('2d'),o0=g,k=[B.s,B.hf,B.ph,B.guard,B.x,B.y,B.f,B.stuck,drawB.gh];
 g=x;try{x.setTransform(q,0,0,q,-ox*q,-oy*q);B.s=st;B.hf=0;B.ph=1;B.guard=0;B.x=0;B.y=0;B.f=1;B.stuck=0;drawB.gh=1;drawB();
  if(nob){x.globalCompositeOperation='destination-out';x.fillRect(19,-24,44,12)}}
 finally{g=o0;[B.s,B.hf,B.ph,B.guard,B.x,B.y,B.f,B.stuck,drawB.gh]=k}
 return{cv,ox,oy,w,h}}
/* the weapon of pose pz in the world: x,y where its grip sits, a its angle in the body's frame, dx,dy its direction on screen (drawP's arm and hip maths) */
function faHand(pz){
 const f=pz.f||P.f,ang=pz.ang||0,off=pz.off||0,L=pz.legs||[0,0,0,0],ext=(t,k)=>11*Math.cos(t)+14*Math.cos(t+k),by=pz.air?0:(25-Math.max(ext(L[0],L[1]),ext(L[2],L[3])))*.9;
 let x,y;if(pz.hand){x=pz.hand[0];y=pz.hand[1]+by}else{const aa=clamp(ang,-2.8,1.8)*.7+.35;x=3.9+Math.cos(aa)*9.8+Math.cos(ang)*off;y=-38.6+by+Math.sin(aa)*9.8+Math.sin(ang)*off}
 const l=pz.lean||0,r=pz.rot||0,v=-(pz.piv===undefined?30:pz.piv);
 let X=(x*Math.cos(l)-y*Math.sin(l))*(pz.sx||1),Y=(x*Math.sin(l)+y*Math.cos(l))*(pz.sy||1)-v;
 const X2=X*Math.cos(r)-Y*Math.sin(r),Y2=X*Math.sin(r)+Y*Math.cos(r),a=ang+l+r;
 return{x:P.x+(pz.x||0)+f*X2,y:P.y+(pz.y||0)+Y2+v,a,f,dx:f*Math.cos(a),dy:Math.sin(a)}}
function faAim(pz,Q){for(let i=0;i<3;i++){const h=faHand(pz);pz.ang=Math.atan2(Q[1]-h.y,(Q[0]-h.x)*h.f)-(pz.lean||0)-(pz.rot||0)}return pz.ang}
const faL=(a,b,e)=>a.map((v,i)=>lerp(v,b[i],e));   /* blends two lists of numbers (legs, hands) */
/* the hero's own weapon redrawn over the boss, only beyond the line across it at world point E (a weapon run through a body) */
function faClip(E,A,w){g.translate(E[0],E[1]);g.rotate(A);g.beginPath();g.rect(0,-w,1500,w*2);g.rotate(-A);g.translate(-E[0],-E[1]);g.clip()}
function faFar(h,E,w){
 g.save();faClip(E,Math.atan2(h.dy,h.dx),80);
 g.translate(h.x,h.y);g.scale(h.f,1);g.lineWidth=1.3;g.strokeStyle=OL;weapon2(0,0,h.a,w,0,2,0);g.restore()}

/* ===== FIN[1], the spear: "a jab barrage and finishes it with a pierce". The feet never step in: it is all reach. Twelve jabs that speed up, each leaving a
   gold star on the body; the spear cocks back (the still beat); one pierce runs the boss through the heart (the golem's core, the Count's ruby) and a ruled gold
   line crosses the screen; the stars answer one by one, the spear rips out and is planted. People kneel and pitch onto their faces, the golem sinks
   knee-deep like a standing stone (its core light shooting out along the line), the Count is raised on the spear like a banner and rises away as crimson
   motes. 3.40 s (the Count 4.00 s). Picture drawn in front of the hero, so the spear goes into the body; its far end is redrawn where it comes out. ===== */
FIN[1]=c=>{
 const gol=c.t==='golem',cnt=c.cnt,ps=c.ps,u0=cnt?125:gol?140:130,SP='#ffe45e';
 let f=c.hx<c.x?1:-1;if(c.x-f*u0<30||c.x-f*u0>WW-30)f=-f;   /* the mirror rule: the hero's mark stays inside the hall */
 const M0=c.x-f*u0,Yb=cnt?G:scFloor(c.x,c.y),D=cnt?4:3.4,gc=gol?(c.o.ph>1?'#ff8a3a':'#5ae8e0'):'';
 c.pf=-f;if(cnt)c.pic=faCnt(c,'scx',0);
 const wpic=cnt?faCnt(c,'wind',0):null,wd=ES[c.t]&&ES[c.t].wide,tl=wd?4:0,w2=wd?12.5:9.5;
 const JT=[.45,.56,.67,.77,.87,.96,1.05,1.14,1.22,1.3,1.38,1.46];
 /* where the jabs land (picture units, x toward the hero): never the head. The golem's climb its legs like stairs up to the core */
 const JP=gol?[[8,-5],[-8,-6],[9,-10],[-5,-13],[7,-15],[-9,-17],[4,-19],[-3,-21],[8,-22],[-6,-24],[5,-25],[-2,-27]]
  :cnt?[[4,-27],[2,-12],[8,-30],[2,-4],[-6,-28],[3,3],[1,-22],[2,-9],[7,-28],[1,-15],[2,-26],[4,-33]]
  :[[2,-30-tl],[1,-19],[5,-34-tl],[3,-13],[-w2+3.4,-32-tl],[3,-8],[1,-28-tl],[0,-21],[4,-33-tl],[2,-16],[0,-30-tl],[3.5,-23-tl]];
 const HT=gol?[1,-26]:cnt?[0,-31.6]:[1,-26-tl],RB=cnt?12:gol?36:c.hw*.8;   /* the pierce point, and how far past it the spear comes out */
 const jit=JT.map((t,i)=>(hsh(i,7)-.5)*.08),ty=(cnt?G-34:Yb)-c.py,q={a:1},st=[],lan=[];
 let jt=-9,jw=0,jk=-1,par=-9,angP=0,hP=null,dR=0,A0=0,h=null,lit=-1,gone=0,mt=0,last=null;
 const hero=(xo,pose)=>{PZ=Object.assign({x:M0+f*xo-P.x,y:Yb-P.y,f,nb:1},pose);return PZ};
 const STR=[-.6,.3,.5,.6],LUN=[-1,.9,.75,.05],EAS=[-.15,.15,.2,.1],LOW=[-1.05,1.45,.95,1.55],CK=[-.6,.3,.5,.9];
 const hb=(ang,off)=>{const aa=clamp(ang,-2.8,1.8)*.7+.35;return[3.9+Math.cos(aa)*9.8+Math.cos(ang)*off,-38.6+Math.sin(aa)*9.8+Math.sin(ang)*off]};
 const tip=k=>[h.x+h.dx*k,h.y+h.dy*k];
 /* everything that moves smoothly, worked out from the clock: first the picture, then the hero, then (the Count) the picture on the spear */
 const upd=t=>{
  q.dx=0;q.dy=ty*ease(t/.3);q.rot=0;q.pv=[0,0];q.sy=1;q.wh=0;q.a=1;q.clip=undefined;q.pic=cnt&&t<.82?wpic:null;
  if(t-jt<.06)q.dx+=f*1.5*(1-(t-jt)/.06);if(jw&&t-jt<.09)q.wh=.75*(1-(t-jt)/.09);
  if(t>=1.53&&t<1.9)q.dx+=Math.sin(T*40)*.8;
  if(!gol&&t>=1.9)q.dx+=f*4*eOut(clamp((t-1.9)/.06,0,1))*(cnt?1:1-ease(clamp((t-2.55)/.2,0,1)));
  if(!gol&&!cnt&&t>=2.2){const e=ease(clamp((t-2.2)/.35,0,1))*(1-ease(clamp((t-2.55)/.12,0,1)));q.rot=-.1*e;q.dy-=4*e;q.pv=[-5,0]}
  if(!gol&&!cnt&&t>=2.57){q.sy=1-.18*ease(clamp((t-2.57)/.13,0,1));const u=clamp((t-2.7)/.3,0,1);if(u>0){q.rot=1.45*u*u;q.pv=[6,0]}}
  if(gol&&t>=2.57){q.dy+=12*ps*ease(clamp((t-2.57)/.5,0,1));q.clip=Yb}
  if(!cnt)q.a=1-clamp((t-3)/.3,0,1);
  const Mp=faM(c,q),HW=faPt(Mp,HT);let pz;
  if(t<.45){const e=eOut(t/.3),mv=Math.abs(c.hx-M0)>20&&t<.3;
   pz=hero((c.hx-M0)*f*(1-e),{y:(c.hy-Yb)*(1-e),legs:mv?[-.8,.55,.85,.7]:STR,off:-6,lean:mv?.25*(1-e):-.05,back:[-4,-32],air:c.hy<Yb-2&&e<1?1:0});faAim(pz,HW)}
  else if(t<1.53){let k=0;while(k<11&&t>=JT[k+1])k++;const d=t-JT[k],nx=(k<11?JT[k+1]:1.53)-JT[k],pk=cnt&&k<3?-2:28;
   const off=d<.025?lerp(-8,pk,eOut(d/.025)):d<.04?pk:lerp(pk,-8,ease((d-.04)/Math.max(.03,nx-.045)));
   pz=hero(k+1,{legs:STR,off,lean:.08*(off+8)/36,back:[-4,-32]});faAim(pz,faPt(Mp,JP[k]));pz.ang+=jit[k];if(t-par<.12)pz.ang-=.22*(1-(t-par)/.12)}
  else if(t<1.9){const e=eOut((t-1.53)/.12);pz=hero(lerp(12,4,e),{legs:faL(STR,CK,e),off:lerp(-8,-24,e),lean:lerp(.08,-.12,e),sy:lerp(1,.96,e),back:[-4,-35]});faAim(pz,HW)}
  else if(t<2.2||!cnt&&t<2.55){const e=eOut(clamp((t-1.9)/.06,0,1));pz=hero(lerp(4,34,e),{legs:faL(CK,LUN,e),off:lerp(-24,28,e),lean:lerp(-.12,.28,e),rot:.1*e,sy:lerp(.96,1,e),back:[-4,-33]});faAim(pz,HW);angP=pz.ang}
  else if(!cnt){const e1=ease((t-2.55)/.12),e2=ease((t-2.55)/.25),e3=ease((t-2.62)/.1),e4=ease((t-2.72)/.16),lg=t<2.8?faL(LUN,STR,e2):faL(STR,EAS,ease((t-2.8)/.2));
   const ang=lerp(angP,lerp(-.3,-1.57,e4),e3),pose={legs:lg,off:lerp(28,0,e1),lean:lerp(.28,0,e2),rot:lerp(.1,0,e2),back:faL([-4,-33],[-3,-30],e4)};
   if(e4>0){pose.hand=faL(hb(ang,0),[7,-22],e4);pose.off=0}pose.ang=ang;pz=hero(lerp(34,0,e2),pose)}
  else{const e=ease(clamp((t-2.2)/.7,0,1)),e5=ease(clamp((t-3.55)/.2,0,1));
   if(!hP){hP=hb(angP,28);const h0=faHand(PZ);dR=Math.hypot(HW[0]-h0.x,HW[1]-h0.y);A0=Math.atan2(h0.dy,h0.dx)}
   const lg=t<3.55?faL(LUN,LOW,e):faL(LOW,EAS,ease(clamp((t-3.55)/.3,0,1)));
   pz=hero(lerp(34,10,e)*(1-e5),{legs:lg,ang:lerp(lerp(angP,-1.2,e),-1.57,e5),hand:faL(faL(hP,[8,-50],e),[7,-22],e5),back:faL([-4,-33],[-2,-22],e),lean:lerp(lerp(.28,-.1,e),0,e5),rot:.1*(1-e)});
   /* he rides the spear: the ruby stays on it and he hangs over it as it rises */
   const hh=faHand(pz),Q=[hh.x+hh.dx*dR,hh.y+hh.dy*dR];q.pv=HT;q.rot=-(pz.ang-angP)*.45*(1-e5);const p0=faPt(faM(c,q),HT);q.dx+=Q[0]-p0[0];q.dy+=Q[1]-p0[1];
   q.a=1-clamp((t-2.9)/.65,0,1);last=Q}
  h=faHand(pz)};
 const jab=k=>{const t=SCN.t;jt=t;jw=!gol&&k%3===2&&!(cnt&&k<3);jk=k;const Mp=faM(c,q),p=faPt(Mp,JP[k]),a=Math.atan2(h.dy,h.dx),x=c.x;
  if(cnt&&k<3){par=t;const tp=tip(107);impact(tp[0],tp[1],'#ffffff',0,0);impact(tp[0],tp[1],SP,0,PI/2);streak(tp[0]-30,tp[1]-20,tp[0]+30,tp[1]+20,'#ffffff',5,.22);streak(tp[0]+30,tp[1]-20,tp[0]-30,tp[1]+20,SP,4,.22);
   spark(tp[0],tp[1],'#ffffff',6);shake=Math.max(shake,3);sfx('fin_spear_parried',{x,p:1+k*.05});return}
  st.push({k,t});lan.push({x:p[0]-h.dx*60,y:p[1]-h.dy*60,ca:h.dx,sa:h.dy,t,id:k*7+3});
  impact(p[0],p[1],SP,0,a,.7);if(gol)debris(p[0],p[1],'#8a9098',2);if(jw)spark(p[0],p[1],'#ffffff',3);shake=Math.max(shake,jw||k%3===2?4:2);
  sfx('fin_spear_jab',{x,p:1+k*.03})};
 const beats=[[0,()=>{sfx('fin_start',{x:c.x});SCN.z=1.15;SCN.fx=(M0+c.x)/2;SCN.fy=Yb-60}],[0,D,()=>upd(SCN.t)],[.1,()=>sfx('fin_spear_ready',{x:M0})],
  [.45,1.53,u=>{SCN.z=1.15+.05*u}]];
 JT.forEach((t,k)=>beats.push([t+.025,()=>jab(k)]));
 beats.push([1.53,()=>sfx('fin_spear_charge',{x:M0})],
  [1.93,()=>{const Mp=faM(c,q),p=faPt(Mp,HT),a=Math.atan2(h.dy,h.dx),ex=[p[0]+h.dx*RB,p[1]+h.dy*RB],en=[p[0]-h.dx*RB,p[1]-h.dy*RB];
   streak(en[0]-h.dx*80,en[1]-h.dy*80,ex[0]+h.dx*160,ex[1]+h.dy*160,gol?gc:SP,8,.3);impact(en[0],en[1],'#ffffff',1,a);impact(ex[0],ex[1],gol?gc:SP,1,a,1.3);ring(ex[0],ex[1],90,gol?gc:SP);
   spark(ex[0],ex[1],gol?gc:SP,14);flash=Math.max(flash,.3);SCN.z=1.28;SCN.fx=p[0];SCN.fy=p[1];sfx('fin_spear_pierce',{x:c.x})}],
  [2.2,()=>{shake=Math.max(shake,12);sfx(cnt?'fin_spear_raise':'fin_spear_answer',{x:c.x});if(cnt){SCN.z=1.12;SCN.fy-=40}}]);
 if(cnt)beats.push([2.9,()=>sfx('fin_count_motes',{x:c.x})],[2.9,3.55,()=>{if(SCN.t-mt<.12)return;mt=SCN.t;const Mp=faM(c,q);
   for(let i=0;i<6;i++){const p=faPt(Mp,[(rnd()-.5)*30,-rnd()*80+20]);scPart(c,{k:'mote',x:p[0],y:p[1],vx:(rnd()-.5)*30,vy:-60-rnd()*70,s:2.5+rnd()*2,c:rnd()<.5?'#ff2d55':'#ff2846',l:1+rnd()*.5,fa:1})}}],
  [3.55,()=>{SCN.z=1.1;SCN.fy+=30}],[3.65,()=>sfx('fin_end')],[3.75,()=>{sfx('fin_spear_plant',{x:M0});const b=PZ;if(b)debris(P.x+b.x+f*7,Yb,th.dirt[0],4)}]);
 else beats.push([2.55,()=>{sfx('fin_spear_rip',{x:c.x});SCN.z=1.15;SCN.fx=(M0+c.x)/2;SCN.fy=Yb-60}],
  [2.57,()=>{gone=1;const Mp=faM(c,q),p=faPt(Mp,HT);for(const s of st){const w=faPt(Mp,JP[s.k]);spark(w[0],w[1],SP,2)}spark(p[0],p[1],SP,8);ring(p[0],p[1],50,SP);
   if(gol){for(let i=0;i<6;i++)cracks.push({x:c.x+(i-2.5)*c.hw*.5,y:Yb,l:2.2});debris(c.x-c.hw,Yb,th.dirt[0],8);debris(c.x+c.hw,Yb,th.dirt[0],8);shake=Math.max(shake,12);sfx('fin_spear_sink',{x:c.x})}}],
  [2.85,()=>{sfx('fin_spear_plant',{x:M0});debris(M0+f*7,Yb,th.dirt[0],4)}],
  [3,()=>{if(gol)return;const x=c.x-f*c.h*.55;debris(x,Yb,th.dirt[0],10);ring(x,Yb-2,60,'#ffffff');shake=Math.max(shake,8);sfx('fin_boss_fall',{x})}],[3.05,()=>sfx('fin_end')]);
 return{d:D,beats,
  go(){P.x=M0;P.y=Yb;P.on=true;P.vy=0;P.dash=0;P.f=f;SCN.fx=(M0+c.x)/2;SCN.fy=Yb-60;upd(0)},
  tick(dt){scTick(c,dt);for(const p of c.pt){if(p.fa)p.vy*=Math.pow(.45,dt);p.l=Math.min(p.l,D-SCN.t-.05)}},   /* every particle has faded before the hand-off */
  bk(){const t=SCN.t;if(t>=1.9&&t<2.3){g.globalAlpha=.35*(1-clamp((t-2.15)/.15,0,1));g.fillStyle='#000000';g.fillRect(cam-W,-H,W*3,H*4);g.globalAlpha=1}
   faPic(c,q)},
  fr(){const t=SCN.t,Mp=faM(c,q),HW=faPt(Mp,HT);
   if(gol)q.ov=a=>{g.lineCap='round';if(t>=2.2&&t<2.45){g.globalAlpha=a*(1-clamp((t-2.35)/.1,0,1));g.globalCompositeOperation='lighter';g.strokeStyle=gc;g.lineWidth=1.8;g.beginPath();g.moveTo(-10,-36);g.lineTo(-4,-28);g.lineTo(-8,-20);g.moveTo(8,-38);g.lineTo(5,-30);g.stroke();g.globalCompositeOperation='source-over';g.globalAlpha=a}
    if(t>=2.4){g.fillStyle=mix(gc,'#3a4046',ease(clamp((t-2.4)/.5,0,1)));circ(1,-26,5.6);g.fill()}};
   /* run through: from the entry point on, the body is drawn again over the spear (what it holds out toward the hero stays behind the hero) */
   const pr=t>=1.93&&(cnt?t<3.6:t<2.62);
   if(pr&&h){const E=cnt&&last?last:HW;g.save();faClip([E[0]-h.dx*RB,E[1]-h.dy*RB],Math.atan2(h.dy,h.dx),400);faPic(c,q);g.restore()}
   if(pr&&h){const RBp=[HW[0]+h.dx*RB,HW[1]+h.dy*RB];faFar(h,(cnt&&last)?[last[0]+h.dx*RB,last[1]+h.dy*RB]:RBp,1)}
   /* the jab stars ride the picture; in the answer they light up one by one and throw a thin line into the wound */
   if(!gone&&t<(cnt?3.5:9))for(const s of st){const p=faPt(Mp,JP[s.k]),u=t-s.t,an=t>=2.22&&!cnt?clamp((t-2.22-s.k*.0275)/.03,0,1):0;let a=Math.max(.3,1-u/.6*.7)+.7*an;
     if(cnt)a*=q.a;g.globalAlpha=Math.min(1,a);halo(p[0],p[1],7+5*an,SP,.6);g.fillStyle=an>0?'#ffffff':SP;star4(p[0],p[1],3+1.5*an,.3+s.k);
     if(an>0){g.strokeStyle=SP;g.lineWidth=1.2;g.beginPath();g.moveTo(p[0],p[1]);g.lineTo(lerp(p[0],HW[0],an),lerp(p[1],HW[1],an));g.stroke()}g.globalAlpha=1}
   for(const l of lan){const u=(t-l.t)/.15;if(u<1){g.globalAlpha=.55*(1-u);thrustFx(l.x,l.y,l.ca,l.sa,60,SP,l.id);g.globalAlpha=1}}
   /* the ruled line, from the back hand through the wound to the edge of the screen */
   if(t>=1.93&&t<2.6&&h){const la=1-clamp((t-2.2)/.4,0,1),b=tip(-14),ex=[HW[0]+h.dx*RB,HW[1]+h.dy*RB],e2=[b[0]+h.dx*1400,b[1]+h.dy*1400];
    g.save();g.globalCompositeOperation='lighter';g.lineCap='round';g.globalAlpha=la;
    const ln=(p0,p1,col)=>{g.strokeStyle=col;g.lineWidth=3;g.beginPath();g.moveTo(p0[0],p0[1]);g.lineTo(p1[0],p1[1]);g.stroke();g.strokeStyle='#ffffff';g.lineWidth=1;g.stroke()};
    if(gol){ln(b,ex,SP);ln(ex,e2,gc);halo(ex[0],ex[1],26,gc,.9)}else{ln(b,e2,SP);halo(ex[0],ex[1],20,SP,.8)}g.restore()}
   if(h&&t>=.3&&t<.4){const p=tip(107),r=5*Math.sin(PI*(t-.3)/.1);g.fillStyle='#ffffff';star4(p[0],p[1],r,T*4)}
   if(h&&t>=1.53&&t<1.92){const p=tip(107),u=clamp((t-1.53)/.37,0,1);halo(p[0],p[1],8+14*u,mix(SP,'#ffffff',u),.9);g.fillStyle='#ffffff';star4(p[0],p[1],2+5*u,T*6)}
   scParts(c)}}};

/* ===== FIN[2], the axe: "Timber" (the owner gave no brief; the director's design). The heaviest weapon fells the boss like a woodsman: chop... chop...
   a coil with fire gathering on the axe head (the still beat), then one felling blow over the top. People fall backward as one rigid piece, slowly then all
   at once, and when they land flat the whole world jumps (zoom punch, the hero hops, two dust waves run along the floor). The golem topples like a tower
   and shatters into rocks while its core rolls out; the Count is spun by the chops, hooked out of the air and slammed to the floor - the one time he
   touches it - and his rapier sticks quivering in the floor. 3.40 s (the Count 4.00 s). The dust waves are drawn by the scene and hurt no one. ===== */
function faWave(x,y,d,col){
 const k=d/250;if(k>=1)return;
 for(const s of [-1,1]){g.save();g.translate(x+s*d,y);g.scale(s,1);g.globalAlpha=.75*(1-k);g.fillStyle=col;g.beginPath();g.moveTo(-26,0);g.quadraticCurveTo(-6,-16*(1-k*.5),8,0);g.closePath();g.fill();
  g.strokeStyle='#ffffff';g.lineWidth=1.6;g.beginPath();g.moveTo(-18,-3);g.quadraticCurveTo(-4,-15*(1-k*.5),7,-1);g.stroke();g.restore()}}
/* Carmine's rapier as drawB draws it (blade along +x from the guard at 0,0), for the one that flies out of his hand */
function faRap(x,y,a,al){
 if(!(al>0))return;g.save();g.translate(x,y);g.rotate(a);g.globalAlpha*=al;g.lineCap='round';
 g.globalAlpha*=.3;g.strokeStyle='#ff6680';g.lineWidth=6;g.beginPath();g.moveTo(4,0);g.lineTo(60,0);g.stroke();g.globalAlpha/=.3;
 g.lineWidth=2.6;g.beginPath();g.moveTo(2,0);g.lineTo(60,0);g.stroke();g.strokeStyle='rgba(255,255,255,.8)';g.lineWidth=1;g.beginPath();g.moveTo(6,0);g.lineTo(56,0);g.stroke();
 g.fillStyle='#caa24a';g.strokeStyle='#12060c';g.lineWidth=1;g.beginPath();g.arc(2,0,6,-PI/2,PI/2);g.closePath();g.fill();g.stroke();g.fillStyle='#ff2d55';circ(-1,0,1.8);g.fill();g.restore()}
FIN[2]=c=>{
 const gol=c.t==='golem',cnt=c.cnt,ps=c.ps,u0=c.hw+48,AX='#ffa040',DU='#e8d8b8';
 let f=c.hx<c.x?1:-1;const out=k=>c.x-k*u0<30||c.x-k*u0>WW-30||!cnt&&(c.x+k*c.h<20||c.x+k*c.h>WW-20);if(out(f)&&!out(-f))f=-f;else if(c.x-f*u0<30||c.x-f*u0>WW-30)f=-f;   /* the mark, and where the felled body lands, stay inside the hall */
 const M0=c.x-f*u0,Yb=cnt?G:scFloor(c.x,c.y),D=cnt?4:3.4,gc=gol?(c.o.ph>1?'#ff8a3a':'#5ae8e0'):'',T1=gol?2.25:2.13;
 c.pf=-f;if(cnt)c.pic=faCnt(c,'scx',0);
 const nob=cnt?faCnt(c,'scx',1):null,wd=ES[c.t]&&ES[c.t].wide,tl=wd?4:0,ph=c.h/ps;
 const KN=gol?[9,-6]:cnt?[10,-18]:[3.6,-9],K2=gol?[9,-5]:cnt?[2,-26]:[3.6,-11],HT=gol?[1,-26]:[1,-26-tl],BH=gol?[-13,0]:[-5,0],NK=[0,-47];
 const ty=(cnt?G-34:Yb)-c.py,q={a:1},pt=c.pt,wv=[];
 let h=null,aK=.5,aK2=.75,hk=null,Ho=null,pcs=null,core=null,rap=null,rot0=0,kb=-9,lie=0;
 const hero=(xo,pose)=>{PZ=Object.assign({x:M0+f*xo-P.x,y:Yb-P.y,f,nb:1},pose);return PZ};
 const STR=[-.6,.3,.5,.6],EAS=[-.15,.15,.2,.1],DSH=[-.8,.55,.85,.7],LOW=[-1.05,1.45,.95,1.55],TCK=[-.9,1.4,.3,1.3],SH=[7,-31];
 const hb=(ang,off)=>{const aa=clamp(ang,-2.8,1.8)*.7+.35;return[3.9+Math.cos(aa)*9.8+Math.cos(ang)*off,-38.6+Math.sin(aa)*9.8+Math.sin(ang)*off]};
 const arc=a=>[3.9+12*Math.cos(a),-38.6+12*Math.sin(a)];   /* the hand in a full swing: the arm straight out along the haft */
 const head=()=>[h.x+h.dx*48,h.y+h.dy*48];
 const tr=(a,b,t0,t1,t,fn)=>lerp(a,b,(fn||ease)(clamp((t-t0)/(t1-t0),0,1)));
 const upd=t=>{
  /* the picture: sways, is knocked back by each chop (about its back heel), falls rigid, bounces once; the Count spins instead and is hooked and slammed */
  q.dx=0;q.dy=ty*ease(t/.3);q.rot=0;q.pv=BH;q.sy=1;q.sx=1;q.wh=0;q.a=1;q.pic=null;
  if(!cnt){
   if(t<.5)q.rot=.03*Math.sin(TAU*2*t);
   else if(t<.93)q.rot=t<.53?-.12*(t-.5)/.03:tr(-.12,-.06,.53,.7,t);
   else if(t<1.58)q.rot=-.2*clamp((t-.93)/.03,0,1)+Math.sin(TAU*18*t)*.01-.06*(1-clamp((t-.93)/.03,0,1));
   else if(t<T1){const u=(t-1.58)/(T1-1.58);q.rot=-.2-1.37*u*u}
   else{const u=clamp((t-T1)/.17,0,1);q.rot=-1.57+.04*Math.sin(PI*u);q.dy-=6*Math.sin(PI*u)}
   q.a=1-clamp((t-2.75)/.3,0,1)}
  else{
   const s1=t<.5?0:TAU*eOut(clamp((t-.5)/.28,0,1)),s2=t<.93?0:PI*eOut(clamp((t-.93)/.22,0,1));q.sx=Math.cos(s1+s2)||.01;q.pv=[0,-20];
   q.rot=t<.5?0:t<.93?tr(0,.22,.5,.65,t)-tr(0,.3,.65,.85,t):tr(-.08,.14,.93,1.15,t);
   q.dy-=t<.93?0:tr(0,22,.93,1.12,t)-Math.sin(T*3)*1.5*clamp((t-1.12)/.1,0,1);
   if(t>=2.05)q.pic=nob;q.a=1-clamp((t-2.9)/.6,0,1)}
  let pz;
  if(t<.3){const e=eOut(t/.25),mv=Math.abs(c.hx-M0)>20&&t<.25;pz=hero((c.hx-M0)*f*(1-e),{y:(c.hy-Yb)*(1-e),legs:mv?DSH:EAS,ang:-2.25,hand:SH,lean:mv?.25*(1-e):-.05,back:[0,-34],air:c.hy<Yb-2&&e<1?1:0})}
  else if(t<.42){const e=ease((t-.3)/.12),a=lerp(-2.25,-2.8,e);pz=hero(0,{legs:EAS,ang:a,hand:faL(SH,hb(a,0),e),lean:lerp(-.05,-.1,e),sy:lerp(1,.96,e),back:[0,-34]})}
  else if(t<.75){const u=clamp((t-.42)/.1,0,1),e=ease(u);if(u<1){const Mp=faM(c,q);const z={x:M0+f*6-P.x,y:0,f,legs:DSH,lean:.2,off:0};aK=faAim(z,faPt(Mp,KN))+(cnt?0:.05)}
   pz=hero(6*e,{legs:faL(EAS,DSH,e),ang:lerp(-2.8,aK,e*e),lean:lerp(-.1,.2,e),sy:lerp(.96,1,e),back:[-2,-30]})}
  else if(t<1){const a=t<.85?tr(aK,-1.6,.75,.85,t):tr(-1.6,aK2,.85,.95,t,u=>u*u);if(t<.85){const Mp=faM(c,q);const z={x:M0+f*10-P.x,y:0,f,legs:DSH,lean:.22,off:0};aK2=faAim(z,faPt(Mp,K2))}
   pz=hero(tr(6,10,.75,.9,t),{legs:DSH,ang:a,lean:t<.85?tr(.2,.05,.75,.85,t):.22,back:[-2,-30]})}
  else if(t<1.5&&!cnt){const e=ease((t-1)/.12),a=lerp(aK2,2.7,e);pz=hero(tr(10,0,1,1.1,t),{legs:faL(DSH,LOW,ease((t-1)/.15)),ang:a,hand:faL(hb(a,0),arc(a),e),lean:lerp(.22,-.16,e),sy:lerp(1,.92,e),back:[2,-24]})}
  else if(t<1.45){const e=ease((t-1)/.45),a=lerp(aK2,-.75,ease((t-1)/.25));   /* the Count: the hero leaps up to him, the axe raised to hook his collar */
   pz=hero(lerp(10,14,e),{y:-40*Math.sin(PI/2*e),air:1,legs:faL(DSH,TCK,e),ang:a,hand:faL(hb(a,0),[16,-56],ease((t-1)/.25)),lean:lerp(.22,-.05,e),back:[-6,-44]})}
  else if(cnt&&t<2.55){const u=clamp((t-1.45)/.35,0,1),e=u*u,a=lerp(-.75,.72,e);
   pz=hero(14,{y:-40*(1-e),air:u<1?1:0,legs:u<1?faL(TCK,LOW,e):LOW,ang:a,hand:faL([16,-56],hb(a,0),ease(u)),lean:lerp(-.05,.3,e),sy:u<1?1:tr(.88,1,1.8,2,t),back:[-6,-40]})}
  else if(cnt){const e=ease((t-2.55)/.35),a=lerp(.72,-2.25,e);pz=hero(lerp(14,0,e),{legs:faL(LOW,EAS,e),ang:a,hand:faL(hb(.72,0),SH,e),lean:lerp(.3,-.05,e),back:[0,-34]})}
  else if(t<1.75){const u=clamp((t-1.5)/.08,0,1),a=t<1.58?lerp(2.7,6.38,u*u):tr(6.38,6.9,1.58,1.72,t,eOut),hp=clamp((t-1.5)/.2,0,1);
   pz=hero(tr(0,6,1.5,1.62,t),{y:-12*Math.sin(PI*hp),air:hp<1?1:0,legs:hp<1?faL(LOW,TCK,Math.sin(PI*hp)):LOW,ang:a,hand:arc(a),lean:lerp(-.16,.28,eOut(u)),sy:hp<1?1:.9,back:[2,-30]})}
  else if(t<2.4){const b=t>=T1?clamp((t-T1)/.27,0,1):0,up=b>0&&b<.45;   /* holds the follow-through; at TIMBER the world bounces him off his feet */
   pz=hero(6,{y:up?-8*Math.sin(PI*b/.45):0,air:up?1:0,legs:up?TCK:LOW,ang:6.9,hand:arc(6.9),lean:.28,sy:b===0?.9:up?1.08:lerp(.9,1,(b-.45)/.55),back:[2,-30]})}
  else{const e=ease((t-2.4)/.35),a=lerp(6.9,-2.25+TAU,e);pz=hero(lerp(6,0,e),{legs:faL(LOW,EAS,e),ang:a,hand:faL(arc(6.9),SH,e),lean:lerp(.28,-.05,e),back:[0,-34]})}
  h=faHand(pz);
  /* the Count hangs from the axe once it has hooked his collar, and is swung down onto his back (his picture turns about his collar) */
  if(cnt&&t>=1.45){const u=clamp((t-1.45)/.35,0,1),e=u*u,H=head();q.pv=NK;
   if(!hk){const p0=faPt(faM(c,q),NK);hk={dx:p0[0]-H[0],dy:p0[1]-H[1],r:q.rot}}
   q.rot=lerp(hk.r,1.57,ease(u));const p0=faPt(faM(c,q),NK),bo=t>=1.8?6*Math.sin(PI*clamp((t-1.8)/.15,0,1)):0;
   if(!Ho||t<1.8)Ho=[H[0]+hk.dx*(1-e)-f*4*e,H[1]+hk.dy*(1-e)-10*e];q.dx+=Ho[0]-p0[0];q.dy+=Ho[1]-p0[1]-bo}};
 const chop=k=>{const Mp=faM(c,q),p=faPt(Mp,k?K2:KN),x=c.x;impact(p[0],p[1],AX,0,.5);impact(p[0],p[1],'#ffffff',0,2);spark(p[0],p[1],'#ffb36b',8);
  if(gol){debris(p[0],p[1],'#8a9098',8);scPart(c,{k:'chunk',x:p[0],y:p[1],vx:f*(120+rnd()*80),vy:-160-rnd()*80,s:5,c:'#8a9098',l:1.2})}else if(cnt)spark(p[0],p[1],'#ffffff',6);else debris(p[0],p[1],th.dirt[0],4);
  if(k&&!cnt)for(const s of [-1,1])cracks.push({x:c.x+s*c.hw*.6,y:Yb,l:2});shake=Math.max(shake,6+k);kb=SCN.t;sfx('fin_axe_chop',{x,p:k?.9:1})};
 const timber=()=>{const Mp=faM(c,q),m=faPt(Mp,cnt?[0,-10]:[0,-ph*.5]),x=m[0],L=(cnt?90:ph*ps)*.5;lie=SCN.t;
  blast(x,cnt?120:90,cnt?'#ff2d55':AX,Yb);ring(x,Yb-4,cnt?200:160,cnt?AX:'#ffe0a0');ring(x,Yb-4,90,'#ffffff');cracks.push({x,y:Yb,l:3,big:1});
  for(let i=-1;i<=1;i++)debris(x+i*L*.7,Yb,cnt?'#4a4258':th.dirt[0],cnt?9:8);
  for(let i=0;i<10;i++)scPart(c,{k:'dust',x:x+(rnd()-.5)*L*2.2,y:Yb-6-rnd()*16,vx:(rnd()-.5)*80,vy:-8-rnd()*22,s:14+rnd()*10,c:DU,l:1.2+rnd()*.5});
  wv.push({x,t:SCN.t});SCN.zs+=.07;shake=Math.max(shake,gol||cnt?22:20);flash=Math.max(flash,cnt?.3:.18)};
 const beats=[[0,()=>{sfx('fin_start',{x:c.x});SCN.z=1.12;SCN.fx=(M0+c.x)/2;SCN.fy=Yb-55}],[0,D,()=>upd(SCN.t)],[.1,()=>sfx('fin_axe_heft',{x:M0})],
  [0,.3,()=>{if(h&&rnd()<.35){const p=head();scPart(c,{k:'mote',x:p[0]+(rnd()-.5)*14,y:p[1],vx:(rnd()-.5)*20,vy:-40-rnd()*40,s:2.5,c:AX,l:.6})}}],
  [.5,()=>chop(0)],[.93,()=>{chop(1);if(!cnt)sfx('fin_axe_creak',{x:c.x})}]];
 if(!cnt)beats.push([1,1.5,u=>{SCN.z=1.12+.06*ease(u)}],[1.05,()=>sfx('fin_axe_coil',{x:M0})],
  [1.58,()=>{const Mp=faM(c,q),p=faPt(Mp,HT);impact(p[0],p[1],AX,1,.2);impact(p[0],p[1],'#ffffff',1,1.7);ring(p[0],p[1],50,AX);spark(p[0],p[1],gol?gc:AX,14);shake=Math.max(shake,8);
   if(gol){debris(p[0],p[1],'#8a9098',8)}SCN.fx+=f*30;sfx('fin_axe_fell',{x:c.x})}],
  [T1,()=>{timber();if(gol){shatter();sfx('fin_axe_shatter',{x:c.x})}else sfx('fin_axe_timber',{x:c.x,k:c.t==='champion'?'plate':undefined})}],
  [2.7,()=>sfx('fin_axe_shoulder',{x:M0})],[3.05,()=>sfx('fin_end')]);
 if(gol)beats.push([2.4,()=>sfx('fin_axe_core_roll',{x:c.x})]);
 if(cnt)beats.push([1,1.45,u=>{SCN.z=1.12+.06*ease(u);SCN.fy=Yb-55-30*ease(u)}],[1.05,()=>sfx('fin_axe_coil',{x:M0})],[1.45,()=>{sfx('fin_axe_hook',{x:c.x});const p=head();spark(p[0],p[1],'#ffffff',6);impact(p[0],p[1],AX,0,.8)}],
  [1.45,1.8,u=>{SCN.fy=Yb-85+45*u*u}],
  [1.8,()=>{timber();sfx('fin_count_earth',{x:c.x});SCN.z=1.2}],
  [2.05,()=>{const Mp=faM(c,q),p=faPt(Mp,[10,-18]),x1=clamp(Ho[0]+f*112,30,WW-30);rap={x0:p[0],y0:p[1],x1,y1:Yb-52,t:SCN.t};spark(p[0],p[1],'#ffffff',6);sfx('fin_count_rapier_fly',{x:p[0]})}],
  [2.55,()=>{debris(rap.x1,Yb,'#4a4258',6);spark(rap.x1,Yb-4,'#ffffff',8);sfx('fin_count_rapier_twang',{x:rap.x1});SCN.fx=(M0+rap.x1)/2}],
  [2.7,()=>sfx('fin_axe_shoulder',{x:M0})],[3.65,()=>sfx('fin_end')]);
 /* the golem shatters where it lands: four cuts (under the head, both shoulders, the waist) make five rocks that scatter and roll; its core rolls out last */
 const shatter=()=>{const p=scSnap(c),k=p.cv.width/p.w,cv=document.createElement('canvas');cv.width=p.cv.width;cv.height=p.cv.height;const x=cv.getContext('2d');x.drawImage(p.cv,0,0);
  x.fillStyle='#3a4046';x.beginPath();x.arc((1-p.ox)*k,(-26-p.oy)*k,5.5*k,0,TAU);x.fill();c.pic={cv,ox:p.ox,oy:p.oy,w:p.w,h:p.h};
  const W2=(bx,by,a)=>({x:c.px+c.pf*ps*bx,y:c.py+ps*by,a}),Mp=faM(c,q);
  pcs=scCut(c,[W2(0,-41,0),W2(-13,-30,PI/2),W2(13,-30,PI/2),W2(0,-15,0)]).map(r=>{const w=faPt(Mp,[r.cx,r.cy]);return{r,x:w[0],y:w[1],a:0,vx:f*(20+rnd()*70)*(rnd()<.25?-.5:1),vy:-60-rnd()*120,va:0,rd:Math.max(4,.3*Math.min(r.bw,r.bh)*ps)}});
  rot0=q.rot;const cw=faPt(Mp,[1,-26]);core={x:cw[0],y:cw[1],vx:f*60,vy:-140,a:0};scBurst(c,cw[0],cw[1])};
 return{d:D,beats,
  go(){P.x=M0;P.y=Yb;P.on=true;P.vy=0;P.dash=0;P.f=f;SCN.fx=(M0+c.x)/2;SCN.fy=Yb-55;upd(0)},
  tick(dt){scTick(c,dt);for(const p of c.pt)p.l=Math.min(p.l,D-SCN.t-.05);
   if(pcs)for(const p of pcs){p.vy+=900*dt;p.x+=p.vx*dt;p.y+=p.vy*dt;p.a+=p.va*dt;const fl=Yb-p.rd;if(p.y>fl){p.y=fl;if(p.vy>0)p.vy*=-.25;p.vx*=Math.pow(.15,dt);p.va=p.vx/p.rd*c.pf*-1}}
   if(core){core.vy+=900*dt;core.x+=core.vx*dt;core.y+=core.vy*dt;if(core.y>Yb-8){core.y=Yb-8;if(core.vy>0)core.vy*=-.3;core.vx*=Math.pow(.25,dt)}core.a+=core.vx*dt/8}},
  bk(){const t=SCN.t;
   if(!cnt&&t>=1.58&&t<T1+.5){const H0=faPt(faM(c,{pv:BH,rot:0,dy:ty}),BH),r=c.h,a0=-PI/2,a1=a0+f*clamp((t-1.58)/(T1-1.58),0,1)**2*1.37+f*.2;
    g.save();g.globalAlpha=.25*(1-clamp((t-T1)/.5,0,1));g.strokeStyle=AX;g.lineWidth=4;g.lineCap='round';g.beginPath();g.arc(H0[0],H0[1],r,Math.min(a0,a1),Math.max(a0,a1));g.stroke();g.restore()}
   for(const w of wv)faWave(w.x,Yb,520*(t-w.t),DU);
   if(!pcs)faPic(c,q);
   if(pcs){const al=1-clamp((t-2.8)/.25,0,1);g.save();g.globalAlpha*=al;for(const p of pcs){g.save();g.translate(p.x,p.y);g.scale(c.pf,1);g.rotate(rot0+p.a);g.scale(ps,ps);g.drawImage(p.r.cv,p.r.x0-p.r.cx,p.r.y0-p.r.cy,p.r.bw,p.r.bh);g.restore()}
    if(core){const k=clamp((t-2.25)/.65,0,1),cc=mix(gc,'#6c727a',k);halo(core.x,core.y,26*(1-k)+4,gc,.8*(1-k));g.fillStyle=cc;g.strokeStyle='#14181c';g.lineWidth=1.2;circ(core.x,core.y,8);g.fill();g.stroke();
     g.fillStyle='rgba(255,255,255,'+(.7*(1-k)).toFixed(2)+')';circ(core.x+Math.cos(core.a)*3,core.y+Math.sin(core.a)*3,2.2);g.fill()}g.restore()}
   if(rap){const t2=t-rap.t,u=clamp(t2/.5,0,1),x=lerp(rap.x0,rap.x1,u),y=lerp(rap.y0,rap.y1,u)-70*Math.sin(PI*u),qv=u<1?0:.08*Math.exp(-(t2-.5)*4)*Math.sin((t2-.5)*TAU*14);
    faRap(x,y,PI/2+(1-u)*TAU*2*f+qv,1-clamp((t-3.3)/.35,0,1))}},
  fr(){const t=SCN.t;
   if(h&&(t>=1&&t<1.58)){const p=head(),u=clamp((t-1)/.45,0,1),fl=.8+.2*Math.sin(T*40);halo(p[0],p[1],10+30*u,AX,.95*fl);halo(p[0],p[1],5+10*u,'#ffffff',.7*u);pillar(p[0],p[1]+6,22*u,58*u*fl,AX,.75);g.fillStyle='#ffffff';star4(p[0],p[1],3+7*u,T*5)}
   if(gol&&!pcs&&t>=.5){q.ov=()=>{const n=t<.93?.6:1;g.fillStyle='#1c2024';g.beginPath();g.moveTo(13.5,-9.5*n);g.lineTo(13.5,-2+(1-n)*2);g.lineTo(13.5-7*n,-5.5);g.closePath();g.fill()}}
   scParts(c)}}};
/* the sounds of these two scenes (fin_start and fin_end are the shared finisher cues). fin_boss_fall is shared with other finishers: defined here only if
   no one else has given it a sound */
sfxDef({
 fin_spear_ready:{w:'spear finisher: the guard is set, a steel ring',g:'Scenes',rv:.3,L:[{ring:'metal',f:1500,a:.002,d:.6,v:.3},{noise:'white',hp:5000,d:.03,v:.15}]},
 fin_spear_jab:{w:'spear finisher: each of the twelve jabs, a short wood-and-steel tok (rises a little each time)',g:'Scenes',vr:[1,10],L:[{noise:'white',bp:[1800,3200],q:3,a:.005,d:.06,c:2,v:.45},{ring:'wood',f:520,d:.08,v:.3},{tone:'sine',f:[180,90],d:.05,c:3,v:.35}]},
 fin_spear_parried:{w:'spear finisher: Count Carmine parries a jab, a bright clang',g:'Scenes',v:0.8,rv:.25,L:[{ring:'metal',f:1350,a:.001,d:.45,v:.38},{noise:'white',hp:4000,d:.04,v:.3},{tone:'sine',f:[260,180],d:.05,v:.2}]},
 fin_spear_charge:{w:'spear finisher: the spear cocks back, a rising whine',g:'Scenes',v:2,L:[{tone:'sine',f:[500,1400],vib:[12,.3],a:.15,h:.15,d:.37,c:1,v:.18},{noise:'white',bp:[1500,5000],q:4,a:.2,d:.37,c:1,v:.15}]},
 fin_spear_pierce:{w:'spear finisher: the pierce, a dry crack and a long ringing note',g:'Scenes',v:0.72,rv:.45,L:[{noise:'white',bp:[3000,1200],q:1,a:.001,d:.12,c:3,v:.6,x:.3},{tone:'sine',f:[140,50],d:.2,c:3,v:.5},{ring:'metal',f:880,t:.02,d:1.6,v:.3},{ring:'glass',f:1760,t:.03,d:1.2,v:.12}]},
 fin_spear_answer:{w:'spear finisher: the twelve jab stars light up, a run of tiny chimes',g:'Scenes',v:1.6,rv:.4,L:[{ring:'glass',f:1400,n:12,s:.0275,ps:1,fa:1,d:.25,v:.14}]},
 fin_spear_rip:{w:'spear finisher: the spear is pulled out, a scrape',g:'Scenes',v:3,L:[{noise:'pink',bp:[900,2400],q:1.5,a:.01,d:.18,c:1.5,v:.45},{tone:'saw',f:[160,260],lp:1200,d:.12,v:.1}]},
 fin_spear_plant:{w:'spear finisher: the butt of the spear thunks into the floor',g:'Scenes',v:0.75,L:[{ring:'wood',f:300,d:.18,v:.38},{tone:'sine',f:[130,60],d:.12,c:3,v:.45},{noise:'brown',lp:600,d:.08,v:.35}]},
 fin_spear_sink:{w:'spear finisher: the golem sinks knee-deep, a deep grinding settle',g:'Scenes',rv:.3,L:[{noise:'brown',lp:[700,200],trem:[22,.5],a:.05,d:.6,c:1.5,v:.65},{tone:'sine',f:[70,38],a:.03,d:.55,v:.45},{noise:'pink',bp:400,q:1.5,a:.1,d:.5,v:.3,x:.3}]},
 fin_spear_raise:{w:'spear finisher: Count Carmine is heaved up on the spear, a strained heave',g:'Scenes',v:2.4,L:[{tone:'saw',f:[110,160],lp:700,u:15,wob:[6,.4],a:.1,d:.6,c:1.2,v:.2},{noise:'pink',bp:[400,900],q:1,a:.2,d:.6,c:1,v:.25}]},
 fin_count_motes:{w:'finisher: Count Carmine rises away as crimson motes, a sigh of sparks',g:'Scenes',v:2.2,rv:.5,L:[{noise:'white',bp:[600,4000],q:1.2,a:.2,h:.2,d:.9,c:1.2,v:.3},{tone:'sine',f:[600,1400],vib:[8,.5],a:.15,d:.9,v:.08},{ring:'glass',f:2000,n:5,s:.13,ps:2,t:.1,d:.2,v:.06}]},
 fin_axe_heft:{w:'axe finisher: the axe settles on the shoulder, a heavy grip creak',g:'Scenes',v:1.5,L:[{noise:'pink',bp:600,q:4,trem:[30,.7],a:.03,d:.25,c:1.2,v:.35},{ring:'wood',f:180,t:.15,d:.15,v:.2}]},
 fin_axe_chop:{w:'axe finisher: a chop bites, a deep thock into wet oak',g:'Scenes',v:0.8,vr:[1,10],L:[{ring:'wood',f:220,d:.2,c:3,v:.38},{tone:'sine',f:[160,55],d:.16,c:3,v:.6,x:.2},{noise:'pink',bp:[1400,500],q:1,d:.1,v:.5}]},
 fin_axe_creak:{w:'axe finisher: the boss tips like a tree, a long creaking trunk',g:'Scenes',v:1.8,rv:.3,L:[{tone:'saw',f:[95,70],lp:900,trem:[24,.8],wob:[5,1.5],a:.08,h:.3,d:.65,c:1.2,v:.25},{noise:'pink',bp:700,q:5,trem:[24,.8],a:.1,d:.6,c:1,v:.2}]},
 fin_axe_coil:{w:'axe finisher: the coil, fire gathers on the axe head, a deep rising breath',g:'Scenes',L:[{noise:'brown',lp:[300,2200],a:.3,h:.1,d:.5,c:1.2,v:.55},{noise:'white',bp:[600,2500],q:.8,trem:[18,.4],a:.25,d:.5,c:1.2,v:.25},{tone:'sine',f:[60,110],a:.3,d:.5,v:.3}]},
 fin_axe_fell:{w:'axe finisher: the felling blow, a whump and a rising whoosh',g:'Scenes',L:[{noise:'pink',bp:[300,1600],q:1.2,a:.04,d:.3,c:1.5,v:.6},{tone:'sine',f:[120,45],t:.05,d:.2,c:3,v:.6,x:.2},{noise:'white',bp:[700,2500],q:1.5,t:.1,a:.15,d:.4,c:1,v:.3}]},
 fin_axe_timber:{w:'axe finisher: TIMBER, the felled boss hits the ground, a huge thud with a wooden crack',g:'Scenes',v:0.4,rv:.5,L:[{tone:'sine',f:[80,28],d:.7,c:2,v:.9,x:.4},{noise:'brown',lp:[1500,150],d:.8,c:1.6,v:.8},{noise:'white',bp:[2500,800],q:1,d:.12,c:3,v:.5,x:.3},{ring:'wood',f:160,d:.4,v:.35}]},
 fin_axe_timber_plate:{w:'axe finisher: TIMBER for the armoured champion, the thud with a clang of plate',g:'Scenes',v:0.36,rv:.5,L:[{tone:'sine',f:[80,28],d:.7,c:2,v:.9,x:.4},{noise:'brown',lp:[1500,150],d:.8,c:1.6,v:.75},{noise:'white',bp:[2500,800],q:1,d:.12,c:3,v:.45,x:.3},{ring:'bell',f:520,t:.01,d:1.2,v:.3},{ring:'metal',f:780,d:.6,v:.25}]},
 fin_axe_shoulder:{w:'axe finisher: the axe goes back on the shoulder, a heavy resting clunk',g:'Scenes',L:[{ring:'metal',f:340,d:.2,c:3,v:.3},{tone:'sine',f:[130,80],d:.1,c:3,v:.35},{noise:'pink',bp:900,d:.05,v:.3}]},
 fin_axe_shatter:{w:'axe finisher: the golem shatters as it lands, a rockslide',g:'Scenes',v:0.48,rv:.4,L:[{noise:'brown',lp:[2000,300],d:1,c:1.5,v:.75,x:.3},{noise:'pink',bp:1500,q:1,trem:[35,.7],d:.8,c:1.3,v:.45},{ring:'wood',f:400,n:6,s:.07,ps:[0,-3,2,-5,1,-7],d:.12,v:.25},{tone:'sine',f:[90,35],d:.5,v:.6}]},
 fin_axe_core_roll:{w:'axe finisher: the golem\'s core rolls out, a ceramic hum that fades',g:'Scenes',v:2,L:[{tone:'tri',f:[330,300],trem:[14,.5],a:.05,d:.8,c:1.2,v:.2},{ring:'glass',f:990,n:4,s:.16,fa:.7,d:.2,v:.12}]},
 fin_axe_hook:{w:'axe finisher: the axe hooks Count Carmine\'s collar, a metal catch',g:'Scenes',L:[{ring:'metal',f:900,a:.001,d:.35,v:.38},{noise:'white',bp:2500,q:2,d:.05,v:.35},{tone:'sine',f:[300,200],d:.06,v:.2}]},
 fin_count_earth:{w:'axe finisher: Count Carmine is slammed to the floor, a colossal impact that shakes the castle',g:'Scenes',v:0.33,rv:.7,L:[{tone:'sine',f:[70,24],d:1.2,c:1.6,v:1,x:.4},{noise:'brown',lp:[2000,120],trem:[11,.35],d:1.4,c:1.5,v:.85},{noise:'white',bp:[3000,700],q:.8,d:.2,c:3,v:.5,x:.4},{ring:'gong',f:110,t:.02,d:2,v:.35}]},
 fin_count_rapier_fly:{w:'axe finisher: Count Carmine\'s rapier spins away, a whistling whirl',g:'Scenes',v:3.5,L:[{noise:'white',bp:[2500,5000],q:4,trem:[16,.8],a:.03,d:.45,c:1,v:.35}]},
 fin_count_rapier_twang:{w:'axe finisher: the rapier sticks in the floor, a bite into stone and a ringing wobble',g:'Scenes',rv:.35,L:[{noise:'white',hp:3000,d:.04,v:.4},{tone:'sine',f:[500,200],d:.05,c:3,v:.35},{ring:'metal',f:1500,vib:[14,.6],t:.02,d:1.1,v:.3},{tone:'tri',f:760,trem:[14,.7],t:.02,d:.9,c:1.5,v:.15}]}});
if(!SFX.fin_boss_fall)sfxDef({fin_boss_fall:{w:'finisher: a fallen boss hits the ground',g:'Scenes',v:.8,L:[{tone:'sine',f:[110,40],d:.25,c:3,v:.7,x:.2},{noise:'brown',lp:[1200,250],d:.3,v:.6},{noise:'pink',bp:800,d:.06,v:.3}]}});
