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
/* no page errors with every weapon 0-5 and every race (with and without armour and shield), through every pose */
(function(){try{
 window.__jerr=[];const races=['human','vampire','wolfkin','goblin','sylph'];let n=0;const fails=[];
 for(let w=0;w<6;w++)for(const race of races){const o={w,race,w2:w===0?1:0,armor:(w+races.indexOf(race))%2?true:undefined,shield:w<2&&race!=='goblin'?'std':undefined};
  try{const J=jTest('ptest',o);let k=0;while(cut&&cut.kind==='journey'&&k++<2000){T+=1/60;DT=1/60;step(1/60);if(k%7===0)draw()}frames(80);n++}catch(e){fails.push(w+'/'+race+': '+(e.stack||e))}}
 rec('every weapon (0-5) and race climbs, mantles, looks and balances without an error',!fails.length&&n===30&&!window.__jerr.length&&!(window.__errs||[]).length,{n,fails:fails.slice(0,3),jerr:window.__jerr.slice(0,2)});
 /* the same through the real frame loop from a real leave, for each weapon */
 for(let w=0;w<6;w++){leaveFrom(4+w,'clear',{w});const w0=wv;frames(800,()=>cut?undefined:false);if(cut||wv!==w0+1)fails.push('leave->arrive w'+w)}
 rec('leave, journey and arrival through the frame loop for every weapon',!fails.length,fails);
}catch(e){rec('threw',false,String(e.stack||e))}finish()})();
