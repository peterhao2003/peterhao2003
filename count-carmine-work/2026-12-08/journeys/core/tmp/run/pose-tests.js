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
/* poses after the review: arms within reach, smooth hands across segment changes, the weapon sheathed before the wall, a goblin's ear on a wall,
   a hand far out of reach in a custom pose, and set-up errors outside init (a ground line that gives NaN) */
(function(){try{
 window.__jerr=[];
 const FS=[2.9,-38.6],BS=[-3.9,-38.9];
 const world=(h,ln)=>{const c=Math.cos(ln),s=Math.sin(ln);return[P.x+h[0]*c-h[1]*s,P.y+h[0]*s+h[1]*c]};
 /* 1: every weapon and race through the test scene: reach, hand jumps per frame, leg jumps, and the weapon away near the wall */
 const V=[{w:0},{w:1,race:'vampire',shield:'std'},{w:2,race:'wolfkin',armor:true},{w:3,race:'sylph'},{w:4,race:'goblin'},{w:5,shield:'thr',armor:true}];
 const bad=[];let maxR=0,maxJ=0,maxL=0,nearWall=0,inHand=0,earMax=0;
 for(const v of V){const J=jTest('ptest',v);let pf=null,pb=null,pl=null,pk='';
  for(let i=0;i<700&&cut&&cut.kind==='journey';i++){T+=1/60;DT=1/60;step(1/60);if(!cut||cut.kind!=='journey')break;
   const jp=cut.jp,s=cut.j.seg,k=s.k+(s.pose?'/'+s.pose:'');
   if(s.k==='walk'&&!s.pose&&310-P.x<60){nearWall++;if(!(jp&&jp.stow!==false))inHand++}
   if(P.gob&&s.k==='climb')earMax=Math.max(earMax,P.ear||0);
   if(jp&&jp.fh){maxR=Math.max(maxR,Math.hypot(jp.fh[0]-FS[0],jp.fh[1]-FS[1]))}
   if(jp&&jp.bh){maxR=Math.max(maxR,Math.hypot(jp.bh[0]-BS[0],jp.bh[1]-BS[1]))}
   /* hands in world space, only while both frames are on the wall (climb, mantle): a jump of more than 6 px in one frame is a snap */
   const onWall=s.k==='climb'||s.k==='mantle';
   if(onWall&&jp&&jp.fh&&jp.bh){const f=world(jp.fh,jp.lean||0),b=world(jp.bh,jp.lean||0);
    if(pf&&(pk==='climb'||pk==='mantle')){const j=Math.max(Math.hypot(f[0]-pf[0],f[1]-pf[1]),Math.hypot(b[0]-pb[0],b[1]-pb[1]));if(j>maxJ)maxJ=j;if(j>6)bad.push({v:v.w,k,from:pk,u:+cut.j.u.toFixed(3),j:+j.toFixed(1)})}
    if(pl&&jp.lg){const l=Math.max(...jp.lg.map((a,q)=>Math.abs(a-pl[q])));maxL=Math.max(maxL,l)}
    pf=f;pb=b;pl=jp.lg?jp.lg.slice():null}else{pf=pb=pl=null}
   pk=s.k}}
 rec('every hand stays within reach (16.41) in every pose of the test scene, all weapons and races',maxR<=16.41,{maxR});
 rec('hands never jump more than 6 px in a frame on the wall, also from the climb into the mantle',!bad.length,{maxJ,bad:bad.slice(0,4)});
 rec('legs turn less than .35 rad in a frame on the wall (no snap into the mantle: before the fix the knees jumped 1.1 rad there; the quickest move now is the knee coming up in the mantle)',maxL<.35,{maxL});
 rec('the weapon is away in the last 60 px before the wall (no blade through the rock)',nearWall>0&&inHand===0,{nearWall,inHand});
 rec('a goblin on the wall folds its front ear (P.ear goes to 1) and it is back to 0 after the journey',earMax>.95&&(P.ear||0)===0,{earMax,ear:P.ear});
 /* 2: the sheath plays the draw backwards: jp.dw rises from 0 to 1 on the way to the wall */
 {jTest('ptest',{w:1});const dws=[];while(cut&&cut.kind==='journey'&&cut.j.seg.k==='walk'){T+=1/60;DT=1/60;step(1/60);const jp=cut.jp;dws.push(jp?(jp.stow!==false?1:jp.dw):0)}
  const mono=dws.every((d,i)=>!i||d>=dws[i-1]-1e-9);rec('sheathing on the walk to the wall goes from 0 to 1 and never back',mono&&dws[0]===0&&dws[dws.length-1]===1&&dws.some(d=>d>0&&d<1),{n:dws.length,first:dws[0],last:dws[dws.length-1]})}
 /* 3: a custom pose with a hand far out of reach is pulled back to the arm's length */
 JNY.farhand={init(J){J.x0=0;J.x1=900;J.y0=0;J.y1=H;J.gy=()=>G;J.segs=[{k:'custom',d:2,path:u=>({x:100+200*u,y:G,mv:true,v:100}),pose:()=>({fh:[60,-90],bh:[-50,0],stow:true})}];J.dur=2.2}};
 {jTest('farhand');jAt(.5);const jp=cut.jp;rec('a custom pose with a hand far out of reach is pulled back to 16.4 from the shoulder',jp&&Math.abs(Math.hypot(jp.fh[0]-FS[0],jp.fh[1]-FS[1])-16.4)<.01&&Math.abs(Math.hypot(jp.bh[0]-BS[0],jp.bh[1]-BS[1])-16.4)<.01,{fh:jp&&jp.fh,bh:jp&&jp.bh})}
 /* 4: set-up errors outside init fall back to the walk: a ground line that gives NaN, bounds that are not numbers */
 window.__jerr=[];
 JNY.nangy={init(J){J.x0=0;J.x1=900;J.y0=0;J.y1=H;J.gy=()=>NaN;J.segs=[{k:'walk',x0:40,x1:600,d:3}];J.dur=6}};
 JNY.nanx={init(J){J.x0=0;J.x1=undefined;J.y0=0;J.y1=H;J.gy=()=>G;J.segs=[{k:'walk',x0:40,x1:600,d:3}];J.dur=6}};
 for(const k of ['nangy','nanx']){const J=jTest(k);const w0=wv;frames(600,()=>cut?undefined:false);rec('a scene whose '+(k==='nangy'?'ground line gives NaN':'x1 is not a number')+' falls back to the walk and the hero arrives',J.use==='walk'&&wv===w0+1&&isFinite(P.x)&&isFinite(P.y),{use:J.use,wv,w0,x:P.x,y:P.y})}
 rec('... and each of those errors went to __jerr',window.__jerr.length===2,{n:window.__jerr.length});
 /* 5: a custom path that turns NaN half-way ends the journey (no NaN camera, no stuck game) */
 JNY.nanpath={init(J){J.x0=0;J.x1=900;J.y0=0;J.y1=H;J.gy=()=>G;J.segs=[{k:'custom',d:3,path:u=>({x:u>.5?NaN:100+300*u,y:G})}];J.dur=3.2}};
 {window.__jerr=[];jTest('nanpath');const w0=wv;frames(600,()=>cut?undefined:false);rec('a custom path that turns NaN ends the journey and the hero arrives',wv===w0+1&&!cut&&isFinite(P.x)&&isFinite(cam)&&window.__jerr.length===1,{wv,w0,x:P.x,cam,jerr:window.__jerr.length})}
 window.__jerr=[];delete JNY.farhand;delete JNY.nangy;delete JNY.nanx;delete JNY.nanpath;
}catch(e){rec('threw',false,String(e.stack||e))}finish()})();
