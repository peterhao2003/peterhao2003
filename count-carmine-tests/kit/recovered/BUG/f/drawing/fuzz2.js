(function(){
const out={steps:[],data:{}};const rec=(name,ok,info)=>out.steps.push({name,ok:!!ok,info:ok?undefined:info});
function finish(){out.errors=window.__errs;const p=document.createElement('pre');p.id='__t';p.textContent='B64['+btoa(unescape(encodeURIComponent(JSON.stringify(out))))+']';document.body.appendChild(p)}
try{
 window.__noCamp=1;const DT=1/120;
 const bad={};const CP=CanvasRenderingContext2D.prototype;
 for(const k of ['arc','ellipse','lineTo','moveTo','quadraticCurveTo','bezierCurveTo','arcTo','fillRect','strokeRect','clearRect','rect','translate','rotate','scale','drawImage','createLinearGradient','createRadialGradient','fillText','strokeText','setTransform','transform']){
  const f=CP[k];CP[k]=function(...a){for(const v of a){if(typeof v==='number'&&!isFinite(v)){const st=(new Error().stack||'').split('\n').slice(2,6).map(s=>s.trim().replace(/\(?file:.*page\.html:/,'@')).join(' < ');const key=k+' '+st;bad[key]=(bad[key]||0)+1;break}}return f.apply(this,a)}}
 const errs={};const tryD=(lbl,fn)=>{try{fn()}catch(e){const k=lbl+': '+String(e&&e.message)+' '+String(e&&e.stack).split('\n').slice(1,3).join('<');errs[k]=(errs[k]||0)+1}};
 const fresh=()=>{localStorage.clear();readSave(1);cleanSave();readRun(1);SAVE.dsel=0;DIFF=0;save();startPlay();cut=null};
 const keys=['a','d','w','e','r','c','q','g','f','v'];
 const play=(sec)=>{let t=0,n=0;while(t<sec){if(n%12===0){for(const k of keys)rel(k);for(const k of keys)if(Math.random()<.25)press(k)}P.hp=P.mh;P.st=P.ms;if(B)B.hp=Math.max(B.hp,1);step(DT);t+=DT;T+=0;if(n%4===0)draw();n++}};
 const races=['human','vampire','goblin','wolf','sylph'];
 for(let s=0;s<=NS;s++){for(const opt of [0,1,2]){tryD('stage '+s+' opt'+opt,()=>{fresh();const ro=routeOpts(s);if(!ro[opt])return;SAVE.race=races[(s+opt)%5];SAVE.wf={1:1,2:1,3:1,4:1,5:1};const w=(s+opt)%6;SAVE.wl=[w,(w+3)%6];SAVE.shs={std:5,lng:3,thr:2};SAVE.she=['std','lng','thr'][opt];P.w=w;
   setupStage(s,ro[opt]);for(let i=0;i<600&&cut;i++){step(DT);if(i%10===0)draw()}cut=null;stats();play(8)})}}
 tryD('endless',()=>{fresh();startEndless();cut=null;for(let k=0;k<3;k++){play(5);setupStage(NS+2+k);cut=null}});
 out.data.n=Object.keys(bad).length;
 for(const k in bad)rec('NaN: '+k+' x'+bad[k],false,1);for(const k in errs)rec('THROW: '+k+' x'+errs[k],false,1);rec('done',1)
}catch(err){rec('harness ran without throwing',false,String(err&&err.stack||err))}
finish()})();
