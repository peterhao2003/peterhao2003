(function(){
const out={steps:[],data:{}};const rec=(name,ok,info)=>out.steps.push({name,ok:!!ok,info:ok?undefined:info});
function finish(){out.errors=window.__errs;const p=document.createElement('pre');p.id='__t';p.textContent='B64['+btoa(unescape(encodeURIComponent(JSON.stringify(out))))+']';document.body.appendChild(p)}
try{
 /* a mini boss drops 5 iron and 7 wood (Easy: no drop cut). The island is cleared and saved the moment it falls,
    while the iron and wood are still in the air. Leaving then must not lose them, and must not hand them out twice */
 window.__noCamp=1;const DT=1/120;
 const run=(sec,each)=>{let t=0;while(t<sec){if(each)each(t);step(DT);t+=DT}};
 const fresh=()=>{localStorage.clear();readSave(1);cleanSave();readRun(1);SAVE.dsel=0;DIFF=0;save();startPlay();run(4)};
 const m=MINI[4],def={s:4,kind:'mini',goal:'mini',mini:m,th:MTH[m],name:MNM[m],haz:''};
 const reload=()=>{readSave(1);cleanSave();readRun(1);init();mode='title'};
 const go=how=>{fresh();setupStage(4,def);run(4);const i0=SAVE.mat.iron,w0=SAVE.mat.wood;enemies.filter(e=>e.mini).forEach(e=>kill(e));step(DT);
  if(how==='quit'){toTitle();resumeRun()}            /* camp, Save tab: "Save and go to the main menu", then Continue */
  else if(how==='closed'){reload();resumeRun()}       /* the window is closed, the game opened again, Continue */
  run(8,()=>{P.hp=P.mh});
  if(how==='twice'){reload();resumeRun();run(8,()=>{P.hp=P.mh})}   /* everything picked up, then closed and continued */
  return{iron:SAVE.mat.iron-i0,wood:SAVE.mat.wood-w0,RUN:RUN&&RUN.st}};
 const r={stay:go('stay'),quit:go('quit'),closed:go('closed'),twice:go('twice')};out.data=r;
 const ok=v=>v.iron===5&&v.wood===7;
 rec('staying on the island: the mini boss gives 5 iron and 7 wood',ok(r.stay),r.stay);
 rec('save and quit right after the kill, then continue: still 5 iron and 7 wood',ok(r.quit),r.quit);
 rec('window closed right after the kill, then continue: still 5 iron and 7 wood',ok(r.closed),r.closed);
 rec('picked up, closed and continued: exactly 5 iron and 7 wood, nothing twice',ok(r.twice),r.twice);
}catch(err){rec('harness ran without throwing',false,String(err&&err.stack||err))}
finish()})();
