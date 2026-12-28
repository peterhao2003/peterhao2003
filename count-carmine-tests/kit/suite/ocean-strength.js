/* How strong the three sea bosses are. The owner, 2026-12-22: "Also they are so weak, make them have 5x health and 3.5x damage and for god 6xhelath and 4.5x
   damage" (OQ_PW, oqPw: in oqTgt and in oqResolve, the one place where a sea attack meets the hero). Checked: the health of every target of all three
   on Hard and on God against the numbers before; what one hit of every share of max health takes, before and after; a hit whose share is over the whole
   health ends a hero at full health; hiding behind a pillar, a block and a parry still save them whole; the clocks are as they were; every boss can still
   be beaten: with its health gone the way goes on.
   Since 2.9.1 every enemy has more health by difficulty (DIFU; the owner, 2026-12-28: "give all enimies on easy 10% more hp give all on normal 15% on hard 20% on god 30%"):
   on Hard 20 % and on God 30 % come on top of the 5 and 6 times. The damage and the clocks are as they were */
(function(){const out={steps:[],data:{}};const rec=(n,ok,info)=>out.steps.push({name:n,ok:!!ok,info:ok?undefined:info});
function finish(){out.errors=window.__errs;const p=document.createElement('pre');p.id='__t';p.textContent='B64['+btoa(unescape(encodeURIComponent(JSON.stringify(out))))+']';document.body.appendChild(p)}
try{window.__noCamp=1;window.__noFast=1;window.requestAnimationFrame=()=>0;window.__oqOn=1;const DT=1/120,D1=out.data;
 const fresh=d=>{localStorage.clear();readSave(1);cleanSave();readRun(1);SAVE.dsel=d;DIFF=d;cleanSave();save();startPlay();cut=null};
 const keys=()=>{for(const k in D)D[k]=0;for(const k in K)K[k]=0};
 const ocean=(L,d)=>{fresh(d);keys();setupStage(OQ_AT-1,oqDef(L));cut=null;P.x=400;P.y=G;P.on=true;P.vy=0;P.hp=P.mh;P.st=P.ms;if(gs.oqB)gs.oqB.st.cd=1e9;return gs.oqB};
 const run=(sec,f)=>{for(let t=0;t<sec;t+=DT){if(f)f();step(DT);if(mode!=='play')return}};
 const BASE=[[1800],[2100],[800,900,1000]],NM=['the Bell Crab','the Sea Serpent','the Hydra'],LIM=[240,270,330];
 for(const d of [2,3])for(let L=1;L<=3;L++){const b=ocean(L,d),hp=b.tg.map(o=>o.mh),want=BASE[L-1].map(v=>Math.round(v*(d===3?1.25*6*1.3:5*1.2)));D1[NM[L-1]+(d===3?' God':' Hard')]=hp;
  rec(NM[L-1]+' on '+(d===3?'God: 6 times the health it had and 30':'Hard: 5 times the health it had and 20')+' % more on top (2.9.1), and the clock as it was ('+LIM[L-1]+' s)',hp.join()===want.join()&&b.tg.every(o=>o.hp===o.mh)&&(gs.oqT0===LIM[L-1]),{hp,want,t:gs.oqT0})}
 /* one hit of a share pc of max health, the hero free of perks and relics */
 const hit=(d,pc,f)=>{ocean(1,d);run(.9);P.hurt=0;P.hp=P.mh;keys();if(f)f();const w=oqWarn(f&&f.blue?'w':'r',{x:0,y:0,w:WW,h:G+10,pc,d:0,unb:f&&f.blue?false:true,hide:!!(f&&f.pillar)},.1);let t=0;while(!w.done&&t<6){if(f&&f.each)f.each(w);step(DT);t+=DT;if(mode!=='play')break}return{lost:(P.mh-P.hp)/P.mh,res:w.res,mode}};
 for(const [d,k] of [[2,3.5],[3,4.5]]){const n=d===3?'God':'Hard';for(const pc of [.09,.16,.2]){const r=D1['hit '+n+' '+pc]=hit(d,pc);rec(n+': an attack worth '+Math.round(pc*100)+'% of max health now takes '+k+' times that',r.res===1&&Math.abs(r.lost-pc*k)<.012&&r.mode==='play',r)}
  const r=D1['kill '+n]=hit(d,.38);rec(n+': the great attack to hide from ends a hero at full health',r.mode==='lose',r)}
 {const f=()=>{P.x=gs.oqPil[1].x;D.h=.15};f.pillar=1;f.each=()=>{K.h=1};const r=D1.hide=hit(3,.38,f);rec('God: hidden behind a pillar it misses altogether',r.res===4&&r.lost===0&&r.mode==='play',r)}
 {const f=()=>{};f.blue=1;f.each=w=>{K.f=w.t<.12?1:0};const r=D1.parry=hit(3,.2,f);rec('God: a parried blue attack takes nothing',r.res===2&&r.lost===0,r)}
 {const f=()=>{};f.blue=1;f.each=()=>{K.f=1;P.bt=9};const r=D1.block=hit(3,.2,f);rec('God: a blocked blue attack takes no health',r.res===3&&r.lost===0,r)}
 for(let L=1;L<=3;L++){const b=ocean(L,2);let n=0;while(!b.dead&&n++<2400){for(const o of b.tg)if(!o.dead&&!o.inv){o.hp=Math.min(o.hp,1);hurtFoe(o,50,'L')}P.hp=P.mh;step(DT)}run(8,()=>{P.hp=P.mh});rec(NM[L-1]+': with its health gone it is beaten, and the way goes on (the next dive, or the quest won)',!!b.dead&&mode==='play'&&!oqErr,{dead:b.dead,won:b.won,cleared,mode})}
 rec('no error',!(window.__errs&&window.__errs.length)&&!oqErr,{e:window.__errs,oqErr});
}catch(e){rec('threw',false,String(e&&e.stack||e))}finish()})();
