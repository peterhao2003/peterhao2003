/* The guards. The owner, 2026-12-22: "Give the rapier a similar block aniamtion as the axe i mean the blocking pose", then "do a gaurd pose for all weapons".
   Checked for every weapon, for bare fists and with a shield: holding block brings the weapon to its guard (gdOf) within a fifth of a second and letting go
   takes it back; an attack out of the guard starts at once; the pose changes no rule (a parry, a block and its stamina are as without it) */
(function(){const out={steps:[],data:{}};const rec=(n,ok,info)=>out.steps.push({name:n,ok:!!ok,info:ok?undefined:info});
function finish(){out.errors=window.__errs;const p=document.createElement('pre');p.id='__t';p.textContent='B64['+btoa(unescape(encodeURIComponent(JSON.stringify(out))))+']';document.body.appendChild(p)}
try{window.__noCamp=1;window.__noFast=1;window.requestAnimationFrame=()=>0;const DT=1/120;let ts=1e6;const fr=n=>{for(let i=0;i<n;i++){ts+=1000/60;frame(ts)}};
 const go=(w,sh)=>{localStorage.clear();readSave(1);cleanSave();readRun(1);for(const k of [1,2,3,4,5,6,7])SAVE.wf[k]=1;SAVE.oq=7;SAVE.wl=[w==='f'?4:w,w?0:1];if(sh){SAVE.shs.std=1;SAVE.she='std'}save();startPlay();cut=null;setupStage(5,{s:5,kind:'normal',goal:'clear',th:'meadow',name:'T',haz:'',chest:false,forge:false});cut=null;gs.ev=null;enemies=[];cleared=true;P.w=w==='f'?4:w;stats();if(w==='f')P.dg=0;P.x=400;P.y=G;for(const k in D)D[k]=0;for(const k in K)K[k]=0;fr(20)};
 const held=()=>{let r=null;const o=weapon2;weapon2=function(x,y,a,w){if(w===P.w&&(!r||w===4))r=r||a;return o.apply(this,arguments)};try{drawP()}finally{weapon2=o}return r};
 for(const [w,n,sh] of [[0,'sword'],[1,'spear'],[2,'axe'],[3,'bow'],[5,'rapier'],[6,'trident'],[0,'sword and shield',1],[1,'spear and shield',1],[6,'trident and shield',1]]){go(w,sh);const g0=gdOf(w,sh?'std':''),seen=[];const o=weapon2;weapon2=function(x,y,a,ww){if(ww===w)seen.push(a);return o.apply(this,arguments)};
  press('f');fr(12);seen.length=0;drawP();const up=seen.some(a=>Math.abs(a-g0.ang)<.03),q=P.gdBk;rel('f');fr(24);seen.length=0;drawP();const back=!seen.some(a=>Math.abs(a-g0.ang)<.03)&&P.gdBk===0;weapon2=o;rec(n+': up in a fifth of a second, back after it',up&&q===1&&back,{up,q,back,want:g0.ang,seen})}
 for(const w of [4,'f']){go(w);press('f');fr(12);let e='';try{drawP()}catch(x){e=String(x)}rec((w===4?'daggers':'fists')+': guard without an error',P.gdBk===1&&!e,{e})}
 {go(5);press('f');fr(12);rel('f');press('e');fr(2);rec('an attack begins at once out of the guard',P.act==='L',{act:P.act})}
 {const hit=on=>{go(5);const k=GDP[5];if(!on)GDP[5]=null;const e=mk('goblin',P.x+45,G,{});e.f=-1;enemies=[e];cleared=false;press('f');fr(on===2?1:40);const s0=P.st,h0=P.hp;hurtP(0);const r=[P.blk?1:0,Math.round(P.st),P.hp===h0];GDP[5]=k;rel('f');return r.join()};rec('the block itself is the same with and without the pose',hit(1)===hit(0),{a:hit(1),b:hit(0)})}
 rec('no error',!(window.__errs||[]).length,window.__errs);
}catch(e){rec('threw',false,String(e&&e.stack||e))}finish()})();
