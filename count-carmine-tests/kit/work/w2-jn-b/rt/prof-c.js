window.JPG='mini';window.JPA=[.5,1.5,2.4,3,3.5,4.5,5.5];
/* where a journey frame's time goes: draw() at fixed moments, with parts switched off (window.JPK = journey, JPT = theme, JPG = goal) */
(function(){
const out={steps:[],data:{}};const rec=(name,ok,info)=>out.steps.push({name,ok:!!ok,info:ok?undefined:info});
function finish(){out.errors=window.__errs;const p=document.createElement('pre');p.id='__t';p.textContent='B64['+btoa(unescape(encodeURIComponent(JSON.stringify(out))))+']';document.body.appendChild(p)}
try{sfx=function(){};
 const fresh=()=>{window.__noCamp=1;localStorage.clear();readSave(1);cleanSave();readRun(1);SAVE.dsel=0;DIFF=0;save();startPlay();cut=null;window.__noCamp=0};
 const k=window.JPK||'cave',t=window.JPT||'quarry',gl=window.JPG||'clear';
 fresh();const from=CUR;const d={s:10,kind:gl==='mini'?'mini':'normal',goal:gl,th:t,name:'X',haz:'',chest:false,forge:false};if(gl==='mini'){d.mini=Object.keys(MTH).find(m=>MTH[m]===t)}
 setupStage(10,d);jnBegin(from,k);const s=cut;
 const tm=(n)=>{for(let i=0;i<10;i++)draw();let a=0;for(let b=0;b<6;b++){const t0=performance.now();for(let i=0;i<20;i++)draw();g.getImageData(0,0,1,1);a+=performance.now()-t0}return Math.round(a/120*1000)/1000};
 const res={};const o={jbDark,jbHero,jnTile,blit,halo,jnAmb};
 for(const at of (window.JPA||[.5,2,3,4.5,5.5])){cut=s;s.t=at;jnStep(1/120);cut=s;const r={all:tm()};
  for(const n of Object.keys(o)){window[n]=function(){};r['no_'+n]=tm();window[n]=o[n]}
  res['t'+at]=r}
 out.data=res;cut=null;
}catch(e){rec('threw',false,String(e&&e.stack||e))}
finish()})();
