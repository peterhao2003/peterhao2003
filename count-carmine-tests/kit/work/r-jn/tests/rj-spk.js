/* r-jn: script time of every cave frame in the jn-perf order (warm 20, back to 0, then 330 steps): the frames over .3 ms, and the sum */
(function(){
const out={steps:[],data:{}};
function finish(){out.errors=window.__errs;const p=document.createElement('pre');p.id='__t';p.textContent='B64['+btoa(unescape(encodeURIComponent(JSON.stringify(out))))+']';document.body.appendChild(p)}
try{sfx=function(){};
 const fresh=()=>{window.__noCamp=1;localStorage.clear();readSave(1);cleanSave();readRun(1);SAVE.dsel=0;DIFF=0;save();startPlay();cut=null;window.__noCamp=0};
 const res={};
 for(const TT of ['quarry','arcane']){fresh();const from=CUR;setupStage(10,{s:10,kind:'normal',goal:'clear',th:TT,name:'X',haz:'',chest:false,forge:false});jnBegin(from,'cave');const s=cut;
 const jour=()=>{cut=s;jnStep(s.dur/330);if(cut!==s)cut=s};for(let i=0;i<20;i++){jour();draw()}s.t=0;
 let tot=0,sp=0;const L=[];for(let i=0;i<330;i++){jour();const t0=performance.now();draw();const d=performance.now()-t0;tot+=d;if(d>.3){sp+=d;L.push(s.t.toFixed(2)+':'+d.toFixed(1))}if(i%20==19)g.getImageData(0,0,1,1)}
 res[TT]={mean:+(tot/330).toFixed(3),spikes_ms:+sp.toFixed(1),list:L.join(' ')}}
 out.data=res;
}catch(e){out.steps.push({name:'threw',ok:false,info:String(e&&e.stack||e)})}
finish()})();
