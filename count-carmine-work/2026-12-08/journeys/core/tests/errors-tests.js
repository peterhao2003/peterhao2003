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
