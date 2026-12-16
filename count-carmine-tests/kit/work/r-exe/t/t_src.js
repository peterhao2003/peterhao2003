/* r-exe probe: which deaths start an execution. On every boss island: the hazards and other foes the island can hold; then the hero (1 hp,
   no Second Wind/Helm) is killed by an ordinary zombie's touch, a lightning bolt zone and an eshot not from the boss; and Second Wind / Helm save first */
(function(){const out={steps:[],data:{}};const rec=(name,ok,info)=>out.steps.push({name,ok:!!ok,info:ok?undefined:info});
function finish(){out.errors=window.__errs;const p=document.createElement('pre');p.id='__t';p.textContent='B64['+btoa(unescape(encodeURIComponent(JSON.stringify(out))))+']';document.body.appendChild(p)}
try{window.requestAnimationFrame=()=>0;window.__noFast=1;const DT=1/60;
 const keys=()=>{for(const k in D)D[k]=0;for(const k in K)K[k]=0};
 const MT=['warlord','golem','archmage','necro','duelist','champion','count'];
 const setup=t=>{scDrop();window.__noCamp=1;localStorage.clear();readSave(1);cleanSave();readRun(1);save();startPlay();cut=null;keys();let o;
  if(t==='count'){setupStage(NS,routeOpts(NS)[0]);cut=null;o=B;B.s='idle';B.t=9;B.x=700;B.y=G-34}
  else{const s=+Object.keys(MINI).find(k=>MINI[k]===t);out.data[t+' route opts']=routeOpts(s).map(q=>q.haz+'/'+q.th+'/'+q.kind);setupStage(s);cut=null;gs.ev=null;o=enemies.find(e=>e.mini);o.y=G;o.x=700;o.px=700;o.s='idle';o.tm=9}
  P.x=300;P.y=G;P.on=true;P.vy=0;P.hurt=0;P.f=1;eshots=[];zones=[];window.__noCamp=0;return o};
 {scDrop();window.__noCamp=1;localStorage.clear();readSave(1);cleanSave();readRun(1);save();startPlay();cut=null;keys();setupStage(5);cut=null;gs.ev=null;enemies=[];window.__noCamp=0;
  P.x=300;P.y=G;P.on=true;P.hurt=0;P.hp=1;P.swUsed=1;P.hlUsed=1;const z=mk('zombie',P.x+10,G,{});enemies.push(z);let n=0;while(mode==='play'&&!SCN&&n<600){step(DT);n++}
  rec('an ordinary island: killed by a zombie, no scene, lose',!SCN&&mode==='lose',{mode,scn:!!SCN});
  scDrop();setupStage(5);cut=null;gs.ev=null;enemies=[];mode='play';P.x=300;P.y=G;P.on=true;P.hurt=0;P.hp=1;zones.push({bolt:1,x:P.x,r:44,t:.05,m:1.05,d:50});n=0;while(mode==='play'&&!SCN&&n<120){step(DT);n++}
  out.data['ordinary island lightning (info)']={mode,scn:!!SCN}}
 for(const t of MT){
  let o=setup(t);out.data[t+' island']={haz:CUR.haz,ev:gs.ev&&gs.ev.k,others:enemies.filter(e=>!e.mini).map(e=>e.t)};
  /* zombie touch */
  o=setup(t);const z=mk('zombie',P.x+10,G,{});z.d=0;enemies.push(z);P.hp=1;P.swUsed=1;P.hlUsed=1;let n=0;while(mode==='play'&&!SCN&&n<600){if(o===B){B.t=9;B.s='idle'}else{o.tm=9;o.s='idle'}step(DT);n++}
  rec(t+': killed by a zombie touch -> '+(SCN?'scene':mode),true);out.data[t+' zombie']=SCN?'scene '+SCN.k:mode;
  /* lightning zone */
  o=setup(t);P.hp=1;P.swUsed=1;P.hlUsed=1;zones.push({bolt:1,x:P.x,r:44,t:.05,m:1.05,d:50});n=0;while(mode==='play'&&!SCN&&n<120){if(o===B){B.t=9;B.s='idle'}else{o.tm=9;o.s='idle'}step(DT);n++}
  out.data[t+' bolt']=SCN?'scene '+SCN.k:mode;
  /* falling into a pit */
  o=setup(t);P.hp=1;P.swUsed=1;P.hlUsed=1;P.y=H+50;P.on=false;P.vy=100;n=0;while(mode==='play'&&!SCN&&n<120){step(DT);n++}
  out.data[t+' pit']=SCN?'scene '+SCN.k:mode;
  /* Second Wind, then Helm, then the execution */
  o=setup(t);P.sw=.3;P.swUsed=0;P.helm=1.5;P.hlUsed=0;P.hp=1;const dbg0={hurt:P.hurt,mode,cut:!!cut,tw:trWard(),hp:P.hp,mh:P.mh};P.hurt=0;hurtP(999);out.data[t+' dbg']=[dbg0,{hp:P.hp,sw:P.swUsed,hl:P.hlUsed,hurt:P.hurt,scn:!!SCN}];const a1=!SCN&&mode==='play'&&P.hp>0&&P.swUsed===1;
  P.hurt=0;hurtP(9999);const a2=!SCN&&mode==='play'&&P.hp>0&&P.hlUsed===1;P.hurt=0;hurtP(9999);const a3=!!SCN&&SCN.k==='exe';
  rec(t+': Second Wind saves first, then the Warded Helm, then the execution',a1&&a2&&a3,{a1,a2,a3,mode});
  if(SCN){let k=0;while(SCN&&k<900){step(DT);k++}}rec(t+': after it, lose',mode==='lose',{mode})}
 /* the boss caught mid-move: in the air (mini 120 up, the Count mid-dive), charging, the Count as bats and in phase 3: he ends on his floor, drawn as usual */
 for(const t of MT)for(const m of ['air','run','bats','ph3']){if(t!=='count'&&m==='bats')continue;const o=setup(t);
  if(t==='count'){if(m==='air'){B.y=G-34-140;B.s='dive1'}else if(m==='run'){B.s='lunge'}else if(m==='bats'){B.s='bats'}else{B.ph=3}}
  else{if(m==='air'){o.y=G-120;o.s='leap';o.vy=-50}else if(m==='run'){o.s='run';o.vx=o.f*300}else{o.ph=3}}
  P.hp=1;P.swUsed=1;P.hlUsed=1;P.hurt=0;hurtP(999);const sc=!!SCN;let n=0,err='';while(SCN&&n<900){step(DT);n++}
  const fy=t==='count'?B.y+34:o.y;const kf=P.scKO&&P.scKO.reFl;rec(t+' '+m+': scene, lose, boss at the end on the floor the hero lies on ('+Math.round(fy)+' / '+kf+'), no error',sc&&mode==='lose'&&Math.abs(fy-kf)<1.5&&!scErr,{sc,mode,fy,s:o.s,scErr:scErr.slice(0,200),inv:o.inv});scErr=''}
}catch(e){rec('threw '+String(e&&e.stack||e),0)}finish()})();
