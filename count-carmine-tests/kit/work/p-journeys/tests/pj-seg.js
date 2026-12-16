/* profiling helper: raster cost of a journey frame at different times, against the play frame (median ratio per segment) */
(function(){
const out={steps:[],data:{}};
function finish(){out.errors=window.__errs;const p=document.createElement('pre');p.id='__t';p.textContent='B64['+btoa(unescape(encodeURIComponent(JSON.stringify(out))))+']';document.body.appendChild(p)}
try{sfx=function(){};
 window.__noCamp=1;localStorage.clear();readSave(1);cleanSave();readRun(1);SAVE.dsel=0;DIFF=0;save();startPlay();cut=null;window.__noCamp=0;
 const k=window.PJK||'castle',from=CUR;if(k==='castle')setupStage(NS,routeOpts(NS)[0]);else setupStage(10,{s:10,kind:'normal',goal:'clear',th:window.PJT||'snow',name:'X',haz:'',chest:false,forge:false});jnBegin(from,k);const s=cut;
 const play=()=>{cut=null;fade=0;P.hp=P.mh;press('d');step(1/120);step(1/120)};
 const one=fn=>{fn();const t0=performance.now();draw();g.getImageData(0,0,1,1);return performance.now()-t0};
 for(let i=0;i<30;i++){one(play)}
 const segs=window.SEG||[0,1,2,3,4,5,6,7,8.3],res=[];
 for(let j=0;j<segs.length-1;j++){const rs=[];for(let rep=0;rep<12;rep++){s.t=0;s.once={};JN[k].start(s);cut=s;jnStep(segs[j]);let a=0,b=0;const n=8,dt=(segs[j+1]-segs[j])/n;
   for(let i=0;i<n;i++){b+=one(()=>{cut=s;jnStep(dt)});a+=one(play)}rs.push(b/a)}
  rs.sort((x,y)=>x-y);res.push(segs[j]+'-'+segs[j+1]+': '+rs[6].toFixed(2))}
 rel('d');cut=null;out.steps.push({ok:true,name:k+' raster ratio by time: '+res.join(', ')});
}catch(e){out.steps.push({name:'threw',ok:false,info:String(e&&e.stack||e)})}
finish()})();
