(function(){
const out={steps:[],data:{}};const rec=(name,ok,info)=>out.steps.push({name,ok:!!ok,info:ok?undefined:info});
function finish(){out.errors=window.__errs;const p=document.createElement('pre');p.id='__t';p.textContent='B64['+btoa(unescape(encodeURIComponent(JSON.stringify(out))))+']';document.body.appendChild(p)}
try{
 window.__noCamp=1;const DT=1/120;
 const run=(sec,each)=>{let t=0;while(t<sec){if(each&&each(t))return;step(DT);t+=DT}};
 const fresh=d=>{localStorage.clear();readSave(1);cleanSave();readRun(1);SAVE.dsel=d;DIFF=d;save();startPlay();run(4)};
 const m=MINI[4],def={s:4,kind:'mini',goal:'mini',mini:m,th:MTH[m],name:MNM[m],haz:''};
 const reload=()=>{readSave(1);cleanSave();readRun(1);init();mode='title'};
 const tot=()=>SAVE.mat.iron+SAVE.mat.wood;
 for(const d of [0,2]){
  fresh(d);setupStage(4,def);run(4);const t0=tot();enemies.filter(e=>e.mini).forEach(e=>kill(e));const n=mats.length;
  P.x=Math.max(70,P.x-300);  /* a bit away so pick-ups trickle in */
  run(6,()=>{P.hp=P.mh;return tot()-t0>=Math.ceil(n/2)});const mid=tot()-t0;
  reload();resumeRun();const lying=mats.length;run(8,()=>{P.hp=P.mh});
  reload();resumeRun();const again=mats.length;run(3);
  out.data['d'+d]={dropped:n,mid,lying,again,total:tot()-t0,nan:mats.some(q=>!isFinite(q.x)||!isFinite(q.y))};
  rec('diff '+d+': partial pick-up, close, continue: total equals what dropped, never more',tot()-t0===n&&again===0,out.data['d'+d]);
 }
}catch(err){rec('harness ran without throwing',false,String(err&&err.stack||err))}
finish()})();
