/* REVIEW: the real game loop (no stubs): a scene whose ground line throws (mode good) while the journey starts */
(function(){const out={steps:[],data:{}};const rec=(n,ok,info)=>out.steps.push({name:n,ok:!!ok,info:ok?undefined:info});
function finish(){out.errors=window.__errs;const p=document.createElement('pre');p.id='__t';p.textContent='B64['+btoa(unescape(encodeURIComponent(JSON.stringify(out))))+']';document.body.appendChild(p)}
window.__noCamp=1;window.__noFast=1;
/* the game's own driver (sched/rafTick) runs unchanged; only requestAnimationFrame is a 16 ms timer here, since headless Chrome does not pump it */
window.requestAnimationFrame=cb=>setTimeout(()=>cb(performance.now()),16);/* the pending first frame then starts one chain */ window.__ticks=0;const _r=window.requestAnimationFrame;window.requestAnimationFrame=cb=>_r(ts=>{window.__ticks++;cb(ts)});
setTimeout(()=>{try{
 localStorage.clear();readSave(1);cleanSave();readRun(1);startPlay();cut=null;
 JNY.bad={init(J){J.x0=0;J.x1=1200;J.y0=0;J.y1=H;J.gy=x=>{if('good'==='bad'&&x>100)throw new Error('gy boom');return G};J.segs=[{k:'walk',x0:40,x1:600,d:3}];J.dur=6},world(){}};
 window.__jforce='bad';
 setupStage(5,Object.assign({},routeOpts(5)[0],{goal:'clear',tall:false}));cut=null;enemies=[];clearStage();
 P.x=WW-78;P.y=G;P.on=true;pending=true;NEXT=routeOpts(6)[0];menuOpen=false;closeMenu();
 const w0=wv,T0=T;
 setTimeout(()=>{const T1=T,k1=cut&&cut.kind;setTimeout(()=>{
  rec('good scene: the game clock keeps running 3-10 s after the leave started',T>T1+.5,{ticks:window.__ticks,T0,T1,T2:T,k1,cut:cut&&cut.kind,wv,w0,fade});
  rec('good scene: the hero got to the next island',wv===w0+1,{wv,w0,cut:cut&&cut.kind});finish()},7000)},3000);
}catch(e){rec('threw',false,String(e.stack||e));finish()}},800);
})();
