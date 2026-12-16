/* SAME TICK with the Count: hero and Count fall in one tick (both orders), and the Count falls while the hero already lies dead with no scene (mode 'lose') */
window.__quiet=1;
const upB0=upB;
for(const order of ['hero first','boss first','dead hero, no scene'])for(const on of [true,false]){LBL=order+(on?' on':' off');
 window.__noCamp=on?0:1;newRun(0);setupStage(NS,routeOpts(NS)[0]);arrive();B.s='idle';B.t=9;arm(0);let done=0;const n0=SL.length;
 upB=function(dt){if(!done){done=1;P.hurt=0;P.hp=1;B.hp=1;B.ph=3;
   if(order==='hero first'){hurtP(999);hurtFoe(B,999,'H')}else if(order==='boss first'){hurtFoe(B,999,'H');hurtP(999)}
   else{const s0=scExe;scExe=()=>false;hurtP(999);scExe=s0;hurtFoe(B,999,'H')}}return upB0(dt)};
 play(.05);upB=upB0;const after1={SCN:SCN&&SCN.k,mode,RUN:!!RUN,gone:B&&B.scGone,bs:B&&B.s};
 until(()=>!SCN,8,'scene ends');play(6);
 out.data[LBL]={after1,end:{mode,RUN:!!RUN,gone:B&&B.scGone,bs:B&&B.s,hp:Math.round(P.hp),un:JSON.stringify([SAVE.races,SAVE.perks,SAVE.wf[5]])},snd:SL.slice(n0).map(x=>x[0]).filter(n=>/defeat|victory|death|boss/.test(n))};
 rest(LBL)}
