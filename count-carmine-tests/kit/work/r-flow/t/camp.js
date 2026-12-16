/* THE CAMP AND KEYS AT AWKWARD MOMENTS: Tab, I, Enter, E pressed on the very frame a scene, a hop, a journey or the camp starts or ends,
   Enter held across transitions. After each the game must go on: the camp opens and closes, the hero walks, the island can be left. */
window.__quiet=1;
function goIsle(s){window.__noCamp=0;newRun(0);if(s)setupStage(s,s===NS?routeOpts(NS)[0]:undefined);arrive();return s===NS?B:enemies.find(e=>e.mini)}
/* the game still works: camp opens and closes by Tab, the hero walks */
function alive(where){
 if(!until(()=>!SCN&&!cut&&!campBusy(),8,where+': settles'))return;
 if(menuOpen&&!pending){tapK('tab');play(.05);if(menuOpen){stuck(where+': camp will not close');return}}if(menuOpen&&pending)return;
 until(()=>hst<=0,1,where+': hit-stop ends');
 tapK('tab');until(()=>!campBusy(),2,where+': camp anim');const op=menuOpen;tapK('tab');play(.05);
 rec(where+': camp opens and closes',op&&!menuOpen,state());
 const x0=P.x;press(P.x<WW/2?'d':'a');play(.3);rel('d');rel('a');play(.05);rec(where+': hero walks',Math.abs(P.x-x0)>5,{x0,x:P.x,st:state()})}
const KEYS=['tab','i','enter','e','1'];
/* 1. a key on the frame of the killing blow (scene start), and at the last frames of the finisher */
for(const k of KEYS)for(const when of ['start','end']){LBL='fin '+k+' '+when;
 const o=goIsle(4);arm(0);o.x=500;o.s='idle';o.tm=9;P.x=440;o.hp=1;
 if(when==='start'){press(k);hurtFoe(o,999,'H');F1();rel(k)}else{hurtFoe(o,999,'H');const d=SCN.d;play(d-3/60);press(k);F1();F1();rel(k)}
 until(()=>!SCN,5,'finisher ends');play(.1);if(menuOpen){until(()=>!campBusy(),2,'anim');tapK('tab');play(.05)}until(()=>cleared,2,'cleared');rest(LBL);alive(LBL)}
/* 2. keys on the first and last frames of the arrival hop, the hop off and the journey */
for(const k of KEYS){LBL='hop '+k;
 goIsle(0);clearIsle();toExit();campPick(1,0);press(k);F1();rel(k);
 until(()=>jnOn(),6,'journey starts');press(k);F1();rel(k);if(k!=='enter'){play(.5);press(k);F1();rel(k)}
 until(()=>!jnOn(),12,'journey ends');press(k);F1();rel(k);until(()=>!cut,6,'arrival ends');rest(LBL);alive(LBL)}
/* 3. Enter held down through the whole trip: one skip at most, nothing stuck */
{LBL='enter held';goIsle(0);clearIsle();toExit();campPick(1,0);press('enter');play(4);rel('enter');until(()=>!cut,12,'trip ends');rest(LBL);alive(LBL)}
/* 4. Tab on the frame the hero reaches the exit; Tab again during the camp animation; Escape-like close then leave */
{LBL='exit tab';goIsle(0);clearIsle();press('d');until(()=>P.x>WW-90,20,'near exit');press('tab');F1();rel('tab');rel('d');play(.3);tapK('tab');play(.1);
 out.data.exitTab=state();if(menuOpen&&!pending){tapK('tab');play(.1)}
 if(menuOpen&&pending){campPick(1,0)}else{toExit();campPick(1,0)}
 rec(LBL+' the trip starts',travel(1),state());rest(LBL)}
/* 5. the camp opened mid-fight right after a finisher, while the hit-stop runs, then closed: the island still clears */
{LBL='camp after fin';const o=goIsle(8);arm(2);o.x=500;o.s='idle';o.tm=9;P.x=440;o.hp=1;hurtFoe(o,999,'H');tapK('enter');until(()=>!SCN,1,'skip');tapK('tab');
 until(()=>!campBusy(),2,'anim');const op=menuOpen;tapK('tab');play(.1);rec(LBL+' camp opened and closed',op&&!menuOpen,state());until(()=>cleared,2,'cleared after camp');rest(LBL);alive(LBL)}
/* 6. the Count's finisher, played and skipped, then the win screen: E for the endless isles, Enter for the title */
for(const sk of [false,true])for(const k of ['e','enter']){LBL='win '+sk+' '+k;
 goIsle(NS);arm(sk?3:5);B.s='idle';B.t=9;B.hp=1;hurtFoe(B,999,'H');rec(LBL+' finisher',!!SCN,state());if(sk){play(.7);tapK('enter')}
 if(!until(()=>mode==='win',9,'win comes'))continue;play(.5);rest(LBL);
 tapK(k);play(.1);if(k==='e'){rec(LBL+' endless starts',mode==='play'&&wv===NS+2,state());arrive();rest(LBL+' endless');alive(LBL)}
 else rec(LBL+' title / difficulty',mode==='title',state())}
