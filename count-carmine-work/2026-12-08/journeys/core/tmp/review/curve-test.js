/* review scene: walk, hop up onto a block, hop down, climb a wall (face at x=310), mantle, look, wait (weapon drawn back), balance walk, walk (weapon drawn back) */
const RT1=G-170;
const RVT={walk:[0,1],hopU:[1,.5],hopD:[1.5,.5],walk2:[2,.2],climb:[2.2,2.6],mantle:[4.8,1.2],look:[6,1.3],wait:[7.3,.8],bal:[8.1,1.2],walk3:[9.3,1]};
JNY.rv={init(J){J.x0=0;J.x1=1000;J.y0=-300;J.y1=H;J.gy=x=>x>=310?RT1:(x>=225&&x<=265?G-30:G);
  J.segs=[{k:'walk',x0:60,x1:200,d:1},{k:'hop',x0:200,x1:245,y1:G-30,h:30,d:.5},{k:'hop',x0:245,x1:292,y0:G-30,y1:G,h:20,d:.5},{k:'walk',x0:292,x1:300,d:.2},
   {k:'climb',x:300,y0:G,y1:RT1+50,d:2.6},{k:'mantle',x:300,y0:RT1+50,y1:RT1,d:1.2},{k:'look',d:1.3},{k:'wait',d:.8},{k:'walk',x0:318,x1:420,d:1.2,pose:'bal'},{k:'walk',x0:420,x1:560,d:1}];J.dur=10.3},
 world(J){g.fillStyle='#4a3a30';g.fillRect(310,RT1,600,H-RT1+40);g.fillStyle='#6a5444';g.fillRect(310,RT1,600,6);g.fillStyle='#3c6a3a';g.fillRect(310,RT1-3,600,4);
  g.fillStyle='#5a4a40';g.fillRect(225,G-30,40,30);
  g.fillStyle='#2f6a34';g.fillRect(0,G,310,80);g.strokeStyle='#ff3a3a';g.lineWidth=.5;g.beginPath();g.moveTo(310,RT1-60);g.lineTo(310,G+10);g.moveTo(240,RT1);g.lineTo(600,RT1);g.stroke();g.strokeStyle=OL;g.lineWidth=1.3}};
/* set the journey to exactly time t (pose only) */
function rvAt(t){let J=jAt(Math.max(0,t-1/60));if(!J)return null;J.t=t;jHero(J,0);return J}
function rvCell(label,k,dy){const cw=SHEET.cw,ch=Math.round(cw*9/16),c=document.createElement('canvas');c.width=cw;c.height=ch;const x=c.getContext('2d'),og=g;g=x;
 try{x.fillStyle='#9cc8ec';x.fillRect(0,0,cw,ch);x.setTransform(k,0,0,k,cw/2-(P.x+4)*k,ch*.5-(P.y-(dy||30))*k);JNY.rv.world(cut.j);drawP()}catch(e){SHEET.fail(e)}finally{g=og}
 SHEET.cells.push({c,label})}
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
