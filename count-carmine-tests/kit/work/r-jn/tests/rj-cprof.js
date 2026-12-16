/* r-jn: the cave's cost at fixed moments, against a play frame on the same island (alternating blocks of 20 draws, one pixel read back) */
(function(){
const out={steps:[],data:{}};const rec=(name,ok,info)=>out.steps.push({name,ok:!!ok,info:ok?undefined:info});
function finish(){out.errors=window.__errs;const p=document.createElement('pre');p.id='__t';p.textContent='B64['+btoa(unescape(encodeURIComponent(JSON.stringify(out))))+']';document.body.appendChild(p)}
try{sfx=function(){};
 const fresh=()=>{window.__noCamp=1;localStorage.clear();readSave(1);cleanSave();readRun(1);SAVE.dsel=0;DIFF=0;save();startPlay();cut=null;window.__noCamp=0};
 const K=window.RJK||'cave',TT=window.RJT||'quarry';
 fresh();const from=CUR;setupStage(10,{s:10,kind:'normal',goal:'clear',th:TT,name:'X',haz:'',chest:false,forge:false});jnBegin(from,K);const s=cut;
 const block=fn=>{let t=0;for(let i=0;i<20;i++){fn();const t0=performance.now();draw();t+=performance.now()-t0}const t0=performance.now();g.getImageData(0,0,1,1);return t+performance.now()-t0};
 const play=()=>{cut=null;fade=0;P.hp=P.mh;P.hurt=1;press('d');step(1/120);step(1/120)};
 /* walk the trip once so every cached layer is built as in play */
 while(s.t<s.dur-.05){cut=s;jnStep(1/60);draw()}
 const res={};let A=0,B=0;
 for(const at of (window.RJA||[.3,.7,1.2,1.8,2.3,2.7,3.0,3.3,3.7,4.2,4.8,5.4,6.0])){
  const jour=()=>{cut=s;s.t=at;s.u=at/s.dur;draw()};let a=0,b=0;for(let i=0;i<6;i++){if(i%2){a+=block(play);b+=block(jour)}else{b+=block(jour);a+=block(play)}}
  res['t'+at]=Math.round(b/a*100)/100;A+=a;B+=b}
 rel('d');cut=null;out.data={ratio:res,mean:Math.round(B/A*100)/100,K,TT};
}catch(e){rec('threw',false,String(e&&e.stack||e))}
finish()})();
