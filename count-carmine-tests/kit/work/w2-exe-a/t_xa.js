/* w2-exe-a: the Warlord's and the Golem's executions (EXE.warlord, EXE.golem).
   Runs on base.html too (the generic execution plays there): cmp.py compares the digests data.D, which must be equal (the game ends in exactly
   the state base reaches). On page.html it also checks: the right scene, its length, no error thrown inside it (the engine would swallow it),
   drawing during the scene and under the panel, Enter and noScene() skip it, the natural end leaves the boss exactly where a skip does,
   every layout (near, far, against a wall, in the air, on each side, every weapon and fists, golem phase 2 and caught rolling),
   and Second Wind and the Warded Helm still save the hero first. */
(function(){
const out={steps:[],data:{}};const rec=(name,ok,info)=>out.steps.push({name,ok:!!ok,info:ok?undefined:info});
function finish(){out.errors=window.__errs;const p=document.createElement('pre');p.id='__t';p.textContent='B64['+btoa(unescape(encodeURIComponent(JSON.stringify(out))))+']';document.body.appendChild(p)}
try{
 window.requestAnimationFrame=()=>0;window.__noFast=1;
 const HAS=typeof EXE==='object'&&!!EXE.warlord,DT=1/120,sc=()=>typeof SCN!=='undefined'&&!!SCN;
 const keys=()=>{for(const k in D)D[k]=0;for(const k in K)K[k]=0};
 const fresh=d=>{window.__noCamp=1;localStorage.clear();readSave(1);cleanSave();readRun(1);SAVE.dsel=d||0;DIFF=d||0;save();startPlay();cut=null};
 const mini=(t,o2)=>{o2=o2||{};fresh(0);keys();const s=+Object.keys(MINI).find(k=>MINI[k]===t);setupStage(s);cut=null;gs.ev=null;const o=enemies.find(e=>e.mini);
  o.x=o2.ox||520;o.y=G;o.s='idle';o.tm=9;P.x=o2.px||440;P.y=G;P.on=true;P.vy=0;P.f=P.x<o.x?1:-1;P.hurt=0;if(o2.ph)o.ph=o2.ph;if(o2.roll)o.roll=1;
  if(o2.air){P.y=G-o2.air;P.on=false}if(o2.w!==undefined)P.w=o2.w;if(o2.fists){P.w=4;P.dg=0}saveRun(true);return o};
 let draws=0,derr='';const dr=()=>{try{draw()}catch(e){derr=String(e&&e.stack||e)}};
 const tick=()=>{step(DT);if(sc()&&(++draws%4===0))dr()};
 const play=(m,tmax,at)=>{let t=0,dur=0;at=at||.6;
  while(t<tmax){if(sc()){dur+=DT;if(m==='enter'&&dur>at&&dur<at+DT*1.5)press('enter');if(m==='nos'&&dur>at)window.__noCamp=1}
   tick();t+=DT;if(K.enter)rel('enter');if(mode!=='play'&&!sc())break}
  window.__noCamp=1;return{dur:+dur.toFixed(3)}};
 const dg=()=>({mode,hp:P.hp,run:RUN===null,taken:Math.round(ST.taken),kills:ST.kills,alive:enemies.filter(e=>!e.dead).length,
  ens:enemies.length,es:eshots.length,zn:zones.length,tm:timers.length,msg:msg.t,cleared,ch:chests.length,races:SAVE.races.length,wf:JSON.stringify(SAVE.wf),tier:SAVE.tier|0});
 const bs=o=>({x:Math.round(o.x*100)/100,f:o.f,s:o.s,inv:o.inv|0,af:o.af,roll:o.roll|0,tel:o.tel,y:o.y});
 const LEN={warlord:4.1,golem:4.2},D0={};
 /* the killing blow: a plain hit at 1 health, with a foe shot in flight that must be back afterwards */
 const kill=m=>{P.hp=1;eshots.push({x:P.x+300,y:G-40,vx:-10,vy:0,d:5,l:9});if(m!=='off')window.__noCamp=0;hurtP(30)};
 for(const t of ['warlord','golem']){const ends={};
  for(const m of ['off','end','enter','nos']){
   const o=mini(t);kill(m);const st0=sc(),k=st0?SCN.c.t:'',runIn=RUN===null,s0=SCN;scErr&&(scErr='');
   rec(t+' '+m+': '+(m==='off'?'no scene when scenes are off':'an execution starts when the hero falls'),m==='off'?!st0:st0,{st0,mode});
   if(m!=='off'){rec(t+' '+m+': the run is over at once',runIn,{});rec(t+' '+m+': the game still shows play while it runs',mode==='play',{mode})}
   if(HAS&&m!=='off')rec(t+' '+m+': it is the '+t+"'s own scene ("+LEN[t]+' s)',k===t&&s0&&s0.d===LEN[t],{k,d:s0&&s0.d});
   derr='';const r=play(m,8);D0[t+'/'+m]=dg();
   if(HAS&&m==='end')rec(t+': it ends by itself after its full length',Math.abs(r.dur-LEN[t])<.03,r);
   if(m==='enter'||m==='nos')rec(t+' '+m+': skipped at once',r.dur<.65,r);
   rec(t+' '+m+': the hero is defeated (mode lose, 0 health)',mode==='lose'&&P.hp===0,{mode,hp:P.hp});
   rec(t+' '+m+': the foe shot in flight is back',eshots.length===1,{n:eshots.length});
   rec(t+' '+m+': nothing left behind, no error inside the scene or its drawing',PZ===null&&!sc()&&!scErr&&!derr,{PZ,scErr,derr});
   if(HAS&&m!=='off'&&m!=='nos'){ends[m]={b:bs(o),px:P.x,ko:!!P.scKO};
    /* under the panel: the end picture draws without error, with its own drawings */
    const q=P.scKO;let e2='';try{draw();if(q&&q.xaKD)q.xaKD();if(q&&q.xaKF)q.xaKF()}catch(e){e2=String(e&&e.stack||e)}
    rec(t+' '+m+': the Defeated picture draws (with its '+(t==='golem'?'cairn':'smear, pool and weapon')+')',!e2&&!scErr&&q&&(t==='golem'?!!q.xaKF:!!q.xaKD),{e2,scErr,q:!!q})
    rec(t+' '+m+': the boss is drawn by the game again',!o.inv&&!o.roll&&o.s==='idle'&&!(o.af>0),bs(o))}}
  if(HAS){rec(t+': the natural end leaves boss and hero exactly where a skip does',JSON.stringify(ends.end)===JSON.stringify(ends.enter),ends);
   /* an early skip (during beat 0, at 0.1 s) too */
   const o=mini(t);kill('enter');play('enter',8,.1);rec(t+': a skip at 0.1 s ends the same way',JSON.stringify({b:bs(o),px:P.x,ko:!!P.scKO})===JSON.stringify(ends.end),{b:bs(o),px:P.x,e:ends.end})}}
 /* layouts (a mini boss island is 1000 wide): each one plays to the end with draws; no error, the hero and boss end inside the arena, the boss on his floor */
 const LAY=[['warlord near (40, steps back)',{px:480}],['warlord far (800, walks in)',{px:900,ox:100}],['warlord hero on his left',{px:300}],
  ['warlord against the left wall',{px:60,ox:130}],['warlord between hero and wall (mirrors through the hero)',{px:100,ox:60}],['golem between hero and wall (mirrors)',{px:120,ox:50}],['warlord against the right wall',{px:950,ox:870}],['warlord, hero killed in the air',{air:90}],
  ['warlord, fists',{fists:1}],['warlord, bow',{w:3}],['warlord, daggers',{w:4}],['warlord, rapier',{w:5}],['warlord, trident',{w:6}],['warlord, spear',{w:1}],['warlord, axe',{w:2}],
  ['golem near (40, rolls)',{px:480}],['golem far (600, rolls)',{px:700,ox:100}],['golem hero on his left',{px:380}],['golem against the right wall (mirrors)',{px:940,ox:800}],
  ['golem against the left wall',{px:50,ox:180}],['golem, hero killed in the air',{air:120}],['golem phase 2',{ph:2}],['golem caught rolling',{roll:1}],['golem, bow',{w:3}]];
 for(const [n,o2] of LAY){const t=n.split(/[ ,]/)[0],o=mini(t,o2);if(o2.ox)o.x=o2.ox;kill('end');scErr='';derr='';const st=sc(),r=play('end',8);
  const ok=st&&!scErr&&!derr&&mode==='lose'&&P.x>=20&&P.x<=WW-20&&o.x>=20&&o.x<=WW-20&&Math.abs(o.y-G)<1&&P.scKO;
  let e2='';try{draw()}catch(e){e2=String(e)}
  rec('layout '+n+': plays through and ends cleanly',ok&&!e2&&(!HAS||Math.abs(r.dur-LEN[t])<.03),{st,scErr,derr,e2,mode,px:P.x,ox:o.x,oy:o.y,dur:r.dur});
  if(HAS)out.data[n]={px:Math.round(P.x),ox:Math.round(o.x),f:o.f,kof:P.scKO&&P.scKO.f}}
 /* Second Wind and the Warded Helm save the hero first: no scene; the next killing blow plays it */
 for(const t of ['warlord','golem'])for(const k of ['sw','helm']){mini(t);window.__noCamp=0;if(k==='sw')P.sw=.3;else P.helm=1.5;P.hp=1;hurtP(30);
  rec(t+' '+k+': the hero is saved, no scene',P.hp>0&&mode==='play'&&!sc(),{hp:P.hp,mode,sc:sc()});
  P.hurt=0;P.hp=1;hurtP(30);rec(t+' '+k+': the next killing blow plays the execution',sc()&&(!HAS||SCN.c.t===t),{});play('end',8);
  rec(t+' '+k+': and then the hero is defeated',mode==='lose',{mode});D0['ls/'+t+'/'+k]=dg()}
 /* every sound these scenes play has a recipe */
 if(HAS){const src=String(EXE.warlord)+String(EXE.golem),names=[...new Set((src.match(/sfx\('([a-z_]+)'/g)||[]).map(s=>s.slice(5,-1)))];
  rec('every sound of the two scenes has a recipe ('+names.length+')',names.length>=15&&names.every(n=>SFX[n]&&Array.isArray(SFX[n].L)),names.filter(n=>!SFX[n]))}
 out.data.draws=draws;out.data.D=D0;
}catch(e){rec('threw',false,String(e&&e.stack||e))}
finish()})();
