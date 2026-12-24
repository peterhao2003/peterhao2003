/* every sound a scene asks for exists (found by robots that press random keys, 2026-12-24: the last punch of the bare hands' finisher asked for 'fin_fist_over', which nobody had made). The names a scene puts
   together while it runs cannot be read in the source (sound-names.js reads the others), so here every finisher of every weapon is played: on the six mini bosses, the Count and the three sea bosses,
   and the scenes in which the bosses beat the hero */
(function(){const out={steps:[],data:{}};const rec=(n,ok,info)=>out.steps.push({name:n,ok:!!ok,info:ok?undefined:info});
function finish(){window.__noCamp=1;out.errors=window.__errs;const p=document.createElement('pre');p.id='__t';p.textContent='B64['+btoa(unescape(encodeURIComponent(JSON.stringify(out))))+']';document.body.appendChild(p)}
try{window.__noCamp=1;window.__noFast=1;window.__srOn=1;window.__oqOn=1;window.requestAnimationFrame=()=>0;const WN=['sword','spear','axe','bow','daggers','rapier','trident',"Storm's Rage"];
 const miss={},asked=new Set();const s0=sfx;sfx=function(n){asked.add(n);if(!SFX[n])miss[n]=(miss[n]||0)+1;return s0.apply(this,arguments)};
 const arm=w=>{if(w==='fists'){SAVE.wf[4]=1;P.w=4;P.dg=0}else{SAVE.wf[w]=1;P.w=w;if(w===4)P.dg=2}stats();if(w==='fists')P.dg=0};
 const fresh=()=>{window.__noCamp=1;localStorage.clear();readSave(1);cleanSave();readRun(1);SAVE.oq=7;SAVE.dsel=0;DIFF=0;save();startPlay();cut=null;for(const k in D)D[k]=0;for(const k in K)K[k]=0};
 const play=()=>{let n=0;while(SCN&&n++<900)step(1/60);const e=scErr;scErr='';if(SCN)scEnd(true);return[n,e]};
 for(const who of ['warlord','archmage','golem','necro','duelist','champion','count']){const bad=[];let ran=0;for(const w of [0,1,2,3,4,5,6,7,'fists']){fresh();const cnt=who==='count';let o;for(const k in miss)delete miss[k];
   if(cnt){setupStage(NS,routeOpts(NS)[0]);cut=null;enemies=[]}else{setupStage(+Object.keys(MINI).find(k=>MINI[k]===who));cut=null}gs.ev=null;eshots=[];zones=[];P.x=430;P.y=G;P.on=true;P.f=1;arm(w);
   if(cnt){B.x=560;B.s='idle';B.t=99;step(1/60);o=B}else{o=enemies.find(e=>e.mini);enemies=[o];o.x=520;o.y=G;o.s='idle';o.tm=9;o.inv=o.guard=0;o.f=-1}arm(w);window.__noCamp=0;if(cnt){B.hp=0;check()}else{o.hp=1;hurtFoe(o,999,'H')}
   if(SCN)ran++;const [n,e]=play();window.__noCamp=1;for(const k in miss)bad.push((w==='fists'?'bare fists':WN[w])+': '+k);if(e)bad.push(e.slice(0,120))}
  rec((who==='count'?'the Count':EN[who].nm)+': nine finishers played, every sound exists',ran===9&&!bad.length,{ran,bad})}
 for(const L of [1,2,3]){const bad=[];let ran=0;for(const w of [0,1,2,3,4,5,6,7,'fists']){fresh();for(const k in miss)delete miss[k];setupStage(OQ_AT-1,oqDef(L));cut=null;gs.ev=null;P.x=L===3?1250:420;P.y=G;P.on=true;P.f=1;arm(w);const b=gs.oqB,rest=n=>{for(let i=0;i<n;i++){b.st.cd=1e9;P.hp=P.mh;step(1/60)}},one=()=>{const o=b.tg.find(z=>!z.dead&&!z.inv);o.hp=1;hurtFoe(o,999,'H')};rest(L===2?100:40);if(L===3)for(let k=0;k<2;k++){one();rest(170)}
   P.x=L===3?1290:P.x;arm(w);window.__noCamp=0;one();
   if(SCN)ran++;const [n,e]=play();window.__noCamp=1;for(const k in miss)bad.push((w==='fists'?'bare fists':WN[w])+': '+k);if(e||oqErr)bad.push((e||oqErr).slice(0,120));oqErr=''}rec(['the crab','the serpent','the Hydra'][L-1]+': nine finishers played, every sound exists',ran===9&&!bad.length,{ran,bad})}
 {const bad=[];let ran=0;for(const who of Object.keys(EXE)){fresh();for(const k in miss)delete miss[k];const cnt=who==='count'||who==='B';if(cnt){setupStage(NS,routeOpts(NS)[0]);cut=null;enemies=[];B.x=560;B.s='idle';B.t=99;step(1/60)}else{const st=Object.keys(MINI).find(k=>MINI[k]===who);if(st===undefined)continue;setupStage(+st);cut=null;const o=enemies.find(e=>e.mini);enemies=[o];o.x=520;o.y=G;o.s='idle';o.tm=9}
   P.x=430;P.y=G;P.on=true;P.hurt=0;P.dash=0;gs.qfArr=0;P.hp=1;window.__noCamp=0;hurtP(999);for(let i=0;i<20&&!SCN;i++)step(1/60);if(SCN)ran++;const [n,e]=play();window.__noCamp=1;for(const k in miss)bad.push(who+': '+k);if(e)bad.push(who+' '+e.slice(0,120))}out.data.exe=[Object.keys(EXE),ran];rec('the scenes in which a boss beats the hero ('+ran+'): every sound exists',ran>=5&&!bad.length,{ran,bad})}
 out.data.asked=asked.size;rec('the scenes asked for '+asked.size+' different sounds',asked.size>150,asked.size);sfx=s0;
 rec('no error',!window.__errs.length,window.__errs);
}catch(e){rec('THE TEST THREW',false,String(e&&e.stack||e).slice(0,900))}
finish()})();
