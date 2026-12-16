/* CLOSE AND CONTINUE in the middle of a journey, a hop, a finisher (mini and Count), an execution and the camp animation.
   reload() keeps only the browser storage, resets what a new page resets, and presses Continue. */
window.__quiet=1;
function goIsle(s,on,d){window.__noCamp=on?0:1;newRun(d||0);if(s)setupStage(s,s===NS?routeOpts(NS)[0]:undefined);arrive();return s===NS?B:enemies.find(e=>e.mini)}
/* 1. mid-journey, at several moments: Continue lands on the destination with its arrival hop, as the scenes-off arrival does */
for(const at of [.05,.3,.5,.8,.97]){LBL='journey '+at;
 window.__noCamp=0;newRun(0);arrive();clearIsle();toExit();campPick(1,0);
 until(()=>jnOn(),6,'journey starts');const s=cut,dest=wv,cur=CUR.goal+CUR.th+CUR.name;play(s.dur*at);
 const tw=dig();const had=reload();rec(LBL+' a run to continue',had,{});
 rec(LBL+' continues on the destination island',wv===dest&&CUR.goal+CUR.th+CUR.name===cur,{wv,dest});
 rec(LBL+' with the arrival hop, no journey',!!cut&&cut.kind==='arrive',state());arrive();rest(LBL);
 rec(LBL+' hp and SP kept',Math.round(P.hp)===tw.hp&&P.sp===tw.sp,{hp:P.hp,sp:P.sp,tw})}
/* 2. mid-finisher on a mini boss */
for(const at of [.1,.6]){LBL='mini finisher '+at;
 const o=goIsle(8,true);arm(1);o.x=500;o.s='idle';o.tm=9;P.x=440;o.hp=1;hurtFoe(o,999,'H');const d=SCN?SCN.d:0;play(d*at);
 const sp0=P.sp;reload();
 out.data['finisherReload'+at]={wv,cleared,alive:enemies.filter(e=>e.mini&&!e.dead).length,goal:CUR.goal};
 rec(LBL+' Continue works and is at rest after the hop',arrive()&&!SCN&&!PZ,state())}
/* 3. mid-execution: the run is lost, as when the hero dies with scenes off */
for(const t of [4,NS]){LBL='execution '+t;
 const o=goIsle(t,true);if(o===B){B.s='idle';B.t=9}P.hurt=0;P.hp=1;hurtP(999);play(1.2);const inScene=!!SCN;
 const had=reload();rec(LBL+' no run to continue (lost as soon as the hero fell)',inScene&&!had&&mode==='title',{inScene,had,mode})}
/* 4. mid Count finisher: his unlocks are already saved; the run is still the castle's arrival checkpoint */
{LBL='count finisher';const o=goIsle(NS,true,2);arm(0);B.s='idle';B.t=9;B.hp=1;hurtFoe(B,999,'H');rec(LBL+' starts',!!SCN,state());play(1);
 const had=reload();rec(LBL+' unlocks kept after closing',SAVE.races.includes('vampire')&&SAVE.perks.includes('vamp')&&SAVE.wf[5]===1,{r:SAVE.races,p:SAVE.perks,wf:SAVE.wf});
 rec(LBL+' continue = the castle again',had&&CUR.goal==='boss'&&!!B&&B.hp>0,state());arrive();rest(LBL)}
/* 5. mid camp animation and mid hop off */
{LBL='camp anim';window.__noCamp=0;newRun(0);arrive();clearIsle();press('d');until(()=>menuOpen,20,'exit');rel('d');play(.3);rec(LBL+' anim running',campBusy(),state());
 const had=reload();rec(LBL+' continue: the cleared island, no camp stuck',had&&cleared&&!menuOpen&&!CAMPA,state());
 play(.5);const ok=toExit()&&campPick(1,0)&&travel(2);rec(LBL+' the run goes on',ok&&wv===2,state())}
{LBL='hop off';window.__noCamp=0;newRun(0);arrive();clearIsle();toExit();campPick(1,0);play(.3);rec(LBL+' hopping',!!cut&&cut.kind==='leave',state());
 const had=reload();rec(LBL+' continue',had,{});out.data.hopReload={wv,cleared,cut:cut&&cut.kind};arrive();rest(LBL)}
