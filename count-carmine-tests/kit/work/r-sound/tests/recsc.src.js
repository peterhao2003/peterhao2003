/* rs: records every sfx call during the scripted scenes: each weapon's finisher on each mini boss and the Count, each boss's execution,
   and every journey. Output: pre __tab = JSON {log, ev, runs} (same shape as rec.src.js) */
(function(){const out={steps:[],data:{}};const rec=(n,ok,info)=>out.steps.push({name:n,ok:!!ok,info:ok?undefined:info});
function finish(){out.errors=window.__errs;const p=document.createElement('pre');p.id='__t';p.textContent='B64['+btoa(unescape(encodeURIComponent(JSON.stringify(out))))+']';document.body.appendChild(p)}
try{
 const DT=1/120;let TT=0,RUN='';const LOG=[],EV=[],RUNS=[];
 sfx=(n,o)=>{o=o||{};const vk=o.k?n+'_'+o.k:'',key=vk&&SFX[vk]?vk:n;
  LOG.push([+TT.toFixed(3),RUN,n,key===n?'':key,SFX[key]?'':'NO_RECIPE',o.v===undefined?1:+(+o.v).toFixed(2),null,mode,!!SCN,!!cut])};
 const keys=()=>{for(const k in D)D[k]=0;for(const k in K)K[k]=0};
 const fresh=()=>{window.__noCamp=1;localStorage.clear();readSave(1);cleanSave();readRun(1);SAVE.dsel=0;DIFF=0;for(let i=0;i<7;i++)SAVE.wf[i]=1;save();startPlay();cut=null};
 const boss=s=>{fresh();keys();setupStage(s);cut=null;P.x=400;P.y=G;P.on=true;P.vy=0;P.hp=P.mh;return s===NS?B:enemies.find(e=>e.mini)};
 const play=(max,until)=>{const t0=TT;EV.push([+TT.toFixed(3),RUN,'run_start','']);while(TT-t0<max&&!until()){step(DT);TT+=DT}RUNS.push({run:RUN,secs:+(TT-t0).toFixed(2)});TT+=5};
 const BOSS=[4,8,12,15,18,21,NS];
 for(const w of [0,1,2,3,4,5,6,'fists'])for(const s of BOSS){
  const o=boss(s);P.w=w==='fists'?4:w;stats();if(w==='fists'){P.dg=0}
  if(s!==NS){o.x=P.x+80;o.f=-1}else{B.s='idle';B.x=P.x+90}
  RUN='fin.'+w+'.'+(s===NS?'count':o.t);window.__noCamp=0;
  if(s===NS){B.hp=0;check()}else{o.hp=0;kill(o)}
  if(!SCN){RUNS.push({run:RUN,err:'no scene'});continue}
  play(9,()=>!SCN);window.__noCamp=1}
 for(const s of BOSS){const o=boss(s);if(s!==NS){o.x=P.x+80;o.f=-1;o.s='idle';o.tm=99}else{B.s='idle';B.t=99;B.x=P.x+90}
  RUN='exe.'+(s===NS?'count':o.t);window.__noCamp=0;P.hurt=0;P.hp=1;hurtP(9999);
  if(!SCN){RUNS.push({run:RUN,err:'no scene'});window.__noCamp=1;continue}
  play(9,()=>!SCN);window.__noCamp=1}
 for(const k of JNL){let s=k==='jcGate'?4:k==='castle'?NS:5,def;
  if(k==='jcRest')def={s:5,kind:'rest',goal:'rest',th:'meadow',name:'Rest',haz:''};
  else if(k==='jaSnow')def={s:6,kind:'normal',goal:'clear',th:'snow',name:'T',haz:''};
  else if(k==='jaStorm')def={s:6,kind:'normal',goal:'clear',th:'storm',name:'T',haz:''};
  fresh();keys();const from=routeOpts(3)[0];setupStage(s,def);cut=null;RUN='jn.'+k;window.__noCamp=0;
  try{jnBegin(from,k)}catch(e){RUNS.push({run:RUN,err:String(e)});window.__noCamp=1;continue}
  if(!jnOn()){RUNS.push({run:RUN,err:'no journey'});window.__noCamp=1;continue}
  play(12,()=>!jnOn());window.__noCamp=1}
 out.data.n=LOG.length;out.data.runs=RUNS.filter(r=>r.err);
 rec('recorded',LOG.length>0,{});
 const tb=document.createElement('pre');tb.id='__tab';tb.textContent=JSON.stringify({log:LOG,ev:EV,runs:RUNS});document.body.appendChild(tb);
}catch(e){rec('threw',false,String(e&&e.stack||e))}
finish()})();
