/* SAME-TICK EVENTS: the hero dies and the mini boss dies in one tick (both orders); the Count dies the tick the hero does */
window.__quiet=1;
function goIsle(s,on){window.__noCamp=on?0:1;newRun(0);setupStage(s,s===NS?routeOpts(NS)[0]:undefined);arrive();return s===NS?B:enemies.find(e=>e.mini)}
const upE0=upE;
for(const order of ['hero first','boss first'])for(const on of [true,false]){LBL=order+(on?' on':' off');
 const o=goIsle(4,on);o.x=500;o.s='idle';o.tm=9;P.x=440;let done=0;const n0=SL.length;
 upE=function(e,dt){if(!done&&e===o){done=1;P.hurt=0;P.hp=1;o.hp=1;if(order==='hero first'){hurtP(999);hurtFoe(o,999,'H')}else{hurtFoe(o,999,'H');hurtP(999)}}return upE0(e,dt)};
 play(.05);upE=upE0;const after1={SCN:SCN&&SCN.k,mode,RUN:!!RUN,cleared,hp:P.hp};
 until(()=>!SCN,8,'scene ends');play(1.5);
 const snd=SL.slice(n0).map(x=>x[0]).filter(n=>/clear|defeat|victory|mini_down|exit|run_saved|death/.test(n));
 out.data[LBL]={after1,end:{mode,RUN:!!RUN,cleared,hp:Math.round(P.hp),alive:!o.dead},snd};
 if(order==='hero first')rec(LBL+' ends lost, no run kept, no island-clear sound',mode==='lose'&&!RUN&&!snd.includes('island_clear'),out.data[LBL]);
 rest(LBL)}
/* 'boss first' above calls hurtP after the kill by hand, an order real play does not reach: with scenes off miniDown clears every foe, shot and
   zone at once. The real order: a thrown knife kills the mini boss and, later in the same tick, a foe shot reaches the hero. Both modes: unhurt. */
{const r={};for(const on of [true,false]){LBL='knife + shot same tick '+(on?'on':'off');
 const o=goIsle(4,on);o.x=600;o.s='idle';o.tm=9;o.hp=1;P.x=300;P.hurt=0;P.hp=5;arm(0);
 knives.push({x:o.x-10,y:cy(o),vx:400,vy:0,a:0,tr:0,d:999,k:'K',hit:[]});eshots.push({x:P.x,y:P.y-26,vx:0,vy:0,d:999,kind:'bolt'});
 F1();until(()=>!SCN,8,'scene ends');play(.5);r[on]={hp:Math.round(P.hp),mode,cleared,dead:!!o.dead};rest(LBL)}
 out.data.knifeShot=r;rec('knife + shot same tick: same outcome on and off, hero alive',JSON.stringify(r[true])===JSON.stringify(r[false])&&r[true].mode==='play'&&r[true].dead,r)}
