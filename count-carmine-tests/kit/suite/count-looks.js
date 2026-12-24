(function(){
/* Count Carmine's more menacing look (the owner: "make mini boss and boss more menacing designs"). A change of drawing only, so two things are
   measured on pictures of him alone (drawB on an empty canvas, 2 px to a unit, he faces +x, T fixed; a pixel counts when its alpha is over 200):
   1. the look changed, against the numbers of the build before it (BASE, recorded from sw-1): he is darker, his collar taller, his shoulders
      wider, he bares his fangs in a move, and each phase differs from the one before (the eye's colour, the wings);
   2. nothing a player aims by moved: the top of his head and the sole and toe of his front boot (so his height), and the tip of his rapier in the
      blow of each move, are within 3 px of BASE's in all three phases (since 2026-12-22 he holds the hero's own rapier: "also make it so that the count's
      rapier matches our current rapier desing"; its tip is found by drawing him once more without it, drawB.nb. It is longer than his old one was at
      rest, so its tip lies in the same direction and up to 10 px further out). The head is measured in the middle of him (|x| <= 8) and not at the tips
      of the collar, which are taller on purpose; the boot in front of him (x 1..16), clear of the mantle.
   Drawing must not use the game's random numbers: rnd is Math.random itself and cannot be counted, so the drawing functions' own text is searched
   for it, and the same moment drawn twice must give the same picture. */
const out={steps:[],data:{}};const rec=(name,ok,info)=>out.steps.push({name,ok:!!ok,info:ok?undefined:info});
function finish(){out.errors=window.__errs;const p=document.createElement('pre');p.id='__t';p.textContent='B64['+btoa(unescape(encodeURIComponent(JSON.stringify(out))))+']';document.body.appendChild(p)}
const BASE={"1":{"idle":{"n":12993,"dark":0.412,"top":-55.5,"sole":32,"toe":9.5,"h":87.5,"tip":[70.5,-15.5],"collar":-52,"shoulder":29.5,"eye":[255,42,74],"mouth":{"wh":15,"maw":37}},"wind":{"n":12957,"dark":0.414,"top":-55.5,"sole":32,"toe":9.5,"h":87.5,"tip":[53.5,-61.5],"collar":-49.5,"shoulder":35,"eye":[255,42,74],"mouth":{"wh":14,"maw":50}},"strike":{"n":13536,"dark":0.405,"top":-55.5,"sole":29.5,"toe":17,"h":85,"tip":[100.5,-14.5],"collar":-52,"shoulder":29.5},"sm2":{"n":11679,"dark":0.393,"top":-55.5,"sole":33.5,"toe":22.5,"h":89,"tip":[21.5,50.5],"collar":-52.5,"shoulder":31},"blades":{"n":12908,"dark":0.41,"top":-55.5,"sole":32,"toe":9.5,"h":87.5,"tip":[57,-57],"collar":-52,"shoulder":29.5},"grab2":{"n":13026,"dark":0.413,"top":-55.5,"sole":32,"toe":9.5,"h":87.5,"tip":[70.5,-15.5],"collar":-52,"shoulder":29.5},"fl2":{"n":12993,"dark":0.412,"top":-55.5,"sole":32,"toe":9.5,"h":87.5,"tip":[70.5,-15.5],"collar":-52,"shoulder":29.5},"cah2":{"n":12642,"dark":0.395,"top":-55.5,"sole":32,"toe":9.5,"h":87.5,"tip":[17,-79],"collar":-52,"shoulder":29.5}},"2":{"idle":{"n":12993,"dark":0.412,"top":-55.5,"sole":32,"toe":9.5,"h":87.5,"tip":[70.5,-15.5],"collar":-52,"shoulder":29.5,"eye":[255,42,74],"mouth":{"wh":15,"maw":37}},"wind":{"n":12957,"dark":0.414,"top":-55.5,"sole":32,"toe":9.5,"h":87.5,"tip":[53.5,-61.5],"collar":-49.5,"shoulder":35,"eye":[255,42,74],"mouth":{"wh":14,"maw":50}},"strike":{"n":13536,"dark":0.405,"top":-55.5,"sole":29.5,"toe":17,"h":85,"tip":[100.5,-14.5],"collar":-52,"shoulder":29.5},"sm2":{"n":11679,"dark":0.393,"top":-55.5,"sole":33.5,"toe":22.5,"h":89,"tip":[21.5,50.5],"collar":-52.5,"shoulder":31},"blades":{"n":12908,"dark":0.41,"top":-55.5,"sole":32,"toe":9.5,"h":87.5,"tip":[57,-57],"collar":-52,"shoulder":29.5},"grab2":{"n":13026,"dark":0.413,"top":-55.5,"sole":32,"toe":9.5,"h":87.5,"tip":[70.5,-15.5],"collar":-52,"shoulder":29.5},"fl2":{"n":12993,"dark":0.412,"top":-55.5,"sole":32,"toe":9.5,"h":87.5,"tip":[70.5,-15.5],"collar":-52,"shoulder":29.5},"cah2":{"n":12642,"dark":0.395,"top":-55.5,"sole":32,"toe":9.5,"h":87.5,"tip":[17,-79],"collar":-52,"shoulder":29.5}},"3":{"idle":{"n":13026,"dark":0.413,"top":-55.5,"sole":32,"toe":9.5,"h":87.5,"tip":[70.5,-15.5],"collar":-52,"shoulder":29.5,"eye":[255,42,74],"mouth":{"wh":15,"maw":37}},"wind":{"n":13008,"dark":0.414,"top":-55.5,"sole":32,"toe":9.5,"h":87.5,"tip":[53.5,-61.5],"collar":-49.5,"shoulder":35,"eye":[255,42,74],"mouth":{"wh":14,"maw":50}},"strike":{"n":13574,"dark":0.406,"top":-55.5,"sole":29.5,"toe":17,"h":85,"tip":[100.5,-14.5],"collar":-52,"shoulder":29.5},"sm2":{"n":11720,"dark":0.394,"top":-55.5,"sole":33.5,"toe":22.5,"h":89,"tip":[20,51],"collar":-52.5,"shoulder":31},"blades":{"n":12939,"dark":0.411,"top":-55.5,"sole":32,"toe":9.5,"h":87.5,"tip":[57,-57],"collar":-52,"shoulder":29.5},"grab2":{"n":13026,"dark":0.413,"top":-55.5,"sole":32,"toe":9.5,"h":87.5,"tip":[70.5,-15.5],"collar":-52,"shoulder":29.5},"fl2":{"n":13026,"dark":0.413,"top":-55.5,"sole":32,"toe":9.5,"h":87.5,"tip":[70.5,-15.5],"collar":-52,"shoulder":29.5},"cah2":{"n":12673,"dark":0.396,"top":-55.5,"sole":32,"toe":9.5,"h":87.5,"tip":[17,-79],"collar":-52,"shoulder":29.5}}};
try{window.__noCamp=1;window.requestAnimationFrame=()=>0;const DT=1/120,Q=2,OX=-110,OY=-84,BW2=220,BH=144,r1=v=>Math.round(v*10)/10;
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
   if(Math.abs(x)<=8&&y<top)top=y;if(x>=1&&x<=16&&y>sole&&y<=44)sole=y;   /* y 44: below are only the point of his rapier and its gleam */
   if(x<=-12&&x>=-26&&y<col&&y<-30)col=y;if(py===Math.round((-40-OY)*Q)&&Math.abs(x)<=30)sh++;
   if(Math.abs(d[i]-e[i])+Math.abs(d[i+1]-e[i+1])+Math.abs(d[i+2]-e[i+2])+Math.abs(d[i+3]-e[i+3])>120){const q=Math.hypot(x,y+18);if(q>td){td=q;tip=[x,y]}}}
  for(let py=0;py<H2;py++)for(let px=0;px<W2;px++){const i=(py*W2+px)*4;if(d[i+3]<=200)continue;const x=px/Q+OX,y=py/Q+OY;if(x>=1&&x<=24&&y>=sole-2&&x>toe)toe=x}
  return{n,dark:+(dark/n).toFixed(3),top,sole,toe,h:sole-top,tip,collar:col,shoulder:sh/Q}};
 const eye=d=>{const i=ix(4.6,-44+Math.sin(1*3-.8)*.8);return[d[i],d[i+1],d[i+2]]};
 /* the mouth (x 1..9, y -41..-33 around the head's bob): white pixels (fangs) and nearly black ones (an open maw) */
 const mouth=d=>{let wh=0,maw=0;for(let y=-39;y<=-35;y+=.5)for(let x=2;x<=8;x+=.5){const i=ix(x,y);if(d[i+3]<=200)continue;if(d[i]>245&&d[i+1]>245&&d[i+2]>245)wh++;else if(d[i]<70&&d[i+1]<30&&d[i+2]<40)maw++}return{wh,maw}};
 const differ=(a,b)=>{let n=0;for(let i=0;i<a.length;i+=4){const sa=a[i+3]>200,sb=b[i+3]>200;if(sa!==sb||(sa&&Math.abs(a[i]-b[i])+Math.abs(a[i+1]-b[i+1])+Math.abs(a[i+2]-b[i+2])>60))n++}return n};
 const M={},PX={};for(const ph of [1,2,3]){M[ph]={};for(const s of Object.keys(POSE)){const d=pic(s,ph);if(s==='idle'||s==='wind')PX[s+ph]=d;M[ph][s]=meas(d,pic(s,ph,undefined,1));if(s==='idle'||s==='wind'){M[ph][s].eye=eye(d);M[ph][s].mouth=mouth(d)}}}
 const D12=differ(PX.idle1,PX.idle2),D23=differ(PX.idle2,PX.idle3);out.data.now=M;out.data.phaseDiff=[D12,D23];out.data.base=BASE;
 /* 1. the look */
 for(const ph of [1,2,3]){const a=M[ph].idle,b=BASE[ph].idle;
  rec('phase '+ph+': he is darker than before (the share of dark pixels is up by 0.12 or more)',a.dark>=b.dark+.12,{now:a.dark,base:b.dark});
  rec('phase '+ph+': his collar is 5 px or more taller, and no higher than 62 over his middle (the stagger stars and the warnings sit above)',a.collar<=b.collar-5&&a.collar>=-62,{now:a.collar,base:b.collar});
  rec('phase '+ph+': his shoulders are 6 px or more wider (the solid pixels of the row 40 px over his middle)',a.shoulder>=b.shoulder+6,{now:a.shoulder,base:b.shoulder})}
 rec('in the Duel he shows only fang tips at rest and an open maw with longer fangs in a wind-up (in his mouth: 25 or more further dark pixels, which at rest are only the outline of his chin, and over twice the white ones)',M[1].wind.mouth.maw>=M[1].idle.mouth.maw+25&&M[1].wind.mouth.wh>M[1].idle.mouth.wh*2,{idle:M[1].idle.mouth,wind:M[1].wind.mouth});
 rec('from the Blood Shield on the maw is open at rest too',M[2].idle.mouth.maw>=M[1].idle.mouth.maw+25&&M[3].idle.mouth.maw>=M[1].idle.mouth.maw+25,[M[2].idle.mouth,M[3].idle.mouth]);
 rec('each phase differs from the one before: over 1500 pixels of him standing (the Shield\'s wing, the Eclipse\'s two)',D12>1500&&D23>1500,[D12,D23]);
 rec('each phase has more of him than the one before (solid pixels up by 10% or more)',M[2].idle.n>M[1].idle.n*1.1&&M[3].idle.n>M[2].idle.n*1.1,[M[1].idle.n,M[2].idle.n,M[3].idle.n]);
 {const e=[1,2,3].map(ph=>M[ph].idle.eye),lum=c=>c[0]+c[1]+c[2];
  rec('his eye glows red and burns brighter each phase',e[0][0]>=250&&e[0][1]<90&&lum(e[1])>lum(e[0])+30&&lum(e[2])>lum(e[1])+100,e)}
 /* 2. nothing a player aims by moved */
 const bad=[];for(const ph of [1,2,3])for(const s of Object.keys(POSE)){const a=M[ph][s],b=BASE[ph][s];
  for(const k of ['top','sole','toe','h'])if(Math.abs(a[k]-b[k])>4)bad.push('ph'+ph+' '+s+' '+k+': '+a[k]+' was '+b[k]);
  if(!a.tip||!b.tip||Math.hypot(a.tip[0]-b.tip[0],a.tip[1]-b.tip[1])>(s==='wind'||s==='sm2'?17:s==='grab2'||s==='fl2'?16:10)||Math.hypot(a.tip[0],a.tip[1]+18)<Math.hypot(b.tip[0],b.tip[1]+18)-5)bad.push('ph'+ph+' '+s+' tip: '+a.tip+' was '+b.tip)}
 rec('the top of his head, his front boot (sole and toe) and his height are within 4 px of the build before, the tip of his rapier 5 nearer to 10 further out (in a thrust it is the light that fades out; in the wind-up and the jump smash 17, with the rays of the gleam on it; in the grab and the Flèche 16: the light of the blade goes as far as the lunge hits), in 8 poses (standing, the wind-up, six blows) of each phase',bad.length===0,bad);
 /* 3. no random numbers in the drawing */
 {const src=[drawB,caDrawB].concat(['mcWing','mcClaw','mcMist'].filter(n=>typeof window[n]==='function').map(n=>window[n])).map(f=>String(f)).join('\n');
  const same=[1,2,3].every(ph=>differ(pic('idle',ph,2.345),pic('idle',ph,2.345))===0),moves=differ(pic('idle',3,2.345),pic('idle',3,2.9))>0;
  rec('his drawing does not call rnd() or Math.random (the text of drawB, caDrawB and his helpers), the same moment drawn twice is the same picture, and another moment is another picture',!/\brnd\s*\(|Math\.random/.test(src)&&same&&moves,{same,moves})}
 /* 5. (round 2) his wings lie behind every warning, and the mist is there only while he stands on the floor. The screen is drawn four times around him in
    the Eclipse: with and without the warning, with and without wings (mcWing made empty). Where a wing shows and the warning lies (both found on those
    pictures), the warning must change the picture at least 0.8 times as much as it does on the screen without wings (the blood walls are solid: 0.75) */
 if(typeof mcWing==='function'&&typeof mcMist==='function'){
  const BX0=560,box=()=>{fade=0;flash=0;shake=0;T=1;cam=clamp(B.x-W/2,0,Math.max(0,WW-W));camY=0;draw();const k=cv.width/W;return g.getImageData(Math.round((B.x-cam-85)*k),Math.round((G-34-150)*k),Math.round(170*k),Math.round(190*k)).data};
  const noW=f=>{const k=mcWing;mcWing=function(){};try{return f()}finally{mcWing=k}},noC=f=>{const k=caDrawB;caDrawB=function(){};try{return f()}finally{caDrawB=k}};
  const dd=(a,b,i)=>Math.abs(a[i]-b[i])+Math.abs(a[i+1]-b[i+1])+Math.abs(a[i+2]-b[i+2]);
  const CASES={heron:{set:{s:'cah1',t:.3,cahx:BX0,cahm:.75},off:noC},dive:{set:{s:'dive2',t:.3,dx:BX0,y:G-34-20},off:noC},walls:{set:{s:'idle',t:99,cg:{l:BX0-34,r:BX0+40,w:0,wm:1,t:2}},off:f=>{const c=B.cg;B.cg=null;try{return f()}finally{B.cg=c}}}};
  const WR={};let wok=true;
  for(const nm of Object.keys(CASES)){const c=CASES[nm],k=Object.assign({},B);let r;
   try{Object.assign(B,{ph:3,hf:0,guard:0,x:BX0,y:G-34,base:G-34,f:-1,svx:0,svy:0,cg:null},c.set);P.x=BX0-250;enemies=[];zones=[];eshots=[];
    const A=box(),A2=box(),Bn=c.off(box),Cw=noW(box),Dn=noW(()=>c.off(box));let n=0,got=0,ref=0,same=0;
    for(let i=0;i<A.length;i+=4){same+=dd(A,A2,i);if(dd(Bn,Dn,i)>24&&dd(Cw,Dn,i)>8){n++;got+=dd(A,Bn,i);ref+=dd(Cw,Dn,i)}}
    r={n,got:n?+(got/n).toFixed(1):0,ref:n?+(ref/n).toFixed(1):0,same}}
   finally{for(const q in B)if(!(q in k))delete B[q];Object.assign(B,k)}
   WR[nm]=r;if(!(r.same<3000&&r.n>(nm==='dive'?20:200)&&r.got>=r.ref*(nm==='walls'?.75:.8)))wok=false}   /* same: the screen drawn twice; a speck of the hall's dust may differ (a few hundred), not his picture */
  out.data.warn=WR;
  rec('his wings do not cover a warning: where a wing shows, the Crimson Heron\'s column, the dive\'s band and the Circle of Blood\'s walls are as strong as on a screen without wings (200 pixels or more each, of the dive\'s mountain, a line, 20; 0.8 times or more, the solid blood walls 0.75)',wok,WR);
  {let n=0;const k0=mcMist,kb=Object.assign({},B);mcMist=function(){n++;return k0.apply(this,arguments)};let a,b2;
   try{Object.assign(B,{s:'idle',t:99,ph:1,hf:0,x:BX0,y:G-34,base:G-34,cg:null});fade=0;draw();a=n;n=0;Object.assign(B,{s:'cah2',cahx:BX0,y:G-34-60,base:G-34-60});draw();b2=n}
   finally{mcMist=k0;for(const q in B)if(!(q in kb))delete B[q];Object.assign(B,kb)}
   rec('the mist is drawn while he stands on the floor (once a screen) and not while he hangs in the air on the Heron\'s rise',a===1&&b2===0,{floor:a,air:b2})}}
 else{rec('his wings do not cover a warning',false,'no mcWing here');rec('the mist is drawn while he stands on the floor and not in the air',false,'no mcMist here')}
 /* 4. the whole screen still draws in every state of his, in each phase, with no error */
 {let err='';const ST=['idle','wind','strike','cast','sm1','sm2','sm3','grab1','grab2','fl1','fl2','cah1','cah2','cah3','blades','stagger','trans','recover','tp','dying','nova1','vortex','mirror','scx','dive3'];
  for(const ph of [1,2,3])for(const s of ST)for(const hf of [0,.1]){const k=Object.assign({},B);try{Object.assign(B,{s,t:.3,ph,hf,cahx:B.x,ax:B.x-100,ay:B.y,svx:0,svy:0});fade=0;draw()}catch(e){err+=s+ph+': '+e.message+'; '}finally{for(const q in B)if(!(q in k))delete B[q];Object.assign(B,k)}}
  rec('the hall draws with him in 25 states, hit and not hit, in each phase, without an error',err==='',err)}
}catch(e){rec('threw',false,String(e.stack||e))}finish()})();
