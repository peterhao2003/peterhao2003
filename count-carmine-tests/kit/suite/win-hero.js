/* the Victory screen shows the player's own hero on the throne (the owner: "make it so that this victory screen matches your current
   character's armor race and more"), seen from the front (the owner, with a picture of a man on a throne: "i want my character to sit like this with his
   legs positioned correctly and everything postioned corrently. let the weapons stay where they are", "the victory screen is when the character
   sits straights and looks into the screen"): a drawing of its own (vtHero), not the side-on drawP. For every race, plain and in full armor, the
   hero's own pixels are measured: two boots flat on the step, apart and as far from the middle as each other, straight shins over them, the knees over
   the boots, a hand on the front end of each arm of the throne, both elbows out, and a face that is its own mirror image with two eyes.
   The weapons are put down on the steps (the owner: "make it so that the weapons are droped on the staors"): nothing in the hand or slung on
   the back; each carried weapon lying where it would come to rest, never sunk into the steps, behind the statistics panel or in the title. The
   panel names race, shield and armor. On a build with the old side view this test runs through and fails.
   2.17.0 (the owner, on a sheet of the seated hero alone: "make his leggs bigger", "also rework the throne animation to a better one"): his boots stand on
   the lower step now and his shins are VTK units longer; everything from the knees up is VTK higher above the soles than it was, and on the screen where
   it was. So the heights measured above the knees (knees, elbows, shoulders, the face) are taken VTK higher, the shin is measured where it is bare, the
   boots' box on the screen is the lower step's, and one measure is new: how much leg there is below the knees (on 2.16.0: 9.5 units, a doll standing
   before the seat; this test fails there) */
(function(){const out={steps:[],data:{}};const rec=(n,ok,info)=>out.steps.push({name:n,ok:!!ok,info:ok?undefined:info});
function finish(){out.errors=window.__errs;const p=document.createElement('pre');p.id='__t';p.textContent='B64['+btoa(unescape(encodeURIComponent(JSON.stringify(out))))+']';document.body.appendChild(p)}
try{window.__noCamp=1;window.__noFast=1;window.requestAnimationFrame=()=>0;
 const RK=Object.keys(RC);
 const setup=o=>{localStorage.clear();readSave(1);cleanSave();SAVE.oq|=4;SAVE.races=RK.slice();SAVE.race=o.race||'human';window.__srOn=1;for(const w of [0,1,2,3,4,5,6,7])SAVE.wf[w]=1;
  SAVE.wl=[o.w,o.o!==undefined?o.o:o.w===0?1:0];SAVE.ar={};for(const k of o.ar||[])SAVE.ar[k]=1;SAVE.aw=(o.ar||[]).slice();SAVE.she=o.she||'';SAVE.shs=o.she?{[o.she]:1}:{};
  readRun(1);save();startPlay();cut=null;P.w=o.w;P.en=o.en||{};if(!castleCv){setupStage(NS,routeOpts(NS)[0]);cut=null}mode='win';fade=0};
 const draw1=()=>{g.setTransform(S,0,0,S,0,0);g.globalAlpha=1;g.globalCompositeOperation='source-over';drawWin()};
 /* the same frame without the hero: what differs is the hero's own pixels */
 const FR=typeof vtHero==='function',noHero=f=>{const J=vtHero;vtHero=function(){};try{f()}finally{vtHero=J}};
 const px=()=>g.getImageData(0,0,cv.width,cv.height).data,k=cv.width/W;
 const diff=(a,b,x0,x1,y0,y1)=>{let n=0;for(let y=Math.round(y0*k);y<Math.round(y1*k);y++)for(let x=Math.round(x0*k);x<Math.round(x1*k);x++){const i=(y*cv.width+x)*4;if(Math.abs(a[i]-b[i])+Math.abs(a[i+1]-b[i+1])+Math.abs(a[i+2]-b[i+2])>40)n++}return n};
 /* a probe: how often the front view (vtHero) and the side view (drawP) run during the screen, and every weapon drawn: inside either of them
    (in the hand or slung on the back) or after them (on the steps), with where its origin is and where its +x axis points on screen */
 const probe=o=>{setup(o);const D0=drawP,V0=FR?vtHero:null,W2=weapon2,H0=drawShield,r={n:0,v:0,inP:[],ws:[],shP:0,sh:0};let inP=0;
  drawShield=function(){if(inP)r.shP++;else r.sh++;return H0.apply(this,arguments)};
  drawP=function(){r.n++;inP++;try{return D0.apply(this,arguments)}finally{inP--}};if(FR)vtHero=function(){r.v++;inP++;try{return V0.apply(this,arguments)}finally{inP--}};
  weapon2=function(x,y,ang,w,off){const m=g.getTransform(),c=Math.cos(ang),s=Math.sin(ang),o2=w===3?0:off||0,
     at=L=>{const p=m.transformPoint(new DOMPoint(x+o2+c*L,y+s*L));return[+(p.x/S).toFixed(1),+(p.y/S).toFixed(1)]},h=at(0),f=at(10);
    (inP?r.inP:r.ws).push({w,ang:+Math.atan2(f[1]-h[1],f[0]-h[0]).toFixed(2),o:h});return W2.apply(this,arguments)};
  try{draw1()}finally{drawP=D0;if(FR)vtHero=V0;weapon2=W2;drawShield=H0}return r};
 /* 1. the hero from the front, once a frame; the side-on drawing is not used there */
 const r0=probe({race:'vampire',w:6,o:2,ar:['helm','chest','legs','boots'],she:'lng',en:{6:12}});out.data.owner=r0;
 rec('the throne shows the hero from the front (vtHero), once a frame, and not the side-on drawing of play',r0.v===1&&r0.n===0,{v:r0.v,n:r0.n});
 rec('no scene pose is left on the hero after the screen',PZ===null,{PZ});
 /* 2. every race with every weapon on each side: drawn without an error; no weapon drawn on the hero; the weapon from the hand on the
    steps on the right, the other on the left, both lying down (the bow on its back) */
 const bad=[],err=[];for(const race of RK)for(const w of [0,1,2,3,4,5,6,7]){const o=(w+3)%7;let r;try{r=probe({race,w,o,ar:race==='goblin'?['chest']:[],she:w<2||w===6?'std':''})}catch(e){err.push([race,w,String(e)]);continue}
  if(r.v!==1||r.n){bad.push([race,w,'hero not drawn from the front once',r.v,r.n]);continue}
  if(r.inP.length||r.shP){bad.push([race,w,'a weapon or shield on the hero',r.inP.map(q=>q.w),r.shP]);continue}
  if(r.sh!==(w<2||w===6?1:0)){bad.push([race,w,'shields drawn',r.sh]);continue}
  const mine=r.ws.find(q=>q.w===w),oth=r.ws.find(q=>q.w===o),lying=q=>q.w===3?Math.abs(Math.cos(q.ang))<.65:Math.abs(Math.sin(q.ang))<.65;
  if(r.ws.length!==2||!mine||!oth){bad.push([race,w,'weapons on the steps',r.ws.map(q=>q.w)]);continue}
  if(!lying(mine)||!lying(oth))bad.push([race,w,'not lying down',mine.ang,oth.ang]);
  if(!(mine.o[0]>400&&oth.o[0]<400))bad.push([race,w,'sides',mine.o,oth.o])}
 out.data.combos=RK.length*7;
 rec('every race ('+RK.length+') with every weapon draws on the throne without an error',!err.length,err.slice(0,4));
 rec('nothing in the hand or on the back: the weapon from the hand lies on the steps on the right, the other on the left, both lying down, and the shield is set down',!bad.length,bad.slice(0,6));
 /* 3. each pair of weapons alone, drawn onto a clear canvas: every solid pixel on or above the steps and the floor (the steps of jxoCastle:
    the upper one 340..460 wide, its top at G-26, the lower one 322..478, its top at G-14), each weapon touching what it lies on, none on the
    statistics panel (x<=276, y<=328), none off the screen */
 {const F=x=>{const d=Math.abs(x-400);return d<60?G-26:d<78?G-14:G},cw=cv.width,ch=cv.height,c=document.createElement('canvas');c.width=cw;c.height=ch;const x2=c.getContext('2d');
  const sunk=[],pan=[],gap=[];let n=0;
  for(const w of [0,1,2,3,4,5,6,7])for(const o of [0,1,2,3,4,5,6,7]){if(o===w)continue;setup({w,o});x2.setTransform(1,0,0,1,0,0);x2.clearRect(0,0,cw,ch);x2.setTransform(S,0,0,S,0,0);
   if(typeof winArms==='function')onto(x2,()=>winArms());n++;
   const d=x2.getImageData(0,0,cw,ch).data;let sk=0,inPan=0,x0=1e9,x1=-1e9;const lo=[-1e9,-1e9];
   for(let py=0;py<ch;py++)for(let pq=0;pq<cw;pq++){const a=d[(py*cw+pq)*4+3];if(a<60)continue;const wx=(pq+.5)/S,wy=(py+.5)/S;
    if(wx<=276&&wy<=328)inPan++;x0=Math.min(x0,wx);x1=Math.max(x1,wx);
    if(a>=200){const e=wy-F(wx);if(e>1.5)sk++;const sd=wx<400?0:1;lo[sd]=Math.max(lo[sd],e)}}
   if(sk||x0<2||x1>W-2)sunk.push([w,o,sk,+x0.toFixed(0),+x1.toFixed(0)]);if(inPan)pan.push([w,o,inPan]);if(lo[0]<-2.5||lo[1]<-2.5)gap.push([w,o,lo.map(v=>+v.toFixed(1))])}
  out.data.rest={n,sunk:sunk.slice(0,4),pan:pan.slice(0,4),gap:gap.slice(0,4)};
  rec('every pair of weapons (56, Storm\'s Rage switched on) lies on the steps or the floor: none sunk into them, none off the screen',n===56&&!sunk.length,sunk.slice(0,5));
  rec('each weapon touches what it lies on (within 2.5 px): none floats',n===56&&!gap.length,gap.slice(0,5));
  rec('no weapon behind the statistics panel (x<=276, y<=328)',n===56&&!pan.length,pan.slice(0,5));
  /* each shield, with one weapon only (on the right), so that the left half holds the shield alone: on the upper step (its foot within 2.5 px
     of G-26), nothing sunk, left of the throne's left arm (358) */
  const shb={};for(const sh of ['std','thr','lng']){setup({w:0,o:0,she:sh});x2.setTransform(1,0,0,1,0,0);x2.clearRect(0,0,cw,ch);x2.setTransform(S,0,0,S,0,0);if(typeof winArms==='function')onto(x2,()=>winArms());
   const d=x2.getImageData(0,0,cw,ch).data;let sk=0,lo=-1e9,x1=-1e9,m=0;for(let py=0;py<ch;py++)for(let pq=0;pq<Math.floor(400*S);pq++){const a=d[(py*cw+pq)*4+3];if(a<200)continue;const wx=(pq+.5)/S,wy=(py+.5)/S,e=wy-F(wx);m++;if(e>1.5)sk++;lo=Math.max(lo,wy-(G-26));x1=Math.max(x1,wx)}
   shb[sh]={m,sk,lo:+lo.toFixed(1),x1:+x1.toFixed(1)}}
  out.data.shields=shb;rec('each shield (3) stands on the upper step against the throne\'s left arm: not sunk, not floating, not over the arm',Object.values(shb).every(q=>q.m>50&&!q.sk&&q.lo>=-2.5&&q.x1<=358.5),shb)}
 /* 3b. a hand rests on each arm of the throne (jxoCastle: 358..372 and 428..442 wide, tops at G-70): the hero's own pixels there, every race */
 {const hs={};let ok=true;
  for(const race of RK){setup({race,w:race==='goblin'?3:6,o:2});T=50;draw1();const a=px();noHero(draw1);const b=px();
   const h=[diff(a,b,358,372,G-76,G-60),diff(a,b,428,442,G-76,G-60)];hs[race]=h;if(h[0]<15||h[1]<15)ok=false}
  out.data.hands=hs;rec('a hand rests on each arm of the throne, every race',ok,hs)}
 /* 3e. the pose, measured on the hero drawn alone on a clear canvas at twice the size, every race plain and in full armor: a pixel is the hero's when it
    is solid (the shadow and a sylph's wings are not). Distances are in the hero's units (WINS px each) from the middle of the throne (x 400) and up from the
    soles (WINY); a tail or a fin sticks out on the right only, so outer edges are taken on the left; the rims of a sylph's wings are solid and hide
    where the arms end, so the elbows are measured on the other races */
 {const Q=2,U=FR?WINS:2.2,Y0=FR?WINY:G-26,K=typeof VTK==='number'?VTK:0,bad={},all={},cw=W*Q,c=document.createElement('canvas');c.width=cw;c.height=H*Q;const x2=c.getContext('2d');
  {for(const race of RK)for(const ar of [[],['helm','chest','legs','boots']]){setup({race,w:0,o:1,ar});T=50;x2.setTransform(1,0,0,1,0,0);x2.clearRect(0,0,cw,H*Q);x2.setTransform(Q,0,0,Q,0,0);if(FR)onto(x2,()=>vtHero(WINX,WINY,WINS));
   const a=x2.getImageData(0,0,cw,H*Q).data,at=(d,x,y)=>{const i=(y*cw+x)*4;return[d[i],d[i+1],d[i+2]]},far=(p,q)=>Math.abs(p[0]-q[0])+Math.abs(p[1]-q[1])+Math.abs(p[2]-q[2]);
   const row=u=>Math.round((Y0-u*U)*Q),own=(x,y)=>a[(y*cw+x)*4+3]>=200,mid=400*Q;
   /* from the middle outward on side d: the first own pixel, and from there the last one before a gap */
   const span=(u,d)=>{const y=row(u);let x=0;while(x<60*Q&&!own(mid+d*x-(d<0?1:0),y))x++;const i=x;while(x<60*Q&&own(mid+d*x-(d<0?1:0),y))x++;return[i/Q/U,x/Q/U]};
   /* the outermost own pixel on the left, near the body */
   const outL=u=>{const y=row(u);for(let x=24*U*Q|0;x>0;x--)if(own(mid-x-1,y))return x/Q/U;return 0};
   const r={},boot=[4.4,3.4,2.4].map(u=>[span(u,-1),span(u,1)]);
   r.gap=+Math.min(...boot.map(q=>q[0][0]+q[1][0])).toFixed(1);r.even=+Math.max(...boot.map(q=>Math.abs(q[0][0]-q[1][0]))).toFixed(1);
   const cB=boot.reduce((s,q)=>s+(q[0][0]+q[0][1])/2,0)/3;r.bootC=+cB.toFixed(1);r.bootW=+Math.max(...boot.map(q=>q[0][1]-q[0][0])).toFixed(1);
   /* the left shin, from its outer edge inward (the tabard hangs between the shins): its middle stays over the boot's */
   const cS=[11.4,12,12.6].map(u=>{const y=row(u),x1=Math.round(outL(u)*U*Q);let x=x1-1;while(x>0&&own(mid-x-1,y))x--;return(x1+x)/2/Q/U});r.shin=+Math.max(...cS.map(v=>Math.abs(v-cB))).toFixed(1);r.knee=+outL(14+K).toFixed(1);
   /* the leg below the knee: going up from the soles, the first height at which the left leg is wider than a boot or a shin can be (9.5 units: the thigh, which reaches to the middle) */
   {let v=99;for(let u=3;u<32;u+=.25){const y=row(u);let x=16*U*Q|0;while(x>0&&!own(mid-x-1,y))x--;const x1=x;while(x>0&&own(mid-x-1,y))x--;if((x1-x)/Q/U>=9.5){v=u;break}}r.leg=v}
   r.flat=[-1,1].map(d=>{let n=0,m=0;for(let x=Math.round(5.6*U*Q);x<10.8*U*Q;x++){m++;if(own(mid+d*x-(d<0?1:0),row(.7)))n++}return+(n/m).toFixed(2)});
   if(race!=='sylph'){r.shoulder=+outL(35+K).toFixed(1);r.elbow=+outL(28.4+K).toFixed(1);r.out=+(r.elbow-r.shoulder).toFixed(1)}
   /* the face: its left half against its right half, and light beside dark (an eye and its pupil) where each eye is */
   let n=0,m=0;for(let y=row(47+K);y<row(40.2+K);y++)for(let x=0;x<5.2*U*Q;x++){m++;if(far(at(a,mid+x,y),at(a,mid-1-x,y))>110)n++}r.mirror=+(n/m).toFixed(3);
   const e=[-1,1].map(d=>{let lo=999,hi=0;for(let y=row(46.2+K);y<row(43.2+K);y++)for(let x=Math.round(1.6*U*Q);x<4.3*U*Q;x++){const c=at(a,mid+d*x-(d<0?1:0),y),v=c[0]*.3+c[1]*.6+c[2]*.1;lo=Math.min(lo,v);hi=Math.max(hi,v)}return hi-lo});r.eyes=[Math.round(Math.min(e[0],e[1])),Math.round(Math.abs(e[0]-e[1]))];
   all[race+(ar.length?'+':'')]=r;const no=[];if(!(r.gap>=8&&r.even<=.6))no.push('boots apart and even');if(!(r.bootC>=8&&r.bootC<=12&&r.bootW>=5&&r.bootW<=10))no.push('a boot on the left');if(!(r.flat[0]>.95&&r.flat[1]>.95))no.push('soles flat on the step');
   if(!(r.shin<=1.5))no.push('shins straight down');if(!(r.leg>=14&&r.leg<=19))no.push('long legs below the knees');if(!(r.knee>=cB+2&&r.knee<=17.5))no.push('knees over the boots');if(race!=='sylph'&&!(r.out>=2.5))no.push('elbows out');if(!(r.mirror<=.12))no.push('the face looks straight out');if(!(r.eyes[0]>90&&r.eyes[1]<30))no.push('two eyes alike');
   if(no.length)bad[race+(ar.length?' in armor':'')]=[no,r]}}
  out.data.pose=all;rec('seen from the front, every race, plain and armored: boots flat and apart, shins straight, long legs below the knees, knees over the boots, elbows out, the face straight at the player',!Object.keys(bad).length,bad)}
 /* 3g. the weapons lie on the upper step and his shins hang down in front of it: the hero is painted over the weapons, and his legs hide no more than
    the end of a handle. Only the two weapons that lie nearer the middle on the left (the axe and Storm's Rage, WINLA: their heads must stay clear of the
    statistics panel) reach behind a leg at all; every other weapon keeps clear of him. Each weapon on both sides, plain and armored; the hero's and the
    weapons' own pixels at twice the size, from the thighs down to the soles */
 {const Q=2,cw=W*Q,ch=H*Q,mk=f=>{const c=document.createElement('canvas');c.width=cw;c.height=ch;const q=c.getContext('2d');q.setTransform(Q,0,0,Q,0,0);onto(q,f);return q.getImageData(0,0,cw,ch).data},over={};let worst=0,others=0;
  if(FR)for(const ar of [[],['boots','legs']]){setup({w:0,o:1,ar});T=50;const h=mk(()=>vtHero(WINX,WINY,WINS));for(const w of [0,1,2,3,4,5,6,7]){const o=(w+1)%8;setup({w,o,ar});const d=mk(()=>winArms());let n=0;
    for(let y=Math.round((WINY-21*WINS)*Q);y<WINY*Q;y++)for(let x=366*Q;x<434*Q;x++){const i=(y*cw+x)*4+3;if(h[i]>=200&&d[i]>=60)n++}if(n){over[w+'/'+o+(ar.length?'+':'')]=n;if(o!==2&&o!==7)others+=n}worst=Math.max(worst,n)}}
  out.data.boots=over;rec('his legs hide no more than a handle\'s end (at most 240 dots at twice the size), and only of the axe and Storm\'s Rage on the left',FR&&worst>0&&worst<=240&&others===0,{over,others});
  /* the order of the painting: every weapon before the hero */
  setup({w:0,o:2});const V0=FR?vtHero:null,W2=weapon2,seq=[];if(FR)vtHero=function(){seq.push('h');return V0.apply(this,arguments)};weapon2=function(){seq.push('w');return W2.apply(this,arguments)};
  try{draw1()}finally{if(FR)vtHero=V0;weapon2=W2}rec('the weapons are painted first and the hero over them (they lie behind his legs)',seq.join('')==='wwh',seq.join(''))}
 /* 3f. only the chest, the head and what hangs from them move with the breath: the hands and the boots stay where they are */
 {setup({race:'human',w:0,o:1});T=50;draw1();const a=px();T=50.7;draw1();const b=px(),head=diff(a,b,380,420,225,265),hands=diff(a,b,350,380,297,314)+diff(a,b,420,450,297,314),feet=diff(a,b,368,432,330,362);   /* the boots stand on the lower step since 2.17.0 */
  rec('the hero breathes: the head moves a little, the hands and the boots do not',head>20&&hands===0&&feet===0,{head,hands,feet})}
 /* 3c. nothing of the hero or the weapons (glowing at a high stage) reaches into the title */
 {setup({w:6,o:2,en:{6:30,2:30},race:'vampire',ar:['helm']});const A0=window.winArms;draw1();const a=px();if(A0)winArms=function(){};try{noHero(draw1)}finally{if(A0)winArms=A0}const b=px();
  const n=diff(a,b,285,515,66,114);rec('nothing of the hero or the glowing weapons reaches into the VICTORY title',n===0,{n})}
 /* 3d. a hero frozen ducking or drawing an arrow when the screen came up sits on the throne exactly like a resting one, and those states are
    left as they were */
 {setup({race:'goblin',w:0});T=50;draw1();const a=px();P.dk=.4;draw1();const b=px();const dk=P.dk;P.dk=0;
  setup({race:'goblin',w:3,o:2});T=50;draw1();const c=px();const b0=[BQV.bk,BQV.bx,BQV.by];BQV.bk=1;BQV.bx=-14;BQV.by=-30;draw1();const d=px();const bk=BQV.bk;[BQV.bk,BQV.bx,BQV.by]=b0;
  const n1=diff(a,b,300,500,200,372),n2=diff(c,d,300,500,200,372);
  rec('a hero frozen ducking or drawing an arrow sits on the throne like a resting one, and those states are kept',n1===0&&n2===0&&dk===.4&&bk===1,{duck:n1,arrow:n2,dk,bk})}
 /* 4. what the hero wears shows: race skin, armor and shield change the picture on the throne */
 {const box=d=>{let s=0;for(let y=Math.round(230*k);y<Math.round(350*k);y+=2)for(let x=Math.round(330*k);x<Math.round(440*k);x+=2){const i=(y*cv.width+x)*4;s=(s*31+d[i]*7+d[i+1]*3+d[i+2])%1000000007}return s};
  const look=o=>{setup(o);draw1();return box(px())};const A=look({w:0,race:'human'}),B1=look({w:0,race:'goblin'}),C=look({w:0,race:'human',ar:['helm','chest','legs','boots']}),E=look({w:0,race:'human',she:'lng'});
  rec('a different race, armor or a shield each change the picture on the throne',A!==B1&&A!==C&&A!==E,{A,B1,C,E})}
 /* 4b. each of the four armor pieces shows on its own, on every race, and the quiver rides behind the shoulder while the bow is one of the two weapons */
 {const same=[];for(const race of RK){setup({race,w:0,o:1});T=50;draw1();const a=px();for(const s of ['helm','chest','legs','boots']){setup({race,w:0,o:1,ar:[s]});T=50;draw1();const n=diff(a,px(),355,445,215,362);if(n<25)same.push([race,s,n])}}
  setup({w:0,o:1});T=50;draw1();const a=px();setup({w:0,o:3});T=50;draw1();const q=diff(a,px(),416,434,246,268);
  rec('each armor piece on its own shows on every race, and the bow brings its quiver',!same.length&&q>25,{same,q})}
 /* 5. a trident still in flight when the Count falls lies on the steps all the same, and the flight is left as it was */
 {setup({w:6,o:0});const fo={x:500,y:200,vx:0,vy:0};P.trO=fo;const W2=weapon2;let n6=0;
  weapon2=function(x,y,ang,w){if(w===6)n6++;return W2.apply(this,arguments)};try{draw1()}finally{weapon2=W2}
  rec('a trident still flying at the end lies on the steps all the same, and the flight is kept',n6===1&&P.trO===fo,{n6,kept:P.trO===fo});P.trO=null}
 /* 5b. the screen comes up a moment after the killing blow, with the hero frozen in whatever he was doing: mid-dash, mid-swing, in a
    double jump's flip, just hurt, walking, guarding. The Count's own fall brings the screen (as in play, which also clears the fight's sparks),
    and the hero on the throne is the same picture as a hero who stood still for as long */
 {const DT1=1/120,keys=()=>{for(const q in D)D[q]=0;for(const q in K)K[q]=0};
  const fight=w=>{setup({w});mode='play';keys();P.x=300;P.y=G;P.on=true;P.vy=0;P.f=1;P.hp=P.mh;B.s='idle';B.t=99;B.x=650;enemies=[];zones=[];eshots=[];for(let i=0;i<60;i++)step(DT1)};
  const run=s=>{for(let t=0;t<s;t+=DT1){B.s='idle';B.t=99;P.hp=P.mh;step(DT1)}};
  const fall=()=>{keys();B.s='dying';B.t=1e-4;for(let i=0;i<3&&mode!=='win';i++)step(DT1);T=100;for(let i=0;i<30;i++)draw1();
   const d=px(),o=[];for(let y=Math.round(118*k);y<Math.round(372*k);y++)for(let x=Math.round(290*k);x<Math.round(490*k);x++){const i=(y*cv.width+x)*4;o.push(d[i],d[i+1],d[i+2])}return o};
  const ST={dash:[.04,()=>{press('c');run(.04);rel('c')}],'second swing':[.35,()=>{press('e');run(.05);rel('e');run(.25);press('e');run(.05);rel('e')}],
   'double-jump flip':[.26,()=>{press('w');run(.12);rel('w');run(.08);press('w');run(.06);rel('w')}],hurt:[.05,()=>{hurtP(5);run(.05)}],walking:[.4,()=>{K.d=1;run(.4)}],guard:[.25,()=>{K.f=1;run(.25)}]};
  const bad={};let wn=0;for(const w of [1,6])for(const nm in ST){fight(w);run(ST[nm][0]);const a=fall();wn+=mode==='win';fight(w);ST[nm][1]();const b=fall();wn+=mode==='win';
   let n=0;for(let i=0;i<a.length;i+=3)if(Math.abs(a[i]-b[i])+Math.abs(a[i+1]-b[i+1])+Math.abs(a[i+2]-b[i+2])>40)n++;if(n)bad['w'+w+' '+nm]=n}
  rec('a hero frozen mid-dash, mid-swing, flipping, hurt, walking or guarding sits on the throne exactly like a resting one',!Object.keys(bad).length&&wn===24,{bad,wn})}
 /* 6. the panel names race, weapon with shield, and armor; all its lines fit in its box */
 {setup({w:6,race:'vampire',ar:['helm','chest'],she:'lng'});const F0=CanvasRenderingContext2D.prototype.fillText,tx=[];CanvasRenderingContext2D.prototype.fillText=function(t,x,y){tx.push([String(t),Math.round(y)]);return F0.apply(this,arguments)};
  try{draw1()}finally{CanvasRenderingContext2D.prototype.fillText=F0}
  /* each row: what it is on the left, how it was on the right, at one height */
  const row=(p,v)=>{const a=tx.find(q=>q[0]===p);return!!a&&tx.some(q=>q[1]===a[1]&&q[0]===v)},rows=tx.filter(q=>q[1]>=100&&q[1]<=340&&/^(Time|Enemies|Damage|Chests|Skill|Race|Weapon|Armor|Perks|Relics)/.test(q[0]));out.data.rows=rows;
  rec('the panel names the race, the weapon with its shield and the armor worn',row('Race',RC.vampire.n)&&row('Weapon',WP[6].n+' + '+SH.lng.n)&&row('Armor',AR.helm.slot+', '+AR.chest.slot),tx.map(q=>q[0]));
  rec('all eleven lines of the panel fit inside its box',rows.length===11&&Math.max(...rows.map(q=>q[1]))<=318,{n:rows.length,last:Math.max(...rows.map(q=>q[1]))})}
 /* 7. the hero is put back as it was */
 {setup({w:6});P.x=321;P.y=210;P.f=-1;const sv=[P.x,P.y,P.f];draw1();rec('the hero\'s own position and facing are left as they were',P.x===sv[0]&&P.y===sv[1]&&P.f===sv[2],{now:[P.x,P.y,P.f]})}
 rec('no error',!(window.__errs||[]).length,(window.__errs||[]).slice(0,3));
}catch(e){rec('threw',false,String(e&&e.stack||e))}finish()})();
