/* Storm's Rage, step 4b of its build (the owner's secret thunder axe, weapon 7, switched on for this test): its guard. The owner: no shield,
   and the block makes a small lightning shield in front only. Checked: a foe's blow (its own attack) from the front taken on the guard and
   one from behind getting through, and the perfect block (parry) from the front only; the same with the axe away (fists); the archer's own
   arrows from the front all taken and from behind none, from six starting places across one tick's flight; a fast shot (15 px a tick) from
   behind never taken; the hook and the archmage's fast hook the same; every other weapon still guarding all round; SRG.fr=0 leaving only the
   look (all round again); an area burst all round the hero (the archmage's hand) keeping every weapon's rule; the half bubble of lightning
   drawn while blocking (the axe in hand or away) and not the plain arc, fading for a moment after, then nothing, the sword's plain arc
   unchanged; no shield ever, even with one equipped (it stays slung on the back, as with the Axe); its text. Since 2026-12-21 (the owner: "the
   axe block should be half" of a sphere of lightning, "yes only from front and make you hold the axe much lower. ofc animation"): the bubble
   only in front of the hero's middle, its foot on the floor and its top over the helmet, facing the way the hero faces, growing and fading,
   brighter in the parry window; a swing started while the guard still fades the same swing as from rest. Since later that day (the owner's
   picture: "please make the axe block look like this when block", a figure holding an axe across the body) the axe is held across the body in
   both hands while guarding (SRGD, in place of the low one-handed hold): its spike up in front over the helmet, the end of its haft low behind
   the hero's middle, both hands on the haft, nothing of it under the floor, standing or walking, facing either way; eased into that hold and out
   of it. */
(function(){const out={steps:[],data:{}};const rec=(n,ok,info)=>out.steps.push({name:n,ok:!!ok,info:ok?undefined:info});
function finish(){out.errors=window.__errs;const p=document.createElement('pre');p.id='__t';p.textContent='B64['+btoa(unescape(encodeURIComponent(JSON.stringify(out))))+']';document.body.appendChild(p)}
try{window.__noCamp=1;window.__noFast=1;window.requestAnimationFrame=()=>0;window.__srOn=1;const DT=1/60;
 const own=(n,f)=>{try{return f()}catch(e){rec(n,false,{err:String(e&&e.message||e)});return undefined}};
 const flat=()=>{setupStage(5,{s:5,kind:'normal',goal:'clear',th:'meadow',name:'T',haz:'',chest:false,forge:false});cut=null;enemies=[];gs.ev=null;eshots=[];zones=[];PL=[];fade=0};
 const fresh=()=>{localStorage.clear();readSave(1);cleanSave();SAVE.wf={1:1,2:1,3:1,4:1,5:1,6:1,7:1};SAVE.wl=[7,0];SAVE.she='';save();readRun(1);startPlay();cut=null;SCN=null;flat()};
 const keys=()=>{for(const k in D)D[k]=0;for(const k in K)K[k]=0};
 const reset=(w,o,keep)=>{keys();if(!keep)enemies=[];bolts=[];blasts=[];zones=[];pops=[];cracks=[];timers=[];knives=[];eshots=[];drops=[];if(!keep)PL=[];P.w=w;stats();P.hp=P.mh=5000;P.st=P.ms;P.x=300;P.y=G;P.on=true;P.vy=0;P.f=1;
  P.act='';P.sk0='';P.hk=0;P.gh=0;P.blk=0;P.dash=0;P.hurt=0;P.stun=0;P.e=0;P.did=0;P.dzk='';P.dg=2;P.cds=P.cds.map(()=>0);P.cdt=P.cdt.map(()=>0);P.acd=0;P.drop=0;P.ktk=0;P.kt=0;
  P.srX=null;P.srW=0;P.srQ=0;P.srF=0;P.srGs=gs;P.cmb=0;P.hv=0;P.sv=0;P.lat=9;P.pcd=0;P.pok=0;P.ivx=0;Object.assign(P,o||{})};
 /* the axe lying on the floor far behind, as a throw leaves it */
 const lying=x=>({s:'floor',h:1,x:x===undefined?60:x,y:G,a:1.05,sd:1,vx:0,vy:0,on:true,t:0,dd:0,hit:[],o:null,f0:1,dx:0,dy:0,el:0});
 const tk=n=>{for(let i=0;i<(n||1);i++)step(DT)};
 /* the guard raised and held (F down), past the parry window unless par */
 const guard=par=>{K.f=1;P.blk=1;P.bt=par?0:1};
 /* what foeHit gave: 1 hurt, 2 parried, 3 blocked */
 let fhR=null;const fh0=foeHit;foeHit=function(){const r=fh0.apply(this,arguments);fhR=r;return r};
 /* a zombie dx from the hero, facing it, swinging its own blow: what foeHit gave, the hero's hp lost, and whether it staggered */
 const blow=(w,dx,par,o)=>{reset(w,o);const z=mk('zombie',P.x+dx,G,{tm:99});z.hp=z.mh=900;z.rev=1;z.f=dx>0?-1:1;z.s='wind';z.tm=.05;enemies.push(z);guard(par);fhR=null;
  const h0=P.hp;let i=0;while(fhR===null&&i++<60)tk(1);const r={fh:fhR,lost:Math.round(h0-P.hp),stag:z.s==='stagger'};keys();return r};
 /* one shot made by fire(), run until it is gone: 'b' taken on the guard, 'h' a hit, '?' neither */
 const shot=(w,fire,o)=>{reset(w,o);guard(0);const h0=P.hp,s0=P.st;fire();let i=0;do{tk(1)}while((eshots.length||i<2)&&i++<180);const r=P.hp<h0?'h':P.st<s0?'b':'?';keys();return r};
 fresh();

 /* 1-4: a foe's blow, driven by its own attack */
 own('1',()=>{const r=blow(7,40);rec('1. a foe\'s blow from the front is taken on the guard',r.fh===3&&r.lost===0,r)});
 own('2',()=>{const r=blow(7,-40);rec('2. a foe\'s blow from behind gets through the guard',r.fh===1&&r.lost>0,r)});
 own('3',()=>{const a=blow(7,40,1),b=blow(7,-40,1);rec('3. a perfect block parries a blow from the front (the foe staggers), never one from behind',a.fh===2&&a.stag&&a.lost===0&&b.fh===1&&b.lost>0&&!b.stag,{a,b})});
 own('4',()=>{const a=blow(7,40,0,{srX:lying()}),b=blow(7,-40,0,{srX:lying()});rec('4. with the axe away (fists) it is the same: the front taken, the back not',a.fh===3&&a.lost===0&&b.fh===1&&b.lost>0,{a,b})});

 /* 5-7: shots */
 const arrow=(dx,k)=>()=>{const o=mk('archer',P.x+dx+(dx>0?1:-1)*k*1.2,G,{tm:99});o.f=dx>0?-1:1;o.s='wind';o.tm=.01;enemies.push(o)};   /* the archer's own shot (430 a second, 7.2 px a tick): six places across one tick */
 own('5',()=>{const f=[],b=[];for(let k=0;k<6;k++){f.push(shot(7,arrow(220,k)));b.push(shot(7,arrow(-220,k)))}
  rec('5. the archer\'s arrows: from the front every one is taken on the guard, from behind none (six starting places across one tick\'s flight)',f.join('')==='bbbbbb'&&b.join('')==='hhhhhh',{front:f.join(''),back:b.join('')})});
 own('6',()=>{const b=[];for(let k=0;k<6;k++)b.push(shot(7,()=>shoot({x:P.x-200-k*2.5,y:G,f:1,t:'archer',sc:1},'bolt',10,900,0)));
  rec('6. a fast shot from behind (900 a second, 15 px a tick) is never taken, wherever its tick falls',b.join('')==='hhhhhh',{back:b.join('')})});
 const hook=(dx,kind)=>()=>{const d=dx>0?-1:1,hx=P.x+dx,o={dead:false,x:hx-d*24,y:G};eshots.push(kind==='hook'?{kind,x:hx,y:G-30,x0:hx,vx:d*640,vy:0,dir:d,d:12,own:o,c:'#cccccc'}:{kind,x:hx,y:P.y-26,vx:d*MAHV,vy:0,dir:d,tr:0,d:14,own:o,c:'#cccccc'})};
 own('7',()=>{const r={hookF:shot(7,hook(150,'hook')),hookB:shot(7,hook(-150,'hook')),maF:shot(7,hook(200,'maHook')),maB:shot(7,hook(-200,'maHook'))};
  rec('7. a mini boss\'s hook and the archmage\'s fast hook: taken from the front, not from behind',r.hookF==='b'&&r.hookB==='h'&&r.maF==='b'&&r.maB==='h',r)});

 /* 8-10: what must not change */
 own('8',()=>{const a=blow(0,-40),b=shot(0,arrow(-220,0));rec('8. every other weapon still guards all round: the sword takes a blow and an arrow from behind',a.fh===3&&a.lost===0&&b==='b',{a,b})});
 own('9',()=>{const k=SRG.fr;let a,b;try{SRG.fr=0;a=blow(7,-40);b=shot(7,arrow(-220,0))}finally{SRG.fr=k}rec('9. SRG.fr=0 leaves only its look: it then guards all round',a.fh===3&&a.lost===0&&b==='b',{a,b})});
 own('10',()=>{const r=shot(7,()=>{eshots.push({kind:'maHand',x:P.x-30,y:G-30,vx:0,vy:0,r:52,w:.02,m:.02,d:16,c:'#cccccc',own:{dead:false,x:40,y:G}})});
  rec('10. an area burst all round the hero (the archmage\'s hand, its middle behind) keeps every weapon\'s rule: the guard takes it',r==='b',{r})});

 /* 11-12: its look */
 own('11',()=>{reset(7);let gd=0,arc=0,inP=0;const g0=srGuardDraw,d0=drawP,a0=akGuard;let ts=performance.now();last=ts;const fr=n=>{for(let i=0;i<n;i++){ts+=1000/60;frame(ts)}};
  srGuardDraw=function(){if(inP)gd++;return g0.apply(this,arguments)};drawP=function(){inP=1;try{return d0.apply(this,arguments)}finally{inP=0}};
  akGuard=function(){if(inP)arc++;return a0.apply(this,arguments)};   /* the two blades of air of a plain guard */
  const r={};try{fr(2);K.f=1;fr(8);r.hand=[gd,arc];K.f=0;fr(3);gd=arc=0;fr(4);r.fade=[gd,arc];fr(12);gd=arc=0;fr(4);r.down=[gd,arc];P.srX=lying(150);K.f=1;fr(8);r.away=[gd,arc];K.f=0;fr(20);P.srX=null;
   P.w=0;stats();gd=arc=0;K.f=1;fr(8);r.sword=[gd,arc];K.f=0;fr(2)}finally{srGuardDraw=g0;drawP=d0;akGuard=a0;keys()}out.data.look=r;
  rec('11. blocking with it draws the half bubble of lightning, the axe in hand or away, and not the blades of air of a plain guard; it fades for a moment after the guard drops, then nothing; the sword has the plain guard',
   r.hand[0]>0&&r.hand[1]===0&&r.fade[0]>0&&r.down[0]===0&&r.away[0]>0&&r.away[1]===0&&r.sword[0]===0&&r.sword[1]>0,r)});
 own('12',()=>{SAVE.shs.std=1;SAVE.she='std';let n=0,nb=0,inP=0;   /* n: a shield drawn in front (raised or on the arm), nb: slung on the back (x<0), as for every weapon that cannot use it */
  const s0=drawShield,d0=drawP;let ts=performance.now();last=ts;const fr=k=>{for(let i=0;i<k;i++){ts+=1000/60;frame(ts)}};const r={};
  try{reset(7);r.k7=shK();P.srX=lying();r.k7a=shK();P.srX=null;drawShield=function(k,x){if(inP){if(x>0)n++;else nb++}return s0.apply(this,arguments)};drawP=function(){inP=1;try{return d0.apply(this,arguments)}finally{inP=0}};
   K.f=1;fr(8);r.drawn7=n;r.back7=nb;K.f=0;fr(2);reset(0);r.k0=shK();n=0;nb=0;K.f=1;fr(8);r.drawn0=n;K.f=0;fr(2)}finally{drawShield=s0;drawP=d0;SAVE.she='';keys()}
  rec('12. no shield ever, even with one equipped: it blocks with its lightning and the shield stays slung on its back, as with the Axe (the sword still raises it)',r.k7===''&&r.k7a===''&&r.drawn7===0&&r.back7>0&&r.k0==='std'&&r.drawn0>0,r)});
 own('13',()=>{const t=WP[7].info;rec('13. its text tells of the half bubble of lightning that guards the front only, and that no shield goes with it, and nothing is left "still being made"',/held in both hands/.test(t)&&/blocks with half a bubble of lightning, but only from the front/.test(t)&&/cannot use a shield with it/.test(t)&&!/still being made/.test(t),{t})});
 /* the guard's picture alone (T fixed: its veins and rim move with T), drawn into a canvas with the hero's feet at (ox,oy): its opaque box
    (alpha over 24) in the hero's frame, and its light (each pixel's brightness times its alpha, summed) */
 const gbox=(u,par)=>{const W0=240,H0=200,ox=80,oy=150,c=document.createElement('canvas');c.width=W0;c.height=H0;const x=c.getContext('2d'),o0=g,on=P.on,T0=T;
  g=x;P.on=false;T=1.234;try{x.setTransform(1,0,0,1,ox,oy);srGuardDraw(0,!!par,u)}finally{g=o0;P.on=on;T=T0}
  const d=x.getImageData(0,0,W0,H0).data;let x0=1e9,x1=-1e9,y0=1e9,y1=-1e9,n=0,lum=0;
  for(let i=3;i<d.length;i+=4){lum+=(d[i-3]+d[i-2]+d[i-1])/765*d[i]/255;if(d[i]>24){const k=(i-3)/4,px=k%W0-ox,py=Math.floor(k/W0)-oy;n++;x0=Math.min(x0,px);x1=Math.max(x1,px);y0=Math.min(y0,py);y1=Math.max(y1,py)}}
  return{n,x0,x1,y0,y1,lum:Math.round(lum)}};
 own('14',()=>{const b=gbox(1),sc=[];reset(7);const g0=srGuardDraw,d0=drawP;let inP=0;
  srGuardDraw=function(){if(inP)sc.push(Math.sign(g.getTransform().a));return g0.apply(this,arguments)};drawP=function(){inP=1;try{return d0.apply(this,arguments)}finally{inP=0}};
  try{for(const f of [1,-1]){P.f=f;P.blk=1;P.bt=1;P.srBk=1;drawP()}}finally{srGuardDraw=g0;drawP=d0;P.blk=0;P.srBk=0;P.f=1}
  out.data.bubble=b;
  rec('14. the guard\'s picture is the front half of a bubble: nothing further behind the hero\'s middle than the guard reaches (SRG.dz), its foot on the floor, its top over the helmet, its front as far as SRG.rx (its bolts lick up to 14 farther), turned the way the hero faces',
   b.n>500&&b.x0>=-SRG.dz&&b.y1<=5&&b.y1>=-3&&b.y0<=-2*SRG.ry+4&&b.y0<-70&&b.x1>=SRG.rx-2&&b.x1<=SRG.rx+14&&sc.join()==='1,-1',{b,sc})});
 /* the axe in hand as the game draws it, in real frames: after 1.5 s (the guard held or not, standing or walking, facing f) so every smoothing
    has settled, then over 40 more frames, from each frame's own drawing (weapon2's transform): its spike tip (ty: height over the feet, tx: how
    far ahead of the hero's middle, the way it faces), its grip (gy), the end of its haft (ex ahead, ey height), and the bottom of its lowest drawn
    pixel (the axe alone drawn again with that transform), in world px under the floor below the hero's feet (so -3 is 3 px above it); and the
    hands (P.srHd: hu, how fully both hold it; hl, how far the far hand is off the haft's line). The extremes over those frames */
 const axeF=(guard,walk,f)=>{reset(7,{f:f||1});let ts=performance.now();last=ts;const fr=n=>{for(let i=0;i<n;i++){ts+=1000/60;frame(ts)}};
  const w0=weapon2,d0=drawP,cv2=document.createElement('canvas');cv2.width=cv.width;cv2.height=cv.height;const x=cv2.getContext('2d');let C=null,R=null,inP=0;
  drawP=function(){C=g.getTransform();inP=1;try{return d0.apply(this,arguments)}finally{inP=0}};
  weapon2=function(X,Y,ang,w){if(w===7&&inP&&!R)R={M:g.getTransform(),a:[...arguments],C,px:P.x,py:P.y,f:P.f};return w0.apply(this,arguments)};
  const F=[];
  try{K.f=guard?1:0;if(walk){if((f||1)>0)K.d=1;else K.a=1}fr(90);
   for(let i=0;i<40;i++){R=null;fr(1);if(!R)continue;const X=R.a[0],Y=R.a[1],ang=R.a[2],off=R.a[4]||0,m=R.M.translate(X+off,Y).rotate(ang*180/PI),Ci=R.C.inverse(),
     wp=q=>Ci.transformPoint(m.transformPoint(new DOMPoint(q[0],q[1]))),tp=wp([SRK.tip,0]),gp=wp([0,0]),ep=wp([-24,0]);
    x.setTransform(1,0,0,1,0,0);x.clearRect(0,0,cv2.width,cv2.height);const g0=g;g=x;try{x.setTransform(R.M);w0.apply(null,R.a)}finally{g=g0}
    const d=x.getImageData(0,0,cv2.width,cv2.height).data;let low=-1;for(let j=3;j<d.length;j+=4)if(d[j]>24)low=Math.max(low,Math.floor((j-3)/4/cv2.width));
    const fy=R.C.transformPoint(new DOMPoint(R.px,R.py)).y,sc=Math.hypot(R.C.c,R.C.d),h=P.srHd;
    const hl=h?Math.abs((h.b[0]-h.f[0])*Math.sin(ang)-(h.b[1]-h.f[1])*Math.cos(ang)):99;
    F.push({low:low<0?null:(low+1-fy)/sc,ty:tp.y-R.py,tx:(tp.x-R.px)*R.f,gy:gp.y-R.py,ex:(ep.x-R.px)*R.f,ey:ep.y-R.py,hu:h?h.u:0,hl,ang})}}finally{weapon2=w0;drawP=d0;keys()}
  const v=k=>F.map(q=>q[k]),r1=n=>+n.toFixed(1);if(!F.length||F.some(q=>q.low===null))return null;
  return{n:F.length,low:r1(Math.max(...v('low'))),lowMin:r1(Math.min(...v('low'))),ty:r1(Math.max(...v('ty'))),tyMin:r1(Math.min(...v('ty'))),txMin:r1(Math.min(...v('tx'))),
   gy:r1(Math.max(...v('gy'))),exMax:r1(Math.max(...v('ex'))),eyMin:r1(Math.min(...v('ey'))),hu:+Math.min(...v('hu')).toFixed(3),hl:r1(Math.max(...v('hl'))),ang:+F[F.length-1].ang.toFixed(3)}};
 own('15',()=>{const rest=axeF(0,0),gs=axeF(1,0),gw=axeF(1,1),gl=axeF(1,0,-1),gwl=axeF(1,1,-1),G4=[gs,gw,gl,gwl];out.data.hold={rest,gs,gw,gl,gwl};
  rec('15. guarding, the axe is held across the body in both hands (the owner\'s picture): its spike up in front over the helmet, the end of its haft low behind the hero\'s middle, both hands on the haft, and nothing of it within 2 px of the floor, standing or walking, facing either way (every frame of a stride)',
   !!rest&&G4.every(h=>!!h&&h.hu>=.99&&h.hl<1.5&&h.txMin>=25&&h.ty<=-60&&h.exMax<=-3&&h.eyMin>=-18&&h.low<=-2),{rest,gs,gw,gl,gwl})});
 /* the axe's angle as drawP draws it in hand (not the HUD), frame by frame */
 const angs=f=>{reset(7);let ts=performance.now();last=ts;const fr=n=>{for(let i=0;i<n;i++){ts+=1000/60;frame(ts)}};const w0=weapon2,d0=drawP;let inP=0;const st={cur:null};
  weapon2=function(x,y,ang,w){if(w===7&&inP)st.cur=ang;return w0.apply(this,arguments)};drawP=function(){inP=1;try{return d0.apply(this,arguments)}finally{inP=0}};
  try{return f(fr,st)}finally{weapon2=w0;drawP=d0;keys()}};
 const restA=()=>srRestAng(0,0,0,0);   /* the angle at rest at this moment (it sways a little with T) */
 own('16',()=>{const A=angs((fr,st)=>{const A=[];fr(30);A.push(['rest',st.cur,P.srBk||0,restA()]);K.f=1;fr(1);A.push(['1 frame',st.cur,P.srBk,restA()]);fr(1);A.push(['2 frames',st.cur,P.srBk,restA()]);fr(10);A.push(['held',st.cur,P.srBk,restA()]);
   K.f=0;fr(1);A.push(['let go, 1 frame',st.cur,P.srBk,restA()]);fr(20);A.push(['after',st.cur,P.srBk,restA()]);fr(30);A.push(['later',st.cur,P.srBk,restA()]);return A});
  const v=k=>A.find(a=>a[0]===k),lo=SRGD.ang,btw=k=>{const a=v(k)[1],r0=v(k)[3];return a>Math.min(r0,lo)+.02&&a<Math.max(r0,lo)-.02};out.data.anim=A;
  rec('16. it moves into the guard hold and out of it, not at once: a frame into the guard the axe is on its way there, held it is in the guard hold (SRGD), a frame after letting go on its way back, then at rest again',
   Math.abs(v('rest')[1]-v('rest')[3])<.01&&btw('1 frame')&&btw('2 frames')&&Math.abs(v('held')[1]-lo)<1e-6&&v('held')[2]===1&&btw('let go, 1 frame')&&v('after')[2]===0&&Math.abs(v('later')[1]-v('later')[3])<.01,{A,lo})});
 own('17',()=>{const B=[0,.25,.5,1].map(u=>gbox(u)),p=gbox(1,1);out.data.grow={B,par:p};
  rec('17. the bubble grows out from the hero\'s middle as the guard goes up (nothing at 0, wider, taller and lower as it rises) and shines brighter in the parry window',
   B[0].n===0&&B[1].n>0&&B[1].x1<B[2].x1&&B[2].x1<B[3].x1&&B[1].y0>=B[2].y0&&B[2].y0>=B[3].y0&&B[1].y1<B[2].y1&&B[2].y1<B[3].y1&&B[1].n<B[2].n&&B[2].n<B[3].n&&p.lum>B[3].lum*1.15,{B,par:p})});
 own('18',()=>{const run=gd=>angs((fr,st)=>{const A=[];let bk=null;fr(30);if(gd){K.f=1;fr(12);K.f=0}P.aid=40;D.e=.15;   /* the same attack number: each swing has a little twist of its own from it */
   for(let i=0;i<40&&A.length<6;i++){fr(1);if(P.act){if(bk===null)bk=P.srBk||0;A.push(+st.cur.toFixed(5))}}return{A,bk}});
  const a=run(0),b=run(1);out.data.fadeSwing={a,b};
  rec('18. a swing started while the guard still fades is the same swing as one from rest: the axe\'s angle on each of its first 6 frames',
   a.A.length===6&&JSON.stringify(a.A)===JSON.stringify(b.A)&&b.bk>0,{a,b})});
}catch(e){rec('no error',false,{err:String(e&&e.stack||e)})}finish()})();
