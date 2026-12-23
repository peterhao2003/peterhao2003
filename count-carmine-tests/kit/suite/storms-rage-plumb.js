/* Storm's Rage, step 1 of its build (the owner's secret thunder axe): weapon 7 is in the game's tables behind SR_ON (its skills its own since steps 3a and 3b, its air attack since 3c, its throw since 4a, its other moves still the axe's).
   Off (SR_ON=0, which takes it out of the game again; players have it on since step 6b): never forged whatever the save says (the flag is kept, not lost), never carried or in hand, no card and not counted
   in the camp, not offered at the forge or listed in the admin's picker, not given by the admin, its name nowhere a player sees. On (SR_ON=1, as players have it since step 6b): its black
   card, that names nothing until it is owned (step 6a, checked in storms-rage-unlock.js); owned, it is carried and fights like the axe (light, heavy, skill, held skill, throw, air smash,
   guard), draws at every aura stage and on both HUDs, has an icon, lies on the Victory steps, a mini boss can be finished with it, the swim
   poses know it, and it survives a save and a resumed run. */
(function(){const out={steps:[],data:{}};const SR0=SR_ON,srSet=v=>{window.__srOn=v;SR_ON=v};const rec=(n,ok,info)=>out.steps.push({name:n,ok:!!ok,info:ok?undefined:info});
function finish(){out.errors=window.__errs;const p=document.createElement('pre');p.id='__t';p.textContent='B64['+btoa(unescape(encodeURIComponent(JSON.stringify(out))))+']';document.body.appendChild(p)}
try{window.__noCamp=1;window.__noFast=1;window.requestAnimationFrame=()=>0;const DT=1/60;
 const keys=()=>{for(const k in D)D[k]=0;for(const k in K)K[k]=0};
 const ALL={1:1,2:1,3:1,4:1,5:1,6:1,7:1};
 /* a new save with these weapons and this carried list, saved and read back as a player's would be, then a new run */
 const fresh=(wf,wl)=>{localStorage.clear();readSave(1);cleanSave();SAVE.wf=Object.assign({},wf);SAVE.wl=wl.slice();save();readSave(1);cleanSave();readRun(1);save();startPlay();cut=null;enemies=[];keys()};
 /* the page as a player sees it: everything but the scripts (the game's own code is in the page too, and names the weapon) */
 const seen=()=>{const c=document.body.cloneNode(true);c.querySelectorAll('script').forEach(e=>e.remove());return c.innerHTML};
 const camp=()=>{setupStage(5,{s:5,kind:'normal',goal:'clear',th:'meadow',name:'T',haz:'',chest:false,forge:false});cut=null;enemies=[];clearStage();openMenu('inv');return seen()};
 const NAME=/Storm(?:'|&#39;|&#x27;|\u2019)s Rage|Thunderbolt|Thunderfall/;   /* its name as the page may write it (not "Stormcaller" or "Arrow Storm"), or its skills' (steps 3a, 3b) */
 const owned=h=>{const m=h.match(/(\d+) of (\d+) · \d of 2 equipped/);return m?[+m[1],+m[2]]:null};

 /* A. switched off */
 srSet(0);fresh(ALL,[7,2]);
 rec('off: the weapon table has an eighth weapon, Storm\'s Rage, and its switch is off',WP.length===8&&WP[7].n==="Storm's Rage"&&!srLive(),{n:WP.length,live:srLive()});
 rec('off: a save that owns it keeps the flag (nothing lost), but it is not forged, not carried and not in hand',SAVE.wf[7]===1&&!forged(7)&&!carried().includes(7)&&P.w!==7,{wf:SAVE.wf,c:carried(),w:P.w});
 let h=camp();const o1=owned(h);out.data.off=o1;
 rec('off: no card for it in the camp, its name and the placeholder card nowhere a player sees, 7 weapons counted',!NAME.test(h)&&!/Obtain: unknown/.test(h)&&!!o1&&o1[1]===7,{o1});
 renderForge();rec('off: the forge does not offer it',!NAME.test($('fgl').innerHTML));
 rec('off: the admin picker does not list it',!ADT.wp.ids().includes('7'),ADT.wp.ids());
 /* every camp tab in both screen modes (simple, full detail), the admin page signed in, How to play: none names it (lists built from other tables too) */
 const TABS=['next','shop','forge','inv','skills','race','run','save','sound','admin'],leak=[],terr=[];ADM=true;sgShow();
 for(const hud of ['simple','full']){SG.pref.hud=hud;for(const t of TABS){try{mtab=t;render();if(t==='admin')renderAdm();const hh=seen();if(NAME.test(hh)||/Obtain: unknown/.test(hh))leak.push(hud+':'+t)}catch(e){terr.push(hud+':'+t+': '+e)}}}
 delete SG.pref.hud;ADM=false;mtab='inv';closeMenu();
 rec('off: no camp tab (simple or full detail), the admin page or How to play names it',leak.length===0&&terr.length===0,{leak,terr});
 fresh({1:1},[1,0]);ADM=true;const a1=adDo('wp','7'),a2=adDo('all');ADM=false;
 rec('off: the admin gives every other weapon, but not this one (alone or with "everything")',!SAVE.wf[7]&&SAVE.wf[5]===1&&SAVE.wf[6]===1,{a1,a2,wf:SAVE.wf});

 /* B. switched on, not owned yet */
 srSet(1);fresh({1:1,2:1},[2,0]);h=camp();const o2=owned(h);out.data.onLocked=o2;
 rec('on, not owned: its black card, that tells nothing (???, obtain unknown), its name nowhere a player sees, 8 weapons counted',/Obtain: unknown/.test(h)&&!NAME.test(h)&&!!o2&&o2[1]===8,{o2});
 rec('on, not owned: not carried',!carried().includes(7),carried());
 rec('on: the admin picker lists it',ADT.wp.ids().includes('7'));
 closeMenu();
 ADM=true;adDo('wp','7');ADM=false;rec('on: the admin can give it',SAVE.wf[7]===1,{wf:SAVE.wf});

 /* C. owned */
 fresh(ALL,[7,0]);rec('on, owned: carried, and in hand at the start of a run',carried()[0]===7&&P.w===7,{c:carried(),w:P.w});
 h=camp();rec('on, owned: its card in the camp names it',NAME.test(h));closeMenu();
 const ic=icon('weapon',7);rec('its icon draws',typeof ic==='string'&&ic.length>100,{len:ic&&ic.length});

 /* D. it fights like the axe, drawn every other tick */
 fresh(ALL,[7,0]);setupStage(5,{s:5,kind:'normal',goal:'clear',th:'meadow',name:'T',haz:'',chest:false,forge:false});cut=null;enemies=[];gs.ev=null;eshots=[];zones=[];PL=[];P.w=7;stats();P.x=400;P.y=G;P.on=true;P.vy=0;P.f=1;P.hurt=99;
 const z=mk('zombie',470,G,{});z.hp=z.mh=1e9;enemies.push(z);
 const hold=()=>{z.x=470;z.vx=0;z.s='stagger';z.tm=1e9};
 const run=(sec,f)=>{let t=0,i=0;while(t<sec){hold();P.st=P.ms;P.hurt=99;if(f)f(i);step(DT);if(i%2===0){T+=DT*2;draw()}t+=DT;i++}};
 run(.2);let h0=z.hp;D.e=.15;run(.7);const dL=h0-z.hp;h0=z.hp;D.r=.15;run(1.3);const dH=h0-z.hp;out.data.dmg={dL,dH};
 rec('a light and a heavy attack land, the heavy one harder (the axe\'s numbers)',dL>0&&dH>dL,{dL,dH});
 P.cds[7]=0;D.g=.15;run(.1);const cd=P.cds[7];run(1.6);
 rec('G uses its skill, with a recharge slot of its own',cd>0,{cd,cds:P.cds.slice()});
 P.cds[7]=0;P.cdt[7]=0;run(.1,i=>{if(i===0)D.g=.15;K.g=1});run(2,()=>{K.g=1});K.g=0;run(1.5);const hc=P.cdt[7];
 rec('held G uses its held skill (Thunderfall, step 3b): its own, longer recharge',HCD[7]>WP[7].cd&&Math.abs(hc-HCD[7]*P.cdm)<1e-6,{hc,want:HCD[7]*P.cdm,tap:WP[7].cd*P.cdm});
 P.ktk=0;P.srQ=0;let nk=knives.length,thrown=0,kn=0;const b4={act:P.act,sk0:P.sk0};run(.5,i=>{if(i===0)D.q=.15;if(P.srX&&P.srX.s)thrown=1;if(knives.length>nk)kn=1;nk=Math.min(nk,knives.length)});
 rec('Q throws the axe itself (step 4a), no knife; Q again calls it back',thrown===1&&!kn,{b4,kn,s:P.srX&&P.srX.s});run(.1,i=>{if(i===0)D.q=.15});run(1.6);
 P.acd=0;P.on=false;P.y=G-90;P.vy=-40;let dz='';run(.4,i=>{if(i===0)D.r=.15;if(P.dzk)dz=P.dzk});
 rec('R in the air: the Air Smash with its own second part, the bolt down to the floor (step 3c)',dz==='sr',{dz});run(1);
 let blk=0;run(.4,()=>{K.f=1;if(P.blk)blk=1});K.f=0;rec('F guards',blk===1);run(.3);
 const ok1=(()=>{try{for(const e of [0,6,12,18,24,30]){P.en[7]=e;T+=.1;draw()}SG.pref.hud='full';draw();delete SG.pref.hud;draw();return true}catch(e){return String(e)}})();
 rec('it draws at every aura stage and on both HUDs',ok1===true,ok1);P.en[7]=0;

 /* E. the Victory steps */
 const ok2=(()=>{try{SAVE.wl=[7,0];if(!castleCv){setupStage(NS,routeOpts(NS)[0]);cut=null}mode='win';fade=0;g.setTransform(S,0,0,S,0,0);drawWin();mode='play';return true}catch(e){return String(e)}})();
 rec('the Victory screen lays it on the steps',ok2===true,ok2);

 /* F. a mini boss finished with it: its own finisher since step 5a (FIN[7]; storms-rage-fin.js checks it) */
 fresh(ALL,[7,0]);const s4=+Object.keys(MINI).find(k=>MINI[k]==='warlord');setupStage(s4);cut=null;gs.ev=null;const mb=enemies.find(e=>e.mini);
 mb.x=500;mb.y=G;mb.s='idle';mb.tm=9;mb.inv=0;mb.guard=0;mb.esh=0;eshots=[];zones=[];P.x=440;P.y=G;P.on=true;P.vy=0;P.f=1;P.w=7;stats();
 scErr='';mb.hp=1;window.__noCamp=0;hurtFoe(mb,999,'H');const st=!!(SCN&&SCN.k==='fin');let t=0;while(SCN&&t<9){step(DT);T+=DT;draw();t+=DT}window.__noCamp=1;
 rec('a mini boss finished with it: a finisher plays, ends, and the boss dies',st&&!SCN&&!!mb.dead&&!scErr,{st,scn:!!SCN,dead:mb.dead,scErr,t:+t.toFixed(2)});

 /* G. swim poses, a save, a resumed run */
 rec('the swim poses know it',typeof OQPOSE['7L']==='function'&&typeof OQPOSE['7H']==='function');
 fresh(ALL,[7,0]);save();readSave(1);cleanSave();rec('on: a save keeps it owned and carried',SAVE.wf[7]===1&&carried().includes(7),{wf:SAVE.wf,c:carried()});
 /* carried second, so a new run would start with the sword: only a resumed run has it in hand, and these skill points */
 fresh(ALL,[0,7]);P.w=7;P.sp=1234;const rs=runSnap('b');RUN=JSON.parse(JSON.stringify(rs));resumeRun();menuOpen=false;$('menu').hidden=true;cut=null;
 rec('on: a resumed run keeps it in hand',P.w===7&&P.sp===1234,{w:P.w,sp:P.sp,ok:okRun(rs)});
 srSet(0);RUN=JSON.parse(JSON.stringify(rs));resumeRun();menuOpen=false;$('menu').hidden=true;cut=null;srSet(1);
 rec('off: that run resumes with another weapon in hand',P.sp===1234&&P.w===0,{w:P.w,sp:P.sp});

 /* H. switched off again: a save that owns and carries it plays without it */
 srSet(0);fresh(ALL,[7,0]);rec('switched off again: not in hand, and the save still owns it',P.w!==7&&SAVE.wf[7]===1,{w:P.w,wf:SAVE.wf});
 rec('no error',!(window.__errs||[]).length,window.__errs);
}catch(e){rec('no error',0,String(e&&e.stack||e))}window.__srOn=0;SR_ON=SR0;finish()})();
