/* leather armor, rules 2 of 11 (release 2.18.0): one piece for each place on the body, leather or plate, by every road (Inventory, forge, Debug tab, saves read and joined: 64 cases); the jerkin's third perk and third relic, and how they are taken off the moment the jerkin goes; the Debug tab's leather buttons. */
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
const NEW=typeof LTH==='object'&&typeof ltNum==='function'&&typeof AR==='object'&&!!AR.lhelm&&typeof arPut==='function';
rec('this build has the leather armor (AR.lhelm, LTH, ltNum, arPut)',NEW,'none: the build before 2.18.0');
if(NEW){
 const PL4=['helm','chest','legs','boots'],LT4=['lhelm','lchest','llegs','lboots'],ALL8=PL4.concat(LT4),near=(a,b,e)=>Math.abs(a-b)<=(e||1e-9);
 const stored=()=>{try{return JSON.parse(localStorage.getItem('cc_save3'))}catch(e){return null}};
 /* rule c: at most one piece for each place, every worn piece owned, none twice */
 const ruleC=aw=>{aw=aw||SAVE.aw;for(let i=0;i<4;i++)if(aw.includes(PL4[i])&&aw.includes(LT4[i]))return 'both '+PL4[i]+' and '+LT4[i];if(new Set(aw).size!==aw.length)return 'twice '+aw.join();for(const k of aw)if(!SAVE.ar[k])return 'worn, not owned: '+k;return ''};
 /* rule f: perks 2 (3 with the jerkin), relics 2 (+1 plate leggings, +1 jerkin); the hero and the save agree */
 const capP=aw=>2+(aw.includes('lchest')?1:0),capR=aw=>2+(aw.includes('legs')?1:0)+(aw.includes('lchest')?1:0);
 const ruleF=()=>{const aw=SAVE.aw,b=[];if(P.pk.length>capP(aw))b.push('P.pk '+P.pk.length+'>'+capP(aw));if(P.eq.length>capR(aw))b.push('P.eq '+P.eq.length+'>'+capR(aw));
  if(SAVE.pe.length>capP(aw))b.push('SAVE.pe '+SAVE.pe.length+'>'+capP(aw));if(SAVE.eq.length>capR(aw))b.push('SAVE.eq '+SAVE.eq.length+'>'+capR(aw));
  if(P.pk.join()!==SAVE.pe.join())b.push('P.pk '+P.pk.join()+' != SAVE.pe '+SAVE.pe.join());if(P.eq.join()!==SAVE.eq.join())b.push('P.eq '+P.eq.join()+' != SAVE.eq '+SAVE.eq.join());return b.join('; ')};
 /* the same of the save as it is written in the browser's store */
 const ruleS=()=>{const s=stored();if(!s)return 'no stored save';const aw=(s.aw||[]).filter(k=>s.ar&&s.ar[k]),b=[];for(let i=0;i<4;i++)if(aw.includes(PL4[i])&&aw.includes(LT4[i]))b.push('stored both '+PL4[i]+'+'+LT4[i]);
  if((s.pe||[]).length>capP(aw))b.push('stored pe '+s.pe.length+'>'+capP(aw));if((s.eq||[]).length>capR(aw))b.push('stored eq '+s.eq.length+'>'+capR(aw));return b.join('; ')};
 const LTF=['ltn','ltc','ltj','ltd','ltg'],ltFields=()=>LTF.filter(k=>k in P);
 /* the camp on a rest island with a forge and a merchant; a click on a button of a camp page (false: no such button, or it is greyed) */
 const unfold=()=>{if(typeof cfFold==='function'){cfFold('blh');for(const q in CFT)CFO[q]=false}};
 const camp=()=>{unfold();isle(5,{kind:'rest',goal:'rest',th:'dusk',name:'Rest',forge:true});for(const o of enemies)o.dead=1;cleared=true;FG=null;return CUR};
 const clk=(tab,sel)=>{if(menuOpen)closeMenu();openMenu(tab);showMenu();const b=document.querySelector('#tab-'+tab+' '+sel);if(!b||b.disabled){closeMenu();return false}b.click();if(menuOpen)closeMenu();return true};
 /* own every piece in the list and wear those of the second */
 const wear=(own,on)=>{for(const k of own)SAVE.ar[k]=1;SAVE.aw=(on||own).slice();stats()};
 /* the forge's work by the rules, scenes off: startForge, then the taps until it has paid (false: it did not begin) */
 const forgeDo=(k,enh)=>{FG=null;if(menuOpen)closeMenu();startForge(P.w,enh?1:0,k);if(!FG)return false;const d=draw;noDraw(1);let n=0;while(FG&&!(FG.done>0)&&n++<200){hit('e');frames(.03)}const paid=!!(FG&&FG.done>0);FG=null;keysUp();draw=d;return paid};
 const J=JSON.stringify;ADM=true;
 /* a hero in the camp who owns all eight pieces, every perk and relic, and wears `on` */
 const hero=(on,o)=>{fresh(Object.assign({d:1,save(){SAVE.perks=Object.keys(PK);for(const k of SAVE.perks)SAVE.pl[k]=1;SAVE.relics=Object.keys(RL);for(const k of ALL8)SAVE.ar[k]=1;SAVE.aw=(on||[]).slice();SAVE.mat={iron:99,wood:99,leather:99};for(const k of PL4)SAVE.bp[k]=1}},o||{}));camp();P.sp=200;ADM=true;return P};
 const PKS=['fast','tank','lucky','second'],RLS=['iron','feather','ember','frost','lens'];
 /* ===== c. one piece for each place ===== */
 {const bad=[];
  for(let i=0;i<4;i++)for(const [from,to] of [[PL4[i],LT4[i]],[LT4[i],PL4[i]]]){
   /* 1 the Inventory's button */
   hero([from]);const ok1=clk('inv','[data-arw="'+to+'"]');if(!ok1||SAVE.aw.join()!==to||ruleC()||J(stored().aw)!==J([to]))bad.push(['inventory',from,to,ok1,SAVE.aw.join(),ruleC()]);
   /* 2 made at the forge (the piece not owned yet) */
   hero([from]);delete SAVE.ar[to];stats();const ok2=forgeDo(to,0);if(!ok2||SAVE.aw.join()!==to||!SAVE.ar[to]||ruleC()||J(stored().aw)!==J([to]))bad.push(['forge',from,to,ok2,SAVE.aw.join()]);
   /* 2b fgPay itself */
   hero([from]);delete SAVE.ar[to];stats();fgPay({w:P.w,ar:to,enh:0,dn:1});if(SAVE.aw.join()!==to||ruleC())bad.push(['fgPay',from,to,SAVE.aw.join()]);
   /* 3 the Debug tab: wear */
   hero([from]);const m3=adDo('use','ar:'+to);if(SAVE.aw.join()!==to||ruleC()||J(stored().aw)!==J([to]))bad.push(['debug wear',from,to,m3,SAVE.aw.join()]);
   /* 4 a save that has both, when it is read: the later one stays */
   hero([]);{const s=stored();s.aw=[from,to];localStorage.setItem('cc_save3',JSON.stringify(s));readSave(1);cleanSave();if(SAVE.aw.join()!==to||ruleC())bad.push(['cleanSave',from,to,SAVE.aw.join()])}
   /* 5 two saves joined: the newer wears the other piece; and a newer one that has both */
   hero([from]);mergeSave({t:Date.now()+1e6,ar:{[to]:1},aw:[to]});if(SAVE.aw.join()!==to||ruleC())bad.push(['mergeSave newer',from,to,SAVE.aw.join()]);
   hero([from]);mergeSave({t:Date.now()+1e6,ar:{[to]:1,[from]:1},aw:[from,to]});if(SAVE.aw.join()!==to||ruleC())bad.push(['mergeSave newer with both',from,to,SAVE.aw.join()]);
   hero([from]);mergeSave({t:1,ar:{[to]:1},aw:[to]});if(SAVE.aw.join()!==from||ruleC())bad.push(['mergeSave older',from,to,SAVE.aw.join()])}
  rec('c. each of the four places, plate to leather and leather to plate, through the Inventory button, the forge (startForge and fgPay), the Debug tab, a hand-made save with both (the later stays), a newer save joined (and one with both), an older save joined (nothing changes): always one piece in the place, and the stored save says the same (64 cases)',!bad.length,bad.slice(0,6))}
 {/* the other pieces stay where they are; order */
  hero(['helm','lchest','legs','lboots']);clk('inv','[data-arw="lhelm"]');const a=SAVE.aw.slice().sort().join();clk('inv','[data-arw="chest"]');const b=SAVE.aw.slice().sort().join();
  rec('c. a mixed hero (plate helm and leggings, leather jerkin and boots): putting on the cap takes off only the helm, the chestplate only the jerkin',a==='lboots,lchest,legs,lhelm'&&b==='chest,lboots,legs,lhelm',{a,b})}
 {/* a save with all eight in aw, three times each */
  hero([]);const s=stored();s.aw=['helm','lhelm','chest','lchest','legs','llegs','boots','lboots','helm','lhelm','nonsense',7,null];localStorage.setItem('cc_save3',JSON.stringify(s));readSave(1);cleanSave();
  rec('c. a save whose worn list was written by hand (all eight, some twice, nonsense): one for each place is left (the later of each pair: lhelm, lchest, llegs, lboots)',!ruleC()&&SAVE.aw.slice().sort().join()==='lboots,lchest,lhelm,llegs',SAVE.aw);
  hero([]);const s2=stored();s2.aw=['lhelm','lchest'];s2.ar={helm:1};localStorage.setItem('cc_save3',JSON.stringify(s2));readSave(1);cleanSave();stats();
  rec('c. a save that wears leather it does not own: taken off, and the hero has no leather fields',SAVE.aw.length===0&&!ltFields().length&&P.mh===100,{aw:SAVE.aw,lf:ltFields(),mh:P.mh})}
 {/* the set needs all four leather pieces */
  const out=[];let ok=true;for(let i=0;i<4;i++){hero(LT4.map((k,j)=>j===i?PL4[j]:k));const g=[P.ltn,r2(P.mul),P.mh];out.push(g);const cut=(i===1?0:.35)+(i===3?0:.07);if(P.ltn!==3||P.mul!==1||P.mh!==Math.round(100*(1-cut)))ok=false}
  rec('c. three leather pieces and the plate piece in the fourth place: no set bonus (damage 1, no 25% of health): health 58, 93, 58, 65 by which piece is plate',ok&&out.map(q=>q[2]).join()==='58,93,58,65',out)}
 {/* no leather fields left behind, whatever the way off */
  const left=[];
  hero(LT4);for(const k of LT4)clk('inv','[data-arw="'+k+'"]');if(ltFields().length)left.push(['inventory',ltFields()]);
  hero(LT4);for(const k of LT4)adDo('use','ar:'+k);if(ltFields().length||SAVE.aw.length)left.push(['debug take off',ltFields(),SAVE.aw]);
  hero(LT4);for(const k of LT4)adDo('own','ar:'+k);if(ltFields().length||LT4.some(k=>SAVE.ar[k]))left.push(['debug remove',ltFields()]);
  hero(LT4);for(const k of PL4){delete SAVE.ar[k]}for(const k of PL4)forgeDo(k,0);if(ltFields().length||SAVE.aw.slice().sort().join()!=='boots,chest,helm,legs')left.push(['forge plate',ltFields(),SAVE.aw]);
  hero(LT4);adDo('rem','ar');if(ltFields().length)left.push(['debug remove all armor',ltFields()]);
  rec('c. all four leather pieces taken off by the Inventory, by the Debug tab (take off, remove, remove all armor), by forging plate over them: none of the fields ltn, ltc, ltj, ltd, ltg is left on the hero',!left.length,left)}
 /* ===== f. the jerkin's pockets ===== */
 {const eqp=(ps,rs)=>{const r=[];for(const p of ps)r.push(clk('inv','[data-p="'+p+'"]'));for(const q of rs)r.push(clk('inv','[data-r="'+q+'"]'));return r};
  hero([]);const r0=eqp(PKS.slice(0,3),RLS.slice(0,3));
  rec('f. without the jerkin the menu equips two perks and two relics, the third button of each is greyed',P.pk.length===2&&P.eq.length===2&&J(r0)==='[true,true,false,true,true,false]'&&pkCap()===2&&relCap()===2,{pk:P.pk,eq:P.eq,r0});
  hero(['lchest']);const r1=eqp(PKS.slice(0,4),RLS.slice(0,4));
  rec('f. with the jerkin: three perks and three relics through the menu, the fourth greyed; the stored save has them',P.pk.join()==='fast,tank,lucky'&&P.eq.join()==='iron,feather,ember'&&J(r1)==='[true,true,true,false,true,true,true,false]'&&stored().pe.length===3&&stored().eq.length===3&&!ruleF(),{pk:P.pk,eq:P.eq,r1,f:ruleF()});
  rec('f. and all three perks and relics work: Swift, Tank and Lucky at level 1, the Iron Heart: (100+40) x 1.65 x .65 = 150.15 -> 150, crit 0.14, three jumps (Feather)',P.mh===150&&P.maxj===3&&near(P.crit,.14),{mh:P.mh,crit:P.crit});
  {openMenu('inv');showMenu();const tx=$('tab-inv').textContent;closeMenu();rec('f. the Inventory shows the slots "Perk 3" and "Relic 3", and "3 of 3 equipped"',/Perk 3/.test(tx)&&/Relic 3/.test(tx)&&/3 of 3 equipped/.test(tx)&&!/Relic 4/.test(tx),tx.replace(/\s+/g,' ').slice(0,300))}
  hero(['lchest','legs']);const r2b=eqp(PKS.slice(0,4),RLS.slice(0,5));
  rec('f. the jerkin and plate leggings: three perks and FOUR relics, the fifth greyed',P.pk.length===3&&P.eq.join()==='iron,feather,ember,frost'&&r2b[8]===false&&relCap()===4&&stored().eq.length===4,{pk:P.pk,eq:P.eq,r2b});
  /* survive save and reload */
  readSave(1);cleanSave();const a=[SAVE.pe.join(),SAVE.eq.join(),SAVE.aw.slice().sort().join()];
  rec('f. read again from the store (readSave, cleanSave): three perks, four relics, jerkin and leggings',a.join('|')==='fast,tank,lucky|iron,feather,ember,frost|lchest,legs',a);
  startPlay();cut=null;const b=[P.pk.join(),P.eq.join(),P.mh];
  rec('f. a new run (startPlay) begins with them: health (100+40) x 1.65 x .65 = 150.15 -> 150',b.join('|')==='fast,tank,lucky|iron,feather,ember,frost|150',b);
  camp();P.sp=33;const sv=saveRun(1);readSave(1);cleanSave();readRun(1);const had=!!RUN;resumeRun();cut=null;const c=[P.pk.join(),P.eq.join(),P.mh,P.sp];
  rec('f. a saved run continued (saveRun, readRun, resumeRun): the same three perks and four relics',sv&&had&&c.join('|')==='fast,tank,lucky|iron,feather,ember,frost|150|33',{sv,had,c});
  /* gone the moment the jerkin goes */
  const off=[];const full=()=>{hero(['lchest','legs']);eqp(PKS.slice(0,3),RLS.slice(0,4));return P.pk.length===3&&P.eq.length===4};
  const chk=(nm,wantEq)=>{const s=stored(),g={pk:P.pk.join(),eq:P.eq.join(),pe:SAVE.pe.join(),seq:SAVE.eq.join(),st:s.pe.join()+'|'+s.eq.join(),aw:SAVE.aw.join(),f:ruleF(),s:ruleS(),mh:P.mh};
   const ok=P.pk.join()==='fast,tank'&&P.eq.join()===wantEq&&!g.f&&!g.s&&s.pe.join()==='fast,tank'&&s.eq.join()===wantEq&&P.crit===0;if(!ok)off.push([nm,g]);return ok};
  full();clk('inv','[data-arw="lchest"]');chk('Inventory: jerkin off','iron,feather,ember');
  full();clk('inv','[data-arw="chest"]');chk('Inventory: plate chestplate on','iron,feather,ember');
  full();delete SAVE.ar.chest;stats();forgeDo('chest',0);chk('forge: plate chestplate made','iron,feather,ember');
  full();delete SAVE.ar.chest;stats();fgPay({w:P.w,ar:'chest',enh:0,dn:1});chk('fgPay: plate chestplate','iron,feather,ember');
  full();adDo('use','ar:lchest');chk('Debug: jerkin taken off','iron,feather,ember');
  full();adDo('use','ar:chest');chk('Debug: plate chestplate worn','iron,feather,ember');
  full();adDo('own','ar:lchest');chk('Debug: jerkin removed','iron,feather,ember');
  full();adDo('rem','ar');chk('Debug: all armor removed','iron,feather');
  full();clk('inv','[data-arw="legs"]');{const s=stored();if(!(P.pk.length===3&&P.eq.join()==='iron,feather,ember'&&s.eq.length===3&&!ruleF()))off.push(['Inventory: plate leggings off (jerkin stays): 3 perks, 3 relics',P.pk,P.eq])}
  full();clk('inv','[data-arw="llegs"]');{if(!(P.pk.length===3&&P.eq.join()==='iron,feather,ember'&&!ruleF()))off.push(['Inventory: leather leggings over plate ones: 3 relics',P.pk,P.eq])}
  rec('f. the third perk and the third (fourth) relic are taken off, on the hero, in SAVE and in the stored save, the moment the jerkin goes: Inventory (off; plate chestplate on), forge and fgPay (plate chestplate), Debug (take off, wear plate, remove, remove all armor); Lucky\'s crit is gone at once; plate leggings off or leather leggings on take the fourth relic only',!off.length,off.slice(0,4));
  /* a save edited by hand */
  const ed=(aw,ar)=>{full();const s=stored();s.aw=aw;if(ar)s.ar=ar;s.pe=PKS.slice(0,4);s.eq=RLS.slice(0,5);localStorage.setItem('cc_save3',JSON.stringify(s));readSave(1);cleanSave();return[SAVE.aw.join(),SAVE.pe.length,SAVE.eq.length]};
  const e1=ed(['legs']),e2=ed(['lchest','chest']),e3=ed(['chest','lchest']),e4=ed(['lchest'],{legs:1,chest:1}),e5=ed(['lchest','legs']),e6=ed([]);
  rec('f. a save edited by hand with 4 perks and 5 relics in use: without the jerkin 2 perks (3 relics with plate leggings); jerkin then plate chestplate in the list: the chestplate stays, 2 and 2; chestplate then jerkin: 3 and 3; a jerkin worn but not owned: 2 and 2; jerkin and leggings: 3 and 4; nothing worn: 2 and 2',
   J([e1,e2,e3,e4,e5,e6])===J([['legs',2,3],['chest',2,2],['lchest',3,3],['',2,2],['lchest,legs',3,4],['',2,2]]),[e1,e2,e3,e4,e5,e6]);
  /* two saves joined */
  full();mergeSave({t:Date.now()+1e6,aw:['chest'],pe:PKS.slice(0,3),eq:RLS.slice(0,4),ar:{chest:1},perks:PKS,relics:RLS});const m1=[SAVE.aw.join(),SAVE.pe.length,SAVE.eq.length];
  full();mergeSave({t:1,aw:['chest'],pe:['second'],eq:[]});const m2=[SAVE.aw.slice().sort().join(),SAVE.pe.length,SAVE.eq.length];
  hero([]);mergeSave({t:Date.now()+1e6,aw:['lchest','legs'],pe:PKS.slice(0,4),eq:RLS.slice(0,5),ar:{lchest:1,legs:1},perks:PKS,relics:RLS});const m3=[SAVE.aw.join(),SAVE.pe.length,SAVE.eq.length];
  rec('f. joined with a newer save that wears a plate chestplate and lists 3 perks, 4 relics: 2 and 2; with an older one: nothing changes (3 and 4); a bare hero joined with a newer save in jerkin and leggings that lists 4 and 5: 3 and 4',J([m1,m2,m3])===J([['chest',2,2],['lchest,legs',3,4],['lchest,legs',3,4]]),[m1,m2,m3]);
  /* the same join while a run is played: mergeDoc, the road of the online save and the save file */
  full();const d0=[P.pk.length,P.eq.length];mergeDoc({save:{t:Date.now()+1e6,aw:['chest'],pe:PKS.slice(0,2),eq:RLS.slice(0,2),ar:{chest:1}}});const d1={pk:P.pk.join(),eq:P.eq.join(),pe:SAVE.pe.join(),seq:SAVE.eq.join(),aw:SAVE.aw.join(),crit:P.crit,f:ruleF()};
  note('f. mergeDoc during a run, a newer save without the jerkin',d1);
  rec('f. a newer save without the jerkin joined WHILE a run is played (mergeDoc: the online save, the save file): the hero carries no more perks and relics than the caps and agrees with SAVE',d0.join()==='3,4'&&!d1.f,d1);
  /* the Debug tab's own caps */
  hero(['lchest']);const u=[adDo('use','pk:fast'),adDo('use','pk:tank'),adDo('use','pk:lucky'),adDo('use','pk:second')];
  rec('f. the Debug tab puts three perks in use with the jerkin and refuses the fourth with "3 perks are in use already: take one off first."',P.pk.length===3&&u[3]==='!3 perks are in use already: take one off first.'&&!ruleF(),u);
  /* a race change, a perk bought: caps hold */
  hero(['lchest']);eqp(PKS.slice(0,3),RLS.slice(0,3));SAVE.races=['vampire'];clk('race','[data-race="vampire"]');rec('f. a change of race leaves the three perks and relics and the caps',P.pk.length===3&&P.eq.length===3&&!ruleF()&&SAVE.race==='vampire',{pk:P.pk,eq:P.eq,race:SAVE.race})}
 /* ===== i. the Debug tab ===== */
 {hero([]);SAVE.mat.leather=0;save();const m=[];m.push(adDo('mat','leather'),SAVE.mat.leather);m.push(adDo('mat','leather'),SAVE.mat.leather);m.push(adDo('mat','leather:-1'),SAVE.mat.leather);SAVE.mat.leather=30;m.push(adDo('mat','leather:-1'),SAVE.mat.leather);m.push(adDo('mat','leather:-1'),SAVE.mat.leather);
  SAVE.mat.leather=9980;m.push(adDo('mat','leather'),SAVE.mat.leather);m.push(adDo('mat','leather:none'),SAVE.mat.leather,stored().mat.leather);
  rec('i. Debug: leather +50 twice (50, 100), -50 (50); from 30 -50 gives 0, "Took away 30 leather."; at 0: "You have no leather."; 9980 +50 stops at 9999; "none" gives 0, and the stored save has 0',
   J(m)===J(['Added 50 leather.',50,'Added 50 leather.',100,'Took away 50 leather.',50,'Took away 30 leather.',0,'!You have no leather.',0,'Added 50 leather.',9999,'Took away 9999 leather.',0,0]),m);
  {openMenu('admin');showMenu();const tx=$('tab-admin').textContent,bt=[...document.querySelectorAll('#tab-admin [data-adm^="mat:leather"]')].map(b=>b.dataset.adm);closeMenu();
   rec('i. the Debug page has the leather buttons (mat:leather, mat:leather:-1) and a chip for each of the four leather pieces',bt.includes('mat:leather')&&bt.includes('mat:leather:-1')&&["Grudge Cap","Smuggler's Jerkin","Courier's Leggings","Grasshopper Boots"].every(n=>tx.includes(n)),bt)}
  /* each piece: give, wear, raise, lower, take off, remove */
  const bad=[];for(let i=0;i<4;i++){const k=LT4[i];fresh({d:1});camp();ADM=true;const t=[];
   t.push(adDo('own','ar:'+k),!!SAVE.ar[k],SAVE.aw.includes(k));t.push(adDo('use','ar:'+k),SAVE.aw.includes(k),P.ltn);
   t.push(adDo('lv','ar:'+k+':1'),SAVE.al[k],Math.round(P.mul*100)/100);t.push(adDo('lv','ar:'+k+':1'),adDo('lv','ar:'+k+':1'),SAVE.al[k],Math.round(P.mul*100)/100);t.push(adDo('lv','ar:'+k+':1'),SAVE.al[k]);
   t.push(adDo('lv','ar:'+k+':-1'),SAVE.al[k],Math.round(P.mul*100)/100);t.push(adDo('use','ar:'+k),SAVE.aw.includes(k),ltFields().length,P.mul);t.push(adDo('own','ar:'+k),!!SAVE.ar[k],SAVE.al[k]);
   const n=AR[k].n,want=[n+' is owned now.',true,false,n+' worn.',true,1,n+': level 2 of 4.',1,1.03,n+': level 3 of 4.',n+': level 4 of 4.',3,1.09,'!'+n+' is already at level 4, the highest.',3,n+': level 3 of 4.',2,1.06,n+' taken off.',false,0,1,n+' removed.',false,undefined];
   if(J(t)!==J(want))bad.push({k,got:t,want})}
  rec('i. Debug, each leather piece: give (owned, not worn), wear, raise three times (damage 1.03 .. 1.09; a fourth is refused), lower (1.06), take off (no leather fields left), remove (its stage is gone too)',!bad.length,bad.slice(0,2));
  /* the commands for everything */
  fresh({d:1,armor:['helm','chest']});camp();ADM=true;const a1=adDo('all'),own1=ALL8.filter(k=>SAVE.ar[k]).length,aw1=SAVE.aw.join(),c1=ruleC();const a2=adDo('max'),al1=ALL8.map(k=>SAVE.al[k]).join(),c2=ruleC();
  rec('i. "Unlock everything" (all): all eight pieces owned, what he wore (plate helm and chestplate) unchanged; "max": all eight at stage 4; rule c holds',own1===8&&aw1==='helm,chest'&&!c1&&al1==='3,3,3,3,3,3,3,3'&&!c2,{a1,own1,aw1,a2,al1});
  fresh({d:1,armor:['lhelm']});camp();ADM=true;const b1=adDo('add','ar'),own2=ALL8.filter(k=>SAVE.ar[k]).length,aw2=SAVE.aw.join();const b2=adDo('add','all'),c3=ruleC(),f3=ruleF();
  rec('i. "add all armor": eight owned, the cap still the only piece worn; "add everything": rules c and f hold',own2===8&&aw2==='lhelm'&&!c3&&!f3,{b1,own2,aw2,b2,c3,f3});
  for(const k of ALL8)adDo('use','ar:'+k);const aw3=SAVE.aw.slice().sort().join(),c4=ruleC();
  rec('i. then "wear" pressed on all eight in turn (plate first, which takes the cap off, then leather): the four leather pieces, never two in one place',!c4&&aw3==='lboots,lchest,lhelm,llegs',{aw3,c4});
  SAVE.mat={iron:5,wood:6,leather:7};save();const r1=adDo('rem','all');const mat=Object.assign({},SAVE.mat);
  note('i. after "remove everything": materials, armor owned, the answer',{mat,ar:Object.keys(SAVE.ar),r1});
  rec('i. "remove everything" removes all eight pieces and leaves no leather fields, no third perk',!ALL8.some(k=>SAVE.ar[k])&&!ltFields().length&&!ruleF()&&P.pk.length===0,{ar:SAVE.ar,lf:ltFields()});
  rec('i. "remove everything" takes the leather away as it takes the iron and the wood (5, 6, 7 -> 0, 0, 0)',mat.iron===0&&mat.wood===0&&mat.leather===0,mat);
  /* the old give command, and a leather blueprint */
  fresh({d:1});camp();ADM=true;const g1=adDo('ar','lchest'),g2=adDo('own','bp:lchest');rec('i. the give command for one piece (ar:lchest) gives the jerkin without wearing it; a blueprint of it cannot be given (the command answers nothing)',g1==='Given.'&&SAVE.ar.lchest===1&&!SAVE.aw.length&&g2===''&&!SAVE.bp.lchest,{g1,g2})}

}
rec('no error',!errs().length,errs());
}catch(e){rec('THE TEST THREW',false,String(e&&e.stack||e).slice(0,900))}
{const out={steps:BH.steps,data:BH.data,errors:errs()};window.__noCamp=1;const p=document.createElement('pre');p.id='__t';p.textContent='B64['+btoa(unescape(encodeURIComponent(JSON.stringify(out))))+']';document.body.appendChild(p)}
})();
