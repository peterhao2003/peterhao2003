/* the forge auras of the sword, spear, axe, bow, daggers, rapier and Storm's Rage (weapon 7, its thunder; the test switches it on), made like the Trident's (the owner: "i love the trident aura. can you do
   something similar for all weapons?"). For each: stage 0 adds no light, every stage glows more than the one before, the glow is the weapon's
   own colour, nothing of it shines more than 6 px past the tip at any stage or moment (the owner asked that of the Trident), it hugs the
   weapon, the weapon's outline still reads at stage 5, level 30 draws as level 5, and it stays cheap. Also: the drawn bow's light follows its
   bent limbs, the daggers glow only on the blades still in hand, the Trident keeps its own glow code, and every weapon at stage 5 draws
   without an error in play */
(function(){
const out={steps:[],data:{}};const rec=(name,ok,info)=>out.steps.push({name,ok:!!ok,info:ok?undefined:info});
function finish(){out.errors=window.__errs;const p=document.createElement('pre');p.id='__t';p.textContent='B64['+btoa(unescape(encodeURIComponent(JSON.stringify(out))))+']';document.body.appendChild(p)}
try{
 window.__noCamp=1;window.__srOn=1;localStorage.clear();readSave(1);cleanSave();readRun(1);for(const w of [0,1,2,3,4,5,6,7])SAVE.wf[w]=1;SAVE.wl=[0,1];save();startPlay();cut=null;
 const CW=300,CH=120,c=document.createElement('canvas');c.width=CW;c.height=CH;const x=c.getContext('2d');
 const shot=(w,en,tt,o)=>{o=o||{};T=tt===undefined?1.234:tt;trTw=0;x.setTransform(1,0,0,1,0,0);x.clearRect(0,0,CW,CH);x.fillStyle='#204030';x.fillRect(0,0,CW,CH);const g0=g;g=x;if(o.bq)BQV.on=1;
  try{weapon2(60,60,0,w,o.off||0,o.cnt===undefined?2:o.cnt,en)}finally{g=g0;BQV.on=0}return x.getImageData(0,0,CW,CH).data};
 const hue=(r,g2,b)=>{const mx=Math.max(r,g2,b),mn=Math.min(r,g2,b),d=mx-mn;if(!d)return -1;let h=mx===r?((g2-b)/d)%6:mx===g2?(b-r)/d+2:(r-g2)/d+4;return (h*60+360)%360};
 const df=(a,b,i)=>Math.abs(b[i]-a[i])+Math.abs(b[i+1]-a[i+1])+Math.abs(b[i+2]-a[i+2]);
 const glow=(w,en,tt,o)=>{const a=shot(w,0,tt,o),b=shot(w,en,tt,o);let sum=0,hx=0,hy=0;for(let i=0;i<a.length;i+=4){const m=df(a,b,i);if(m<24)continue;sum+=m;const h=hue(b[i],b[i+1],b[i+2]);if(h>=0){hx+=m*Math.cos(h*PI/180);hy+=m*Math.sin(h*PI/180)}}return{sum,hue:Math.round((Math.atan2(hy,hx)*180/PI+360)%360)}};
 const hd=(a,b)=>{const d=Math.abs(a-b)%360;return Math.min(d,360-d)};
 /* the weapon's own pixels (bare, against the background) and the same grown by r px */
 const BG=[32,64,48],mask=d=>{const m=new Uint8Array(CW*CH);for(let i=0;i<m.length;i++){const j=i*4;if(Math.abs(d[j]-BG[0])+Math.abs(d[j+1]-BG[1])+Math.abs(d[j+2]-BG[2])>=24)m[i]=1}return m};
 const grow=(m,r)=>{const h=new Uint8Array(m.length),v=new Uint8Array(m.length);for(let y=0;y<CH;y++){let n=0;for(let X=-r;X<CW+r;X++){if(X+r<CW&&m[y*CW+X+r])n++;if(X-r-1>=0&&m[y*CW+X-r-1])n--;if(X>=0&&X<CW&&n>0)h[y*CW+X]=1}}
  for(let X=0;X<CW;X++){let n=0;for(let y=-r;y<CH+r;y++){if(y+r<CH&&h[(y+r)*CW+X])n++;if(y-r-1>=0&&h[(y-r-1)*CW+X])n--;if(y>=0&&y<CH&&n>0)v[y*CW+X]=1}}return v};
 const near=(w,en,o)=>{const a=shot(w,0,1.234,o),b=shot(w,en,1.234,o),G2=grow(mask(a),10);let n=0,inn=0;for(let i=0;i<G2.length;i++)if(df(a,b,i*4)>=24){n++;if(G2[i])inn++}return{n,share:n?+(inn/n).toFixed(3):1}};
 /* the step from the weapon to what lies just outside it, along its top and bottom edges */
 const edge=(m,d)=>{let s=0,n=0;const P2=(X,y)=>{const i=(y*CW+X)*4;return i};for(let y=4;y<CH-4;y++)for(let X=0;X<CW;X++){const i=y*CW+X;if(!m[i])continue;
   if(!m[i-CW]&&m[i+CW]&&!m[i-3*CW]){s+=Math.abs(d[P2(X,y+1)]-d[P2(X,y-3)])+Math.abs(d[P2(X,y+1)+1]-d[P2(X,y-3)+1])+Math.abs(d[P2(X,y+1)+2]-d[P2(X,y-3)+2]);n++}
   if(!m[i+CW]&&m[i-CW]&&!m[i+3*CW]){s+=Math.abs(d[P2(X,y-1)]-d[P2(X,y+3)])+Math.abs(d[P2(X,y-1)+1]-d[P2(X,y+3)+1])+Math.abs(d[P2(X,y-1)+2]-d[P2(X,y+3)+2]);n++}}return n?s/n:0};
 const HB=800,NM=['sword','spear','axe','bow','daggers','rapier'],HUE=[205,51,27,104,0,349],TIP=[57,107,67,12.5,32,66];NM[7]="Storm's Rage";HUE[7]=208;TIP[7]=66.5;   /* weapon 7, switched on for this test */
 const CP=CanvasRenderingContext2D.prototype,names=['fill','stroke','drawImage','fillRect'],orig={};let calls=0;
 /* Storm's Rage's aura has a rhythm (since 2026-12-24 a knot of lightning climbs the haft again and again and bursts at its head), so its glow is measured over many moments */
 const mean=(w,en)=>{if(w!==7)return glow(w,en);let sum=0,hx=0,hy=0;for(let k=0;k<16;k++){const q=glow(w,en,1.234+k*.37);sum+=q.sum/16;hx+=q.sum*Math.cos(q.hue*PI/180);hy+=q.sum*Math.sin(q.hue*PI/180)}return{sum:Math.round(sum),hue:Math.round((Math.atan2(hy,hx)*180/PI+360)%360)}};
 for(const w of [0,1,2,3,4,5,7]){const n=NM[w],GL=[0,1,2,3,4,5].map(en=>mean(w,en));out.data[n]={sum:GL.map(q=>q.sum),hue:GL.map(q=>q.hue)};
  rec(n+': stage 0 adds no light',GL[0].sum===0,GL[0]);
  rec(n+': every stage glows more than the one before (1 to 5)',GL[1].sum>0&&GL.slice(2).every((q,i)=>q.sum>GL[i+1].sum*1.08),GL.map(q=>q.sum));
  rec(n+': the glow is the weapon\'s own colour (within 30 degrees)',[3,5].every(s=>hd(GL[s].hue,HUE[w])<=30),{want:HUE[w],st3:GL[3].hue,st5:GL[5].hue});
  /* nothing past the tip + 6 px (the bow: in front of its belly or beyond its limb tips), at any stage or moment */
  {const X0=Math.ceil(60+TIP[w]+6),past=[];for(const en of [1,3,5])for(let k=0;k<16;k++){const tt=.37+k*.431,a=shot(w,0,tt),b=shot(w,en,tt);let p=0;
    for(let i=0;i<a.length;i+=4){const px=(i/4)%CW,py=Math.floor(i/4/CW);if((px>=X0||(w===3&&(py<60-37||py>60+37)))&&df(a,b,i)>=24)p++}if(p)past.push([en,+tt.toFixed(2),p])}
   rec(n+': nothing of the glow shines more than 6 px past the tip, at any stage or moment',!past.length,past.slice(0,5))}
  {const q=near(w,3);out.data[n].near=q;rec(n+': the glow hugs the weapon: at stage 3, 90% or more of the light it adds lies within 10 px of it',q.n>0&&q.share>=.9,q)}
  {const a=shot(w,0),m=mask(a),e0=edge(m,a);let lo=1e9;for(let k=0;k<8;k++)lo=Math.min(lo,edge(m,shot(w,5,.37+k*.531)));out.data[n].edge=[Math.round(e0),Math.round(lo)];
   rec(n+': its outline still reads at stage 5: the step at its edge stays at least 40% of the bare weapon\'s, through the pulse',e0>0&&lo>=.4*e0,{bare:Math.round(e0),st5:Math.round(lo)})}
  {const a=shot(w,5),b=shot(w,30);let same=true;for(let i=0;i<a.length;i++)if(a[i]!==b[i]){same=false;break}rec(n+': level 30 draws the same glow as level 5',same)}
  {for(const k of names){orig[k]=CP[k];CP[k]=function(){calls++;return orig[k].apply(this,arguments)}}calls=0;shot(w,0);const c0=calls;calls=0;shot(w,5);const c5=calls;for(const k of names)CP[k]=orig[k];
   rec(n+': the glow at stage 5 costs at most 60 drawing calls more than the bare weapon',c5-c0<=60,{c0,c5})}}
 /* the drawn bow: the light follows the bent limbs and string, with an empty quiver (no arrow, no arrowhead glow) and with an arrow nocked */
 {const n0=BQV.n;BQV.n=0;const q=near(3,3,{bq:1,off:14});BQV.n=1;const q1=near(3,3,{bq:1,off:14});BQV.n=n0;
  rec('the drawn bow (bent 14 px): 90% or more of its light lies within 10 px of the bent bow, with no arrow and with one',q.n>0&&q.share>=.9&&q1.n>0&&q1.share>=.9,{none:q,one:q1});
  const a=shot(3,0,1.234,{bq:1,off:14});let tip=-1;for(let y=0;y<CH&&tip<0;y++)for(let X=0;X<CW;X++){const i=(y*CW+X)*4;if(Math.abs(a[i]-BG[0])+Math.abs(a[i+1]-BG[1])+Math.abs(a[i+2]-BG[2])>=24){tip=y;break}}
  const b=shot(3,3,1.234,{bq:1,off:14});let top=0;for(let i=0;i<a.length;i+=4){const py=Math.floor(i/4/CW);if(py<tip-7&&df(a,b,i)>=24)top++}
  rec('and none shines above its bent upper tip',tip>0&&top===0,{tip,top})}
 /* the daggers: the glow only on the blades still in hand */
 {const g0=glow(4,5,1.234,{cnt:0});rec('no dagger in hand: no glow at all',g0.sum===0,g0);
  const a=shot(4,0,1.234,{cnt:1}),b=shot(4,5,1.234,{cnt:1});let low=0;for(let i=0;i<a.length;i+=4){const py=Math.floor(i/4/CW);if(py>60+7&&df(a,b,i)>=24)low++}
  rec('one dagger in hand: no glow where the thrown one was',low===0,{low})}
 /* the daggers' heartbeat (stage 4 and up): at a beat (T .98, 1.15) their top edges flush red, at rest (T 1.06) they don't */
 {const red=(tt,st)=>{const d=shot(4,st,tt);let s=0;for(const dy of [-5,6])for(let j=1;j<6;j++){const u=j/6,m=1-u,px=Math.round(60+m*m*2+2*m*u*18+u*u*32),py=Math.round(60+m*m*(dy-3)+2*m*u*(dy-6)+u*u*(dy+1));
   for(let oy=-1;oy<=1;oy++){const i=((py+oy)*CW+px)*4;s+=d[i]-(d[i+1]+d[i+2])/2}}return Math.round(s)};
  const R={};for(const st of [3,4,5])R[st]={beat1:red(.9818,st),beat2:red(1.1455,st),rest:red(1.0636,st)};out.data.heart=R;
  rec('the daggers\' edges beat like a heart at stages 4 and 5: redder at both beats than at rest',[4,5].every(st=>R[st].beat1>R[st].rest+HB&&R[st].beat2>R[st].rest+HB*.6),R)}
 /* the Trident keeps its own glow, drawn once by its own code */
 {let nb=0,nf=0,na=0;const B0=trEnhB,F0=trEnhF,A0=typeof auOut==='function'?auOut:null;trEnhB=function(){nb++;return B0.apply(this,arguments)};trEnhF=function(){nf++;return F0.apply(this,arguments)};if(A0)auOut=function(){na++;return A0.apply(this,arguments)};
  try{shot(6,5)}finally{trEnhB=B0;trEnhF=F0;if(A0)auOut=A0}rec('the Trident keeps its own glow code (once each, none of the new outline light)',nb===1&&nf===1&&na===0,{nb,nf,na})}
 /* every weapon at stage 5 in play: walking, both attacks, the skill, a block, in the air, stowed on the back */
 {const e0=(window.__errs||[]).length,keep=()=>{P.hp=P.mh;P.st=P.ms;enemies=[];eshots=[]};let frames=0,cur=-1,lit=0;
  /* a frame counts when the held weapon's aura drew in it (enhFront for it at stage 5) */
  const play=(sec,fn)=>{for(let t=0;t<sec;t+=1/60){if(fn)fn();step(1/60);let on=0;const EF=enhFront;enhFront=function(w2,en){if(w2===cur&&en>0)on=1;return EF.apply(this,arguments)};try{draw()}finally{enhFront=EF}lit+=on;frames++;keep()}};
  const parts={},part=(nm,fn)=>{const l0=lit;fn();parts[NM[cur]+', '+nm]=lit-l0};
  for(const w of [0,1,2,3,4,5,7]){const o=w===7?0:(w+3)%6;setupStage(6,{s:6,kind:'normal',goal:'clear',th:'night',name:'T',haz:'',chest:false,forge:false});cut=null;fade=0;keep();P.x=400;P.y=G;P.on=true;
   SAVE.wl=[w,o];P.en={[w]:5,[o]:5};P.w=w;stats();P.dg=2;cur=w;
   play(.2);part('walking',()=>{press('d');play(.3);rel('d')});part('light attack',()=>{press('e');play(.25);rel('e');play(.3)});part('heavy attack',()=>{press('r');play(.3);rel('r');play(.5)});
   part('skill',()=>{press('g');play(.3);rel('g');play(.5)});part('block',()=>{press('f');play(.2);rel('f')});part('in the air',()=>{P.y=G-120;P.on=false;P.vy=0;play(.4)})}
  out.data.parts=parts;const none=Object.keys(parts).filter(q=>!parts[q]);
  rec('every weapon\'s aura draws in every pose: walking, both attacks, the skill, a block, in the air',!none.length&&Object.keys(parts).length===42,{none,parts})
  const errs=(window.__errs||[]).slice(e0);rec('every weapon at stage 5 plays and draws without an error ('+frames+' frames)',!errs.length&&frames>0,errs.slice(0,3))}
}catch(e){rec('no error',false,String(e&&e.stack||e))}
finish()})();
