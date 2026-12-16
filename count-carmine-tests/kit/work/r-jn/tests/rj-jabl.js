/* r-jn: script time of one cave moment (trip stepped forward to it, T frozen), with one part switched off at a time */
(function(){
const out={steps:[],data:{}};
function finish(){out.errors=window.__errs;const p=document.createElement('pre');p.id='__t';p.textContent='B64['+btoa(unescape(encodeURIComponent(JSON.stringify(out))))+']';document.body.appendChild(p)}
try{sfx=function(){};
 const fresh=()=>{window.__noCamp=1;localStorage.clear();readSave(1);cleanSave();readRun(1);SAVE.dsel=0;DIFF=0;save();startPlay();cut=null;window.__noCamp=0};
 const CP=CanvasRenderingContext2D.prototype,o={jnTile,jbTileR,jnPart,blit,halo,jbHero,jnAmb,jbDrawPt,jnFlame,jbDark,jnCard,jbTorch,dBat,jbNode};
 const pt=()=>{let t=0;for(let b=0;b<6;b++){for(let i=0;i<20;i++){const t0=performance.now();draw();t+=performance.now()-t0}g.getImageData(0,0,1,1)}return +(t/120).toFixed(3)};
 const res={};
 for(const at of (window.RJA||[1.5,3.0,4.5])){fresh();const from=CUR;setupStage(10,{s:10,kind:'normal',goal:'clear',th:'quarry',name:'X',haz:'',chest:false,forge:false});jnBegin(from,'cave');const s=cut;
  while(s.t<at){cut=s;jnStep(1/60);draw()}cut=s;const r={all:pt()};
  for(const n of Object.keys(o)){window[n]=function(){return [0,0]};r['no_'+n]=pt();window[n]=o[n]}
  const ft=CP.fillText;CP.fillText=function(){};r.no_fillText=pt();CP.fillText=ft;
  const di=CP.drawImage;CP.drawImage=function(){};r.no_drawImage=pt();CP.drawImage=di;
  const fi=CP.fill,sk=CP.stroke;CP.fill=CP.stroke=function(){};r.no_fillstroke=pt();CP.fill=fi;CP.stroke=sk;
  r.all2=pt();res['t'+at]=r}
 fresh();cut=null;fade=0;press('d');for(let i=0;i<30;i++)step(1/120);res.play=pt();
 out.data=res;
}catch(e){out.steps.push({name:'threw',ok:false,info:String(e&&e.stack||e)})}
finish()})();
