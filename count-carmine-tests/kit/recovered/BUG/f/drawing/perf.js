(function(){
const out={steps:[],data:{}};const rec=(name,ok,info)=>out.steps.push({name,ok:!!ok,info:ok?undefined:info});
function finish(){out.errors=window.__errs;const p=document.createElement('pre');p.id='__t';p.textContent='B64['+btoa(unescape(encodeURIComponent(JSON.stringify(out))))+']';document.body.appendChild(p)}
try{
 window.__noCamp=1;const DT=1/120;
 const fresh=()=>{localStorage.clear();readSave(1);cleanSave();readRun(1);SAVE.dsel=0;DIFF=0;save();startPlay();cut=null};
 /* count canvas calls per draw, by function */
 const CP=CanvasRenderingContext2D.prototype;let calls=0;const cnt={};
 for(const k of ['arc','ellipse','lineTo','fill','stroke','drawImage','fillRect','createLinearGradient','createRadialGradient','getContext']){const f=CP[k];CP[k]=function(...a){calls++;cnt[k]=(cnt[k]||0)+1;return f.apply(this,a)}}
 let cc=0;const dce=document.createElement.bind(document);document.createElement=function(t){if(t==='canvas')cc++;return dce(t)};
 const res={};
 for(let s=0;s<=NS;s++){fresh();const ro=routeOpts(s)[0];setupStage(s,ro);for(let i=0;i<900&&cut;i++)step(DT);cut=null;
  for(let i=0;i<60;i++){step(DT);draw()}
  calls=0;cc=0;for(const k in cnt)cnt[k]=0;const t0=performance.now();for(let i=0;i<120;i++){step(DT);T+=DT;draw()}const t1=performance.now();
  res[s+' '+th.amb+' '+(th.ar||'')+' '+ro.goal]={ms:+((t1-t0)/120).toFixed(2),calls:Math.round(calls/120),newCanvas:cc,img:Math.round(cnt.drawImage/120),grad:Math.round((cnt.createLinearGradient+cnt.createRadialGradient)/120),en:enemies.length,pl:PL.length}}
 out.data.res=res;
 for(const k in res)rec(k+' '+JSON.stringify(res[k]),false,0);
}catch(err){rec('harness ran without throwing',false,String(err&&err.stack||err))}
finish()})();
