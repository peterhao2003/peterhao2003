(function(){
const out={steps:[],data:{}};const rec=(name,ok,info)=>out.steps.push({name,ok:!!ok,info:ok?undefined:info});
function finish(){out.errors=window.__errs;const p=document.createElement('pre');p.id='__t';p.textContent='B64['+btoa(unescape(encodeURIComponent(JSON.stringify(out))))+']';document.body.appendChild(p)}
try{
 const NB=MINI[OQ_AT]?1:2;   /* route cards without the quest: one in front of a mini boss, two elsewhere; the quest's card is routeOpts(wv)[NB] */
 if(typeof OQ_PW!=='undefined'){OQ_PW.hp=[1,1];OQ_PW.d=[1,1]}if(typeof DIFU!=='undefined')DIFU.fill(1);   /* DIFU: and without the raise of 2.9.1 for every enemy, 10 to 30 % by difficulty (enemy-health-up.js and ocean-strength.js check that one) */   /* at the strength these checks were written for: the bosses' health and damage are 5 and 3.5 times that since 2026-12-22 (God 6 and 4.5; ocean-strength.js) */
 window.__noCamp=1;window.__oqOn=1;const DT=1/120;
 const fresh=(d,pre)=>{localStorage.clear();readSave(1);cleanSave();readRun(1);SAVE.dsel=d||0;DIFF=d||0;if(pre)pre();cleanSave();save();startPlay();cut=null};
 const keys=()=>{for(const k in D)D[k]=0;for(const k in K)K[k]=0};
 const def=(s,goal,t,haz)=>({s,kind:'normal',goal:goal||'clear',th:t||'meadow',name:'Test',haz:haz||'',chest:false,forge:false});
 const stage=(s,goal,d,t,pre,haz)=>{fresh(d,pre);keys();setupStage(s,def(s,goal,t,haz));cut=null;gs.ev=null;enemies=[];zones=[];eshots=[];chests=[];P.x=400;P.y=G;P.on=true;P.vy=0;P.hp=P.mh;P.st=P.ms};
 /* ocean level L on difficulty d (2 Hard, 3 God); quiet:1 keeps the boss from attacking */
 const ocean=(L,d,pre,quiet)=>{fresh(d===undefined?2:d,pre);keys();setupStage(OQ_AT-1,oqDef(L));cut=null;P.x=400;P.y=G;P.on=true;P.vy=0;P.hp=P.mh;P.st=P.ms;if(quiet&&gs.oqB)gs.oqB.st.cd=1e9;return gs.oqB};
 const run=(sec,each)=>{let t=0;while(t<sec){if(each&&each(t)===true)break;step(DT);t+=DT}return t};
 const near=(a,b,e)=>Math.abs(a-b)<=(e===undefined?.011:e);
 /* ---- the way in, the three levels, the reward, the way out ---- */
 const at11=d=>{stage(OQ_AT-1,'clear',d);run(.2)};   /* isle OQ_AT with no foes: cleared at once, the route choice is routeOpts(wv) */
 const killAll=()=>{for(const o of gs.oqB.tg.slice()){o.hp=1;o.inv=0;hurtFoe(o,5,'X')}};
 for(const d of [0,1]){at11(d);const ro=routeOpts(wv);rec(DIFN[d]+': no quest card after isle OQ_AT',cleared&&wv===OQ_AT&&ro.length===NB&&!ro.some(q=>q.oq),{n:ro.length})}
 for(const d of [2,3]){at11(d);const ro=routeOpts(wv);rec(DIFN[d]+': one more card after isle OQ_AT, the quest',cleared&&wv===OQ_AT&&ro.length===NB+1&&ro[NB].oq===1&&ro[NB].goal==='oq'&&ro.slice(0,NB).every(q=>!q.oq),{n:ro.length});
  rec(DIFN[d]+': the card is not kept in the route cache, and no other isle offers it',ROUTE[OQ_AT].length===NB&&[OQ_AT-2,OQ_AT-1,OQ_AT+1,OQ_AT+2].every(s=>!routeOpts(s).some(q=>q.oq)),{})}
 at11(2);{const d=routeOpts(wv)[NB];rec('the card says Hard and God only, the three limits and the 25%',/Hard and God only/.test(isleTag(d))&&/4:00/.test(isleDesc(d))&&/4:30/.test(isleDesc(d))&&/5:30/.test(isleDesc(d))&&/25% health/.test(isleDesc(d))&&d.name==='The Drowned Deep'&&/If you die in the sea, the run ends/.test(isleDesc(d)),{t:isleTag(d),x:isleDesc(d)});
  }
 /* take it: walk to the exit, pick card 3 */
 P.x=WW-60;run(.1);rec('the exit opens the route choice',pending&&menuOpen,{pending});
 rec('the camp shows the quest among its route cards',document.querySelectorAll('#rtl .card').length===NB+1&&/Drowned Deep/.test($('rtl').textContent),{n:document.querySelectorAll('#rtl .card').length});
 if(BOFF)pickBoon(BOFF.ids[0]);const sp0=P.sp;pickRoute(NB);run(6,()=>!cut&&CUR.goal==='oq');
 let b=gs.oqB;rec('picking it leads to ocean level 1: the crab, same isle number',CUR.goal==='oq'&&CUR.oq===1&&wv===OQ_AT&&CUR.s===OQ_AT-1&&b&&b.key==='crab'&&oqIn(),{g:CUR.goal,wv});
 rec('level 1: no ledges, three pillars, 4:00 on the clock',PL.length===0&&gs.oqPil.length===3&&gs.oqT<=240&&gs.oqT>238,{t:gs.oqT});
 rec('the crab has 1,800 health on Hard, whatever HPMUL says',b.tg.length===1&&b.tg[0].mh===1800&&HPMUL>=6,{mh:b.tg[0].mh,HPMUL});
 rec('while in the quest no card is offered and the run knows it was tried',P.oqR===1&&!routeOpts(OQ_AT).some(q=>q.oq),{});
 /* a target cannot be stunned, pushed or pulled */
 {const o=b.tg[0],x0=o.x;stun(o,2);o.x+=80;o.y-=50;run(.05);rec('a target cannot be stunned or moved by the hero',o.s==='idle'&&o.x===x0&&Math.abs(o.y-o.oqy)<2,{s:o.s,x:o.x})}
 {const o=b.tg[0];P.x=o.x-40;P.y=o.y+26;P.on=false;P.vy=0;P.f=1;const h=o.hp;keys();press('e');run(.4);rel('e');rec('a light attack of the sword hurts the target',o.hp<h,{h,hp:o.hp})}
 {const o=b.tg[0];o.bn=2;const h=o.hp;run(1);rec('burning still ticks on a target',o.hp<h,{})}
 P.hp=P.mh*.4;killAll();run(.1);
 rec('crab beaten: level cleared, healed, 4 skill points, no boon, no exit sign',cleared&&!exit&&P.hp===P.mh&&!BOFF&&(SAVE.oq&1)===1&&P.sp>=sp0+OQ_SPL,{cleared,exit,hp:P.hp,sp:P.sp,sp0});
 run(OQ_NEXT+.5,()=>CUR.oq===2);b=gs.oqB;
 rec('then the dive to level 2: the serpent, 4:30, 2,100 health, same isle number',CUR.oq===2&&b.key==='serp'&&wv===OQ_AT&&!cleared&&gs.oqT<=270&&gs.oqT>268&&b.tg[0].mh===2100,{oq:CUR.oq,t:gs.oqT});
 cut=null;killAll();run(.1);run(OQ_NEXT+.5,()=>CUR.oq===3);b=gs.oqB;cut=null;
 rec('then level 3: the Hydra, 5:30, three heads of 800 + 900 + 1,000',CUR.oq===3&&b.key==='hydra'&&wv===OQ_AT&&gs.oqT<=330&&gs.oqT>328&&b.tg.map(o=>o.mh).join()==='800,900,1000',{m:b.tg.map(o=>o.mh)});
 {const o=b.tg[0];o.hp=1;hurtFoe(o,5,'X');run(.05);rec('a head that falls drops a part of the trident; the fight goes on',gs.oqDr.length===1&&!cleared&&!b.dead&&enemies.length===2,{n:gs.oqDr.length});
  const d=gs.oqDr[0];P.x=d.x;P.y=d.y+26;run(.05);rec('touching the part picks it up',gs.oqParts===1&&gs.oqDr.length===0,{p:gs.oqParts})}
 const sp1=P.sp;killAll();run(.1);
 rec('Hydra beaten: all three parts, the Trident is unlocked and saved',gs.oqParts===7&&SAVE.wf[6]===1&&SAVE.oq===7&&JSON.parse(localStorage.getItem(sKey(1))).wf[6]===1&&JSON.parse(localStorage.getItem(sKey(1))).oq===7,{p:gs.oqParts,wf:SAVE.wf,oq:SAVE.oq});
 rec('the last level is cleared like an island: healed, a boon offer, the exit open',cleared&&exit&&!!BOFF&&P.hp===P.mh&&P.sp>sp1,{cleared,exit});
 rec('after the quest the same route choice comes back, without the card',wv===OQ_AT&&routeOpts(wv).length===NB&&!routeOpts(wv).some(q=>q.oq)&&routeOpts(wv)===ROUTE[OQ_AT],{wv});
 P.x=WW-60;P.y=G;P.on=true;run(.1);pickBoon(BOFF.ids[0]);pickRoute(0);run(8,()=>!cut&&CUR.goal!=='oq');
 rec('walking on leads to the next isle',wv===OQ_AT+1&&CUR.s===OQ_AT&&CUR.goal!=='oq'&&!oqIn()&&wtY()===(CUR.haz==='flood'?wtLv:null),{wv,s:CUR.s});
 rec('the Hide button of the touch pad is hidden again outside the ocean',(run(.05),document.querySelector('#pad button[data-k="h"]').style.display==='none'),{});
 /* God: 1.25 times the health */
 ocean(1,3);const g1=gs.oqB.tg[0].mh;ocean(2,3);const g2=gs.oqB.tg[0].mh;ocean(3,3);const g3=gs.oqB.tg.map(o=>o.mh).join();
 rec('God: 2,250 / 2,625 / 1,000 + 1,125 + 1,250',g1===2250&&g2===2625&&g3==='1000,1125,1250',{g1,g2,g3});
 /* a player who has won the trident plays again: skill points. An owner who has not won it (a trident forged before the quest went live)
    has it locked since 2026-12-22, and wins it back: no skill points instead (trident-lock.js) */
 ocean(3,2,()=>{SAVE.wf[6]=1;SAVE.oq=4});{const sp=P.sp;killAll();run(.1);rec('with the trident won before the Hydra pays '+OQ_SPOWN+' skill points more',cleared&&P.sp>=sp+OQ_SPOWN&&SAVE.wf[6]===1&&SAVE.oq===4,{sp,now:P.sp})}
 ocean(3,2,()=>{SAVE.wf[6]=1});{const sp=P.sp;killAll();run(.1);rec('an owner who had not won it gets the trident unlocked, and no '+OQ_SPOWN+' skill points instead',cleared&&P.sp<sp+OQ_SPOWN&&SAVE.wf[6]===1&&SAVE.oq===4&&forged(6),{sp,now:P.sp})}
 at11(2,0);SAVE.wf[6]=1;rec('an owner of the trident who has not won the quest is offered it, and the card says theirs is locked',routeOpts(wv).length===NB+1&&/locked until you win it here/.test(isleDesc(routeOpts(wv)[NB])),{});
 SAVE.oq=4;rec('a player who has won it is offered the quest too, and the card says skill points; beside it the way straight to the Hydra (ocean-skip.js)',routeOpts(wv).length===NB+2&&/you have it, so you get \d+ skill points/.test(isleDesc(routeOpts(wv)[NB]))&&routeOpts(wv)[NB+1].oqSk===1,{});SAVE.oq=0;
 /* the clock */
 ocean(1,2,null,1);gs.oqT=60.02;run(.1);rec('a warning at 60 seconds',/60 seconds/.test(msg.t),{m:msg.t});gs.oqT=30.02;run(.1);rec('at 30',/30 seconds/.test(msg.t),{m:msg.t});gs.oqT=10.02;run(.1);rec('and at 10',/10 seconds/.test(msg.t),{m:msg.t});
 {const t0=gs.oqT;run(1);rec('the clock runs in real seconds',near(t0-gs.oqT,1,.02),{});window.__noCamp=0;const pl=scPlay({d:2,beats:[],here:()=>true,over:()=>false,end(){}});const t1=gs.oqT;run(.5);const sc=!!SCN,t2=gs.oqT;run(2);window.__noCamp=1;rec('and stands still during a scene',pl&&sc&&t2===t1&&!SCN,{})}
 P.hp=P.mh*.9;gs.oqT=.05;run(.2);
 rec('clock out: washed ashore with 25% of max health, alive, the run goes on',mode==='play'&&CUR.oqOut===1&&Math.abs(P.hp-P.mh*.25)<=.5&&!oqIn()&&wtY()===null&&cleared&&exit,{mode,hp:P.hp,mh:P.mh});
 rec('ashore: no boss, no pillars, no boon, the trident not given, no beaten flag',enemies.length===0&&!gs.oqB&&!gs.oqPil.length&&!BOFF&&!SAVE.wf[6]&&!(SAVE.oq|0),{});
 rec('ashore: the quest cannot be tried again in this run',wv===OQ_AT&&routeOpts(wv).length===NB&&!routeOpts(wv).some(q=>q.oq),{});
 {const h=P.hp;run(3);rec('ashore: nothing hurts and the hero walks on dry land',P.hp>=h&&P.on&&P.y===G&&!P.wtSw,{});P.x=WW-60;run(.1);rec('ashore: the right edge opens the route choice',pending&&menuOpen,{});pickRoute(0);run(8,()=>!cut&&CUR.goal!=='oq');rec('and the journey goes on at the next isle with that health',wv===OQ_AT+1&&P.hp<P.mh*.5,{wv,hp:P.hp})}
 ocean(1,2,null,1);P.hp=P.mh*.1;gs.oqT=.05;run(.2);rec('clock out with less than 25% left: 25% too',Math.abs(P.hp-P.mh*.25)<=.5,{hp:P.hp});
 ocean(2,2,()=>{SAVE.races=['fish'];SAVE.race='fish'},1);run(5);rec('the sea race has no clock and cannot be washed ashore',gs.oqT===Infinity&&oqIn(),{});
 /* a boss that kills the hero in the ocean: the normal defeat */
 ocean(1,2,null,1);P.hp=1;P.swUsed=1;P.hlUsed=1;oqWarn('r',{x:0,y:0,w:WW,h:G+10,pc:.5,d:1},.1);run(OQ_HMIN+.2);rec('killed by a boss in the ocean: the usual defeat',mode==='lose'&&!CUR.oqOut,{mode,hp:P.hp});
 /* a new run starts clean */
 fresh(2);rec('a new run has not tried the quest',!P.oqR&&!oqIn(),{});
 /* the bow may lock onto a target while swimming; never with mouse aim */
 ocean(1,2,()=>{SAVE.wf[3]=1;SAVE.wl=[3]},1);P.w=3;stats();P.y=G-60;P.on=false;run(.05);rec('the bow locks onto a target while swimming',P.lock===gs.oqB.tg[0],{});
 /* the two switches of the clock */
 OQ_OUT='lose';ocean(1,2,null,1);gs.oqT=.05;run(.2);rec("OQ_OUT 'lose': the clock running out is a defeat",mode==='lose'&&!CUR.oqOut,{mode});OQ_OUT='ashore';
 OQ_FISHFREE=0;ocean(1,2,()=>{SAVE.races=['fish'];SAVE.race='fish'},1);rec('OQ_FISHFREE 0: the sea race gets the clock too',P.fish&&gs.oqT<=240&&gs.oqT>230,{t:gs.oqT});OQ_FISHFREE=1;
 stage(OQ_AT-1,'clear',2,'meadow',()=>{SAVE.races=['fish'];SAVE.race='fish'});run(.2);rec('the card tells the sea race that it has no time limit',/no time limit/.test(isleDesc(routeOpts(wv)[NB])),{});
 at11(2);rec('and says nothing of it to the others',!/no time limit/.test(isleDesc(routeOpts(wv)[NB])),{});
 out.data.oqErr=oqErr||undefined;rec('no error inside an oq hook',!oqErr,oqErr);
}catch(e){rec('threw',false,String(e&&e.stack||e))}
finish()})();
