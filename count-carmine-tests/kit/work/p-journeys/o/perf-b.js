window.JKS=[['bridge','grave'],['bridge','night'],['bridge','snow']];
/* cost: a journey frame (draw()) against a play frame on the destination island itself (the hero walking among its foes).
   Measured in alternating pairs of 10-frame blocks; the result is the median of the per-pair ratios, which shrugs off the other
   programs running on the machine. Two ways: 'raster' reads one pixel back after every frame, so every frame is really painted
   (the cost of a software canvas); 'calls' reads back once per block, so Chrome drops the painting of frames drawn over
   (about the cost of the drawing calls, what a GPU canvas pays on the main thread). Both must stay within LIM.
   window.PJV = optional list of [name, fn] variants (profiling: fn switches something off; it is called before each journey frame). */
(function(){
const out={steps:[],data:{}};const rec=(name,ok,info)=>out.steps.push({name,ok:!!ok,info:ok?undefined:info});
function finish(){out.errors=window.__errs;const p=document.createElement('pre');p.id='__t';p.textContent='B64['+btoa(unescape(encodeURIComponent(JSON.stringify(out))))+']';document.body.appendChild(p)}
try{
 sfx=function(){};
 const fresh=()=>{window.__noCamp=1;localStorage.clear();readSave(1);cleanSave();readRun(1);SAVE.dsel=0;DIFF=0;save();startPlay();cut=null;window.__noCamp=0};
 const def=(s,t)=>({s,kind:'normal',goal:'clear',th:t,name:(TNAMES[t]||TNAMES.meadow)[0],haz:'',chest:false,forge:false});
 const NB=window.PJNB||40,LIM=window.PJLIM||1.3;let RB=1;
 const block=fn=>{let t=0;for(let i=0;i<10;i++){fn();const t0=performance.now();draw();if(RB)g.getImageData(0,0,1,1);t+=performance.now()-t0}if(!RB){const t0=performance.now();g.getImageData(0,0,1,1);t+=performance.now()-t0}return t};
 const med=a=>{a=a.slice().sort((x,y)=>x-y);return a[a.length>>1]},r=x=>Math.round(x*1000)/1000;
 for(const [k,t] of (window.JKS||[['bridge','snow'],['bridge','highsky'],['bridge','grave'],['forest','autumn'],['forest','night'],['castle','castle']])){
  fresh();const from=CUR;if(k==='castle')setupStage(NS,routeOpts(NS)[0]);else if(MTH&&Object.values(MTH).includes(t)){const m=Object.keys(MTH).find(q=>MTH[q]===t);setupStage(10,{s:10,kind:'mini',goal:'mini',mini:m,th:t,name:MNM[m],haz:''})}else setupStage(10,def(10,t));jnBegin(from,k);
  const s=cut,hp=()=>{P.hp=P.mh;P.hurt=1};
  const play=()=>{cut=null;fade=0;hp();press('d');step(1/120);step(1/120)},jour=()=>{cut=s;if(s.t>s.dur-.05){s.t=0;s.once={};JN[s.jn].start(s)}jnStep(s.dur/(NB*10+10))};
  for(let i=0;i<20;i++){play();draw();jour();draw()}
  for(const mode of ['raster','calls']){RB=mode==='raster';s.t=0;s.once={};JN[s.jn].start(s);const rs=[];let a=0,b=0;
   for(let i=0;i<NB;i++){let x,y;if(i%2){x=block(play);y=block(jour)}else{y=block(jour);x=block(play)}a+=x;b+=y;rs.push(y/x)}
   const m=med(rs),dd=out.data[k+'/'+t+' '+mode]={play:r(a/NB/10),journey:r(b/NB/10),median_ratio:r(m)};
   rec(k+' to '+t+' ('+mode+'): a journey frame costs at most '+LIM+' play frames (median ratio '+r(m)+')',m<=LIM,dd)}
  if(window.PJV)for(const [vn,vf] of window.PJV){const rv=[];s.t=0;for(let i=0;i<NB;i++){const x=block(()=>{cut=s;jnStep(s.dur/(NB*10+10))}),y=block(()=>{cut=s;jnStep(0);vf(s)});rv.push(y/x)}
   out.steps.push({ok:true,name:'   '+k+'/'+t+' variant '+vn+': cost with it / without '+r(1/med(rv))})}
  rel('d');cut=null}
}catch(e){rec('threw',false,String(e&&e.stack||e))}
finish()})();
