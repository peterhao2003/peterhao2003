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
(function(){try{const J=jTest('ptest',{w:0});let pl=null,pk='';const big=[];
 for(let i=0;i<700&&cut&&cut.kind==='journey';i++){T+=1/60;DT=1/60;step(1/60);if(!cut||cut.kind!=='journey')break;const jp=cut.jp,s=cut.j.seg;
  if((s.k==='climb'||s.k==='mantle')&&jp&&jp.lg){if(pl){const l=Math.max(...jp.lg.map((a,q)=>Math.abs(a-pl[q])));if(l>.2)big.push([s.k,+cut.j.u.toFixed(3),+l.toFixed(3),jp.lg.map(v=>+v.toFixed(2))])}pl=jp.lg.slice()}else pl=null}
 rec('legs',false,big.slice(0,12))}catch(e){rec('threw',false,String(e.stack||e))}finish()})();
