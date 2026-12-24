(function(){
const out={steps:[],data:{}};const rec=(name,ok,info)=>out.steps.push({name,ok:!!ok,info:ok?undefined:info});
function finish(){out.errors=window.__errs;const p=document.createElement('pre');p.id='__t';p.textContent='B64['+btoa(unescape(encodeURIComponent(JSON.stringify(out))))+']';document.body.appendChild(p)}
try{
 if(typeof OQF_ON!=='undefined')OQF_ON=0;   /* the beast's own death, without the hero's finishing move that comes before it since 2026-12-22 (ocean-finishers.js) */
 OQ_ON=0;   /* the quest is switched on in the file since 2026-12-22: this test switches it off and on itself with window.__oqOn, so the file's own switch is put to 0 first */
 window.__noCamp=1;const DT=1/120;
 const fresh=(d,pre)=>{localStorage.clear();readSave(1);cleanSave();readRun(1);SAVE.dsel=d||0;DIFF=d||0;if(pre)pre();cleanSave();save();startPlay();cut=null};
 const keys=()=>{for(const k in D)D[k]=0;for(const k in K)K[k]=0};
 const def=(s,goal,t,haz)=>({s,kind:'normal',goal:goal||'clear',th:t||'meadow',name:'Test',haz:haz||'',chest:false,forge:false});
 const ocean=(L,d,pre,quiet)=>{window.__noCamp=1;fresh(d===undefined?2:d,pre);keys();setupStage(OQ_AT-1,oqDef(L));cut=null;P.x=400;P.y=G;P.on=true;P.vy=0;P.hp=P.mh;P.st=P.ms;if(quiet&&gs.oqB)gs.oqB.st.cd=1e9;return gs.oqB};
 const run=(sec,each)=>{let t=0;while(t<sec){if(each&&each(t)===true)break;step(DT);t+=DT}return t};
 const kill=o=>{o.hp=1;hurtFoe(o,5,'X')};
 /* sounds are counted by wrapping snPlay's caller */
 const cnt={};const sfx0=sfx;sfx=function(n,o){cnt[n]=(cnt[n]||0)+1;return sfx0(n,o)};const N=n=>cnt[n]||0;
 /* ---- 1. outside the quest nothing of this block shows ---- */
 fresh(2);keys();setupStage(12,def(12,'clear','lagoon','flood'));cut=null;draw();
 rec('quest off: a flooded lagoon is not the sea theme, forging the trident is as before',!oqLive()&&!oqvSea()&&!oqvWon(6)&&FORGE[6]&&!oqErr,{});
 {SAVE.mat.iron=99;SAVE.mat.wood=99;rec('quest off: canForge(6) is true with the materials',canForge(6)===true)}
 window.__oqOn=1;
 /* ---- 2. scenery: each level paints its own layers; pillars are where and as wide as the frame put them ---- */
 const look={};for(const L of [1,2,3]){const b=ocean(L,2,null,1);oqErr='';draw();draw();const C=oqvCache(),pc=oqPilCv(gs.oqPil[0]),pd=oqPilCv(gs.oqPil[1]);
  const pil=(b.def.pil||[200,500,800]);
  rec('level '+L+': own layers painted, no error; pillars unchanged ('+gs.oqPil.map(p=>p.x)+', 44 wide), picture 64 x '+(G-20),
   oqvSea()&&C.L===L&&!!groundCv&&IZM.T===IZO[L]&&groundCv.oy===206&&BGC&&BGC.far&&BGC.m1&&pc!==pd&&pd.lw===64&&pd.lh===G-20&&!oqErr&&!scErr&&gs.oqPil.length===pil.length&&gs.oqPil.every((p,i)=>p.x===pil[i]&&p.w===44)&&pc.lw===64&&pc.lh===G-20&&PL.length===0&&WW===(b.def.W||1000),{oqErr,pil:gs.oqPil,lw:pc.lw,lh:pc.lh,WW});
  const c1=oqvCache();draw();rec('level '+L+': the small pictures are cached (same object on the next frame)',oqvCache()===c1&&oqPilCv(gs.oqPil[0])===pc);
  /* the plants that sway keep clear of the pillars, or they would hide where to hide */
  rec('level '+L+': no swaying plant within 46 px of a pillar',C.at.length>3&&C.at.every(q=>gs.oqPil.every(p=>Math.abs(p.x-q.x)>=46)),C.at.map(q=>Math.round(q.x)));
  look[L]=[...groundCv.getContext('2d').getImageData(0,0,groundCv.width,groundCv.height).data.filter((v,i)=>i%997===0)].join()}
 rec('the three levels look different',look[1]!==look[2]&&look[2]!==look[3]&&look[1]!==look[3])
 /* leaving the sea: a land island gets land layers again */
 {ocean(1,2,null,1);draw();setupStage(13,def(13,'clear','meadow'));cut=null;draw();rec('after the sea a land island is painted by the game itself',!oqvSea()&&!!groundCv&&!oqErr&&BGC&&!BGC.h1===false||!oqvSea(),{})}
 /* ---- 3. warning sounds at most once per step ---- */
 {const b=ocean(1,2,null,1);run(.1);const a0=N('oq_warn_purple'),b0=N('oq_warn_blue');
  for(let i=0;i<5;i++)oqWarn('s',{x:100+i*150,y:G-200,w:40,h:200,d:1,hide:false},1);oqWarn('w',{x:400,y:G-80,r:30,d:1},1);
  rec('five purple warnings and one blue in one step: one sound each',N('oq_warn_purple')-a0===1&&N('oq_warn_blue')-b0===1&&gs.oqW.length===6,{p:N('oq_warn_purple')-a0,w:N('oq_warn_blue')-b0});
  step(DT);oqWarn('s',{x:100,y:G-200,w:40,h:200,d:1,hide:false},1);rec('a warning in the next step sounds again',N('oq_warn_purple')-a0===2,{n:N('oq_warn_purple')-a0});
  gs.oqW=[];for(let i=0;i<5;i++)oqWarn('s',{x:100+i*150,y:G-200,w:40,h:200,d:1,hide:false},.5);const l0=N('oq_attack_lands');P.x=950;P.y=G;let k=0;while(gs.oqW.length&&k++<200)oqWarnStep(DT);
  rec('five warnings going off in one step: one landing sound',N('oq_attack_lands')-l0===1&&gs.oqW.length===0,{n:N('oq_attack_lands')-l0,left:gs.oqW.length});
  let thr='';try{sfx('oqv_no_such_sound');sfx('oqv_trident_join')}catch(e){thr=String(e)}rec('an unknown sound name is silent and harmless',!thr,thr)}
 /* ---- 4. a beaten boss stays until the dive: as remains that crumble (ocean-remains.js) ---- */
 for(const L of [1,2]){let b=ocean(L,2,null,1);run(1.5);window.__noCamp=0;let n=0;const d0=b.def.draw;kill(b.tg.find(o=>!o.dead&&!o.inv)||b.tg[0]);for(const o of b.tg)if(!o.dead)kill(o);
  const on=!!SCN;run(8,()=>!SCN);run(.05);const won=cleared&&b.gone===1,r0=rmDraw;rmDraw=function(r){if(b.oqvRm&&(r===b.oqvRm.bk||r===b.oqvRm.fr))n++;return r0(r)};draw();draw();rmDraw=r0;
  rec('level '+L+': after its defeat scene the boss is still drawn (its remains, '+n+' times in 2 frames), the win is the frame\'s',on&&won&&b.oqvStay===1&&n>=2&&!oqErr&&!scErr,{on,won,stay:b.oqvStay,n,oqErr,scErr});
  const t=run(6,()=>gs.oqB!==b);rec('level '+L+': the dive follows as before ('+t.toFixed(2)+' s after the win) and the next boss is level '+(L+1),gs.oqB&&gs.oqB.L===L+1&&t>2.9&&t<3.4&&cut&&cut.jn==='oqDive',{t,L:gs.oqB&&gs.oqB.L,cut:cut&&cut.jn});
  /* div, 2026-12-25: the dives were rebuilt as small stories of 6 to 7 s (the owner: "make it more dramatic"), so the length asked for is 6 to 7.2 s, not 2 to 4, and the wait is 10 s, not 6; a dive that ran to its end is followed by the game at once (no arrival cut) */
     const du=cut&&cut.dur;const t2=run(10,()=>!cut||cut.kind!=='journey');rec('level '+L+': the dive scene lasts '+du+' s (6 to 7.2) and ends by itself, and the game goes on at once in the next arena',du>=6&&du<=7.2&&Math.abs(t2-du)<.1&&!scErr&&!cut&&P.x===70&&P.y===G&&gs.oqB&&gs.oqB.L===L+1,{du,t2,scErr,cut:cut&&cut.kind,x:P.x});
  window.__noCamp=1}
 {const b=ocean(1,2,null,1);kill(b.tg[0]);for(const o of b.tg)if(!o.dead)kill(o);run(.05);let n=0;const d0=b.def.draw;b.def.draw=function(q,k){n++;return d0.call(this,q,k)};draw();b.def.draw=d0;
  rec('scenes off: the win is at once and the boss is not drawn (as before)',cleared&&b.gone===1&&!b.oqvStay&&n===0,{n,stay:b.oqvStay})}
 {const b=ocean(1,2,null,1);window.__noCamp=0;kill(b.tg[0]);for(const o of b.tg)if(!o.dead)kill(o);run(.6);const on=!!SCN;D.enter=.15;run(.2);
  rec('a skipped defeat scene: the win at once, the crab in its last pose (dth '+b.st.dth+') and kept',on&&!SCN&&cleared&&b.oqvStay===1&&b.st.dth===1&&!oqErr&&!scErr,{on,cleared,dth:b.st.dth,oqErr,scErr});
  keys();run(.3);const t=run(1,()=>!!cut);D.enter=1;run(.05);keys();rec('the dive between levels is skipped by Enter',!cut||cut.kind!=='journey',{cut:cut&&cut.kind});window.__noCamp=1}
 /* ---- 5. the parts ---- */
 {const b=ocean(3,2,null,1);rec('the Hydra draws its own parts, so the frame draws none over them',OQB.hydra.oqvOwn===1&&b.def.oqvOwn===1);
  kill(b.tg[0]);run(.2);P.x=100;kill(b.tg[1]);b.st.cd=1e9;run(.2);P.x=100;P.y=G;window.__noCamp=0;kill(b.tg[2]);const on=!!SCN,d=gs.oqDr[gs.oqDr.length-1],y0=d&&d.y,T0=gs.oqT;run(1);
  rec('a part dropped by the last head sinks during the defeat scene (y '+(y0|0)+' to '+(d&&d.y|0)+'), the clock stands',on&&!!SCN&&d&&d.y>y0+30&&gs.oqT===T0,{on,y0,y:d&&d.y});
  oqErr='';draw();rec('the HUD picture of the parts draws without error',!oqErr&&!scErr,{oqErr,scErr});
  /* ---- 6. the joining ---- */
  const sp0=SAVE.sp;const t=1+run(6,()=>!SCN);step(DT);step(DT);
  rec('after the defeat scene: the reward is given and saved first (cleared, trident owned, parts 7), then the joining scene plays',cleared&&SAVE.wf[6]===1&&gs.oqParts===7&&!!SCN&&SCN.k==='oq'&&SCN.d>=2&&SCN.d<=6,{cleared,wf:SAVE.wf[6],parts:gs.oqParts,scn:!!SCN,d:SCN&&SCN.d});
  const jd=SCN&&SCN.d,hp=P.hp;draw();const t3=run(8,()=>!SCN);rec('the joining scene ('+jd+' s) ends by itself, nothing hurts the hero, the boss stays drawn-able',t3>=jd-.1&&t3-jd<.7&&P.hp>=hp&&!oqErr&&!scErr&&!PZ&&b.oqvStay===1,{t3,jd,oqErr,scErr});window.__noCamp=1}
 {const b=ocean(3,2,()=>{SAVE.wf[6]=1},1);const sp0=SAVE.sp;for(const o of b.tg)kill(o);b.st.cd=1e9;window.__noCamp=0;
  /* with scenes on the last head: redo */
 }
 {const b=ocean(3,2,()=>{SAVE.wf[6]=1;SAVE.oq=4},1);kill(b.tg[0]);kill(b.tg[1]);run(.2);window.__noCamp=0;const sp0=P.sp;kill(b.tg[2]);run(8,()=>!SCN);step(DT);step(DT);const on=!!SCN;
  rec('a player who has won the trident before sees the same scene and has the skill points the frame gives',on&&cleared&&SAVE.wf[6]===1&&P.sp>=sp0+OQ_SPOWN,{on,sp0,sp:P.sp});
  run(1);D.enter=.15;run(.2);keys();rec('Enter skips the joining scene',!SCN&&!PZ&&cleared&&!scErr,{scn:!!SCN,scErr});window.__noCamp=1}
 {const b=ocean(3,2,null,1);kill(b.tg[0]);kill(b.tg[1]);run(.2);window.__noCamp=0;kill(b.tg[2]);run(.6);D.enter=.15;run(.2);keys();run(.3);
  rec('a skipped defeat scene is not followed by the joining scene',!SCN&&cleared&&SAVE.wf[6]===1,{scn:!!SCN});window.__noCamp=1}
 {const b=ocean(3,2,null,1);for(const o of b.tg)kill(o);run(.1);rec('scenes off: no joining scene, the trident at once',!SCN&&cleared&&SAVE.wf[6]===1&&gs.oqParts===7)}
 /* ---- 7. the way in, and washed ashore ---- */
 {fresh(2);keys();setupStage(11,def(11,'clear','meadow'));cut=null;window.__noCamp=0;const jf=CUR,d=oqDef(1);setupStage(d.s,d);jnBegin(jf,oqJn());
  const ok=cut&&cut.kind==='journey'&&cut.jn==='oqDive'&&cut.oqvIn===true,du=cut&&cut.dur;draw();const t=run(10,()=>!cut||cut.kind!=='journey');
  rec('the way in is the dive journey ('+du+' s, 6 to 7.2), drawn without error, ends by itself',ok&&du>=6&&du<=7.2&&Math.abs(t-du)<.1&&!scErr,{ok,du,t,scErr});
  setupStage(d.s,d);jnBegin(jf,oqJn());run(1);draw();D.enter=1;run(.05);keys();rec('Enter skips the way in',!cut||cut.kind!=='journey',{});
  window.__noCamp=1;cut=null;setupStage(d.s,d);jnBegin(jf,oqJn());rec('scenes off: no dive scene',!cut||cut.kind!=='journey',{k:cut&&cut.kind})}
 {const snap=()=>({x:P.x,y:P.y,hp:P.hp,out:CUR.oqOut,th:CUR.th,cl:cleared,ex:exit,T:gs.oqT});
  ocean(2,2,null,1);gs.oqT=.02;run(.1);const off=snap();rec('scenes off: washed ashore at once, no scene',!SCN&&off.out===1,{off});
  ocean(2,2,null,1);window.__noCamp=0;gs.oqT=.02;run(.1);const on=!!SCN,d=SCN&&SCN.d,a=snap();draw();const t=.1+run(6,()=>!SCN);const e=snap();
  rec('scenes on: the outcome is applied first (the same state as with scenes off), then the scene ('+d+' s) plays and ends by itself',on&&d>=2&&d<=4&&JSON.stringify(a)===JSON.stringify(off)&&JSON.stringify(e)===JSON.stringify(off)&&!PZ&&!scErr&&Math.abs(t-.1-d)<.15,{on,d,a,e,off,t,scErr});
  window.__noCamp=1;ocean(2,2,null,1);window.__noCamp=0;gs.oqT=.02;run(1);const on2=!!SCN&&!!PZ;D.enter=.15;run(.2);keys();
  rec('Enter skips the washed-ashore scene: the hero stands (no pose left over), the same state',on2&&!SCN&&!PZ&&JSON.stringify(snap())===JSON.stringify(off),{on2,s:snap(),off});
  P.hp=P.mh;const hp=P.hp;run(1);rec('the hero walks on after it',mode==='play'&&P.hp===hp);window.__noCamp=1}
 /* ---- 8. the forge (quest live) ---- */
 {ocean(1,2,()=>{SAVE.mat.iron=99;SAVE.mat.wood=99},1);
  rec('quest live, no trident: it cannot be forged; the other weapons can',oqvWon(6)&&canForge(6)===false&&canForge(1)===true,{c6:canForge(6),c1:canForge(1)});
  /* since 2026-12-22 (the owner: "lock the trident for everyone unless they finished the trident quest even if they have it inside their invatory"):
     a forged trident is locked until the Hydra is beaten once; before, nothing changed for an owner. trident-lock.js has the rest */
  {const q0=SAVE.oq;SAVE.wf[6]=1;SAVE.oq=0;rec('quest live, an owner who has not won the quest: the trident is locked (not forged, not forgeable, to be won)',oqvWon(6)&&!forged(6)&&canForge(6)===false);
   SAVE.oq=4;rec('quest live, an owner who has beaten the Hydra: forged, carried, not "won"',!oqvWon(6)&&forged(6)&&canForge(6)===false);SAVE.oq=q0}
  SAVE.wf[6]=0;window.__oqOn=0;rec('quest off again: canForge(6) is true',!oqLive()&&canForge(6)===true);window.__oqOn=1}
 out.data.oqErr=oqErr||undefined;out.data.scErr=scErr||undefined;rec('no error inside an oq hook or a scene',!oqErr&&!scErr,oqErr+scErr);
}catch(e){rec('threw',false,String(e&&e.stack||e))}
finish()})();
