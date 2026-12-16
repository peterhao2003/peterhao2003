/* REVIEW sheet: the end of the leave walk, driven by the real frame() (camera, fade); each cell is redrawn with fade 0 so the hero is visible */
try{SHEET.start(3,390);window.__noFast=1;let ts=1000;const fr=()=>{ts+=1000/60;frame(ts)};
 const run=(setup,label)=>{for(const k in D)D[k]=0;jTest('',{s:1});cut=null;fade=0;window.__jforce='';window.__noCamp=1;setup();K.d=1;let n=0;
  while(!menuOpen&&n++<200)fr();K.d=0;let k=0;while(menuOpen&&k++<50){D['1']=.15;fr()}
  const shots=[.3,.7,.95];k=0;
  while(cut&&cut.kind==='leave'&&n++<2000){fr();if(cut&&cut.kind==='leave'&&k<shots.length&&fade>=shots[k]){const f=fade;fade=0;draw();SHEET.grab(label+' fade '+f.toFixed(2)+' x='+P.x.toFixed(0)+' y='+P.y.toFixed(0)+' WW='+WW);fade=f;k++}}};
 run(()=>{setupStage(5,Object.assign({},routeOpts(5)[0],{goal:'clear',tall:false}));cut=null;enemies=[];clearStage();msg.l=0;P.x=WW-110;P.y=G;P.on=true;cam=WW-W},'island');
 run(()=>{setupStage(5,Object.assign({},routeOpts(5)[0],{goal:'clear',tall:false}));cut=null;enemies=[];clearStage();msg.l=0;const pl=mkPlat({x:WW-220,y:G-110,w:215});PL.push(pl);dirty=true;P.x=WW-150;P.y=pl.y;P.on=true;cam=WW-W},'ledge');
 run(()=>{setupStage(6,Object.assign({},routeOpts(6)[0],{goal:'climb',tall:true}));cut=null;enemies=[];clearStage();msg.l=0;P.x=gs.top.x1-60;P.y=gs.top.y;P.on=true;camY=Math.min(0,P.y-270)},'summit');
}catch(e){SHEET.fail(e)}
SHEET.done();
