/* where a journey frame's time goes: draw() timed with one helper at a time turned into a no-op (each in blocks of 20 frames, 200 frames) */
(function(){
const out={steps:[],data:{}};const rec=(name,ok,info)=>out.steps.push({name,ok:!!ok,info:ok?undefined:info});
function finish(){out.errors=window.__errs;const p=document.createElement('pre');p.id='__t';p.textContent='B64['+btoa(unescape(encodeURIComponent(JSON.stringify(out))))+']';document.body.appendChild(p)}
try{sfx=function(){};
 const fresh=()=>{window.__noCamp=1;localStorage.clear();readSave(1);cleanSave();readRun(1);SAVE.dsel=0;DIFF=0;save();startPlay();cut=null;window.__noCamp=0};
 const block=fn=>{let t=0;for(let i=0;i<20;i++){fn();const t0=performance.now();draw();t+=performance.now()-t0}const t0=performance.now();g.getImageData(0,0,1,1);return t+performance.now()-t0};
 const r=x=>Math.round(x*1000)/1000,res={};
 const OFF=['none','halo','human','jcHero','jnAmb','jnPart','jcParts','jcGBan','jcGchal','jcFsail','jnTile','jnSky','jnCard'];
 for(const [k,t,gl,mi] of [['forest','autumn'],['jcGate','volcano','mini','warlord'],['jcRest','meadow','rest'],['jcFerry','highsky']]){
  fresh();const from=CUR;setupStage(10,Object.assign({s:10,kind:'normal',goal:'clear',th:t,name:'Test',haz:'',chest:false,forge:false},gl?{goal:gl,kind:gl,mini:mi,name:mi?MNM[mi]:'Test'}:{}));jnBegin(from,k);
  const s=cut,jour=()=>{cut=s;jnStep(s.dur/220)};const row={};
  for(const f of OFF){if(f!=='none'&&typeof window[f]!=='function')continue;const sv=window[f];if(f!=='none')window[f]=function(){};
   try{s.t=0;for(let i=0;i<10;i++){jour();draw()}s.t=0;let b=0;for(let i=0;i<10;i++)b+=block(jour);row[f]=r(b/200)}finally{if(f!=='none')window[f]=sv}}
  cut=null;res[k+'/'+t]=row}
 out.data.ms=res;rec('profiled',true);
}catch(e){rec('threw',false,String(e&&e.stack||e))}
finish()})();
