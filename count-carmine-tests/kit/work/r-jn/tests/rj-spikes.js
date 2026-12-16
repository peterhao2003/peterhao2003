/* r-jn: one trip of a journey at 330 frames, each draw() timed (pixel read back each frame); the slow frames and the one-time builds */
(function(){
const out={steps:[],data:{}};const rec=(name,ok,info)=>out.steps.push({name,ok:!!ok,info:ok?undefined:info});
function finish(){out.errors=window.__errs;const p=document.createElement('pre');p.id='__t';p.textContent='B64['+btoa(unescape(encodeURIComponent(JSON.stringify(out))))+']';document.body.appendChild(p)}
try{sfx=function(){};
 const fresh=()=>{window.__noCamp=1;localStorage.clear();readSave(1);cleanSave();readRun(1);SAVE.dsel=0;DIFF=0;save();startPlay();cut=null;window.__noCamp=0};
 const K=window.RJK||'cave',TT=window.RJT||'quarry';const res={};
 for(let rep=0;rep<2;rep++){
 fresh();const from=CUR;setupStage(10,{s:10,kind:'normal',goal:'clear',th:TT,name:'X',haz:'',chest:false,forge:false});
 const bt={};const wrap=n=>{const f=window[n];if(!f)return;window[n]=function(){const t0=performance.now();try{return f.apply(this,arguments)}finally{bt[n]=(bt[n]||0)+performance.now()-t0}}};
 const keep={};for(const n of ['jbCvLit','mkCv','jbDim','jbRing'])keep[n]=window[n];for(const n of Object.keys(keep))wrap(n);
 const ts0=performance.now();jnBegin(from,K);const tStart=performance.now()-ts0;const s=cut;for(const n of Object.keys(bt))bt[n+'@start']=bt[n],bt[n]=0;
 const fr=[];while(cut===s&&s.t<s.dur-.01){jnStep(s.dur/330);if(cut!==s)break;const t0=performance.now();draw();g.getImageData(0,0,1,1);fr.push([+s.t.toFixed(2),performance.now()-t0])}
 for(const n of Object.keys(keep))window[n]=keep[n];
 const v=fr.map(f=>f[1]).sort((a,b)=>a-b),med=v[v.length>>1],tot=v.reduce((a,b)=>a+b,0);
 res['rep'+rep]={start_ms:+tStart.toFixed(2),frames:fr.length,median:+med.toFixed(3),mean:+(tot/fr.length).toFixed(3),spikes:fr.filter(f=>f[1]>med*4).map(f=>[f[0],+f[1].toFixed(2)]).slice(0,30),builds:Object.fromEntries(Object.entries(bt).map(([k,x])=>[k,+x.toFixed(2)]))};
 cut=null}
 out.data=res;
}catch(e){rec('threw',false,String(e&&e.stack||e))}
finish()})();
