/* REVIEW sheet: Enter during a climb / a mantle / a hop of a test scene; cells of the arrival that follows (fade forced 0 for the picture) */
try{SHEET.start(3,390);window.__noFast=1;let ts=1000;const fr=()=>{ts+=1000/60;frame(ts)};
 JNY.allk={init(J){J.x0=0;J.x1=1400;J.y0=-200;J.y1=H;J.gy=x=>x<400?G:G-100;
   J.segs=[{k:'walk',x0:60,x1:200,d:.6},{k:'walk',x0:200,x1:300,d:.6,pose:'bal'},{k:'hop',x0:300,x1:380,h:30,d:.5,y1:G},{k:'climb',x:380,y0:G,y1:G-50,d:1},
    {k:'mantle',x:380,y0:G-50,y1:G-100,d:.8},{k:'look',d:.8},{k:'wait',d:.4},{k:'walk',x0:398,x1:600,d:1}];J.dur=6.2},
  world(J){g.fillStyle='#6b5a4a';g.fillRect(390,G-100,1000,200)}};
 for(const [nm,t] of [['hop',1.4],['climb',2.2],['mantle',3.1]]){for(const k in D)D[k]=0;
  jTest('',{s:1,w:1,w2:3,shield:'std'});cut=null;fade=0;window.__jforce='allk';window.__noCamp=1;
  setupStage(5,Object.assign({},routeOpts(5)[0],{goal:'clear',tall:false}));cut=null;enemies=[];clearStage();msg.l=0;P.x=WW-78;P.y=G;P.on=true;
  K.d=1;let n=0;while(!menuOpen&&n++<200)fr();K.d=0;let k=0;while(menuOpen&&k++<50){D['1']=.15;fr()}
  while(!(cut&&cut.kind==='journey'&&cut.j.t>=t)&&n++<2000)fr();const f0=fade;fade=0;draw();SHEET.grab(nm+': journey at t='+cut.j.t.toFixed(2)+' (Enter now)');fade=f0;
  D.enter=.15;fr();for(let i=0;i<20;i++)fr();fade=0;draw();SHEET.grab(nm+': arriving x='+P.x.toFixed(0)+' cut='+(cut&&cut.kind));
  while(cut&&n++<3000)fr();for(let i=0;i<12;i++)fr();fade=0;draw();SHEET.grab(nm+': arrived x='+P.x+' isle '+wv)}
}catch(e){SHEET.fail(e)}
SHEET.done();
