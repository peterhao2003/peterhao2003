/* The bosses' moves, told bigger (dr). The owner, 2026-12-22, twice: "also make boss moves more dramtic as well", "ALSO make their moves dramatic".
   Checked: every move of the six mini bosses (45 with their answers to a jumper) and the Count's: its wind-up darkens the stage and puts the light on the
   boss, its blow throws something up, nothing of it is left 4 s later, and drawing it makes no error; a new phase has its dark, its rays and its name;
   THE FIGHT IS THE SAME: the layer reads and never writes: run and drawn in more than a thousand moments, it leaves every number of hero, bosses, shots
   and zones as it was, and it has dice of its own (whole seeded plays were compared with the build before by hand: identical); the great moves are named
   once a fight; the whole picture flashes at most twice in a second, even in the rain of blood; with "reduce motion" on nothing knocks,
   flashes or holds; and a finishing scene begins with a clean stage */
(function(){const out={steps:[],data:{}};const rec=(n,ok,info)=>out.steps.push({name:n,ok:!!ok,info:ok?undefined:info});
function finish(){window.__noCamp=1;out.errors=window.__errs;const p=document.createElement('pre');p.id='__t';p.textContent='B64['+btoa(unescape(encodeURIComponent(JSON.stringify(out))))+']';document.body.appendChild(p)}
const mm=window.matchMedia;try{window.__noCamp=1;window.__noFast=1;window.requestAnimationFrame=()=>0;const DT=1/60,D1=out.data,r2=v=>Math.round(v*100)/100;let ts=performance.now();
 const keys=()=>{for(const k in D)D[k]=0;for(const k in K)K[k]=0};
 const stage=(who,ph,df)=>{localStorage.clear();readSave(1);cleanSave();readRun(1);SAVE.dsel=0;DIFF=df===undefined?1:df;save();startPlay();cut=null;keys();const cnt=who==='count';let o;if(cnt){setupStage(NS,routeOpts(NS)[0]);cut=null;enemies=[]}else{setupStage(+Object.keys(MINI).find(k=>MINI[k]===who));cut=null}
  gs.ev=null;eshots=[];zones=[];fade=0;P.w=0;stats();P.x=330;P.y=G;P.on=true;P.f=1;last=ts;if(cnt){o=B;B.x=480;B.ph=ph||3;B.guard=0;for(let i=0;i<20;i++){B.s='idle';B.t=99;tick()}}else{o=enemies.find(e=>e.mini);enemies=[o];o.x=480;o.y=G;if(ph)o.ph=ph;o.noG=1;o.guard=0;for(let i=0;i<20;i++){o.s='idle';o.tm=9;tick()}}flash=0;hst=0;return o};
 const tick=()=>{ts+=1000/60;P.hp=P.mh;P.hurt=9;P.stun=0;hst=0;frame(ts)};
 const PUN={warlord:'maHook',archmage:'maScythe',golem:'maGeyser',necro:'maGrasp',duelist:'maFlurry',champion:'maSky'},CM=['cast','wave','floor','geyser','dive','grab','blades','vortex','swarm','smash','lance','mirror','stars','cheq','brand','fleche','tide','cahawk','rain','orbs','nova','duel','waltz'];
 const watch=(o,sec)=>{const r={dk:0,on:0,fx:0,err:''};for(let t=0;t<sec;t+=DT){try{tick()}catch(e){r.err=String(e&&e.stack||e).slice(0,200);break}r.dk=Math.max(r.dk,DR.dk);if(DR.W&&DR.W.o===o)r.on=1;r.fx=Math.max(r.fx,DR.L.length)}return r};
 let bad=[],n=0;for(const who of [...Object.keys(PUN),'count'])for(const id of who==='count'?CM:MB[who].mv.map(m=>m[0]).concat(PUN[who])){const o=stage(who,who==='champion'?3:who==='count'?3:2);let e0='';try{if(who==='count'){B.bwl=0;B.f=-1;bossStart(id,-150)}else{o.bwl=0;maStart(o,id)}}catch(e){e0=String(e)}
  const r=watch(o,2.6);if(who==='count'){B.s='idle';B.t=99}else{o.s='idle';o.tm=99;o.run=null}eshots=[];zones=[];enemies=who==='count'?[]:[o];for(let i=0;i<150;i++){if(who==='count'){B.s='idle';B.t=99}else{o.s='idle';o.tm=99}tick()}r.left=DR.L.length;r.dk1=r2(DR.dk);r.dk=r2(r.dk);n++;D1[who+' '+id]=r;if(e0||r.err||r.dk<.12||!r.on||!r.fx||r.left||r.dk1>.02)bad.push([who,id,e0,r])}
 rec(n+' moves: each darkens the stage in its wind-up, throws something up, and leaves nothing behind',n>=70&&!bad.length,bad.slice(0,6));
 for(const who of ['warlord','golem','necro','count']){const o=stage(who,1);if(who==='count'){B.hp=B.mh*.6;check()}else{o.hp=o.mh*.45;hurtFoe(o,1,'L')}const r=watch(o,1);rec(who+': a new phase has the dark, the rays and a name',r.dk>.6&&DR.tt&&DR.tt.s.length>4&&r.err==='',{r,tt:DR.tt})}
 /* the layer looks and never touches: it is run and drawn many times in the middle of every kind of moment, and nothing of the fight changes but its own notes (dr..., and gx... that only pictures read) */
 {const own=o=>{const r={};for(const k of Object.keys(o))if(!/^dr[A-Z]|^gx/.test(k)){const v=o[k];if(typeof v==='number'||typeof v==='string'||typeof v==='boolean'||v===null||v===undefined)r[k]=v;else if(Array.isArray(v))r[k]=v.length}return JSON.stringify(r)};
  const all=()=>JSON.stringify([own(P),B?own(B):0,enemies.map(own),eshots.map(own),zones.map(own),pw.length,knives.length,timers.length,own(ST),own(SS),mode,cam,T]);let diff=[],m=0;
  for(const who of [...Object.keys(PUN),'count'])for(const id of who==='count'?['floor','smash','rain','tide']:MB[who].mv.slice(0,8).map(q=>q[0])){const o=stage(who,2);if(who==='count'){B.bwl=0;bossStart(id,-150)}else{o.bwl=0;maStart(o,id)}
   for(let i=0;i<100;i++){tick();if(i%4)continue;const a=all();for(let k=0;k<3;k++)drStep(1/120);drBack();drMid();drShots();drFront();const b=all();m++;if(a!==b&&diff.length<4)diff.push([who,id,i,a.length,b.length])}}
  const F=[drStep,tbBlast,drGo,tbCut,tbRush,tbBurst,tbAir,tbWave,drRun,drRoar,drName,drAdd,drKick,drBack,drMid,drShots,drFront,drRays,drCrack,drSlab];
  rec('the layer changes nothing of a fight: '+m+' moments, the hero, the bosses, their shots and zones the same after it ran',!diff.length&&m>1000,diff);
  rec('... and never rolls the fight\'s dice',F.every(f=>!/(?<![\w$])rnd\(|Math\.random/.test(f.toString())),F.filter(f=>/(?<![\w$])rnd\(|Math\.random/.test(f.toString())).map(f=>f.name))}
 /* names once a fight; flashes */
 {const o=stage('warlord',2);let names=0,was=null;for(let k=0;k<3;k++){o.bwl=0;maStart(o,'floor');for(let i=0;i<180;i++){tick();if(DR.tt&&DR.tt!==was){was=DR.tt;names++}}o.s='idle';o.tm=99}rec('a great move is named once a fight',names===1,{names})}
 {const o=stage('count',3);B.bwl=0;bossStart('rain',-150);const at=[];let was=null;for(let i=0;i<240;i++){tick();const f=DR.L.find(q=>q.k==='flash');if(f&&f!==was){was=f;at.push(i/60)}}let most=0;for(const a of at)most=Math.max(most,at.filter(b=>b>=a&&b<a+1).length);D1.flashes=at.map(r2);rec('the rain of blood: the picture flashes at most twice in any second',most<=2,{at,most})}
 /* less motion */
 window.matchMedia=q=>/reduced-motion/.test(q)?{matches:true}:mm.call(window,q);{const o=stage('golem',2);o.bwl=0;maStart(o,'floor');let k=0,h=0;for(let i=0;i<150;i++){ts+=1000/60;P.hp=P.mh;P.hurt=9;hst=0;frame(ts);k=Math.max(k,Math.abs(DR.kx)+Math.abs(DR.ky));h=Math.max(h,hst)}rec('with "reduce motion" on nothing knocks and nothing holds',k===0&&h===0,{k,h})}window.matchMedia=mm;
 /* a scene begins with a clean stage */
 {const o=stage('warlord',2);o.bwl=0;maStart(o,'floor');for(let i=0;i<40;i++)tick();const d0=DR.dk;window.__noCamp=0;o.hp=1;o.hf=0;o.inv=0;hurtFoe(o,999,'H');const sc=!!SCN;ts+=1000/60;hst=0;frame(ts);rec('killed in the middle of a wind-up: the scene begins with a clean stage',sc&&d0>.2&&DR.dk===0&&DR.L.length===0,{sc,d0,dk:DR.dk,n:DR.L.length});window.__noCamp=1;if(SCN)scEnd(true)}
 rec('no error',!(window.__errs&&window.__errs.length),window.__errs);
}catch(e){rec('threw',false,String(e&&e.stack||e))}window.matchMedia=mm;finish()})();
