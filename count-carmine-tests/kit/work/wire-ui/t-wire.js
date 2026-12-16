/* wire-ui: every menu and progress event fires its sound exactly once, with a recorder in place of sfx */
(function(){
const out={steps:[],data:{}};const rec=(name,ok,info)=>out.steps.push({name,ok:!!ok,info:ok?undefined:info});
function finish(){out.errors=window.__errs;const p=document.createElement('pre');p.id='__t';p.textContent='B64['+btoa(unescape(encodeURIComponent(JSON.stringify(out))))+']';document.body.appendChild(p)}
try{
 window.__noCamp=1;const DT=1/120;
 let REC=[];sfx=function(n,o){REC.push([n,o&&o.x,o&&o.p])};
 const cnt=n=>REC.filter(r=>r[0]===n).length,names=()=>REC.map(r=>r[0]).join(',');
 /* expect exactly this list of names (in any order) from fn */
 const exp=(label,fn,want)=>{REC=[];fn();const got=REC.map(r=>r[0]).sort().join(','),w=want.slice().sort().join(',');rec(label,got===w,{got,want:w});return REC};
 const fresh=d=>{localStorage.clear();readSave(1);cleanSave();readRun(1);SAVE.dsel=d||0;DIFF=d||0;save();startPlay();cut=null};
 const keys=()=>{for(const k in D)D[k]=0;for(const k in K)K[k]=0};
 const def=(s,goal,t)=>({s,kind:'normal',goal:goal||'clear',th:t||'meadow',name:'Test',haz:'',chest:false,forge:false});
 const stage=(s,goal,d,t)=>{fresh(d);keys();setupStage(s,def(s,goal,t));cut=null;gs.ev=null;enemies=[];zones=[];eshots=[];chests=[];P.x=400;P.y=G;P.on=true;P.vy=0;P.hp=P.mh;P.st=P.ms};
 const run=(sec,each)=>{let t=0;while(t<sec){if(each&&each(t)===true)break;step(DT);t+=DT}return t};
 let TS0=1000;const frames=(sec)=>{const n=Math.round(sec*120);for(let i=0;i<n;i++){TS0+=1000/120;frame(TS0)}};
 const title=()=>{localStorage.clear();readSave(1);cleanSave();readRun(1);init();mode='title';lastMode='title';TS.view='menu';TS.act='';TS.msg='';TS.ask=0;menuOpen=false;keys()};

 /* ---------- title screen ---------- */
 title();
 exp('title: How to play button = ui_click',()=>titleAct({t:'how'}),['ui_click']);
 exp('title: Back = ui_click',()=>titleAct({t:'back'}),['ui_click']);
 exp('title: Saves = ui_click',()=>titleAct({t:'saves'}),['ui_click']);
 exp('title: Set password on save 2 (form) = ui_click',()=>titleAct({sp:2}),['ui_click']);
 exp('title: confirm without a new password = ui_deny',()=>titleAct({sgo:'1',pw:'',pw2:''}),['ui_deny']);
 exp('title: confirm with a new password = ui_click',()=>titleAct({sgo:'1',pw:'',pw2:'tq'}),['ui_click']);
 exp('title: Open locked save 2 (form) = ui_click',()=>titleAct({so:2}),['ui_click']);
 exp('title: wrong save password = ui_deny',()=>titleAct({sgo:'1',pw:'nope'}),['ui_deny']);
 rec('  ...and the save stays closed',SLOT===1,{SLOT});
 exp('title: Cancel = ui_click',()=>titleAct({sgo:'0'}),['ui_click']);
 exp('title: Rename (form) = ui_click',()=>titleAct({sr:1}),['ui_click']);
 exp('title: rename done = ui_click',()=>titleAct({sgo:'1',pw:'',name:'Tester'}),['ui_click']);
 exp('title: Delete save 2 (form) = ui_click',()=>titleAct({sd:2}),['ui_click']);
 exp('title: delete with a wrong password = ui_deny',()=>titleAct({sgo:'1',pw:'nope'}),['ui_deny']);
 exp('title: delete with the right password = ui_click',()=>titleAct({sgo:'1',pw:'tq'}),['ui_click']);
 exp('title: open save 1 (unlocked) = ui_pick',()=>titleAct({so:1}),['ui_pick']);
 exp('title: Full screen = ui_click (toggleFs)',()=>titleAct({t:'fs'}),['ui_click']);
 TS.view='menu';
 exp('title: Camp button = ui_click',()=>{titleAct({t:'camp'})},['ui_click']);closeMenu();menuOpen=false;
 SLOTS.s[1]=SLOTS.s[1]||{};
 exp('title: Begin (no run) = ui_click, opens a panel',()=>titleAct({t:'new'}),['ui_click']);
 TS.view='first';
 exp('title: "Set it and begin" with no password = ui_deny',()=>titleAct({t:'first-set',pw2:''}),['ui_deny']);
 exp('title: Begin without a password = ui_click',()=>titleAct({t:'first-skip'}),['ui_click']);
 rec('  ...and the difficulty panel is up',TS.view==='diff',{v:TS.view});
 exp('title: choosing a difficulty = ui_pick + ui_start, and the run starts',()=>titleAct({dgo:1}),['ui_pick','ui_start']);
 rec('  ...mode is play on Normal',mode==='play'&&DIFF===1,{mode,DIFF});

 /* the keys of the title screen: Tab back from a panel, Enter/1-4 on the difficulty panel */
 title();TS.view='how';
 exp('title key: Tab from How to play = one ui_click',()=>{press('tab');frames(.1);rel('tab');frames(.1)},['ui_click']);
 title();TS.view='diff';
 exp('title key: Tab from the difficulty panel = one ui_click',()=>{press('tab');frames(.1);rel('tab');frames(.1)},['ui_click']);
 title();TS.view='diff';
 exp('title key: 3 on the difficulty panel = ui_pick + ui_start (held key does not repeat)',()=>{press('3');frames(.5);rel('3');frames(.05)},['ui_pick','ui_start']);
 rec('  ...run started on Hard',mode==='play'&&DIFF===2,{mode,DIFF});

 /* ---------- continuing a run ---------- */
 stage(3,'clear');REC=[];arrived();toTitle();
 rec('quitting to the title saves the run',!!RUN,{RUN:!!RUN});
 exp('title: Continue = ui_start',()=>titleAct({t:'cont'}),['ui_start']);
 rec('  ...and the run is back',mode==='play',{mode});

 /* ---------- run_saved: when the "Game saved" notice appears ---------- */
 stage(3,'clear');svT=0;
 exp('arriving on an island saves the run: run_saved once',()=>arrived(),['run_saved']);
 exp('an automatic save while the notice is still up is silent',()=>{CKA=runSnap('a');CKA.s=99;saveRun()},[]);
 exp('a manual save always sounds',()=>saveRun(true),['run_saved']);
 frames(2.5);rec('the notice fades in frame()',svT<=0,{svT});
 exp('the next automatic save after the notice is gone sounds again',()=>{CKA=runSnap('a');CKA.s=98;saveRun()},['run_saved']);
 svT=0;REC=[];autoT=0;frames(61);
 rec('the once-a-minute autosave makes one run_saved in 61 s',cnt('run_saved')===1,{n:cnt('run_saved'),all:names()});

 /* ---------- skill points ---------- */
 stage(3,'clear');REC=[];
 gainSP(5,true);rec('the first gain after a new run sounds at once',cnt('sp_gain')===1,{all:names()});
 for(let i=0;i<5;i++)gainSP(1,true);rec('five gains in one tick: still one sound',cnt('sp_gain')===1,{n:cnt('sp_gain')});
 run(.3);gainSP(1,true);rec('a gain .3 s later sounds again',cnt('sp_gain')===2,{n:cnt('sp_gain')});
 REC=[];gainSP(.4,true);rec('a fraction of a point (no +SP pop) is silent',cnt('sp_gain')===0,{n:cnt('sp_gain')});
 REC=[];P.spf=0;let tt=0;run(10,()=>{if((tt+=DT)>=.05){tt=0;gainSP(1,true)}});
 rec('20 gains a second for 10 s: at most 4 sp_gain a second',cnt('sp_gain')<=41&&cnt('sp_gain')>=30,{n:cnt('sp_gain')});

 /* ---------- unlocks ---------- */
 stage(3,'clear');SAVE.races=SAVE.races.filter(r=>r!=='sylph');
 exp('unlockRace = race_unlock once',()=>unlockRace('sylph'),['race_unlock']);
 exp('unlocking it again is silent',()=>unlockRace('sylph'),[]);
 const pk=Object.keys(PK).find(k=>k!=='vamp'&&!SAVE.perks.includes(k));
 exp('a chest with a perk = perk_unlock',()=>openChest({x:400,y:G,item:pk}),['perk_unlock']);
 const rl=Object.keys(RL).find(k=>!SAVE.relics.includes(k));
 exp('a chest with a relic: no perk_unlock (left to the chest wiring)',()=>openChest({x:400,y:G,item:rl}),[]);
 /* the forge: a weapon forged is a weapon unlocked */
 stage(3,'clear');CUR.forge=true;gs.fx=600;SAVE.mat.iron=99;SAVE.mat.wood=99;delete SAVE.wf[1];startForge(1);
 rec('forge started',!!FG,{});REC=[];FG.p=.99;FG.hot=1;press('e');run(.05);rel('e');
 rec('forging the spear = weapon_unlock once',cnt('weapon_unlock')===1&&SAVE.wf[1]===1,{all:names(),wf:SAVE.wf});
 REC=[];run(4);rec('  ...and not again while the forge finishes',cnt('weapon_unlock')===0,{all:names()});
 /* the Count's drops on Hard: race, perk and rapier, once each */
 fresh(2);keys();setupStage(NS,routeOpts(NS)[0]);cut=null;SAVE.races=SAVE.races.filter(r=>r!=='vampire');SAVE.perks=SAVE.perks.filter(r=>r!=='vamp');delete SAVE.wf[5];
 B.hp=0;exp('the Count falls on Hard for the first time: race, perk and weapon unlock',()=>check(),['race_unlock','perk_unlock','weapon_unlock']);
 exp('  ...check() again while he dies: silent',()=>check(),[]);

 /* ---------- victory and defeat ---------- */
 stage(3,'clear');frames(.05);REC=[];mode='lose';frames(1);
 rec('defeat screen: defeat once',cnt('defeat')===1&&REC.length===1,{all:names()});
 exp('Enter on the defeat screen = ui_click (back to the difficulty panel)',()=>{press('enter');frames(.3);rel('enter');frames(.05)},['ui_click']);
 rec('  ...difficulty panel up',mode==='title'&&TS.view==='diff',{mode,v:TS.view});
 stage(3,'clear');frames(.05);REC=[];mode='win';frames(1);
 rec('victory screen: victory once',cnt('victory')===1&&REC.length===1,{all:names()});
 exp('E on the victory screen starts endless mode = ui_start',()=>{press('e');frames(.3);rel('e');frames(.02)},['ui_start']);
 rec('  ...endless isle 1',mode==='play'&&wv===NS+2,{mode,wv});
 stage(3,'clear');frames(.05);mode='lose';frames(.2);
 exp('M on the defeat screen = ui_click (title)',()=>{press('m');frames(.2);rel('m');frames(.02)},['ui_click']);

 /* ---------- camp actions ---------- */
 const camp=()=>{cleared=true;menuOpen=true;CAMPA=null;mtab='skills'};
 stage(3,'clear');camp();const sk=Object.keys(P.sk)[0];
 P.sp=999;exp('skill upgrade = ui_upgrade',()=>menuAct({s:sk},''),['ui_upgrade']);
 P.sp=0;exp('skill upgrade without points = ui_deny',()=>menuAct({s:sk},''),['ui_deny']);
 const pks=Object.keys(PK).filter(k=>k!=='vamp').slice(0,3);pks.forEach(k=>{if(!SAVE.perks.includes(k))SAVE.perks.push(k)});P.pk=[];
 let r=exp('equip a perk = ui_pick',()=>menuAct({p:pks[0]},''),['ui_pick']);rec('  ...at normal pitch',!r[0]||!r[0][2]||r[0][2]===1,{r});
 r=exp('unequip it = ui_pick',()=>menuAct({p:pks[0]},''),['ui_pick']);rec('  ...lower pitch',r[0]&&r[0][2]===.8,{r});
 menuAct({p:pks[0]},'');menuAct({p:pks[1]},'');
 exp('a third perk (slots full) = ui_deny',()=>menuAct({p:pks[2]},''),['ui_deny']);
 P.sp=999;exp('perk level up = ui_upgrade (+ the run is saved)',()=>{menuAct({pu:pks[0]},'');REC=REC.filter(x=>x[0]!=='run_saved')},['ui_upgrade']);
 P.sp=0;exp('perk level up without points = ui_deny',()=>menuAct({pu:pks[0]},''),['ui_deny']);
 const rls=Object.keys(RL);rls.forEach(k=>{if(!SAVE.relics.includes(k))SAVE.relics.push(k)});P.eq=[];
 exp('equip a relic = ui_pick',()=>menuAct({r:rls[0]},''),['ui_pick']);
 exp('unequip a relic = ui_pick',()=>menuAct({r:rls[0]},''),['ui_pick']);
 while(P.eq.length<relCap())P.eq.push(rls[P.eq.length+1]);
 exp('a relic beyond the cap = ui_deny',()=>menuAct({r:rls[rls.length-1]},''),['ui_deny']);
 const ar=Object.keys(AR)[0];SAVE.ar[ar]=1;SAVE.aw=[];
 exp('wear armour = ui_pick',()=>menuAct({arw:ar},''),['ui_pick']);
 exp('take armour off = ui_pick',()=>menuAct({arw:ar},''),['ui_pick']);
 SAVE.mat.iron=999;exp('armour level up = ui_upgrade',()=>menuAct({aru:ar},''),['ui_upgrade']);
 SAVE.mat.iron=0;exp('armour level up without iron = ui_deny',()=>menuAct({aru:ar},''),['ui_deny']);
 const sh=Object.keys(SH)[0];SAVE.shs[sh]=1;SAVE.she='';
 exp('equip a shield = ui_pick',()=>menuAct({she:sh},''),['ui_pick']);
 P.sp=999;exp('shield level up = ui_upgrade',()=>{menuAct({shu:sh},'');REC=REC.filter(x=>x[0]!=='run_saved')},['ui_upgrade']);
 P.sp=0;exp('shield level up without points = ui_deny',()=>menuAct({shu:sh},''),['ui_deny']);
 SAVE.races.push('sylph');
 exp('choose a race = ui_pick',()=>menuAct({race:'sylph'},''),['ui_pick']);
 SAVE.races=SAVE.races.filter(x=>x!=='wolfkin');
 exp('a locked race = ui_deny',()=>menuAct({race:'wolfkin'},''),['ui_deny']);
 SAVE.wf[1]=1;SAVE.wl=[0];P.w=0;P.act='';P.sk0='';
 exp('carry a second weapon = ui_pick',()=>menuAct({wc:1},''),['ui_pick']);
 exp('take a weapon in hand = ui_pick',()=>menuAct({w:1},''),['ui_pick']);
 exp('put one away = ui_pick',()=>menuAct({wc:0},''),['ui_pick']);
 exp('putting the last one away = ui_deny',()=>menuAct({wc:1},''),['ui_deny']);
 cleared=false;exp('gear change during an island (not cleared) = ui_deny',()=>menuAct({p:pks[0]},''),['ui_deny']);
 /* the Next-island tab */
 stage(3,'clear');P.sp=0;clearStage();camp();pending=true;mtab='next';
 rec('a boon offer is up',!!BOFF&&!BOFF.done,{BOFF});
 exp('picking a boon = boon_pick (+ the run is saved)',()=>{menuAct({boon:BOFF.ids[0]},'');REC=REC.filter(x=>x[0]!=='run_saved')},['boon_pick']);
 exp('a second boon: silent (already picked)',()=>menuAct({boon:BOFF.ids[1]},''),[]);
 exp('picking a route = route_pick',()=>menuAct({route:'1'},''),['route_pick']);
 stage(3,'clear');P.sp=0;clearStage();camp();pending=true;mtab='next';REC=[];
 press('1');frame(TS0+=8);rel('1');rec('key 1 picks a boon = boon_pick',cnt('boon_pick')===1,{all:names()});
 /* run_saved stays quiet for automatic saves behind the camp menu, but a manual save there sounds */
 stage(3,'clear');camp();svT=0;const pk2=Object.keys(PK).find(k=>k!=='vamp');if(!SAVE.perks.includes(pk2))SAVE.perks.push(pk2);P.sp=999;
 exp('perk level up in the camp: ui_upgrade only (its automatic save is quiet)',()=>menuAct({pu:pk2},''),['ui_upgrade']);
 rec('  ...but the run was saved',svT>0,{svT});
 cleared=true;exp('Save now in the camp = run_saved',()=>menuAct({sv:'now'},''),['run_saved']);
 /* the Save tab and the camp on the title screen */
 stage(3,'clear');camp();cleared=false;CKA=null;
 exp('Save now with nothing to save = ui_deny',()=>menuAct({sv:'now'},''),['ui_deny']);
 title();menuOpen=true;CAMPA=null;
 exp('camp on the title: difficulty = ui_pick',()=>menuAct({diff:'2'},''),['ui_pick']);
 exp('camp on the title: Peril = ui_pick',()=>menuAct({tier:'0'},''),['ui_pick']);

 /* ---------- 10 s of ordinary play: no name above 8 a second ---------- */
 /* a real fight: weak zombies keep coming next to the hero, who swings at them, so kills pay skill points all the time */
 stage(3,'clear');REC=[];const RT=[];sfx=function(n,o){RT.push([n,ST.time])};let nf=0;
 run(10,t=>{if(t>=nf){nf+=.4;const e=mk('zombie',P.x+(P.f>0?50:-50),G,{tm:99});e.hp=1;enemies.push(e)}if(Math.floor(t*6)%2)press('e');else rel('e');if(Math.floor(t)%3===0)press('d');else rel('d')});rel('e');rel('d');
 rec('  the fight paid skill points with sound',RT.some(r=>r[0]==='sp_gain'),{names:[...new Set(RT.map(r=>r[0]))],sp:P.sp});
 const per={};for(const [n,t] of RT){const k=n+'@'+Math.floor(t);per[k]=(per[k]||0)+1}
 const mx=Math.max(0,...Object.values(per));rec('10 s of play: no name more than 8 times in any second',mx<=8,{per});
 out.data.play10=RT.reduce((a,[n])=>(a[n]=(a[n]||0)+1,a),{});
}catch(e){rec('threw',false,String(e&&e.stack||e))}
finish()})();
