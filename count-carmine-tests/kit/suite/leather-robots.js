/* leather armor and the robots (release 2.18.0). The robots of robots-mash-keys never meet leather: they have no skill points to buy it, never open the Merchant or Forge page and start in plate or nothing. This robot does: on every difficulty it starts next to a forge and a merchant with 31 leather and 40 skill points, presses the merchant's Buy buttons and the Forge page's Make it buttons at random, makes pieces at the forge by mashing keys, wears them, then mashes keys in fights for a few thousand frames. Asked: it really bought, made and wore leather; no error; no number in any field of the hero that is none; health never above its maximum; the save and the run load again. */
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
/* leather-robots (2.18.0): a robot of the kind of robots-mash-keys that really meets the leather armor. On every difficulty, with the forge's scenes off and on:
   it starts on a rest island (a forge and a merchant) with 31 leather and 40 skill points, buys leather, presses random buttons of the Merchant, Forge and Inventory
   pages and random keys in the book, makes pieces at the forge by mashing keys, then travels to a random island and mashes keys in a fight. A checker looks after every frame. */
const NEW=typeof LTH==='object'&&typeof ltNum==='function'&&typeof AR==='object'&&!!AR.lhelm&&typeof arPut==='function';
rec('this build has the leather armor (AR.lhelm, LTH, ltNum, arPut)',NEW,'none: the build before 2.18.0');
if(NEW){
 const LT4=['lhelm','lchest','llegs','lboots'],PL4=['helm','chest','legs','boots'],LTF=['ltn','ltc','ltj','ltd','ltg'];
 const seed=Date.now()%1e6,R=RNG(seed),pick=a=>a[Math.floor(R()*a.length)],some=(a,p)=>a.filter(()=>R()<p);note('seed of the robot\'s own dice (the game\'s dice are new in every run)',seed);
 const V={},CT={};let where=()=>'',trail=[];const viol=(k,i)=>{CT[k]=(CT[k]||0)+1;const L=V[k]||(V[k]=[]);if(L.length<3)L.push([where(),trail.slice(-4),i])};
 window.confirm=()=>true;window.alert=()=>{};window.prompt=()=>'';window.__srOn=1;window.__oqOn=1;
 /* a number that is none, anywhere in the hero (two levels deep: his lists and tables too) */
 const nan=(o,dep,path)=>{for(const k in o){const v=o[k];if(typeof v==='number'){if(v!==v)return path+k}else if(v&&typeof v==='object'&&dep<2&&!(v instanceof Node)&&v!==P){const q=nan(v,dep+1,path+k+'.');if(q)return q}}return ''};
 const wornL=()=>LT4.filter(k=>SAVE.ar[k]&&SAVE.aw.includes(k));
 let ne=0,frm=0;
 /* what must hold after every frame, in the book and in a fight */
 const look=()=>{frm++;if(errs().length>ne){viol('an error',errs().slice(-1)[0].slice(0,400));scErr='';oqErr='';ne=errs().length}
  const q=nan(P,0,'P.');if(q)viol('a number that is none in the hero: '+q,q);if(!(P.hp<=P.mh+.01))viol('more health than his maximum',[P.hp,P.mh]);if(!(P.mh>=1))viol('a maximum health under 1',P.mh);if(!(P.st<=P.ms+.01)||!(P.sp>=0))viol('more stamina than there is, or skill points under zero',[P.st,P.ms,P.sp]);
  const lt=SAVE.mat.leather;if(!Number.isInteger(lt)||lt<0||lt>9999)viol('leather that is not a whole number from 0 to 9999',lt);
  for(let i=0;i<4;i++)if(SAVE.aw.includes(PL4[i])&&SAVE.aw.includes(LT4[i]))viol('two pieces in one place',SAVE.aw.join());for(const k of SAVE.aw)if(!SAVE.ar[k])viol('a piece worn and not owned',k);
  const n=wornL().length,lf=LTF.filter(k=>k in P);if(!n&&lf.length)viol('no leather worn, but leather fields on the hero',lf);if(n&&(P.ltn!==n||lf.length!==5))viol('leather worn, but its fields on the hero are wrong',{n,ltn:P.ltn,lf});
  if(P.ltg!==undefined&&(!(P.ltg>=0)||P.ltg>LTH.cap))viol('a Grudge under zero or over its cap',P.ltg);if(P.ltg>0&&!SAVE.aw.includes('lhelm'))viol('a Grudge without the cap',P.ltg);
  if(P.pk.length>pkCap()||P.eq.length>relCap())viol('more perks or relics than he may carry',[P.pk.length,pkCap(),P.eq.length,relCap()])};
 const fr=sec=>frames(sec,()=>{hst=Math.min(hst,.1)}),run=sec=>{for(let t=0;t<sec-1e-9;t+=1/60){fr(1/60);look()}};
 const tx=e=>e?e.textContent.replace(/\s+/g,' ').trim():'';
 const seen=b=>{if(b.disabled)return false;const r=b.getBoundingClientRect();return r.width>2&&r.height>2};
 const banned=b=>{const d=b.dataset;if(d.sv!==undefined||d.ws!==undefined||d.sgk!==undefined||d.route!==undefined||d.dgo!==undefined||d.k!==undefined||d.adm!==undefined)return true;if(d.snp!==undefined||d.sng!==undefined||d.so!==undefined||d.sd!==undefined)return true;
  if(d.tab!==undefined&&!['inv','forge','shop','skills'].includes(d.tab))return true;if(/^(sl-|ws-|sv-|ad-pw)/.test(b.id||''))return true;return /delete|passw|online|slot/i.test(b.textContent||'')};
 where=()=>['difficulty '+DIFF,noScene()?'scenes off':'scenes on',SAVE.race,mode,'island '+(wv+1),CUR&&CUR.goal,'wears '+(SAVE.aw.join('+')||'nothing'),FG?'at the forge ('+FG.ar+')':'',menuOpen?'book: '+mtab:'',P.act||'',P.sk0||'',SCN?'scene':'',cut?'journey':''].filter(Boolean).join(', ');
 const TOT={games:0,frames:0,clicks:0,keysInTheBook:0,bought:0,made:0,raised:0,framesAtTheForge:0,fightFramesInLeather:0,fightFrames:0,loads:0,died:0},ROWS=[],KIND={},t0=performance.now();let sure=0;
 for(let d=0;d<4;d++){const G1={d,bought:0,made:[],raised:0,forgeFrames:0,fightInLeather:0,fight:0,loaded:0,wornInFight:{}};
  for(const sc of [0,1]){TOT.games++;
   /* ---- the start: 31 leather, 40 skill points, a rest island with a forge and a merchant ---- */
   const w1=pick([0,1,2,3,4,5,6,7]);let w2=pick([0,1,2,3,4,5,6,7]);if(w1===w2)w2=(w1+1)%8;
   fresh({d,w:[w1,w2],race:pick(['human','human','vampire','wolfkin','goblin','sylph','fish']),perks:some(['vamp','fast','glass','tank','berserk','storm','second','lucky'],.3).slice(0,3),relics:some(['phantom','chrono','iron','quiver','feather','ember','frost','lens','sheath'],.3).slice(0,3),sh:pick([undefined,'std','thr','lng']),
    save(){SAVE.mat.leather=31;for(const k of some(PL4,.35)){SAVE.ar[k]=1;SAVE.aw.push(k)}SAVE.pe=SAVE.pe.slice(0,2);SAVE.eq=SAVE.eq.slice(0,2)}});
   if(typeof cfFold==='function'){cfFold('blh');for(const q in CFT)CFO[q]=false}
   window.__noCamp=sc?0:1;isle(5,{kind:'rest',goal:'rest',th:'dusk',name:'Rest',forge:true});for(const o of enemies)o.dead=1;cleared=true;FG=null;P.sp=40;arrived();ne=errs().length;trail=[];run(.2);
   const lt0=SAVE.mat.leather,own0=LT4.filter(k=>SAVE.ar[k]).length;
   /* ---- the book and the forge: random buttons, random keys; at the forge the keys are mashed until the work is done ---- */
   let fgT=0,lastL=SAVE.mat.leather,lastOwn=own0,lastLv=0;const lvSum=()=>LT4.reduce((a,k)=>a+(SAVE.ar[k]?armLv(k):0),0);
   const count=()=>{const l=SAVE.mat.leather,o=LT4.filter(k=>SAVE.ar[k]).length,v=lvSum();if(l>lastL){G1.bought+=l-lastL;TOT.bought+=l-lastL}if(o>lastOwn){for(const k of LT4)if(SAVE.ar[k]&&!G1.made.includes(k+(sc?' (scene)':' (bench)')))G1.made.push(k+(sc?' (scene)':' (bench)'));TOT.made+=o-lastOwn}if(v>lastLv){G1.raised+=v-lastLv;TOT.raised+=v-lastLv}lastL=l;lastOwn=o;lastLv=v};
   const open=t=>{if(menuOpen)closeMenu();openMenu(t);if($('menu').hidden)showMenu()};
   for(let i=0;i<70;i++){
    if(mode!=='play'){viol('left the run in the camp',mode);break}
    if(FG){const k=R()<.012?'Escape':pick([' ',' ',' ',' ','e','Enter','r','w','a','d','1']);trail.push('forge key '+JSON.stringify(k));hit(k,R()<.8?1/60:.12);run(R()<.7?.05:.3);fgT+=.1;G1.forgeFrames+=6;TOT.framesAtTheForge+=6;count();if(FG&&fgT>60){viol('the forge\'s work never ends',[FG.ar,FG.p,FG.done]);FG=null}if(FG){i--;continue}fgT=0;continue}
    if(!menuOpen||R()<.15)open(pick(['shop','forge','forge','forge','inv']));
    if(R()<.2){const k=pick(['ArrowRight','ArrowLeft','e','q','1','2','3','Tab',' ','w','s','Enter']);trail.push(mtab+' key '+k);TOT.keysInTheBook++;hit(k);run(.05);count();continue}
    let Bs=[...document.querySelectorAll('#menu button')].filter(b=>seen(b)&&Object.keys(b.dataset).length&&!banned(b));
    /* the first press of a game is a leather button of the merchant; after that buttons of armor, leather, perks and relics are pressed more often than the others */
    if(i===0){open('shop');Bs=[...document.querySelectorAll('#tab-shop button[data-buy][data-n]')].filter(seen)}
    if(!Bs.length){closeMenu();continue}
    const hot=Bs.filter(b=>{const q=b.dataset;return q.arf&&AR[q.arf].lth||q.aru&&AR[q.aru].lth||q.arw&&AR[q.arw].lth||q.n!==undefined&&q.buy!==undefined||b.id==='fgsl'});
    const b=hot.length&&R()<.7?pick(hot):pick(Bs);trail.push(mtab+' '+(b.id||'')+' '+[...b.attributes].filter(a=>/^data-/.test(a.name)).map(a=>a.name.slice(5)+'='+a.value).join(',')+' "'+tx(b).slice(0,24)+'"');TOT.clicks++;{const q=b.dataset,kd=q.arf?'make ('+(AR[q.arf].lth?'leather':'plate')+')':q.aru?'raise':q.arw?'equip':q.buy!==undefined?(q.n!==undefined?'buy leather':'buy'):q.tab?'tab':b.id==='fgsl'||b.id==='fgsp'?'switch':Object.keys(q)[0];KIND[kd]=(KIND[kd]||0)+1}
    b.click();run(R()<.8?.034:.2);count()}
   /* the work he is in the middle of is finished by the same mashing */
   {let n=0;while(FG&&n++<900){hit(pick([' ',' ','e','Enter']));run(.05);G1.forgeFrames+=3;count()}if(FG){viol('the forge\'s work never ends',[FG.ar,FG.p,FG.done]);FG=null}}
   /* a robot that made nothing by chance makes one piece now, and one that wears no leather puts a piece on: both by real presses */
   if(!LT4.some(k=>SAVE.ar[k])){const k=LT4.find(q=>canArm(q));if(k){open('forge');const s=$('fgsl');if(s&&$('fgtl').hidden)s.click();const b=document.querySelector('#tab-forge [data-arf="'+k+'"]');if(b&&!b.disabled){trail.push('forge (to be sure) '+k);sure++;b.click();let n=0;while(FG&&n++<900){hit(pick([' ',' ','e','Enter']));run(.05);count()}}}}
   if(menuOpen)closeMenu();if(SCN)scEnd(true);cut=null;if(FG){viol('the forge\'s work never ends',[FG.ar]);FG=null}
   if(!wornL().length){const k=LT4.find(q=>SAVE.ar[q]);if(k){open('inv');const b=document.querySelector('#tab-inv [data-arw="'+k+'"]');if(b&&!b.disabled){trail.push('inv (to be sure) arw='+k);b.click();run(.05)}closeMenu()}}
   count();keysUp();
   /* ---- the fight: a random island (the sea too), random keys, as robots-mash-keys does it ---- */
   const fight=(im,T1)=>{if(R()<.14)setupStage(OQ_AT-1,oqDef(1+Math.floor(R()*3)));else{const s=1+Math.floor(R()*26);setupStage(s,pick(routeOpts(s)))}cut=null;fade=0;P.x=Math.max(30,P.x);stats();P.hp=P.mh;fr(.05);
   let hold=[],next=0,tt=0,over=0;
   while(tt<T1){if(tt>=next){for(const k of hold)rel(k);hold=[];let len=.06+R()*.5;if(R()<.12)len=.4+R()*2;else{const o=foes(1)[0],to=o&&R()<.65?(o.x>P.x?'d':'a'):pick(['a','d','d']);if(R()<.75)hold.push(to);for(const k of [pick(['e','e','e','r','r','g','g','q','q','c','c','f','x','w','w','w','h','1','2','s']),R()<.3?pick(['w','e','c','f']):''])if(k&&!hold.includes(k))hold.push(k)}
     if(menuOpen&&pending&&mtab==='next')hold=[pick(['1','2','3'])];else if(menuOpen){hold=[];closeMenu()}else if(R()<.012&&mode==='play'&&!cut&&!SCN){hold=[];openMenu(pick(['inv','skills','run','race']))}if((SCN||cut)&&R()<.1)hold=['enter'];for(const k of hold)press(k);trail.push('keys '+hold.join('+'));next=tt+len}
    if(im&&P.hp<P.mh*.5&&P.hp>0)P.hp=P.mh;if(mode!=='play'&&!SCN&&!cut&&++over>60){TOT.died++;break}
    fr(1/60);look();tt+=1/60;G1.fight++;TOT.fightFrames++;if(wornL().length&&mode==='play'){G1.fightInLeather++;TOT.fightFramesInLeather++;G1.wornInFight[wornL().join('+')]=1}
    for(const o of enemies)if(!(o.x===o.x)||!(o.y===o.y)||!(o.hp===o.hp))viol('an enemy with a number that is none',[o.t,String(o.x),String(o.y),String(o.hp)])}
   for(const k of hold)rel(k);keysUp();if(SCN)scEnd(true);cut=null;FG=null;if(menuOpen)closeMenu()};
   fight(!sc||R()<.5,sc?9:11);
   /* a hero in leather has little health and can fall to the first blow: when this difficulty has too few fight frames in leather after its second game, new runs with the same save fight on (at most six) */
   for(let x=0;sc&&G1.fightInLeather<500&&x<6;x++){G1.more=(G1.more||0)+1;TOT.moreFights=(TOT.moreFights||0)+1;startPlay();cut=null;fade=0;stats();P.hp=P.mh;trail.push('one more fight');fight(1,8)}
   /* ---- the save loads again: the stored save and the stored run are read as at the start of the game, and the run is continued ---- */
   {if(mode==='play'){save();saveRun()}const aw=SAVE.aw.join(),ar=Object.keys(SAVE.ar).filter(k=>SAVE.ar[k]).sort().join(),al=JSON.stringify(LT4.map(k=>SAVE.ar[k]?armLv(k):-1)),lt=SAVE.mat.leather,e0=errs().length;let st=null;
    try{st=JSON.parse(localStorage.getItem('cc_save3'))}catch(e){}
    if(!st||!st.mat||st.mat.leather!==lt||(st.aw||[]).join()!==aw)viol('the stored save does not say what he has',{stored:st&&[st.mat,st.aw],lt,aw});
    window.__noCamp=1;readSave(1);cleanSave();readRun(1);const had=!!RUN;
    if(SAVE.aw.join()!==aw||Object.keys(SAVE.ar).filter(k=>SAVE.ar[k]).sort().join()!==ar||JSON.stringify(LT4.map(k=>SAVE.ar[k]?armLv(k):-1))!==al||SAVE.mat.leather!==lt)viol('the save read again is not the save written',{aw,now:SAVE.aw.join(),ar,lt,ltNow:SAVE.mat.leather});
    if(had){resumeRun();cut=null;fade=0;run(.3);if(mode!=='play')viol('the run read again does not play',mode);if(wornL().join()!==LT4.filter(k=>aw.split(',').includes(k)).join())viol('the continued hero does not wear his leather',[aw,SAVE.aw.join()]);if((P.ltg||0)!==0)viol('a continued island does not begin with the Grudge at zero',P.ltg)}
    else{startPlay();cut=null;fade=0;run(.3);if(mode!=='play')viol('a new run after the old one does not play',mode)}
    if(errs().length>e0)viol('an error while the save was loaded',errs().slice(-1)[0].slice(0,300));G1.loaded++;TOT.loads++;if(SCN)scEnd(true);cut=null;FG=null;if(menuOpen)closeMenu()}}
  ROWS.push(G1);
  rec('the leather armor\'s robot, difficulty '+['Easy','Normal','Hard','God'][d]+': with 31 leather and 40 skill points at a forge and a merchant it really bought leather, made at least one leather piece at the forge and fought in leather, and its save loaded again twice',G1.bought>0&&G1.made.length>0&&G1.fightInLeather>200&&G1.loaded===2,G1)}
 window.__noCamp=1;TOT.frames=frm;TOT.seconds=r2((performance.now()-t0)/1000);note('what the robot did in all',TOT);note('by difficulty',ROWS);note('presses by kind of button',KIND);note('games in which the robot had made nothing by chance and was sent to the forge',sure);
 rec('8 games (4 difficulties, the forge\'s scenes off and on), '+frm+' frames of random buttons and keys in the book, at the forge and in fights: no error, no number that is none in any field of the hero, health never above its maximum, one piece a place, the leather fields right, the Grudge within its cap',!Object.keys(V).length&&frm>3000,Object.keys(V));
 for(const k of Object.keys(V))rec(k+' ('+CT[k]+' times)',false,V[k]);
}
rec('no error',!errs().length,errs());
}catch(e){rec('THE TEST THREW',false,String(e&&e.stack||e).slice(0,900))}
{const out={steps:BH.steps,data:BH.data,errors:errs()};window.__noCamp=1;const p=document.createElement('pre');p.id='__t';p.textContent='B64['+btoa(unescape(encodeURIComponent(JSON.stringify(out))))+']';document.body.appendChild(p)}
})();
