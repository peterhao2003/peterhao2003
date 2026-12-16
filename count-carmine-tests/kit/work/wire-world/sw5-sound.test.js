/* wire-world: every island, forge, merchant and camp event makes its sound, once per event (sfx replaced by a recorder) */
(function(){
const out={steps:[],data:{}};const rec=(name,ok,info)=>out.steps.push({name,ok:!!ok,info:ok?undefined:info});
function finish(){out.errors=window.__errs;const p=document.createElement('pre');p.id='__t';p.textContent='B64['+btoa(unescape(encodeURIComponent(JSON.stringify(out))))+']';document.body.appendChild(p)}
try{
 window.__noCamp=1;const DT=1/120;let TT=0;const REC=[];
 sfx=function(n,o){REC.push([n,o&&o.x,TT,o])};
 const clr=()=>{REC.length=0};
 const cnt=n=>REC.filter(r=>r[0]===n).length;
 const names=()=>{const c={};for(const r of REC)c[r[0]]=(c[r[0]]||0)+1;return c};
 /* the most times any one name fired inside any 1 s window */
 const peak=()=>{let best=0,who='';const by={};for(const r of REC)(by[r[0]]=by[r[0]]||[]).push(r[2]);for(const n in by){const t=by[n];let j=0;for(let i=0;i<t.length;i++){while(t[i]-t[j]>=1)j++;if(i-j+1>best){best=i-j+1;who=n}}}return{best,who}};
 const fresh=d=>{localStorage.clear();readSave(1);cleanSave();readRun(1);SAVE.dsel=d||0;DIFF=d||0;save();startPlay();cut=null};
 const keys=()=>{for(const k in D)D[k]=0;for(const k in K)K[k]=0};
 const def=(s,goal,t,haz)=>({s,kind:'normal',goal:goal||'clear',th:t||'meadow',name:'Test',haz:haz||'',chest:false,forge:false});
 const stage=(s,goal,d,t,haz)=>{fresh(d);keys();setupStage(s,def(s,goal,t,haz));cut=null;gs.ev=null;enemies=[];zones=[];eshots=[];chests=[];P.x=400;P.y=G;P.on=true;P.vy=0;P.hp=P.mh;P.st=P.ms;clr()};
 const real=(s,goal,t,haz)=>{fresh(0);keys();setupStage(s,def(s,goal,t,haz));cut=null;gs.ev=null;P.hp=P.mh;clr()};
 const foe=(t,x,ex)=>{const e=mk(t,x,FLY[t]?G-40:G,ex||{});enemies.push(e);return e};
 const run=(sec,each)=>{let t=0;while(t<sec){if(each&&each(t)===true)break;step(DT);t+=DT;TT+=DT}return t};
 /* a totem far to the right keeps the island from being won (an empty island clears at once and its hazards stop) */
 const hold=()=>{foe('totem',WW-60)};
 const god=()=>{P.hp=P.mh;P.hurt=Math.max(P.hurt,0)};

 /* ---- lightning hazard: one warning per mark (the strike itself is wire-shots' thunder_strike) ---- */
 stage(5,'clear',0,'storm','lightning');hold();let marks=0,z0=0;
 const seen=new Set();run(12,()=>{god();if(zones.length>z0)marks+=zones.length-z0;z0=zones.length;for(const z of zones)if(z.bolt)seen.add(z)});
 {const struck=[...seen].filter(z=>!zones.includes(z)).length;rec('lightning hazard: thunder_strike once per strike, with x',cnt('thunder_strike')===struck&&struck>=2&&REC.filter(r=>r[0]==='thunder_strike').every(r=>typeof r[1]==='number'),{struck,c:names()})}
 rec('lightning hazard: thunder_warn once per mark',cnt('thunder_warn')===marks&&marks>=3,{marks,c:names()});
 rec('lightning hazard: warn carries the mark x',REC.filter(r=>r[0]==='thunder_warn').every(r=>typeof r[1]==='number'),REC.slice(0,4));
 {const p=peak();rec('lightning hazard: no name above 8 a second',p.best<=8,p)}

 /* ---- bolts event: four marks, one warning ---- */
 stage(5,'clear');hold();gs.ev={k:'bolts',t:.2,ph:0,on:0,dir:1,w:0,list:null};
 run(.3);rec('bolts event: 4 marks, 1 thunder_warn',zones.filter(z=>z.bolt).length===4&&cnt('thunder_warn')===1,{z:zones.length,c:names()});
 run(1.2,god);rec('bolts event: the four marks strike together: 1 thunder_strike',cnt('thunder_strike')===1,names());clr();run(11.2,god);rec('bolts event: next round 11 s later, again 1 thunder_warn',cnt('thunder_warn')===1,names());

 /* ---- gust event: a soft warning, then the gust; 2 calls per 10 s cycle ---- */
 stage(5,'clear');hold();gs.ev={k:'gust',t:1.5,ph:0,on:0,dir:1,w:0,list:null};
 run(.4);rec('gust event: warning sound when GUST COMING shows',cnt('wind_gust')===1&&gs.ev.ph===1&&REC[0][3].v<.5,{c:names(),ph:gs.ev.ph});
 run(1.4);rec('gust event: full gust when the push starts',cnt('wind_gust')===2&&gs.ev.on>0&&!(REC[1][3].v<1),{c:names(),on:gs.ev.on});
 clr();run(10);rec('gust event: exactly 2 per 10 s',cnt('wind_gust')===2,names());
 rec('gust event: sound comes from the side the wind blows from',REC.every(r=>r[0]!=='wind_gust'||Math.sign(r[1]-P.x)===-gs.ev.dir||Math.abs(r[1]-P.x)>290),REC.map(r=>[r[0],r[1],P.x]));

 /* ---- wind hazard: one wind_gust per gust ---- */
 stage(5,'clear',0,'highsky','wind');hold();let gusts=0,g0=0;
 run(20,()=>{if(hz.g>0&&!g0)gusts++;g0=hz.g});
 rec('wind hazard: wind_gust once per gust',cnt('wind_gust')===gusts&&gusts>=2,{gusts,c:names()});

 /* ---- ledges event: warn, crumble, come back; one sound each for all the ledges ---- */
 stage(5,'clear');hold();const nl=PL.filter(p=>!p.dead&&!p.sn).length;gs.ev={k:'ledges',t:.1,ph:0,on:0,dir:1,w:0,list:null};
 run(.2);rec('ledges event: 1 ledge_warn for '+nl+' ledges',cnt('ledge_warn')===1&&nl>=2,{nl,c:names()});
 run(1.5);rec('ledges event: 1 ledge_crumble, no extra platform_break',cnt('ledge_crumble')===1&&cnt('platform_break')===0&&PL.filter(p=>p.dead).length>=2,{c:names()});
 run(4.2);rec('ledges event: the ledges come back with 1 sw5_ledge_return',cnt('sw5_ledge_return')===1&&!PL.some(p=>p.dead),{c:names()});

 /* ---- a crumbling ledge: warn when you step on, break once ---- */
 stage(5,'clear');hold();{const p=PL[0];p.cr=1;p.bo=0;p.mvx=0;p.ct=0;P.x=p.x+p.w/2;P.y=p.y;P.on=true;P.vy=0;
  run(.05);rec('crumbling ledge: ledge_warn when you land on it',cnt('ledge_warn')===1,names());
  run(1);rec('crumbling ledge: 1 platform_break when it gives',cnt('platform_break')===1&&p.dead>0,{c:names(),dead:p.dead});
  rec('crumbling ledge: platform_break carries x',Math.abs(REC.find(r=>r[0]==='platform_break')[1]-(p.x+p.w/2))<1,REC)}

 /* ---- a bounce pad: one sound per bounce ---- */
 stage(5,'clear');hold();{const p=PL[0];p.bo=1;p.cr=0;p.mvx=0;P.x=p.x+p.w/2;P.y=p.y;P.on=true;P.vy=0;let b=0;
  run(3,()=>{if(P.vy===-860)b++});
  rec('bounce pad: bounce_pad once per bounce',cnt('bounce_pad')===b&&b>=1,{b,c:names()})}

 /* ---- the Count's hall / mini arena: a platform gives way under you ---- */
 {fresh(0);keys();const s=+Object.keys(MINI).find(k=>MINI[k]==='warlord');setupStage(s);cut=null;for(const e of enemies)e.tm=99;clr();
  const p=PL[0];P.x=p.x+p.w/2;P.y=p.y;P.on=true;P.vy=0;run(DT*2);
  rec('mini arena: platform_break once when a platform gives way',cnt('platform_break')===1,names())}

 /* ---- chase: crumbling every 150 px, platforms break, falling hurts ---- */
 real(6,'chase');for(const e of enemies)e.dead=1;run(.1);clr();
 run(9,()=>{god();P.x=Math.min(GX0+320,WW-200);P.y=G;P.on=true});
 {const want=Math.floor((GX0+149)/150);rec('chase: ledge_crumble once per 150 px of crumbled ground',cnt('ledge_crumble')===want&&want>=4,{GX0,want,c:names()});
  const p=peak();rec('chase: no name above 8 a second',p.best<=8,p)}
 rec('chase: first crumble louder than the rest',REC.filter(r=>r[0]==='ledge_crumble').map(r=>r[3].v).join()===[.9].concat(Array(cnt('ledge_crumble')-1).fill(.55)).join(),REC.filter(r=>r[0]==='ledge_crumble').map(r=>r[3].v));

 /* ---- totems: the clock ticks 3 times, the call, breaks, wards down ---- */
 real(6,'totems');for(const e of enemies)if(e.t!=='totem')e.dead=1;gs.tw=4;run(.05);clr();
 run(4.2,god);
 rec('totems: 3 clock ticks in the last 3 s',cnt('sw5_clock_tick')===3,names());
 rec('totems: one sw5_totem_call when the clock runs out',cnt('sw5_totem_call')===1,names());
 for(const e of enemies)if(e.t!=='totem')e.dead=1;clr();
 for(const e of enemies.filter(e=>e.t==='totem')){e.hp=0;kill(e)}
 rec('totems: totem_break once per totem, with its x',cnt('totem_break')===3&&REC.every(r=>r[0]!=='totem_break'||typeof r[1]==='number'),names());
 run(.1);rec('totems: sw5_wards_down once',cnt('sw5_wards_down')===1,names());
 run(1);rec('totems: wards_down does not repeat',cnt('sw5_wards_down')===1,names());

 /* ---- survive: the horn comes with the arrows, one per wave ---- */
 real(6,'survive');for(const e of enemies)e.tm=99;clr();let waves=0,ne=enemies.length,hornAt=-1,arrowsAt=-1;
 run(14,t=>{god();for(const e of enemies)e.tm=99;if(enemies.length>ne)waves++;ne=enemies.length;
  const arrows=CUR.goal==='survive'&&!cleared&&gs.wave<1.3&&gs.t>3&&enemies.filter(e=>!e.dead).length<7;if(arrows&&arrowsAt<0)arrowsAt=t;if(cnt('sw5_wave_horn')&&hornAt<0)hornAt=t});
 rec('survive: one sw5_wave_horn per wave',cnt('sw5_wave_horn')===waves&&waves>=1,{waves,c:names()});
 rec('survive: the horn sounds the step the arrows appear',Math.abs(hornAt-arrowsAt)<.02,{hornAt,arrowsAt});

 /* ---- clearing: island_clear, exit_open .8 s later; rest stop: only exit_open; climb: beacon + race ---- */
 stage(5,'clear');foe('zombie',900,{tm:99}).hp=0;enemies[0].dead=1;run(.1);
 rec('clear: island_clear once',cnt('island_clear')===1&&cnt('exit_open')===0,names());
 run(1);rec('clear: exit_open once, a moment later',cnt('exit_open')===1&&cnt('island_clear')===1,names());
 real(6,'rest');run(1.2);rec('rest stop: no island_clear, one exit_open',cnt('island_clear')===0&&cnt('exit_open')===1,names());
 real(6,'climb');for(const e of enemies)e.dead=1;P.x=gs.top.x;P.y=gs.top.y;P.on=true;P.vy=0;run(DT);
 rec('climb: island_clear and sw5_beacon once each',cnt('island_clear')===1&&cnt('sw5_beacon')===1,names());
 run(2);rec('climb: nothing repeats on the summit',cnt('island_clear')===1&&cnt('sw5_beacon')===1&&cnt('exit_open')<=1,names());

 /* ---- the merchant: one shop_buy per sale, one shop_deny per refusal ---- */
 real(6,'rest');run(1.2);clr();{const sh=CUR.shop;P.sp=0;buy(0);rec('merchant: too few points: 1 shop_deny, nothing bought',cnt('shop_deny')===1&&!cnt('shop_buy')&&!sh[0].sold,names());
  P.sp=999;clr();buy(0);rec('merchant: a sale: 1 shop_buy',cnt('shop_buy')===1&&!cnt('shop_deny')&&sh[0].sold,names());
  clr();buy(0);rec('merchant: sold out: 1 shop_deny',cnt('shop_deny')===1&&!cnt('shop_buy'),names());
  clr();buy(99);rec('merchant: no such item: silent',REC.length===0,names());
  clr();for(let i=1;i<sh.length;i++)buy(i);rec('merchant: every other item: one sound each',cnt('shop_buy')+cnt('shop_deny')===sh.length-1,{n:sh.length,c:names()})}
 /* ---- boons, route, races: wired by wire-ui; this page adds nothing there (no double sounds after the merge) ---- */
 stage(5,'clear');clearStage();clr();pickBoon(BOFF.ids[0]);pending=true;menuOpen=true;pickRoute(0);unlockRace('goblin');
 rec('boons, route, race: no sound from this part (wire-ui owns them)',REC.length===0,names());

 /* ---- waves: foe_spawn / elite_spawn are wire-foes' (top of edgeWave, sw3Seen); this page adds nothing there ---- */
 stage(5,'clear');hold();clr();edgeWave(3);rec('wave: no sound from this part (wire-foes owns foe_spawn / elite_spawn)',REC.length===0,names());

 /* ---- iron and wood: a mini boss pile slides in after the clear: never above 8 a second ---- */
 stage(5,'clear');cleared=true;dropMat('iron',P.x+260,G,5);dropMat('wood',P.x+300,G,7);const m0=SAVE.mat.iron+SAVE.mat.wood;
 run(3);{const p=peak();rec('pickups: all 12 collected, pickup_iron and pickup_wood heard',SAVE.mat.iron+SAVE.mat.wood-m0===12&&cnt('pickup_iron')>=1&&cnt('pickup_wood')>=1,{got:SAVE.mat.iron+SAVE.mat.wood-m0,c:names()});
  rec('pickups: no name above 8 a second',p.best<=8,p)}
 stage(5,'clear');dropMat('wood',P.x,G,1);run(1);rec('pickups: one piece, one pickup_wood',cnt('pickup_wood')===1&&cnt('pickup_iron')===0,names());

 /* ---- the forge: one sound per tap, then forge_done / forge_enhance ---- */
 const forge=(w,enh,taps)=>{stage(5,'clear');CUR.forge=true;gs.fx=WW-340;SAVE.mat.iron=99;SAVE.mat.wood=99;if(enh){SAVE.wf[w]=1;SAVE.wl=[0,w]}else{delete SAVE.wf[w];SAVE.wl=[0]}save();clr();
  startForge(w,enh);const ok=!!FG,kind=FG&&FG.kind;let n=0;while(FG&&FG.p<1&&n<taps){press('w');step(DT);rel('w');run(.1);n++}return{ok,kind,n}};
 {const r=forge(1,0,40);const c=names(),hits=(c.forge_hiss||0)+(c.forge_hammer||0);
  rec('forge (spear): one sound a tap: bellows hiss then hammer blows',r.ok&&r.kind==='forge'&&c.forge_hammer>=5&&hits===r.n+1,{r,c});
  rec('forge: the steel turning white hot roars (one loud hiss)',REC.filter(x=>x[0]==='forge_hiss'&&x[3].v===1).length===1,REC.filter(x=>x[0]==='forge_hiss').map(x=>x[3]));
  rec('forge: forge_done once, with the quench hiss',c.forge_done===1&&REC.filter(x=>x[0]==='forge_hiss'&&x[3].p===.6).length===1,c);
  run(4);rec('forge: nothing more while the sparks settle',names().forge_done===1&&!FG,names())}
 {const r=forge(3,0,40);const c=names();rec('carve (bow): carve, steam, string, then forge_done',r.ok&&r.kind==='carve'&&c.sw5_carve>=5&&c.forge_hiss>=1&&c.bow_draw>=1&&c.forge_done===1&&c.sw5_carve+c.forge_hiss+c.bow_draw===r.n,{r,c})}
 {const r=forge(2,1,40);const c=names();rec('temper (axe): sw5_grind each tap, forge_enhance once',r.ok&&r.kind==='temper'&&c.sw5_grind===r.n&&c.forge_enhance===1&&!c.forge_done,{r,c})}
 {const r=forge(3,1,40);const c=names();rec('string (bow): sw5_wax each tap, forge_enhance once',r.ok&&r.kind==='string'&&c.sw5_wax===r.n&&c.forge_enhance===1,{r,c})}
 {forge(1,0,3);const c0=names();press('tab');step(DT);rel('tab');rec('forge: putting the tools down gives ui_close once',!FG&&names().ui_close===1&&c0.forge_hiss===3,{c0,c:names()})}
 {stage(5,'clear');CUR.forge=true;gs.fx=WW-340;SAVE.mat.iron=99;delete SAVE.wf[1];SAVE.mat.wood=99;startForge(1);clr();press('w');run(1);rel('w');
  rec('forge: holding the key is one tap, one sound',cnt('forge_hiss')===1,names())}

 /* ---- making camp (the scene runs in frame(), so the test turns scenes on here) ---- */
 const camp=(fdt,skipAt)=>{stage(5,'clear');window.__noCamp=0;menuOpen=false;P.on=true;openMenu();const started=!!CAMPA;let ts=performance.now()+1000,t=0;last=ts;
  while(campBusy()&&t<2){ts+=fdt*1000;t+=fdt;if(skipAt&&t>=skipAt){press('tab')}frame(ts);if(skipAt)rel('tab')}
  window.__noCamp=1;const c=names();closeMenu();keys();return{started,c}};
 {const r=camp(1/120);rec('camp: 2 camp_hammer, 2 camp_flint, 1 camp_fire',r.started&&r.c.camp_hammer===2&&r.c.camp_flint===2&&r.c.camp_fire===1,r)}
 {const r=camp(.033);rec('camp at 30 fps: the same 2+2+1',r.started&&r.c.camp_hammer===2&&r.c.camp_flint===2&&r.c.camp_fire===1,r)}
 {const r=camp(1/120,.2);rec('camp skipped with Tab at 0.2 s: 1 hammer and nothing after',r.started&&r.c.camp_hammer===1&&!r.c.camp_flint&&!r.c.camp_fire,r)}
 {const r=camp(1/240);rec('camp at 240 fps: the same 2+2+1, with x',r.started&&r.c.camp_hammer===2&&r.c.camp_flint===2&&r.c.camp_fire===1&&REC.every(x=>!/^camp_/.test(x[0])||typeof x[1]==='number'),r)}

 /* ---- 10 s of an ordinary island with events and foes: nothing floods ---- */
 for(const k of ['gust','bolts','ledges']){real(8,'clear','meadow');gs.ev={k,t:1,ph:0,on:0,dir:1,w:0,list:null};
  run(10,god);const p=peak();rec('10 s with the '+k+' event and foes: no name above 8 a second',p.best<=8,{p,c:names()})}
 out.data.names=names();
}catch(e){rec('threw',false,String(e&&e.stack||e))}
finish()})();
