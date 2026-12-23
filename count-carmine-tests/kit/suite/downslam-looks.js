/* downslam-looks: the owner asked "what happened to rapier downslaom and also make sword downslam slice more clear" and "you also forgot
   custom dagger downslam". Each sampled frame of the sword's, the daggers' and a human's rapier's heavy in the air is drawn twice on the same
   state, with and without their own marks (dzDrawK, dzFx, dzCut and the rapier's needle), and the clear change (a colour channel off by 48 or
   more) outside the Air Smash's own burst is measured in world px². Main has none of the marks but the faint slice and small daggers of
   dzDrawK, so it measures what main showed. Also: a vampire's rapier still starts the Count's jump smash (R and right click, again after the
   recharge, not during it), the sword's line on the floor ends at a ledge's end, the marks fade, a new island clears them, a flooded island
   keeps the plain smash. What the moves hit and for how much is air-slam.js's, which must pass unchanged. On page.html */
(function(){
const out={steps:[],data:{}};const rec=(name,ok,info)=>out.steps.push({name,ok:!!ok,info:ok?undefined:info});
function finish(){out.errors=window.__errs;const p=document.createElement('pre');p.id='__t';p.textContent='B64['+btoa(unescape(encodeURIComponent(JSON.stringify(out))))+']';document.body.appendChild(p)}
try{
 window.__noCamp=1;window.requestAnimationFrame=()=>0;window.__noFast=1;
 const NEW=typeof window.dzFx==='function';out.data.NEW=NEW;
 const fresh=()=>{localStorage.clear();readSave(1);cleanSave();readRun(1);SAVE.dsel=0;DIFF=0;save();startPlay();cut=null};
 const keys=()=>{for(const k in D)D[k]=0;for(const k in K)K[k]=0};
 const def=(s,goal,haz)=>({s,kind:'normal',goal:goal||'clear',th:'meadow',name:'Test',haz:haz||'',chest:false,forge:false});
 function setup(w,o){o=o||{};fresh();keys();setupStage(7,def(7));cut=null;gs.ev=null;enemies=[];zones=[];eshots=[];chests=[];drops=[];PL=o.PL||[];P.bo={};
  SAVE.wf={1:1,2:1,3:1,4:1,5:1,6:1};SAVE.wl=[w];P.w=w;stats();P.crit=0;P.hp=P.mh;P.st=P.ms;P.x=o.x||400;P.y=o.y||G-230;P.on=false;P.vy=0;P.f=o.f||1;P.acd=0;P.hurt=0;P.jc=1;fade=0}
 /* the real frame loop at 60 a second: the marks age there, as the rings and cracks do */
 let ts=1e7;const fr=()=>{ts+=1000/60;P.hp=P.mh;frame(ts)};
 const run=sec=>{let t=0;while(t<sec-1e-9){fr();t+=1/60}};
 const px=()=>g.getImageData(0,0,cv.width,cv.height).data;
 const HID=['dzFx','dzCut','dzDrawK','dzBack'];   /* dzBack since live131: the long streaks of the daggers and the rapier, behind the fighters */
 function hidden(fn){const keep=HID.map(n=>window[n]),r=P.dzr;HID.forEach(n=>{if(typeof window[n]==='function')window[n]=()=>{}});P.dzr=0;
  try{return fn()}finally{HID.forEach((n,i)=>{if(keep[i])window[n]=keep[i]});P.dzr=r}}
 /* the wall clock held still while one sample is drawn three times (plain, marks hidden, plain again): some of the HUD moves with it */
 function frozen(fn){const pn=performance.now,dn=Date.now,t0=pn.call(performance),d0=dn();performance.now=()=>t0;Date.now=()=>d0;try{return fn()}finally{performance.now=pn;Date.now=dn}}
 let BOX=[];
 /* world px² that differ clearly between a and b, outside the burst's box around (X0,Y0). Some of the game's drawing flickers by itself
    (on main too), so a pixel that differs between two plain draws of the same state (a and a2) is not counted */
 function outside(a,b,X0,Y0,R,a2){const sc=cv.width/W,w=cv.width,h=cv.height;let n=0,bx=[];
  for(let y=0;y<h;y++){const wy=y/sc+camY,inY=wy>=Y0-R-10&&wy<=Y0+40;
   for(let x=0;x<w;x++){const i=(y*w+x)*4;if(Math.abs(a[i]-b[i])<48&&Math.abs(a[i+1]-b[i+1])<48&&Math.abs(a[i+2]-b[i+2])<48)continue;
    if(a2&&(Math.abs(a[i]-a2[i])>=8||Math.abs(a[i+1]-a2[i+1])>=8||Math.abs(a[i+2]-a2[i+2])>=8))continue;
    if(inY&&Math.abs(x/sc+cam-X0)<=R+10)continue;n++;if(!bx.length)bx=[x,y,x,y];else{bx[0]=Math.min(bx[0],x);bx[1]=Math.min(bx[1],y);bx[2]=Math.max(bx[2],x);bx[3]=Math.max(bx[3],y)}}}
  BOX=bx;return n/(sc*sc)}
 function look(w,o){o=o||{};setup(w,o);fr();const X0=P.x;press('r');fr();rel('r');const sk=P.sk0,dzr=!!P.dzr,R=plungeHit().r;let t=0,landT=null,n=0,noise=0;const f=[];
  while(t<1.9){fr();t+=1/60;if(landT===null&&P.on)landT=+t.toFixed(3);
   if(++n%2===0){const sh=shake;shake=0;const c=frozen(()=>{draw();const a=px();const b=hidden(()=>{draw();return px()});draw();return {a,b,a2:px()}});shake=sh;
    noise=Math.max(noise,outside(c.a,c.a2,-1e9,0,0));f.push([+t.toFixed(3),Math.round(outside(c.a,c.b,X0,G,R,c.a2)),BOX.slice()])}}
  return {sk,dzr,R,X0,landT,noise:Math.round(noise),f}}
 /* over the samples (every 2 frames, 1/30 s apart) before the landing (pre true), after it (false) or all: the area added up over time
    (px²·s) and the largest; the bars sit about halfway between main's and this build's (main: sword 540 and 2200, daggers before 24 and
    430, after 0; rapier 0). Since live131 a torn wave on the floor and thorns stand where the two smooth rings were: thinner, so the two
    last bars are lower */
 const part=(L,pre)=>L.f.filter(q=>pre===undefined||(pre?q[0]<L.landT:q[0]>=L.landT));
 const integ=(L,pre)=>Math.round(part(L,pre).reduce((s,q)=>s+q[1],0)/30);
 const peak=(L,pre)=>Math.max(0,...part(L,pre).map(q=>q[1]));
 const cases=[[0,1,'sword'],[0,-1,'sword facing left'],[4,1,'daggers'],[4,-1,'daggers facing left'],[5,1,'rapier'],[5,-1,'rapier facing left']];
 for(const [w,f,name] of cases){const L=look(w,{f,x:f>0?330:470});out.data[name]=L;L.f.forEach(q=>q.length=2);
  rec(name+': most of the picture is steady from one draw to the next (what flickers is not counted)',L.noise<10000,{noise:L.noise});
  rec(name+': the move is the plain Air Smash'+(w===5?' with the rapier\'s look':''),L.sk==='plunge'&&L.landT>0&&(w!==5||L.dzr),{sk:L.sk,landT:L.landT,dzr:L.dzr});
  if(w===0)rec(name+': the slice is clear outside the burst: 1200 px²·s in all, 3500 px² at its height',integ(L)>=1200&&peak(L)>=3500,{integ:integ(L),pk:peak(L),f:L.f});
  if(w===4){rec(name+': the thrown daggers are clear on the way down: 60 px²·s, 800 px² at the most',integ(L,true)>=60&&peak(L,true)>=800,{integ:integ(L,true),pk:peak(L,true),landT:L.landT,f:L.f});
   rec(name+': after the landing the palm\'s torn wave is seen beyond the burst: 20 px²·s, 200 px² at the most',integ(L,false)>=20&&peak(L,false)>=200,{integ:integ(L,false),pk:peak(L,false),f:L.f})}
  if(w===5){rec(name+': the needle is clear on the way down: 20 px²·s, 200 px² at the most',integ(L,true)>=20&&peak(L,true)>=200,{integ:integ(L,true),pk:peak(L,true),landT:L.landT,f:L.f});
   rec(name+': after the landing the needle, the petals and the thorns are clear: 60 px²·s, 170 px² at the most',integ(L,false)>=60&&peak(L,false)>=170,{integ:integ(L,false),pk:peak(L,false),f:L.f})}}

 /* the rapier: a vampire's R or right click in the air is the Count's jump smash, again once it has recharged, not while it recharges; any other
    hero's right click is the plain Air Smash with the rapier's look */
 const mouseOn=()=>{sgSet('ctl','mouse');SG.fine=true;sgMode();cam=0;camY=0},mouseOff=()=>{sgSet('ctl','keys');sgMode()};
 const at=(wx,wy)=>{const r0=cv.getBoundingClientRect();return {clientX:r0.left+(wx-cam)*r0.width/800,clientY:r0.top+(wy-camY)*r0.height/450}};
 const rclick=()=>{const p=at(P.x+60,P.y-30);cv.dispatchEvent(new MouseEvent('mousedown',Object.assign({button:2,bubbles:true,cancelable:true},p)));fr();window.dispatchEvent(new MouseEvent('mouseup',Object.assign({button:2,bubbles:true},p)));fr()};
 const air=()=>{P.x=400;P.y=G-230;P.on=false;P.vy=0;P.st=P.ms};
 const vamp=()=>{setup(5);SAVE.race='vampire';stats();P.w=5;air()};   /* the flag comes from the saved race (stats), not forced */
 {vamp();const vf=P.vamp;press('r');fr();rel('r');const k1=P.sk0;run(ACD+1);air();mouseOn();const aim=SG.aim;rclick();const m1=P.sk0,a1=P.acd;run(1.2);air();rclick();const m2=P.sk0;
  run(ACD+.3);air();rclick();const m3=P.sk0;mouseOff();
  rec('a vampire\'s rapier: the saved race alone makes the hero a vampire, and R in the air starts the Count\'s jump smash',vf===true&&k1==='smash',{vf,k1});
  rec('a vampire\'s rapier: a right click in the air (mouse aim) starts it too, and recharges for ACD',aim&&m1==='smash'&&Math.abs(a1-ACD)<.1,{aim,m1,a1});
  rec('a vampire\'s rapier: not while it recharges, and again once it has',m2!=='smash'&&m3==='smash',{m2,m3})}
 {setup(5);air();mouseOn();rclick();const sk=P.sk0,r=P.dzr;mouseOff();rec('any other hero\'s rapier: a right click in the air is the Air Smash with the rapier\'s look',sk==='plunge'&&r===true,{sk,dzr:r})}

 /* the sword's line on the floor: the hall's ends on the ground, a ledge's ends on a ledge */
 {setup(0,{x:330});press('r');fr();rel('r');let sl=null;for(let i=0;i<60&&!sl;i++){fr();sl=knives.find(k=>k.dz==='sl')||null}
  rec('sword on the ground: the slice knows the floor runs from 10 to the hall\'s width less 10',!!sl&&!!sl.fe&&sl.fe[0]===10&&sl.fe[1]===WW-10,{fe:sl&&sl.fe})}
 {setup(0,{PL:[{x:300,y:G-120,w:300,dead:0,warn:0,x0:300}],y:G-330,x:560,f:1});press('r');fr();rel('r');let sl=null,scar=null,top=-1e9;
  for(let i=0;i<120;i++){fr();const k=knives.find(q=>q.dz==='sl');if(k){sl=k;top=Math.max(top,k.x)}if(NEW)for(const q of dzfx)if(q.k==='scar')scar=q}
  rec('sword on a ledge: the slice flies on past the ledge\'s end, as before',top>620,{top});
  rec('sword on a ledge: its line on the floor ends at the ledge\'s end',Math.abs(P.y-(G-120))<2&&!!sl&&!!sl.fe&&sl.fe[0]===294&&sl.fe[1]===606&&!!scar&&scar.x1<=606&&scar.x0>=294&&scar.x1>scar.x0,{py:P.y-G,fe:sl&&sl.fe,scar:scar&&[scar.x0,scar.x1]})}

 /* the marks fade out, and a new island clears them */
 {setup(4);press('r');fr();rel('r');let mx=0,kinds=new Set();for(let i=0;i<60;i++){fr();if(NEW){mx=Math.max(mx,dzfx.length);dzfx.forEach(q=>kinds.add(q.k))}}
  run(1.2);const after=NEW?dzfx.length:-1;
  rec('daggers: the stuck daggers light up, the palm leaves its ring, the daggers fly back, and all of it fades',mx>=3&&kinds.has('pin')&&kinds.has('palm')&&kinds.has('snap')&&after===0,{mx,kinds:[...kinds],after})}
 {setup(5);press('r');fr();rel('r');run(.4);const n0=NEW?dzfx.length:-1;setupStage(8,def(8));const n1=NEW?dzfx.length:-1;
  rec('a new island clears the marks',n0>0&&n1===0,{n0,n1})}
 /* a flooded island: the rapier keeps the plain smash, no needle */
 {fresh();keys();setupStage(7,def(7,wtGoals[0],'flood'));cut=null;gs.ev=null;enemies=[];PL=[];SAVE.wf={1:1,2:1,3:1,4:1,5:1,6:1};SAVE.wl=[5];P.w=5;stats();air();P.acd=0;fade=0;
  const fl=wtY()!==null;press('r');fr();rel('r');const sk=P.sk0,r=P.dzr;run(1.2);const rose=NEW?dzfx.some(q=>q.k==='rose'):false;
  rec('a flooded island: the rapier keeps the plain Air Smash, no needle',fl&&sk==='plunge'&&r===false&&!rose,{fl,sk,dzr:r,rose})}
 rec('no error anywhere',!(window.__errs&&window.__errs.length),{errs:window.__errs});
}catch(e){rec('threw',false,String(e&&e.stack||e))}
finish()})();
