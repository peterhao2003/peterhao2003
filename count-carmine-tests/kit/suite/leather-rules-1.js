/* leather armor, rules 1 of 11 (release 2.18.0): the four leather pieces in the armor table (Grudge Cap 6 leather, Smuggler's Jerkin 10, Courier's Leggings 8, Grasshopper Boots 7; no blueprint, they stop no damage and slow nobody), what they do to a hero's numbers (the jerkin costs 35% of his health, the boots 7%, all four 25% more; leggings 30% faster; the set 15% faster and 10% more damage; every stage of a forge 3% damage), and the forge (what a piece costs, the three stages, nothing made twice). Every expected number is written out. */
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
 /* ===== a. the table ===== */
 rec('a. the armor table has eight rows: the four plate pieces, then lhelm, lchest, llegs, lboots',Object.keys(AR).join()==='helm,chest,legs,boots,lhelm,lchest,llegs,lboots',Object.keys(AR));
 rec('a. the leather each needs: 6, 10, 8, 7',LT4.map(k=>AR[k].lth).join()==='6,10,8,7',LT4.map(k=>AR[k].lth));
 rec('a. their names and places',LT4.map(k=>AR[k].n+'/'+AR[k].slot).join('|')==="Grudge Cap/Helmet|Smuggler's Jerkin/Chestplate|Courier's Leggings/Leggings|Grasshopper Boots/Boots",LT4.map(k=>AR[k].n+'/'+AR[k].slot));
 rec('a. each sits in the place of the plate piece of the same row',LT4.map(arSlot).join()==='helm,chest,legs,boots'&&PL4.map(arSlot).join()==='helm,chest,legs,boots'&&LT4.every((k,i)=>AR[k].slot===AR[PL4[i]].slot),LT4.map(arSlot));
 fresh({d:1});camp();
 {/* no blueprint needed or offered */
  let offered=0,arm=0;for(let i=0;i<300;i++){const l=mkShop(5);for(const it of l){if(it.k==='armor'){arm++;if(LT4.includes(it.id))offered++}}}
  rec('a. 300 merchants: a blueprint is offered (plate only), never one of a leather piece',offered===0&&arm===300,{offered,arm});
  rec('a. the Debug tab knows four blueprints, plate only',ADT.bp.ids().join()==='helm,chest,legs,boots',ADT.bp.ids());
  SAVE.bp={lhelm:1,lchest:1,helm:1};cleanSave();rec('a. a blueprint of a leather piece written into a save by hand is dropped',Object.keys(SAVE.bp).join()==='helm',SAVE.bp);SAVE.bp={};
  SAVE.mat.leather=10;rec('a. a forge makes each leather piece without a blueprint and without iron (10 leather, 0 iron: cap, jerkin, leggings, boots can be made; no plate piece)',SAVE.mat.iron===0&&LT4.every(canArm)&&!PL4.some(canArm),{lt:LT4.map(canArm),pl:PL4.map(canArm)})}
 {/* they stop no damage and slow nobody, at any stage; the plate piece of the same place does both */
  const out={};let ok=true;
  for(let i=0;i<4;i++)for(const lv of [0,3]){fresh({d:1});SAVE.al={};wear([PL4[i]]);SAVE.al[PL4[i]]=lv;stats();const p={apr:r2(P.apr),asl:r2(P.asl),red:r2(P.red),pr:r2(armPr(PL4[i]))};
   fresh({d:1});SAVE.al={};wear([LT4[i]]);SAVE.al[LT4[i]]=lv;stats();const l={apr:P.apr,asl:P.asl,red:P.red,pr:armPr(LT4[i])};out[LT4[i]+lv]={plate:p,leather:l};
   if(!(l.apr===0&&l.asl===0&&l.red===1&&l.pr===0&&p.apr>0&&p.asl>0&&p.red<1))ok=false}
  note('a. plate against leather: share of damage stopped (apr), slowed (asl), damage taken times (red)',out);
  rec('a. a leather piece alone stops nothing (apr 0, red 1, armPr 0) and slows nobody (asl 0) at stage 1 and at stage 4; the plate piece of the same place stops and slows',ok,out);
  /* written out for the plate: helm .05, chest .15 (?), ... not asserted here; the blow itself: */
  const blow=(arm,lv)=>{fresh({d:0});wear(arm);for(const k of arm)SAVE.al[k]=lv;stats();empty();P.hurt=0;P.hp=P.mh;const h=P.hp;hurtP(2);return Math.round((h-P.hp)*1e6)/1e6};
  const bare=blow([],0),lt=blow(LT4,3),pl=blow(PL4,0);
  rec('a. the same blow (hurtP(2) on Easy) takes as much from a hero in all four leather pieces at stage 4 as from a bare one, and less from one in plate',bare===lt&&pl<bare&&bare>0&&lt<33,{bare,leather:lt,plate:pl});
  fresh({d:1});wear(LT4);rec('a. leather does not count as armor in the water (wtArm, plate only)',wtArm()===false,wtArm());wear(['legs']);rec('a. plate does',wtArm()===true)}
 /* ===== b. the numbers of stats() ===== */
 {const EXP={};   /* by a bit mask: 1 cap, 2 jerkin, 4 leggings, 8 boots: [max health of 100, speed over the bare speed, damage] */
  for(let m=0;m<16;m++){const j=m&2?1:0,b=m&8?1:0,l=m&4?1:0,all=m===15?1:0;EXP[m]=[[100,100,65,65,100,100,65,65,93,93,58,58,93,93,58,33][m],l?(all?1.495:1.3):1,all?1.1:1]}
  const out=[],bad=[];
  for(let m=0;m<16;m++){fresh({d:1});const on=LT4.filter((k,i)=>m>>i&1);wear(LT4,on);const g=[P.mh,P.spd/270,P.mul];out.push(on.join('+')+': '+g.map(r2).join(' '));
   if(g[0]!==EXP[m][0]||!near(g[1],EXP[m][1],1e-9)||!near(g[2],EXP[m][2],1e-9))bad.push({on,got:g,want:EXP[m]});
   if(P.ltn!==(on.length||undefined)||(on.length&&(P.ltc!==(m&1?1:0)||P.ltj!==(m&8?1.12:1)||P.ltd!==(m&8?1.15:1))))bad.push({on,fields:[P.ltn,P.ltc,P.ltj,P.ltd]})}
  note('b. the 16 combinations: max health, speed over 270, damage',out);
  rec('b. all 16 combinations on a hero with 100 health: health 100/65/93/58 (jerkin -35, boots -7) and 33 with all four, speed x1.3 with the leggings and x1.495 with all four, damage x1.1 with all four; the fields ltn, ltc, ltj 1.12, ltd 1.15',!bad.length,bad.slice(0,4));
  /* stages */
  const st=(al,on)=>{fresh({d:1});wear(LT4,on||LT4);SAVE.al=al;stats();return P.mul};
  const s1=st({lhelm:1},['lhelm']),s3=st({lhelm:3},['lhelm']),s33=st({lhelm:3,lchest:3},['lhelm','lchest']),sAll=st({lhelm:3,lchest:3,llegs:3,lboots:3}),sMix=st({lhelm:1,lchest:2,llegs:0,lboots:3}),sOff=st({lhelm:3,lchest:3},['llegs']),sPl=(()=>{fresh({d:1});wear(ALL8,['lhelm','chest','legs','boots']);SAVE.al={chest:3,legs:3,boots:3,lchest:3};stats();return P.mul})();
  note('b. stages: one piece +1, one piece +3, two pieces +3 each, all four +3 each, stages 1+2+0+3 on the full set, stages on pieces not worn, plate stages beside one leather piece',[s1,s3,s33,sAll,sMix,sOff,sPl].map(x=>Math.round(x*1e6)/1e6));
  rec('b. every stage of a worn leather piece adds 3% damage, and the stages of several pieces ADD up before they multiply: 1.03, 1.09, 1.18 (two pieces at stage 4); all four at stage 4: 1.1 x 1.36 = 1.496; stages 1+2+0+3: 1.1 x 1.18 = 1.298',
   near(s1,1.03)&&near(s3,1.09)&&near(s33,1.18)&&near(sAll,1.496)&&near(sMix,1.298),{s1,s3,s33,sAll,sMix});
  rec('b. the stages of a leather piece that is owned but not worn add nothing, nor do the stages of plate pieces',near(sOff,1)&&near(sPl,1),{sOff,sPl});
  /* on top of perks, relics, a race, a difficulty */
  const H=(o,al)=>{fresh(o);if(al)SAVE.al=al;stats();return{mh:P.mh,spd:Math.round(P.spd*1e4)/1e4,mul:Math.round(P.mul*1e6)/1e6,red:Math.round(P.red*1e6)/1e6,ms:P.ms}};
  const J=JSON.stringify;
  {const a=H({d:1,perks:['tank'],pl:5,relics:['iron'],race:'wolfkin'}),b=H({d:1,perks:['tank'],pl:5,relics:['iron'],race:'wolfkin',armor:LT4});
   note('b. Tank 5 + Iron Heart + wolfkin: bare, in full leather',[a,b]);
   rec('b. Tank 5 + Iron Heart + wolfkin: bare (100+40) x 2.25 x .85 = 267.75 -> 268, speed 270 x .8 x 1.15 = 248.4, damage 1; in full leather 267.75 x .33 = 88.36 -> 88, speed 248.4 x 1.495 = 371.358, damage 1.1; what Tank stops (x.7) is unchanged',
    a.mh===268&&near(a.spd,248.4,1e-4)&&a.mul===1&&b.mh===88&&near(b.spd,371.358,1e-4)&&b.mul===1.1&&a.red===.7&&b.red===.7&&a.ms===b.ms,[a,b])}
  {const a=H({d:1,perks:['glass','fast'],pl:5}),b=H({d:1,perks:['glass','fast'],pl:5,armor:['lchest']}),c=H({d:1,perks:['glass','fast'],pl:5,armor:LT4},{lhelm:3,lchest:3,llegs:3,lboots:3});
   note('b. Glass Cannon 5 + Swift 5: bare, jerkin, full leather at stage 4',[a,b,c]);
   rec('b. Glass Cannon 5 + Swift 5: bare health 50, damage 2.35, speed 270 x 1.45 = 391.5; with the jerkin 32.5 -> 33; in full leather at stage 4: 50 x .33 = 16.5 -> 17, damage 2.35 x 1.496 = 3.5156, speed 391.5 x 1.495 = 585.2925',
    a.mh===50&&near(a.mul,2.35,1e-6)&&near(a.spd,391.5,1e-4)&&b.mh===33&&near(b.mul,2.35,1e-6)&&near(b.spd,391.5,1e-4)&&c.mh===17&&near(c.mul,3.5156,1e-6)&&near(c.spd,585.2925,1e-4),[a,b,c])}
  {const out={};let ok=true;for(const rc of ['human','vampire','wolfkin','goblin','sylph','fish']){const a=H({d:1,race:rc}),b=H({d:1,race:rc,armor:LT4});const hpR={human:100,vampire:100,wolfkin:85,goblin:100,sylph:80,fish:100}[rc];out[rc]=[a.mh,b.mh,r2(b.spd/a.spd),r2(b.mul/a.mul)];
    if(a.mh!==hpR||b.mh!==Math.round(hpR*.33)||!near(b.spd/a.spd,1.495,1e-4)||!near(b.mul/a.mul,1.1,1e-6))ok=false}
   rec('b. every race in full leather: a third of its health (human, vampire, goblin, fish 100 -> 33; wolfkin 85 -> 28; sylph 80 -> 26), 1.495 its speed, 1.1 its damage; a vampire gets the full effect',ok&&out.wolfkin[1]===28&&out.sylph[1]===26&&out.vampire[1]===33,out)}
  {const r=[0,1,2,3].map(d=>H({d,armor:LT4}));rec('b. the difficulty changes none of his numbers: 33, 403.65, 1.1 on all four',r.every(q=>q.mh===33&&near(q.spd,403.65,1e-4)&&q.mul===1.1),r)}
  {/* plate and leather mixed: plate chest, legs + leather boots, cap */
   const a=H({d:1,armor:['chest','legs','lhelm','lboots']}),b=H({d:1,armor:['chest','legs']});
   rec('b. plate chestplate and leggings with the leather cap and boots: health 93 (boots only), the speed and what is stopped are those of the two plate pieces alone, damage 1',a.mh===93&&b.mh===100&&near(a.spd,b.spd,1e-9)&&a.red===b.red&&a.mul===1&&b.spd<270,[a,b])}
  {/* boons in a run on top: Hearty Meal (vigor) +25, Blood Pact x.7 */
   fresh({d:1,armor:LT4});P.bo={vigor:1,cblood:1,might:1,haste:1};stats();const g={mh:P.mh,mul:Math.round(P.mul*1e6)/1e6,spd:Math.round(P.spd*1e4)/1e4};
   rec('b. boons on top (Hearty Meal, Blood Pact, Whetstone, Haste): health (100+25) x .7 x .33 = 28.875 -> 29, damage 1.15 x 1.45 x 1.1 = 1.83425, speed 270 x 1.12 x 1.495 = 452.088',g.mh===29&&near(g.mul,1.83425,1e-6)&&near(g.spd,452.088,1e-4),g)}
  {/* never below 1 */
   fresh({d:1,perks:['glass'],pl:5,race:'sylph',armor:LT4});P.bo={cblood:1,chour:1};stats();const low=P.mh;P.sk.vit=-6;stats();const neg=P.mh;P.sk.vit=-7;stats();const neg2=P.mh;P.sk.vit=0;
   rec('b. the least a real hero can have (sylph, Glass Cannon, Blood Pact, Borrowed Hour, full leather): 100 x .5 x .7 x .75 x .8 x .33 = 6.93 -> 7; and a health forced to 10 x ... and to less than nothing still gives 1, never 0',low===7&&neg===1&&neg2===1,{low,neg,neg2})}
  {/* stats() twice gives the same (nothing counted twice) */
   fresh({d:1,armor:LT4,perks:['tank'],relics:['iron']});const a=J([P.mh,P.spd,P.mul,P.red]);stats();stats();stats();rec('b. stats() called three more times changes nothing',a===J([P.mh,P.spd,P.mul,P.red]),[a,J([P.mh,P.spd,P.mul,P.red])])}
  {/* P.hp when a piece goes on and off, through the Inventory's button */
   fresh({d:1});camp();for(const k of ALL8)SAVE.ar[k]=1;SAVE.aw=[];stats();P.hp=P.mh;const tr=[[P.hp,P.mh]];
   const t=k=>{const ok=clk('inv','[data-arw="'+k+'"]');tr.push([k,ok,P.hp,P.mh]);return ok};
   t('lchest');const a=[P.hp,P.mh];t('lchest');const b=[P.hp,P.mh];for(let i=0;i<5;i++){t('lchest');t('lchest')}const c=[P.hp,P.mh];
   rec('b. the jerkin put on by the Inventory button: 100 of 100 becomes 65 of 65; taken off again: 65 of 100 (he is not healed), and ten more times on and off leave 65 of 100: nothing is gained',a.join()==='65,65'&&b.join()==='65,100'&&c.join()==='65,100',{a,b,c});
   P.hp=20;t('lchest');t('lboots');t('llegs');t('lhelm');const d=[P.hp,P.mh];t('lhelm');t('lchest');const e=[P.hp,P.mh];
   rec('b. a hurt hero (20 of 100) who puts all four on keeps his 20 (of 33) and has 20 of 93 when cap and jerkin are off again',d.join()==='20,33'&&e.join()==='20,93',{d,e});
   P.hp=P.mh;wear(ALL8,[]);P.hp=100;let worst=0;for(const k of LT4){const h0=P.hp;t(k);if(P.hp>P.mh)worst=1;if(P.hp>h0)worst=2;t(k);if(P.hp>h0)worst=3}
   rec('b. no piece put on or taken off ever leaves more health than before or more than the maximum',worst===0,{worst,tr:tr.slice(-8)})}
  {/* a saved run with 100 health, the save then says he wears the jerkin: continue */
   fresh({d:1});camp();P.hp=100;const sv=saveRun(1);SAVE.ar.lchest=1;SAVE.ar.lboots=1;SAVE.aw=['lchest','lboots'];save();readSave(1);cleanSave();readRun(1);const had=!!RUN;const fn=typeof resumeRun==='function'?resumeRun:typeof contPlay==='function'?contPlay:null;note('b. continue function',fn?fn.name:'not found');
   if(fn){fn();cut=null;rec('b. a run saved with 100 health, continued by a save that wears jerkin and boots: at most the new maximum, 58',had&&P.mh===58&&P.hp<=58&&P.hp>=1,{had,hp:P.hp,mh:P.mh,sv})}else rec('b. continue a run: the function that does it was not found by this test',false,'NOT TESTED')}}
 /* ===== h. the forge ===== */
 {fresh({d:1});camp();const J=JSON.stringify;
  SAVE.mat={iron:0,wood:0,leather:5};const c5=LT4.map(canArm);SAVE.mat.leather=6;const c6=LT4.map(canArm);SAVE.mat.leather=7;const c7=LT4.map(canArm);SAVE.mat.leather=8;const c8=LT4.map(canArm);SAVE.mat.leather=9;const c9=LT4.map(canArm);SAVE.mat.leather=10;const c10=LT4.map(canArm);
  rec('h. canArm by the leather he has: 5 none; 6 the cap; 7 cap and boots; 8 and 9 cap, leggings, boots; 10 all four (no iron, no blueprint)',J([c5,c6,c7,c8,c9,c10])===J([[false,false,false,false],[true,false,false,false],[true,false,false,true],[true,false,true,true],[true,false,true,true],[true,true,true,true]]),[c5,c6,c7,c8,c9,c10]);
  SAVE.mat.leather=99;SAVE.mat.iron=99;SAVE.bp={helm:1,chest:1,legs:1,boots:1};CUR.forge=false;const noF=ALL8.map(canArm);CUR.forge=true;
  rec('h. on an island without a forge no piece can be made, leather or plate',noF.every(x=>x===false),noF);
  SAVE.bp={};SAVE.mat={iron:50,wood:50,leather:0};rec('h. iron and wood without leather make no leather piece',LT4.every(k=>!canArm(k)),LT4.map(canArm));
  /* fgPay takes exactly the leather */
  const pay=[];let ok=true;SAVE.mat={iron:20,wood:20,leather:40};SAVE.ar={};SAVE.aw=[];SAVE.al={};stats();P.sp=50;
  for(const [k,n] of [['lhelm',6],['lchest',10],['llegs',8],['lboots',7]]){const m0=Object.assign({},SAVE.mat),sp0=P.sp;const did=forgeDo(k,0);const m1=SAVE.mat;pay.push([k,did,m0.leather-m1.leather,m0.iron-m1.iron,m0.wood-m1.wood,sp0-P.sp,!!SAVE.ar[k],SAVE.aw.includes(k)]);
   if(!did||m0.leather-m1.leather!==n||m0.iron!==m1.iron||m0.wood!==m1.wood||sp0!==P.sp||!SAVE.ar[k]||!SAVE.aw.includes(k))ok=false}
  rec('h. the forge (startForge, scenes off, tapped to the end) takes exactly 6, 10, 8, 7 leather, no iron, no wood, no skill points; the piece is owned and worn; 40 leather - 31 = 9 left',ok&&SAVE.mat.leather===9&&SAVE.mat.iron===20&&SAVE.mat.wood===20,{pay,mat:SAVE.mat});
  {const s=stored();rec('h. and the stored save says so: four pieces owned and worn, 9 leather',!!s&&LT4.every(k=>s.ar[k]===1&&s.aw.includes(k))&&s.mat.leather===9,s&&{ar:s.ar,aw:s.aw,mat:s.mat})}
  SAVE.mat.leather=50;rec('h. a piece he owns cannot be made a second time (canArm false for all four with 50 leather; startForge does not begin)',LT4.every(k=>!canArm(k))&&!forgeDo('lhelm',0)&&SAVE.mat.leather===50,{can:LT4.map(canArm),lt:SAVE.mat.leather});
  /* the prices of the stages */
  rec('h. the three stages a forge adds cost 3, 6 and 9 skill points; stage 4 is the last (ARUP 3)',[0,1,2].map(arCost).join()==='3,6,9'&&ARUP===3,[[0,1,2].map(arCost),ARUP]);
  {const tr=[];SAVE.al={};P.sp=2;const a=canArUp('lhelm');P.sp=3;const b=canArUp('lhelm');tr.push([a,b]);
   P.sp=18;const l0=SAVE.mat.leather;const d1=forgeDo('lhelm',1),p1=P.sp,d2=forgeDo('lhelm',1),p2=P.sp,d3=forgeDo('lhelm',1),p3=P.sp;P.sp=100;const top=canArUp('lhelm'),d4=forgeDo('lhelm',1);
   rec('h. the cap: not with 2 points, with 3; three stages take 3, 6, 9 points (18 -> 15 -> 9 -> 0) and no leather; at stage 4 (SAVE.al.lhelm 3) no more: canArUp false with 100 points, the forge does not begin, the points stay',
    a===false&&b===true&&d1&&d2&&d3&&p1===15&&p2===9&&p3===0&&SAVE.al.lhelm===3&&top===false&&d4===false&&P.sp===100&&SAVE.mat.leather===l0,{a,b,d1,d2,d3,p1,p2,p3,al:SAVE.al,top,d4,sp:P.sp});
   rec('h. the cap at stage 4 alone: damage 1.09 with the others at stage 1 in the full set: 1.1 x 1.09 = 1.199',near(P.mul,1.199),P.mul);
   CUR.forge=false;SAVE.al.lchest=0;rec('h. no stage without a forge on the island',canArUp('lchest')===false);CUR.forge=true;
   rec('h. a piece he does not own cannot be made stronger',(()=>{delete SAVE.ar.lboots;SAVE.aw=SAVE.aw.filter(k=>k!=='lboots');return canArUp('lboots')===false})())}
  {/* fgPay directly, as the scene calls it at its end */
   fresh({d:1});camp();SAVE.mat={iron:3,wood:0,leather:10};P.sp=7;const f={w:P.w,ar:'lchest',enh:0,dn:1};fgPay(f);
   rec('h. fgPay itself for the jerkin: 10 leather gone, iron and points untouched, owned, worn, and it says "You wear it now. 1 more relic and 1 more perk"',SAVE.mat.leather===0&&SAVE.mat.iron===3&&P.sp===7&&SAVE.ar.lchest===1&&SAVE.aw.join()==='lchest'&&f.say==='You wear it now. 1 more relic and 1 more perk'&&P.mh===65,{mat:SAVE.mat,sp:P.sp,say:f.say,mh:P.mh});
   SAVE.mat.leather=3;delete SAVE.ar.lhelm;fgPay({w:P.w,ar:'lhelm',enh:0,dn:1});note('h. fgPay called with 3 leather for the cap (6): leather afterwards (the callers check canArm first)',SAVE.mat.leather);
   rec('h. even then the leather does not go below 0',SAVE.mat.leather===0,SAVE.mat.leather)}}

 {/* the forge painted while a leather piece is made */
  for(const sc of [1,0]){fresh({d:1});camp();SAVE.mat.leather=40;scenes(sc);const e0=errs().length;let thrown='';startForge(P.w,0,'lchest');const began=!!FG;try{frames(.5)}catch(e){thrown=String(e&&e.message||e)}const er=errs().slice(e0).concat(thrown?[thrown]:[]);FG=null;scErr='';scenes(0);
   rec('h. the forge painted for half a second while the jerkin is being made, scenes '+(sc?'ON (as a player has them)':'OFF (the old forge picture: what every test and a failed scene fall back to)')+': no error',began&&!er.length,{began,er:er.map(x=>x.slice(0,160))})}}

}
rec('no error',!errs().length,errs());
}catch(e){rec('THE TEST THREW',false,String(e&&e.stack||e).slice(0,900))}
{const out={steps:BH.steps,data:BH.data,errors:errs()};window.__noCamp=1;const p=document.createElement('pre');p.id='__t';p.textContent='B64['+btoa(unescape(encodeURIComponent(JSON.stringify(out))))+']';document.body.appendChild(p)}
})();
