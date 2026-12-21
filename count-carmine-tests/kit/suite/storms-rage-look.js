/* Storm's Rage, step 2 of its build (the owner's secret thunder axe, weapon 7, switched on for this test): its own look and aura, and the two-hand
   hold at rest. It draws differently from the axe; its aura has rows of its own (the axe keeps its own) and draws at every stage, the same picture
   twice at one moment (no random numbers). The seams between its blade's panels hold blue light in the plain axe too, brighter with each stage
   (since 2026-12-21, the patterns on its blade, hammer and binding). At plain rest (standing, both ends of a stride, jumping up, falling) both hands hold the haft, each
   within reach of its shoulder (an arm is two 8.3 px segments), the far hand higher up the haft. An attack swings it in both hands
   (since 2026-12-21; storms-rage-swing.js follows each swing), its skill thrusts it in one; its guard holds it across the body in both hands (since 2026-12-21, SRGD); and the axe and
   the other weapons are held as before. Its handle is longer than the axe's (the owner, 2026-12-21: "make the handle for stomr's rage slightly
   longer"): all of the extra is under the hand, its end stays off the floor in every pose, and it lies whole inside its icon. */
(function(){const out={steps:[],data:{}};const rec=(n,ok,info)=>out.steps.push({name:n,ok:!!ok,info:ok?undefined:info});
function finish(){out.errors=window.__errs;const p=document.createElement('pre');p.id='__t';p.textContent='B64['+btoa(unescape(encodeURIComponent(JSON.stringify(out))))+']';document.body.appendChild(p)}
try{window.__noCamp=1;window.__noFast=1;window.requestAnimationFrame=()=>0;window.__srOn=1;const DT=1/60;
 localStorage.clear();readSave(1);cleanSave();SAVE.wf={1:1,2:1,3:1,4:1,5:1,6:1,7:1};SAVE.wl=[7,2];SAVE.she='';save();readRun(1);startPlay();cut=null;enemies=[];
 const keys=()=>{for(const k in D)D[k]=0;for(const k in K)K[k]=0};

 /* A. its look and aura, drawn alone */
 const CW=200,CH=120,c=document.createElement('canvas');c.width=CW;c.height=CH;const x=c.getContext('2d');
 const shot=(w,en,tt)=>{T=tt===undefined?1.234:tt;x.setTransform(1,0,0,1,0,0);x.fillStyle='#204030';x.fillRect(0,0,CW,CH);const g0=g;g=x;try{weapon2(60,60,0,w,0,2,en)}finally{g=g0}return x.getImageData(0,0,CW,CH).data};
 const diff=(a,b)=>{let n=0;for(let i=0;i<a.length;i+=4)if(Math.abs(a[i]-b[i])+Math.abs(a[i+1]-b[i+1])+Math.abs(a[i+2]-b[i+2])>48)n++;return n};
 const nd=diff(shot(2,0),shot(7,0));out.data.differ=nd;
 rec('it has a look of its own: 800 or more pixels differ from the axe drawn the same way',nd>=800,{nd});
 rec('its aura has rows of its own (colours, outline), and the axe keeps its own',AUC[7]!==AUC[2]&&AUC[2].join()==='#ff8a2a,#ffb040,#fff0c8'&&auPath(7)!==auPath(2),{a7:AUC[7],a2:AUC[2]});
 let err='';const same=[];for(let e=0;e<=5;e++){try{for(const tt of [.37,1.234,2.9])same.push(diff(shot(7,e,tt),shot(7,e,tt)))}catch(q){err=String(q&&q.stack||q)}}
 rec('its aura draws at every stage, and one moment draws the same picture twice (no random numbers)',!err&&same.length===18&&same.every(n=>n===0),{err,same});
 const fl=[1,2,3].map(k=>diff(shot(7,5,1+k*.05),shot(7,5,1)));out.data.flicker=fl;
 rec('at stage 5 its thunder moves from moment to moment',fl.some(n=>n>20),{fl});

 /* A2. the light in the seams between its blade's panels (SRWD.seam): blue in the plain axe, brighter with each stage; read along the seams at 4x */
 const SP=[];for(let y=8;y<=20.5;y+=1.5)SP.push([44,y],[48,y]);for(let q=37;q<=43;q++)SP.push([q,14.1]);for(let q=49;q<=55;q++)SP.push([q,14.1]);
 const c4=document.createElement('canvas');c4.width=800;c4.height=480;const x4=c4.getContext('2d');
 const seam=en=>{T=1.234;x4.setTransform(1,0,0,1,0,0);x4.fillStyle='#204030';x4.fillRect(0,0,800,480);const g0=g;g=x4;try{x4.setTransform(4,0,0,4,0,0);weapon2(60,60,0,7,0,2,en)}finally{g=g0}
  let bl=0,lu=0;for(const [a,b] of SP){const d=x4.getImageData(Math.round((60+a)*4-.5),Math.round((60+b)*4-.5),1,1).data;bl+=d[2]-d[0];lu+=.299*d[0]+.587*d[1]+.114*d[2]}return{bl:+(bl/SP.length).toFixed(1),lu:+(lu/SP.length).toFixed(1)}};
 const SM=[0,1,3,5].map(seam);out.data.seam=SM;
 rec('the seams between its blade\'s panels hold blue light in the plain axe, and shine brighter with each stage (1, 3, 5)',SM[0].bl>=40&&SM[1].lu>SM[0].lu&&SM[2].lu>SM[1].lu&&SM[3].lu>SM[2].lu&&SM[3].lu>=SM[0].lu+30,{SM});

 /* B. the hold, in the game */
 setupStage(5,{s:5,kind:'normal',goal:'clear',th:'meadow',name:'T',haz:'',chest:false,forge:false});cut=null;enemies=[];gs.ev=null;eshots=[];zones=[];PL=[];fade=0;flash=0;shake=0;   /* one flat island, the same every run: setupStage(5) alone picks an island at random (water, wind or a storm on it changes the moves) */
 const pose=o=>{keys();P.x=400;P.y=G;P.on=true;P.vy=0;P.mv=false;P.act='';P.sk0='';P.hurt=0;P.blk=0;P.f=1;P.wt=0;P.wsw=0;P.e=0;P.dash=0;Object.assign(P,o||{});T=1.234;draw();return P.srHd};
 const reach=h=>!!h&&Math.hypot(h.f[0]-h.sf[0],h.f[1]-h.sf[1])<=16.6&&Math.hypot(h.b[0]-h.sb[0],h.b[1]-h.sb[1])<=16.6&&h.b[1]<h.f[1]-6&&h.u===1;
 P.w=7;stats();const R={stand:pose(),step1:pose({mv:true,wt:PI/2}),step2:pose({mv:true,wt:3*PI/2}),up:pose({on:false,y:G-60,vy:-420}),down:pose({on:false,y:G-60,vy:420})};
 const bad=Object.keys(R).filter(k=>!reach(R[k]));out.data.hold=R;
 rec('at rest both hands hold it (standing, both ends of a stride, jumping up, falling): each within reach of its shoulder, the far hand higher up the haft',!bad.length,{bad,R});
 /* an attack and a heavy attack: both hands (storms-rage-swing.js); its skill: one hand; its guard (since 2026-12-21, the owner's picture):
    both hands, across the body (SRGD), each within reach of its shoulder, the far hand further up the haft */
 const act=(press,hold)=>{pose();if(press)D[press]=.15;let h=1;for(let i=0;i<8;i++){if(hold)K[hold]=1;step(DT)}T+=.02;draw();h=P.srHd;keys();for(let i=0;i<150;i++)step(DT);return h};
 P.cds[7]=0;const busy={attack:act('e'),heavy:act('r'),block:act(null,'f'),skill:act('g')};
 const bk=busy.block;
 rec('an attack and a heavy attack swing it in both hands, its skill holds it in one; its guard holds it across the body in both hands, each within reach, the far hand further up',
  !!busy.attack&&busy.attack.u===1&&!!busy.heavy&&busy.heavy.u===1&&busy.skill===null&&!!bk&&bk.u===1&&bk.b[1]<bk.f[1]&&Math.hypot(bk.f[0]-bk.sf[0],bk.f[1]-bk.sf[1])<=16.6&&Math.hypot(bk.b[0]-bk.sb[0],bk.b[1]-bk.sb[1])<=16.6,busy);
 /* the other weapons are held as before */
 const others=[0,1,2,3,4,5,6].filter(w=>{SAVE.wl=[w,7];P.w=w;stats();P.dg=2;return pose()!==null});SAVE.wl=[7,2];P.w=7;stats();
 rec('no other weapon is held in two hands at rest',!others.length,{others});
 /* C. dropped on the floor (reLie, as a scene drops it, either way): its head and the end of its haft both rest on the floor, each within 2 px of
    it (since 2026-12-21: its new head is lopsided, so each way has its own tilt; the axe's numbers sank it 3.75 one way and left its head 5.75
    up the other). The lowest opaque pixel of each half of the drawing, under weapon2's origin, against the floor reLie draws it over (lift+3) */
 {const S=4,LW=200*S,lc=document.createElement('canvas');lc.width=LW;lc.height=LW;const lx=lc.getContext('2d');
  const low=ang=>{lx.setTransform(1,0,0,1,0,0);lx.clearRect(0,0,LW,LW);const g0=g;g=lx;T=1.234;try{lx.setTransform(S,0,0,S,100*S,100*S);lx.lineJoin='round';lx.lineCap='round';lx.strokeStyle=OL;lx.lineWidth=1.3;weapon2(0,0,ang,7,0,2,0)}finally{g=g0}
   const d=lx.getImageData(0,0,LW,LW).data;let x0=1e9,x1=-1;for(let i=3,k=0;i<d.length;i+=4,k++)if(d[i]>100){const X=k%LW;if(X<x0)x0=X;if(X>x1)x1=X}
   const mid=(x0+x1)/2;let L=-1e9,R=-1e9;for(let i=3,k=0;i<d.length;i+=4,k++)if(d[i]>100){const X=k%LW,Y=(k-X)/LW;if(X<mid){if(Y>L)L=Y}else if(Y>R)R=Y}return[(L+1)/S-100,(R+1)/S-100]};
  const lie={};for(const [n,a] of [['right',0],['left',PI]]){const q=reLie(7,a),lr=low(q[0]),fl=q[1]+3;lie[n]={tilt:+q[0].toFixed(3),lift:q[1],sunk:lr.map(v=>+(v-fl).toFixed(2))}}
  out.data.lie=lie;rec('dropped on the floor either way, its head and the end of its haft both rest on it (each within 2 px of the floor)',Object.values(lie).every(r=>r.sunk.every(v=>Math.abs(v)<=2)),lie)}
 /* D. its handle: the weapon drawn alone, along its haft: how far it reaches under the hand (x under 0) and past it */
 {const S=4,LW=200*S,lc=document.createElement('canvas');lc.width=LW;lc.height=LW;const lx=lc.getContext('2d',{willReadFrequently:true});
  const box=(w,z,f)=>{lx.setTransform(1,0,0,1,0,0);lx.clearRect(0,0,LW,LW);const g0=g;g=lx;T=1.234;try{lx.setTransform(S*z,0,0,S*z,100*S,100*S);lx.lineJoin='round';lx.lineCap='round';lx.strokeStyle=OL;lx.lineWidth=1.3;f(w)}finally{g=g0}
   const d=lx.getImageData(0,0,LW,LW).data;let x0=1e9,x1=-1,y0=1e9,y1=-1;for(let i=3,k=0;i<d.length;i+=4,k++)if(d[i]>100){const X=k%LW,Y=(k-X)/LW;if(X<x0)x0=X;if(X>x1)x1=X;if(Y<y0)y0=Y;if(Y>y1)y1=Y}
   return[x0,x1+1,y0,y1+1].map(v=>+(v/S/z-100/z).toFixed(1))};
  const hd={axe:box(2,1,w=>weapon2(0,0,0,w,0,2,0)),storm:box(7,1,w=>weapon2(0,0,0,w,0,2,0))};out.data.handle=hd;
  rec('its handle reaches 24 to 27 under the hand (the axe\'s 18), and its head ends where it did (64 to 67 past it, where its bolts start)',hd.storm[0]<=-24&&hd.storm[0]>=-27&&hd.axe[0]>-19&&hd.storm[1]>=64&&hd.storm[1]<=67&&SRK.tip===64,hd);
  /* the hammer block on its back (the owner, 2026-12-21: "make the back of the storm's rage bigger", then small steps down and up): how high it
     stands over the haft, and how wide it is near its face (it was 20.5 and 11) */
  const bk=box(7,1,w=>{g.beginPath();g.rect(-99,-99,198,81);g.clip();weapon2(0,0,0,w,0,2,0)});out.data.back=bk;
  rec('the block on its back is big: 24.5 to 26 high and 17 to 20 wide near its face, and no taller than the axe\'s own back',bk[2]<=-24.5&&bk[2]>=-26&&bk[1]-bk[0]>=17&&bk[1]-bk[0]<=20&&bk[2]>hd.axe[2],bk);
  const ic=box(7,3,w=>{g.rotate(-.75);g.scale(WIC[w][1],WIC[w][1]);weapon2(WIC[w][0],0,0,w,0,2)});out.data.icon=ic;
  rec('its icon holds the whole of it: nothing nearer than .5 to the edge of the 44 by 44 picture',ic[0]>=-21.5&&ic[1]<=21.5&&ic[2]>=-21.5&&ic[3]<=21.5,{ic});
  /* the end of the handle over the hero's feet, from the game's own drawing (weapon2's transform inside drawP), in real frames, for every race */
  const w0=weapon2,d0=drawP;let C=null,inP=0,low={},tag='';
  drawP=function(){C=g.getTransform();inP++;try{return d0.apply(this,arguments)}finally{inP--}};
  weapon2=function(X,Y,a,w,off){if(inP&&w===7&&tag&&!P.srX){const m=C.inverse().multiply(g.getTransform().translate(X+(off||0),Y).rotate(a*180/PI));for(const v of [-3,3]){const h=P.y-m.transformPoint(new DOMPoint(-25,v)).y;if(!(low[tag]<h))low[tag]=+h.toFixed(1)}}return w0.apply(this,arguments)};
  let ts=performance.now();last=ts;const fr=n=>{for(let i=0;i<n;i++){ts+=1000/60;hst=0;enemies=[];P.hp=P.mh;frame(ts)}},gs0=goalStep;goalStep=()=>{};
  try{for(const r of Object.keys(RC)){SAVE.race=r;pose();stats();const at=(t,f)=>{tag=r+' '+t;f();tag='';keys();fr(20)};fr(30);
    at('standing',()=>fr(60));at('running',()=>{K.d=1;fr(70)});at('jumping and landing',()=>{P.vy=-420;P.on=false;fr(80)});at('falling far',()=>{P.y=G-280;P.on=false;P.vy=0;fr(90)});at('guarding, then walking',()=>{K.f=1;fr(50);K.a=1;fr(50)});at('light',()=>{D.e=.15;fr(30)});at('heavy',()=>{D.r=.15;fr(50)})}}
  finally{weapon2=w0;drawP=d0;goalStep=gs0;SAVE.race='human';stats()}
  const near=Object.keys(low).filter(k=>low[k]<2);out.data.low=low;
  rec('the end of its handle stays 2 px or more off the floor in every pose, every race (standing, running, jumping, landing, guarding, light, heavy)',Object.keys(low).length===7*Object.keys(RC).length&&!near.length,{near:near.map(k=>k+': '+low[k]),n:Object.keys(low).length})}
 rec('no error',!(window.__errs||[]).length,window.__errs);
}catch(e){rec('no error',0,String(e&&e.stack||e))}window.__srOn=0;finish()})();
