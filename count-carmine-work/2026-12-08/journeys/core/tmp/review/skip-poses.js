/* shared test helpers: rec/finish (as in kit/smoke.js), frames(n) runs the real frame loop with made-up timestamps, leaveFrom() sets up a cleared island and starts the leave walk */
const out={steps:[],data:{}};const rec=(n,ok,info)=>out.steps.push({name:n,ok:!!ok,info:ok?undefined:info});
function finish(){out.errors=(window.__errs||[]).concat((window.__jerr||[]).map(e=>'jerr '+e));const p=document.createElement('pre');p.id='__t';p.textContent='B64['+btoa(unescape(encodeURIComponent(JSON.stringify(out))))+']';document.body.appendChild(p)}
window.requestAnimationFrame=()=>0;window.__noFast=1;
let FTS=1000;function frames(n,fn){for(let i=0;i<n;i++){FTS+=1000/60;frame(FTS);if(fn&&fn(i)===false)return i}return n}
/* island s (0-based) with goal g, cleared, the hero at the exit, then the leave walk starts */
function leaveFrom(s,goal,o){o=o||{};jTest('',Object.assign({s},o));cut=null;window.__jforce=o.kind||'';
 const def=Object.assign({},routeOpts(s)[0],{goal,tall:goal==='climb'});setupStage(s,def);cut=null;enemies=[];clearStage();msg.l=0;
 if(goal==='climb'){P.x=gs.top.x1-30;P.y=gs.top.y}else{P.x=WW-75;P.y=G}P.on=true;P.vy=0;
 pending=true;NEXT=routeOpts(s+1)[0];menuOpen=false;closeMenu()}
/* REVIEW: Enter during a hop, a climb, a mantle, a look and a custom segment (the allk scene of core-tests.js), through a real leave and the real frame loop.
   After the arrival nothing of the journey pose may be left on the hero. */
(function(){try{
 const kd=k=>{dispatchEvent(new KeyboardEvent('keydown',{key:k}));dispatchEvent(new KeyboardEvent('keyup',{key:k}))};
 JNY.allk={init(J){J.x0=0;J.x1=1400;J.y0=-200;J.y1=H;J.gy=x=>x<400?G:G-100;
   J.segs=[{k:'walk',x0:60,x1:200,d:.6},{k:'walk',x0:200,x1:300,d:.6,pose:'bal'},{k:'hop',x0:300,x1:380,h:30,d:.5,y1:G},{k:'climb',x:380,y0:G,y1:G-50,d:1},
    {k:'mantle',x:380,y0:G-50,y1:G-100,d:.8},{k:'look',d:.8},{k:'wait',d:.4},
    {k:'custom',d:.6,path:(u,J)=>({x:398+60*u,y:G-100-10*Math.sin(PI*u),on:u>.95,mv:true,v:100}),pose:u=>({lg:[-.5,.8,.3,.4],lean:.1,stow:false})},{k:'walk',x0:458,x1:420,d:.4}];J.dur=6.2},
  world(J){}};
 const res={};
 for(const [nm,t] of [['hop u=.1',1.25],['hop top',1.45],['climb',2.2],['mantle',3.1],['look',3.9],['custom',4.9],['walk left',5.95]]){
  for(const k in D)D[k]=0;for(const k in K)K[k]=0;
  jTest('',{s:1,w:3,w2:0,shield:'std'});cut=null;window.__jforce='allk';window.__noCamp=1;
  setupStage(5,Object.assign({},routeOpts(5)[0],{goal:'clear',tall:false}));cut=null;enemies=[];clearStage();msg.l=0;P.x=WW-78;P.y=G;P.on=true;P.vy=0;
  K.d=1;frames(60,()=>menuOpen?false:undefined);K.d=0;let k=0;while(menuOpen&&k++<50){D['1']=.15;frames(1)}const w0=wv;
  frames(900,()=>cut&&cut.kind==='journey'&&cut.j.t>=t?false:undefined);const at={seg:cut&&cut.j.seg&&cut.j.seg.k,u:cut&&+cut.j.u.toFixed(2),on:P.on,jt:+P.jt.toFixed(2),jp:!!(cut&&cut.jp)};
  kd('Enter');frames(1);const a0={kind:cut&&cut.kind,jp:cut&&cut.jp||null,on:P.on,vy:P.vy,jt:+P.jt.toFixed(2),lt:P.lt,ln:P.ln,f:P.f,x:P.x,y:P.y};
  frames(300,()=>cut?undefined:false);const a1={cut:!!cut,wv,x:P.x,y:P.y,on:P.on,vy:P.vy,jt:+P.jt.toFixed(2),lt:P.lt,ln:+(P.ln||0).toFixed(3),f:P.f,wsw:+P.wsw.toFixed(2),mv:P.mv};
  frames(20);const a2={jt:+P.jt.toFixed(2),lt:P.lt,ln:+(P.ln||0).toFixed(3),f:P.f,on:P.on,y:P.y,x:P.x,wsw:+P.wsw.toFixed(2)};
  res[nm]={at,a0,a1,a2};
  rec('Enter during '+nm+': arrival starts on the ground facing right with no pose',a0.kind==='arrive'&&!a0.jp&&a0.on&&a0.vy===0&&a0.f===1&&a0.y===G&&a0.lt===0,{at,a0});
  rec('Enter during '+nm+': after arriving the hero is standing at 70 on G, no lean, no crouch, facing right, island '+(w0+1),!a1.cut&&a1.wv===w0+1&&a1.x===70&&a1.y===G&&a1.on&&a1.vy===0&&a1.lt===0&&a1.f===1&&Math.abs(a2.ln)<.02&&a2.on&&a2.y===G,{a1,a2})}
 out.data.res=res;
}catch(e){rec('threw',false,String(e.stack||e))}finish()})();
