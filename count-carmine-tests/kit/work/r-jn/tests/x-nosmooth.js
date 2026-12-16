window.RJM=['prog'];{const d0=JN.cave.draw;JN.cave.draw=function(s){g.imageSmoothingEnabled=false;try{d0(s)}finally{g.imageSmoothingEnabled=true}}}
/* r-jn: the jn-perf measure split by time: the trip played in order (prog, first pass with its one-time bakes; prog2 a second pass),
   20 frames per bucket against 20 play frames, alternating; ms per draw */
(function(){
const out={steps:[],data:{}};
function finish(){out.errors=window.__errs;const p=document.createElement('pre');p.id='__t';p.textContent='B64['+btoa(unescape(encodeURIComponent(JSON.stringify(out))))+']';document.body.appendChild(p)}
try{sfx=function(){};
 const fresh=()=>{window.__noCamp=1;localStorage.clear();readSave(1);cleanSave();readRun(1);SAVE.dsel=0;DIFF=0;save();startPlay();cut=null;window.__noCamp=0};
 const K=window.RJK||'cave',TT=window.RJT||'quarry';
 const block=fn=>{let t=0;for(let i=0;i<20;i++){fn();const t0=performance.now();draw();t+=performance.now()-t0}const t0=performance.now();g.getImageData(0,0,1,1);return t+performance.now()-t0};
 const hp=()=>{P.hp=P.mh;P.hurt=1};const res={};
 for(const mode of (window.RJM||['prog','prog2'])){
  fresh();const from=CUR;setupStage(10,{s:10,kind:'normal',goal:'clear',th:TT,name:'X',haz:'',chest:false,forge:false});jnBegin(from,K);const s=cut;
  const play=()=>{cut=null;fade=0;hp();press('d');step(1/120);step(1/120)},jour=()=>{cut=s;jnStep(s.dur/330);if(cut!==s)cut=s};
  for(let i=0;i<20;i++){play();draw()}
  if(mode==='prog2'){while(s.t<s.dur-.05){cut=s;jnStep(1/60);draw()}}
  s.t=0;let a=0,b=0;const bk=[];
  for(let i=0;i<16;i++){const t0=s.t;const pa=block(play),pj=block(jour);a+=pa;b+=pj;bk.push(t0.toFixed(1)+':'+(pj/pa).toFixed(2))}
  rel('d');cut=null;res[mode]={play:+(a/320).toFixed(3),journey:+(b/320).toFixed(3),ratio:+(b/a).toFixed(2),bk:bk.join(' ')}}
 out.data=res;
}catch(e){out.steps.push({name:'threw',ok:false,info:String(e&&e.stack||e)})}
finish()})();
