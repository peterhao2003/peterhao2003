/* r-jn: what a cave frame's time goes to: draw() at fixed moments with one part switched off at a time (ms per frame) */
(function(){
const out={steps:[],data:{}};const rec=(name,ok,info)=>out.steps.push({name,ok:!!ok,info:ok?undefined:info});
function finish(){out.errors=window.__errs;const p=document.createElement('pre');p.id='__t';p.textContent='B64['+btoa(unescape(encodeURIComponent(JSON.stringify(out))))+']';document.body.appendChild(p)}
try{sfx=function(){};
 const fresh=()=>{window.__noCamp=1;localStorage.clear();readSave(1);cleanSave();readRun(1);SAVE.dsel=0;DIFF=0;save();startPlay();cut=null;window.__noCamp=0};
 fresh();const from=CUR;setupStage(10,{s:10,kind:'normal',goal:'clear',th:window.RJT||'quarry',name:'X',haz:'',chest:false,forge:false});jnBegin(from,'cave');const s=cut;
 while(s.t<s.dur-.05){cut=s;jnStep(1/60);draw()}
 const tm=()=>{for(let i=0;i<10;i++)draw();let a=0;for(let b=0;b<8;b++){const t0=performance.now();for(let i=0;i<20;i++)draw();g.getImageData(0,0,1,1);a+=performance.now()-t0}return Math.round(a/160*1000)/1000};
 const CP=CanvasRenderingContext2D.prototype,clip0=CP.clip;
 const o={jbDark,jbHero,jnTile,jbTileR,blit,halo,jnAmb,jbNode,dBat,jnFlame,jbDrawPt,jbTorch};
 const play=()=>{cut=null;fade=0;P.hp=P.mh;P.hurt=1;press('d');step(1/120);step(1/120);let a=0;for(let b=0;b<8;b++){step(1/120);const t0=performance.now();for(let i=0;i<20;i++)draw();g.getImageData(0,0,1,1);a+=performance.now()-t0}rel('d');return Math.round(a/160*1000)/1000};
 const res={play:play()};
 for(const at of (window.RJA||[1.5,2.0,2.8,3.1,4.5])){cut=s;s.t=at;s.u=at/s.dur;const r={all:tm()};
  for(const n of Object.keys(o)){window[n]=function(){return [0,0]};r['no_'+n]=tm();window[n]=o[n]}
  CP.clip=function(){};r.no_clip=tm();CP.clip=clip0;
  res['t'+at]=r}
 res.play2=play();out.data=res;cut=null;
}catch(e){rec('threw',false,String(e&&e.stack||e))}
finish()})();
