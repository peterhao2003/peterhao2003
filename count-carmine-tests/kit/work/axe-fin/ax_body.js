/* the edge of the axe's lower blade for the hero's pose pz, in the world (the twin blades reach 29 units across the haft, 46 along it from the grip) */
function faxEdge(pz){const h=faHand(pz),s=Math.sin(h.a),k=Math.cos(h.a);return[h.x+46*h.dx-29*h.f*s,h.y+46*h.dy+29*k]}
/* the floor split by the blow: a jagged crack running out on each side of x, made once */
function faxSplit(x,y,len){const S=[];for(const d of [-1,1]){const p=[[x,y+1]];let u=0;while(u<len){u+=7+rnd()*9;p.push([x+d*u,y+2+rnd()*6*(1-u/len)])}S.push(p)}return S}
/* the split drawn: run (0..1) of its length, glowing from inside by gl (0..1), faded to a */
function faxCrack(S,run,gl,a){
 if(!(a>0))return;const al=g.globalAlpha*a;g.save();g.lineJoin='round';g.lineCap='round';
 for(const p of S){const n=Math.min(p.length-1,Math.ceil((p.length-1)*run));if(n<1)continue;g.beginPath();for(let i=0;i<=n;i++)g[i?'lineTo':'moveTo'](p[i][0],p[i][1]);
  g.globalAlpha=al;g.strokeStyle='#140a06';g.lineWidth=3.4;g.stroke();
  if(gl>0){g.globalCompositeOperation='lighter';g.globalAlpha=al*gl;g.strokeStyle='#ffa040';g.lineWidth=1.8;g.stroke();g.globalAlpha=al*gl*gl;g.strokeStyle='#ffffff';g.lineWidth=.7;g.stroke();g.globalCompositeOperation='source-over'}}
 g.restore()}
/* slabs of floor burst up round the buried blade [{x,w,h,a (lean, + to the right),c}], standing k (0..1) of their height, faded to a, lit from below by gl */
function faxSlabs(S,y,k,a,gl){
 if(!(k>0&&a>0))return;const al=g.globalAlpha;g.globalAlpha=al*a;g.lineJoin='round';g.lineWidth=1.1;g.strokeStyle=OL;
 if(gl>0)for(const s of S)halo(s.x,y+1,s.w*1.3,'#ffa040',.7*gl);   /* the glow of the split under them */
 for(const s of S){const h=s.h*k,dx=Math.sin(s.a)*h,dy=Math.cos(s.a)*h,x0=s.x-s.w/2,x1=s.x+s.w/2;
  g.fillStyle=s.c;g.beginPath();g.moveTo(x0,y+3);g.lineTo(x0+dx,y+3-dy);g.lineTo(x1+dx*.9,y+3-dy*.82);g.lineTo(x1,y+3);g.closePath();g.fill();g.stroke();
  g.fillStyle='rgba(255,255,255,.2)';g.beginPath();g.moveTo(x0+dx,y+3-dy);g.lineTo(x1+dx*.9,y+3-dy*.82);g.lineTo(x1+dx*.75,y+3-dy*.62);g.lineTo(x0+dx*.85,y+3-dy*.8);g.closePath();g.fill()}
 g.globalAlpha=al}
FIN[2]=c=>{
 const gol=c.t==='golem',cnt=c.cnt,ps=c.ps,u0=c.hw+48,AX='#ffa040',DU='#e8d8b8',CR='#ff2846';
 const Yb=cnt?G:scFloor(c.x,c.y);c.y=Yb;   /* the floor under the boss (one cut down in mid-air is drawn falling to it); the scene's particles bounce on it */
 const S1=cnt?.25:0,S2=cnt?.35:0,D=4.2+S1+S2+(cnt?.1:0);   /* the Count: a longer still beat, a longer hang and tail (4.9 s) */
 /* TH heave, TS still beat, TR run-up, TJ leap, TA apex, TW the swing, TI the blow, TP the hero strains at the buried axe, TQ wrenches it free (the halves
    part), TD drags it back, TK heaves it onto the shoulder, TL the weight lands there */
 const TH=.5,TS=.95,TR=1.4+S1,TJ=1.62+S1,TA=1.84+S1,TW=1.92+S1,TI=2.02+S1,TP=2.7+S1+S2,TQ=2.88+S1+S2,TD=3+S1+S2,TK=3.35+S1+S2,TL=3.6+S1+S2;
 const LOW=[-1.05,1.45,.95,1.55],EAS=[-.15,.15,.2,.1],DSH=[-.8,.55,.85,.7],TCK=[-.9,1.4,.3,1.3],STR=[-.6,.3,.5,.6],ST2=[.4,.55,-.5,.3],WID=[-.55,.7,.55,.5],BRC=[-.75,.35,.8,.15],
  ENDL=[-.3,.25,.35,.15],SH=[7,-31],OV=[-2,-59],OV2=[-6,-57],UP=[12,-62],AH=-2.55;   /* AH: the axe held high over the head, its blade behind and above it */
 const hb=a=>{const aa=clamp(a,-2.8,1.8)*.7+.35;return[3.9+Math.cos(aa)*9.8,-38.6+Math.sin(aa)*9.8]};   /* the hand where drawP puts it for angle a */
 const arc=a=>[3.9+12*Math.cos(a),-38.6+12*Math.sin(a)];   /* the hand in a full swing: the arm straight out along the haft */
 const two=(h,a)=>[h[0]-7*Math.cos(a),h[1]-7*Math.sin(a)];   /* the free hand on the haft below the other: a two-handed grip */
 const solve=(fn,y,lo,hi)=>{for(let i=0;i<24;i++){const m=(lo+hi)/2;if(faxEdge(fn(m))[1]<y)lo=m;else hi=m}return(lo+hi)/2};
 /* the impact pose: a deep crouch, the haft about level, the lower blade's edge 9 into the floor. AI its angle, us its distance from the boss's centre */
 const pzI=a=>({f:1,x:0,y:Yb-P.y,legs:LOW,lean:.3,sy:.9,ang:a,hand:arc(a)});
 const AI=solve(pzI,Yb+9,-1,.9),us=Math.max(c.hw*.75+24,faxEdge(pzI(AI))[0]-P.x);
 /* the side: the end mark u0 (as before) must be inside the hall; the side whose marks stand on the boss's own floor and leave the longer run-up wins */
 const inH=x=>x>=30&&x<=WW-30,onF=x=>scFloor(x,Yb-2)===Yb,u1=c.hw+125;
 const side=k=>{if(!inH(c.x-k*u0))return{s:-1,ub:u0+20};let a=0,b=0;
  for(let u=u1;u>=u0+20;u-=6){const x=c.x-k*u;if(!inH(x))continue;if(!b)b=u;if(onF(x)){a=u;break}}
  const ub=a||b||u0+20;return{s:(onF(c.x-k*u0)?200:0)+(onF(c.x-k*us)?100:0)+ub,ub}};
 let f=c.hx<c.x?1:-1;if(side(-f).s>side(f).s+40)f=-f;
 /* the marks: ub the heave, ut the take-off, us the blow, u0 the end. Yh, Ys, Ye: the floor under the heave, the blow and the end mark */
 const ub=side(f).ub,ut=Math.max(us+20,Math.min(ub-14,us+55)),X=u=>c.x-f*u,M0=X(u0),Ye=scFloor(M0,Yb-2),Ys=scFloor(X(us),Yb-2),Yh=scFloor(X(ub),Yb-2);
 const Ja=c.h+(cnt?36:30),AD=solve(a=>({f:1,x:0,y:Ye-P.y,legs:STR,lean:.1,ang:a,hand:hb(a)}),Ye+1,-.5,1.4);   /* the leap's height; AD: the axe dragged, its blade on the floor */
 c.pf=-f;if(cnt)c.pic=faCnt(c,'scx',0);   /* the picture faces the hero */
 const nob=cnt?faCnt(c,'scx',1):null,ty=(cnt?G-34:Yb)-c.py,q={a:1},pt=c.pt,wv=[],gl=[],hv=[{s:1,pv:cnt?[8,30]:gol?[13,0]:[6,0]},{s:-1,pv:cnt?[-8,30]:gol?[-13,0]:[-5,0]}];
 const gc=gol?(c.o.ph>1?'#ff8a3a':'#5ae8e0'):'';
 let sm=null,h=null,pcs=null,core=null,rap=null,spl=null,slabs=null,E0=null,dim=0,gap=0;
 const hero=(u,y,pz)=>{PZ=Object.assign({x:X(u)-P.x,y:y-P.y,f,nb:1},pz);return PZ};
 const head=()=>[h.x+h.dx*46,h.y+h.dy*46];
 const tw=(a,b,t0,t1,t,fn)=>lerp(a,b,(fn||ease)(clamp((t-t0)/(t1-t0),0,1)));
 const upd=t=>{
  /* the boss's whole picture until the blow: it sways, freezes in the still beat and shrinks back from the leap; the Count floats up in alarm */
  const fz=1-clamp((t-TS)/.12,0,1);
  q.dx=0;q.dy=ty*ease(t/.3);q.pv=hv[1].pv;q.sy=1;q.wh=0;q.a=1;q.rot=.03*Math.sin(TAU*2*t)*fz-.07*ease((t-TJ)/(TI-TJ));
  if(cnt)q.dy+=Math.sin(t*3)*1.5*fz-8*ease((t-TS)/(TJ-TS));
  /* after the blow, the two halves: they stand for the slow beat while the seam opens, then part (and drop into the floor, break up or turn to bats) */
  if(t>=TI){const hg=ease((t-TI)/(TQ-TI)),op=clamp((t-TQ)/.28,0,1),sk=clamp((t-TQ-.08)/.36,0,1),sq=1-.06*(1-clamp((t-TI)/.2,0,1));
   const sl=eOut((t-TI)/.09);gap=4*sl+1.5*hg+4*op;
   for(const v of hv){v.rot=v.s*(.05*hg+.3*op*op);v.dx=-f*v.s*gap+(t<TQ?Math.sin(t*60+v.s)*.5*hg:0);v.dy=ty+(cnt?5:0)+(v.s>0?5*sl:0)+(gol||cnt?0:(c.h+24)*sk*sk);v.sy=sq;v.a=cnt?1-clamp((t-TQ-.12)/.14,0,1):1}}   /* the front half slips down the cut */
  /* the hero: u the distance from the boss's centre, y the feet */
  let u,y,pz;
  if(t<.25){const e=eOut(t/.22),uh=(c.x-c.hx)*f,mv=Math.abs(uh-ub)>20&&e<1;u=lerp(uh,ub,e);y=lerp(c.hy,Yh,e);pz={legs:mv?DSH:EAS,air:y<Yh-2?1:0,ang:lerp(-.3,.3,e),lean:mv?-.12:0,back:[0,-34]}}
  else if(t<TH){const e=ease((t-.25)/(TH-.25)),a=lerp(.3,1,e),hd=hb(a);u=ub;y=Yh;pz={legs:faL(EAS,WID,e),ang:a,hand:hd,back:two(hd,a),lean:lerp(0,.2,e),sy:lerp(1,.93,e)}}   /* the dip */
  else if(t<TS){const v=(t-TH)/(TS-TH),e=ease(v),a=lerp(1,AH,e),hd=faL(hb(a),OV,ease(clamp(v*1.6-.3,0,1)));u=ub+4*e;y=Yh;   /* the heave over the head */
   pz={legs:faL(WID,BRC,e),ang:a,hand:hd,back:two(hd,a),lean:lerp(.2,-.3,e),sy:v<.5?lerp(.93,1.04,ease(v*2)):lerp(1.04,.97,ease(v*2-1))}}
  else if(t<TR){u=ub+4;y=Yh;pz={legs:BRC,ang:AH,hand:OV,back:two(OV,AH),lean:-.3,sy:.97+.006*Math.sin(TAU*1.4*(t-TS))}}   /* the still beat */
  else if(t<TJ){const v=(t-TR)/(TJ-TR),ph=v*3,k=Math.floor(ph)%2,e=ease(ph%1),a=lerp(AH,AH-.15,v);u=lerp(ub+4,ut,v);y=Yh-3*Math.abs(Math.sin(PI*ph));   /* three strides */
   pz={legs:k?faL(ST2,STR,e):faL(STR,ST2,e),ang:a,hand:OV,back:two(OV,a),lean:lerp(-.3,.2,ease(Math.min(1,v*2.5))),sy:1}}
  else if(t<TW){const v=clamp((t-TJ)/(TA-TJ),0,1),w=ease((t-TJ)/(TW-TJ)),ap=clamp((t-TA)/(TW-TA),0,1),a=lerp(AH-.15,-3.4,w),hd=faL(OV,OV2,w);   /* the leap and the apex */
   u=lerp(ut,us+8,w);y=lerp(Yh,Yb-Ja,eOut(v))-2*Math.sin(PI*ap);pz={air:1,legs:faL(DSH,TCK,ease(Math.min(1,v*1.6))),ang:a,hand:hd,back:two(hd,a),lean:lerp(.2,-.38,ease(v)),sy:1}}
  else if(t<TI){const v=(t-TW)/(TI-TW),a=lerp(-3.4,AI,Math.pow(v,1.25)),e=ease(v),hd=e<.5?faL(OV2,UP,e*2):faL(UP,arc(AI),e*2-1);   /* the swing over the top */
   u=lerp(us+8,us,v);y=lerp(Yb-Ja,Yb,v*v);pz={air:1,legs:faL(TCK,LOW,v*v),ang:a,hand:hd,back:two(hd,a),lean:lerp(-.38,.3,e),sy:1}}
  else if(t<TQ){const v=clamp((t-TP)/(TQ-TP),0,1),j=Math.sin(t*75)*(.7*clamp(1-(t-TI)/.3,0,1)+.8*v),a=AI+.1*v,hd=arc(a);   /* the slow beat, then the strain */
   u=us+j*.6;y=lerp(Yb,Ys,clamp((t-TI-.05)/.3,0,1)**2);pz={legs:faL(LOW,BRC,.3*v),ang:a,hand:hd,back:two(hd,a),lean:.3-.12*v,sy:t<TP?tw(.9,.95,TI,TI+.25,t):lerp(.95,.98,v)}}
  else if(t<TD){const v=(t-TQ)/(TD-TQ),e=eOut(v),a=lerp(AI+.1,-.7,e),hd=faL(arc(AI+.1),hb(-.7),e);u=us+8*e;y=Ys-5*Math.sin(PI*v);   /* wrenched free */
   pz={air:y<Ys-1?1:0,legs:faL(faL(LOW,BRC,.3),EAS,e),ang:a,hand:hd,back:two(hd,a),lean:lerp(.18,-.18,e),sy:1}}
  else if(t<TK){const v=(t-TD)/(TK-TD),ph=v*2,k=Math.floor(ph)%2,e=ease(ph%1),a=lerp(-.7,AD,ease(Math.min(1,v*3))),hd=hb(a);   /* dragged back, the blade scraping */
   u=lerp(us+8,u0,ease(v));y=lerp(Ys,Ye,ease(v));pz={legs:k?faL(ST2,STR,e):faL(STR,ST2,e),ang:a,hand:hd,back:two(hd,a),lean:lerp(-.18,.1,ease(Math.min(1,v*3))),sy:1}}
  else if(t<TL){const e=ease((t-TK)/(TL-TK)),a=lerp(AD,-2.25,e),hd=faL(hb(AD),SH,e);u=u0;y=Ye;   /* heaved onto the shoulder */
   pz={legs:faL(STR,ENDL,e),ang:a,hand:hd,back:faL(two(hb(AD),AD),[0,-34],e),lean:lerp(.1,-.08,e),sy:1}}
  else{const v=clamp((t-TL)/.3,0,1);u=u0;y=Ye;   /* the weight lands on the shoulder, then slow breaths */
   pz={legs:ENDL,ang:-2.25,hand:SH,back:[0,-34],lean:-.08,sy:1-.07*Math.sin(PI*v)+(v>=1?.01*Math.sin(TAU*1.4*(t-TL-.3)):0)}}
  hero(u,y,pz);h=faHand(PZ);
  if(t>=TW&&t<=TI+.001){const A=Math.atan2(h.dy,h.dx);sm={x:h.x-h.dx*12,y:h.y-h.dy*12,a:A,d:sm?sm.d+Math.abs(A-sm.a):0}}   /* the swing's smear: centred on the shoulder, d how far it has swept */
  dim=t<TR?.5*ease((t-.55)/.4):t<TI?lerp(.5,.25,ease((t-TR)/(TI-TR))):.3*(1-clamp((t-TI)/.6,0,1));
  /* the camera: on the hero for the heave and the still beat, up with the leap, then on the blow */
  const up=Yh-Yb>40,fy0=up?(Yh+Yb)/2-70:Yh-62;   /* up: the boss stands on a platform above the heave: keep both in the picture */
  if(t<TH){SCN.z=up?1.12:1.18;SCN.fx=(X(ub)+c.x)/2;SCN.fy=fy0}
  else if(t<TR){SCN.z=up?1.18:t<TS?1.26:1.42;SCN.fx=t<TS||up?X(ub)*.6+c.x*.4:X(ub)*.72+c.x*.28;SCN.fy=fy0-(up?0:10)}   /* in close on the raised axe for the still beat */
  else if(t<TI){const e=ease((t-TR)/(TA-TR));SCN.z=lerp(up?1.18:1.3,1.2,e);SCN.fx=lerp(X(ub)*.6+c.x*.4,(X(us)+c.x)/2,e);SCN.fy=lerp(fy0,Yb-Ja*.55,e)}
  else if(t<TQ){SCN.z=tw(1.45,1.36,TI,TQ,t);SCN.fx=c.x-f*us*.4;SCN.fy=Yb-c.h*.45}
  else if(t<TK){SCN.z=1.28;SCN.fx=c.x-f*(us+u0)*.3;SCN.fy=Yb-55}
  else{SCN.z=1.22;SCN.fx=(M0+c.x)/2;SCN.fy=Ye-55}};
 const step=k=>()=>{const x=X(lerp(ub,ut,(k+.6)/3));for(let i=0;i<3;i++)scPart(c,{k:'dust',x:x+(rnd()-.5)*10,y:Yh-4,vx:f*(-20-rnd()*50),vy:-8-rnd()*14,s:7+rnd()*5,c:DU,l:.5});
  shake=Math.max(shake,2.5);sfx('fin_axe_step',{x,p:.94+k*.05})};
 const leap=()=>{const x=X(ut);ring(x,Yh-3,70,'#ffe0a0');debris(x,Yh,th.dirt[0],8);cracks.push({x,y:Yh,l:D-TJ-.2});
  for(let i=0;i<6;i++)scPart(c,{k:'dust',x:x+(rnd()-.5)*20,y:Yh-5,vx:(rnd()-.5)*140,vy:-10-rnd()*20,s:10+rnd()*6,c:DU,l:.7});shake=Math.max(shake,6);sfx('fin_axe_leap',{x})};
 /* the blow: the boss is cut along its centre line (the golem across too, for the rocks it breaks into), the floor splits */
 const blow=()=>{const x=c.x,top=Yb-(cnt?99:c.h+2),mid=(top+Yb)/2,M=faM(c,q);E0=faxEdge(PZ);
  if(cnt){const p=faPt(M,[10,-18]);rap={x0:p[0],y0:p[1],x1:clamp(x+f*100,30,WW-30),y1:Yb-52,t:SCN.t};c.pic=nob;spark(p[0],p[1],'#ffffff',6)}
  if(gol){const p=scSnap(c),k=p.cv.width/p.w,cv=document.createElement('canvas');cv.width=p.cv.width;cv.height=p.cv.height;const x2=cv.getContext('2d');x2.drawImage(p.cv,0,0);
   x2.fillStyle='#3a4046';x2.beginPath();x2.arc((1-p.ox)*k,(-26-p.oy)*k,5.5*k,0,TAU);x2.fill();c.pic={cv,ox:p.ox,oy:p.oy,w:p.w,h:p.h};   /* the core is knocked out of it */
   const w=faPt(M,[1,-26]);core={x:w[0],y:w[1],vx:f*70,vy:-170,a:0};ring(w[0],w[1],70,gc);spark(w[0],w[1],gc,16)}
  const L=[{x:c.px,y:c.py-20,a:PI/2}];if(gol)L.push({x:c.px,y:c.py-41*ps,a:0},{x:c.px,y:c.py-18*ps,a:0});
  pcs=scCut(c,L).map(r=>({r,s:r.cx>0?1:-1}));
  impact(x,Yb-4,'#ffffff',1,0,1.6);impact(x,mid,AX,1,PI/2,1.4);streak(x,top-16,x,Yb+4,AX,16,.34);streak(x,top-16,x,Yb+4,'#ffffff',6,.26);
  blast(x,cnt?150:140,AX,Yb);ring(x,Yb-4,230,'#ffe0a0');ring(x,Yb-4,120,'#ffffff');if(cnt)ring(x,mid,90,'#ff2d55');
  cracks.push({x,y:Yb,l:D-TI-.1,big:1});spark(x,Yb-6,'#ffffff',14);spark(x,Yb-6,AX,18);
  for(const s of [-1,1]){debris(x+s*20,Yb,th.dirt[0],12);
   for(let i=0;i<6;i++)scPart(c,{k:'chunk',x:x+s*(4+rnd()*14),y:Yb-3,vx:s*(70+rnd()*220),vy:-220-rnd()*260,s:3+rnd()*4,c:th.dirt[rnd()<.5?0:1],l:1.2+rnd()*.4,va:(rnd()-.5)*14})}
  for(let i=0;i<12;i++)scPart(c,{k:'dust',x:x+(rnd()-.5)*c.hw*3,y:Yb-6-rnd()*14,vx:(rnd()-.5)*160,vy:-10-rnd()*30,s:14+rnd()*12,c:DU,l:1.1+rnd()*.6});
  if(!cnt)scBurst(c,x,mid);   /* the boss's own matter (rock, bones, runes, shards, petals): no blood */
  else for(let i=0;i<10;i++)scPart(c,{k:'mote',x:x+(rnd()-.5)*10,y:lerp(top,Yb,rnd()),vx:(rnd()-.5)*120,vy:-60-rnd()*90,s:3,c:CR,l:.9+rnd()*.4});
  wv.push({x,t:SCN.t});spl=faxSplit(x,Yb,c.hw*1.4+80);
  slabs=[];for(const s of [-1,1])[15,27,40,54].forEach((d,i)=>slabs.push({x:x+s*d,w:11+rnd()*6,h:(24-i*5)*(.85+rnd()*.3)*(gol?1.2:1),a:s*(.3+i*.14+rnd()*.1),c:mix(th.dirt[0],'#ffffff',.1+rnd()*.12)}));
  hst=Math.max(hst,.12);flash=Math.max(flash,cnt?.65:.55);shake=Math.max(shake,cnt?26:24);SCN.zs+=.1;   /* hit-stop under 0.15 s: an Enter tapped during it still skips */
  sfx('fin_axe_cleave',{x,k:c.t==='champion'?'plate':undefined});sfx('fin_axe_quake',{x});if(cnt)sfx('fin_count_earth',{x})};
 const pop=()=>{const E=E0||[c.x,Yb];debris(E[0],Yb,th.dirt[0],10);spark(E[0],Yb-4,AX,8);
  for(let i=0;i<6;i++)scPart(c,{k:'chunk',x:E[0]+(rnd()-.5)*12,y:Yb-4,vx:-f*(20+rnd()*110),vy:-160-rnd()*160,s:2.5+rnd()*3,c:th.dirt[rnd()<.5?0:1],l:1,va:(rnd()-.5)*12});
  shake=Math.max(shake,8);sfx('fin_axe_wrench',{x:E[0]})};
 const sink=()=>{for(let i=0;i<10;i++)scPart(c,{k:'dust',x:c.x+(rnd()-.5)*c.hw*1.6,y:Yb-4,vx:(rnd()-.5)*60,vy:-30-rnd()*50,s:12+rnd()*10,c:DU,l:.9+rnd()*.4});
  for(let i=0;i<10;i++)scPart(c,{k:'mote',x:c.x+(rnd()-.5)*c.hw*1.4,y:Yb-2,vx:(rnd()-.5)*40,vy:-70-rnd()*90,s:2.6,c:AX,l:.8+rnd()*.4});
  debris(c.x,Yb,th.dirt[0],10);shake=Math.max(shake,12);ring(c.x,Yb-3,110,AX);sfx('fin_axe_sink',{x:c.x})};
 const thud=()=>{for(let i=0;i<6;i++)scPart(c,{k:'dust',x:c.x+(rnd()-.5)*c.hw*2,y:Yb-4,vx:(rnd()-.5)*120,vy:-12-rnd()*20,s:12+rnd()*8,c:DU,l:.8});debris(c.x,Yb,th.dirt[0],8);shake=Math.max(shake,10)};
 const shatter=()=>{for(const p of pcs){const v=hv[p.s>0?0:1],w=faPt(faM(c,v),[p.r.cx,p.r.cy]);
   Object.assign(p,{free:1,x:w[0],y:w[1],rt:v.rot,a:0,vx:-f*p.s*(30+rnd()*90),vy:-60-rnd()*140,va:(rnd()-.5)*5,rd:Math.max(4,.3*Math.min(p.r.bw,p.r.bh)*ps)})}
  debris(c.x,Yb,'#8a9098',14);for(let i=0;i<8;i++)scPart(c,{k:'dust',x:c.x+(rnd()-.5)*c.hw*2,y:Yb-8,vx:(rnd()-.5)*120,vy:-10-rnd()*20,s:14+rnd()*10,c:'#b8ae9c',l:1});
  shake=Math.max(shake,14);sfx('fin_axe_shatter',{x:c.x})};
 const bats=()=>{for(const v of hv){const M=faM(c,v);
   for(let i=0;i<7;i++){const p=faPt(M,[v.s*(2+rnd()*18),-62+rnd()*80]);scPart(c,{k:'bat',x:p[0],y:p[1],vx:-f*v.s*(60+rnd()*160),vy:-60-rnd()*180,l:1+rnd()*.4,va:0})}
   const m=faPt(M,[v.s*10,-20]);for(let i=0;i<3;i++)scPart(c,{k:'wisp',x:m[0],y:m[1],vx:(rnd()-.5)*60,vy:-30-rnd()*30,s:6,c:CR,l:1});
   for(let i=0;i<6;i++)scPart(c,{k:'mote',x:m[0]+(rnd()-.5)*20,y:m[1]+(rnd()-.5)*40,vx:(rnd()-.5)*80,vy:-60-rnd()*80,s:3,c:CR,l:.9})}
  ring(c.x,Yb-50,90,'#ff2d55');shake=Math.max(shake,8);sfx('fin_count_bats',{x:c.x})};
 const twang=()=>{debris(rap.x1,Yb,'#4a4258',6);spark(rap.x1,Yb-4,'#ffffff',8);sfx('fin_count_rapier_twang',{x:rap.x1})};
 const beats=[[0,()=>{sfx('fin_start',{x:c.x});SCN.z=1.16}],[0,D,()=>upd(SCN.t)],[.27,()=>sfx('fin_axe_heft',{x:X(ub)})],[TH,()=>sfx('fin_axe_heave',{x:X(ub)})],
  [TH+.12,()=>sfx('fin_axe_coil',{x:X(ub)})],[TS+.02,()=>sfx('fin_axe_breath',{x:X(ub)})],[TR+.05,step(0)],[TR+.12,step(1)],[TR+.19,step(2)],[TJ,leap],
  [TW,()=>sfx('fin_axe_fell',{x:c.x})],[TI,blow],[TI+.22,()=>sfx('fin_axe_hum',{x:c.x})],[TQ,pop],[TD+.05,()=>sfx('fin_axe_drag',{x:X(us)})],
  [TL-.03,()=>{sfx('fin_axe_shoulder',{x:M0});shake=Math.max(shake,3)}],[D-.35,()=>sfx('fin_end')]];
 if(gol)beats.push([TQ+.18,shatter],[TI+.4,()=>sfx('fin_axe_core_roll',{x:c.x})]);
 else if(cnt)beats.push([TI+.03,()=>sfx('fin_count_rapier_fly',{x:c.x})],[TI+.62,twang],[TQ+.12,bats]);
 else beats.push([TQ+.08,sink],[TQ+.42,thud]);
 beats.sort((a,b)=>a[0]-b[0]);
 return{d:D,beats,
  go(){P.x=M0;P.y=Ye;P.on=true;P.vy=0;P.dash=0;P.f=f;SCN.fx=(X(ub)+c.x)/2;SCN.fy=Yh-62;upd(0)},
  tick(dt){const t=SCN.t;scTick(c,dt);for(const p of pt)p.l=Math.min(p.l,D-t-.05);
   if(t>TH+.08&&t<TR&&gl.length<40&&rnd()<dt*55)gl.push({a:rnd()*TAU,r:26+rnd()*44,t0:t,d:.28+rnd()*.18,w:rnd()<.35});   /* light gathering on the blade */
   for(let i=gl.length-1;i>=0;i--)if(t-gl[i].t0>=gl[i].d)gl.splice(i,1);
   if(h&&t>TS&&t<TJ&&rnd()<dt*14){const Hd=head();scPart(c,{k:'mote',x:Hd[0]+(rnd()-.5)*16,y:Hd[1],vx:(rnd()-.5)*20,vy:-30-rnd()*40,s:2.4,c:AX,l:.7})}
   if(pcs&&t>TI+.12&&t<TQ&&rnd()<dt*9)spark(c.x,Yb-rnd()*c.h*.9,rnd()<.5?'#ffffff':cnt?CR:AX,2);   /* the seam crackles */
   if(cnt&&t>TI+.1&&t<TQ+.1&&rnd()<dt*12)scPart(c,{k:'mote',x:c.x+(rnd()-.5)*6,y:Yb-rnd()*90,vx:(rnd()-.5)*30,vy:-30-rnd()*40,s:2.6,c:CR,l:.8});   /* crimson leaks from his seam */
   if(t>TD+.05&&t<TK&&PZ&&rnd()<dt*30){const E=faxEdge(PZ);spark(E[0],Math.min(E[1],Ye)-2,'#ffd08a',1)}   /* the dragged blade scrapes */
   if(pcs)for(const p of pcs)if(p.free){p.vy+=900*dt;p.x=clamp(p.x+p.vx*dt,10,WW-10);p.y+=p.vy*dt;p.a+=p.va*dt;const fl=Yb-p.rd;if(p.y>fl){p.y=fl;if(p.vy>0)p.vy*=-.25;p.vx*=Math.pow(.15,dt);p.va=-p.vx/p.rd*c.pf}}
   if(core){core.vy+=900*dt;core.x=clamp(core.x+core.vx*dt,10,WW-10);core.y+=core.vy*dt;if(core.y>Yb-8){core.y=Yb-8;if(core.vy>0)core.vy*=-.3;core.vx*=Math.pow(.25,dt)}core.a+=core.vx*dt/8}},
  bk(){const t=SCN.t,fa=1-clamp((t-(D-.75))/.35,0,1);
   if(dim>.005){g.fillStyle='rgba(6,3,14,'+dim.toFixed(3)+')';g.fillRect(cam-80,camY-80,W+160,H+160)}   /* the world dims round the two of them */
   if(spl){const v=t-TI,al=1-clamp((t-(D-.6))/.4,0,1),o=gol||cnt?0:Math.sin(PI*clamp((t-TQ)/.55,0,1)),rx=12+c.hw*.9*o;
    faxCrack(spl,eOut(v/.14),clamp(1-v/1.3,0,1)+.8*o,al);
    /* the mouth of the split under the boss: it gapes while the halves drop into it */
    g.globalAlpha=al;g.fillStyle='#140a06';g.beginPath();g.ellipse(c.x,Yb+2,rx,3+3*o,0,0,TAU);g.fill();halo(c.x,Yb,rx*1.4+10,AX,.5*(o+(1-clamp(v/.8,0,1))));g.globalAlpha=1}
   for(const w of wv)faWave(w.x,Yb,520*(t-w.t),DU);
   /* the seam: white-hot light behind the halves, seen through the gap between them, until they part */
   if(pcs&&t<TQ+.3){const a=(t<TQ?1:1-(t-TQ)/.3)*(.85+.15*Math.sin(T*40)),y0=Yb-(cnt?90:c.h*.97),sc=cnt?CR:AX,gr=(k,c2)=>{const q2=g.createLinearGradient(0,y0,0,Yb);q2.addColorStop(0,hexA(c2,0));q2.addColorStop(k,c2);q2.addColorStop(1,c2);return q2};
    g.save();g.globalCompositeOperation='lighter';g.lineCap='butt';g.globalAlpha=a*.7;g.strokeStyle=gr(.18,sc);g.lineWidth=gap*2;g.beginPath();g.moveTo(c.x,y0);g.lineTo(c.x,Yb);g.stroke();
    g.globalAlpha=a;g.strokeStyle=gr(.1,'#ffffff');g.lineWidth=1.8;g.stroke();g.restore();for(let i=0;i<2;i++)halo(c.x,lerp(y0,Yb,.35+i*.4),10+2*gap,sc,.4*a)}
   if(!pcs)faPic(c,q);
   else if(t<TI+.12)faPic(c,{dx:hv[0].dx,dy:hv[0].dy,pv:hv[1].pv,rot:0,sy:hv[0].sy,a:1,wh:1-(t-TI)/.12});   /* the white flash of the blow, the halves still as one */
   else{for(const p of pcs){if(p.free)continue;const v=hv[p.s>0?0:1];if(!(v.a>0))continue;const M=faM(c,v);g.save();
     if(!cnt){g.beginPath();g.rect(cam-W,Yb+1-3000,W*3,3000);g.clip()}   /* nothing of a half shows below the floor: it drops into the split */
     g.transform(M[0],M[1],M[2],M[3],M[4],M[5]);g.globalAlpha*=v.a*fa;g.drawImage(p.r.cv,p.r.x0,p.r.y0,p.r.bw,p.r.bh);g.restore()}
    for(const p of pcs)if(p.free){g.save();g.globalAlpha*=fa;g.translate(p.x,p.y);g.scale(c.pf,1);g.rotate(p.rt+p.a);g.scale(ps,ps);g.drawImage(p.r.cv,p.r.x0-p.r.cx,p.r.y0-p.r.cy,p.r.bw,p.r.bh);g.restore()}}
   if(core){const k=clamp((t-TI)/1.2,0,1),cc=mix(gc,'#6c727a',k);g.save();g.globalAlpha*=fa;halo(core.x,core.y,26*(1-k)+4,gc,.8*(1-k));g.fillStyle=cc;g.strokeStyle='#14181c';g.lineWidth=1.2;circ(core.x,core.y,8);g.fill();g.stroke();
    g.fillStyle='rgba(255,255,255,'+(.7*(1-k)).toFixed(2)+')';circ(core.x+Math.cos(core.a)*3,core.y+Math.sin(core.a)*3,2.2);g.fill();g.restore()}
   if(rap){const t2=t-rap.t,u=clamp(t2/.62,0,1),x=lerp(rap.x0,rap.x1,u),y=lerp(rap.y0,rap.y1,u)-120*Math.sin(PI*u),qv=u<1?0:.08*Math.exp(-(t2-.62)*4)*Math.sin((t2-.62)*TAU*14);
    faRap(x,y,PI/2+(1-u)*TAU*2*f+qv,1-clamp((t-(D-.6))/.35,0,1))}},
  fr(){const t=SCN.t;
   if(t>=TI&&t<TI+.5){const k=(t-TI)/.5,hp=(cnt?110:c.h);pillar(c.x,Yb,44*(1-k*.5),hp*1.8,cnt?CR:AX,.9*(1-k));pillar(c.x,Yb,14*(1-k),hp*1.5,'#ffffff',.8*(1-k))}   /* light bursts up the seam */
   if(spl){const al=1-clamp((t-(D-.6))/.4,0,1),k=t<TQ?eOut((t-TI)/.06)+.18*Math.sin(PI*clamp((t-TI-.06)/.12,0,1)):1-.5*ease((t-TQ)/.4);
    /* the notch the blade went into (it hides the buried part of the blade) and the slabs of floor burst up round it */
    g.globalAlpha=al;g.fillStyle='#140a06';g.beginPath();g.moveTo(c.x-15,Yb);g.lineTo(c.x+15,Yb);g.lineTo(c.x+4,Yb+12);g.lineTo(c.x-4,Yb+12);g.closePath();g.fill();g.globalAlpha=1;
    const gw=1-clamp((t-TI)/1.5,0,1);halo(c.x,Yb+3,18,AX,.55*al*gw);faxSlabs(slabs,Yb,k,al,gw)}
   if(sm&&t<TI+.14){const a=t<TI?1:1-(t-TI)/.14,A=sm.a,a0=A-f*Math.min(2.2,sm.d);g.save();g.globalAlpha*=a;   /* the swing's smear about the shoulder, behind the haft */
    crescent(sm.x,sm.y,76,a0,A,AX,1,.55);crescent(sm.x,sm.y,72,a0+f*.5,A,'#ffffff',1,.25);g.restore()}
   if(h&&t>TH+.1&&t<TI){const Hd=head(),k=clamp((t-TH-.1)/(TS+.1-TH),0,1),fl=.85+.15*Math.sin(T*40);   /* the light gathered on the blade */
    halo(Hd[0],Hd[1],12+30*k,AX,.9*k*fl);halo(Hd[0],Hd[1],6+12*k,'#ffffff',.75*k);if(t>TS&&t<TR)pillar(Hd[0],Hd[1]+8,20*k,50*k*fl,AX,.55);
    g.fillStyle='#ffffff';g.globalAlpha=k;star4(Hd[0],Hd[1],3+8*k,T*4);g.globalAlpha=1;
    g.save();g.globalCompositeOperation='lighter';g.lineCap='round';g.lineWidth=1.4;
    for(const s of gl){const u=(t-s.t0)/s.d,r=s.r*(1-u)*(1-u)+3,x=Hd[0]+Math.cos(s.a)*r,y=Hd[1]+Math.sin(s.a)*r,l=4+6*(1-u);g.globalAlpha=Math.min(1,u*4)*.9;g.strokeStyle=s.w?'#ffffff':AX;
     g.beginPath();g.moveTo(x,y);g.lineTo(x+Math.cos(s.a)*l,y+Math.sin(s.a)*l);g.stroke()}g.restore()}
   scParts(c)}}};
/* the sounds of the axe's finisher (recipe format: see the comment above SFX). Also used: fin_axe_heft, fin_axe_coil, fin_axe_fell, fin_axe_shoulder,
   fin_axe_shatter, fin_axe_core_roll, fin_count_earth, fin_count_rapier_fly and fin_count_rapier_twang, defined with the spear's sounds below */
sfxDef({
 fin_axe_heave:{w:'axe finisher: the hero heaves the axe up over the head, a strained creak of the haft and a slow heavy whoosh',g:'Scenes',L:[{noise:'pink',bp:[300,900],q:1.2,a:.15,h:.1,d:.45,c:1.2,v:.45},{tone:'saw',f:[70,95],lp:600,wob:[4,.6],a:.1,d:.4,c:1.5,v:.18},{ring:'wood',f:150,t:.05,d:.2,v:.2}]},
 fin_axe_breath:{w:'axe finisher: the still beat before the charge, a held breath over a low drone and a thin high ring',g:'Scenes',v:.7,L:[{noise:'white',bp:[900,500],q:.8,a:.12,h:.15,d:.45,c:1.5,v:.18},{tone:'sine',f:55,a:.2,h:.2,d:.5,c:1.2,v:.35},{tone:'sine',f:[1760,1900],vib:[6,.2],a:.25,d:.5,c:1,v:.05}]},
 fin_axe_step:{w:'axe finisher: one of the three heavy strides of the charge, a deep thud',g:'Scenes',vr:[1,12],L:[{tone:'sine',f:[95,45],d:.12,c:3,v:.55},{noise:'brown',lp:600,d:.1,v:.45},{noise:'pink',bp:1200,d:.03,v:.2}]},
 fin_axe_leap:{w:'axe finisher: the hero leaps high off the floor, a thump and a rising rush of air',g:'Scenes',L:[{tone:'sine',f:[120,50],d:.15,c:3,v:.6},{noise:'brown',lp:900,d:.12,v:.45},{noise:'white',bp:[600,2600],q:1.2,t:.04,a:.08,d:.32,c:1,v:.3}]},
 fin_axe_cleave:{w:'axe finisher: the blow lands, the boss is cleft and the floor splits, a huge crack and a deep boom',g:'Scenes',v:.4,rv:.6,L:[{noise:'white',bp:[3500,900],q:.8,a:.001,d:.16,c:3,v:.55,x:.4},{tone:'sine',f:[90,26],d:.9,c:2,v:1,x:.45},{noise:'brown',lp:[2500,120],d:1,c:1.6,v:.85},{ring:'metal',f:620,t:.005,d:.9,v:.22},{ring:'wood',f:130,d:.35,v:.3}]},
 fin_axe_cleave_plate:{w:'axe finisher: the blow lands on the armoured champion, the crack and the boom with a clang of split plate',g:'Scenes',v:.38,rv:.6,L:[{noise:'white',bp:[3500,900],q:.8,a:.001,d:.16,c:3,v:.55,x:.4},{tone:'sine',f:[90,26],d:.9,c:2,v:1,x:.45},{noise:'brown',lp:[2500,120],d:1,c:1.6,v:.8},{ring:'bell',f:520,t:.01,d:1.2,v:.3},{ring:'metal',f:780,d:.6,v:.25}]},
 fin_axe_quake:{w:'axe finisher: the split runs through the floor, a rolling rumble of breaking stone',g:'Scenes',v:.6,rv:.5,L:[{noise:'brown',lp:[900,200],trem:[13,.45],t:.08,a:.05,h:.2,d:1.1,c:1.6,v:.7},{noise:'pink',bp:[700,300],q:1,trem:[26,.6],t:.1,d:.8,c:1.4,v:.35},{ring:'wood',f:260,n:5,s:.09,ps:[0,-4,2,-6,-1],t:.1,d:.12,v:.18}]},
 fin_axe_hum:{w:'axe finisher: the slow beat after the blow, the buried blade hums and fades',g:'Scenes',v:1.4,L:[{ring:'metal',f:410,vib:[5,.15],a:.02,d:1.2,v:.22},{tone:'sine',f:[205,195],trem:[7,.3],a:.05,d:1,c:1.2,v:.15}]},
 fin_axe_wrench:{w:'axe finisher: the axe is wrenched out of the floor, a grinding crunch of rubble',g:'Scenes',L:[{noise:'pink',bp:[600,1800],q:1.5,a:.01,d:.22,c:2,v:.55},{noise:'brown',lp:800,d:.18,v:.45},{ring:'wood',f:320,n:3,s:.05,ps:[0,3,-2],d:.08,v:.25},{tone:'sine',f:[150,70],d:.1,c:3,v:.35}]},
 fin_axe_sink:{w:'axe finisher: the two halves of the boss drop into the split floor, a deep grinding slide and a heavy thud',g:'Scenes',rv:.4,L:[{noise:'brown',lp:[400,1400,200],a:.04,d:.5,c:1.4,v:.6},{noise:'pink',bp:500,q:1.2,trem:[20,.5],d:.4,c:1.5,v:.3},{tone:'sine',f:[90,35],t:.33,d:.3,c:3,v:.7,x:.2},{noise:'brown',lp:700,t:.33,d:.25,v:.45}]},
 fin_axe_drag:{w:'axe finisher: the axe head is dragged back across the floor, a long stony scrape',g:'Scenes',v:1.3,L:[{noise:'white',bp:[2400,1600],q:2,trem:[30,.5],a:.03,h:.15,d:.36,c:1.2,v:.3},{noise:'pink',bp:700,q:1,a:.03,d:.34,c:1.2,v:.25}]},
 fin_count_bats:{w:'axe finisher: Count Carmine\'s halves burst into bats, a flurry of wings and a fading shriek',g:'Scenes',v:1.6,rv:.5,L:[{noise:'white',bp:[1200,2400],q:1.5,trem:[22,.8],a:.02,d:.7,c:1.4,v:.4},{tone:'sine',f:[2400,1400],vib:[9,.6],t:.05,a:.03,d:.45,c:1.5,v:.08},{noise:'pink',bp:600,trem:[14,.6],d:.6,c:1.5,v:.25}]}});
