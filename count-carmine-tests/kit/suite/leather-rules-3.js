/* leather armor, rules 3 of 11 (release 2.18.0): what the Grudge Cap counts. Every loss of health on this island becomes a boost of the same share (blows, a fall on the climb, the crumbling run, drowning), of one blow never more than he had left; blocked and parried blows count nothing; healing leaves it; it ends at +100%; a new island and taking the cap off set it to zero. */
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
 /* ===== d (first half). the Grudge Cap: what counts ===== */
 const J=JSON.stringify,e9=x=>Math.round(x*1e9)/1e9;
 const cap=o=>{fresh(Object.assign({d:0,armor:['lhelm']},o||{}));empty();P.hurt=0;return P};
 {cap();rec('d. a hero with only the cap: 100 health, the cap on (P.ltc 1), the boost at 0',P.mh===100&&P.ltc===1&&P.ltg===0,[P.mh,P.ltc,P.ltg]);
  /* blows of several sizes: the boost rises by exactly lost health / max health */
  const tr=[];let ok=true,g=0;for(const d of [1,3,7.5,0.4,12]){P.hurt=0;const h=P.hp,g0=P.ltg;hurtP(d);const lost=h-P.hp;tr.push([d,e9(lost),e9(P.ltg-g0)]);if(!(lost>0)||!near(P.ltg-g0,lost/100,1e-12))ok=false;g+=lost/100}
  note('d. blows on Easy: [size, health lost, boost gained]',tr);
  rec('d. five blows by hurtP: each raises the boost by exactly the health it took / 100, and the sum is the health missing',ok&&near(P.ltg,g,1e-12)&&near(P.ltg,(100-P.hp)/100,1e-12),{tr,ltg:P.ltg,hp:P.hp});
  /* healing does not lower it */
  const g1=P.ltg;heal();const g2=P.ltg;P.hp=P.mh;P.lh=99;ticks(1);rec('d. healing (heal(), full health, a second of rest) does not lower it',g1===g2&&P.ltg===g1&&P.hp===100,{g1,g2,now:P.ltg});
  /* a blow counts at most the health he still had */
  cap();P.hp=5;P.hurt=0;hurtP(60);const dead=mode,gD=P.ltg;
  rec('d. a blow far larger than the 5 health he had left counts 5 of 100: +5%, not more (and he is dead: mode lose)',near(gD,.05,1e-12)&&dead==='lose',{gD,dead,hp:P.hp});
  /* the share blows (touching a boss: pc) */
  cap();P.hurt=0;hurtP(0,.25);rec('d. a blow that takes a share of the health bar (25%): +25%',near(P.ltg,.25,1e-12)&&near(P.hp,75,1e-9),{ltg:P.ltg,hp:P.hp});
  /* it ends at +100% */
  cap();let n=0;while(n++<40&&mode==='play'){P.hurt=0;hurtP(0,.3);P.hp=P.mh}rec('d. forty blows of 30% each, healed between: the boost ends at exactly 1 (+100%)',P.ltg===1,P.ltg);
  P.hurt=0;hurtP(0,.3);rec('d. and stays 1 after one more',P.ltg===1,P.ltg);
  /* a new island, the same island set up again */
  isle(6);const gi=P.ltg;rec('d. on a new island (setupStage) it is 0',gi===0,gi);
  /* gone when the cap is taken off */
  P.hurt=0;hurtP(0,.4);const g4=P.ltg;SAVE.ar.helm=1;camp();P.ltg=.4;clk('inv','[data-arw="lhelm"]');const off=[P.ltg,'ltg' in P];clk('inv','[data-arw="lhelm"]');const on=P.ltg;
  P.ltg=.4;clk('inv','[data-arw="helm"]');const pl=[P.ltg,'ltg' in P,P.helm>0];
  rec('d. a boost of 40% is gone when the cap is taken off by the Inventory (the field too), 0 when it is put on again, and gone when the plate helm takes its place',near(g4,.4,1e-12)&&off[0]===undefined&&off[1]===false&&on===0&&pl[0]===undefined&&pl[2]===true,{g4,off,on,pl});
  /* with other leather on and the cap off: the field is 0 and does not rise */
  fresh({d:0,armor:['lchest','llegs']});empty();P.hurt=0;hurtP(5);rec('d. jerkin and leggings without the cap: a blow raises nothing (P.ltg stays 0)',P.ltg===0&&P.hp<P.mh,{ltg:P.ltg,hp:P.hp,mh:P.mh});
  fresh({d:0});empty();P.hurt=0;hurtP(5);rec('d. a hero without leather has no such field after a blow',!('ltg' in P)&&P.hp<P.mh,ltFields())}
 {/* what does not count */
  const sh=()=>{cap({sh:'std',shl:1});const o=foe('zombie',P.x+40);o.f=-1;return o};const res=[];
  {const o=sh();P.blk=1;P.bt=9;const h=P.hp,r=foeHit(o,10,5,80);res.push(['blocked',r,h-P.hp,P.ltg])}
  {const o=sh();P.blk=1;P.bt=0;const h=P.hp,r=foeHit(o,10,5,80);res.push(['parried',r,h-P.hp,P.ltg])}
  {const o=sh();P.dash=.2;const h=P.hp,r=foeHit(o,10,5,80,{ds:1});res.push(['dashed through',r,h-P.hp,P.ltg])}
  {const o=sh();P.hurt=.5;const h=P.hp,r=foeHit(o,10,5,80);hurtP(10);res.push(['while he cannot be hurt',r,h-P.hp,P.ltg])}
  {const o=sh();DBX.god=1;const h=P.hp,r=foeHit(o,10,5,80);hurtP(10);hurtP(0,.5);DBX.god=0;res.push(['god mode',r,h-P.hp,P.ltg])}
  {const o=sh();P.x=o.x-300;const h=P.hp,r=foeHit(o,10,5,80);res.push(['out of reach',r,h-P.hp,P.ltg])}
  {const o=sh();const h=P.hp,r=foeHit(o,10,5,80);res.push(['HIT (for comparison)',r,e9(h-P.hp),e9(P.ltg)])}
  note('d. [what, foeHit\'s answer (0 none, 1 hit, 2 parried, 3 blocked), health lost, boost]',res);
  rec('d. a blocked blow (3), a parried one (2), one dashed through, one while he cannot be hurt, one in the Debug tab\'s god mode, one out of reach: no health lost and no boost; the same blow unguarded: health lost and the same share of boost',
   res.slice(0,6).every(q=>q[2]===0&&q[3]===0)&&res[0][1]===3&&res[1][1]===2&&res[6][1]===1&&res[6][2]>0&&near(res[6][3],res[6][2]/100,1e-9),res);
  /* a blow while a skill is held is halved (P.hk): the boost is the halved loss */
  cap();P.hk=1;P.hurt=0;const h=P.hp;hurtP(10);const lost=h-P.hp;P.hk=0;cap();const h2=P.hp;hurtP(10);const full=h2-P.hp;
  rec('d. a blow taken while a skill is held costs half; the boost is that half',near(lost,full/2,1e-9)&&lost>0,{lost,full})}
 {/* Second Wind; the Warded Helm */
  cap({perks:['second'],pl:1});P.hp=10;P.hurt=0;hurtP(50);const a={ltg:e9(P.ltg),hp:P.hp,mode,sw:P.swUsed};
  rec('d. Second Wind (level 1: back at 40%): the killing blow counts the 10 health he had (+10%), he stands at 40 of 100, the boost stays',a.ltg===.1&&a.hp===40&&a.mode==='play'&&a.sw===1,a);
  P.hurt=0;hurtP(0,.2);const b=e9(P.ltg);P.hp=3;P.hurt=0;hurtP(50);const c={ltg:e9(P.ltg),mode};
  rec('d. the next blow of 20% adds to it (+30%); the second death (3 health left) adds 3% and ends the run',b===.3&&c.ltg===.33&&c.mode==='lose',{b,c});
  cap();wear(['lhelm','helm'],['lhelm','helm']);cleanSave();stats();
  rec('d. the Warded Helm\'s last stand and the Grudge Cap cannot be had together: both sit on the head (a save that wears both keeps one; P.helm and P.ltc are never both set)',!(P.helm>0&&P.ltc)&&SAVE.aw.filter(k=>k==='helm'||k==='lhelm').length===1,{aw:SAVE.aw,helm:P.helm,ltc:P.ltc})}
 {/* the mountain climb: a fall (ckLand), the restart (ckReset) */
  cap();isle(5,{goal:'climb',tall:true});cut=null;P.hurt=0;const has=!!gs.ck;const h0=P.hp;ckLand(100);const none=[h0-P.hp,P.ltg];ckLand(220);const l1=h0-P.hp,g1=P.ltg;P.hurt=0;ckLand(320);const l2=h0-P.hp,g2=P.ltg;
  rec('d. the climb: a fall of 100 costs nothing; one of 220: (220-120)/1000 of 100 health = 10, +10%; then one of 320: 20 more, +30% together',has&&none[0]===0&&none[1]===0&&l1===10&&near(g1,.1,1e-12)&&l2===30&&near(g2,.3,1e-12),{has,none,l1,g1,l2,g2});
  DBX.god=1;ckLand(400);DBX.god=0;rec('d. a fall in god mode: nothing',h0-P.hp===30&&near(P.ltg,.3,1e-12),[P.hp,P.ltg]);
  P.hp=4;P.hurt=0;ckLand(520);const d={ltg:e9(P.ltg),hp:P.hp,dead:gs.ck&&gs.ck.dead>0,mode};
  rec('d. a deadly fall on the climb (4 health left, the fall would cost 40) counts 4: +34%; the climb is not lost, he lies with 1 health and it restarts',d.ltg===.34&&d.hp===1&&d.dead&&d.mode==='play',d);
  ticks(2.5);const r={ltg:P.ltg,hp:P.hp,x:Math.round(P.x)};rec('d. when the climb starts again (ckReset) he is healed and the boost is 0',r.ltg===0&&r.hp===100,r);
  P.ltg=.5;ckReset();rec('d. ckReset called by hand with a boost of 50%: 0',P.ltg===0,P.ltg)}
 {/* the crumbling run (goalStep): falling off */
  cap();isle(5,{goal:'chase'});cut=null;gs.ev=null;enemies=[];P.hurt=0;gs.delay=0;const g=CUR.goal;GX0=200;P.x=600;P.y=H+60;P.on=false;P.vy=0;P.lh=0;const h0=P.hp;ticks(.05);const lost=h0-P.hp,gg=P.ltg;
  rec('d. the crumbling run: falling off costs 22 health and gives +22%',g==='chase'&&near(lost,22,1e-9)&&near(gg,.22,1e-12),{g,lost,gg,y:P.y});
  DBX.god=1;P.y=H+60;P.on=false;P.lh=0;const h1=P.hp;ticks(.05);DBX.god=0;rec('d. the same fall in god mode: nothing',P.hp===h1&&near(P.ltg,.22,1e-12),[h1-P.hp,P.ltg]);
  P.hp=6;P.y=H+60;P.on=false;P.lh=0;ticks(.05);rec('d. a deadly fall there (6 health left) counts 6: +28%',near(P.ltg,.28,1e-12)&&mode==='lose',{ltg:P.ltg,mode,hp:P.hp})}
 {/* drowning (wtStep) */
  cap();isle(5,{haz:'flood'});cut=null;gs.ev=null;enemies=[];const dm=foe('zombie',WW-40);dm.hp=dm.mh=1e6;const wet0=typeof wtLv==='number'?wtLv:null;let tr=[],h=P.hp;P.hurt=0;
  ticks(40,t=>{P.x=400;dm.x=WW-40;dm.s='idle';dm.tm=9;P.lh=0;if(wtIn(P)){P.y=G;P.vy=0;P.wtAir=Math.min(P.wtAir,0.2)}if(P.hp<h-1e-9){tr.push([r2(t),e9(h-P.hp),e9(P.ltg)]);h=P.hp}return tr.length>=3});
  note('d. drowning: water level, [second, health lost, boost]',{wet0,inWater:wtIn(P),head:wetP(),tr});
  rec('d. drowning: every second without air costs 8% of the health bar (8 of 100) and gives +8%: three times, +24%',tr.length===3&&tr.every(q=>near(q[1],8,1e-9))&&near(P.ltg,.24,1e-9),tr);
  DBX.god=1;const h1=P.hp;ticks(2.5,()=>{P.y=G;P.wtAir=0;dm.x=WW-40;dm.s='idle';dm.tm=9;P.lh=0});DBX.god=0;rec('d. drowning in god mode: nothing',P.hp===h1&&near(P.ltg,.24,1e-9),[h1-P.hp,P.ltg])}
 {/* quit and continue in the middle of an island; a new run */
  cap();isle(6);cut=null;arrived();P.hurt=0;hurtP(0,.3);const g0=P.ltg;const ck=!!CKA,sv=saveRun(1);readSave(1);cleanSave();readRun(1);const had=!!RUN;if(had){resumeRun();cut=null}const a={had,ck,sv,ltg:P.ltg,hp:P.hp,mh:P.mh};
  note('d. quit and continue on an island after losing 30%',a);
  rec('d. an island begun again by "quit and continue" (the checkpoint of his arrival): the boost is 0, and so is the loss: he has the 100 health of the checkpoint',had&&a.ltg===0&&a.hp===100,a);
  cap();P.hurt=0;hurtP(0,.3);startPlay();cut=null;rec('d. a new run: 0',P.ltg===0&&P.hp===100,[P.ltg,P.hp])}
 {/* everything that changes health, watched over a real fight: the boost is always the sum of the real losses */
  cap({d:1});isle(7,{kind:'normal',goal:'clear',th:'meadow'});cut=null;noDraw(1);   /* (round 3) a plain "defeat them all" island by its own definition: isle(7) alone lets the dice choose the kind of island; in 6 of 60 throws it is a mountain climb, where this walk meets nobody: the check then failed with 0 losses */
  let h=P.hp,g=0,nL=0,bad=[],heals=0;const R=(()=>{let s=4242;return()=>{s=s*1664525+1013904223|0;return(s>>>0)/4294967296}})();
  frames(40,t=>{if(mode!=='play')return true;if(P.hp<h-1e-9){const want=Math.min(1,g+Math.min(h-P.hp,h)/P.mh);nL++;if(!near(P.ltg,want,1e-9))bad.push([r2(t),e9(h-P.hp),e9(P.ltg),e9(want)]);g=P.ltg}else if(P.hp>h+1e-9){heals++;if(!near(P.ltg,g,1e-12))bad.push(['heal',r2(t),P.ltg,g])}else if(!near(P.ltg,g,1e-12))bad.push(['no loss',r2(t),P.ltg,g]);
   if(P.hp>0)P.hp=P.mh;h=P.hp;
   /* a clumsy player: walks into the enemies, swings now and then */
   const o=enemies.find(e=>!e.dead);if(o){if(o.x>P.x){down('d');up('a')}else{down('a');up('d')}}});
  keysUp();noDraw(0);note('d. a fight of up to 40 s on Normal, island 8: losses seen, heals, end boost',{nL,heals,ltg:e9(P.ltg),mode});
  rec('d. in a real fight (walking into the enemies of island 8, a plain island where all must be defeated, on Normal, healed after every blow) every loss of health raised the boost by its share and nothing else changed it',nL>=3&&!bad.length,{nL,bad:bad.slice(0,5)})}

}
rec('no error',!errs().length,errs());
}catch(e){rec('THE TEST THREW',false,String(e&&e.stack||e).slice(0,900))}
{const out={steps:BH.steps,data:BH.data,errors:errs()};window.__noCamp=1;const p=document.createElement('pre');p.id='__t';p.textContent='B64['+btoa(unescape(encodeURIComponent(JSON.stringify(out))))+']';document.body.appendChild(p)}
})();
