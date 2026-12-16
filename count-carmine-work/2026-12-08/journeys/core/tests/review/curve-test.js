/* reach curves through one mantle and two climb steps, and how deep feet/knees sit inside the rock corner during the mantle */
(function(){const out={steps:[],data:{}};const rec=(n,ok,info)=>out.steps.push({name:n,ok:!!ok,info:ok?undefined:info});
function finish(){out.errors=(window.__errs||[]).concat((window.__jerr||[]).map(e=>'jerr '+e));const p=document.createElement('pre');p.id='__t';p.textContent='B64['+btoa(unescape(encodeURIComponent(JSON.stringify(out))))+']';document.body.appendChild(p)}
window.requestAnimationFrame=()=>0;
try{const FS=[2.9,-38.6],BS=[-3.9,-38.9],r=(a,s)=>+Math.hypot(a[0]-s[0],a[1]-s[1]).toFixed(1);
 const s={x:300,y0:250,y1:200};const m=[];for(let u=0;u<=1.0001;u+=.05){const q=jMantle(s,u);m.push([+u.toFixed(2),r(q.jp.fh,FS),r(q.jp.bh,BS),'feet',+(q.x-300).toFixed(1),+(q.y-200).toFixed(1)])}
 out.data.mantle_u_front_back_feetDx_feetDyBelowLip=m;
 const c={x:300,y0:370,y1:250};const n=Math.round(120/13),cl=[];for(let i=2;i<4;i++)for(let h=0;h<1;h+=.125){const u=(i+h)/n,q=jClimb(c,u);cl.push([i,h,'F',q.jp.fh.map(v=>+v.toFixed(1)),r(q.jp.fh,FS),'B',q.jp.bh.map(v=>+v.toFixed(1)),r(q.jp.bh,BS)])}
 out.data.climb_step_h_front_back=cl;
 const bad=m.filter(q=>q[1]>16.65||q[2]>16.65);rec('mantle: arms never longer than 16.6 ('+bad.length+' of '+m.length+' samples over)',!bad.length,bad);
}catch(e){rec('threw',false,String(e.stack||e))}finish()})();
