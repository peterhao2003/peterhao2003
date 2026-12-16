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
/* a test-only scene: a rock wall to climb (face at x=310), a lip at T1, a look and a balancing walk on top. Used by the pose sheets and tests */
const PT1=G-170;
JNY.ptest={init(J){J.x0=0;J.x1=1000;J.y0=-300;J.y1=H;J.gy=x=>x<310?G:PT1;
  J.segs=[{k:'walk',x0:120,x1:300,d:1},{k:'climb',x:300,y0:G,y1:PT1+50,d:2.6},{k:'mantle',x:300,y0:PT1+50,y1:PT1,d:1.2},{k:'look',d:1.3},{k:'walk',x0:318,x1:520,d:1.5,pose:'bal'}];J.dur=7.6},
 world(J){g.fillStyle='#4a3a30';g.fillRect(310,PT1,600,H-PT1+40);g.fillStyle='#6a5444';g.fillRect(310,PT1,600,6);g.fillStyle='#3c6a3a';g.fillRect(310,PT1-3,600,4);
  g.strokeStyle='rgba(0,0,0,.35)';g.lineWidth=1;for(let y=PT1+20;y<G;y+=17){g.beginPath();g.moveTo(310,y);g.lineTo(330,y+3);g.stroke()}
  g.fillStyle='#2f6a34';g.fillRect(0,G,310,80);g.strokeStyle='#ff3a3a';g.lineWidth=.6;g.beginPath();g.moveTo(310,PT1-60);g.lineTo(310,G+10);g.stroke();g.strokeStyle=OL;g.lineWidth=1.3}};
/* draws the world and the hero k times bigger around the hero into a sheet cell */
function zoomCell(J,label,k){const cw=SHEET.cw,ch=Math.round(cw*9/16),c=document.createElement('canvas');c.width=cw;c.height=ch;const x=c.getContext('2d'),og=g;g=x;
 try{x.fillStyle='#9cc8ec';x.fillRect(0,0,cw,ch);x.setTransform(k,0,0,k,cw/2-(P.x+4)*k,ch*.5-(P.y-28)*k);JNY.ptest.world(J);drawP()}catch(e){SHEET.fail(e)}finally{g=og}
 SHEET.cells.push({c,label})}
JNY.demo={
 init(J){const r=RNG(J.seed);
  J.x0=0;J.x1=1600;J.y0=-260;J.y1=H;                      /* camera bounds (world px) */
  J.gy=x=>x<700?G:G-160;                                  /* the walking line: ground below, cliff top above */
  J.segs=[{k:'walk',x0:60,x1:690,d:2.4},                  /* to the foot of the wall (face at x+10 = 700) */
   {k:'climb',x:690,y0:G,y1:G-160+50,d:1.6},               /* up to where the hands reach the lip */
   {k:'mantle',x:690,y0:G-160+50,y1:G-160,d:1},            /* over the lip: ends standing at 708, G-160 */
   {k:'look',d:1},                                         /* shade the eyes where the mantle ended */
   {k:'walk',x0:708,x1:900,d:1,pose:'bal'}];
  J.dur=7.1;J.demo={birds:[0,1,2].map(i=>({x:200+i*300,y:80+r()*60}))}},
 world(J){
  const c=J.cv.cliff||(J.cv.cliff=demo_cliff(J));blit(c,700,G-160);   /* cached picture, rebuilt by the engine's J.cv reset when S changes */
  g.fillStyle=J.th.gr[1];g.fillRect(J.x0,G,700,H-G);
  g.strokeStyle=OL;g.lineWidth=1.3;for(const b of J.demo.birds){const x=b.x+J.t*40,f=Math.sin(J.t*8+b.x)*4;g.beginPath();g.moveTo(x-6,b.y-f);g.lineTo(x,b.y);g.lineTo(x+6,b.y-f);g.stroke()}},
 step(J,dt){if(J.seg.k==='climb'&&hsh(Math.floor(J.t*6),9)<dt*6)J.parts.push({x:P.x+8,y:P.y,vx:20,vy:0,gy:600,l:1.2,m:1.2,c:J.th.dirt[1],s:3,k:'pebble'})}};
function demo_cliff(J){const p=mkCv(900,H-(G-160));onto(p[1],()=>{g.fillStyle=lg(0,0,0,200,J.th.dirt[0],J.th.dirt[1]);g.fillRect(0,0,900,H);g.fillStyle=J.th.gr[1];g.fillRect(0,-2,900,8)});return p[0]}
/* robustness: a scene that throws, a scene that is missing, a change of screen scale mid-journey, every theme and kind name */
(function(){try{
 window.__jerr=[];
 JNY.badinit={init(J){throw new Error('boom in init')}};
 let J=jTest('badinit');rec('a scene whose init throws falls back to the walk',J.use==='walk'&&J.sc===JNY.walk&&window.__jerr.length===1&&J.segs.length>0,{use:J.use,jerr:window.__jerr.length});
 frames(30);rec('... and keeps running',cut&&cut.kind==='journey'&&cut.j.t>.4,{kind:cut&&cut.kind});
 JNY.baddraw={init(J){JNY.walk.init(J)},world(J){if(J.t>1)throw new Error('boom in world')}};
 jTest('baddraw');const w0=wv;frames(120);rec('a scene that throws while drawing ends the journey, the game goes on',(!cut||cut.kind==='arrive')&&wv===w0+1&&window.__jerr.length===2,{kind:cut&&cut.kind,jerr:window.__jerr.length});
 JNY.badstep={init(J){JNY.walk.init(J)},step(J){if(J.t>.5)throw new Error('boom in step')}};
 jTest('badstep');const w1=wv;frames(60);rec('a scene that throws in step ends the journey too',(!cut||cut.kind==='arrive')&&wv===w1+1&&window.__jerr.length===3,{kind:cut&&cut.kind});
 J=jTest('nosuchkind');rec('a missing kind uses the walk fallback',J.k==='nosuchkind'&&J.use==='walk',{k:J.k,use:J.use});
 window.__jerr=[];
 {const J=jTest('demo');const w0=wv;frames(600,()=>cut?undefined:false);rec('the skeleton scene from JOURNEY-API.md runs to the next island',J.use==='demo'&&wv===w0+1&&!window.__jerr.length,{use:J.use,jerr:window.__jerr})}
 /* screen scale: the scene's cached pictures are rebuilt */
 J=jTest('');jAt(1);draw();const c0=J.cv.walk;J.S=-1;draw();rec('a new screen scale empties J.cv and the scene rebuilds its pictures',J.S===S&&J.cv.walk&&J.cv.walk!==c0,{S:J.S});
 /* every theme with every kind name (missing kinds fall back), drawn at a few moments */
 const kinds=['walk','bridge','climb','trail','cave','stairs','ridge','ruins','falls'],ths=Object.keys(TH).filter(k=>k!=='castle');let n=0,fails=[];
 for(const th0 of ths)for(const k of kinds){try{jTest(k,{th:th0});for(const t of [.5,3]){jAt(t);draw()}dirty=true;draw();n++}catch(e){fails.push(th0+'/'+k+': '+e)}}
 rec('every theme with every kind runs and draws (also after a resize marks the caches dirty)',!fails.length&&n===ths.length*kinds.length&&!window.__jerr.length,{n,fails:fails.slice(0,3),jerr:window.__jerr.slice(0,2)});
}catch(e){rec('threw',false,String(e.stack||e))}finish()})();
