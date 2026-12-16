window.PJK='castle';window.PJF=['jnHero','jnAmb','jnCard','halo','pillar','jnFlame','pjGlows','jnBanner','archPath','pjParts'];
/* profiling helper (not a deliverable): for one journey (window.PJK, PJT), what share of a frame each cached layer and each helper costs.
   Each item is switched off (its drawImage skipped, or the function made empty) in alternating 10-frame blocks with per-frame readback;
   the median ratio of with/without blocks gives its share. */
(function(){
const out={steps:[],data:{}};
function finish(){out.errors=window.__errs;const p=document.createElement('pre');p.id='__t';p.textContent='B64['+btoa(unescape(encodeURIComponent(JSON.stringify(out))))+']';document.body.appendChild(p)}
try{
 sfx=function(){};
 const fresh=()=>{window.__noCamp=1;localStorage.clear();readSave(1);cleanSave();readRun(1);SAVE.dsel=0;DIFF=0;save();startPlay();cut=null;window.__noCamp=0};
 const k=window.PJK||'bridge',t=window.PJT||'snow',NB=window.PJNB||16;
 fresh();const from=CUR;if(k==='castle')setupStage(NS,routeOpts(NS)[0]);else setupStage(10,{s:10,kind:'normal',goal:'clear',th:t,name:'X',haz:'',chest:false,forge:false});jnBegin(from,k);const s=cut;
 const jour=()=>{cut=s;if(s.t>s.dur-.05){s.t=0;s.once={};JN[s.jn].start(s)}jnStep(s.dur/(NB*20+10))};
 const block=()=>{let tt=0;for(let i=0;i<10;i++){jour();const t0=performance.now();draw();g.getImageData(0,0,1,1);tt+=performance.now()-t0}return tt};
 for(let i=0;i<40;i++){jour();draw()}
 const DI=CanvasRenderingContext2D.prototype.drawImage;let skip=null;
 g.drawImage=function(im){if(skip&&skip.includes(im))return;return DI.apply(this,arguments)};
 const med=a=>{a=a.slice().sort((x,y)=>x-y);return a[a.length>>1]};
 const items=Object.keys(s.lay).map(q=>['layer '+q,()=>{skip=[s.lay[q]]},()=>{skip=null}]);
 for(const f of (window.PJF||['jnHero','jnAmb','jnCard','halo','pillar','jnRope','jnAnimal','jnFlame','jnGlows','jnBanner','dBat','jnSky'])){const sv=window[f];items.push(['fn '+f,()=>{window[f]=function(){}},()=>{window[f]=sv}])}
 if(window.PJX)items.push(...window.PJX(s));
 const res=[];let base=0;
 for(const [n,on,off] of items){const rs=[];for(let i=0;i<NB;i++){const a=block();on();let b;try{b=block()}finally{off()}rs.push(b/a);base+=a}
  res.push([n,Math.round((1-med(rs))*100)])}
 res.sort((a,b)=>b[1]-a[1]);
 out.steps.push({ok:true,name:k+'/'+t+' frame '+(base/(items.length*NB*10)).toFixed(3)+' ms; share saved when off (%): '+res.map(q=>q[0]+' '+q[1]).join(', ')});
}catch(e){out.steps.push({name:'threw',ok:false,info:String(e&&e.stack||e)})}
finish()})();
