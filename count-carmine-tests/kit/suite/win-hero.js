/* the Victory screen shows the player's own hero on the throne (the owner: "make it so that this victory screen matches your current
   character's armor race and more"), sitting straight with a hand on each arm of the throne and the weapons put down on the steps (the owner:
   "make it so that the weapons are droped on the staors amd you sit straight looking with your hands on the chairs two side"): the hero drawing
   of the game itself (drawP) seated as at camp (both thighs forward, the shins down; the owner: "the legs ... and the lower body and helmet is so weird
   please just make it look normal"), the helmet as in play with no crown, every race and every weapon; nothing in the hand or slung on the back; each carried
   weapon lying on the steps where it would come to rest, never sunk into them, behind the statistics panel or in the title; the panel naming
   race, shield and armor. Seated like a king sitting back (the owner: "his arms look weird give him this pose", with a picture of a man on a
   throne): a hand over the front end of each arm of the throne and both elbows bent outward, every race */
(function(){const out={steps:[],data:{}};const rec=(n,ok,info)=>out.steps.push({name:n,ok:!!ok,info:ok?undefined:info});
function finish(){out.errors=window.__errs;const p=document.createElement('pre');p.id='__t';p.textContent='B64['+btoa(unescape(encodeURIComponent(JSON.stringify(out))))+']';document.body.appendChild(p)}
try{window.__noCamp=1;window.__noFast=1;window.requestAnimationFrame=()=>0;
 const RK=Object.keys(RC);
 const setup=o=>{localStorage.clear();readSave(1);cleanSave();SAVE.races=RK.slice();SAVE.race=o.race||'human';window.__srOn=1;for(const w of [0,1,2,3,4,5,6,7])SAVE.wf[w]=1;
  SAVE.wl=[o.w,o.o!==undefined?o.o:o.w===0?1:0];SAVE.ar={};for(const k of o.ar||[])SAVE.ar[k]=1;SAVE.aw=(o.ar||[]).slice();SAVE.she=o.she||'';SAVE.shs=o.she?{[o.she]:1}:{};
  readRun(1);save();startPlay();cut=null;P.w=o.w;P.en=o.en||{};if(!castleCv){setupStage(NS,routeOpts(NS)[0]);cut=null}mode='win';fade=0};
 const draw1=()=>{g.setTransform(S,0,0,S,0,0);g.globalAlpha=1;g.globalCompositeOperation='source-over';drawWin()};
 const px=()=>g.getImageData(0,0,cv.width,cv.height).data,k=cv.width/W;
 const diff=(a,b,x0,x1,y0,y1)=>{let n=0;for(let y=Math.round(y0*k);y<Math.round(y1*k);y++)for(let x=Math.round(x0*k);x<Math.round(x1*k);x++){const i=(y*cv.width+x)*4;if(Math.abs(a[i]-b[i])+Math.abs(a[i+1]-b[i+1])+Math.abs(a[i+2]-b[i+2])>40)n++}return n};
 /* a probe: how often drawP runs during the screen and with what pose, and every weapon drawn: inside drawP (in the hand or slung on the back)
    or after it (on the steps), with where its origin is and where its +x axis points on screen */
 const probe=o=>{setup(o);const D0=drawP,W2=weapon2,H0=drawShield,r={n:0,pz:null,inP:[],ws:[],shP:0,sh:0};let inP=0;
  drawShield=function(){if(inP)r.shP++;else r.sh++;return H0.apply(this,arguments)};
  drawP=function(){r.n++;r.pz=PZ?Object.assign({},PZ):null;inP++;try{return D0.apply(this,arguments)}finally{inP--}};
  weapon2=function(x,y,ang,w,off){const m=g.getTransform(),c=Math.cos(ang),s=Math.sin(ang),o2=w===3?0:off||0,
     at=L=>{const p=m.transformPoint(new DOMPoint(x+o2+c*L,y+s*L));return[+(p.x/S).toFixed(1),+(p.y/S).toFixed(1)]},h=at(0),f=at(10);
    (inP?r.inP:r.ws).push({w,ang:+Math.atan2(f[1]-h[1],f[0]-h[0]).toFixed(2),o:h});return W2.apply(this,arguments)};
  try{draw1()}finally{drawP=D0;weapon2=W2;drawShield=H0}return r};
 /* 1. the hero drawing itself, seated straight with the helmet as in play, nothing in the hand */
 const r0=probe({race:'vampire',w:6,o:2,ar:['helm','chest','legs','boots'],she:'lng',en:{6:12}});out.data.owner=r0;
 rec('the throne shows the game\'s own hero drawing, once a frame, sitting straight as at camp (both thighs forward, no lean), no crown on the helmet',r0.n===1&&!!r0.pz&&!r0.pz.crown&&!!r0.pz.legs&&r0.pz.legs[0]<-1.2&&r0.pz.legs[2]<-1&&r0.pz.legs[1]>1&&r0.pz.legs[3]>1&&!r0.pz.lean,{n:r0.n,pz:r0.pz});
 rec('after the screen the scene pose is put back (no pose left on the hero)',PZ===null,{PZ});
 /* 2. every race with every weapon on each side: drawn without an error; no weapon drawn on the hero; the weapon from the hand on the
    steps on the right, the other on the left, both lying down (the bow on its back) */
 const bad=[],err=[];for(const race of RK)for(const w of [0,1,2,3,4,5,6,7]){const o=(w+3)%7;let r;try{r=probe({race,w,o,ar:race==='goblin'?['chest']:[],she:w<2||w===6?'std':''})}catch(e){err.push([race,w,String(e)]);continue}
  if(r.n!==1){bad.push([race,w,'hero not drawn',r.n]);continue}
  if(r.inP.length||r.shP){bad.push([race,w,'a weapon or shield on the hero',r.inP.map(q=>q.w),r.shP]);continue}
  if(r.sh!==(w<2||w===6?1:0)){bad.push([race,w,'shields drawn',r.sh]);continue}
  const mine=r.ws.find(q=>q.w===w),oth=r.ws.find(q=>q.w===o),lying=q=>q.w===3?Math.abs(Math.cos(q.ang))<.65:Math.abs(Math.sin(q.ang))<.65;
  if(r.ws.length!==2||!mine||!oth){bad.push([race,w,'weapons on the steps',r.ws.map(q=>q.w)]);continue}
  if(!lying(mine)||!lying(oth))bad.push([race,w,'not lying down',mine.ang,oth.ang]);
  if(!(mine.o[0]>400&&oth.o[0]<400))bad.push([race,w,'sides',mine.o,oth.o])}
 out.data.combos=RK.length*7;
 rec('every race ('+RK.length+') with every weapon draws on the throne without an error',!err.length,err.slice(0,4));
 rec('nothing in the hand or on the back: the weapon from the hand lies on the steps on the right, the other on the left, both lying down, and the shield is set down',!bad.length,bad.slice(0,6));
 /* 3. each pair of weapons alone, drawn onto a clear canvas: every solid pixel on or above the steps and the floor (the steps of buildCastle:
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
 /* 3b. a hand rests on each arm of the throne (buildCastle: 358..372 and 428..442 wide, tops at G-70): the hero's own pixels there, every race */
 {const hs={};let ok=true;
  for(const race of RK){setup({race,w:race==='goblin'?3:6,o:2});T=50;draw1();const a=px();const J0=jnHero;jnHero=function(){};try{draw1()}finally{jnHero=J0}const b=px();
   const h=[diff(a,b,358,372,G-76,G-60),diff(a,b,428,442,G-76,G-60)];hs[race]=h;if(h[0]<15||h[1]<15)ok=false}
  out.data.hands=hs;rec('a hand rests on each arm of the throne, every race',ok,hs)}
 /* 3e. the arms as they are drawn (arm2 strokes an upper arm 7.3 wide and a forearm 6.6 wide that meet at the elbow): two arms, each hand on top of
    a throne arm's front end (358..372 or 428..442 wide, within 8 px of its top at G-70), each elbow at least 5 px outside the straight line from
    shoulder to hand, on the side away from the body, every race (the first try, hands at 365 and 435, bent them only 2 px: still straight) */
 {const C=CanvasRenderingContext2D.prototype,bad={},one={};
  for(const race of RK){setup({race,w:race==='goblin'?3:6,o:2});T=50;const segs=[];let path=[],on=0;const M0=C.moveTo,L0=C.lineTo,S0=C.stroke,J0=jnHero;
   const pt=(c,x,y)=>{const q=c.getTransform().transformPoint(new DOMPoint(x,y));return[q.x/S,q.y/S]};
   C.moveTo=function(x,y){if(on)path=[pt(this,x,y)];return M0.apply(this,arguments)};C.lineTo=function(x,y){if(on)path.push(pt(this,x,y));return L0.apply(this,arguments)};
   C.stroke=function(){const w=this.lineWidth;if(on&&path.length===2&&(Math.abs(w-7.3)<.01||Math.abs(w-6.6)<.01))segs.push({u:w>7,a:path[0],b:path[1]});return S0.apply(this,arguments)};
   jnHero=function(){on=1;try{return J0.apply(this,arguments)}finally{on=0}};
   try{draw1()}finally{C.moveTo=M0;C.lineTo=L0;C.stroke=S0;jnHero=J0}
   const arms=[];for(const up of segs.filter(q=>q.u))for(const fo of segs.filter(q=>!q.u))if(Math.hypot(up.b[0]-fo.a[0],up.b[1]-fo.a[1])<.01&&!arms.some(m=>m.e===up.b))arms.push({s:up.a,e:up.b,h:fo.b});
   const r=arms.map(m=>{const vx=m.h[0]-m.s[0],vy=m.h[1]-m.s[1],wx=m.e[0]-m.s[0],wy=m.e[1]-m.s[1],z=vx*wy-vy*wx,off=z/Math.hypot(vx,vy);
    const onArm=(m.h[0]>=358&&m.h[0]<=372||m.h[0]>=428&&m.h[0]<=442)&&m.h[1]>=G-78&&m.h[1]<=G-62;return{h:m.h.map(v=>+v.toFixed(1)),out:+(off*-Math.sign(vx)).toFixed(1),onArm}});
   if(race==='human')one.human=r;
   const sides=r.map(q=>q.h[0]<400?'L':'R').sort().join('');if(r.length!==2||sides!=='LR'||!r.every(q=>q.onArm&&q.out>=5))bad[race]=r}
  out.data.arms=one;rec('each hand lies over the front end of a throne arm and both elbows bend outward, every race',!Object.keys(bad).length,bad)}
 /* 3c. nothing of the hero or the weapons (glowing at a high stage) reaches into the title */
 {setup({w:6,o:2,en:{6:30,2:30},race:'vampire',ar:['helm']});const J0=jnHero,A0=window.winArms;draw1();const a=px();jnHero=function(){};if(A0)winArms=function(){};try{draw1()}finally{jnHero=J0;if(A0)winArms=A0}const b=px();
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
  const row=p=>tx.find(q=>q[0].indexOf(p)===0),rows=tx.filter(q=>q[1]>=100&&q[1]<=340&&/^(Time|Enemies|Damage|Chests|Skill|Race|Weapon|Armor|Perks|Relics)/.test(q[0]));out.data.rows=rows;
  rec('the panel names the race, the weapon with its shield and the armor worn',!!row('Race: '+RC.vampire.n)&&!!row('Weapon: '+WP[6].n+' + '+SH.lng.n)&&!!row('Armor: '+AR.helm.slot+', '+AR.chest.slot),rows.map(q=>q[0]));
  rec('all eleven lines of the panel fit inside its box',rows.length===11&&Math.max(...rows.map(q=>q[1]))<=324,{n:rows.length,last:Math.max(...rows.map(q=>q[1]))})}
 /* 7. the hero is put back as it was */
 {setup({w:6});P.x=321;P.y=210;P.f=-1;const sv=[P.x,P.y,P.f];draw1();rec('the hero\'s own position and facing are left as they were',P.x===sv[0]&&P.y===sv[1]&&P.f===sv[2],{now:[P.x,P.y,P.f]})}
 rec('no error',!(window.__errs||[]).length,(window.__errs||[]).slice(0,3));
}catch(e){rec('threw',false,String(e&&e.stack||e))}finish()})();
