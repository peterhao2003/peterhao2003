(function(){
/* The owner: "also when count dies, i still need his body after the finisher and it slowly disingrats".
   After the Count's finisher his body stays where the scene left it (rm) and crumbles to ash over his dying, and nothing of it is left at the win.
   Every other test runs without scenes (__noCamp), so this one turns them on for the kill, and draws the screen every 3 ticks while a scene or the
   crumble runs, so their drawing code runs too. A scene's error is swallowed and ends it like a skip, so scErr is checked too.
   Done so far for the sword, the axe and the bow; the other finishers keep their own endings. A skipped finisher crumbles for every weapon. */
const out={steps:[],data:{}};const rec=(name,ok,info)=>out.steps.push({name,ok:!!ok,info:ok?undefined:info});
function finish(){window.__noCamp=1;out.errors=window.__errs;const p=document.createElement('pre');p.id='__t';p.textContent='B64['+btoa(unescape(encodeURIComponent(JSON.stringify(out))))+']';document.body.appendChild(p)}
window.__noCamp=1;window.__noFast=1;window.requestAnimationFrame=()=>0;const DT=1/120;
const keys=()=>{for(const k in D)D[k]=0;for(const k in K)K[k]=0};
const r2=x=>Math.round(x*100)/100,WN={0:'sword',1:'spear',2:'axe',3:'bow',4:'daggers',5:'rapier',6:'trident',fists:'fists'};
let draws=0;const tick=dr=>{step(DT);if(dr&&++draws%3===0){T+=DT*3;draw()}};
/* the opaque pixels of a picture, and how close they come to its edges */
function opq(cv){const d=cv.getContext('2d').getImageData(0,0,cv.width,cv.height).data,w=cv.width;let n=0,x0=1e9,y0=1e9,x1=-1,y1=-1;
 for(let i=3,k=0;i<d.length;i+=4,k++)if(d[i]>48){n++;const x=k%w,y=(k-x)/w;if(x<x0)x0=x;if(x>x1)x1=x;if(y<y0)y0=y;if(y>y1)y1=y}
 return {n,edge:n?Math.min(x0,y0,w-1-x1,cv.height-1-y1):-1}}
/* the hero's weapon w (fists: the daggers are thrown, one stuck in him and one in flight, as the fists finisher wants) */
function arm(w){if(w==='fists'){SAVE.wf[4]=1;P.w=4;P.dg=0}else{SAVE.wf[w]=1;P.w=w;if(w===4)P.dg=2}stats();if(w==='fists')P.dg=0}
/* the Count's hall with weapon w and the hero at hx; scenes on for the killing blow unless o.off; o.skip: Enter that many seconds in */
function kill(w,o){o=o||{};const hx=o.hx||330;localStorage.clear();readSave(1);cleanSave();SAVE.race='human';for(const q of [0,1,2,3,4,5,6])SAVE.wf[q]=1;SAVE.wl=[w===0?1:0,0];SAVE.ar={};SAVE.aw=[];SAVE.she='';SAVE.shs={};
 readRun(1);save();startPlay();cut=null;keys();DIFF=0;setupStage(NS,routeOpts(NS)[0]);cut=null;enemies=[];zones=[];eshots=[];arm(w);P.hp=P.mh;P.x=hx;P.y=G;P.on=true;P.vy=0;P.f=hx<520?1:-1;B.x=520;B.s='idle';B.t=99;
 for(let i=0;i<60;i++){B.s='idle';B.t=99;step(DT)}
 if(w==='fists'){B.stuck=1;knives.push({x:B.x-300,y:G-40,vx:-900,vy:0,a:0,tr:0,d:16,k:'D',dag:1,hit:[]})}
 scErr='';window.__noCamp=o.off?1:0;B.hp=0;check();const fin=!!(SCN&&SCN.k==='fin'&&SCN.o===B),d=SCN?SCN.d:0;let t=0;
 if(o.skip){while(SCN&&t<o.skip){tick(1);t+=DT}D.enter=.15}
 while(SCN&&t<9){tick(1);t+=DT}
 const r={fin,d:r2(d),end:r2(t),rm:!!B.rm,b0:B.rm?opq(B.rm.cv):null,ash:0,t:0};
 /* the dying: the body, the crumble, the win */
 let b1=null,b2=null,last=null;
 while(mode==='play'&&r.t<6){if(B.rm){r.ash=Math.max(r.ash,B.rm.ash.length);if(!b1&&B.rm.t>=.3)b1=opq(B.rm.cv);if(!b2&&B.rm.t>=B.rm.d*.5)b2=opq(B.rm.cv);if(B.t<1.5*DT)last=opq(B.rm.cv)}tick(1);r.t+=DT}
 Object.assign(r,{t:r2(r.t),b1,b2,last,mode,rmAfter:!!B.rm,err:scErr});window.__noCamp=1;return r}
/* a mini boss (or the golem) on its own island with weapon w, killed with scenes on: the scene runs its full length without an error */
function mini(tp,w){localStorage.clear();readSave(1);cleanSave();readRun(1);SAVE.dsel=0;DIFF=0;save();startPlay();cut=null;keys();
 const s=+Object.keys(MINI).find(k=>MINI[k]===tp);setupStage(s);cut=null;gs.ev=null;const o=enemies.find(e=>e.mini);
 o.x=500;o.y=G;o.s='idle';o.tm=9;o.inv=0;o.guard=0;o.esh=0;eshots=[];zones=[];P.x=440;P.y=G;P.on=true;P.vy=0;P.f=1;arm(w);
 scErr='';o.hp=1;window.__noCamp=0;hurtFoe(o,999,'H');const st=!!(SCN&&SCN.k==='fin'),d=SCN?SCN.d:0;let t=0;
 while(SCN&&t<9){tick(1);t+=DT}for(let i=0;i<30;i++)tick(0);window.__noCamp=1;return{st,d:r2(d),dur:r2(t),dead:!!o.dead,err:scErr,rm:!!B&&!!B.rm}}
try{
 const R={};
 for(const w of [0,2,3]){const nm=WN[w],r=kill(w);R[nm]=r;
  rec(nm+': the finisher plays, and at its end his body is handed over whole (a body of pixels, none cut off at the edges of its picture)',
   r.fin&&r.rm&&r.b0&&r.b0.n>2500&&r.b0.edge>=2&&r.err==='',r);
  rec(nm+': it lies still at first, then crumbles to ash (half way less than 70% is left, ash drifts), and nothing of it is left at the win',
   r.b1&&r.b1.n>=r.b0.n*.97&&r.b2&&r.b2.n<r.b0.n*.7&&r.ash>=20&&r.last&&r.last.n===0,{b0:r.b0,b1:r.b1,b2:r.b2,last:r.last,ash:r.ash});
  rec(nm+': the Victory screen comes 3.6 s after the scene, and the remains are gone then',r.mode==='win'&&Math.abs(r.t-3.6)<.03&&!r.rmAfter,{t:r.t,mode:r.mode})}
 out.data.played=R;
 /* skipped (Enter 1 s in), every weapon, the hero on either side: his picture where he fell crumbles instead of the old fade, in the old 2.4 s */
 const SK={};
 for(const w of [0,1,2,3,4,5,6,'fists'])for(const hx of [330,700]){const r=kill(w,{skip:1,hx}),nm=WN[w]+(hx<520?' (hero left)':' (hero right)');SK[nm]=r;
  rec('skipped, '+nm+': his picture where he fell crumbles, nothing is left at the win, and the win comes 2.4 s after the skip as before',
   r.fin&&r.end<1.1&&r.rm&&r.b0&&r.b0.n>2500&&r.b0.edge>=2&&r.last&&r.last.n===0&&r.mode==='win'&&Math.abs(r.t-2.4)<.03&&r.err==='',r)}
 out.data.skip=SK;
 /* not changed yet: the finishers that keep their own ending */
 const KP={};
 for(const w of [1,4,5,6,'fists']){const r=kill(w);KP[WN[w]]=r;
  rec(WN[w]+' keeps its own ending for now: the scene runs its full length, no remains, the win 2.4 s after the scene as before',r.fin&&Math.abs(r.end-r.d)<.03&&!r.rm&&r.mode==='win'&&Math.abs(r.t-2.4)<.03&&r.err==='',r)}
 out.data.kept=KP;
 {const r=kill(0,{off:1});out.data.off=r;
  rec('without scenes (every other test): no remains, drawB\'s old fade, the win after 2.4 s',!r.fin&&!r.rm&&r.mode==='win'&&Math.abs(r.t-2.4)<.03,r)}
 {kill(0,{off:1});mode='play';B.s='dying';B.t=1e-4;B.rm=null;step(DT);rec('B.s set to dying by hand (as win-hero.js does): the win comes at once',mode==='win',{mode})}
 /* the scenes changed for him are shared with the mini bosses and the golem: those still play to their end and fade before their own death runs */
 const MN={};
 for(const tp of ['duelist','golem'])for(const w of [0,2,3]){const r=mini(tp,w);MN[tp+' '+WN[w]]=r;
  rec('the '+tp+' killed with the '+WN[w]+': its finisher plays its full length without an error, and it dies',r.st&&r.d>0&&Math.abs(r.dur-r.d)<.03&&r.dead&&r.err===''&&!r.rm,r)}
 out.data.minis=MN;
 rec('no error',!(window.__errs&&window.__errs.length),window.__errs);
}catch(err){rec('harness ran without throwing',false,String(err&&err.stack||err))}
finish()})();
