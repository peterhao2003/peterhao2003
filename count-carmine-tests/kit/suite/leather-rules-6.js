/* leather armor, rules 6 of 11 (release 2.18.0): leather the material. It is kept in the save like iron and wood (old saves, nonsense values, two saves joined), every merchant sells it as his last item (10 skill points, 15 a merchant, 1 to 5 at a time, the cat's discount), a merchant remembers what he sold when a run is continued, and 31 leather from three merchants make the whole set. */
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
 /* ===== g. leather the material, and the merchant ===== */
 const J=JSON.stringify,put=s=>localStorage.setItem('cc_save3',JSON.stringify(s)),reload=()=>{readSave(1);cleanSave();return SAVE.mat.leather};
 {fresh({d:1});SAVE.mat={iron:3,wood:4,leather:7};save();const a=stored().mat;const b=reload();
  rec('g. 7 leather is written into the stored save beside iron and wood and read again',J(a)===J({iron:3,wood:4,leather:7})&&b===7&&SAVE.mat.iron===3&&SAVE.mat.wood===4,{a,b});
  /* a save from before 2.18.0 */
  {const s=stored();s.mat={iron:3,wood:4};put(s);const v=reload();const s2=stored();delete s2.mat;put(s2);const w=reload();
   rec('g. a save from before 2.18.0 (iron and wood, no leather; and one without materials at all): 0 leather, the iron and wood kept',v===0&&w===0,{v,w});
   const s3=stored();s3.mat={iron:3,wood:4};put(s3);reload();rec('g. iron 3 and wood 4 of the old save are still there',SAVE.mat.iron===3&&SAVE.mat.wood===4,SAVE.mat)}
  /* nonsense */
  const out=[];for(const v of [-5,'x',1e9,null,3.7,'12',1e10,-1e10,[],{},true,9999,10000,'1e3',Infinity]){const s=stored();s.mat={iron:1,wood:1,leather:v};put(s);out.push([typeof v==='object'?J(v):String(v),reload()])}
  note('g. leather written into the save by hand -> what the game reads',out);
  rec('g. nonsense values: -5 -> 0, "x" -> 0, 1e9 -> 9999, null -> 0, 3.7 -> 3, "12" -> 12, 1e10 -> 9999, -1e10 -> 0, [] -> 0, {} -> 0, true -> 1, 9999 -> 9999, 10000 -> 9999, "1e3" -> 1000, Infinity -> 0: always a whole number from 0 to 9999',
   J(out.map(q=>q[1]))===J([0,0,9999,0,3,12,9999,0,0,0,1,9999,9999,1000,0]),out);
  /* two saves joined */
  fresh({d:1});SAVE.mat={iron:1,wood:1,leather:5};save();mergeSave({t:Date.now()+1e6,mat:{iron:2,wood:3,leather:9}});const m1=SAVE.mat.leather;mergeSave({t:1,mat:{iron:0,wood:0,leather:77}});const m2=SAVE.mat.leather;
  rec('g. joined with a newer save that has 9 leather: 9 (the newer one\'s materials, as with iron and wood); with an older one that has 77: still 9',m1===9&&m2===9&&SAVE.mat.iron===2,{m1,m2,mat:SAVE.mat});
  mergeSave({t:Date.now()+2e6,mat:{iron:2,wood:3,leather:'x'}});const m3=SAVE.mat.leather;SAVE.mat.leather=9;mergeSave({t:Date.now()+3e6,mat:{iron:2,wood:3,leather:-4}});cleanSave();const m4=SAVE.mat.leather;
  rec('g. a newer save with nonsense leather ("x", -4): 0 and 0, never below',m3===0&&m4===0,{m3,m4});
  SAVE.mat.leather=9;save();mergeSave({t:Date.now()+4e6,mat:{iron:2,wood:3}});const m5=SAVE.mat.leather;
  note('g. 9 leather, joined with a NEWER save written by the game before 2.18.0 (iron and wood, no leather field): leather afterwards',m5);
  rec('g. a newer save that comes from the game before 2.18.0 (it has no leather field; a second device or tab still on 2.17.0 writes such saves) does not take the leather away',m5===9,{before:9,after:m5});
  fresh({d:1});rec('g. a new save begins with 0 leather, and the title\'s "is this save empty" test counts leather',SAVE.mat.leather===0,SAVE.mat)}
 /* ---- the merchant ---- */
 const cont=()=>{readSave(1);cleanSave();readRun(1);const had=!!RUN;resumeRun();noDraw(1);frames(8,()=>!cut&&cleared&&!!CKA);noDraw(0);return had};
 const shopAt=()=>{camp();return CUR.shop.findIndex(q=>q.k==='leather')};
 {fresh({d:1});const i=shopAt();let bad=0;for(let n=0;n<300;n++){const l=mkShop(n%24),q=l[l.length-1];if(l.filter(x=>x.k==='leather').length!==1||q.k!=='leather'||q.id!=='leather'||q.cost!==10||q.left!==15||q.sold)bad++}
  rec('g. 300 calls of mkShop (islands 0 to 23): always exactly one leather item, the last: 10 SP, 15 left',bad===0,bad);
  const it=CUR.shop[i];rec('g. the rest island\'s merchant has it as his last item',i===CUR.shop.length-1&&it.cost===10&&it.left===15,CUR.shop);
  P.sp=100;buy(i);const a=[SAVE.mat.leather,P.sp,it.left];buy(i,5);const b=[SAVE.mat.leather,P.sp,it.left,stored().mat.leather];
  rec('g. buy(i): 1 leather, 10 SP, 14 left; buy(i,5): 6 leather, 40 SP left of 100, 9 left; the stored save has 6',a.join()==='1,90,14'&&b.join()==='6,40,9,6',{a,b});
  P.sp=9;buy(i);const c=[SAVE.mat.leather,P.sp,it.left];P.sp=49;buy(i,5);const d=[SAVE.mat.leather,P.sp,it.left];P.sp=50;buy(i,5);const e=[SAVE.mat.leather,P.sp,it.left];
  rec('g. too few SP: 9 SP buy nothing; 49 SP do not buy 5 (nor a part of them); 50 SP do: 11 leather, 0 SP, 4 left',c.join()==='6,9,9'&&d.join()==='6,49,9'&&e.join()==='11,0,4',{c,d,e});
  P.sp=500;buy(i,5);const f=[SAVE.mat.leather,P.sp,it.left];
  rec('g. fewer left (4) than asked for (5): nothing is bought',f.join()==='11,500,4',f);
  {openMenu('shop');showMenu();const bt=[...document.querySelectorAll('#tab-shop [data-buy="'+i+'"]')].map(b=>b.textContent.replace(/\s+/g,' ').trim()+'/'+b.dataset.n+(b.disabled?'/off':''));const tx=$('tab-shop').textContent;closeMenu();
   rec('g. the Merchant page then offers "Buy 1" and "Buy 4" and says "4 of 15 left here"',bt.length===2&&/^Buy 1.*\/1$/.test(bt[0])&&/^Buy 4.*\/4$/.test(bt[1])&&/4 of 15 left here/.test(tx),bt)}
  clk('shop','[data-buy="'+i+'"][data-n="4"]');const g=[SAVE.mat.leather,P.sp,it.left,it.sold];buy(i);buy(i,5);const h=[SAVE.mat.leather,P.sp,it.left,it.sold];
  rec('g. the "Buy 4" button buys the last four: 15 leather, 460 SP, 0 left, sold out; after that nothing more is sold',g.join()==='15,460,0,1'&&h.join()==='15,460,0,1',{g,h});
  {openMenu('shop');showMenu();const bt=[...document.querySelectorAll('#tab-shop [data-buy="'+i+'"]')].map(b=>b.textContent.trim()+(b.disabled?'/off':''));closeMenu();rec('g. and the page shows one greyed "Sold out" button',bt.join()==='Sold out/off',bt)}
  /* odd amounts */
  fresh({d:1});const k=shopAt(),q=CUR.shop[k];P.sp=1000;const od=[];for(const n of [0,-3,'x',2.9,100,undefined,null,NaN]){const l0=SAVE.mat.leather,s0=P.sp;q.left=15;q.sold=0;buy(k,n);od.push([String(n),SAVE.mat.leather-l0,s0-P.sp])}
  note('g. buy(i,n) with odd n: [n, leather bought, SP paid]',od);
  rec('g. odd amounts: 0, -3, "x", nothing, null, NaN buy 1 for 10; 2.9 buys 2 for 20; 100 buys 5 for 50: never more than 5, never without paying',J(od.map(x=>[x[1],x[2]]))===J([[1,10],[1,10],[1,10],[2,20],[5,50],[1,10],[1,10],[1,10]]),od);
  /* the bag is full */
  SAVE.mat.leather=9998;q.left=15;q.sold=0;P.sp=100;buy(k,5);note('g. 9998 leather, buy 5: leather, SP paid, left',[SAVE.mat.leather,100-P.sp,q.left]);
  rec('g. at 9998 leather a purchase of 5 does not take 50 SP for 1 leather',!(SAVE.mat.leather===9999&&P.sp===50),{leather:SAVE.mat.leather,sp:P.sp,left:q.left})}
 {/* buy 7, save the run, reload it: 8 left */
  fresh({d:1});const i=shopAt();arrived();P.sp=200;buy(i,5);buy(i);buy(i);const lt=SAVE.mat.leather,sp=P.sp;const had=cont();const j=CUR.shop.findIndex(q=>q.k==='leather'),it=CUR.shop[j];
  rec('g. 7 bought (5+1+1), the page left and the run continued: 8 left at this merchant, 7 leather in the save, 130 SP',had&&lt===7&&sp===130&&it&&it.left===8&&!it.sold&&it.cost===10&&SAVE.mat.leather===7&&P.sp===130&&CUR.shop.filter(q=>q.k==='leather').length===1,{had,lt,sp,it,spNow:P.sp});
  P.sp=130;buy(j,5);const a=[SAVE.mat.leather,it.left,it.sold];buy(j,5);buy(j,1);buy(j,1);buy(j,1);buy(j,1);const b=[SAVE.mat.leather,CUR.shop[j].left,CUR.shop[j].sold,P.sp];cont();const it2=CUR.shop.find(q=>q.k==='leather');
  rec('g. then 5 more (a "Buy 5" of the 3 that would be left is refused), then 3 by ones: 15 leather, 0 left, sold; continued again: still sold out, 0 left',a.join()==='12,3,0'&&b.join()==='15,0,1,50'&&it2.left===0&&it2.sold===1&&SAVE.mat.leather===15,{a,b,it2})}
 {/* the cat's discount */
  fresh({d:1});const i=shopAt();arrived();P.sp=100;const it=CUR.shop[i];openMenu('shop');showMenu();const c=$('fd-shop2');let pats=0;if(c){for(let n=0;n<3;n++){c.dispatchEvent(new PointerEvent('pointerdown',{bubbles:true}));pats++}}if(!CUR.pat){catPat();catPat();catPat()}closeMenu();
  rec('g. the cat stroked three times: catOff(10) is 9; the leather costs 9, was 10 (it.o)',catOff(10)===9&&CUR.pat===1&&it.cost===9&&it.o===10,{pat:CUR.pat,it,hadCat:!!c});
  buy(i,5);const a=[SAVE.mat.leather,P.sp,it.left];buy(i);const b=[SAVE.mat.leather,P.sp,it.left];
  rec('g. with the discount 5 cost 45 and 1 costs 9: 6 leather for 54 SP, 9 left',a.join()==='5,55,10'&&b.join()==='6,46,9',{a,b});
  const had=cont();const it2=CUR.shop.find(q=>q.k==='leather');const others=CUR.shop.filter(q=>q.k!=='leather').map(q=>q.cost);
  cont();const it3=CUR.shop.find(q=>q.k==='leather');
  rec('g. the run continued once and twice: the leather still costs 9 (not 8, not 10), 9 left',had&&it2.cost===9&&it2.left===9&&it3.cost===9&&it3.left===9&&CUR.pat===1,{it2,it3,pat:CUR.pat});
  {openMenu('shop');showMenu();const bt=[...document.querySelectorAll('#tab-shop [data-buy][data-n]')].map(b=>b.textContent.replace(/\s+/g,' ').trim());closeMenu();note('g. the leather buttons after the discount and a reload',bt)}}
 {/* a run saved before 2.18.0: its merchant has four items and no leather */
  fresh({d:1});const i=shopAt();arrived();P.sp=100;saveRun(1);const raw=JSON.parse(localStorage.getItem('cc_run1'));const n0=raw.run.cur.shop.length;raw.run.cur.shop=raw.run.cur.shop.filter(q=>q.k!=='leather');raw.run.cur.shop[0].sold=1;localStorage.setItem('cc_run1',JSON.stringify(raw));
  cont();const s1=CUR.shop.map(q=>q.k+(q.sold?'*':'')),it=CUR.shop[CUR.shop.length-1];P.sp=100;buy(CUR.shop.length-1,5);buy(CUR.shop.length-1,1);
  cont();const s2=CUR.shop.map(q=>q.k),it2=CUR.shop[CUR.shop.length-1];
  cont();const s3=CUR.shop.map(q=>q.k),it3=CUR.shop[CUR.shop.length-1];
  rec('g. a run saved before 2.18.0 (its merchant\'s list without leather, the first item sold): continued, he has leather once, last, 15 left, and the sold item is still sold; 6 bought; continued a second and a third time: one leather item, 9 left',
   n0===s1.length&&s1[0].endsWith('*')&&s1.filter(k=>k==='leather').length===1&&it.k==='leather'&&s2.filter(k=>k==='leather').length===1&&it2.left===9&&s3.filter(k=>k==='leather').length===1&&it3.left===9&&s3.length===s1.length&&SAVE.mat.leather===6,{n0,s1,s2,s3,it2,it3});
  /* a run file written by hand */
  const ed=(f)=>{const r=JSON.parse(localStorage.getItem('cc_run1'));f(r.run.cur.shop);localStorage.setItem('cc_run1',JSON.stringify(r));cont();return CUR.shop.filter(q=>q.k==='leather').map(q=>[q.cost,q.left,q.sold])};
  const e1=ed(s=>{s[s.length-1].left=99}),e2=ed(s=>{s[s.length-1].left=-3;s[s.length-1].sold=0}),e3=ed(s=>{s[s.length-1]={k:'leather',id:'leather',cost:1,left:15};s.push({k:'leather',id:'leather',cost:1,left:15})}),e4=ed(s=>{s[s.length-1]={k:'leather',id:'x',cost:'a',left:'b'}});
  rec('g. a run file edited by hand: 99 left -> 15; -3 left -> 0 and sold; two leather items at 1 SP -> one at 10 SP; nonsense fields -> 10 SP, 0 left, sold',J([e1,e2,e3,e4])===J([[[10,15,0]],[[10,0,1]],[[10,15,0]],[[10,0,1]]]),[e1,e2,e3,e4])}
 {/* the leather armor made from bought leather, end to end: 31 leather = 310 SP = three merchants */
  fresh({d:1});let got=0,paid=0,shops=0;while(got<31&&shops<5){const i=shopAt();shops++;P.sp=999;const it=CUR.shop[i];while(it.left>0&&got<31){const n=Math.min(5,it.left,31-got),l0=SAVE.mat.leather,s0=P.sp;buy(i,n);got+=SAVE.mat.leather-l0;paid+=s0-P.sp}}
  const made=LT4.map(k=>forgeDo(k,0));
  rec('g. the whole set from the merchants: 31 leather (6+10+8+7) cost 310 SP and need three merchants (15+15+1); a forge then makes all four and 0 leather is left',got===31&&paid===310&&shops===3&&made.every(Boolean)&&SAVE.mat.leather===0&&P.ltn===4&&P.mh===33,{got,paid,shops,made,left:SAVE.mat.leather,mh:P.mh})}

}
rec('no error',!errs().length,errs());
}catch(e){rec('THE TEST THREW',false,String(e&&e.stack||e).slice(0,900))}
{const out={steps:BH.steps,data:BH.data,errors:errs()};window.__noCamp=1;const p=document.createElement('pre');p.id='__t';p.textContent='B64['+btoa(unescape(encodeURIComponent(JSON.stringify(out))))+']';document.body.appendChild(p)}
})();
