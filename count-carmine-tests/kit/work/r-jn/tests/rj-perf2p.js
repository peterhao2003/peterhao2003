window.RJM=['prog','prog'];
/* r-jn: the jn-perf measure (alternating blocks of 20 timed draws against play), for the whole trip in order ('prog') and for one moment held */
(function(){
const out={steps:[],data:{}};const rec=(name,ok,info)=>out.steps.push({name,ok:!!ok,info:ok?undefined:info});
function finish(){out.errors=window.__errs;const p=document.createElement('pre');p.id='__t';p.textContent='B64['+btoa(unescape(encodeURIComponent(JSON.stringify(out))))+']';document.body.appendChild(p)}
try{sfx=function(){};
 const fresh=()=>{window.__noCamp=1;localStorage.clear();readSave(1);cleanSave();readRun(1);SAVE.dsel=0;DIFF=0;save();startPlay();cut=null;window.__noCamp=0};
 const K=window.RJK||'cave',TT=window.RJT||'quarry';
 const block=fn=>{let t=0;for(let i=0;i<20;i++){fn();const t0=performance.now();draw();t+=performance.now()-t0}const t0=performance.now();g.getImageData(0,0,1,1);return t+performance.now()-t0};
 const hp=()=>{P.hp=P.mh;P.hurt=1};const res={};
 for(const mode of (window.RJM||['prog','prog2',1.5,3.0,4.5])){
  fresh();const from=CUR;setupStage(10,{s:10,kind:'normal',goal:'clear',th:TT,name:'X',haz:'',chest:false,forge:false});jnBegin(from,K);const s=cut;
  if(mode==='prog2'){while(s.t<s.dur-.05){cut=s;jnStep(1/60);draw()}s.t=0}
  const play=()=>{cut=null;fade=0;hp();press('d');step(1/120);step(1/120)},
   jour=typeof mode==='number'?()=>{cut=s;s.t=mode;jnStep(1/330);T+=1/60}:()=>{cut=s;jnStep(s.dur/330);if(cut!==s){cut=s}};
  for(let i=0;i<20;i++){play();draw();jour();draw()}
  if(typeof mode!=='number')s.t=0;let a=0,b=0;
  for(let i=0;i<15;i++){if(i%2){a+=block(play);b+=block(jour)}else{b+=block(jour);a+=block(play)}}
  rel('d');cut=null;res[mode]={play:+(a/300).toFixed(3),journey:+(b/300).toFixed(3),ratio:+(b/a).toFixed(2)}}
 out.data=res;
}catch(e){rec('threw',false,String(e&&e.stack||e))}
finish()})();
