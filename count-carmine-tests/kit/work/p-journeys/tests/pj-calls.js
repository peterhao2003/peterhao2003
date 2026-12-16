/* profiling helper (not a deliverable test): canvas calls per frame, journey vs play, by method, and by journey function */
(function(){
const out={steps:[],data:{}};
function finish(){out.errors=window.__errs;const p=document.createElement('pre');p.id='__t';p.textContent='B64['+btoa(unescape(encodeURIComponent(JSON.stringify(out))))+']';document.body.appendChild(p)}
try{
 sfx=function(){};
 const fresh=()=>{window.__noCamp=1;localStorage.clear();readSave(1);cleanSave();readRun(1);SAVE.dsel=0;DIFF=0;save();startPlay();cut=null;window.__noCamp=0};
 const def=(s,t)=>({s,kind:'normal',goal:'clear',th:t,name:(TNAMES[t]||TNAMES.meadow)[0],haz:'',chest:false,forge:false});
 const P2=CanvasRenderingContext2D.prototype,cnt={};let on=false,who='-';
 for(const m of Object.getOwnPropertyNames(P2)){const d=Object.getOwnPropertyDescriptor(P2,m);if(typeof d.value!=='function')continue;const f=d.value;P2[m]=function(){if(on&&this===g){cnt[m]=(cnt[m]||0)+1;cnt['@'+who]=(cnt['@'+who]||0)+1}return f.apply(this,arguments)}}
 const wrap=n=>{const f=window[n];window[n]=function(){const w=who;who=n;try{return f.apply(this,arguments)}finally{who=w}}};
 ['jnHero','jnTile','jnPart','jnRope','jnAnimal','jnFlame','jnGlows','jnBanner','dBat','jnAmb','jnCard','jnSky','halo','pillar','blit','drawAmb'].forEach(wrap);
 const take=fn=>{for(const k in cnt)delete cnt[k];on=true;for(let i=0;i<30;i++){fn();draw()}on=false;const o={};let tot=0;for(const k in cnt){o[k]=Math.round(cnt[k]/30);if(k[0]!=='@')tot+=cnt[k]/30}o.TOTAL=Math.round(tot);return o};
 for(const [k,t] of (window.JKS||[['bridge','snow'],['forest','autumn'],['castle','castle']])){
  fresh();const from=CUR;if(k==='castle')setupStage(NS,routeOpts(NS)[0]);else setupStage(10,def(10,t));jnBegin(from,k);
  const s=cut;const play=()=>{cut=null;fade=0;P.hp=P.mh;press('d');step(1/120);step(1/120)};
  let pl=take(play);rel('d');cut=s;s.t=0;
  const jr=take(()=>{cut=s;jnStep(s.dur/32)});
  for(const [w,o] of [['play',pl],['journey',jr]])out.steps.push({ok:true,name:k+'/'+t+' '+w+' '+Object.entries(o).sort((a,b)=>b[1]-a[1]).slice(0,30).map(e=>e[0]+':'+e[1]).join(' ')})}
}catch(e){out.steps.push({name:'threw',ok:false,info:String(e&&e.stack||e)})}
finish()})();
