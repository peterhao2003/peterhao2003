/* ===== EXE.champion, "The Brand": a shield bash (a shoulder charge once the shield is gone) drives the hero onto the knees and back; he whirls in and
   three cuts strike the weapon away and push the kneeling hero further; he swears his oath while a blood brand crawls under the hero and fills, then
   bursts into a pillar of crimson light with the hero a black silhouette inside; the light dies, the hero kneels on, charred, and he turns his back.
   4.3 s plus hit-stops of 0.04 and 0.12 ===== */
EXE.champion=c=>{
 const o=c.o,ps=c.ps,hx=P.x,hy=P.y,y1=P.on?P.y:scFloor(P.x,P.y),ox0=o.x,oy0=o.y,air=hy<y1-2,sh=o.guard>0,fist=c.w==='fists';
 const d=ox0<=hx?1:-1,hf=-d,room=Math.max(0,d>0?WW-40-hx:hx-40),k=clamp((room-10)/100,0,1);   /* d: from him towards the hero; a wall shortens the slides */
 const h1=hx+d*70*k,h2=h1+d*30*k,near=Math.abs(ox0-hx)<70,bx0=near?clamp(hx-d*70,40,WW-40):ox0,rx=clamp(hx-d*(12+20*ps),40,WW-40),ex=clamp(h1-d*(30+30*ps),40,WW-40);   /* rx: the bash; ex: the whirl's end (his size keeps his shield off the hero) */
 const by=scFloor(rx,Math.min(y1,oy0)-1),wx=clamp(h1+d*50,30,WW-30),cx0=h2;   /* by: his floor; wx: where the struck weapon lands; cx0: the brand */
 c.y=y1;   /* drops and splats land on the hero's floor */
 const st={vis:1,dn:undefined,rush:-1,wh:0,skid:0,wp:-1,br:-1,pk:-1,sc:0,tn:null},w=P.w,dg=P.dg,en=(P.en&&P.en[w])|0;let prv=ox0,rt=0,et=0,mt=0;
 const SL={legs:xcKN.legs,lean:.42,ang:1,limp:.6};
 const ko=Object.assign({nb:1,f:hf,y:y1-P.y,xcTn:['#2a1418',.7]},SL,fist?{}:{nw:1});
 const put=(x,y)=>{o.x=x;o.y=y;o.px=x;prv=x};
 /* the hero's pose at scene time t (one function, so the overlapping reactions never fight) */
 const heroAt=t=>{let x=hx,p;
  if(t<.25){const u=t/.25,e=ease(u);p={legs:xcLg([0,0,0,0],xcSAG.legs,e),lean:xcSAG.lean*e,ang:lerp(-.3,xcSAG.ang,e),limp:air?.6:.2*e,air:air&&u<1?1:0};return scHero(x,air?lerp(hy,y1,u*u):y1,Object.assign({f:hf},p))}
  if(t<.55)p=Object.assign({},xcSAG,{lean:xcSAG.lean+.04*Math.sin(t*TAU*1.5)});
  else if(t<1.33){const u=clamp((t-.55)/.35,0,1),kb=clamp((t-.55)/.08,0,1);x=lerp(hx,h1,eOut(u));
   p={legs:xcLg(xcSAG.legs,xcKN.legs,kb),lean:t<.63?lerp(xcSAG.lean,-.2,kb):lerp(-.2,.25,ease(clamp((t-.63)/.27,0,1))),ang:lerp(xcSAG.ang,1.35,kb),limp:.3}}
  else if(t<1.48){x=h1;p=Object.assign({},xcKN,{lean:.25,limp:.3,rot:-.25*Math.sin(PI*(t-1.33)/.15),piv:8})}
  else if(t<1.63){const u=(t-1.48)/.15;x=h1;p=Object.assign({},xcKN,{lean:.25,limp:.4,rot:.2*Math.sin(PI*Math.min(1,u*1.6)),piv:8,ang:lerp(-1,1.2,u),back:u<.7?[-12,-46]:undefined})}
  else if(t<1.9){const u=clamp((t-1.63)/.2,0,1),v=clamp((t-1.83)/.07,0,1);x=lerp(h1,h2,eOut(u));
   p={legs:xcKN.legs,lean:lerp(.25,SL.lean,v),ang:1.2,limp:lerp(.5,SL.limp,v),rot:-.15*Math.sin(PI*u),piv:8}}
  else if(t<3.15){x=h2;p=Object.assign({},SL)}
  else if(t<3.7){const u=(t-3.15)/.55;x=h2;p={legs:xcKN.legs,ang:.6,back:u<.6?[-10,-40]:undefined,lean:lerp(-.3,SL.lean,ease(clamp((u-.3)/.7,0,1))),limp:u<.3?.2:lerp(.2,SL.limp,(u-.3)/.7),shut:1}}
  else{x=h2;p=Object.assign({shut:1},SL)}
  if(t>=1.48&&!fist)p.nw=1;if(t>=1.9)p.shut=1;if(st.tn)p.xcTn=st.tn;
  if(t>=.55&&t<1.33)x=lerp(hx,h1,eOut(clamp((t-.55)/.35,0,1)));
  return scHero(x,y1,Object.assign({f:hf},p))};
 const cut=(i,up)=>{const hx2=h1,y=y1-30,a=(up?-.7:.7)*hf,ca=Math.cos(a)*26,sa=Math.sin(a)*26;
  streak(hx2-ca,y+sa,hx2+ca,y-sa,'#ff3a4a',6,.2);impact(hx2,y,'#ff3a4a',0);xcBlood(c,hx2,y,i===2?6:5,d*90);shake=Math.max(shake,i===2?8:6);sfx('exe_cha_cut',{x:hx2})};
 const kd=()=>{g.fillStyle='rgba(58,10,16,.55)';g.beginPath();g.ellipse(cx0,y1+1,60,7,0,0,TAU);g.fill();
  g.strokeStyle='rgba(40,20,20,.4)';g.lineWidth=2;g.lineCap='round';g.beginPath();for(const dx of [-4,5]){g.moveTo(hx+dx*hf,y1+1);g.lineTo(h2+dx*hf,y1+1)}g.stroke();
  if(!fist){g.save();g.translate(wx,y1-3);g.scale(-hf,1);weapon2(-28,0,0,w,0,dg,en);g.restore()}};
 ko.xcKd=kd;
 const beats=[
  [0,()=>{SCN.z=1.12;SCN.fx=(hx+bx0)/2;SCN.fy=y1-60;o.s=near?'run':'idle';o.f=d}],
  [0,4.3,u=>{heroAt(SCN.t)}],
  [0,.2,u=>{o.x=lerp(ox0,bx0,ease(u));o.y=lerp(oy0,by,Math.min(1,u*1.4));if(u>=1)o.s='idle'}],
  [.2,()=>{o.s='wind';o.tel='w';sfx('exe_cha_bash_wind',{x:o.x})}],
  /* the rush and the bash */
  [.4,()=>{o.s='run';sfx('exe_cha_charge',{x:o.x});for(let i=0;i<4;i++)scPart(c,{k:'dust',x:bx0-d*6+(rnd()-.5)*16,y:y1-5,vx:-d*(40+rnd()*60),vy:-14,s:9,c:'#c9a46b',l:.6})}],
  [.4,.55,u=>{st.rush=u;o.x=lerp(bx0,rx,eOut(u))}],
  [.55,()=>{st.rush=-1;put(rx,by);o.s='rec';const y=y1-36,col=sh?'#ffffff':'#ff3a4a';shake=Math.max(shake,14);impact(hx,y,col,1);ring(hx,y,50,col);spark(hx,y,'#ffffff',10);xcBlood(c,hx,y,4,d*80);
   for(let i=0;i<4;i++)scPart(c,{k:'dust',x:rx+(rnd()-.5)*20,y:y1-5,vx:(rnd()-.5)*80,vy:-14,s:9,c:'#c9a46b',l:.6});st.skid=1;sfx('exe_cha_bash',sh?{x:hx}:{x:hx,k:'plate'})}],
  /* the whirl: the blade re-armed every 0.15 s, its cut alternating down and up, his facing flipping every 0.1 s */
  [.95,()=>{o.s='run';st.wh=1;SCN.z=1.2;SCN.fx=h1;SCN.fy=y1-50;sfx('exe_cha_whirl',{x:o.x})}],
  [.95,1.9,u=>{const t=SCN.t-.95;o.f=Math.floor(t/.1)%2?-d:d;o.x=lerp(rx,ex,ease(Math.min(1,t/.3)));o.y=by;if(SCN.t-rt>=.2-1e-6){rt=SCN.t;ring(o.x,y1-20,100,'#ff3a4a')}}],
  [1.33,()=>cut(0,1)],
  [1.48,()=>{cut(1,0);sfx('exe_cha_clang',{x:h1});if(!fist){st.wp=SCN.t;spark(h1+hf*10,y1-30,'#ffffff',8)}}],
  [1.63,()=>{cut(2,1);hst=Math.max(hst,.04)}],
  [1.9,()=>{st.wh=0;o.s='rec';o.f=d;o.af=0;sfx('exe_cha_halt',{x:o.x})}],
  /* the oath and the blood brand: it slides under the hero and fills, light gathers */
  [2.05,()=>{o.s='roar';o.f=d;st.br=SCN.t;SCN.z=1.25;SCN.fx=h2;SCN.fy=y1-80;sfx('exe_cha_oath',{x:o.x});sfx('exe_cha_brand',{x:h2})}],
  [2.05,3.15,u=>{if(SCN.t-et>.05){et=SCN.t;const s=rnd()<.5?-1:1,x0=cx0+s*(40+rnd()*24),y0=y1-2-rnd()*8;
   scPart(c,{k:'stream',x0,y0,x1:cx0+(rnd()-.5)*8,y1:y1-28-rnd()*40,qx:(x0+cx0)/2,qy:y0-24-rnd()*20,x:x0,y:y0,s:2+rnd()*1.4,c:rnd()<.5?'#ff3a4a':'#ff8a3a',l:.5+rnd()*.2,va:0})}}],
  /* the peak: the pillar, the hero a black silhouette inside it */
  [3.15,()=>{o.s='idle';st.br=-1;st.pk=SCN.t;st.tn=['#120408',1];shake=Math.max(shake,16);hst=Math.max(hst,.12);flash=Math.max(flash,.45);hurtV=.6;
   blast(cx0,64,'#ff3a4a',y1);ring(cx0,y1-4,120,'#ff3a4a');ring(cx0,y1-4,70,'#ffffff');sfx('exe_cha_pillar',{x:cx0});
   for(let i=0;i<16;i++)scPart(c,{k:'drop',x:cx0+(rnd()-.5)*50,y:y1-10-rnd()*30,vx:(rnd()-.5)*50,vy:-300-rnd()*200,s:3+rnd()*2.2,c:rnd()<.3?'#ff2846':'#c4142e',l:1.3});
   for(let i=0;i<10;i++)scPart(c,{k:'mote',x:cx0+(rnd()-.5)*60,y:y1-10-rnd()*40,vx:(rnd()-.5)*40,vy:-120-rnd()*160,s:3,c:'#ffd24a',l:.9+rnd()*.4});if(xcRed())spark(cx0,y1-40,'#ffffff',4)}],
  /* charred: smoke and embers rise off the kneeling body; he turns his back */
  [3.7,()=>{st.tn=['#2a1418',.7];st.sc=1;SCN.z=1.12;SCN.fx=(ex+h2)/2;SCN.fy=y1-60;sfx('exe_cha_hiss',{x:h2})}],
  [3.7,4.3,u=>{if(SCN.t-mt>.1){mt=SCN.t;for(const s of [-1,1])scPart(c,{k:'dust',x:h2+s*5+(rnd()-.5)*4,y:y1-36,vx:(rnd()-.5)*10,vy:-22-rnd()*14,s:6,c:'rgba(60,50,50,.5)',l:.8});
   scPart(c,{k:'mote',x:h2+(rnd()-.5)*16,y:y1-20-rnd()*20,vx:(rnd()-.5)*16,vy:-40-rnd()*30,s:2.4,c:'#ff8a3a',l:.7})}}],
  [3.8,()=>{o.s='idle';o.f=-d;o.af=0;o.inv=0;st.vis=0;sfx('exe_cha_turn',{x:o.x})}]];
 [.95,1.1,1.25,1.4,1.55,1.7].forEach((t,i)=>beats.push([t,()=>{o.af=.15;st.dn=i%2?0:1}]));
 beats.sort((a,b)=>a[0]-b[0]);
 return{d:4.3,beats,ko,kx:h2,
  go(){o.inv=1;o.hf=0;o.roll=0;o.af=0;o.run=null;o.duck=0;o.s='idle';o.f=d;o.px=o.x},
  last(){o.inv=0;put(ex,by);o.f=-d;o.s='idle';o.af=0},
  tick(dt){scTick(c,dt);o.af=Math.max(0,o.af-dt);o.px=prv;prv=o.x},
  bk(){
   const t=SCN.t;
   /* the floor marks: the skid lines, the brand (then its scorch), the struck weapon once it lands */
   if(st.sc)kd();else{
    if(st.skid){const u=clamp((t-.55)/.35,0,1),x=lerp(hx,h1,eOut(u)),x2=t<1.63?x:lerp(h1,h2,eOut(clamp((t-1.63)/.2,0,1)));g.strokeStyle='rgba(40,20,20,.4)';g.lineWidth=2;g.lineCap='round';g.beginPath();for(const dx of [-4,5]){g.moveTo(hx+dx*hf,y1+1);g.lineTo(x2+dx*hf,y1+1)}g.stroke()}
    if(st.wp>=0&&t-st.wp>=.4&&!fist){g.save();g.translate(wx,y1-3);g.scale(-hf,1);weapon2(-28,0,0,w,0,dg,en);g.restore()}}
   if(st.br>=0){const u=t-st.br,x=lerp(cx0-d*30,cx0,ease(clamp(u/.4,0,1)));g.save();g.translate(0,y1-G);drawZone({x,r:64,c:'#ff3a4a',t:Math.max(0,1.1-u),m:1.1});g.restore();
    pillar(x,y1+2,110,lerp(40,160,clamp(u/1.1,0,1)),'#ff3a4a',.3)}
   if(st.wh){g.save();g.translate(0,y1-G);MSK.whirl.dr({x:o.x},'#ff3a4a');g.restore()}
   if(st.pk>=0){const u=t-st.pk,wd=u<.25?120:lerp(120,0,clamp((u-.25)/.3,0,1));if(wd>0){pillar(cx0,y1+2,wd,y1+80,'#ff3a4a',1);pillar(cx0,y1+2,wd/3,y1+80,'#ffffff',.8);halo(cx0,y1-40,wd*.9,'#ff3a4a',.6)}}
   if(st.rush>=0&&st.rush<1)for(const [q,a] of [[.18,.3],[.36,.14]])xcEcho(o,lerp(bx0,rx,eOut(Math.max(0,st.rush-q))),o.f,a);
   if(st.vis)xcBoss(o,st.dn)},
  fr(){
   const t=SCN.t;
   if(st.pk>=0){const u=t-st.pk,wd=u<.25?120:lerp(120,0,clamp((u-.25)/.3,0,1));if(wd>0)pillar(cx0,y1+2,wd*.8,y1+80,'#ff3a4a',.22)}
   /* the struck weapon in flight: up out of the hand, spinning, down flat behind the hero */
   if(st.wp>=0&&!fist){const u=(t-st.wp)/.4;if(u<1){const x=lerp(h1+hf*8,wx,u),y=lerp(y1-34,y1-3,u)-50*4*u*(1-u);g.save();g.translate(x,y);g.rotate(-hf*u*TAU*1.5);g.scale(-hf,1);weapon2(-28,0,0,w,0,dg,en);g.restore()}}
   scParts(c)}}};
