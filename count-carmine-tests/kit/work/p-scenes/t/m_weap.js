/* measure: for each weapon as weapon2 draws it at angle 0, the lowest drawn point below the grip line at every 4th x (for the rest pose of a dropped weapon) */
(function(){const out={steps:[],data:{}};function finish(){const p=document.createElement('pre');p.id='__t';p.textContent='B64['+btoa(unescape(encodeURIComponent(JSON.stringify(out))))+']';document.body.appendChild(p)}
try{window.requestAnimationFrame=()=>0;window.__noCamp=1;localStorage.clear();readSave(1);cleanSave();startPlay();
 for(const w of [0,1,2,4,5,6]){const cv=document.createElement('canvas');cv.width=200;cv.height=100;const x=cv.getContext('2d'),g0=g;g=x;
  try{x.setTransform(1,0,0,1,40,50);weapon2(0,0,0,w,0,2,0)}finally{g=g0}
  const d=x.getImageData(0,0,200,100).data,r=[];let best=[-99,-99];
  for(let X=0;X<200;X++){let lo=-1;for(let Y=99;Y>=0;Y--)if(d[(Y*200+X)*4+3]>60){lo=Y;break}if(lo>=0){const p=[X-40,lo-50];r.push(p);if(p[1]>best[1])best=p}}
  /* the rest angle: the line under the drawing touching it at two points (lower hull), the one with the smallest tilt */
  let bestA=null;for(let a=-.6;a<=.6;a+=.005){let m=-1e9;for(const [px,py] of r){const y=px*Math.sin(a)+py*Math.cos(a);if(y>m)m=y}if(!bestA||m<bestA.m-1e-9)bestA={a:+a.toFixed(3),m:+m.toFixed(1)}}
  out.data['w'+w]={low:best,flat:best[1],rest:bestA,x0:r[0][0],x1:r[r.length-1][0]}}
 out.steps.push({name:'measured',ok:true})}catch(e){out.steps.push({name:'threw',ok:false,info:String(e.stack)})}finish()})();
