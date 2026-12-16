/* shared test helpers: rec/finish (as in kit/smoke.js), frames(n) runs the real frame loop with made-up timestamps, leaveFrom() sets up a cleared island and starts the leave walk */
const out={steps:[],data:{}};const rec=(n,ok,info)=>out.steps.push({name:n,ok:!!ok,info:ok?undefined:info});
function finish(){out.errors=(window.__errs||[]).concat((window.__jerr||[]).map(e=>'jerr '+e));const p=document.createElement('pre');p.id='__t';p.textContent='B64['+btoa(unescape(encodeURIComponent(JSON.stringify(out))))+']';document.body.appendChild(p)}
window.__noFast=1;
let FTS=1000;function frames(n,fn){for(let i=0;i<n;i++){FTS+=1000/60;frame(FTS);if(fn&&fn(i)===false)return i}return n}
function freshRun(o){o=o||{};jTest('',o);cut=null;localStorage.clear();readSave(1);cleanSave();readRun(1);startPlay();cut=null}
/* island s (0-based) with goal g, cleared, the hero at the exit, then the leave walk starts */
function leaveFrom(s,goal,o){o=o||{};jTest('',Object.assign({s},o));cut=null;window.__jforce=o.kind||'';
 const def=Object.assign({},routeOpts(s)[0],{goal,tall:goal==='climb'});setupStage(s,def);cut=null;enemies=[];clearStage();msg.l=0;
 if(goal==='climb'){P.x=gs.top.x1-30;P.y=gs.top.y}else{P.x=WW-75;P.y=G}P.on=true;P.vy=0;
 pending=true;NEXT=routeOpts(s+1)[0];menuOpen=false;closeMenu()}
/* contact sheet: the leave walk on an island and on a tower summit, the start of a journey, the arrival (needs lib.js first) */
try{SHEET.start(3,400);const g2=l=>SHEET.grab(l+' fade='+fade.toFixed(2));
 leaveFrom(5,'clear');frames(1);g2('leave island start');frames(12);g2('leave island');frames(400,()=>cut.kind==='leave'?undefined:false);g2('journey start');
 frames(40);g2('journey t~.7');
 leaveFrom(6,'clear');frames(1);D.enter=1;frames(1);g2('after Enter in leave (arrive)');
 leaveFrom(6,'climb');frames(1);g2('leave tower start');frames(18);g2('leave tower mid');frames(400,()=>cut.kind==='leave'?undefined:false);g2('tower -> journey');
 frames(400,()=>cut.kind==='journey'?undefined:false);g2('arrive start');frames(12);g2('arrive mid');frames(200,()=>cut?undefined:false);g2('arrived');
}catch(e){SHEET.fail(e)}
SHEET.done();
