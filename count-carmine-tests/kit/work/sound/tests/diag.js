(function(){const out={steps:[],data:{}};const rec=(n,ok,info)=>out.steps.push({name:n,ok:!!ok,info:ok?undefined:info});
function finish(){out.errors=window.__errs;const p=document.createElement('pre');p.id='__t';p.textContent='B64['+btoa(unescape(encodeURIComponent(JSON.stringify(out))))+']';document.body.appendChild(p)}
let done=0;const t0=performance.now();out.data.k=[];
setTimeout(()=>{if(!done){rec('timeout',false,{t:performance.now()-t0});finish()}},8000);
(async()=>{try{for(let i=0;i<4;i++){const c=new OfflineAudioContext(2,44100*2,44100);
 if(i>=2){const m=snChain(c,true);snVoice(c,m.bus,m.rvi,SFX.hero_jump,1,1,0,0)}else{const o=c.createOscillator();o.connect(c.destination);o.start()}
 const b=await c.startRendering();out.data.k.push([i,performance.now()-t0])}
 done=1;rec('rendered 4',true);finish()}catch(e){done=1;rec('threw',false,String(e));finish()}})()})();
