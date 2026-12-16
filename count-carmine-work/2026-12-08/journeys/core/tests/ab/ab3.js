window.__trips=[{n:"island bow+shield",s:4,goal:"clear",w:3,w2:0,shield:"std"},{n:"to the castle",s:NS-1,goal:"clear"},{n:"tower",s:6,goal:"climb"}];/* A/B part 2: whole trips (leave, whatever comes between, arrive) with the next island set up from the same seed on both pages,
   then the hero's full state and a short fight trace on the island reached. Needs a page made by seed.py */
(function(){const out={steps:[],data:{}};const rec=(n,ok,info)=>out.steps.push({name:n,ok:!!ok,info:ok?undefined:info});
function finish(){out.errors=(window.__errs||[]).concat((window.__jerr||[]).map(e=>'jerr '+e));const p=document.createElement('pre');p.id='__t';p.textContent='B64['+btoa(unescape(encodeURIComponent(JSON.stringify(out))))+']';document.body.appendChild(p)}
window.requestAnimationFrame=()=>0;window.__noFast=1;
let FTS=1000;function frames(n,fn){for(let i=0;i<n;i++){FTS+=1000/60;frame(FTS);if(fn&&fn(i)===false)return i}return n}
const ctx=cv.getContext('2d');
function hash(){const d=ctx.getImageData(0,0,cv.width,cv.height).data;let h=2166136261;for(let i=0;i<d.length;i++){h^=d[i];h=Math.imul(h,16777619)}return(h>>>0).toString(16)}
const thk=()=>Object.keys(TH).find(k=>TH[k]===th)||(th===TTH?'TTH':'?');
const r2=v=>typeof v==='number'?Math.round(v*1000)/1000:v;
const prim=o=>{const r={};for(const k in o){const v=o[k];if(v===null||['number','string','boolean'].includes(typeof v))r[k]=r2(v)}return r};
function snap(){return{wv,mode,cut:cut?cut.kind:'',th:thk(),cam:r2(cam),camY:r2(camY),P:[r2(P.x),r2(P.y),r2(P.hp),r2(P.st),P.f,P.on,P.act||'',P.sk0||'',P.w],
 E:enemies.filter(e=>!e.dead).map(e=>[e.t,r2(e.x),r2(e.y),r2(e.hp)]),B:B?[B.s,r2(B.x),r2(B.hp)]:null,msg:msg&&msg.l>0?msg.t:''}}
function norm(seed){__seed(seed||7);T=100;DT=1/60;P.wt=0;P.ln=0;P.lt=0;fade=0;fx=[];cam=camP=clamp(P.x-W/2,0,Math.max(0,WW-W));camY=0;ST.time=0;SS.time=0;initAmb();
 FPS=60;fpsN=0;fpsT0=FTS;hudT=-1;shake=0;flash=0;for(const k in D)D[k]=0;for(const k in K)K[k]=0;svT=0;autoT=0}
function newRun(o){o=o||{};__seed(o.seed||1);window.__noCamp=1;localStorage.clear();readSave(1);cleanSave();
 const w=o.w|0,w2=o.w2;SAVE.wf={};for(const q of [w,w2])if(q)SAVE.wf[q]=1;SAVE.wl=w2===undefined||w2===w?[w]:[w,w2|0];
 if(o.shield){SAVE.shs={};SAVE.shs[o.shield]=1;SAVE.she=o.shield}readRun(1);startPlay()}
/* the next island is set up from the same seed on both pages, whatever randomness the trip used */
const ss=setupStage;setupStage=function(s,d){__seed(900+s);return ss(s,d)};
function fightKeys(t){if(t===0)press('d');if(t===30)rel('d');if(t>=30&&t<120&&t%12===0)press('e');if(t>=30&&t<120&&t%12===2)rel('e')}
const L=out.data.log={};
try{
 const trips=window.__trips||[{n:'island sword',s:1,goal:'clear'},{n:'island bow+shield',s:4,goal:'clear',w:3,w2:0,shield:'std'},{n:'tower',s:6,goal:'climb'},{n:'tower spear+shield',s:6,goal:'climb',w:1,shield:'std'},{n:'to the castle',s:NS-1,goal:'clear'},{n:'endless',s:NS+2,goal:'clear'}];
 for(const tr of trips){newRun(tr);const def=Object.assign({},routeOpts(tr.s)[0],{goal:tr.goal,tall:tr.goal==='climb'});setupStage(tr.s,def);cut=null;stones=[];enemies=[];clearStage();msg.l=0;
  if(tr.goal==='climb'){P.x=gs.top.x1-30;P.y=gs.top.y}else{P.x=WW-70;P.y=G}P.on=true;P.vy=0;norm(3);frames(5);
  pending=true;NEXT=routeOpts(tr.s+1)[0];menuOpen=false;closeMenu();const seen={};const n=frames(1500,()=>{if(cut)seen[cut.kind]=(seen[cut.kind]||0)+1;else return false});
  const sj=(o,d)=>{const seen=new Set();return JSON.stringify(o,(k,v)=>{if(typeof v==='number')return Math.round(v*1000)/1000;if(v&&typeof v==='object'){if(seen.has(v))return '[cycle]';seen.add(v)}return v})};const deep={P:sj(P),E:sj(enemies),B:sj(B),gs:sj(gs),hz:sj(hz),glob:sj({hst,hurtV,lagHp,timers:timers.length,later:later.length,T,msg,eshots:eshots.length,knives:knives.length,drops:drops.length,chests:chests.length,mats:mats.length,pw:pw.length,zones:zones.length,CAMPA,FG,BOFF})};const e={deep,n,seen,wv,th:thk(),WW,camY:r2(camY),B:B?prim(B):null,msg:msg.t,goal:CUR.goal,P:prim(P),PL:PL.length,E:enemies.map(e=>[e.t,r2(e.x),r2(e.y)]),stones:stones.length,fade:r2(fade),gs:prim(gs)};
  norm(5);const tr2=[];for(let i=0;i<120;i++){fightKeys(i);frames(1);if(i%20===19)tr2.push([i,hash(),snap()])}e.trace=tr2;L[tr.n]=e}
}catch(e){rec('threw',false,String(e.stack||e))}
rec('done',true);finish()})();
