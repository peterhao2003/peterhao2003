(function(){
/* The owner: "also when count dies, i still need his body after the finisher and it slowly disingrats".
   After the Count's finisher his body stays where the scene left it (rm) and crumbles to ash over his dying, and nothing of it is left at the win.
   Every other test runs without scenes (__noCamp), so this one turns them on for the kill, and draws the screen every 3 ticks while a scene or the
   crumble runs, so their drawing code runs too. A scene's error is swallowed and ends it like a skip, so scErr is checked too.
   Every weapon's finisher hands his body over; the spear, Storm's Rage (his head cut off: body and head) and the fists lay him flat on the floor
   first, clear of the hero. A skipped finisher crumbles
   for every weapon: his picture where he fell, or, once he has come to rest (the scene's rest), the body the scene shows. Which finisher a kill played
   is recorded (FIN wrapped): armed too early, a hero meant to fight with fists gets the daggers back. */
const out={steps:[],data:{}};const rec=(name,ok,info)=>out.steps.push({name,ok:!!ok,info:ok?undefined:info});
function finish(){window.__noCamp=1;out.errors=window.__errs;const p=document.createElement('pre');p.id='__t';p.textContent='B64['+btoa(unescape(encodeURIComponent(JSON.stringify(out))))+']';document.body.appendChild(p)}
window.__noCamp=1;window.__noFast=1;window.requestAnimationFrame=()=>0;window.__srOn=1;const DT=1/120;   /* __srOn: Storm's Rage (7) is in the list since its finisher on him (step 5b) */
const keys=()=>{for(const k in D)D[k]=0;for(const k in K)K[k]=0};
const r2=x=>Math.round(x*100)/100,WN={0:'sword',1:'spear',2:'axe',3:'bow',4:'daggers',5:'rapier',6:'trident',7:'thunder axe',fists:'fists'},WS=[0,1,2,3,4,5,6,7,'fists'];
let draws=0;const tick=dr=>{step(DT);if(dr&&++draws%3===0){T+=DT*3;draw()}};
/* which finisher a kill plays: the first FIN[k] called after __finK is cleared */
for(const k of Object.keys(FIN)){const f0=FIN[k];if(typeof f0==='function')FIN[k]=c=>{if(window.__finK==null)window.__finK=k;return f0(c)}}
/* the opaque pixels of a picture, how close they come to its edges, their box (in its pixels), and how coloured they are (sat: grey is near 0) */
function opq(cv){const d=cv.getContext('2d').getImageData(0,0,cv.width,cv.height).data,w=cv.width;let n=0,x0=1e9,y0=1e9,x1=-1,y1=-1,sa=0;
 for(let i=3,k=0;i<d.length;i+=4,k++)if(d[i]>48){n++;sa+=Math.max(d[i-3],d[i-2],d[i-1])-Math.min(d[i-3],d[i-2],d[i-1]);const x=k%w,y=(k-x)/w;if(x<x0)x0=x;if(x>x1)x1=x;if(y<y0)y0=y;if(y>y1)y1=y}
 return {n,edge:n?Math.min(x0,y0,w-1-x1,cv.height-1-y1):-1,x0,y0,x1,y1,sat:n?r2(sa/n):0}}
/* that box in the world (left, right, top, bottom), for his remains rm */
const wbox=(rm,o)=>o&&o.n?{l:r2(rm.x+o.x0/rm.q),r:r2(rm.x+(o.x1+1)/rm.q),t:r2(rm.y+o.y0/rm.q),b:r2(rm.y+(o.y1+1)/rm.q)}:null;
/* the scene's body() as it is now, painted as rmTake paints it */
function bodyNow(s){const c=s.c,q=Math.max(1,S),x0=Math.round(c.x-240),y0=Math.round(Math.min(c.top,c.y-c.h)-170),w=480,h=Math.round(c.y+24)-y0,cv=document.createElement('canvas');
 cv.width=Math.ceil(w*q);cv.height=Math.ceil(h*q);const x=cv.getContext('2d'),o0=g;g=x;try{x.setTransform(q,0,0,q,-x0*q,-y0*q);const s0=SCN;SCN=s;try{s.body()}finally{SCN=s0}}finally{g=o0}
 const o=opq(cv);return {o,box:wbox({x:x0,y:y0,q},o)}}
/* the hero's weapon w (fists: the daggers are thrown, one stuck in him and one in flight, as the fists finisher wants) */
function arm(w){if(w==='fists'){SAVE.wf[4]=1;P.w=4;P.dg=0}else{SAVE.wf[w]=1;P.w=w;if(w===4)P.dg=2}stats();if(w==='fists')P.dg=0}
/* the Count's hall with weapon w, the hero at o.hx and the Count at o.bx (o.wall 1/-1: both near the right/left wall; o.pin: the Count against it, the hero
   close); scenes on for the killing blow unless o.off;
   o.skip: Enter that many seconds in (o.late: 0.1 s after the scene's rest, his body then painted as it is: pre). The fists are armed again after the
   warm-up: by then the game has given the hero the daggers back */
function kill(w,o){o=o||{};localStorage.clear();readSave(1);cleanSave();SAVE.race='human';for(const q of [0,1,2,3,4,5,6,7])SAVE.wf[q]=1;SAVE.wl=[w===0?1:0,0];SAVE.ar={};SAVE.aw=[];SAVE.she='';SAVE.shs={};
 readRun(1);save();startPlay();cut=null;keys();DIFF=0;setupStage(NS,routeOpts(NS)[0]);cut=null;enemies=[];zones=[];eshots=[];
 const sd=o.wall||o.pin,hx=o.pin?(sd>0?WW-100:100):o.wall?(sd>0?WW-200:200):o.hx||330,bx=o.pin?(sd>0?WW-40:40):o.wall?(sd>0?WW-60:60):o.bx||520;arm(w);P.hp=P.mh;P.x=hx;P.y=G;P.on=true;P.vy=0;P.f=hx<bx?1:-1;B.x=bx;B.s='idle';B.t=99;
 for(let i=0;i<60;i++){B.s='idle';B.t=99;step(DT)}
 if(w==='fists'){arm(w);B.stuck=1;knives.push({x:B.x-300,y:G-40,vx:-900,vy:0,a:0,tr:0,d:16,k:'D',dag:1,hit:[]})}
 const ck=cracks.length;scErr='';window.__finK=null;window.__noCamp=o.off?1:0;B.hp=0;check();const sc=SCN,fin=!!(SCN&&SCN.k==='fin'&&SCN.o===B),d=SCN?SCN.d:0,rest=SCN?SCN.rest:null;let t=0,pre=null;
 if(o.late&&SCN)o.skip=(rest||0)+.1;
 if(o.skip){while(SCN&&(o.late?SCN.t:t)<o.skip){tick(1);t+=DT}if(o.late&&SCN&&SCN.body)pre=bodyNow(SCN);D.enter=.15}
 while(SCN&&t<12){tick(1);t+=DT}
 const b0=B.rm?opq(B.rm.cv):null,r={fin,k:window.__finK,d:r2(d),rest,pre,crk:cracks.length-ck,ct:sc?r2(sc.t):-1,end:r2(t),rm:!!B.rm,b0,box:B.rm?wbox(B.rm,b0):null,px:r2(P.x),ww:WW,gone:B.scGone,ash:0,t:0};
 /* the dying: the body, the crumble, the win */
 let b1=null,b2=null,last=null;
 while(mode==='play'&&r.t<6){if(B.rm){r.ash=Math.max(r.ash,B.rm.ash.length);if(!b1&&B.rm.t>=.3)b1=opq(B.rm.cv);if(!b2&&B.rm.t>=B.rm.d*.6)b2=opq(B.rm.cv);if(B.t<1.5*DT)last=opq(B.rm.cv)}tick(1);r.t+=DT}
 Object.assign(r,{t:r2(r.t),b1,b2,last,mode,rmAfter:!!B.rm,err:scErr});window.__noCamp=1;return r}
/* a mini boss (or the golem) on its own island with weapon w, killed with scenes on: the scene runs its full length without an error (d is
   in the scene's own clock, ct: its slow moments hold it back, so it lasts longer than that for the player: at most 6.4 s, the Count's 7.2) */
function mini(tp,w){localStorage.clear();readSave(1);cleanSave();readRun(1);SAVE.dsel=0;DIFF=0;save();startPlay();cut=null;keys();
 const s=+Object.keys(MINI).find(k=>MINI[k]===tp);setupStage(s);cut=null;gs.ev=null;const o=enemies.find(e=>e.mini);
 o.x=500;o.y=G;o.s='idle';o.tm=9;o.inv=0;o.guard=0;o.esh=0;eshots=[];zones=[];P.x=440;P.y=G;P.on=true;P.vy=0;P.f=1;arm(w);
 scErr='';window.__finK=null;o.hp=1;window.__noCamp=0;hurtFoe(o,999,'H');const sc=SCN,st=!!(SCN&&SCN.k==='fin'),k=window.__finK,d=SCN?SCN.d:0;let t=0;
 while(SCN&&t<12){tick(1);t+=DT}for(let i=0;i<30;i++)tick(0);window.__noCamp=1;return{st,k,d:r2(d),ct:sc?r2(sc.t):-1,dur:r2(t),dead:!!o.dead,err:scErr,rm:!!B&&!!B.rm}}
try{
 const R={},LY={1:1,7:1,fists:1};
 /* every weapon played, the hero left of him; the spear, Storm's Rage and the fists, which lay him flat, also with the hero right of him, near either
    wall, and with him pinned to either wall (there he may lean on it) */
 const N=w=>LY[w]?800:1350;   /* the opaque pixels a whole body has at least: lying flat he shows less of himself (1500 and 2500 while he was a third taller) */
 const PL=WS.map(w=>[w,{}]);for(const w of [1,7,'fists'])PL.push([w,{hx:700}],[w,{wall:1}],[w,{wall:-1}],[w,{pin:1}],[w,{pin:-1}]);
 for(const [w,o] of PL){const sd=(o.wall||o.pin)>0?'right':'left';
  const nm=WN[w]+(o.hx?' (hero right)':o.wall?' (near the '+sd+' wall)':o.pin?' (pinned to the '+sd+' wall)':''),r=kill(w,o);R[nm]=r;
  rec(nm+': the '+WN[w]+' finisher plays its full length, and at its end his body is handed over whole (a body of pixels, none cut off at the edges of its picture)',
   r.fin&&r.k===String(w)&&Math.abs(r.ct-r.d)<.03&&r.end>=r.d-.03&&r.end<7.2&&r.rm&&r.b0&&r.b0.n>N(w)&&r.b0.edge>=2&&r.err==='',r);
  rec(nm+': it lies still at first, then crumbles to ash (60% of the way through less than 70% is left: a lying body keeps most of its grains low, and the crumble\n    goes from the top down; ash drifts), and nothing of it is left at the win',
   r.b1&&r.b1.n>=r.b0.n*.97&&r.b2&&r.b2.n<r.b0.n*.7&&r.ash>=20&&r.last&&r.last.n===0,{b0:r.b0,b1:r.b1,b2:r.b2,last:r.last,ash:r.ash});
  rec(nm+': the Victory screen comes 3.6 s after the scene, and the remains are gone then',r.mode==='win'&&Math.abs(r.t-3.6)<.03&&!r.rmAfter,{t:r.t,mode:r.mode});
  if(LY[w]){const b=r.box;
   rec(nm+': he rests on the floor (his lowest pixel at it), clear of the hero, '+(o.pin?'on screen (he may lean on the wall)':'inside the hall, flat (much wider than tall)'),
    b&&b.b>=G-4&&b.b<=G+2&&(r.px<b.l-10||r.px>b.r+10)&&(o.pin?b.l>=0&&b.r<=r.ww:b.l>=8&&b.r<=r.ww-8&&b.r-b.l>1.65*(b.b-b.t))   /* 1.8 while he was slim (2.7.1: a broad chest lies higher) */,{box:b,px:r.px,G,ww:r.ww});
   if(w==='fists')rec(nm+': '+(o.pin?'tipped onto the wall he lands with a thud: no crash ring or cracks in the floor':'lying flat he crashes down: the floor cracks'),
    o.pin?r.crk===0:r.crk>=1,{crk:r.crk})}}
 out.data.played=R;
 /* skipped (Enter 1 s in), every weapon, the hero on either side: his picture where he fell crumbles instead of the old fade, in the old 2.4 s */
 const SK={};
 for(const w of WS)for(const hx of [330,700]){const r=kill(w,{skip:1,hx}),nm=WN[w]+(hx<520?' (hero left)':' (hero right)');SK[nm]=r;
  rec('skipped, '+nm+': his picture where he fell crumbles, nothing is left at the win, and the win comes 2.4 s after the skip as before',
   r.fin&&r.k===String(w)&&r.end<1.1&&r.rm&&r.b0&&r.b0.n>2500&&r.b0.edge>=2&&r.last&&r.last.n===0&&r.mode==='win'&&Math.abs(r.t-2.4)<.03&&r.err==='',r)}
 out.data.skip=SK;
 /* skipped once he has come to rest (0.1 s after the scene's rest): the body the scene shows is handed over, not his picture standing where he fell */
 const LT={};
 for(const w of WS){const r=kill(w,{late:1});LT[WN[w]]=r;const a=r.box,b=r.pre&&r.pre.box;
  rec('skipped late, '+WN[w]+' (0.1 s after he has come to rest): the body the scene shows is handed over (the same box and colour), and the win comes 2.4 s after the skip',
   r.fin&&r.k===String(w)&&r.rest>0&&r.ct<r.d&&r.rm&&a&&b&&Math.max(Math.abs(a.l-b.l),Math.abs(a.r-b.r),Math.abs(a.t-b.t),Math.abs(a.b-b.b))<=4&&
   Math.abs(r.b0.sat-r.pre.o.sat)<=Math.max(6,.15*r.pre.o.sat)&&r.mode==='win'&&Math.abs(r.t-2.4)<.03&&r.err==='',r)}
 out.data.late=LT;
 /* the hand-over fails (body() throws): the scene still ends, the error is kept, and drawB's old fade shows him whole instead of nothing */
 {const f0=FIN[0];FIN[0]=c=>{const s=f0(c);if(s&&c.cnt)s.body=()=>{throw new Error('count-remains: body() fails on purpose')};return s};let r;try{r=kill(0)}finally{FIN[0]=f0}out.data.fail=r;
  rec('a failed hand-over (body() throws): the scene runs its length, the error is kept in scErr, no remains, drawB draws him (scGone 0), the win 2.4 s after the scene',
   r.fin&&Math.abs(r.ct-r.d)<.03&&!r.rm&&r.err.indexOf('body() fails on purpose')>=0&&r.gone===0&&r.mode==='win'&&Math.abs(r.t-2.4)<.03,r)}
 {const r=kill(0,{off:1});out.data.off=r;
  rec('without scenes (every other test): no remains, drawB\'s old fade, the win after 2.4 s',!r.fin&&!r.rm&&r.mode==='win'&&Math.abs(r.t-2.4)<.03,r)}
 {kill(0,{off:1});mode='play';B.s='dying';B.t=1e-4;B.rm=null;step(DT);rec('B.s set to dying by hand (as win-hero.js does): the win comes at once',mode==='win',{mode})}
 /* the scenes changed for him are shared with the mini bosses and the golem: those still play to their end before their own death runs (their remains:
    mini-remains.js) */
 const MN={};
 for(const tp of ['duelist','golem'])for(const w of WS){const r=mini(tp,w);MN[tp+' '+WN[w]]=r;
  rec('the '+tp+' killed with the '+WN[w]+': its finisher plays its full length without an error, and it dies',r.st&&r.k===String(w)&&r.d>0&&Math.abs(r.ct-r.d)<.03&&r.dur>=r.d-.03&&r.dur<6.4&&r.dead&&r.err===''&&!r.rm,r)}
 out.data.minis=MN;
 rec('no error',!(window.__errs&&window.__errs.length),window.__errs);
}catch(err){rec('harness ran without throwing',false,String(err&&err.stack||err))}
finish()})();
