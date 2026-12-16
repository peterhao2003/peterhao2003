(function(){const out={steps:[],data:{}};function finish(){out.errors=window.__errs;const p=document.createElement('pre');p.id='__t';p.textContent='B64['+btoa(unescape(encodeURIComponent(JSON.stringify(out))))+']';document.body.appendChild(p)}
try{window.requestAnimationFrame=()=>0;T=0;
 const low=(fn)=>{const cv=document.createElement('canvas');cv.width=500;cv.height=500;const x=cv.getContext('2d'),o=g;g=x;try{x.translate(250,250);fn()}finally{g=o}
  const d=x.getImageData(0,0,500,500).data;let y1=-1e9,y0=1e9,x0=1e9,x1=-1e9;for(let i=0;i<500;i++)for(let j=0;j<500;j++)if(d[(i*500+j)*4+3]>40){y1=Math.max(y1,i);y0=Math.min(y0,i);x0=Math.min(x0,j);x1=Math.max(x1,j)}return[x0-250,x1-250,y0-250,y1-250]};
 for(const w of [0,1,2,3,4,5,6]){
  for(const th of [0,.3,.38,.45]){
   out.data['war w'+w+' th'+th+' fd0']=low(()=>weapon2(0,0,-th,w,0,0));
   out.data['war w'+w+' th'+th+' fdPI']=low(()=>weapon2(0,0,Math.PI+th,w,0,0));
   out.data['cha w'+w+' th'+th]=low(()=>{g.scale(-1,1);weapon2(-28,0,-th,w,0,2,0)})}
  out.data['bow-90 w'+w]=low(()=>weapon2(0,0,-Math.PI/2,w,0,0))}
 out.steps.push({name:'measured',ok:true})}catch(e){out.steps.push({name:'threw '+e.stack,ok:false})}finish()})();
