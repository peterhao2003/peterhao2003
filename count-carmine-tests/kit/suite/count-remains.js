(function(){
/* The owner: "also when count dies, i still need his body after the finisher and it slowly disingrats".
   After the Count's finisher his body stays where the scene left it (rm) and crumbles to ash over his dying, and nothing of it is left at the win.
   Every other test runs without scenes (__noCamp), so this one turns them on for the kill. A scene's error is swallowed and ends it like a skip,
   so scErr is checked too. Done so far for the sword, the axe and the bow; the other finishers keep their own endings. */
const out={steps:[],data:{}};const rec=(name,ok,info)=>out.steps.push({name,ok:!!ok,info:ok?undefined:info});
function finish(){window.__noCamp=1;out.errors=window.__errs;const p=document.createElement('pre');p.id='__t';p.textContent='B64['+btoa(unescape(encodeURIComponent(JSON.stringify(out))))+']';document.body.appendChild(p)}
window.__noCamp=1;const DT=1/120;
const keys=()=>{for(const k in D)D[k]=0;for(const k in K)K[k]=0};
const r2=x=>Math.round(x*100)/100;
/* the opaque pixels of a picture, and how close they come to its edges */
function opq(cv){const d=cv.getContext('2d').getImageData(0,0,cv.width,cv.height).data,w=cv.width;let n=0,x0=1e9,y0=1e9,x1=-1,y1=-1;
 for(let i=3,k=0;i<d.length;i+=4,k++)if(d[i]>48){n++;const x=k%w,y=(k-x)/w;if(x<x0)x0=x;if(x>x1)x1=x;if(y<y0)y0=y;if(y>y1)y1=y}
 return {n,edge:n?Math.min(x0,y0,w-1-x1,cv.height-1-y1):-1}}
/* the Count's hall with weapon w; scenes on (sc) for the killing blow */
function kill(w,o){o=o||{};localStorage.clear();readSave(1);cleanSave();SAVE.race='human';for(const q of [0,1,2,3,4,5,6])SAVE.wf[q]=1;SAVE.wl=[w,w===0?1:0];SAVE.ar={};SAVE.aw=[];SAVE.she='';SAVE.shs={};
 readRun(1);save();startPlay();cut=null;keys();DIFF=0;setupStage(NS,routeOpts(NS)[0]);cut=null;enemies=[];zones=[];eshots=[];P.w=w;stats();P.hp=P.mh;P.x=330;P.y=G;P.on=true;P.vy=0;P.f=1;B.x=520;B.s='idle';B.t=99;
 for(let i=0;i<60;i++){B.s='idle';B.t=99;step(DT)}
 scErr='';window.__noCamp=o.off?1:0;B.hp=0;check();const fin=!!(SCN&&SCN.k==='fin'&&SCN.o===B),d=SCN?SCN.d:0;let t=0;
 if(o.skip){while(SCN&&t<o.skip){step(DT);t+=DT}D.enter=.15}
 while(SCN&&t<9){step(DT);t+=DT}
 const r={fin,d:r2(d),end:r2(t),rm:!!B.rm,b0:B.rm?opq(B.rm.cv):null,ash:0,t:0};
 /* the dying: the body, the crumble, the win */
 let b1=null,b2=null,last=null;
 while(mode==='play'&&r.t<6){if(B.rm){r.ash=Math.max(r.ash,B.rm.ash.length);if(!b1&&B.rm.t>=.3)b1=opq(B.rm.cv);if(!b2&&B.rm.t>=B.rm.d*.5)b2=opq(B.rm.cv);if(B.t<1.5*DT)last=opq(B.rm.cv)}step(DT);r.t+=DT}
 Object.assign(r,{t:r2(r.t),b1,b2,last,mode,rmAfter:!!B.rm,err:scErr});window.__noCamp=1;return r}
try{
 const R={};
 for(const [nm,w] of [['sword',0],['axe',2],['bow',3]]){const r=kill(w);R[nm]=r;
  rec(nm+': the finisher plays, and at its end his body is handed over whole (a body of pixels, none cut off at the edges of its picture)',
   r.fin&&r.rm&&r.b0&&r.b0.n>2500&&r.b0.edge>=2&&r.err==='',r);
  rec(nm+': it lies still at first, then crumbles to ash (half way less than 70% is left, ash drifts), and nothing of it is left at the win',
   r.b1&&r.b1.n>=r.b0.n*.97&&r.b2&&r.b2.n<r.b0.n*.7&&r.ash>=20&&r.last&&r.last.n===0,{b0:r.b0,b1:r.b1,b2:r.b2,last:r.last,ash:r.ash});
  rec(nm+': the Victory screen comes 3.6 s after the scene, and the remains are gone then',r.mode==='win'&&Math.abs(r.t-3.6)<.03&&!r.rmAfter,{t:r.t,mode:r.mode})}
 out.data.played=R;
 /* skipped: his picture where he fell crumbles in the 2.4 s of old */
 {const r=kill(0,{skip:1});out.data.skip=r;
  rec('a skipped finisher: his picture where he fell crumbles instead of the old fade, and the win comes 2.4 s after the skip as before',
   r.rm&&r.b0&&r.b0.n>2500&&r.b0.edge>=2&&r.last&&r.last.n===0&&r.mode==='win'&&Math.abs(r.t-2.4)<.03&&r.err==='',r)}
 /* not changed: a finisher that keeps its own ending, no scenes, B.s set by hand */
 {const r=kill(1);out.data.spear=r;
  rec('the spear keeps its own ending for now: no remains, the win 2.4 s after the scene as before',r.fin&&!r.rm&&r.mode==='win'&&Math.abs(r.t-2.4)<.03&&r.err==='',r)}
 {const r=kill(0,{off:1});out.data.off=r;
  rec('without scenes (every other test): no remains, drawB\'s old fade, the win after 2.4 s',!r.fin&&!r.rm&&r.mode==='win'&&Math.abs(r.t-2.4)<.03,r)}
 {kill(0,{off:1});mode='play';B.s='dying';B.t=1e-4;B.rm=null;step(DT);rec('B.s set to dying by hand (as win-hero.js does): the win comes at once',mode==='win',{mode})}
 rec('no error',!(window.__errs&&window.__errs.length),window.__errs);
}catch(err){rec('harness ran without throwing',false,String(err&&err.stack||err))}
finish()})();
