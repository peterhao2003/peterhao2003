/* r-jn: a cave moment held (T running), one part switched off at a time; ms per draw, blocks of 20 with one pixel read back */
(function(){
const out={steps:[],data:{}};const rec=(name,ok,info)=>out.steps.push({name,ok:!!ok,info:ok?undefined:info});
function finish(){out.errors=window.__errs;const p=document.createElement('pre');p.id='__t';p.textContent='B64['+btoa(unescape(encodeURIComponent(JSON.stringify(out))))+']';document.body.appendChild(p)}
try{sfx=function(){};
 const fresh=()=>{window.__noCamp=1;localStorage.clear();readSave(1);cleanSave();readRun(1);SAVE.dsel=0;DIFF=0;save();startPlay();cut=null;window.__noCamp=0};
 fresh();const from=CUR;setupStage(10,{s:10,kind:'normal',goal:'clear',th:window.RJT||'quarry',name:'X',haz:'',chest:false,forge:false});jnBegin(from,'cave');const s=cut;
 while(s.t<s.dur-.05){cut=s;jnStep(1/60);draw()}
 let frz=0;const tm=(at)=>{const one=()=>{cut=s;s.t=at;s.u=at/s.dur;if(!frz)T+=1/60;draw()};for(let i=0;i<10;i++)one();let a=0;for(let b=0;b<8;b++){const t0=performance.now();for(let i=0;i<20;i++)one();g.getImageData(0,0,1,1);a+=performance.now()-t0}return Math.round(a/160*1000)/1000};
 const CP=CanvasRenderingContext2D.prototype,clip0=CP.clip;
 const o={jbDark,jbHero,jnTile,jbTileR,blit,halo,jnAmb,jbNode,dBat,jnFlame,jbDrawPt,jbTorch,jbSil};
 const res={};
 for(const at of (window.RJA||[1.5,3.0,4.5])){const r={all:tm(at)};frz=1;r.frozenT=tm(at);frz=0;r.all2=tm(at);
  for(const n of Object.keys(o)){window[n]=n==='jbSil'?function(){return mkCv(1,1)[0]}:function(){return [0,0]};r['no_'+n]=tm(at);window[n]=o[n]}
  const di=CP.drawImage;CP.drawImage=function(){};r.no_drawImage=tm(at);CP.drawImage=di;
  res['t'+at]=r}
 out.data=res;cut=null;
}catch(e){rec('threw',false,String(e&&e.stack||e))}
finish()})();
