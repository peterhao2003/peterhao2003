/* The Debug tab's four cheats: no cooldown, God mode, damage, health (2.8.0) */
/* (the helpers below are the photo kit's, bh/lib.js, copied in so the test stands alone) */
(function(){
/* bh/lib.js: stands in front of your test, inside the same function: every name here is yours to use, and none can clash with the game's.
   The page's own loop stands still. Your test moves the game: ticks() = rules only (fast), frames() = the whole loop (input, rules, effects, camera, drawing). */
window.requestAnimationFrame=()=>0;window.__noFast=1;window.__noCamp=1;
const BH={steps:[],data:{},sn:[],ts:1e6,cw:400,cols:4};
/* results: rec('what must hold', truth, {numbers shown when it fails}); note('name', value) is always shown */
const rec=(name,ok,info)=>{BH.steps.push({name:String(name),ok:!!ok,info:ok?undefined:info});return !!ok},note=(k,v)=>{BH.data[k]=v},r2=v=>typeof v==='number'?Math.round(v*100)/100:v;
/* scenes(1): journeys, finishing moves, a boss's execution of the hero ... are played (as for a player); scenes(0), the default: skipped at once */
const scenes=on=>{window.__noCamp=on?0:1};
/* ---------- real input: what a keyboard and a mouse send. down('e') up('e') hit('e') (one frame long); mdown(0,x,y) mup(0) mmove(x,y) in game units (the screen is 800 x 450); btn 0 left, 2 right */
const kev=(t,k,o)=>document.body.dispatchEvent(new KeyboardEvent(t,Object.assign({key:k,bubbles:true,cancelable:true},o||{})));
const down=k=>kev('keydown',k),up=k=>kev('keyup',k);
const mev=(t,b,x,y,to)=>{const r=cv.getBoundingClientRect(),e={button:b,buttons:t==='mousedown'?1:0,clientX:r.left+(x===undefined?SG.px:x)*r.width/800,clientY:r.top+(y===undefined?SG.py:y)*r.height/450,bubbles:true,cancelable:true,pointerType:'mouse'};(to||cv).dispatchEvent(/^(click|pointer|aux)/.test(t)?new PointerEvent(t,e):new MouseEvent(t,e))};
const mmove=(x,y)=>mev('mousemove',0,x,y),mdown=(b,x,y)=>{mev('pointerdown',b,x,y);mev('mousedown',b,x,y)},mup=(b,x,y)=>{mev('pointerup',b,x,y);mev('mouseup',b,x,y);mev(b===0?'click':b===2?'contextmenu':'auxclick',b,x,y)};
/* mouse aim on or off, as the Settings tab does it */
const mouseAim=on=>{SG.fine=true;sgSet('ctl',on?'mouse':'keys');sgMode()};
const keysUp=()=>{for(const k in D)D[k]=0;for(const k in K)K[k]=0};
/* ---------- time */
const ticks=(sec,each)=>{let t=0;while(t<sec-1e-9){if(each&&each(t)===true)break;step(1/120);t+=1/120}return t};
const frames=(sec,each,fps)=>{const d=1/(fps||60);let t=0;while(t<sec-1e-9){if(each&&each(t)===true)break;BH.ts+=1000*d;frame(BH.ts);t+=d}return t};
const hit=(k,sec)=>{down(k);frames(sec||1/60);up(k)};      /* press, hold for sec, let go */
const until=(cond,max)=>{const t=frames(max||10,()=>cond()===true);return cond()?t:-1};      /* frames until it is true: the seconds it took, or -1 */
/* noDraw(1): frames() do not paint (about ten times faster; errors in the drawing code are not found then) */
const draw0=draw,noDraw=on=>{draw=on?()=>{}:draw0};
/* ---------- a new game. o = difficulty 0..3, or {d, w:[weapon in hand, second], race, perks:[], relics:[], sh:'std'|'thr'|'lng', shl:1..5, armor:['helm',...], pl: perk level, tier, oq (sea flags), save(){...} more changes before the start} */
const fresh=o=>{o=typeof o==='number'?{d:o}:o||{};localStorage.clear();readSave(1);cleanSave();readRun(1);const w=o.w||[0,1];
 for(const k of [1,2,3,4,5,6,7])if(o.all!==0||w.includes(k))SAVE.wf[k]=1;SAVE.oq=o.oq===undefined?7:o.oq;SAVE.wl=w.slice(0,2);SAVE.race=o.race||'human';if(SAVE.race!=='human')SAVE.races=[SAVE.race];
 for(const p of o.perks||[]){SAVE.perks.push(p);SAVE.pe.push(p);SAVE.pl[p]=o.pl||1}for(const r of o.relics||[]){SAVE.relics.push(r);SAVE.eq.push(r)}
 if(o.sh){SAVE.shs[o.sh]=o.shl||1;SAVE.she=o.sh}for(const a of o.armor||[]){SAVE.ar[a]=1;SAVE.aw.push(a)}SAVE.dsel=o.d||0;SAVE.tier=SAVE.tsel=o.tier||0;if(o.save)o.save();cleanSave();save();
 keysUp();scErr='';oqErr='';startPlay();cut=null;fade=0;lastMode=mode;P.w=carried()[0];stats();P.hp=P.mh;P.st=P.ms;return P};
/* weapon(w): put weapon w (0 sword 1 spear 2 axe 3 bow 4 daggers 5 rapier 6 trident 7 Storm's Rage, 'fists') into the hand, everything ready */
const weapon=w=>{P.w=w==='fists'?4:w;if(!carried().includes(P.w)){SAVE.wl=[P.w,carried()[0]===P.w?0:carried()[0]];}stats();P.dg=w==='fists'?0:2;if(w==='fists')P.srX=null;P.srX=null;P.srGs=gs;P.cds=P.cds.map(()=>0);P.cdt=P.cdt.map(()=>0);if(typeof bqFill==='function')bqFill()};
/* isle(s, def): the real isle number s (0 = first; mini bosses 4 8 12 15 18 21; the castle 22 = NS), or with def {goal, th, haz, chest, forge, ...} your own */
const isle=(s,def)=>{setupStage(s,def?Object.assign({s,kind:'normal',goal:'clear',th:'meadow',name:'Test',haz:'',chest:false,forge:false},def):undefined);cut=null;fade=0;P.hp=P.mh;P.st=P.ms;P.hurt=0;return gs};
/* empty(): a quiet meadow: no foe, no event, no shot; the hero in the middle, healthy. Extra fields go to its definition */
const empty=(def,s)=>{isle(s===undefined?5:s,Object.assign({goal:'clear'},def||{}));gs.ev=null;enemies=[];zones=[];eshots=[];chests=[];P.x=400;P.y=G;P.on=true;P.vy=0;P.f=1;return P};
const foe=(t,x,ex)=>{const e=mk(t,x,FLY[t]?G-40:G,ex||{});enemies.push(e);return e};
/* mini('warlord') ... : his isle, him standing there; castle(): the Count in his hall, awake; sea(L): level 1 crab, 2 serpent, 3 Hydra */
const mini=t=>{isle(+Object.keys(MINI).find(k=>MINI[k]===t));return enemies.find(e=>e.mini)};
const castle=()=>{setupStage(NS,routeOpts(NS)[0]);cut=null;fade=0;P.hp=P.mh;P.st=P.ms;let n=0;while(B&&B.s==='intro'&&n++<600)step(1/120);P.hp=P.mh;return B};
const sea=L=>{setupStage(OQ_AT-1,oqDef(L));cut=null;gs.ev=null;fade=0;P.hp=P.mh;P.st=P.ms;return gs.oqB};
/* a last blow by the rules: the foe falls as if struck by you (a finishing move begins when scenes are on) */
const finish=o=>{if(o===B){B.hp=1}else o.hp=1;hurtFoe(o,9999,'H')};
/* ---------- pictures: snap('label') takes the whole screen, snap('label',x,y,w,h) a part of it (screen units); at('label',wx,wy,w) a part round a point of the WORLD. All land on one sheet <your test>.png */
const snap=(label,x,y,w,h)=>{x=x||0;y=y||0;w=w||W;h=h||w*9/16;const k=cv.width/W,c=document.createElement('canvas');c.width=BH.cw;c.height=Math.round(BH.cw*h/w);c.getContext('2d').drawImage(cv,x*k,y*k,w*k,h*k,0,0,c.width,c.height);BH.sn.push({c,label:String(label===undefined?'':label)})};
const at=(label,wx,wy,w)=>{w=w||200;const h=w*9/16;snap(label,clamp(wx-cam-w/2,0,W-w),clamp(wy-camY-h/2,0,H-h),w,h)};
const size=(cw,cols)=>{BH.cw=cw;if(cols)BH.cols=cols};
/* every error seen so far: the page's, and those the scenes and the sea bosses caught and swallowed */
const errs=()=>(window.__errs||[]).concat(scErr?['scene: '+scErr]:[],oqErr?['sea: '+oqErr]:[]);
try{
/* The Debug tab's four test aids (the owner, 2026-12-28: "in the debug panel also add abitie for no cooldown and god mode. you can also set damage and health").
   Off: nothing differs from before. On: each does what it says, measured in the game. Off again (by its button, and by the Lock): everything as before. */
noDraw(1);
const X=typeof DBX==='object'?DBX:{};   /* the old game has none: every check about it fails by name */
const q=a=>document.querySelector('#adl [data-adm="'+a+'"]'),tab=()=>{ADM=true;if(!menuOpen)openMenu('admin');renderAdm()};
/* press a button of the tab as a player does; a field gets its text first. false: there is no such button */
const press=(a,txt)=>{tab();const b=q(a);if(!b||b.disabled){closeMenu();return false}if(txt!==undefined){const f=document.getElementById('dbx-'+a.split(':')[1]);if(!f){closeMenu();return false}f.value=txt}b.click();const m=document.getElementById('ad-msg').textContent;closeMenu();return m||true};
let top={};const hi=()=>{top.g=Math.max(top.g||0,P.cds[0]);top.b=Math.max(top.b||0,P.cds[2]);top.d=Math.max(top.d||0,P.dcd);top.s=Math.max(top.s||0,P.shcd||0);top.k=Math.max(top.k||0,P.ktk||0)},run=(sec,stop)=>frames(sec,()=>{hi();return stop?stop():false}),wait=(c,max)=>{run(max||10,()=>c()===true);hi();return c()};
const quiet=()=>{empty();P.hurt=0;P.hp=P.mh;P.st=P.ms;keysUp();frames(.1)};
/* ---- what is measured, the same way each time */
function measure(){const M={};
 fresh({d:1,w:[0,2]});isle(5);M.mh=P.mh;
 /* taken: a plain blow by the rules, a goblin that really strikes, a fall into the pit, a hard landing on a climb, drowning */
 quiet();hurtP(20);M.blow=r2(P.mh-P.hp);
 quiet();{const e=foe('goblin',P.x+34);let lo=P.hp;ticks(8,()=>{P.st=P.ms;if(P.hp<lo)lo=P.hp;return lo<P.mh});M.goblin=r2(P.mh-lo)}
 isle(5,{goal:'chase'});gs.qfArr=0;gs.delay=0;P.hurt=0;P.hp=P.mh;{ticks(.3);P.x=40;P.y=H+60;P.on=false;P.vy=0;const h0=P.hp;ticks(.03);M.pit=r2(h0-P.hp);M.pitBack=P.y<H}
 isle(5,{goal:'climb'});P.hurt=0;P.hp=P.mh;M.climb=-1;if(gs.ck){gs.qfArr=0;const h0=P.hp;ckLand(320);M.climb=r2(h0-P.hp)}
 isle(5,{goal:'clear',haz:'flood'});gs.qfArr=0;enemies=[];eshots=[];P.hurt=0;P.hp=P.mh;{const far=foe('goblin',WW-40),h0=P.hp;P.x=120;P.y=G;P.wtAir=0;ticks(2.6,()=>{P.wtAir=0;P.hurt=0;P.x=120;far.x=WW-40;far.s='idle'});M.drown=r2(h0-P.hp);M.wet=wetP()?1:0}
 /* a sea boss: stand in front of the crab until something of his lands (through oqResolve) */
 M.sea=[];M.seaHit=[];for(const L of [1,2]){sea(L);gs.qfArr=0;P.hurt=0;let lo=P.hp,n=0;let end=30;ticks(30,t=>{P.st=P.ms;for(const w of gs.oqW)if(w.res===1&&!w.dbT){w.dbT=1;n++;end=Math.min(end,t+.5)}if(P.hp<lo)lo=P.hp;return mode!=='play'||lo<P.mh||t>end});M.sea.push(r2(P.mh-lo));M.seaHit.push(n);M.seaMode=mode}
 /* the air clock is a clock: it runs with or without God mode */
 {sea(1);const t0=gs.oqT;ticks(.5);M.clock=r2(t0-gs.oqT)}
 /* dealt: the first sword blow that lands on a fresh enemy, and one blow of every kind by the rules */
 fresh({d:1,w:[0,2]});quiet();weapon(0);{const e=foe('brute',P.x+46);e.hp=e.mh=1e6;let d=0;down('e');frames(1.2,()=>{if(e.hp<1e6&&!d){d=1e6-e.hp;return true}});up('e');M.sword=r2(d)}
 for(const k of ['L','H','A','Q','K','X','T']){quiet();const e=foe('brute',P.x+200);e.hp=e.mh=1e6;hurtFoe(e,10,k);M['k'+k]=r2(1e6-e.hp)}
 /* a skill (the sword's G) on a fresh enemy: all it deals */
 quiet();weapon(0);{const e=foe('brute',P.x+46);e.hp=e.mh=1e6;hit('g',.05);frames(1.6);M.skill=r2(1e6-e.hp)}
 /* a thrown knife */
 quiet();weapon(0);{const e=foe('brute',P.x+90);e.hp=e.mh=1e6;top={};hit('q',.05);run(1);M.knife=r2(1e6-e.hp);M.knifeCd=r2(top.k)}
 /* waiting: the G skill twice in a row, the dash twice, a held G, a combo twice */
 quiet();weapon(0);top={};hit('g',.05);M.g1=P.sk0||'';wait(()=>!P.sk0,4);M.gCd=r2(top.g);frames(.05);hit('g',.05);frames(.03);M.g2=P.sk0||'';until(()=>!P.sk0,4);
 quiet();weapon(0);top={};hit('c',.03);wait(()=>!(P.dash>0),2);M.dashCd=r2(top.d);const x0=P.x;frames(.05);hit('c',.03);frames(.05);M.dash2=P.dash>0||Math.abs(P.x-x0)>20?1:0;until(()=>!(P.dash>0),2);
 quiet();weapon(0);top={};down('g');until(()=>!!P.hk,3);frames(.4);top={};up('g');wait(()=>!P.sk0,6);M.heldCd=r2(top.g);
 const combo=()=>{keysUp();down('g');const a=until(()=>!!P.hk,3);if(a<0){up('g');return 0}hit('2',.05);frames(.1);const on=P.sk0==='cbo'?1:0;hi();up('g');wait(()=>!P.sk0,8);return on};
 quiet();weapon(0);P.gxPs=null;top={};M.cbo1=combo();M.cboCd=[r2(top.g),r2(top.b)];frames(.1);M.cbo2=combo();
 /* the thrown shield */
 fresh({d:1,w:[0,2],sh:'thr'});quiet();top={};hit('x',.05);wait(()=>!P.shOut,5);M.shCd=r2(top.s);
 return M}
const same=(a,b,keys)=>keys.filter(k=>JSON.stringify(a[k])!==JSON.stringify(b[k]));
const KEYS=['mh','blow','pit','climb','drown','sword','kL','kH','kA','kQ','kK','kX','kT','gCd','g2','dashCd','dash2','heldCd','cboCd','cbo2','shCd','knifeCd'];

/* ---- 0. before anything is pressed */
const M0=measure();note('normal',M0);
rec('normal: an enemy, the pit, a hard landing, drowning and a sea boss all cost health',M0.blow>0&&M0.goblin>0&&M0.pit>0&&M0.climb>0&&M0.drown>0&&M0.sea[0]>0&&M0.sea[1]>0,M0);
rec('normal: after a skill, a dash, a held skill, a combo, a shield throw and a knife he waits',M0.g1&&M0.gCd>0&&!M0.g2&&M0.dashCd>0&&!M0.dash2&&M0.heldCd>0&&M0.cbo1===1&&M0.cboCd[0]>0&&M0.cboCd[1]>0&&!M0.cbo2&&M0.shCd>0&&M0.knifeCd>0,M0);
fresh({d:1,w:[0,2]});isle(5);
tab();const txt=document.getElementById('adl').textContent,rows=[...document.querySelectorAll('#adl .dbxq .adq')].map(r=>r.textContent.trim());closeMenu();
rec('the tab has the four rows: No cooldown, God mode, Damage, Health',rows.length===4&&/No cooldown/.test(rows[0])&&/God mode/.test(rows[1])&&/Damage/.test(rows[2])&&/Health/.test(rows[3]),rows);
rec('all four are off on a fresh page',!X.cd&&!X.god&&!X.dm&&!X.hp&&/Off/.test(rows[0]||'')&&/Off/.test(rows[1]||''),rows);
rec('the name "Debug" and the line "bugtest" are still there',/Debug/.test(document.getElementById('tb-admin').textContent)&&/bugtest/.test(document.getElementById('ad-lock').textContent),document.getElementById('tb-admin').textContent);
/* a locked tab obeys nobody */
{ADM=false;const r=admAct('dbx:god');rec('locked: the switch does nothing',!X.god,r);ADM=true}
const S0=stable(SAVE);

/* ---- 1. No cooldown */
rec('the switch "No cooldown" goes on',press('dbx:cd')!==false&&X.cd===1);
{const M=measure();note('no cooldown',M);
 rec('no cooldown: the G skill starts twice in a row',M.g1&&M.gCd===0&&M.g2===M.g1,[M.g1,M.gCd,M.g2]);
 rec('no cooldown: dash, held skill, combo (twice), shield and knife are ready at once',M.dashCd===0&&M.dash2===1&&M.heldCd===0&&M.cbo1===1&&M.cboCd[0]===0&&M.cboCd[1]===0&&M.cbo2===1&&M.shCd===0&&M.knifeCd===0,M);
 const d=same(M0,M,['mh','blow','pit','climb','drown','sword','kL','kH','kA','kQ','kK','kX','kT']);rec('no cooldown changes nothing else (health, damage taken, damage dealt)',!d.length,d.map(k=>[k,M0[k],M[k]]))}
rec('... and goes off',press('dbx:cd')!==false&&X.cd===0);

/* ---- 2. God mode */
rec('the switch "God mode" goes on',press('dbx:god')!==false&&X.god===1);
{const M=measure();note('god mode',M);
 rec('god mode: a blow, a goblin, the pit, a hard landing, drowning, the crab and the sea serpent take 0 (their blows do land)',M.blow===0&&M.goblin===0&&M.pit===0&&M.climb===0&&M.drown===0&&M.sea[0]===0&&M.sea[1]===0&&M.seaHit[0]>0&&M.seaHit[1]>0&&M.seaMode==='play',M);
 rec('god mode: who falls into the pit is still put back on land; under water he is still wet',M.pitBack===true&&M.wet===M0.wet,[M.pitBack,M.wet]);
 rec('god mode: the air clock of the ocean quest runs on',M.clock>0&&Math.abs(M.clock-M0.clock)<.02,[M0.clock,M.clock]);
 const d=same(M0,M,['mh','sword','kL','kH','kA','kQ','kK','kX','kT','gCd','g2','dashCd','dash2','heldCd','cboCd','cbo2','shCd','knifeCd']);rec('god mode changes nothing else',!d.length,d.map(k=>[k,M0[k],M[k]]))}
rec('... and goes off',press('dbx:god')!==false&&X.god===0);

/* ---- 3. Damage */
fresh({d:1,w:[0,2]});isle(5);
rec('the field "Damage" takes 250',press('dbx:dm','250')!==false&&X.dm===250,X);
{const M=measure();note('damage 250',M);const r=k=>M[k]/M0[k];
 rec('damage 250%: a sword blow does 2.5 times as much',Math.abs(r('sword')-2.5)<.001,[M0.sword,M.sword]);
 rec('damage 250%: every kind of blow does (light, heavy, air, shield, knife, skill, thrown)',['kL','kH','kA','kQ','kK','kX','kT'].every(k=>Math.abs(r(k)-2.5)<.001),['kL','kH','kA','kQ','kK','kX','kT'].map(k=>[k,M0[k],M[k]]));
 rec('damage 250%: a real skill and a real thrown knife too',M0.skill>0&&M0.knife>0&&Math.abs(r('skill')-2.5)<.02&&Math.abs(r('knife')-2.5)<.001,[M0.skill,M.skill,M0.knife,M.knife]);
 const d=same(M0,M,['mh','blow','pit','climb','drown','gCd','g2','dashCd','dash2','heldCd','cboCd','cbo2','shCd','knifeCd']);rec('damage changes nothing else',!d.length,d.map(k=>[k,M0[k],M[k]]))}
rec('a word, a zero or a minus is refused and changes nothing',[' abc','0','-5','2.5'].every(t=>{press('dbx:dm',t);return X.dm===250}),X);
rec('100 means off',press('dbx:dm','100')!==false&&X.dm===0,X);
press('dbx:dm','250');rec('"Normal" switches it off',press('dbx:dm:0')!==false&&X.dm===0,X);

/* ---- 4. Health */
fresh({d:1,w:[0,2]});isle(5);const mh0=P.mh;P.hp=40;
rec('the field "Health" takes 500: 500 points, the bar is full',press('dbx:hp','500')!==false&&P.mh===500&&P.hp===500,[P.mh,P.hp]);
hit('2',.03);frames(.6);const w1=P.w;hit('1',.03);frames(.6);stats();
rec('it stays after switching the weapon',w1===2&&P.w===0&&P.mh===500&&P.hp>400,[w1,P.w,P.mh,P.hp]);   /* the greatest health is what must stay; an enemy of this island may land a blow in these 1.2 s (seen once in some hundred runs: 472 of 500) */
{const M=measure();note('health 500',M);rec('health 500 holds on a new run too',M.mh===500,M.mh);
 const d=same(M0,M,['blow','sword','kL','kH','kA','kQ','kK','kX','kT','gCd','g2','dashCd','dash2','heldCd','cboCd','cbo2','shCd','knifeCd']);rec('health changes nothing else',!d.length,d.map(k=>[k,M0[k],M[k]]))}
/* the save: a run saved with 500 health is an ordinary hero when it is loaded without the cheat */
fresh({d:1,w:[0,2]});isle(5);cleared=true;enemies=[];const sv=saveRun(1),hpSaved=RUN&&RUN.p?RUN.p.hp:-1;
rec('nothing of the four is written into the save or the run',sv&&!/dbx/i.test(JSON.stringify(SAVE)+JSON.stringify(RUN))&&stable(SAVE).length>0,[sv,hpSaved]);
rec('"Normal": the usual health again, and no more of it than fits',press('dbx:hp:0')!==false&&X.hp===0&&P.mh===mh0&&P.hp<=P.mh,[P.mh,P.hp,mh0]);
if(RUN){toTitle();resumeRun();cut=null;rec('that run, loaded without the cheat: usual health',mode==='play'&&P.mh===mh0&&P.hp<=P.mh&&P.hp>0,[mode,P.mh,P.hp,hpSaved])}else rec('that run, loaded without the cheat: usual health',false,'no run saved');

/* ---- 5. everything on, then the Lock: all off */
fresh({d:1,w:[0,2]});isle(5);press('dbx:cd');press('dbx:god');press('dbx:dm','300');press('dbx:hp','900');
rec('all four on at once',X.cd===1&&X.god===1&&X.dm===300&&X.hp===900&&P.mh===900,X);
tab();{const b=q('lock');if(b)b.click()}closeMenu();
rec('the Lock switches all four off',!ADM&&!X.cd&&!X.god&&!X.dm&&!X.hp&&P.mh===mh0&&P.hp<=P.mh,[ADM,X,P.mh,P.hp]);
ADM=true;
{const M=measure();note('after',M);const d=same(M0,M,KEYS);rec('after "off" everything is as before',!d.length&&M.goblin>0&&M.sea[0]>0&&M.sea[1]>0,d.map(k=>[k,M0[k],M[k]]))}

/* ---- 6. every weapon: the first blow of E, R and G at 250%, and with no cooldown the G skill twice in a row */
{const first=(key,w)=>{quiet();weapon(w);P.f=1;const dx=w===3?120:46,e=foe('brute',P.x+dx);e.hp=e.mh=1e6;let d=0;down(key);frames(.08);if(w===3||key!=='e')up(key);frames(3,()=>{e.x=P.x+dx;e.s='idle';if(e.hp<1e6&&!d){d=1e6-e.hp;return true}});up(key);return r2(d)},
  all=()=>{const o={};fresh({d:1,w:[0,2]});isle(5);for(const w of [0,1,2,3,4,5,6,7,'fists'])for(const k of w==='fists'?['e','r']:['e','r','g'])o[w+k]=first(k,w);return o};
 const A=all();press('dbx:dm','250');const Bq=all();press('dbx:dm:0');const bad=Object.keys(A).filter(k=>!(A[k]>0)||Math.abs(Bq[k]/A[k]-2.5)>.011);
 rec('damage 250%: the first blow of E, R and G of all eight weapons and of the fists does 2.5 times as much',X.dm===0&&!bad.length,bad.map(k=>[k,A[k],Bq[k]]));
 /* all that a move deals to one enemy who stands still: thrown weapons (knife, daggers, trident, storm axe, shield), a held skill, a weapon combo, fire */
 const still=(dx,sec,go)=>{quiet();P.f=1;const e=foe('brute',P.x+dx);e.hp=e.mh=1e6;const x=P.x;go(e);frames(sec,()=>{e.x=x+dx;e.s='idle';P.st=P.ms});keysUp();frames(.2);return r2(1e6-e.hp)},
  more=()=>{const o={};fresh({d:1,w:[0,2],sh:'thr'});isle(5);
   for(const w of [0,4,6,7]){o['throw'+w]=still(110,2.5,()=>{weapon(w);hit('q',.05)})}
   o.shield=still(110,3,()=>{weapon(0);hit('x',.05)});
   o.held=still(46,5,()=>{weapon(0);down('g')});
   o.combo=still(46,7,e=>{weapon(0);P.gxPs=null;P.cds[0]=P.cds[2]=0;down('g');until(()=>!!P.hk,3);e.hp=1e6;hit('2',.05);o.comboOn=P.sk0==='cbo'||until(()=>P.sk0==='cbo',.3)>=0?1:0});
   o.fire=still(300,2,e=>{e.bn=3});return o};
 const C=more();press('dbx:dm','250');const Dq=more();press('dbx:dm:0');const bad2=Object.keys(C).filter(k=>k!=='comboOn'&&(!(C[k]>0)||Math.abs(Dq[k]/C[k]-2.5)>.03));
 rec('damage 250%: a thrown knife, dagger, trident, storm axe and shield, a held skill, a weapon combo and fire do 2.5 times as much',X.dm===0&&C.comboOn===1&&Dq.comboOn===1&&!bad2.length,[bad2,C,Dq]);note('more, normal',C);note('more, 250',Dq);
 fresh({d:1,w:[0,2]});isle(5);press('dbx:cd');const g2={};for(const w of [0,1,2,3,4,5,6,7]){quiet();weapon(w);hit('g',.05);const a=P.sk0||'';until(()=>!P.sk0,6);frames(.05);hit('g',.05);frames(.03);g2[w]=[a,P.sk0||''];until(()=>!P.sk0,6)}press('dbx:cd');
 rec('no cooldown: the G skill of all eight weapons starts twice in a row',X.cd===0&&Object.values(g2).every(v=>v[0]&&v[0]===v[1]),g2)}
rec('no error',!errs().length,errs());
}catch(e){rec('THE TEST THREW',false,String(e&&e.stack||e).slice(0,900))}
{const out={steps:BH.steps,data:BH.data,errors:errs()};window.__noCamp=1;const p=document.createElement('pre');p.id='__t';p.textContent='B64['+btoa(unescape(encodeURIComponent(JSON.stringify(out))))+']';document.body.appendChild(p)}
})();
