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
/* REVIEW: leave every island type through the real input path (walk to the exit with K.d, the camp opens, '1' picks boon and route),
   then leave walk -> journey -> arrival through the real frame loop (frame() calls draw()). Checks state after arrival. */
(function(){try{
 const ERR=[];const W0=window;
 function fresh(s){jTest('',{s:s||1});cut=null;W0.__jforce='';W0.__noCamp=0}
 function stripW(){const c0=-560,c1=Math.max(0,WW-W)+560;return Math.ceil(W+(c1-c0)*.1)+2}
 function safeFrames(n,fn){try{return frames(n,fn)}catch(e){ERR.push(String(e.stack||e));return -1}}
 const cases=[
  {n:'clear',s:5,g:'clear'},{n:'climb',s:6,g:'climb'},{n:'chase',s:5,g:'chase'},{n:'survive',s:5,g:'survive'},{n:'totems',s:5,g:'totems'},
  {n:'goblin',s:5,g:'goblin'},{n:'rest',s:5,g:'rest'},{n:'mini',s:4,mini:1},{n:'castle-next',s:NS-1,g:'clear'},
  {n:'endless',s:NS+2,g:'clear'},{n:'endless-mini-next',s:NS+4,g:'clear'},{n:'elite',s:7,g:'clear',kind:'elite'},{n:'climb-camp-on-left',s:9,g:'climb',left:1}];
 const res={};
 for(const c of cases){const r=res[c.n]={};
  fresh(1);
  let def=c.mini?routeOpts(c.s)[0]:Object.assign({},routeOpts(c.s)[0],{goal:c.g,tall:c.g==='climb',kind:c.kind||(c.g==='rest'?'rest':'normal')});
  if(c.mini&&def.goal!=='mini'){r.skip='no mini at '+c.s;continue}
  setupStage(c.s,def);
  safeFrames(400,()=>cut?undefined:false);r.arr1=!cut;
  enemies.forEach(e=>e.dead=1);enemies=[];if(!cleared)clearStage();
  /* a few mats on the ground, a chest left closed */
  if(c.g==='climb'){P.x=c.left?gs.top.x1-120:gs.top.x1-70;P.y=gs.top.y}else{P.x=WW-150;P.y=G}P.on=true;P.vy=0;
  K.d=1;let f=safeFrames(400,()=>menuOpen?false:undefined);K.d=0;r.menu=menuOpen&&pending;r.framesToMenu=f;
  let k=0;while(menuOpen&&k++<400){if(!campBusy())D['1']=.15;safeFrames(1)}
  r.menuClosed=!menuOpen;r.next=NEXT&&{goal:NEXT.goal,th:NEXT.th,name:NEXT.name};
  const w0=wv,seq=[],leaveY=new Set();let jFrames=0,stonesSeen=0,J=null,maxLeaveX=-1e9,fadeLeaveEnd=0,thBad=0,jTh=null,camJ=[],stuckF=0;
  const nf=safeFrames(2400,()=>{if(!cut)return false;if(seq[seq.length-1]!==cut.kind)seq.push(cut.kind);if(stones.length)stonesSeen++;
   if(cut.kind==='leave'){leaveY.add(Math.round(P.y*100)/100);maxLeaveX=Math.max(maxLeaveX,P.x);fadeLeaveEnd=fade}
   if(cut.kind==='journey'){jFrames++;J=cut.j;if(th!==J.th)thBad++;jTh=J.th;if(cam!==J.cx&&Math.abs(cam-J.cx)>1e-6)camJ.push([cam,J.cx])}});
  r.seq=seq.join('>');r.frames=nf;r.jFrames=jFrames;r.jdur=J&&J.dur;r.jk=J&&J.k;r.juse=J&&J.use;r.label=J&&J.label;r.jname=J&&J.name;
  r.leaveY=[...leaveY].slice(0,6);r.maxLeaveX=maxLeaveX;r.fadeLeaveEnd=fadeLeaveEnd;r.stonesSeen=stonesSeen;r.thBad=thBad;r.camJ=camJ.length;
  const at0={x:P.x,y:P.y,on:P.on,vy:P.vy,ln:+(P.ln||0).toFixed(3),lt:P.lt,mv:P.mv,hurt:P.hurt};safeFrames(60);
  const expWW=CUR.goal==='boss'?800:CUR.goal==='mini'?1000:CUR.goal==='climb'?800:(CUR.goal==='survive'||CUR.goal==='rest')?1000:1600;
  r.after={wv,w0,mode,cut:!!cut,goal:CUR.goal,cth:CUR.th,thOk:th===(TH[CUR.th]||TH.meadow),WW,expWW,stripOk:th.castle?true:(!!BGC&&!!BGC.far&&BGC.far.w===stripW()),
   x:at0.x,y:at0.y,on:at0.on,vy:at0.vy,ln:at0.ln,lt:at0.lt,mv:at0.mv,x60:P.x,hurt60:P.hurt,ln60:+(P.ln||0).toFixed(3),fade,cam:+cam.toFixed(2),camY:+camY.toFixed(2),stones:stones.length,
   run:RUN&&{s:RUN.s,st:RUN.st},jnameMatches:J?J.name===CUR.name:null,menuOpen,pending,cleared,exit};
  if(BGC&&BGC.far)r.after.far=[BGC.far.w,stripW()];
  /* the label shown must name the island we arrive on */
  const expLabel=CUR.goal==='boss'?"Count Carmine's castle":(wv>NS+1?'Endless isle '+(wv-NS-1):'Isle '+wv+' of '+(NS+1));
  r.after.labelOk=J?J.label===expLabel:null;r.after.expLabel=expLabel;
 }
 out.data.res=res;
 for(const n in res){const r=res[n];if(r.skip){rec(n+': skipped '+r.skip,true);continue}const a=r.after||{};
  rec(n+': walk to exit opens the camp and 1/1 closes it',r.menu&&r.menuClosed,{menu:r.menu,closed:r.menuClosed,f:r.framesToMenu});
  rec(n+': leave > journey > arrive in order, ends on the next island',r.seq==='leave>journey>arrive'&&a.wv===a.w0+1&&!a.cut&&a.mode==='play',{seq:r.seq,wv:a.wv,w0:a.w0,mode:a.mode});
  rec(n+': no stones at any time, th is the scene theme through the journey, cam follows J.cx',r.stonesSeen===0&&r.thBad===0&&r.camJ===0,{st:r.stonesSeen,thBad:r.thBad,camJ:r.camJ});
  rec(n+': journey length ~ J.dur',Math.abs(r.jFrames-r.jdur*60)<=3,{jFrames:r.jFrames,dur:r.jdur});
  rec(n+': after arrival th/WW/BGC are the island\'s',a.thOk&&a.WW===a.expWW&&a.stripOk,a);
  rec(n+': after arrival the hero stands at 70/80 on G, no pose, fade 0, cam 0, no stones',a.x===(a.goal==='boss'?80:70)&&a.y===G&&a.on&&a.vy===0&&Math.abs(a.ln60)<.02&&a.lt===0&&!a.mv&&a.fade===0&&Math.abs(a.cam)<.5&&a.stones===0,a);
  rec(n+': the arrival checkpoint is saved for the new island',a.run&&a.run.s===a.wv-1&&a.run.st==='a',a.run);
  rec(n+': the title card names the island we arrive on',a.labelOk!==false&&a.jnameMatches!==false,{label:r.label,exp:a.expLabel,jname:r.jname,cur:a.goal});
 }
 rec('no exceptions out of frame()',ERR.length===0,ERR.slice(0,3));
}catch(e){rec('threw',false,String(e.stack||e))}finish()})();
