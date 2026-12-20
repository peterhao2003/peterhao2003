/* The tutorial (1.8.0). The owner: "a simple tutorial consisting on telling how to block, light attack, heavy, ariel heavy, use skills dagger and
   dash. Make it so easy that a toddler can do it. However you must complete these tasks. Make it skipable ofc."
   Played through the game's own frame loop (frame(ts): keys, steps and drawing), with the keys pressed as a player's would be (press/rel, and a
   real keydown for a rebound key). Checks that it starts from the main menu's button, holds the sword whatever is carried, saves nothing (every
   key of the page's storage is the same after it, finished or skipped, even after a minute in it, when the autosave would have run), leaves a
   saved run to Continue, counts a step only for its own move and only once, never refuses a move (recharges and stamina), can be left at every
   step and in the middle of a move (Enter, the camp key, the Skip button), names the player's keys (or the touch pad's buttons), draws its
   card in both HUD modes, and starts by itself at an empty save's first Begin, then goes on to the run (step 2; tutorial-first.js clicks
   through a real first visit) */
(function(){const out={steps:[],data:{}};const rec=(n,ok,info)=>out.steps.push({name:n,ok:!!ok,info:ok?undefined:info});
function finish(){out.errors=window.__errs;const p=document.createElement('pre');p.id='__t';p.textContent='B64['+btoa(unescape(encodeURIComponent(JSON.stringify(out))))+']';document.body.appendChild(p)}
const HUD0=sgGet('hud','simple');
const T00=performance.now();
try{window.__noCamp=1;window.__noFast=1;window.requestAnimationFrame=()=>0;
 const keys=()=>{for(const k in D)D[k]=0;for(const k in K)K[k]=0};
 /* the game's own loop, a sixtieth of a second at a time; W counts what must never happen in the tutorial */
 let ts=1e6;last=ts;const W0={foe:0,hurt:0,lose:0,camp:0,haz:0};let Wt=Object.assign({},W0);
 const fr=()=>{ts+=1000/60;frame(ts);if(TUT){if(enemies.length||chests.length)Wt.foe++;if(P.hp<P.mh)Wt.hurt++;if(zones.length||eshots.length)Wt.haz++}if(mode==='lose')Wt.lose++;if(menuOpen)Wt.camp++};
 const run=sec=>{for(let t=0;t<sec-1e-9;t+=1/60)fr()};
 const tapK=(k,hold)=>{press(k);run(hold||.05);rel(k)};
 /* each step's move, made with its keys, then the game runs on until the hero is free again */
 const MV={f:()=>{tapK('f',.3);run(.3)},L:()=>{tapK('e');run(.5)},H:()=>{tapK('r');run(.95)},air:()=>{tapK('w');run(.1);tapK('r');run(1.3)},
  g:()=>{tapK('g');run(.7)},gh:()=>{tapK('g',.8);run(.6)},q:()=>{tapK('q');run(.5)},c:()=>{tapK('c');run(.5)}};
 const ORDER=TUTS.map(s=>s.m);
 const snap=()=>{const o=[];for(let i=0;i<localStorage.length;i++){const k=localStorage.key(i);o.push([k,localStorage.getItem(k)])}return o.sort((a,b)=>a[0]<b[0]?-1:1)};
 const same=(a,b)=>JSON.stringify(a)===JSON.stringify(b);
 const diffK=(a,b)=>{const m={};for(const [k,v] of a)m[k]=v;const d=[];for(const [k,v] of b){if(m[k]!==v)d.push(k);delete m[k]}return d.concat(Object.keys(m))};   /* names only */
 /* every text drawn while fn runs, on any canvas (the HUD's panels are drawn on canvases of their own) */
 const said=fn=>{const l=[],C=CanvasRenderingContext2D.prototype,f=C.fillText;C.fillText=function(t){l.push(String(t));return f.apply(this,arguments)};try{fn()}finally{C.fillText=f}return l};
 const shot=()=>said(()=>{hudT=-1;fr()});
 const free=()=>!P.act&&!P.sk0&&!(P.dash>0)&&P.on&&!P.blk;
 const waitFree=()=>{let t=0;while(!free()&&t<4){fr();t+=1/60}return t};
 const start=()=>{keys();titleAct({t:'tut'});run(1/60)};
 /* to step i: each earlier step's move once, waiting out its "Great!" */
 const toStep=i=>{start();for(let j=0;j<i;j++){MV[ORDER[j]]();let t=0;while(TUT&&TUT.st===j&&t<3){fr();t+=1/60}waitFree()}};
 const fin=()=>{let t=0;while(TUT&&t<6){fr();t+=1/60}};

 /* ===== the main menu's button ===== */
 localStorage.clear();readSave(1);cleanSave();SAVE.wf={1:1,2:1,3:1,4:1,5:1,6:1,7:1};SAVE.wl=[7,3];save();readSave(1);cleanSave();readRun(1);
 mode='title';TS.view='menu';renderTitle();const th=$('title').innerHTML;
 rec('1 the main menu has a Tutorial button',/data-t="tut"/.test(th)&&/>Tutorial<small>/.test(th),{});

 /* a save that carries Storm's Rage and the bow, with a run saved on its first island (Continue) */
 startPlay();cut=null;arrived();toTitle();keys();
 const S0=snap(),SV0=stable(SAVE),RN0=JSON.stringify(RUN),CW0=carried().join();
 rec('2 set up: the save carries the axe and the bow, and has a saved run',CW0==='7,3'&&!!RUN&&S0.length>=2,{CW0,run:!!RUN,keys:S0.map(e=>e[0])});

 /* ===== starting ===== */
 start();
 rec('3 the button starts a practice island: no foe, chest, hazard or event, no arrival walk, one screen wide',!!TUT&&mode==='play'&&CUR.goal==='tut'&&!enemies.length&&!chests.length&&CUR.haz===''&&gs.ev===null&&!cut&&WW===800&&!PL.length&&TUT.st===0,
  {mode,goal:CUR.goal,foes:enemies.length,haz:CUR.haz,ev:gs.ev,cut:!!cut,WW,pl:PL.length});
 rec('4 the hero holds the sword, the weapon bar shows only the sword, and what is carried is untouched',P.w===0&&hudCw().join()==='0'&&carried().join()==='7,3'&&SAVE.wl.join()==='7,3',{w:P.w,cw:hudCw(),car:carried(),wl:SAVE.wl});
 const T0=shot();
 rec('5 its card shows step 1 of 8, its words, the key over the hero and the Skip button, and no island label',T0.includes('TUTORIAL: STEP 1 OF 8')&&T0.includes('Hold F to block')&&T0.includes('F')&&T0.includes('Skip (Enter)')&&!T0.some(t=>/opens the camp|Isle 1/.test(t)),{T0:T0.slice(0,30)});

 /* a minute and more standing still, with the save changed in memory meanwhile: the autosave would have written it by now (check 23 shows
    that it does outside the tutorial). And every function that writes, called straight: none of them writes */
 SAVE.mat.iron+=5;run(61);const c6=diffK(S0,snap());
 save();saveRaw();saveRun(true);writeRun();touchSlot();saveSlots();const c6b=diffK(S0,snap());SAVE.mat.iron-=5;
 rec('6 a minute in the tutorial writes nothing, even with the save changed in memory (the autosave stands still)',!c6.length&&TUT&&TUT.st===0,{changed:c6});
 rec('6b while it runs, save, saveRaw, saveRun, writeRun, touchSlot and saveSlots write nothing',!c6b.length,{changed:c6b});

 /* ===== every step: other moves and other keys never count, its own move counts once ===== */
 const wrong=[],once=[],words=[],OTHER=['w','a','d','s','x','v','h','i','1','2'];
 for(let i=0;i<ORDER.length;i++){const m=ORDER[i],st=TUTS[i];
  const tx=shot();if(!tx.includes(sgTx(st.tx)))words.push(i);
  for(const j of ORDER){if(j===m||(m==='g'&&j==='gh'))continue;   /* holding G starts with a press of it: that is the skill */
   MV[j]();if(!TUT||TUT.st!==i||TUT.ok>0)wrong.push(i+':'+j);waitFree()}
  for(const k of OTHER){tapK(k);run(.3);if(!TUT||TUT.st!==i||TUT.ok>0||P.w!==0||menuOpen)wrong.push(i+':'+k)}
  waitFree();MV[m]();let t=0;while(TUT&&TUT.st===i&&t<3){fr();t+=1/60}
  const a=TUT?TUT.st:-1;if(m!==ORDER[i+1]&&i<ORDER.length-1){MV[m]();}run(1);if(!(a===i+1&&(!TUT?i===ORDER.length-1:TUT.st===i+1)))once.push(i+':'+a+'>'+(TUT?TUT.st:'x'));
  waitFree()}
 rec('7 at every step every other move and every other key leaves the step as it is (the keys 1 and 2 keep the sword, I opens no camp)',!wrong.length,{wrong});
 rec('8 at every step its own move moves on exactly one step, and making it again does not skip the next',!once.length,{once});
 rec('9 every step shows its own words',!words.length,{words});
 rec('9b the skill\'s tip banner ("keep G held...") waits for a real run: in the tutorial its card says it',heldTip===0&&!/keep G held/.test(msg.t||''),{heldTip,msg:msg.t});
 const F0=shot();
 rec('10 after the last step: "Well done", every dot done',!!TUT&&TUT.st===ORDER.length&&F0.includes('Well done! You know every move.')&&F0.includes('TUTORIAL: ALL DONE'),{st:TUT&&TUT.st});
 fin();
 rec('11 a little later it leaves by itself, to the main menu',!TUT&&mode==='title'&&TS.view==='menu',{mode,view:TS.view});
 rec('12 finished: every key of the storage is the same as before it, and so are the save and the saved run in memory',same(snap(),S0)&&stable(SAVE)===SV0&&JSON.stringify(RUN)===RN0,{changed:diffK(S0,snap()),save:stable(SAVE)===SV0,run:JSON.stringify(RUN)===RN0});
 rec('13 in the whole tutorial no foe, chest, hazard, hurt, defeat or camp',same(Wt,W0),Wt);

 /* ===== never refused: each step begun with its move just made (stamina empty, every recharge full) ===== */
 const ref=[];start();
 for(let i=0;i<ORDER.length;i++){waitFree();P.st=0;P.acd=9;P.dcd=9;P.ktk=9;P.kt=9;P.cds[0]=P.cdt[0]=24;
  MV[ORDER[i]]();let t=0;while(TUT&&TUT.st===i&&t<3){fr();t+=1/60}if(!TUT||TUT.st!==i+1&&!(i===ORDER.length-1&&TUT.st===ORDER.length))ref.push(i)}
 rec('14 every move counts at once even with no stamina and every recharge full when its step begins',!ref.length,{ref});
 fin();
 /* and straight from the step before: each move made right as its step begins, after the one before */
 const seq=[];start();
 for(let i=0;i<ORDER.length;i++){MV[ORDER[i]]();let t=0;while(TUT&&TUT.st===i&&t<3){fr();t+=1/60}if(!TUT||TUT.st!==i+1)seq.push(i)}
 rec('15 done back to back, every move counts on its first try',!seq.length,{seq});
 fin();

 /* ===== leaving early: at every step, in the middle of its move, with Enter, the camp key or the Skip button ===== */
 const skip=[],how=['enter','tab','button'];
 for(let i=0;i<ORDER.length;i++){toStep(i);const m=ORDER[i];
  /* in the middle of the move */
  if(m==='f'){press('f');run(2/60)}else if(m==='gh'||m==='g'){press('g');run(.6)}else if(m==='air'){tapK('w');run(.1)}else if(m==='c'){press('c');run(2/60)}else if(m==='q'){tapK('q');run(2/60)}else{press(m==='L'?'e':'r');run(2/60)}
  const mid=P.blk||P.sk0||P.act||P.dash>0||!P.on||knives.length?1:0,w=how[i%3];
  if(w==='button'){const r=cv.getBoundingClientRect(),b=TUTB;cv.dispatchEvent(new PointerEvent('pointerdown',{clientX:r.left+(b.x+b.w/2)*r.width/800,clientY:r.top+(b.y+b.h/2)*r.height/450,bubbles:true}))}
  else{press(w);fr();rel(w)}
  keys();run(.3);
  const ok=!TUT&&mode==='title'&&TS.view==='menu'&&!P.act&&!P.sk0&&!(P.dash>0)&&!P.blk&&!knives.length&&P.w===7&&same(snap(),S0);
  if(!ok||!mid)skip.push({i,w,mid,tut:!!TUT,mode,view:TS.view,w7:P.w,kn:knives.length,st:same(snap(),S0)})}
 rec('16 at every step, in the middle of its move, Enter, the camp key or the Skip button leaves for the main menu with a clean hero and nothing saved',!skip.length,{skip});
 start();const r=cv.getBoundingClientRect();cv.dispatchEvent(new PointerEvent('pointerdown',{clientX:r.left+r.width/2,clientY:r.top+r.height/2,bubbles:true}));fr();
 rec('17 a click anywhere else on the screen does not leave',!!TUT&&mode==='play',{});
 press('e');press('enter');fr();rel('e');rel('enter');run(.5);
 rec('18 an attack key pressed with Enter does not act on the main menu (no run starts)',!TUT&&mode==='title'&&same(snap(),S0),{mode});

 /* ===== words: both HUD modes, the touch pad, rebound keys ===== */
 const hud=[];for(const v of ['simple','full']){sgSet('hud',v);start();const l=shot();if(!(l.includes('TUTORIAL: STEP 1 OF 8')&&l.includes('Hold F to block')&&!l.some(t=>/opens the camp|Isle 1/.test(t))))hud.push(v);tutLeave(1);run(.1)}
 sgSet('hud',HUD0);
 rec('19 the card is drawn in both HUD modes, Simple and Full detail, with no island label under it',!hud.length,{hud});
 window.__tutPad=1;toStep(3);const p1=shot();tapK('w');run(.08);const p2=shot();
 rec('20 with the touch pad: its buttons\' names, on the ground "Jump", in the air "Now tap Heavy!", and "Skip tutorial"',p1.includes('Tap Jump, then Heavy in the air')&&p1.includes('Jump')&&p1.includes('Skip tutorial')&&p2.includes('Now tap Heavy!')&&p2.includes('Heavy'),{p1:p1.slice(0,24),p2:p2.slice(0,24)});
 delete window.__tutPad;tutLeave(1);run(.1);
 sgBind('f',0,'k');start();const k1=shot();
 window.dispatchEvent(new KeyboardEvent('keydown',{key:'k'}));run(.25);window.dispatchEvent(new KeyboardEvent('keyup',{key:'k'}));let tk=0;while(TUT&&TUT.st===0&&tk<2){fr();tk+=1/60}
 rec('21 with Block on K: the card says "Hold K to block", the key over the hero says K, and pressing K counts',k1.includes('Hold K to block')&&k1.includes('K')&&!!TUT&&TUT.st===1,{k1:k1.slice(0,24),st:TUT&&TUT.st});
 tutLeave(1);sgReset();run(.1);

 /* ===== the saved run is still there ===== */
 titleAct({t:'cont'});
 rec('22 afterwards Continue resumes the saved run, with the carried weapons',mode==='play'&&!TUT&&CUR.goal!=='tut'&&P.w===7&&carried().join()==='7,3',{mode,goal:CUR.goal,w:P.w});
 toTitle();
 /* the control for check 6: the same minute on an island of a run (no foes, its goal check off) does write the changed save */
 startPlay();cut=null;arrived();enemies=[];const GS0=goalStep;goalStep=()=>{};const A23=snap();SAVE.mat.iron+=5;run(61);const c23=diffK(A23,snap());goalStep=GS0;SAVE.mat.iron-=5;
 rec('23 control: outside the tutorial the same minute does write it (the autosave)',c23.length>0,{c23});
 toTitle();
 /* ===== a new save's first Begin starts with the tutorial, then the first island ===== */
 const newSave=()=>{localStorage.clear();readSave(1);cleanSave();readRun(1);delete slotOf(SLOT).ask;TS.tut=0;TS.tutOk=0;init();mode='title';TS.view='menu';TS.act='';TS.ask=0;TS.msg='';keys()};
 const beginNew=()=>{titleAct({t:'new'});if(TS.view==='menu')titleAct({t:'new'})};   /* with a saved run, New run asks once more */
 newSave();beginNew();const v1=TS.view;titleAct({t:'first-skip'});const v2=TS.view,tt=TS.tut;titleAct({dgo:1});const S24=snap();
 rec('24 a new save\'s first Begin ("Protect this save?", then a difficulty) starts with the tutorial',v1==='first'&&v2==='diff'&&tt===SLOT&&!!TUT&&TUT.then===1&&mode==='play'&&CUR.goal==='tut'&&DIFF===1,{v1,v2,tt,tut:!!TUT,mode,DIFF});
 run(2);const S24b=snap();press('enter');fr();rel('enter');
 rec('25 skipped there, it goes on to the first island of the run, on the difficulty just chosen, and the tutorial wrote nothing',!TUT&&mode==='play'&&CUR.goal!=='tut'&&wv===1&&DIFF===1&&SAVE.dsel===1&&same(S24,S24b),{mode,goal:CUR.goal,wv,DIFF,changed:diffK(S24,S24b)});
 toTitle();keys();beginNew();const v3=TS.view;titleAct({dgo:1});
 rec('26 that save\'s next Begin goes straight to the difficulty, then the run',v3==='diff'&&!TUT&&mode==='play'&&CUR.goal!=='tut',{v3,tut:!!TUT,mode});
 toTitle();
 newSave();beginNew();titleAct({t:'first-skip'});titleAct({dgo:0});
 for(let i=0;i<ORDER.length;i++){MV[ORDER[i]]();let t=0;while(TUT&&TUT.st===i&&t<3){fr();t+=1/60}waitFree()}
 const F27=shot();fin();
 rec('27 finished there: "Well done! Off to the first island.", then the run begins by itself',F27.includes('Well done! Off to the first island.')&&!TUT&&mode==='play'&&CUR.goal!=='tut'&&wv===1&&DIFF===0,{mode,goal:CUR.goal,said:F27.filter(t=>/Well done|STEP/.test(t))});
 toTitle();
 newSave();titleAct({t:'tut'});run(.2);tutLeave(1);beginNew();titleAct({t:'first-skip'});titleAct({dgo:1});
 rec('28 opened from the menu\'s button first, the first Begin does not start it again',!TUT&&mode==='play'&&CUR.goal!=='tut',{tut:!!TUT,mode});
 toTitle();
 newSave();SAVE.mat.iron=3;save();delete slotOf(SLOT).ask;beginNew();const v29=TS.view;titleAct({t:'first-skip'});titleAct({dgo:1});
 rec('29 a save with things in it (as an old save from before that panel has: here some iron) gets the panel, but not the tutorial',v29==='first'&&!TUT&&mode==='play'&&CUR.goal!=='tut',{v29,tut:!!TUT,mode});
 toTitle();
 newSave();openMenu('race');const rb=$('menu').querySelector('button[data-race="human"]');if(rb)rb.click();const t31=SAVE.t;$('go').click();beginNew();titleAct({t:'first-skip'});titleAct({dgo:1});
 rec('31 a newcomer who picked a race in the camp first (which saves the save) still gets it',!!rb&&t31>0&&!menuOpen&&!!TUT&&TUT.then===1,{rb:!!rb,t31,menu:menuOpen,tut:!!TUT});
 tutLeave(1);toTitle();
 newSave();beginNew();titleAct({t:'first-skip'});titleAct({t:'back'});SAVE.mat.wood=2;beginNew();const v32=TS.view;titleAct({dgo:1});
 rec('32 the save is looked at again at the difficulty: given something in between (here wood, as a save code read in would), no tutorial',v32==='diff'&&!TUT&&mode==='play'&&CUR.goal!=='tut',{v32,tut:!!TUT,mode});
 toTitle();
 newSave();beginNew();titleAct({t:'first-set',pw2:'test-only'});const v30=TS.view;titleAct({dgo:2});
 rec('30 giving the save a password at that panel starts the tutorial too',v30==='diff'&&!!TUT&&TUT.then===1&&DIFF===2,{v30,tut:!!TUT,DIFF});
 tutLeave(1);
 rec('30b and leaving it goes on to the run',!TUT&&mode==='play'&&CUR.goal!=='tut'&&wv===1,{mode,goal:CUR.goal});
 toTitle();
 out.data.ms=Math.round(performance.now()-T00);

 rec('no error',!window.__errs||!window.__errs.length,window.__errs);
}catch(e){rec('no error',0,String(e&&e.stack||e))}finally{try{if(TUT)tutLeave(1);delete window.__tutPad;sgSet('hud',HUD0)}catch(e){}}finish()})();
