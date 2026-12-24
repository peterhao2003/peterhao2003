/* The three sea beasts beat the hero (exs). The owner, 2026-12-25: "also add boss finishers to sea monsters", "i want it to be dramatic".
   Checked for the Bell Crab, the Sea Serpent and the Hydra: a deadly blow of the beast (its attack, through oqResolve) begins a scene of its own (k 'exe'),
   in which the beast is painted by the scene alone; it runs without an error, lasts no longer than 6.4 s for the player and ends in the Defeated screen;
   Enter skips it at once, and that Enter does not also leave the Defeated screen; a death without scenes, a scene played and a scene skipped leave the same
   saves, the same run and the same quest state; running out of air begins no scene (washed ashore as always, and with OQ_OUT 'lose' the plain defeat);
   the scene plays with every weapon, at both ends of the hall, with the crab and the serpent in their second phase and the Hydra with three, two and one
   head; and no more than six sounds are asked for in any second of it */
(function(){const out={steps:[],data:{}};const rec=(n,ok,info)=>out.steps.push({name:n,ok:!!ok,info:ok?undefined:info});
function finish(){window.__noCamp=1;out.errors=window.__errs;const p=document.createElement('pre');p.id='__t';p.textContent='B64['+btoa(unescape(encodeURIComponent(JSON.stringify(out))))+']';document.body.appendChild(p)}
window.requestAnimationFrame=()=>0;
try{window.__noFast=1;const DT=1/60,NM=['','the crab','the serpent','the Hydra'],keys=()=>{for(const k in D)D[k]=0;for(const k in K)K[k]=0};let ts=1e6,now=0;
 const snd=[],sf=sfx;sfx=function(n){snd.push([now,n]);return sf.apply(this,arguments)};
 const fresh=(L,w,scn,race)=>{window.__noCamp=1;localStorage.clear();readSave(1);cleanSave();readRun(1);for(const k of [1,2,3,4,5,6,7])SAVE.wf[k]=1;SAVE.oq=0;const W0=w==='fists'?4:w;SAVE.wl=[W0,W0?0:1];SAVE.dsel=1;if(race){SAVE.race=race;SAVE.races=[race]}cleanSave();save();scErr='';oqErr='';startPlay();cut=null;P.w=W0;stats();if(w==='fists')P.dg=0;setupStage(OQ_AT-1,oqDef(L));cut=null;gs.ev=null;fade=0;P.hp=P.mh;keys();window.__noCamp=scn?0:1;return gs.oqB};
 const go=(sec,fn)=>{for(let t=0;t<sec-1e-9;t+=DT){ts+=1000/60;now+=DT;frame(ts);if(fn&&fn(t)===false)return t}return sec};
 const kill=()=>{P.hurt=0;P.swUsed=1;P.hlUsed=1;P.hp=1;oqResolve({x:P.x,y:P.y-26,r:60,d:1,pc:9,unb:1,hide:0})};
 const strip=s=>String(s).replace(/\d{11,}/g,'#'),state=()=>{const o={};for(let i=0;i<localStorage.length;i++){const k=localStorage.key(i);if(k!=='cc_slots')o[k]=strip(localStorage.getItem(k))}   /* the slots' list is only written when its line changes, and the list in memory outlives localStorage.clear(): its line is compared instead (slot) */return JSON.stringify({mode,ls:Object.keys(o).sort().map(k=>[k,o[k]]),oq:CUR.oq,out:CUR.oqOut||0,goal:CUR.goal,cleared,exit,dead:gs.oqB.dead,won:gs.oqB.won,gone:gs.oqB.gone,sv:SAVE.oq,hp:P.hp,run:RUN===null?null:1,kills:ST.kills,slot:slotOf(SLOT).sum,sum:slotSum(SLOT).text})};
 const ev=k=>document.body.dispatchEvent(new KeyboardEvent(k,{key:'Enter',bubbles:true,cancelable:true}));
 for(const L of [1,2,3]){const id=NM[L];
  /* a: without scenes */
  let b=fresh(L,0,0);go(.5);kill();const m0=mode;go(.3);const A=state();rec(id+': without scenes the blow ends in the Defeated screen at once',m0==='lose'&&!SCN,{m0});
  /* b: the scene, played */
  b=fresh(L,0,1);go(.5);snd.length=0;const t0=now;kill();const s=SCN;rec(id+': its blow begins a scene of its own',!!s&&s.k==='exe'&&mode==='play'&&b.oqfOn===1,{mode,scErr});
  let seen=0,pz=0;const t=go(8,()=>{if(SCN===s){seen++;if(PZ)pz++}return mode!=='lose'});go(.4);const Bs=state();
  out.data[id+' seconds for the player']=+t.toFixed(2);rec(id+': it plays to its end and ends in the Defeated screen, in at most 6.4 s',mode==='lose'&&!SCN&&t>3&&t<=6.4,{t,mode});
  rec(id+': the scene poses the hero all the way, and its last picture stays (the beast is painted by it)',pz>=seen-2&&typeof b.exsS==='function'&&!b.oqfOn&&!!P.scKO,{seen,pz});
  {let mx=0;const q=snd.filter(e=>e[0]>=t0);for(let i=0;i<q.length;i++){let n=0;for(let j=i;j<q.length&&q[j][0]<q[i][0]+1;j++)n++;mx=Math.max(mx,n)}out.data[id+' sounds']=q.map(e=>e[1]).join(' ');rec(id+': never more than six sounds in a second',mx<=6&&q.length>=5,{mx,n:q.length})}
  rec(id+': the same saves, run and quest state as a death without the scene',A===Bs,(i=>({at:i,A:A.slice(i-90,i+90),B:Bs.slice(i-90,i+90)}))([...A].findIndex((c,i)=>c!==Bs[i])));
  /* c: skipped */
  b=fresh(L,0,1);go(.5);kill();go(.8);const s2=SCN;ev('keydown');go(DT);ev('keyup');const m1=mode,g1=!SCN;go(.6);const Cs=state();
  rec(id+': Enter skips it at once, and stays on the Defeated screen',!!s2&&m1==='lose'&&g1&&mode==='lose',{m1,mode});
  rec(id+': skipped, the same state again',A===Cs,(i=>({at:i,A:A.slice(i-90,i+90),C:Cs.slice(i-90,i+90)}))([...A].findIndex((c,i)=>c!==Cs[i])));
  /* d: out of air */
  b=fresh(L,0,1);go(.5);gs.oqT=.05;let sc=0;go(1.2,()=>{if(SCN&&SCN.k==='exe')sc++});rec(id+': out of air begins no scene (washed ashore)',!sc&&mode==='play'&&!!CUR.oqOut,{sc,mode});
  {const o0=OQ_OUT;OQ_OUT='lose';b=fresh(L,0,1);go(.5);gs.oqT=.05;sc=0;go(1.2,()=>{if(SCN)sc++});OQ_OUT=o0;rec(id+': drowned (OQ_OUT lose): the plain defeat, no scene',!sc&&mode==='lose'&&!b.exsS,{sc,mode})}
 }
 /* every weapon, both ends of the hall, the later phases */
 {const bad=[];let n=0;const run=(L,w,pre,race)=>{const b=fresh(L,w,1,race);go(.4);if(pre)pre(b);go(.1);kill();const s=SCN;let fr=0;const t=go(8,()=>{fr++;return mode!=='lose'});n++;if(!s||s.k!=='exe'||mode!=='lose'||t>6.4||scErr||oqErr||window.__errs.length)bad.push({L,w,t,mode,scErr,oqErr,e:window.__errs.slice(0,2)})};
  const WL=[0,1,2,3,4,5,6,7,'fists'];WL.forEach((w,i)=>run(1+i%3,w,i%2?b=>{P.x=30;P.y=G-200}:b=>{P.x=WW-40;P.y=G},['','sylph','fish','wolfkin','goblin'][i%5]));
  run(1,1,b=>{oqcPh2(b);P.x=WW/2;P.y=G-230});run(2,6,b=>{b.st.ph=2;P.y=90});
  run(3,0,b=>{hurtFoe(b.tg[0],1e6,'H');go(3.5);P.x=120});run(3,2,b=>{hurtFoe(b.tg[0],1e6,'H');go(3.5);hurtFoe(b.tg[1],1e6,'H');go(3.5);P.x=OQH.XR-4;P.y=G-150});
  out.data.runs=n;rec('with every weapon, at both ends of the hall, in the later phases: the scene plays to the Defeated screen without an error',n===13&&!bad.length,bad)}
 /* killed by the beast's OWN attack (its hit code runs in the tick the scene begins) */
 for(const L of [1,2,3]){const b=fresh(L,0,1),st=b.st;go(.3);snd.length=0;let s=null,t0=0;const stay=()=>{P.hurt=0;P.swUsed=1;P.hlUsed=1;P.hp=1;P.blk=0;if(L===1){P.x=clamp(st.x+(st.f||-1)*70,30,WW-30);P.y=G}else if(L===2){P.y=G}else{P.x=OQH.HOME[0][0]-60;P.y=G-60}};
  go(40,()=>{if(SCN){s=SCN;t0=now;return false}if(mode!=='play')return false;stay();if(st.cd>.3)st.cd=.3});
  const how=L===1?st.k:L===2?st.atk:(st.hd.find(h=>h.a)||{a:{f:'?'}}).a.f;let t=go(8,()=>mode!=='lose');const q=snd.filter(e=>e[0]>=t0-.02);let mx=0;for(let i=0;i<q.length;i++){let n=0;for(let j=i;j<q.length&&q[j][0]<q[i][0]+1;j++)n++;mx=Math.max(mx,n)}
  out.data[NM[L]+' own attack']={how,t:+t.toFixed(2),mx,snd:q.map(e=>e[1]).join(' ')};
  rec(NM[L]+': killed by its own attack, the scene plays to the Defeated screen, no error, at most six sounds a second',!!s&&s.k==='exe'&&mode==='lose'&&t<=6.4&&mx<=6&&!scErr&&!oqErr&&!window.__errs.length,{how,t,mx,mode,scErr,oqErr,q:q.map(e=>e[1]).join(' ')})}
 sfx=sf;rec('no error',!window.__errs.length&&!scErr&&!oqErr,[window.__errs,scErr,oqErr]);
}catch(e){rec('THE TEST THREW',false,String(e&&e.stack||e).slice(0,900))}
finish()})();
