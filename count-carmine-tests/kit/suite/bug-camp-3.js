/* bug camp-3 (fixed in 1.3.5): with bare fists (both daggers thrown) the shield works (shK allows fists()), but the HUD hid the
   "Shield (X)" row and the camp's shield slot said "(needs sword or spear)". Built from the recovered hdr.js + bug-3.body + ftr.js. */
(function(){
const out={steps:[],data:{}};const rec=(name,ok,info)=>out.steps.push({name,ok:!!ok,info:ok?undefined:info});
function finish(){out.errors=window.__errs;const p=document.createElement('pre');p.id='__t';p.textContent='B64['+btoa(unescape(encodeURIComponent(JSON.stringify(out))))+']';document.body.appendChild(p)}
const near=(a,b,e)=>Math.abs(a-b)<=(e===undefined?.01:e);
try{
 window.__noCamp=1;const DT=1/120;
 const fresh=()=>{localStorage.clear();readSave(1);cleanSave();readRun(1);SAVE.dsel=0;DIFF=0;save();startPlay();cut=null};
 const keys=()=>{for(const k in D)D[k]=0;for(const k in K)K[k]=0};
 const run=(sec,each)=>{let t=0;while(t<sec){if(each)each(t);step(DT);t+=DT}};
 const clearIsle=()=>{enemies.forEach(e=>{e.dead=1});run(.1)};
 /* bare fists (both daggers thrown) use the shield: shK() allows fists(), X throws the Throwing Shield.
    The HUD still hides the "Shield (X)" row, and the camp's shield slot says it needs a sword or spear */
 fresh();clearIsle();SAVE.wf[4]=1;SAVE.wl=[0,4];SAVE.shs.thr=1;SAVE.she='thr';P.w=4;P.dg=0;stats();
 const hudText=()=>{const txt=[];const of=g.fillText;g.fillText=function(t){txt.push(String(t));return of.apply(this,arguments)};try{/* hud builder: this test reads the words of the full HUD */SG.pref.hud='full';hud(0)}finally{g.fillText=of}return txt};
 const t1=hudText();const inUse=shK()==='thr';
 P.shOut=null;throwShield();const thrown=!!P.shOut;
 const t2=hudText();P.shOut=null;
 openMenu('inv');const slotTx=$('eqp').textContent;closeMenu();
 /* with daggers in hand the shield is not used, and the row stays hidden */
 P.dg=2;const t3=hudText();openMenu('inv');const slotTx2=$('eqp').textContent;closeMenu();
 out.data={inUse,thrown,t1,slotTx};
 rec('bare fists: the HUD shows the Shield (X) row for the Throwing Shield they throw',inUse&&thrown&&t1.includes('Shield (X)')&&t2.includes('Shield (X)'),{inUse,thrown,t1,t2});
 rec('bare fists: the camp does not say the shield needs a sword or spear',!/needs sword(, spear or trident| or spear)/.test(slotTx),slotTx);
 rec('daggers in hand: no Shield (X) row, and the camp says it goes only with a sword, spear or trident',!t3.includes('Shield (X)')&&/only with sword, spear or trident/.test(slotTx2),{t3,slotTx2});
}catch(err){rec('harness ran without throwing',false,String(err&&err.stack||err))}
finish()})();
