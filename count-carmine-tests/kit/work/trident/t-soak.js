/* the Tidal Aegis blocks EVERY attack: each mini boss and Count Carmine fight a hero who stands still inside a bubble kept up for 15 s */
(function(){
const out={steps:[],data:{}};const rec=(name,ok,info)=>out.steps.push({name,ok:!!ok,info:ok?undefined:info});
function finish(){out.errors=window.__errs;const p=document.createElement('pre');p.id='__t';p.textContent='B64['+btoa(unescape(encodeURIComponent(JSON.stringify(out))))+']';document.body.appendChild(p)}
window.__noCamp=1;const DT=1/120,SEC=window.__soakSec||15;
const fresh=d=>{localStorage.clear();readSave(1);cleanSave();readRun(1);SAVE.dsel=d||0;DIFF=d||0;SAVE.wf[6]=1;SAVE.wl=[6,0];save();startPlay();cut=null};
const keys=()=>{for(const k in D)D[k]=0;for(const k in K)K[k]=0};
const soak=(name)=>{P.w=6;stats();P.hp=P.mh;P.hurt=0;P.stun=0;const hp0=P.hp;let st=0,jumps=[],blocks=0,px=P.x,t=0,minHp=P.hp;const ob=window.trWard;
 window.trWard=function(){const r=ob();if(r)blocks++;return r};
 try{while(t<SEC&&mode==='play'){P.trA=2;P.trSw=0;step(DT);t+=DT;minHp=Math.min(minHp,P.hp);st=Math.max(st,P.stun||0);
  if(Math.abs(P.x-px)>3)jumps.push(Math.round(t*100)/100+':'+Math.round(P.x-px));px=P.x;
  for(const o of enemies.concat(B?[B]:[]))if(o.mini||o===B){if(o.hp<o.mh*.3)o.hp=o.mh*.9}}}
 finally{window.trWard=ob}
 rec(name+': no damage in '+SEC+' s inside the bubble',minHp>=hp0-1e-9&&mode==='play',{minHp,hp0,mode});
 rec(name+': never stunned',st===0,{st});
 out.data[name]={blocks,moves:jumps.length,jumps:jumps.slice(0,8)}};
for(const d of [0,3])for(const t of ['warlord','archmage','golem','necro','duelist','champion']){
 try{fresh(d);keys();const s=+Object.keys(MINI).find(k=>MINI[k]===t);setupStage(s);cut=null;const mb=enemies.find(e=>e.mini);if(mb)P.x=clamp(mb.x-90,40,WW-40);soak(t+' d'+d)}catch(e){rec(t+' threw',false,String(e&&e.stack||e))}}
for(const d of [0,3]){try{fresh(d);keys();setupStage(NS,routeOpts(NS)[0]);cut=null;if(B)P.x=clamp(B.x-120,40,WW-40);soak('Count d'+d)}catch(e){rec('castle threw',false,String(e&&e.stack||e))}}
finish()})();
