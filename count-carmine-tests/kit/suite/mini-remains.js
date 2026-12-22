(function(){
/* The owner: "you know the thing with dracula where his body slowly disinicrates? How about do that for all boss and mini bosses".
   After a mini boss's finisher its body stays where the scene left it and crumbles to ash as the Count's does (rms: the remains rmMake makes; the Count's
   own, rm, are count-remains.js's), while its death runs as before on the scene's last tick: the chest, the iron and wood, every other foe down.
   Every other test runs without scenes (__noCamp), so this one turns them on for the kill and draws the screen every 3 ticks while a scene or the
   crumble runs, so their drawing code runs too. A scene's error is swallowed and ends it like a skip, so scErr is checked too.
   The remains must take over the scene's own picture of the body: not moved, flipped or grown, nothing of it dropped (the bow's arrows, the golem's
   cuts and core). The first is measured here (cover: against the scene's bk and fr painted as it ended, so a rock still rolling cannot count); the
   second was checked by eye on picture strips.
   Run on a build without the remains, it still records every death (data.deaths), so the two builds can be compared: the same tick, chest, iron and
   wood, foes and SP. */
const out={steps:[],data:{}};const rec=(name,ok,info)=>out.steps.push({name,ok:!!ok,info:ok?undefined:info});
function finish(){window.__noCamp=1;out.errors=window.__errs;const p=document.createElement('pre');p.id='__t';p.textContent='B64['+btoa(unescape(encodeURIComponent(JSON.stringify(out))))+']';document.body.appendChild(p)}
window.__noCamp=1;window.__noFast=1;window.requestAnimationFrame=()=>0;window.__srOn=1;const DT=1/120;   /* __srOn: Storm's Rage (7) is in the list since its finisher (step 5a) */
const keys=()=>{for(const k in D)D[k]=0;for(const k in K)K[k]=0};
const r2=x=>Math.round(x*100)/100,WN={0:'sword',1:'spear',2:'axe',3:'bow',4:'daggers',5:'rapier',6:'trident',7:'thunder axe',fists:'fists'},WS=[0,1,2,3,4,5,6,7,'fists'],
 TPS=['warlord','archmage','golem','necro','duelist','champion'],HAS=typeof rms!=='undefined';
let draws=0;const tick=(dr,ev)=>{ev=ev||3;step(DT);if(dr&&++draws%ev===0){T+=DT*ev;draw()}};
/* which finisher a kill plays: the first FIN[k] called after __finK is cleared */
for(const k of Object.keys(FIN)){const f0=FIN[k];if(typeof f0==='function')FIN[k]=c=>{if(window.__finK==null)window.__finK=k;return f0(c)}}
/* the opaque pixels of a picture: how many, how close they come to its edges, their box (in its pixels) */
function opq(cv){const d=cv.getContext('2d').getImageData(0,0,cv.width,cv.height).data,w=cv.width;let n=0,x0=1e9,y0=1e9,x1=-1,y1=-1;
 for(let i=3,k=0;i<d.length;i+=4,k++)if(d[i]>48){n++;const x=k%w,y=(k-x)/w;if(x<x0)x0=x;if(x>x1)x1=x;if(y<y0)y0=y;if(y>y1)y1=y}
 return {n,edge:n?Math.min(x0,y0,w-1-x1,cv.height-1-y1):-1,x0,y0,x1,y1}}
/* the share of picture b's opaque pixels that are opaque in picture a too (the same size) */
function cover(a,b){const da=a.getContext('2d').getImageData(0,0,a.width,a.height).data,db=b.getContext('2d').getImageData(0,0,b.width,b.height).data;let n=0,m=0;
 for(let i=3;i<db.length;i+=4)if(db[i]>48){n++;if(da[i]>48)m++}return n?Math.round(m/n*1000)/1000:0}
/* the box rmMake paints a mini boss's remains in (big), for scene s */
function boxOf(s){const c=s.c,q=Math.max(1,S),x0=Math.round(c.x-420),y0=Math.round(Math.min(c.top,c.y-c.h)-170),h=Math.round(c.y+110)-y0;return {x:x0,y:y0,q,cw:Math.ceil(840*q),ch:Math.ceil(h*q)}}
/* scene s painted in box b: its own picture now (bk and fr, no zoom), or its body() as rmMake paints it */
function paint(s,b,body){const cv=document.createElement('canvas');cv.width=b.cw;cv.height=b.ch;const x=cv.getContext('2d'),o0=g,s0=SCN;g=x;SCN=s;
 try{x.setTransform(b.q,0,0,b.q,-b.x*b.q,-b.y*b.q);if(body)s.body();else{if(s.bk)s.bk();if(s.fr)s.fr()}}finally{g=o0;SCN=s0}return cv}
/* the hero's weapon w (fists: both daggers thrown, as the fists finisher wants) */
function arm(w){if(w==='fists'){SAVE.wf[4]=1;P.w=4;P.dg=0}else{SAVE.wf[w]=1;P.w=w;if(w===4)P.dg=2}stats();if(w==='fists')P.dg=0}
/* mini boss tp on its own island, the hero beside it with weapon w */
function setup(tp,w){localStorage.clear();readSave(1);cleanSave();readRun(1);SAVE.dsel=0;DIFF=0;save();startPlay();cut=null;keys();
 const s=+Object.keys(MINI).find(k=>MINI[k]===tp);setupStage(s);cut=null;gs.ev=null;const o=enemies.find(e=>e.mini);
 o.x=500;o.y=G;o.s='idle';o.tm=9;o.inv=0;o.guard=0;o.esh=0;eshots=[];zones=[];P.x=440;P.y=G;P.on=true;P.vy=0;P.f=1;arm(w);return {o,s}}
/* the killing blow with scenes on (op.off: off), the scene run to its end (op.skip: Enter that many seconds in; op.late: 0.1 s after the scene's rest,
   its body then painted as it is: pre). What changed on the scene's last tick; then, with op.watch, the crumble watched to its end */
function mini(tp,w,op){op=op||{};const {o,s}=setup(tp,w);
 const z={k:ST.kills,ss:SS.kills,ch:chests.length,mt:mats.length,sp:P.sp+(P.spf||0)};
 scErr='';window.__finK=null;o.hp=1;window.__noCamp=op.off?1:0;hurtFoe(o,999,'H');
 const sc=SCN,st=!!(SCN&&SCN.k==='fin'),k=window.__finK,d=SCN?SCN.d:0,rest=SCN?SCN.rest:null;let t=0,n=0,deadN=o.dead?0:-1,A=null,box=null,pre=null,ms=0;
 const skip=op.late?(SCN&&rest!=null&&rest+.1<d?rest+.1:null):op.skip;
 while(SCN&&t<12){
  if(skip!=null&&!pre&&SCN.t>=skip){if(op.late&&SCN.body)pre=opq(paint(SCN,boxOf(SCN),1));else pre={n:-1};D.enter=.15}
  const t0=performance.now();tick(1);ms=Math.max(ms,performance.now()-t0);t+=DT;n++;if(deadN<0&&o.dead)deadN=n}
 const R=HAS?rms[0]:null,r={st,k,d:r2(d),rest,ct:sc?r2(sc.t):-1,dur:r2(t),dead:!!o.dead,deadN,endN:n,err:scErr,alive:enemies.filter(e=>!e.dead).length,
  dk:ST.kills-z.k,dss:SS.kills-z.ss,dch:chests.length-z.ch,dmt:mats.length-z.mt,dsp:r2(P.sp+(P.spf||0)-z.sp),
  scGhost:ghosts.some(q=>q.scD),ghost:ghosts.some(q=>q.t===o.t),nrm:HAS?rms.length:-1,ms:Math.round(ms)};
 if(R){r.b0=opq(R.cv);r.rd=R.d;box=boxOf(sc);r.same=R.x===box.x&&R.y===box.y&&R.cv.width===box.cw&&R.cv.height===box.ch;if(pre)r.pre=pre;
  if(skip==null&&r.same){try{A=paint(sc,box,0);r.cov=cover(A,R.cv)}catch(e){r.cov=-1;r.covErr=String(e)}}}   /* the scene's own picture as it ended */
 if(R&&op.watch){let b2=null,ash=0,tt=0,gone=-1;
  while(tt<RM.t+2.2&&gone<0){if(rms.includes(R)){ash=Math.max(ash,R.ash.length);if(!b2&&R.t>=R.d*.6)b2=opq(R.cv)}else gone=tt;tick(1,6);tt+=DT}
  Object.assign(r,{b2,ash,gone:r2(gone),left:rms.length,mode})}
 window.__noCamp=1;return r}
try{
 rec('this build keeps the mini bosses\' remains (rms)',HAS,{});
 const DE={},RS={};
 for(const tp of TPS)for(const w of WS){const nm='the '+tp+' killed with the '+WN[w],r=mini(tp,w,{watch:1});RS[tp+' '+WN[w]]=r;
  DE[tp+' '+WN[w]]={k:r.k,dead:r.dead,deadN:r.deadN,endN:r.endN,dk:r.dk,dss:r.dss,dch:r.dch,dmt:r.dmt,dsp:r.dsp,alive:r.alive};
  rec(nm+': its finisher plays its full length (its own clock, which its slow moments hold back: 6.4 s at most for the player), it dies on that tick (a chest, 5 iron and 7 wood, every other foe down), and its body is handed over\n    whole: remains of pixels, none cut off at the edges of their picture, no ghost of it beside them',
   r.st&&r.k===String(w)&&Math.abs(r.ct-r.d)<.03&&r.dur>=r.d-.03&&r.dur<6.4&&r.dead&&r.deadN===r.endN&&r.err===''&&r.alive===0&&r.dch===1&&r.dmt===12&&r.nrm===1&&r.b0&&r.b0.n>=150&&r.b0.edge>=2&&!r.scGhost,r);
  rec(nm+': the remains take over the scene\'s own picture of it as it ends (in a box round it, and at least 97% of their pixels on its body there:\n    not moved, flipped or grown)',r.same===true&&r.cov>=.97,{same:r.same,cov:r.cov,b0:r.b0});
  rec(nm+': they lie still at first, then crumble to ash (60% of the way through, less than 80% is left), and are gone 3.6 s on, once the last ash has\n    settled (by 5.2 s)',r.b2&&r.b2.n<r.b0.n*.8&&r.ash>=10&&r.gone>=RM.t-.05&&r.gone<=5.2&&r.left===0&&r.mode==='play',{b0:r.b0&&r.b0.n,b2:r.b2&&r.b2.n,ash:r.ash,gone:r.gone,left:r.left,mode:r.mode})}
 out.data.deaths=DE;out.data.runs=RS;
 /* skipped: early, its picture where the blow found it (2.4 s); once it has come to rest, the body the scene shows. Never a ghost beside remains */
 const SK={};
 for(const tp of ['duelist','golem'])for(const w of WS){const nm='the '+tp+' killed with the '+WN[w]+', the finisher skipped',e=mini(tp,w,{skip:.4}),l=mini(tp,w,{late:1});SK[tp+' '+WN[w]]={e,l};
  rec(nm+' early (0.4 s in): it dies at once, and its picture where the blow found it crumbles (2.4 s), standing on the floor, no ghost beside it',
   e.st&&e.dead&&e.deadN===e.endN&&e.alive===0&&e.dch===1&&e.nrm===1&&e.rd===2.4&&e.b0&&e.b0.n>=150&&e.b0.edge>=2&&!e.scGhost&&e.err==='',e);
  if(l.rest==null||l.rest+.1>=l.d)rec(nm+' late: it never comes to rest before the scene ends, so a skip is the early case',e.nrm===1,l);
  else rec(nm+' after it came to rest (0.1 s past the scene\'s rest): the body the scene shows then crumbles (2.4 s; the same outline and the same\n    pixels: only a cell with nothing but faint pixels goes at once, so a thin blade at its edge stays), no ghost beside it',
   l.dead&&l.nrm===1&&l.rd===2.4&&l.b0&&l.pre&&l.pre.n>0&&['x0','y0','x1','y1'].every(k=>l.b0[k]===l.pre[k])&&l.b0.n===l.pre.n&&!l.scGhost&&l.err==='',l)}
 out.data.skips=SK;
 {const r=mini('duelist',0,{off:1});out.data.off=r;
  rec('without scenes (every other test): no finisher, no remains; its ghost rises as before, and it dies with its chest, iron and wood',!r.st&&r.dead&&r.nrm===0&&r.ghost&&r.dch===1&&r.dmt===12,r)}
 /* the remains are scenery: a stage change, the title or a new game clears them, and they are never saved */
 {const r=mini('warlord',0,{});for(let i=0;i<60;i++)tick(1);const n1=HAS?rms.length:-1;setupStage(5);
  rec('a stage change while the remains crumble clears them',n1===1&&HAS&&rms.length===0,{n1,n2:HAS?rms.length:-1})}
 {mini('necro',3,{});const n1=HAS?rms.length:-1;toTitle();const n2=HAS?rms.length:-1;startPlay();
  rec('back to the title while they crumble: gone, and still gone in a new game',n1===1&&n2===0&&HAS&&rms.length===0,{n1,n2,n3:HAS?rms.length:-1})}
 {mini('champion',2,{});const n1=HAS?rms.length:-1;let ls='';try{save();saveRun(true)}catch(e){}for(let i=0;i<localStorage.length;i++)ls+=localStorage.getItem(localStorage.key(i));
  rec('they are never saved: no rms in the save or the run, and the stored text holds no grains',n1===1&&!('rms' in SAVE)&&!(RUN&&'rms' in RUN)&&!/"rms"|"gr":\[/.test(ls),{n1,len:ls.length})}
 rec('no error',!(window.__errs&&window.__errs.length),window.__errs);
}catch(err){rec('harness ran without throwing',false,String(err&&err.stack||err))}
finish()})();
