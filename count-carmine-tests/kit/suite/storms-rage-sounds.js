/* Storm's Rage has sounds of its own. Until 2026-12-22 it borrowed the axe's swings, the Storm boon's zap and the weather's thunder. Each move is played
   here and must ask for its own sound, as often as it happens and never on two ticks running, and for none of the borrowed ones; each new name has a recording,
   an older recipe to stand in, and words for the Sound tab that do not give the weapon away. */
(function(){const out={steps:[],data:{}};const rec=(n,ok,info)=>out.steps.push({name:n,ok:!!ok,info:ok?undefined:info});
function finish(){out.errors=window.__errs;const p=document.createElement('pre');p.id='__t';p.textContent='B64['+btoa(unescape(encodeURIComponent(JSON.stringify(out))))+']';document.body.appendChild(p)}
try{window.__noCamp=1;window.requestAnimationFrame=()=>0;window.__srOn=1;const DT=1/120,keys=()=>{for(const k in D)D[k]=0;for(const k in K)K[k]=0};let clock=0,C={};const s0=sfx;
 sfx=function(n,o){const q=C[n]||(C[n]={c:0,run:0,last:-9});if(clock-q.last<DT*1.5)q.run++;q.c++;q.last=clock;return s0.apply(this,arguments)};
 const BOR=['sw2_zap','swing_axe','swing_axe_heavy','sw2_axe_ground','thunder_strike','skill_quake'];
 const isle=(haz,foe,x)=>{localStorage.clear();readSave(1);cleanSave();readRun(1);SAVE.wf={1:1,2:1,3:1,4:1,5:1,6:1,7:1};SAVE.oq=7;SAVE.dsel=0;DIFF=0;save();startPlay();cut=null;setupStage(5,{s:5,kind:'normal',goal:'clear',th:haz==='flood'?'lagoon':'meadow',name:'T',haz:haz||'',chest:false,forge:false});cut=null;keys();gs.ev=null;fade=0;PL=[];enemies=[];eshots=[];zones=[];P.w=7;stats();P.hp=P.mh=9999;P.st=P.ms=999;P.x=600;P.y=G;P.on=true;P.vy=0;P.f=1;P.cds=P.cds.map(()=>0);P.acd=0;P.srX=null;P.srQ=0;P.fst=0;if(foe){const e=mk('zombie',x||660,G,{});e.hp=e.mh=1e6;e.sp=0;enemies.push(e)}else{const e=mk('zombie',WW-60,G,{});e.hp=e.mh=1e6;e.sp=0;enemies.push(e)}};
 const go=(sec,f)=>{C={};for(let i=0;i<sec*120;i++){for(const e of enemies){e.s='idle';e.tm=9}P.hp=P.mh;P.st=P.ms;if(f)f(i);step(DT);clock+=DT}const r={};for(const k in C)if(k.startsWith('sr_')||BOR.includes(k))r[k]=C[k].c;return r};
 const n=(r,k)=>r[k]||0,bor=r=>BOR.filter(k=>r[k]),runs=()=>Object.keys(C).filter(k=>k.startsWith('sr_')&&C[k].run>0),all={};
 const chk=(nm,r,ok)=>{all[nm]=r;rec(nm,ok&&!bor(r).length&&!runs().length,{r,borrowed:bor(r),twice:runs()})};
 isle('',1);chk('three light attacks: three swings of its own',go(2.6,i=>{if(i%90===10&&i<270)D.e=.15}),C.sr_swing&&C.sr_swing.c===3);
 isle('',1);chk('a heavy attack: its own great swing, and the bolt into the ground',go(1.6,i=>{if(i===10)D.r=.15}),C.sr_swing_heavy&&C.sr_swing_heavy.c===1&&C.sr_ground&&C.sr_ground.c===1);
 isle('',1);chk('G tapped: the lightning gathers, then its own bolt',go(1.6,i=>{if(i===10)D.g=.15}),C.sr_gather&&C.sr_gather.c===1&&C.sr_bolt&&C.sr_bolt.c===1);
 isle('',1);{const r=go(4.5,i=>{if(i===10){D.g=2;K.g=1}if(i===420)K.g=0});chk('G held: bolts, the leap, the great fall, the cracks',r,n(r,'sr_bolt')+n(r,'sr_bolt_small')>=5&&n(r,'sr_leap')===1&&n(r,'sr_fall')===1&&n(r,'sr_crack')>=3)}
 isle('',1);{const r=go(1.6,i=>{if(i===2){P.vy=-520;P.on=false}if(i===30)D.r=.15});chk('the Air Smash: its bolt and its landing',r,n(r,'sr_dive_bolt')===1&&n(r,'sr_dive_land')===1)}
 isle('',0);{const r=go(1.5,i=>{if(i===10)D.q=.15});chk('Q into the open: thrown, flying, planted in the ground',r,n(r,'sr_throw')===1&&n(r,'sr_fly')===1&&n(r,'sr_plant')===1);const r2=go(2,i=>{if(i===5)D.q=.15});chk('Q again: called back and caught',r2,n(r2,'sr_call')===1&&n(r2,'sr_catch')===1)}
 isle('',1,760);{const r=go(1.2,i=>{if(i===10)D.q=.15});chk('Q at a foe: it sticks',r,n(r,'sr_stick')===1);const r2=go(2.4,i=>{if(i===5)D.q=.15});chk('Q again: the foe is pulled along, then the axe is caught',r2,n(r2,'sr_yank')===1&&n(r2,'sr_catch')===1)}
 isle('flood',1);{const r=go(1.6,i=>{P.y=G;P.vy=0;P.on=true;if(i===20)D.r=.15});chk('in water: a heavy blow shocks it',r,n(r,'sr_shock')===1)}
 isle('flood',1);{const r=go(2,i=>{if(i<20){P.y=G-70;P.vy=0;P.on=false}if(i===20)D.r=.15});chk('in water: the Air Smash has its bolt too',r,n(r,'sr_dive_bolt')===1)}
 isle('',1);{C={};srRodHit(P.x);const r={};for(const k in C)r[k]=C[k].c;chk('a storm\'s bolt goes into the axe',r,n(r,'sr_charged')===1)}
 out.data=all;const NEW=Object.keys(SFX).filter(k=>/^sr_/.test(k));
 rec('its '+NEW.length+' sounds all play recordings and have an older recipe to stand in',NEW.length>=22&&NEW.every(k=>SFX[k].L.some(L=>L.smp)&&SFX[k].A&&Array.isArray(SFX[k].A.L)&&!SFX[k].A.L.some(L=>L.smp)),NEW.filter(k=>!(SFX[k].A)));
 rec('their words in the Sound tab do not name the weapon',NEW.every(k=>SFX[k].w&&!/storm.s rage|storm/i.test(SFX[k].w)&&!/storm.s rage/i.test(snGroup(k))),NEW.map(k=>[k,SFX[k].w,snGroup(k)]));sfx=s0;
}catch(e){rec('threw',false,String(e&&e.stack||e))}finish()})();
