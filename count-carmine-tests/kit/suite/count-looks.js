(function(){
/* How Count Carmine looks (drawn anew for 2.4.0; the owner of the old one, 2026-12-25: "this one looks sloppy"; 2026-12-26: "make him a bit more humane", "make his head proportion realistic to his body"). Measured on pictures of him alone (drawB on an empty canvas, 2 px to a unit, he faces +x,
   T fixed; a pixel counts when its alpha is over 200):
   1. the look: a black coat, a cloak lined in wine red, a little gold, a pale face with two eyes that glow in it where the painter says they are (tlE), hotter in every phase; the small build he has again since 2.6.0 (his eyes
      lie about a sixth of his height under his crown); in the Duel he stands on the floor while B.y swings, and his blade stays where it hits; each phase differs from the one before (the Shield's wing, the Eclipse's two); dazed he lets the rapier hang;
   2. what a player aims by: the top of his head, the sole and toe of his front boot (so his height) and the tip of his rapier in 8 poses of each phase, against the numbers of the picture he was
      released with (BASE). Its tip is found by drawing him once more without it, drawB.nb. Whoever draws him anew on purpose records them anew; anybody else must not move them.
   Drawing must not use the game's random numbers: rnd is Math.random itself and cannot be counted, so the drawing functions' own text is searched
   for it, and the same moment drawn twice must give the same picture. */
const out={steps:[],data:{}};const rec=(name,ok,info)=>out.steps.push({name,ok:!!ok,info:ok?undefined:info});
function finish(){out.errors=window.__errs;const p=document.createElement('pre');p.id='__t';p.textContent='B64['+btoa(unescape(encodeURIComponent(JSON.stringify(out))))+']';document.body.appendChild(p)}
const BASE={"1":{"idle":{"top":-37,"sole":34,"toe":15,"h":71,"tip":[81.5,6.5]},"wind":{"top":-36.5,"sole":34,"toe":16.5,"h":70.5,"tip":[60.5,-64.5]},"strike":{"top":-32,"sole":34,"toe":23,"h":66,"tip":[104,-15.5]},"sm2":{"top":-37.5,"sole":24,"toe":7.5,"h":61.5,"tip":[19,59.5]},"blades":{"top":-37,"sole":34,"toe":15,"h":71,"tip":[63,-48.5]},"grab2":{"top":-32,"sole":34,"toe":23.5,"h":66,"tip":[92,-15.5]},"fl2":{"top":-37.5,"sole":33,"toe":5.5,"h":70.5,"tip":[92,-18.5]},"cah2":{"top":-37.5,"sole":33,"toe":5.5,"h":70.5,"tip":[17.5,-73.5]}},"2":{"idle":{"top":-37.5,"sole":33,"toe":5.5,"h":70.5,"tip":[81.5,6.5]},"wind":{"top":-37.5,"sole":33,"toe":5.5,"h":70.5,"tip":[60.5,-64.5]},"strike":{"top":-37.5,"sole":33.5,"toe":4,"h":71,"tip":[104,-15.5]},"sm2":{"top":-37.5,"sole":24,"toe":7.5,"h":61.5,"tip":[19,59.5]},"blades":{"top":-37.5,"sole":33,"toe":5.5,"h":70.5,"tip":[63,-48.5]},"grab2":{"top":-37.5,"sole":33,"toe":5.5,"h":70.5,"tip":[92,-15.5]},"fl2":{"top":-37.5,"sole":33,"toe":5.5,"h":70.5,"tip":[92,-18.5]},"cah2":{"top":-37.5,"sole":33,"toe":5.5,"h":70.5,"tip":[17.5,-73.5]}},"3":{"idle":{"top":-41,"sole":33.5,"toe":10,"h":74.5,"tip":[81.5,6.5]},"wind":{"top":-41,"sole":33,"toe":5.5,"h":74,"tip":[60.5,-64.5]},"strike":{"top":-41,"sole":33.5,"toe":4,"h":74.5,"tip":[104,-15.5]},"sm2":{"top":-41,"sole":25.5,"toe":5,"h":66.5,"tip":[19,59.5]},"blades":{"top":-41,"sole":33,"toe":5.5,"h":74,"tip":[63,-48.5]},"grab2":{"top":-41,"sole":33,"toe":5.5,"h":74,"tip":[92,-15.5]},"fl2":{"top":-41,"sole":33,"toe":5.5,"h":74,"tip":[92,-18.5]},"cah2":{"top":-41,"sole":33,"toe":5.5,"h":74,"tip":[17.5,-73.5]}}};
try{window.__noCamp=1;window.requestAnimationFrame=()=>0;const DT=1/120,Q=2,OX=-110,OY=-84,BW2=220,BH=144,r1=v=>Math.round(v*10)/10;
 if(typeof CNSH==='object')CNSH.on=0;   /* since 2.7.0 he is a shadow in the first phase: this is about the man in it (count-shadow.js is about the shadow) */
 localStorage.clear();readSave(1);cleanSave();readRun(1);SAVE.dsel=0;DIFF=0;save();startPlay();cut=null;setupStage(NS,routeOpts(NS)[0]);cut=null;enemies=[];zones=[];eshots=[];
 for(let i=0;i<20;i++){B.s='idle';B.t=99;step(DT)}
 const POSE={idle:{t:99},wind:{},strike:{t:.1},sm2:{svy:420,svx:60},blades:{t:.03},grab2:{t:.1},fl2:{t:.1},cah2:{cahx:0}};
 /* him alone in state s and phase ph: the pixels (RGBA) of a BW2 x BH box around him */
 const pic=(s,ph,tt,nb)=>{const c=document.createElement('canvas');c.width=BW2*Q;c.height=BH*Q;const x=c.getContext('2d'),g0=g,k=Object.assign({},B),T0=T;
  g=x;try{x.setTransform(Q,0,0,Q,-OX*Q,-OY*Q);Object.assign(B,{s,t:.3,ph,hf:0,guard:0,x:0,y:0,base:0,f:1,stuck:0,svx:0,svy:0,cg:null},POSE[s]||{});T=tt===undefined?1:tt;drawB.gh=1;drawB.nb=nb?1:0;drawB()}
  finally{g=g0;drawB.gh=0;drawB.nb=0;for(const q in B)if(!(q in k))delete B[q];Object.assign(B,k);T=T0}
  return x.getImageData(0,0,c.width,c.height).data};
 const W2=BW2*Q,ix=(x,y)=>((Math.round((y-OY)*Q))*W2+Math.round((x-OX)*Q))*4;
 /* what is measured on one picture (e: the same picture without his rapier) */
 const meas=(d,e)=>{let n=0,dark=0,top=1e9,sole=-1e9,toe=-1e9,tip=null,td=0,col=1e9,sh=0;const H2=BH*Q;
  for(let py=0;py<H2;py++)for(let px=0;px<W2;px++){const i=(py*W2+px)*4;if(d[i+3]<=200)continue;const x=px/Q+OX,y=py/Q+OY,r=d[i],gg=d[i+1],b=d[i+2];n++;if(Math.max(r,gg,b)<70)dark++;
   if(Math.abs(x)<=8&&y<top)top=y;if(x>=1&&x<=26&&y>sole&&y<=44&&e[i+3]>200)sole=y;   /* on the picture without his rapier, which hangs in front of his boots at times */
   if(x<=-12&&x>=-26&&y<col&&y<-30)col=y;if(py===Math.round((-40-OY)*Q)&&Math.abs(x)<=30)sh++;
   if(Math.abs(d[i]-e[i])+Math.abs(d[i+1]-e[i+1])+Math.abs(d[i+2]-e[i+2])+Math.abs(d[i+3]-e[i+3])>120){const q=Math.hypot(x,y+18);if(q>td){td=q;tip=[x,y]}}}
  for(let py=0;py<H2;py++)for(let px=0;px<W2;px++){const i=(py*W2+px)*4;if(e[i+3]<=200)continue;const x=px/Q+OX,y=py/Q+OY;if(x>=1&&x<=40&&y>=sole-2&&x>toe)toe=x}
  return{n,dark:+(dark/n).toFixed(3),top,sole,toe,h:sole-top,tip,collar:col,shoulder:sh/Q}};
 const eye=d=>{const i=ix(4.6,-44+Math.sin(1*3-.8)*.8);return[d[i],d[i+1],d[i+2]]};
 /* the mouth (x 1..9, y -41..-33 around the head's bob): white pixels (fangs) and nearly black ones (an open maw) */
 const mouth=d=>{let wh=0,maw=0;for(let y=-39;y<=-35;y+=.5)for(let x=2;x<=8;x+=.5){const i=ix(x,y);if(d[i+3]<=200)continue;if(d[i]>245&&d[i+1]>245&&d[i+2]>245)wh++;else if(d[i]<70&&d[i+1]<30&&d[i+2]<40)maw++}return{wh,maw}};
 const differ=(a,b)=>{let n=0;for(let i=0;i<a.length;i+=4){const sa=a[i+3]>200,sb=b[i+3]>200;if(sa!==sb||(sa&&Math.abs(a[i]-b[i])+Math.abs(a[i+1]-b[i+1])+Math.abs(a[i+2]-b[i+2])>60))n++}return n};
 const M={},PX={};for(const ph of [1,2,3]){M[ph]={};for(const s of Object.keys(POSE)){const d=pic(s,ph);if(s==='idle'||s==='wind')PX[s+ph]=d;M[ph][s]=meas(d,pic(s,ph,undefined,1));}}
 const D12=differ(PX.idle1,PX.idle2),D23=differ(PX.idle2,PX.idle3);out.data.now=M;out.data.phaseDiff=[D12,D23];out.data.base=BASE;
 /* 1. the look */
 const share=(d,f)=>{let n=0,k=0;for(let i=0;i<d.length;i+=4)if(d[i+3]>200){n++;if(f(d[i],d[i+1],d[i+2]))k++}return+(k/n).toFixed(3)};
 const red=(r,q,b)=>r>=70&&r>q*2.2&&r>b*1.7,gold=(r,q,b)=>r>150&&q>r*.55&&q<r*.9&&b<q*.72,pale=(r,q,b)=>r>185&&q>150&&b>165;
 for(const ph of [1,2,3]){const d=pic('idle',ph),o={dark:M[ph].idle.dark,red:share(d,red),gold:share(d,gold),pale:share(d,pale)};out.data['colours'+ph]=o;
  rec('phase '+ph+': he is black (.45 to .8 of him), wine red (.1 or more), with a line of gold (.006 to .06), pale skin and a white shirt (.012 to .07)',o.dark>.45&&o.dark<.8&&o.red>=.1&&o.gold>=.006&&o.gold<=.06&&o.pale>=.012&&o.pale<=.07,o)}
 /* the eyes: reported by the painter, in this very picture */
 const eyes=(s,ph)=>{TLE=[];let L;try{pic(s,ph)}finally{L=TLE;TLE=null}return L.map(e=>[(e.m[0]*e.x+e.m[2]*e.y+e.m[4])/Q+OX,(e.m[1]*e.x+e.m[3]*e.y+e.m[5])/Q+OY])};
 /* the iris beside the slit of his near eye, looked at from close by (24 px to a unit): its green and blue, red alone is a cool fire */
 const iris=ph=>{const [ex,ey]=eyes('idle',ph)[0],c=document.createElement('canvas');c.width=c.height=96;const x=c.getContext('2d'),g0=g,k=Object.assign({},B),T0=T;g=x;try{x.setTransform(24,0,0,24,-(ex-2)*24,-(ey-2)*24);Object.assign(B,{s:'idle',t:99,ph,hf:0,guard:0,x:0,y:0,base:0,f:1,stuck:0,svx:0,svy:0,cg:null});T=1;drawB.gh=1;drawB()}finally{g=g0;drawB.gh=0;for(const q in B)if(!(q in k))delete B[q];Object.assign(B,k);T=T0}
  const d=x.getImageData(0,0,96,96).data;let n=0,v=0;for(let py=40;py<=56;py+=2)for(let px=30;px<=66;px+=2){const i=(py*96+px)*4;if(d[i]>235&&!(d[i+1]>240&&d[i+2]>225)&&d[i+1]<238){n++;v+=d[i+1]+d[i+2]}}return n?Math.round(v/n):0};
 {const bad=[],lum=[];for(const ph of [1,2,3])for(const s of Object.keys(POSE)){const E=eyes(s,ph),d=pic(s,ph);if(E.length!==2){bad.push([s,ph,'eyes '+E.length]);continue}let sum=0;
   for(const [x,y] of E){let hot=-1,skin=0;for(let v=-4;v<=4;v+=.5)for(let u=-5;u<=5;u+=.5){const i=ix(x+u,y+v);if(d[i+3]<=200)continue;if(Math.abs(u)<=1.5&&Math.abs(v)<=1.5&&d[i]>225)hot=Math.max(hot,d[i]+d[i+1]+d[i+2]);if(pale(d[i],d[i+1],d[i+2]))skin++}if(hot<270||skin<12)bad.push([s,ph,+x.toFixed(1),+y.toFixed(1),{hot,skin}]);sum+=hot}
   if(s==='idle')lum.push(iris(ph))}
  out.data.eyes={lum,at:eyes('idle',1).map(e=>e.map(r1))};rec('two eyes glow in his pale face, where the painter reports them, in 8 poses of each phase',!bad.length,bad.slice(0,8));
rec('and they burn hotter in every phase',lum[1]>lum[0]+20&&lum[2]>lum[1]+20,lum);
  {const o=[1,2].map(ph=>{const m=M[ph].idle,y=eyes('idle',ph)[0][1];return+((y-m.top)/m.h).toFixed(3)});rec('he is small again (2.6.0, "make count\'s body way smaller"): his eyes lie .14 to .21 of his height under his crown, his head is about a quarter of him (.1 while he had the build of a grown man)',o.every(v=>v>.14&&v<.21),o)}}
 /* in the Duel he stands: his boots stay on the floor while B.y swings by its six dots; the blade goes with B.y, as the hit does (TBBY) */
 {const k=Object.assign({},B),o={};try{for(const s of ['strike','idle'])for(const v of [-6,0,6]){Object.assign(B,{s,t:.1,ph:1,hf:0,guard:0,x:400,base:G-34,y:G-34+v,f:1,cg:null});const c=document.createElement('canvas');c.width=300;c.height=420;const x=c.getContext('2d'),g0=g;g=x;let sole=0;try{x.setTransform(2,0,0,2,-2*(400-75),-2*(G-170));drawB.nw=1;CNW=null;CBG=null;drawB.nb=1;drawB()}finally{g=g0;drawB.nw=0;drawB.nb=0}const d=x.getImageData(0,0,300,420).data;for(let py=300;py<400;py++)for(let px=130;px<230;px++)if(d[(py*300+px)*4+3]>235)sole=py;o[s+v]=[+(sole/2-170).toFixed(1),+(B.gxtp[1]).toFixed(1)]}}finally{for(const q in B)if(!(q in k))delete B[q];Object.assign(B,k)}
  out.data.stands=o;const V=Object.values(o);rec('in the Duel his boots stay on the floor while B.y swings by six dots, and the point of his blade stays at one height over B.y (as the hit does)',V.every(q=>Math.abs(q[0])<=3)&&['strike','idle'].every(s=>Math.abs(o[s+'-6'][1]-o[s+'6'][1])<1.5),o)}
 rec('each phase differs from the one before: over 1500 pixels of him standing (the Shield\'s wing, the Eclipse\'s two)',D12>1500&&D23>1500,[D12,D23]);
 rec('each phase has more of him than the one before (solid pixels up by 8% or more)',M[2].idle.n>M[1].idle.n*1.08&&M[3].idle.n>M[2].idle.n*1.08,[M[1].idle.n,M[2].idle.n,M[3].idle.n]);
 {POSE.stagger={t:1};const d=pic('stagger',1),m=meas(d,pic('stagger',1,undefined,1));out.data.dazed=m.tip;rec('dazed he lets the rapier hang: its tip is near the floor, in front of him',m.tip[1]>18&&m.tip[1]<46&&m.tip[0]>8,m.tip);delete POSE.stagger}
 /* 2. nothing a player aims by moved */
 const bad=[];for(const ph of [1,2,3])for(const s of Object.keys(POSE)){const a=M[ph][s],b=(BASE[ph]||{})[s];if(!b){bad.push('no BASE');break}
  for(const k of ['top','sole','toe','h'])if(Math.abs(a[k]-b[k])>3)bad.push('ph'+ph+' '+s+' '+k+': '+a[k]+' was '+b[k]);
  if(!a.tip||!b.tip||Math.hypot(a.tip[0]-b.tip[0],a.tip[1]-b.tip[1])>4)bad.push('ph'+ph+' '+s+' tip: '+a.tip+' was '+b.tip)}
 rec('the top of his head, his front boot and his height are within 3 px of what he was released with, the tip of his rapier within 4, in 8 poses of each phase',bad.length===0,bad.slice(0,20));
 /* 2b. (2.5.1, "make his face slightly sharper") the line round his face is as strong on the shaded side as on the light one; the shadow used to lie over its inner half, which left a notch under his chin.
    His head alone, 24 px to a unit, one row between the corner of the jaw and the chin: the near jaw runs flatter there, so an even line is the wider one on its side */
 {const q=24,c=document.createElement('canvas');c.width=30*q;c.height=44*q;const x=c.getContext('2d'),g0=g;g=x;try{x.setTransform(q,0,0,q,12*q,72*q);cnHead({C:v=>v,m:0,t:1,fl:1,ex:0,dz:0},0,false)}finally{g=g0}
  const y=Math.round((72-32+CNHD[2]+(-34.6+32)*CNHD[1])*q),d=x.getImageData(0,y,c.width,1).data,ink=i=>i>=0&&i<c.width&&d[i*4+3]>200&&d[i*4]+d[i*4+1]+d[i*4+2]<70,run=(i,s)=>{while(i>=0&&i<c.width&&!ink(i))i+=s;let n=0;while(ink(i)){n++;i+=s}return+(n/q).toFixed(2)},near=run(0,1),far=run(c.width-1,-1);
  out.data.jawLine={near,far};rec('the line round his face is as strong on the shaded side as on the light one',near>=far&&far>1.2,{near,far})}
 /* 3. no random numbers in the drawing */
 {const src=[drawB,caDrawB].concat(['mcWing','mcClaw','mcMist','cnCloak','cnCollar','cnLeg','cnArm','cnHand','cnGrip','cnRose','cnCoat','cnRuby','cnHead','cnBloom','cnRing','cnPull','cnEye','cnGait','cnLegH','cnDrape','cnFlap','cnKn','cnLin','cnTrail','bsRing','orPl','orOne','orOff'].filter(n=>typeof window[n]==='function').map(n=>window[n])).map(f=>String(f)).join('\n');
  const same=[1,2,3].every(ph=>differ(pic('idle',ph,2.345),pic('idle',ph,2.345))===0),moves=differ(pic('idle',3,2.345),pic('idle',3,2.9))>0;
  rec('his drawing does not call rnd() or Math.random (the text of drawB, caDrawB and his helpers), the same moment drawn twice is the same picture, and another moment is another picture',!/\brnd\s*\(|Math\.random/.test(src)&&same&&moves,{same,moves})}
 /* 5. (round 2) his wings lie behind every warning, and the mist is there only while he stands on the floor. The screen is drawn four times around him in
    the Eclipse: with and without the warning, with and without wings (mcWing made empty). Where a wing shows and the warning lies (both found on those
    pictures), the warning must change the picture at least 0.8 times as much as it does on the screen without wings (the blood walls are solid: 0.75) */
 if(typeof mcWing==='function'&&typeof mcMist==='function'){
  const BX0=560,box=()=>{fade=0;flash=0;shake=0;T=1;cam=clamp(B.x-W/2,0,Math.max(0,WW-W));camY=0;draw();const k=cv.width/W;return g.getImageData(Math.round((B.x-cam-85)*k),Math.round((G-34-150)*k),Math.round(170*k),Math.round(190*k)).data};
  const noW=f=>{const k=mcWing;mcWing=function(){};try{return f()}finally{mcWing=k}},noC=f=>{const k=caDrawB;caDrawB=function(){};try{return f()}finally{caDrawB=k}};
  const dd=(a,b,i)=>Math.abs(a[i]-b[i])+Math.abs(a[i+1]-b[i+1])+Math.abs(a[i+2]-b[i+2]);
  const CASES={heron:{set:{s:'cah1',t:.3,cahx:BX0,cahm:.75},off:noC},dive:{set:{s:'dive2',t:.3,dx:BX0-64,y:G-34-20},off:noC},walls:{set:{s:'idle',t:99,cg:{l:BX0-34,r:BX0+40,w:0,wm:1,t:2}},off:f=>{const c=B.cg;B.cg=null;try{return f()}finally{B.cg=c}}}};
  const WR={};let wok=true;
  for(const nm of Object.keys(CASES)){const c=CASES[nm],k=Object.assign({},B);let r;
   try{Object.assign(B,{ph:3,hf:0,guard:0,x:BX0,y:G-34,base:G-34,f:-1,svx:0,svy:0,cg:null},c.set);P.x=BX0-250;enemies=[];zones=[];eshots=[];
    const A=box(),A2=box(),Bn=c.off(box),Cw=noW(box),Dn=noW(()=>c.off(box));let n=0,got=0,ref=0,same=0;
    for(let i=0;i<A.length;i+=4){same+=dd(A,A2,i);if(dd(Bn,Dn,i)>24&&dd(Cw,Dn,i)>8){n++;got+=dd(A,Bn,i);ref+=dd(Cw,Dn,i)}}
    r={n,got:n?+(got/n).toFixed(1):0,ref:n?+(ref/n).toFixed(1):0,same}}
   finally{for(const q in B)if(!(q in k))delete B[q];Object.assign(B,k)}
   WR[nm]=r;if(!(r.same<9000&&r.n>(nm==='dive'?60:200)&&r.got>=r.ref*(nm==='heron'?.8:nm==='walls'?.75:.65)))wok=false}   /* same: the screen drawn twice; some specks of the hall's dust may differ, not his picture */
  out.data.warn=WR;
  rec('his wings do not cover a warning: where a wing shows, the Crimson Heron\'s column, the dive\'s band and the Circle of Blood\'s walls are as strong as on a screen without wings (200 pixels or more each, of the dive\'s mountain 60; 0.8 times or more, the solid blood walls 0.75, the pale picture in the mountain 0.65: over a dark wing it changes less)',wok,WR);
  {let n=0;const k0=mcMist,kb=Object.assign({},B);mcMist=function(){n++;return k0.apply(this,arguments)};let a,b2,a1;
   try{Object.assign(B,{s:'idle',t:99,ph:1,hf:0,x:BX0,y:G-34,base:G-34,cg:null});fade=0;draw();a1=n;n=0;B.ph=2;draw();a=n;n=0;Object.assign(B,{s:'cah2',cahx:BX0,y:G-34-60,base:G-34-60});draw();b2=n}
   finally{mcMist=k0;for(const q in B)if(!(q in kb))delete B[q];Object.assign(B,kb)}
   rec('the mist is drawn while he hovers over the floor (from the Blood Shield on, once a screen), not in the Duel, where he stands, and not while he hangs in the air on the Heron\'s rise',a===1&&b2===0&&a1===0,{duel:a1,floor:a,air:b2})}}
 else{rec('his wings do not cover a warning',false,'no mcWing here');rec('the mist is drawn while he stands on the floor and not in the air',false,'no mcMist here')}
 /* 4. the whole screen still draws in every state of his, in each phase, with no error */
 {let err='';const ST=['idle','wind','strike','cast','sm1','sm2','sm3','grab1','grab2','fl1','fl2','cah1','cah2','cah3','blades','stagger','trans','recover','tp','dying','nova1','vortex','mirror','scx','dive3'];
  for(const ph of [1,2,3])for(const s of ST)for(const hf of [0,.1]){const k=Object.assign({},B);try{Object.assign(B,{s,t:.3,ph,hf,cahx:B.x,ax:B.x-100,ay:B.y,svx:0,svy:0});fade=0;draw()}catch(e){err+=s+ph+': '+e.message+'; '}finally{for(const q in B)if(!(q in k))delete B[q];Object.assign(B,k)}}
  rec('the hall draws with him in 25 states, hit and not hit, in each phase, without an error',err==='',err)}
}catch(e){rec('threw',false,String(e.stack||e))}finish()})();
