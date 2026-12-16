/* profiling only: time each section of a journey's draw, flushing the canvas (one pixel read back) at every mark */
(function(){
const out={steps:[],data:{}};
function finish(){out.errors=window.__errs;const p=document.createElement('pre');p.id='__t';p.textContent='B64['+btoa(unescape(encodeURIComponent(JSON.stringify(out))))+']';document.body.appendChild(p)}
try{
 sfx=function(){};
 const fresh=()=>{window.__noCamp=1;localStorage.clear();readSave(1);cleanSave();readRun(1);SAVE.dsel=0;DIFF=0;save();startPlay();cut=null;window.__noCamp=0};
 const def=(s,t)=>({s,kind:'normal',goal:'clear',th:t,name:(TNAMES[t]||TNAMES.meadow)[0],haz:'',chest:false,forge:false});
 const acc={};let last=0,cur='start';
 window.__m=n=>{g.getImageData(0,0,1,1);const t=performance.now();acc[cur]=(acc[cur]||0)+t-last;cur=n;last=t};
 const MK=window.MKS;
 for(const [k,t] of window.JKS){
  const d=JN[k];let src=d.draw.toString();for(const a of MK[k]){if(!src.includes(a))throw 'no anchor '+a;src=src.replace(a,"__m("+JSON.stringify(a.slice(0,22))+");"+a)}
  const f=eval('({'+src+'})').draw;
  fresh();const from=CUR;if(k==='castle')setupStage(NS,routeOpts(NS)[0]);else setupStage(10,def(10,t));jnBegin(from,k);const s=cut;
  for(const x in acc)delete acc[x];
  const od=d.draw;d.draw=function(s){__m('draw0');f.call(this,s);__m('after')};
  /* the rest of draw(): wrap jnDraw to time from the start of draw() */
  let n=0;while(cut===s&&n<330){jnStep(s.dur/330);g.getImageData(0,0,1,1);last=performance.now();cur='pre';draw();__m('end');n++}
  d.draw=od;const r={};for(const x in acc)r[x]=Math.round(acc[x]/n*1000)/1000;out.data[k+'/'+t]=r}
}catch(e){out.steps.push({name:'threw',ok:false,info:String(e&&e.stack||e)})}
finish()})();
