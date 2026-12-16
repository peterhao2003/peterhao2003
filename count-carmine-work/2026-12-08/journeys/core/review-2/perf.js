/* frame cost: draw() + a 1-pixel read (forces the canvas to really render) on a normal fighting island vs a journey frame, at S=1 and S=2 */
(function(){const out={steps:[],data:{}};const rec=(n,ok,info)=>out.steps.push({name:n,ok:!!ok,info:ok?undefined:info});
function finish(){out.errors=(window.__errs||[]).concat((window.__jerr||[]).map(e=>'jerr '+e));const p=document.createElement('pre');p.id='__t';p.textContent='B64['+btoa(unescape(encodeURIComponent(JSON.stringify(out))))+']';document.body.appendChild(p)}
window.requestAnimationFrame=()=>0;window.__noFast=1;
const ctx=cv.getContext('2d');
function st(a){const s=a.slice().sort((x,y)=>x-y),q=p=>s[Math.min(s.length-1,Math.floor(p*s.length))];return{n:a.length,med:+q(.5).toFixed(3),p90:+q(.9).toFixed(3),mean:+(a.reduce((x,y)=>x+y,0)/a.length).toFixed(3),max:+s[s.length-1].toFixed(3)}}
function timeDraw(n,adv){const a=[];for(let i=0;i<n;i++){adv();const t0=performance.now();draw();ctx.getImageData(0,0,1,1);a.push(performance.now()-t0)}return a}
function setS(s){S=s;cv.width=W*s;cv.height=H*s;dirty=true}
function newRun(){if(window.__seed)__seed(5);window.__noCamp=1;localStorage.clear();readSave(1);cleanSave();SAVE.wl=[0];readRun(1);startPlay()}
try{
 for(const s of [1,2]){setS(s);const R=out.data['S'+s]={S};
  /* normal frame: island 4 in the middle of a fight (foes alive), the hero walking back and forth */
  newRun();setupStage(3);cut=null;stones=[];P.x=300;P.y=G;fade=0;for(let i=0;i<30;i++){T+=1/60;DT=1/60;step(1/60);cam=camP=clamp(P.x-W/2,0,Math.max(0,WW-W));draw()}
  let k=0;R.normal=st(timeDraw(300,()=>{k++;K.d=(k%120)<60?1:0;K.a=(k%120)>=60?1:0;if(k%15===0)press('e');if(k%15===2)rel('e');T+=1/60;DT=1/60;step(1/60);cam=camP=clamp(P.x-W/2,0,Math.max(0,WW-W))}));K.d=K.a=0;
  R.normalFoes=enemies.filter(e=>!e.dead).length;
  /* the title screen frame, for scale */
  toTitle();for(let i=0;i<10;i++){T+=1/60;draw()}R.title=st(timeDraw(200,()=>{T+=1/60}));
  if(typeof jTest==='function'){
   for(const o of [{n:'walk meadow',th:'meadow'},{n:'walk volcano',th:'volcano'},{n:'walk night',th:'night'},{n:'walk castle',s:NS-1}]){
    const J=jTest('',Object.assign({s:5},o));const first=performance.now();draw();ctx.getImageData(0,0,1,1);const f1=performance.now()-first;
    const a=timeDraw(300,()=>{T+=1/60;DT=1/60;step(1/60);if(!cut||cut.kind!=='journey')throw new Error('journey ended early')});
    R[o.n]=Object.assign(st(a),{first:+f1.toFixed(2),use:J.use,parts:J.parts.length})}}
 }
}catch(e){rec('threw',false,String(e.stack||e))}
rec('done',true);finish()})();
