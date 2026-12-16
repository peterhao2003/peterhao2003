(function(){try{const J=jTest('ptest',{w:0});let pl=null,pk='';const big=[];
 for(let i=0;i<700&&cut&&cut.kind==='journey';i++){T+=1/60;DT=1/60;step(1/60);if(!cut||cut.kind!=='journey')break;const jp=cut.jp,s=cut.j.seg;
  if((s.k==='climb'||s.k==='mantle')&&jp&&jp.lg){if(pl){const l=Math.max(...jp.lg.map((a,q)=>Math.abs(a-pl[q])));if(l>.2)big.push([s.k,+cut.j.u.toFixed(3),+l.toFixed(3),jp.lg.map(v=>+v.toFixed(2))])}pl=jp.lg.slice()}else pl=null}
 rec('legs',false,big.slice(0,12))}catch(e){rec('threw',false,String(e.stack||e))}finish()})();
