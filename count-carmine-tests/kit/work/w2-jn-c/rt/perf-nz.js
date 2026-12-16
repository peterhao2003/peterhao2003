window.JCNZ=1;
/* cost: a frame of each of these journeys costs no more than a frame of the forest trail (draw() only, 300 frames each), measured in
   alternating blocks of 20 frames (the page clock drifts), each block ended by reading one pixel back so the canvas finishes its drawing.
   window.JCNZ=1: the scene cameras are held at zoom 1 (a diagnosis: how much the zoom costs) */
(function(){
const out={steps:[],data:{}};const rec=(name,ok,info)=>out.steps.push({name,ok:!!ok,info:ok?undefined:info});
function finish(){out.errors=window.__errs;const p=document.createElement('pre');p.id='__t';p.textContent='B64['+btoa(unescape(encodeURIComponent(JSON.stringify(out))))+']';document.body.appendChild(p)}
try{
 sfx=function(){};
 if(window.JCNZ){const c0=jcCam;jcCam=function(s,fn){s.z=1;s.cx=W/2;s.cy=H/2;return c0(s,fn)}}
 const fresh=()=>{window.__noCamp=1;localStorage.clear();readSave(1);cleanSave();readRun(1);SAVE.dsel=0;DIFF=0;save();startPlay();cut=null;window.__noCamp=0};
 const def=(t,gl,mi)=>Object.assign({s:10,kind:'normal',goal:'clear',th:t,name:(TNAMES[t]||TNAMES.meadow)[0],haz:'',chest:false,forge:false},gl?{goal:gl,kind:gl,mini:mi,name:mi?MNM[mi]:'Test',forge:gl==='rest'}:{});
 const block=fn=>{let t=0;for(let i=0;i<20;i++){fn();const t0=performance.now();draw();t+=performance.now()-t0}const t0=performance.now();g.getImageData(0,0,1,1);return t+performance.now()-t0};
 const r=x=>Math.round(x*1000)/1000,res={};
 const trip=(k,d)=>{fresh();const from=CUR;setupStage(10,d);jnBegin(from,k);const s=cut,th0=th;return{s,th:th0,cur:CUR}};
 for(const [k,t,gl,mi] of [['jcFerry','highsky'],['jcFerry','moon','mini','duelist'],['jcGate','volcano','mini','warlord'],['jcGate','quarry','mini','golem'],['jcRest','meadow','rest'],['jcRest','night','rest']]){
  const F=trip('forest',def('autumn')),J=trip(k,def(t,gl,mi));
  /* each block shows its own trip (th and CUR are what the island setup left for it) */
  const go=X=>()=>{cut=X.s;th=X.th;CUR=X.cur;jnStep(X.s.dur/330)};const fF=go(F),fJ=go(J);
  for(let i=0;i<20;i++){fF();draw();fJ();draw()}
  F.s.t=0;J.s.t=0;let a=0,b=0;
  for(let i=0;i<15;i++){if(i%2){a+=block(fF);b+=block(fJ)}else{b+=block(fJ);a+=block(fF)}}
  cut=null;res[k+'/'+t]={forest:r(a/300),journey:r(b/300)};
  rec(k+' to '+t+': a frame costs no more than a forest trail frame (5% slack)',b<=a*1.05,res[k+'/'+t])}
 out.data.ms_per_frame=res;
}catch(e){rec('threw',false,String(e&&e.stack||e))}
finish()})();
