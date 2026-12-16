/* regression test of bug camp-2 (fixed in 1.3.5). The recovered repro, unchanged: hdr.js + bug-2.body + ftr.js. Run: KIT/run.sh <this file> <an absolute work folder> KIT/live140.html */
(function(){
const out={steps:[],data:{}};const rec=(name,ok,info)=>out.steps.push({name,ok:!!ok,info:ok?undefined:info});
function finish(){__OUT=out;return;out.errors=window.__errs;const p=document.createElement('pre');p.id='__t';p.textContent='B64['+btoa(unescape(encodeURIComponent(JSON.stringify(out))))+']';document.body.appendChild(p)}
const near=(a,b,e)=>Math.abs(a-b)<=(e===undefined?.01:e);
try{
 window.__noCamp=1;const DT=1/120;
 const fresh=()=>{localStorage.clear();readSave(1);cleanSave();readRun(1);SAVE.dsel=0;DIFF=0;save();startPlay();cut=null};
 const keys=()=>{for(const k in D)D[k]=0;for(const k in K)K[k]=0};
 const run=(sec,each)=>{let t=0;while(t<sec){if(each)each(t);step(DT);t+=DT}};
 const clearIsle=()=>{enemies.forEach(e=>{e.dead=1});run(.1)};
 /* a shield the player takes off (Unequip in the camp's Inventory) is put back on: by loading the save (cleanSave) and by any admin gift.
    The admin text says new items are not put on for you apart from a first shield, and mergeSave keeps an empty choice (b.she==='') on purpose */
 fresh();clearIsle();SAVE.shs={lng:1};SAVE.she='lng';save();openMenu('inv');menuAct({she:'lng'},'');closeMenu();const off=SAVE.she;
 readSave(1);cleanSave();const afterLoad=SAVE.she;
 SAVE.she='';ADM=true;admAct('pk:fast');const afterPerk=SAVE.she;
 SAVE.she='';admAct('rl:iron');const afterRelic=SAVE.she;
 /* still: a first shield is put on, an old save from before 'she' existed gets its shield on, a shield that is no longer owned is replaced */
 fresh();ADM=true;admAct('sh:thr');const first=SAVE.she;
 localStorage.setItem('cc_save3',JSON.stringify({perks:[],relics:[],shield:1,sl:2}));readSave(1);cleanSave();const legacy=SAVE.she;
 localStorage.setItem('cc_save3',JSON.stringify({shs:{std:2,lng:0},she:'lng'}));readSave(1);cleanSave();const gone=SAVE.she;
 localStorage.setItem('cc_save3',JSON.stringify({shs:{},she:''}));readSave(1);cleanSave();const none=SAVE.she;
 out.data={off,afterLoad,afterPerk,afterRelic,first,legacy,gone,none};
 rec('a shield taken off stays off after loading the save',off===''&&afterLoad==='',out.data);
 rec('a shield taken off stays off when the admin panel gives a perk or a relic',afterPerk===''&&afterRelic==='',out.data);
 rec('still put on: a first shield from the admin panel, the shield of an old save, a replacement for one no longer owned; none when none is owned',first==='thr'&&legacy==='std'&&gone==='std'&&none==='',out.data);
}catch(err){rec('harness ran without throwing',false,String(err&&err.stack||err))}
finish()})();
