/* the leave walk as the player sees it (real fade) on a normal island and a tower summit, plus the same moments with the fade removed */
let FTS=1000;function frames(n,fn){for(let i=0;i<n;i++){FTS+=1000/60;frame(FTS);if(fn&&fn(i)===false)return i}return n}
try{SHEET.start(3,520);window.__noFast=1;
 const go=(s,goal)=>{jTest('',{s:s-1});cut=null;const def=Object.assign({},routeOpts(s)[0],{goal,tall:goal==='climb'});setupStage(s,def);cut=null;enemies=[];clearStage();msg.l=0;
  if(goal==='climb'){P.x=gs.top.x1-30;P.y=gs.top.y}else{P.x=WW-75;P.y=G}P.on=true;P.vy=0;cam=camP=clamp(P.x-W/2,0,Math.max(0,WW-W));frames(30);
  SHEET.grab(goal+': at the exit, before leaving cam='+cam.toFixed(0)+' WW='+WW);pending=true;NEXT=routeOpts(s+1)[0];menuOpen=false;closeMenu()};
 for(const [s,goal] of [[5,'clear'],[6,'climb']]){go(s,goal);let i=0;
  frames(80,()=>{if(!cut||cut.kind!=='leave')return false;i++;if(i===10||i===22||i===32){const f=fade;draw();SHEET.grab(goal+' leave f'+i+' fade='+f.toFixed(2)+' cam='+cam.toFixed(0)+' P.x='+P.x.toFixed(0));fade=0;draw();SHEET.grab('  same, fade removed');fade=f}})}
}catch(e){SHEET.fail(e)}
SHEET.done();
