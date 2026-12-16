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
/* core journey tests: segment kinds, leave walks, Enter, castle, endless isles, arrival, camera, the hero after arriving. Needs lib.js and pose-scene.js first (run-all.sh) */
(function(){try{
 const near=(a,b,e)=>Math.abs(a-b)<=(e||.01);
 /* ---- every segment kind, in one test scene ---- */
 JNY.allk={init(J){J.x0=0;J.x1=1400;J.y0=-200;J.y1=H;J.gy=x=>x<400?G:G-100;
   J.segs=[{k:'walk',x0:60,x1:200,d:.6},{k:'walk',x0:200,x1:300,d:.6,pose:'bal'},{k:'hop',x0:300,x1:380,h:30,d:.5,y1:G},{k:'climb',x:380,y0:G,y1:G-50,d:1},
    {k:'mantle',x:380,y0:G-50,y1:G-100,d:.8},{k:'look',d:.8},{k:'wait',d:.4},
    {k:'custom',d:.6,path:(u,J)=>({x:398+60*u,y:G-100-10*Math.sin(PI*u),on:u>.95,mv:true,v:100}),pose:u=>({lg:[-.5,.8,.3,.4],lean:.1,stow:false})},{k:'walk',x0:458,x1:420,d:.4}];J.dur=6.2},
  world(J){}};
 const J=jTest('allk',{w:1,w2:0});const seen={},bad=[];let pSi=-1,lastCY=null,hopTop=0,landLt=0,climbX=1,mantleEnd=null,lookHand=null,waitOk=1,custOk=1,wswAfterStow=0,gripStill=1,prevGrip=null,leftOk=0;
 while(cut&&cut.kind==='journey'){if(pSi===2&&J.si===3&&landLt===0)landLt=P.lt>0?1:-1;pSi=J.si;const s=J.seg,k=s.k+(typeof s.pose==='string'?'.'+s.pose:''),u=J.u;seen[k]=1;
  if(s.k==='walk'&&!near(P.y,J.gy(P.x),.001))bad.push('walk y '+P.x+' '+P.y);
  if(s.k==='walk'&&(!P.on||(!P.mv&&u<1)))bad.push('walk on/mv');
  if(s.k==='walk'&&s.pose==='bal'&&!(cut.jp&&cut.jp.stow&&cut.jp.fh&&cut.jp.bh&&cut.jp.fh[0]>9&&cut.jp.bh[0]<-9))bad.push('bal pose');
  if(s.k==='walk'&&s.x1<s.x0&&u>0&&u<1&&P.f===-1)leftOk=1;
  if(s.k==='hop'){hopTop=Math.max(hopTop,G-P.y);if(u>0&&u<1&&P.on)bad.push('hop on ground mid-air')}
  if(s.k==='climb'){if(P.on||P.x!==380||!cut.jp||!cut.jp.lg||!cut.jp.stow)climbX=0;if(lastCY!==null&&P.y>lastCY+1e-6)bad.push('climb went down');lastCY=P.y;
   /* the gripping hand stays on the rock: its world y does not move within a half-cycle */
   const n=Math.max(1,Math.round(50/13)),i=Math.min(n-1,Math.floor(u*n)),fr=i%2===0,hand=fr?cut.jp.fh:cut.jp.bh,wy=P.y+hand[1],key=i;
   if(prevGrip&&prevGrip.key===key&&Math.abs(prevGrip.wy-wy)>.01)gripStill=0;prevGrip={key,wy};
   if(hand[0]<9.5||hand[0]>11)bad.push('grip hand off the rock x='+hand[0])}
  if(s.k==='mantle'&&P.x>s.x+10&&P.y>s.y1+1)bad.push('mantle feet inside the rock at u='+u.toFixed(2));
  if(s.k==='look'&&!mantleEnd)mantleEnd={x:P.x,y:P.y};
  if(s.k==='look'&&u>.4&&u<.6)lookHand=cut.jp&&cut.jp.fh.slice();
  if(s.k==='wait'){if(cut.jp||!P.on||P.mv)waitOk=0;if(u>.1&&u<.9&&!(P.wsw>0||wswAfterStow))wswAfterStow=-1;else if(P.wsw>0)wswAfterStow=1}
  if(s.k==='custom'&&u>.1&&u<.9){if(!near(P.x,398+60*u,.6)||!cut.jp||cut.jp.stow!==false||P.on)custOk=0}
  T+=1/60;DT=1/60;step(1/60);if(J.t>1&&J.t<1.1)draw()}
 rec('every segment kind is played',['walk','walk.bal','hop','climb','mantle','look','wait','custom'].every(k=>seen[k]),seen);
 rec('walk follows J.gy, balancing walk holds the arms out, the mantle never puts the feet inside the rock',bad.length===0,bad.slice(0,6));
 rec('hop arcs about h above the line and lands with a crouch',hopTop>25&&hopTop<36&&landLt===1,{hopTop,landLt});
 rec('climb: off the ground, hips fixed at x, only going up, weapon stowed',climbX===1,{climbX});
 rec('climb: the gripping hand stays put on the rock',gripStill===1,{gripStill});
 rec('mantle ends standing at x+18 on y1 (where the look stands)',mantleEnd&&near(mantleEnd.x,398,.01)&&near(mantleEnd.y,G-100,.01),mantleEnd);
 rec('look: the front hand is up at the brow',lookHand&&lookHand[1]<-48&&lookHand[1]>-54&&lookHand[0]>6&&lookHand[0]<10,lookHand);
 rec('wait: standing, no pose, the weapon is drawn again after a stowed pose',waitOk===1&&wswAfterStow===1,{waitOk,wswAfterStow});
 rec('custom: path and pose are used (stow:false keeps the weapon in hand)',custOk===1,{custOk});
 rec('walking left faces left',leftOk===1,{leftOk});
 /* ---- leave walk and fade on a normal island ---- */
 leaveFrom(5,'clear');const ww=WW;let st={maxX:0,offY:0,stones:0,fadeAtEnd:0,kinds:{}};
 frames(400,()=>{if(!cut)return false;st.kinds[cut.kind]=1;if(cut.kind==='leave'){st.maxX=Math.max(st.maxX,P.x);if(Math.abs(P.y-G)>.01)st.offY=1;if(stones.length)st.stones=1;st.fadeAtEnd=fade}else return false});
 rec('leave (island): no stones, the hero walks on the ground to the right edge and the screen fades',!st.stones&&!st.offY&&st.maxX>ww-20&&st.maxX<=ww+10&&st.fadeAtEnd>.9,st);
 rec('leave (island) leads into the journey',cut&&cut.kind==='journey',{kind:cut&&cut.kind});
 /* ---- leave on a tower summit ---- */
 leaveFrom(6,'climb');const top=Object.assign({},gs.top);st={maxX:0,offY:0,fadeAtEnd:0,n:0};
 frames(400,()=>{if(!cut||cut.kind!=='leave')return false;st.n++;st.maxX=Math.max(st.maxX,P.x);if(Math.abs(P.y-top.y)>.01)st.offY=1;st.fadeAtEnd=fade});
 rec('leave (tower summit): the hero walks along the summit ledge, never off it, and the screen fades',!st.offY&&st.maxX<=top.x1&&st.fadeAtEnd>.9&&st.n>30,Object.assign(st,{x1:top.x1}));
 rec('leave (tower) leads into the journey',cut&&cut.kind==='journey',{kind:cut&&cut.kind});
 /* ---- Enter skips at once ---- */
 {jTest('',{s:5});const w0=wv;frames(30);D.enter=1;frames(1);rec('Enter skips the journey at once (one press, one stage: now arriving)',cut&&cut.kind==='arrive'&&wv===w0+1,{kind:cut&&cut.kind,wv,w0});
  frames(200,()=>cut?undefined:false);rec('the arrival then plays to the end',!cut&&mode==='play',{cut:!!cut})}
 {leaveFrom(5,'clear');frames(5);const w0=wv;D.enter=1;frames(1);rec('Enter during the leave walk goes straight to the next island',cut&&cut.kind==='arrive'&&wv===w0+1,{kind:cut&&cut.kind})}
 /* ---- the castle ---- */
 {const J=jTest('',{s:NS-1});rec("the castle journey is 'stairs' (falls back to walk until that scene exists)",J.k==='stairs'&&J.use===(JNY.stairs?'stairs':'walk')&&J.boss&&!th.castle&&J.label==="Count Carmine's castle",{k:J.k,use:J.use,label:J.label,castle:!!th.castle});
  frames(500,()=>cut?undefined:false);rec('after the castle journey the hero is in the castle hall',!cut&&CUR.goal==='boss'&&!!th.castle&&P.x===80&&P.y===G,{goal:CUR.goal,castle:!!th.castle,x:P.x})}
 /* ---- endless isles ---- */
 {const J=jTest('',{s:NS+1});const ok=J.label==='Endless isle 2'&&(JKIND[J.def.th]||['trail','bridge']).includes(J.k);
  rec('endless isle: label "Endless isle 2" and a kind from its theme',ok,{label:J.label,k:J.k,th:J.def.th});
  frames(500,()=>cut?undefined:false);rec('endless isle journey arrives on endless isle 2',!cut&&wv===NS+3&&mode==='play',{wv})}
 /* ---- kind choice: from the table, deterministic, never twice in a row ---- */
 {window.__jforce='';const res=[];let rep=0,outT=0,det=1;
  for(const key of Object.keys(JKIND)){jLast='';let prev='';for(let w=2;w<30;w++){wv=w;const l0=jLast,k=jKind({th:key,goal:'clear'});jLast=l0;const k2=jKind({th:key,goal:'clear'});if(k!==k2)det=0;jLast=k;
    if(!JKIND[key].includes(k))outT++;if(k===prev&&JKIND[key].length>1)rep++;prev=k}}
  wv=5;const kb=jKind({th:'castle',goal:'boss'});
  rec('kinds come from the theme table, the same island gives the same kind, never the same kind twice in a row, the castle is stairs',!rep&&!outT&&det&&kb==='stairs',{rep,outT,det,kb})}
 /* ---- arrival: from the left edge, camera at the island's left end, the hero left sane ---- */
 {jTest('',{s:5,w:3,w2:0,shield:'std'});frames(2);rec('frame loop leaves the camera to the journey',cam===cut.j.cx,{cam,cx:cut.j.cx});
  let a={first:null,xs:[],camMax:0,camMin:0,offY:0};
  frames(600,()=>{if(!cut)return false;if(cut.kind==='arrive'){if(a.first===null)a.first=P.x;a.xs.push(P.x);a.camMax=Math.max(a.camMax,cam);a.camMin=Math.min(a.camMin,cam);if(Math.abs(P.y-G)>.01)a.offY=1}});
  const inc=a.xs.every((x,i)=>!i||x>=a.xs[i-1]);
  rec('arrival: the hero walks in from the left edge on the ground',a.first!==null&&a.first<0&&a.first>=-40&&inc&&!a.offY&&a.xs.length>15,{first:a.first,n:a.xs.length,inc,offY:a.offY});
  rec('arrival: the camera stays at the island\'s left end',a.camMax<=.5&&a.camMin>=-.01,{camMax:a.camMax,camMin:a.camMin});
  frames(20);
  rec('after arriving: on the ground, still, no pose left, weapon drawn',!cut&&P.on&&P.y===G&&P.x===70&&P.vy===0&&!P.mv&&P.lt===0&&Math.abs(P.ln||0)<.02&&P.wsw<=0&&P.w===3&&stones.length===0&&mode==='play',{cut:!!cut,on:P.on,y:P.y,x:P.x,vy:P.vy,lt:P.lt,ln:P.ln,wsw:P.wsw,w:P.w});
  /* and the game plays on: the hero can move */
  const x0=P.x;K.d=1;frames(30);K.d=0;rec('the hero walks normally after arriving',P.x>x0+20&&P.on,{x0,x:P.x})}
 /* ---- segments shorter or longer than J.dur ---- */
 {JNY.shortk={init(J){J.x0=0;J.x1=900;J.y0=0;J.y1=H;J.gy=()=>G;J.segs=[{k:'walk',x0:100,x1:200,d:1}];J.dur=2}};const J=jTest('shortk');jAt(1.5);
  rec('after the last segment the hero holds its end',J.t>1.4&&P.x===200&&P.on,{x:P.x,t:J.t});
  JNY.longk={init(J){J.x0=0;J.x1=900;J.y0=0;J.y1=H;J.gy=()=>G;J.segs=[{k:'walk',x0:100,x1:800,d:20}];J.dur=3}};const J2=jTest('longk');const w0=wv;let n=0;while(cut&&cut.kind==='journey'&&n++<1000){step(1/60)}
  rec('the journey ends at J.dur even if the segments run longer',n>170&&n<=182&&wv===w0+1,{n})}
 /* ---- timing: a journey frame against a normal frame ---- */
 {jTest('',{s:5});jAt(1);draw();let t0=performance.now();for(let i=0;i<40;i++){T+=1/60;draw();g.getImageData(0,0,1,1)}const tj=(performance.now()-t0)/40;
  cut=null;setupStage(6);cut=null;draw();t0=performance.now();for(let i=0;i<40;i++){T+=1/60;draw();g.getImageData(0,0,1,1)}const tn=(performance.now()-t0)/40;out.data.ms={journey:+tj.toFixed(2),island:+tn.toFixed(2)};
  rec('a journey frame costs about as much as a normal frame',tj<tn*2.5+2,out.data.ms)}
}catch(e){rec('threw',false,String(e.stack||e))}finish()})();
