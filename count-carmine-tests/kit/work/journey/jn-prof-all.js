window.OFFS={part:['jnPart'],tile:['jnTile'],blit:['blit'],sky:['jnSky'],halo:['halo','pillar','jnGlows'],flame:['jnFlame'],bat:['dBat'],banner:['jnBanner'],hero:['jnHero'],amb:['jnAmb'],card:['jnCard']};
/* profiling only (not a deliverable test): what each part of a journey frame costs (ms saved per frame when it is switched off) */
(function(){
const out={steps:[],data:{}};
function finish(){out.errors=window.__errs;const p=document.createElement('pre');p.id='__t';p.textContent='B64['+btoa(unescape(encodeURIComponent(JSON.stringify(out))))+']';document.body.appendChild(p)}
try{
 sfx=function(){};
 const fresh=()=>{window.__noCamp=1;localStorage.clear();readSave(1);cleanSave();readRun(1);SAVE.dsel=0;DIFF=0;save();startPlay();cut=null;window.__noCamp=0};
 const def=(s,t)=>({s,kind:'normal',goal:'clear',th:t,name:(TNAMES[t]||TNAMES.meadow)[0],haz:'',chest:false,forge:false});
 const block=fn=>{let t=0;for(let i=0;i<20;i++){fn();const t0=performance.now();draw();t+=performance.now()-t0}const t0=performance.now();g.getImageData(0,0,1,1);return t+performance.now()-t0};
 const sv={halo,pillar,jnAmb,jnHero,jnCard,jnTile,blit,jnSky,jnRope,jnAnimal,jnFlame,jnBanner,dBat,drawP,archPath,lg,radg,jnPart,jnGlows,pillar};
 const offs=window.OFFS||{halo:['halo','pillar'],amb:['jnAmb'],hero:['jnHero'],drawP:['drawP'],card:['jnCard'],tile:['jnTile'],blit:['blit'],sky:['jnSky'],rope:['jnRope'],animal:['jnAnimal'],flame:['jnFlame'],banner:['jnBanner'],bat:['dBat']};
 const r=x=>Math.round(x*1000)/1000;
 for(const [k,t] of (window.JKS||[['bridge','snow'],['forest','autumn'],['castle','castle']])){const row={};
  fresh();const from=CUR;if(k==='castle')setupStage(NS,routeOpts(NS)[0]);else setupStage(10,def(10,t));jnBegin(from,k);const s=cut;
  const jour=()=>{cut=s;if(s.t>s.dur-.6){s.t=.6;s.once={}}jnStep(s.dur/330)};for(let i=0;i<20;i++){jour();draw()}
  let tot=0,n=0;
  for(const o in offs){let a=0,b=0;
   for(let i=0;i<8;i++){a+=block(jour);for(const f of offs[o])window[f]=()=>{};try{b+=block(jour)}finally{for(const f in sv)window[f]=sv[f]}tot+=a;n++}
   row[o]=r((a-b)/160);row[o+'%']=Math.round((a-b)/a*100)}
  out.data[k]=row}
}catch(e){out.steps.push({name:'threw',ok:false,info:String(e&&e.stack||e)})}
finish()})();
