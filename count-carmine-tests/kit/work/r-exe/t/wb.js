(function(){const out={steps:[],data:{}};function finish(){out.errors=window.__errs;const p=document.createElement('pre');p.id='__t';p.textContent='B64['+btoa(unescape(encodeURIComponent(JSON.stringify(out))))+']';document.body.appendChild(p)}
try{window.requestAnimationFrame=()=>0;
 for(const w of [0,1,2,3,4,5,6])for(const a of [0,Math.PI/2]){const cv=document.createElement('canvas');cv.width=400;cv.height=400;const x=cv.getContext('2d'),o=g;g=x;try{x.translate(200,200);weapon2(0,0,a,w,0,2,0)}finally{g=o}
  const d=x.getImageData(0,0,400,400).data;let x0=1e9,x1=-1e9,y0=1e9,y1=-1e9;for(let i=0;i<400;i++)for(let j=0;j<400;j++)if(d[(i*400+j)*4+3]>40){x0=Math.min(x0,j);x1=Math.max(x1,j);y0=Math.min(y0,i);y1=Math.max(y1,i)}
  out.data['w'+w+' a'+a.toFixed(2)]=[x0-200,x1-200,y0-200,y1-200]}
 out.steps.push({name:'measured',ok:true})}catch(e){out.steps.push({name:'threw '+e.stack,ok:false})}finish()})();
