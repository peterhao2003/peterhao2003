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
/* REVIEW: scene errors outside the hooks the builder covered (gy, segs, custom path at u=1 are used by startJourney outside any try),
   a leaked clip after a draw error, leaving from a ledge at the right edge, and a canvas tap during a journey. */
(function(){try{
 function clr(){for(const k in D)D[k]=0;for(const k in K)K[k]=0}
 /* a cleared island with the leave walk just started toward a forced kind */
 function startLeave(kind){clr();jTest('',{s:1});cut=null;window.__jforce=kind;window.__noCamp=1;window.__jerr=[];
  const def=Object.assign({},routeOpts(5)[0],{goal:'clear',tall:false});setupStage(5,def);cut=null;enemies=[];clearStage();msg.l=0;
  P.x=WW-78;P.y=G;P.on=true;P.vy=0;K.d=1;frames(60,()=>menuOpen?false:undefined);K.d=0;let k=0;while(menuOpen&&k++<50){D['1']=.15;frames(1)}return wv}
 const base={x0:0,x1:1200,y0:0,y1:H};
 const bad={
  gy_throws:{init(J){Object.assign(J,base);J.gy=x=>{if(x>100)throw new Error('gy boom');return G};J.segs=[{k:'walk',x0:40,x1:600,d:3}];J.dur=6},world(J){}},
  seg_null:{init(J){Object.assign(J,base);J.gy=()=>G;J.segs=[{k:'walk',x0:40,x1:600,d:3},null];J.dur=6},world(J){}},
  path_throws_at_end:{init(J){Object.assign(J,base);J.gy=()=>G;J.segs=[{k:'custom',d:3,path:(u,J)=>{if(u>=1)throw new Error('path boom');return{x:40+500*u,y:G}}}];J.dur=6},world(J){}},
  gy_uses_cache:{init(J){Object.assign(J,base);J.segs=[{k:'walk',x0:40,x1:600,d:3}];J.gy=x=>G-J.cv.hill[Math.floor(x/10)];J.dur=6},   /* gy reads a table that world() builds later */
   world(J){if(!J.cv.hill){J.cv.hill=[];for(let i=0;i<200;i++)J.cv.hill.push(10*Math.sin(i*.1))}}}};
 for(const k in bad){JNY[k]=bad[k];const w0=startLeave(k);let thrown=null,n=0;
  try{n=frames(900,()=>cut?undefined:false)}catch(e){thrown=String(e.message||e)}
  const st={thrown,cut:cut&&cut.kind,jt:cut&&cut.j&&cut.j.t,wv,w0,jerr:(window.__jerr||[]).length};
  /* would the game carry on if the loop kept calling frame()? (the real loop does not: an exception skips sched()) */
  let thrown2=null;if(cut)try{frames(900,()=>cut?undefined:false)}catch(e){thrown2=String(e.message||e)}
  st.thrown2=thrown2;st.cut2=cut&&cut.kind;st.wv2=wv;
  rec('scene '+k+': no exception escapes frame(), the hero reaches the next island',!thrown&&!cut&&wv===w0+1,st);
  delete JNY[k]}
 /* a scene that throws while drawing inside two nested save+clip: the clip must not stay on the main canvas */
 JNY.clipthrow={init(J){Object.assign(J,base);J.gy=()=>G;J.segs=[{k:'walk',x0:40,x1:600,d:3}];J.dur=6},
  world(J){if(J.t>1){g.save();g.beginPath();g.rect(J.cx,J.cy,120,90);g.clip();g.save();g.beginPath();g.rect(J.cx,J.cy,60,60);g.clip();throw new Error('draw boom')}}};
 {const w0=startLeave('clipthrow');frames(900,()=>cut?undefined:false);frames(30);draw();
  g.save();g.setTransform(1,0,0,1,0,0);g.fillStyle='#ff00ff';g.fillRect(0,0,cv.width,cv.height);g.restore();
  const px=g.getImageData(cv.width-6,cv.height-6,1,1).data,mid=g.getImageData(Math.floor(cv.width/2),Math.floor(cv.height/2),1,1).data;
  const ok=px[0]===255&&px[1]===0&&px[2]===255&&mid[0]===255&&mid[2]===255;
  rec('after a scene throws inside nested save+clip, the main canvas is not left clipped',ok&&wv===w0+1&&!cut,{corner:[...px],mid:[...mid],wv,w0,cut:!!cut});
  /* repair for the rest of this test page */ try{if(g.reset)g.reset()}catch(e){};g.setTransform(S,0,0,S,0,0);
  delete JNY.clipthrow}
 /* leaving from a ledge at the right edge: a hop down to the ground, then the walk off the edge */
 {clr();jTest('',{s:1});cut=null;window.__jforce='';window.__noCamp=1;const def=Object.assign({},routeOpts(5)[0],{goal:'clear',tall:false});setupStage(5,def);cut=null;enemies=[];clearStage();msg.l=0;
  const pl=mkPlat({x:WW-220,y:G-110,w:215});PL.push(pl);P.x=WW-150;P.y=pl.y;P.on=true;P.vy=0;frames(3);const onPl=P.on&&Math.abs(P.y-pl.y)<1;
  K.d=1;frames(120,()=>menuOpen?false:undefined);K.d=0;const trig={x:P.x,y:P.y,menu:menuOpen};let k=0;while(menuOpen&&k++<50){D['1']=.15;frames(1)}
  const path=[];let maxX=-1e9,belowG=0;frames(600,()=>{if(!cut||cut.kind!=='leave')return false;path.push([+P.x.toFixed(1),+P.y.toFixed(1)]);maxX=Math.max(maxX,P.x);if(P.y>G+.01)belowG=1});
  const last=path[path.length-1]||[0,0];
  rec('leaving from a ledge at the right edge: hops down, walks on the ground, never past WW+10',onPl&&trig.menu&&trig.y<G-5&&!belowG&&maxX<=WW+10&&Math.abs(last[1]-G)<.01&&cut&&cut.kind==='journey',
   {onPl,trig,maxX,WW,belowG,n:path.length,first:path[0],last,kind:cut&&cut.kind});
  frames(900,()=>cut?undefined:false)}
 /* a tap on the canvas (touch screens have no Enter key) during a journey */
 {startLeave('');frames(200,()=>cut&&cut.kind==='journey'&&cut.j.t>1?false:undefined);const t0=cut.j.t;
  cv.dispatchEvent(new PointerEvent('pointerdown',{bubbles:true}));frames(2);
  const padEnter=[...document.querySelectorAll('#pad button')].some(b=>b.dataset.k==='enter');
  rec('touch: a tap on the canvas (or a pad button) can skip the journey',!(cut&&cut.kind==='journey')||padEnter,{kindAfterTap:cut&&cut.kind,t0,padEnter,pad:[...document.querySelectorAll('#pad button')].map(b=>b.dataset.k).join(',')});
  frames(900,()=>cut?undefined:false)}
}catch(e){rec('threw',false,String(e.stack||e))}finish()})();
