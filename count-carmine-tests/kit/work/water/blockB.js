/* ---------- drawing the water: a deep layer behind the foes and the hero (wtBack), a light one in front of them (wtFront) ----------
   What never changes is drawn once per island and scale (wtC): both depth gradients, the light shafts, the caustic net, the lit band under the surface.
   A frame fills two rectangles and one wavy path, copies a few pictures and moves the bubbles */
let wtC=null,wtMo=null,wtRp=[];const wtPt=[];
function wtCache(){
 if(wtC&&wtC.th===th&&wtC.s===S)return;
 const c=th.wt||TH.lagoon.wt,y=wtLv,d=G+4-y,C=wtC={th,s:S};
 C.gb=lg(0,y,0,G+4,hexA(c[0],.34),hexA(c[1],.5),hexA(c[2],.68));
 C.gf=lg(0,y,0,G+4,hexA(c[0],.14),hexA(c[1],.18),hexA(c[2],.26));
 C.gl=lg(0,y,0,y+12,'rgba(225,255,255,.26)','rgba(225,255,255,0)');
 {const p=mkCv(600,d);onto(p[1],()=>{const r=RNG(7);for(let i=0;i<6;i++){const x=20+i*100+r()*40,w=12+r()*26,sl=20+r()*22;
   g.fillStyle=lg(0,0,0,d,'rgba(230,255,255,.36)','rgba(205,250,255,.13)','rgba(205,250,255,0)');g.beginPath();g.moveTo(x,0);g.lineTo(x+w,0);g.lineTo(x+w+sl,d);g.lineTo(x+sl-w*.4,d);g.closePath();g.fill()}});C.sh=p[0]}
 {const p=mkCv(300,14);onto(p[1],()=>{const r=RNG(11);g.strokeStyle='rgba(225,255,248,.75)';g.lineWidth=1.1;
   for(let i=0;i<48;i++){const x=r()*300,yy=2+r()*10,rx=5+r()*12,ry=1.4+r()*2.4,ro=(r()-.5)*.3;for(const o of [-300,0,300]){g.beginPath();g.ellipse(x+o,yy,rx,ry,ro,0,TAU);g.stroke()}}});C.ca=p[0]}}
/* the surface's height at x: two slow waves */
const wtWave=x=>wtLv+1.5*Math.sin(x*.035+T*2.1)+1.1*Math.sin(x*.083-T*2.9);
function wtBack(){
 const y=wtLv,a=Math.max(-6,cam-20),b=Math.min(WW+6,cam+W+20),d=G+4-y;if(b<=a)return;wtCache();const C=wtC;
 g.fillStyle=C.gb;g.fillRect(a,y+2,b-a,d-2);
 g.save();g.beginPath();g.rect(a,y,b-a,d);g.clip();g.globalCompositeOperation='lighter';
 /* light shafts that drift and breathe, and the caustic net on the sea floor (two copies sliding against each other) */
 g.globalAlpha=.6+.2*Math.sin(T*.6);const off=(T*9)%600;for(let x=off+Math.floor((a-off)/600)*600;x<b;x+=600)g.drawImage(C.sh,x,y,600,d);
 g.globalAlpha=.42;for(const q of [[13,0],[-9,3]]){const o=((T*q[0])%300+300)%300;for(let x=o+Math.floor((a-o)/300)*300;x<b;x+=300)g.drawImage(C.ca,x,G-10+q[1],300,14)}
 g.restore()}
function wtFront(){
 const y=wtLv,a=Math.max(-6,cam-20),b=Math.min(WW+6,cam+W+20),dt=Math.min(DT,.05);wtCache();const C=wtC;
 /* in a cut-scene upP does not run: the hop on or off the island still splashes */
 if(cut){const w=wtIn(P);if(w!==!!P.wtWet){P.wtWet=w;wtSplash(P.x,320,w,1);sfx(w?'water_splash_in':'water_splash_out',{x:P.x})}P.wtSw=w?1:0}
 if(b>a){
  const pt=wtPt;pt.length=0;for(let x=a;;x+=12){const xx=Math.min(x,b);pt.push(xx,wtWave(xx));if(xx>=b)break}
  g.fillStyle=C.gf;g.beginPath();g.moveTo(a,G+4);for(let i=0;i<pt.length;i+=2)g.lineTo(pt[i],pt[i+1]);g.lineTo(b,G+4);g.closePath();g.fill();
  g.fillStyle=C.gl;g.fillRect(a,y+2,b-a,10);
  g.beginPath();g.moveTo(pt[0],pt[1]);for(let i=2;i<pt.length;i+=2)g.lineTo(pt[i],pt[i+1]);g.strokeStyle='rgba(232,255,255,.85)';g.lineWidth=1.7;g.stroke();
  /* glints that come and go along the surface */
  g.fillStyle='#ffffff';for(let k=Math.floor(a/46);k*46<b;k++){const h=hsh(k,21),q=Math.sin(T*(1.4+h)+h*20),gx=k*46+h*30;if(q<.55||gx<a||gx>b)continue;g.globalAlpha=Math.min(1,(q-.55)*2.4);g.fillRect(gx-3-h*4,wtWave(gx)-1.4,6+h*8,1.4)}
  /* ripples where the low ledges meet the water, and around a hero treading water */
  g.strokeStyle='#effdff';g.lineWidth=1.1;
  for(const p of PL){if(p.dead||p.y>=y||p.y<y-62||p.x+p.w<a-30||p.x>b+30)continue;
   g.globalAlpha=.45;g.fillStyle='#effdff';g.fillRect(p.x+4,y-.6,p.w-8,1.5);
   for(const ex of [p.x+8,p.x+p.w-8])for(let j=0;j<2;j++){const u=(T*.7+j*.5+hsh(ex|0,4))%1;g.globalAlpha=.6*(1-u);g.beginPath();g.ellipse(ex,y+1,5+u*24,1.5+u*3.4,0,0,TAU);g.stroke()}}
  if(!cut&&P.wtWet&&!wetP())for(let j=0;j<2;j++){const u=(T*.9+j*.5)%1;g.globalAlpha=.6*(1-u);g.beginPath();g.ellipse(P.x,y+1,9+u*26,2+u*4,0,0,TAU);g.stroke()}
  g.globalAlpha=1;
  /* bubbles: a few rise from the sea floor and from vents, the rest come from swimmers; each pops at the surface */
  if(mode==='play'&&!menuOpen&&dt>0){if(rnd()<dt*6)wtBubble(cam+rnd()*W,G-2,rnd()<.3?3:1,6);
   for(let k=Math.floor(a/330);k*330<b;k++){const vx=k*330+hsh(k,9)*200;if(vx>0&&vx<WW&&rnd()<dt*2.5)wtBubble(vx,G-3,1,3)}}
  g.strokeStyle='rgba(236,255,255,.8)';g.lineWidth=1;g.fillStyle='rgba(255,255,255,.75)';
  for(let i=wtBub.length-1;i>=0;i--){const q=wtBub[i];q.y+=q.vy*dt;q.ph+=dt*5;const bx=q.x+Math.sin(q.ph)*2;
   if(q.y<=y+2){wtBub.splice(i,1);if(wtRp.length<60)wtRp.push({x:bx,y:y+1,l:.3,m:.3,r:5});continue}
   g.beginPath();g.arc(bx,q.y,q.r,0,TAU);g.stroke();g.fillRect(bx-q.r*.5,q.y-q.r*.55,q.r*.45,q.r*.45)}
  for(let i=wtRp.length-1;i>=0;i--){const q=wtRp[i];q.l-=dt;if(q.l<=0){wtRp.splice(i,1);continue}const u=1-q.l/q.m;g.globalAlpha=1-u;g.beginPath();g.ellipse(q.x,q.y,2+u*q.r,1+u*q.r*.35,0,0,TAU);g.stroke()}
  /* slow motes drifting in the water */
  if(!wtMo){wtMo=[];for(let i=0;i<26;i++)wtMo.push({x:cam+rnd()*W,y:y+6+rnd()*(G-y-10),vx:(rnd()-.5)*10,p:rnd()*6})}
  g.fillStyle='#dafff4';for(const m of wtMo){m.x+=m.vx*dt;m.p+=dt;if(m.x<cam-10)m.x+=W+20;else if(m.x>cam+W+10)m.x-=W+20;if(m.x<a||m.x>b)continue;
   g.globalAlpha=.22+.18*Math.sin(m.p*1.3);g.fillRect(m.x,m.y+Math.sin(m.p*.7)*4,1.8,1.8)}
  g.globalAlpha=1}
 /* the lagoon spills over the island's edges in two falls (seen as you arrive and leave) */
 for(const ex of [-6,WW+6]){if(ex<cam-40||ex>cam+W+40)continue;const s=ex<0?-1:1;
  g.fillStyle='rgba(196,242,255,.55)';g.beginPath();g.moveTo(ex-s*3,y-1);g.quadraticCurveTo(ex+s*10,y-3,ex+s*14,y+24);g.lineTo(ex+s*17,H+40);g.lineTo(ex+s*4,H+40);g.lineTo(ex+s*3,y+28);g.quadraticCurveTo(ex+s*1,y+8,ex-s*3,y+6);g.closePath();g.fill();
  g.strokeStyle='rgba(255,255,255,.7)';g.lineWidth=1.3;g.beginPath();for(let i=0;i<8;i++){const yy=y+24+((T*260+i*41)%(H+20-y)),xx=ex+s*(6+(i%3)*3.5);g.moveTo(xx,yy);g.lineTo(xx+s*.6,yy+16)}g.stroke();
  halo(ex+s*8,y+4,26,'#e8fcff',.5)}
 /* the air: one bubble for every 2 seconds, popping one by one, red in the last 3 seconds */
 const am=wtAirMax();
 if(am!==Infinity&&mode==='play'&&!cut&&wtCur===CUR&&P.wtAir!==undefined){const air=P.wtAir,hd=wetP();
  if(hd||air<am-1e-6){const per=am/6,cnt=air/per,bx=P.x-25,by=P.y-84,low=air<=3,n=Math.ceil(cnt-1e-9);
   if(P.wtPn!==undefined&&n<P.wtPn&&hd&&wtRp.length<60)wtRp.push({x:bx+n*10,y:by,l:.3,m:.3,r:11});P.wtPn=n;
   g.fillStyle='rgba(6,22,44,.35)';rr(bx-7,by-6.5,64,13,6.5);g.fill();
   for(let i=0;i<6;i++){const f=clamp(cnt-i,0,1),x=bx+i*10;
    if(f<=0){g.globalAlpha=.35;g.strokeStyle='#cfe8f8';g.lineWidth=1;circ(x,by,3.4);g.stroke();g.globalAlpha=1;continue}
    const r=3.8*(f<1?.45+.55*f:1)*(low?1+.12*Math.sin(T*14):1);
    g.fillStyle=low?'rgba(255,110,130,.6)':'rgba(160,232,255,.5)';circ(x,by,r);g.fill();g.strokeStyle=low?'#ffd0d8':'#eafcff';g.lineWidth=1.2;g.stroke();g.fillStyle='#ffffff';circ(x-r*.35,by-r*.35,r*.3);g.fill()}}}}
/* the lagoon's scenery, drawn once per island like buildDecor: drowned columns and a broken arch, palms on mossy rocks, fallen drums,
   then weed and coral on the sea floor in front of them. Wet stone below the waterline, moss along it */
function wtCol(x,s,r,c,wl,h,brk,lean){
 const w=18*s;h=h||(84+r()*86)*s;brk=brk===undefined?r()<.6:brk;lean=lean===undefined?(r()-.5)*.12:lean;
 g.save();g.translate(x,2);g.rotate(lean);
 g.fillStyle=c[2];g.fillRect(-w*.8,-8*s,w*1.6,8*s);g.fillStyle=c[1];g.fillRect(-w*.8,-8*s,w*1.6,2*s);
 g.fillStyle=lg(-w/2,0,w/2,0,c[0],c[1],c[2]);g.beginPath();g.moveTo(-w/2,-8*s);g.lineTo(-w/2,-h);
 if(brk){g.lineTo(-w*.25,-h-7*s);g.lineTo(-w*.02,-h+2*s);g.lineTo(w*.22,-h-10*s);g.lineTo(w/2,-h-3*s)}else g.lineTo(w/2,-h);
 g.lineTo(w/2,-8*s);g.closePath();g.fill();
 g.strokeStyle='rgba(0,0,0,.14)';g.lineWidth=1;g.beginPath();for(let f=-1;f<=1;f++){g.moveTo(f*w*.26,-9*s);g.lineTo(f*w*.26,-h+(brk?3*s:0))}g.stroke();
 if(!brk){g.fillStyle=c[0];g.fillRect(-w*.9,-h-7*s,w*1.8,7*s);g.fillStyle=c[1];g.fillRect(-w*.75,-h-1.5*s,w*1.5,2.5*s);g.fillStyle=c[2];circ(-w*.78,-h-3*s,2.4*s);g.fill();circ(w*.78,-h-3*s,2.4*s);g.fill()}
 g.strokeStyle='rgba(40,40,30,.35)';g.beginPath();const cy0=-h*(.35+r()*.3);g.moveTo(-w/2,cy0);g.lineTo(-w*.1,cy0+5*s);g.lineTo(w*.05,cy0+14*s);g.stroke();
 if(h>-wl+6){g.fillStyle='rgba(16,60,56,.3)';g.fillRect(-w/2,wl,w,-wl-8*s);g.fillStyle=hexA(th.gr[0],.9);g.fillRect(-w/2-1,wl-3,w+2,5);
  for(let j=0;j<5;j++){g.fillRect(-w/2+j*w/5+r()*2,wl+1,1.8,3+r()*7)}
  g.fillStyle='rgba(230,236,220,.55)';for(let j=0;j<7;j++){circ(-w/2+r()*w,wl+10+r()*(-wl-22),.9+r()*1.3);g.fill()}}
 g.restore()}
function wtPalm(x,s,r,wl){
 const top=wl-24*s,dir=r()<.5?-1:1;
 g.fillStyle=lg(0,top,0,2,th.dirt[0],th.dirt[1]);g.beginPath();g.moveTo(x-48*s,2);g.quadraticCurveTo(x-42*s,top+12,x-14*s,top);g.lineTo(x+16*s,top+3);g.quadraticCurveTo(x+44*s,top+14,x+50*s,2);g.closePath();g.fill();
 g.fillStyle='rgba(16,60,56,.3)';g.fillRect(x-46*s,wl,96*s,-wl);g.fillStyle=th.gr[1];g.beginPath();g.ellipse(x,top+2,28*s,6*s,0,0,TAU);g.fill();g.fillStyle=th.gr[2];g.beginPath();g.ellipse(x-6*s,top,14*s,2.4*s,0,0,TAU);g.fill();
 const tx=x+dir*26*s,ty=top-76*s;g.strokeStyle=th.trunk;g.lineWidth=6*s;g.lineCap='round';g.beginPath();g.moveTo(x,top+3);g.quadraticCurveTo(x+dir*2*s,top-42*s,tx,ty);g.stroke();
 g.strokeStyle='rgba(40,24,10,.45)';g.lineWidth=1.2;for(let j=1;j<7;j++){const u=j/7,px=lerp(x,tx,u*u)+dir*2*s*u,py=lerp(top+3,ty,u);g.beginPath();g.moveTo(px-3*s,py);g.lineTo(px+3*s,py-1.5*s);g.stroke()}
 for(let j=0;j<7;j++){const an=-PI/2+(j-3)*.52+(r()-.5)*.2,L=(36+r()*14)*s,ex=tx+Math.cos(an)*L,ey=ty+Math.sin(an)*L*.5+L*.42;
  g.fillStyle=j%2?th.leaf[1]:th.leaf[0];g.beginPath();g.moveTo(tx,ty);g.quadraticCurveTo(tx+Math.cos(an)*L*.55,ty+Math.sin(an)*L*.5-12*s,ex,ey);g.quadraticCurveTo(tx+Math.cos(an)*L*.45,ty+Math.sin(an)*L*.4-3*s,tx,ty+3*s);g.fill();
  g.strokeStyle=th.leaf[2];g.lineWidth=.8;g.beginPath();g.moveTo(tx,ty+1);g.quadraticCurveTo(tx+Math.cos(an)*L*.5,ty+Math.sin(an)*L*.45-7*s,ex,ey);g.stroke()}
 g.fillStyle='#6a4a22';circ(tx-3*s,ty+4*s,3*s);g.fill();circ(tx+3*s,ty+5*s,3*s);g.fill()}
function wtDecor(){
 const pair=mkCv(WW,236);decorCv=pair[0];
 onto(pair[1],()=>{g.translate(0,222);const r=RNG(wv*31+9),n=Math.max(4,Math.floor(WW/150)),c=th.wtStone||TH.lagoon.wtStone,wl=wtLv-G;
  for(let i=0;i<n;i++){const x=70+i*(WW-140)/n+r()*60,k=r(),s=.8+r()*.45;
   if(k<.4)wtCol(x,s,r,c,wl);
   else if(k<.6){wtCol(x-40*s,s,r,c,wl,118*s,false,0);wtCol(x+40*s,s,r,c,wl,92*s,true,0);
    g.fillStyle=lg(x-60*s,0,x+20*s,0,c[0],c[1]);g.beginPath();g.arc(x,-118*s+8,48*s,PI,PI*1.6);g.arc(x,-118*s+8,36*s,PI*1.6,PI,true);g.closePath();g.fill();g.strokeStyle='rgba(0,0,0,.18)';g.lineWidth=1;g.stroke()}
   else if(k<.8)wtPalm(x,s,r,wl);
   else{for(let j=0;j<3;j++){const dx=x+(j-1)*24*s+r()*6;g.fillStyle=lg(0,-18*s,0,2,c[0],c[2]);g.beginPath();g.ellipse(dx,-8*s,10*s,10*s,0,0,TAU);g.fill();g.strokeStyle='rgba(0,0,0,.18)';g.lineWidth=1;g.stroke();g.fillStyle='rgba(230,236,220,.5)';circ(dx-3*s,-12*s,1.4);g.fill()}}}
  for(let x=8;x<WW;x+=16+r()*30){const k=r();g.lineCap='round';
   if(k<.55){const h=20+r()*36,sw=(r()-.5)*12;g.strokeStyle=r()<.5?th.leaf[0]:mix(th.leaf[0],'#7a8a2a',.5);g.lineWidth=2+r()*1.8;g.beginPath();g.moveTo(x,3);g.bezierCurveTo(x+sw,-h*.35,x-sw,-h*.7,x+sw*.6,-h);g.stroke();
    g.fillStyle=g.strokeStyle;for(let j=1;j<4;j++){g.beginPath();g.ellipse(x+sw*(j%2?.5:-.3),-h*j/4,3.2,1.4,(j%2?.6:-.6),0,TAU);g.fill()}}
   else if(k<.72){g.strokeStyle=['#ff8a7a','#ff9ac8','#ffb45a'][Math.floor(r()*3)];g.lineWidth=2.4;g.beginPath();for(let j=0;j<4;j++){const an=-PI/2+(j-1.5)*.42,L=8+r()*10;g.moveTo(x,3);g.lineTo(x+Math.cos(an)*L,3+Math.sin(an)*L)}g.stroke()}}
  g.lineCap='butt';g.globalCompositeOperation='source-atop';g.fillStyle=hexA(th.sky[2],.22);g.fillRect(0,-222,WW,236)})}
