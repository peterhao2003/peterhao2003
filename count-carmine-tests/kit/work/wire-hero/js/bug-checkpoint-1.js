/* bug checkpoint-1 (fixed in 1.3.5): clearing an island saves a 'b' checkpoint at once (clearStage -> saveRun), for a mini boss in the very
   frame it dies, while its 5 iron and 7 wood are still in the air. That snapshot kept unopened chests but not the materials, so leaving in
   the second or so before they reached you ("Save and go to the main menu" from the camp, or the window closing) lost them for good.
   The fix: the 'b' snapshot lists them (r.mt), resumeRun puts them back on the ground, and a pick-up on a cleared island refreshes the
   checkpoint (matStep: if(cleared)saveRun()) so nothing is handed out twice. */
(function(){
const out={steps:[],data:{}};const rec=(name,ok,info)=>out.steps.push({name,ok:!!ok,info:ok?undefined:info});
function finish(){__OUT=out;return;out.errors=window.__errs;const p=document.createElement('pre');p.id='__t';p.textContent='B64['+btoa(unescape(encodeURIComponent(JSON.stringify(out))))+']';document.body.appendChild(p)}
try{
 window.__noCamp=1;const DT=1/120;
 const run=(sec,each)=>{let t=0;while(t<sec){if(each&&each(t))return;step(DT);t+=DT}};
 const fresh=d=>{localStorage.clear();readSave(1);cleanSave();readRun(1);SAVE.dsel=d;DIFF=d;save();startPlay();run(4)};
 /* the first mini boss island, as the game builds it */
 const m=MINI[4],def={s:4,kind:'mini',goal:'mini',mini:m,th:MTH[m],name:MNM[m],haz:''};
 /* the window is closed and the game opened again: everything is read back from storage, as on a page load */
 const reload=()=>{readSave(1);cleanSave();readRun(1);init();mode='title'};
 const mat=()=>({iron:SAVE.mat.iron|0,wood:SAVE.mat.wood|0});
 /* beat the mini boss and stop in the frame after the kill: the island is cleared and checkpointed, its iron and wood are still flying */
 const beat=()=>{fresh(0);setupStage(4,def);run(4,()=>{P.hp=P.mh});const m0=mat(),e=enemies.find(q=>q.mini);P.x=Math.max(70,e.x-330);kill(e);step(DT);
  return{m0,cleared,flying:mats.length,iron:mats.filter(q=>q.k==='iron').length,wood:mats.filter(q=>q.k==='wood').length,RUN:RUN&&RUN.st,got:mat()}};
 const gain=k=>{const n=mat();return{iron:n.iron-k.m0.iron,wood:n.wood-k.m0.wood}};

 /* 1. Save and go to the main menu right after the kill (toTitle is what that camp button calls), then Continue */
 let k=beat();out.data.kill=k;
 rec('precondition: in the frame after the kill the island is cleared and checkpointed (RUN b) while the 5 iron and 7 wood are still in the air',k.cleared&&k.RUN==='b'&&k.iron===5&&k.wood===7&&k.got.iron===k.m0.iron&&k.got.wood===k.m0.wood,k);
 toTitle();const t1={mode,matsAtTitle:mats.length};resumeRun();t1.lying=mats.length;t1.cleared=cleared;run(8,()=>{P.hp=P.mh});
 Object.assign(t1,gain(k),{RUN:RUN&&RUN.st,left:mats.length});out.data.saveQuit=t1;
 rec('save and quit right after the kill, then continue: still 5 iron and 7 wood',t1.mode==='title'&&t1.matsAtTitle===0&&t1.cleared&&t1.iron===5&&t1.wood===7&&t1.left===0,t1);

 /* 2. the window closes right after the kill (no save but the checkpoint the kill wrote), then Continue */
 k=beat();reload();const t2={mode,matsAtTitle:mats.length};resumeRun();t2.lying=mats.length;t2.cleared=cleared;run(8,()=>{P.hp=P.mh});
 Object.assign(t2,gain(k),{RUN:RUN&&RUN.st,left:mats.length});out.data.closed=t2;
 rec('window closed right after the kill, then continue: still 5 iron and 7 wood',t2.mode==='title'&&t2.matsAtTitle===0&&t2.cleared&&t2.iron===5&&t2.wood===7&&t2.left===0,t2);

 /* 3. never twice: with everything picked up, close the window and continue again: nothing lies there and nothing more is gained */
 reload();resumeRun();const t3={lying:mats.length,cleared,ckpt:RUN&&Array.isArray(RUN.mt)?RUN.mt.length:null};run(4,()=>{P.hp=P.mh});Object.assign(t3,gain(k));out.data.again=t3;
 rec('picked-up iron and wood are not handed out again by closing and continuing once more',t3.cleared&&t3.lying===0&&t3.iron===5&&t3.wood===7,t3);
}catch(err){rec('harness ran without throwing',false,String(err&&err.stack||err))}
finish()})();
