/* leather armor, rules 11 of 11 (release 2.18.0): four checks that were still owed. (1) The blow that kills a hero in the Grudge Cap shows no "Grudge +N%" over him; a blow that leaves him 1 health does. (2) A merchant remembers the leather he sold over save and load (Buy 5, Buy 1, Buy 1 pressed on his page: 8 left, the hero has 7); the next merchant has 15 again. (3) One piece per place from every door: the forge's old bench, Equip on the Inventory page, Wear on the Debug tab, leather over plate and plate over leather; the old piece stays owned and the hero's numbers are those of the new one. (4) 200 rounds of losing 30% of his health and being healed: the boost never passes +100%, Damage taken counts every loss, a new island sets the boost to zero. */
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
 /* ===== k. four checks that were still owed (round 3): the blow that kills, a merchant's memory, one piece per place from every door, the boost and its cap ===== */
 const J=JSON.stringify,tx=e=>e?e.textContent.replace(/\s+/g,' ').trim():'';
 /* ---- k1. the blow that kills: no "Grudge +N%" over a hero whom this very blow kills; a blow that leaves him 1 health does say it ---- */
 {const gp=()=>pops.filter(q=>/Grudge/.test(String(q.t))).map(q=>String(q.t));
  /* a hero in the cap on Easy with full health; g: the boost he has already; one blow by the game's own hurtP that leaves him `left` health */
  const blow=(left,g)=>{fresh({d:0,armor:['lhelm']});empty();const z=foe('zombie',P.x+330);z.s='idle';z.tm=999;pops.length=0;P.hurt=0;if(g!==undefined)P.ltg=g;const hp=P.hp,mh=P.mh,x=hp-left;hurtP(x/(P.red*DMUL));
   const now=gp();noDraw(1);frames(.1);noDraw(0);return{mh,hp:r2(P.hp),mode,ltg:r2(P.ltg||0),pops:now,later:gp(),lost:x}};
  const a=blow(60),b=blow(1),c=blow(0),d=blow(-80),e=blow(0,.5),f=blow(-5,0),h=blow(1,.5),i=blow(.4);
  note('k1. one blow on a hero in the cap with 100 health that leaves him 60, 1, 0, -80; 0 with the boost at 50% before; -5; 1 with 50% before; 0.4',[a,b,c,d,e,f,h,i]);
  rec('k1. a hero in the Grudge Cap has 100 health on Easy, and a blow that takes 40 says "Grudge +40%" once',a.mh===100&&a.hp===60&&a.mode==='play'&&J(a.pops)===J(['Grudge +40%']),a);
  rec('k1. the leather armor\'s Grudge Cap: the blow that KILLS a hero in the cap shows no "Grudge +N%" over him (a blow of exactly his health, a much larger one, and one on a hero who already had +50%): he is dead and no such word is there, at once and six frames later',
   [c,d,e,f].every(q=>q.hp===0&&q.mode!=='play'&&!q.pops.length&&!q.later.length),{exact:c,larger:d,had50:e,five:f});
  rec('k1. a blow that leaves him 1 health does say it: "Grudge +99%" (and "Grudge +100%" when he had +50% before: the cap), he lives',b.hp===1&&b.mode==='play'&&J(b.pops)===J(['Grudge +99%'])&&h.hp===1&&h.mode==='play'&&J(h.pops)===J(['Grudge +100%']),{b,h});
  rec('k1. so does a blow that leaves him less than 1 (0.4 health): "Grudge +100%", he lives',i.mode==='play'&&i.hp>0&&J(i.pops)===J(['Grudge +100%']),i)}
 /* ---- k2. a merchant remembers what he sold, the next one has his own 15 ---- */
 {const cont=()=>{readSave(1);cleanSave();readRun(1);const had=!!RUN;resumeRun();noDraw(1);frames(8,()=>!cut&&cleared&&!!CKA);noDraw(0);return had};
  const lt=()=>CUR&&CUR.shop?CUR.shop.filter(q=>q.k==='leather'):[];
  /* a real press on a button of the merchant's leather card; gives the button's words (with the price), or '' when it is not there or greyed */
  const press=n=>{if(menuOpen)closeMenu();openMenu('shop');showMenu();const b=document.querySelector('#tab-shop button[data-buy][data-n="'+n+'"]'),t=b&&!b.disabled?tx(b):'';if(t)b.click();if(menuOpen)closeMenu();return t};
  const rest=(s,name)=>{isle(s,{kind:'rest',goal:'rest',th:'dusk',name,forge:true});for(const o of enemies)o.dead=1;cleared=true;FG=null};
  fresh({d:1});unfold();rest(5,'Rest');P.sp=200;arrived();
  const fresh15=lt().length===1&&lt()[0].left===15&&!lt()[0].sold;
  const words=[press(5),press(1),press(1)],after=[SAVE.mat.leather,P.sp,lt()[0].left];
  rec('k2. leather at a merchant: "Buy 5", "Buy 1", "Buy 1" pressed on his page buy 7 for 70 skill points, 8 of his 15 are left',fresh15&&/^Buy 5/.test(words[0])&&/^Buy 1/.test(words[1])&&/^Buy 1/.test(words[2])&&J(after)===J([7,130,8]),{fresh15,words,after});
  const had=cont(),st=stored(),A=[SAVE.mat.leather,P.sp,lt().length,lt()[0]&&lt()[0].left,lt()[0]&&lt()[0].sold?1:0,st&&st.mat&&st.mat.leather,CUR.s,CUR.goal];
  rec('k2. saved and loaded (the stored save and the stored run read again, the run continued): the same merchant has 8 left, the hero has 7 leather and 130 skill points',had&&J(A)===J([7,130,1,8,0,7,5,'rest']),{had,A});
  const had2=cont(),A2=[SAVE.mat.leather,lt()[0]&&lt()[0].left];
  rec('k2. loaded a second time: still 8 and 7 (nothing is given back, nothing is lost)',had2&&J(A2)===J([7,8]),{had2,A2});
  rest(8,'Rest two');arrived();const B0=[SAVE.mat.leather,lt().length,lt()[0]&&lt()[0].left,lt()[0]&&lt()[0].sold?1:0,lt()[0]&&lt()[0].cost];
  rec('k2. the next merchant (another rest island) has 15 again, at 10 each; the hero still has his 7',J(B0)===J([7,1,15,0,10]),B0);
  const had3=cont(),B1=[SAVE.mat.leather,lt()[0]&&lt()[0].left,CUR.s];const w2=press(5),B2=[SAVE.mat.leather,lt()[0]&&lt()[0].left,P.sp];const had4=cont(),B3=[SAVE.mat.leather,lt()[0]&&lt()[0].left,P.sp];
  rec('k2. saved and loaded there: 15 left and 7; "Buy 5" there: 12 leather, 10 left, 80 skill points, and so again after one more load',had3&&J(B1)===J([7,15,8])&&/^Buy 5/.test(w2)&&J(B2)===J([12,10,80])&&had4&&J(B3)===J([12,10,80]),{had3,B1,w2,B2,had4,B3})}
 /* ---- k3. one piece per place, from every door: the forge's old bench, "Equip" on the Inventory page, "Wear" on the Debug tab ---- */
 {ADM=true;const bad=[],seen=[];let noSc=0,n=0;
  /* a hero in the camp who owns all eight pieces and wears `on`; ref(k): what a hero who wears only k has: health, speed, damage, what his armor stops and how it slows */
  const hero=on=>{fresh({d:1,save(){for(const k of ALL8)SAVE.ar[k]=1;SAVE.aw=on.slice();SAVE.mat={iron:99,wood:99,leather:99};for(const k of PL4)SAVE.bp[k]=1}});camp();P.sp=200;ADM=true};
  const nums=()=>[P.mh,P.spd,P.mul,P.apr||0,P.asl||0],ref=k=>{fresh({d:1,armor:[k]});camp();return nums()};
  const REF={};for(const k of ALL8)REF[k]=ref(k);note('k3. a hero who wears one piece only: health, speed, damage, share stopped, share slowed',Object.keys(REF).map(k=>k+' '+REF[k].map(r2).join(' / ')));
  rec('k3. what the doors are measured against: the cap alone leaves 100 health and the speed of a bare hero, the plate helmet slows; the jerkin 65, the boots 93 health',REF.lhelm[0]===100&&REF.lhelm[3]===0&&REF.helm[3]>0&&REF.helm[1]<REF.lhelm[1]&&REF.lchest[0]===65&&REF.lboots[0]===93&&REF.chest[0]===100,REF);
  for(let i=0;i<4;i++)for(const [from,to] of [[PL4[i],LT4[i]],[LT4[i],PL4[i]]]){const R=REF[to];
   const after=(door,ok)=>{n++;const now=nums(),st=stored()||{},good=ok&&SAVE.aw.join()===to&&worn(to)&&!worn(from)&&!!SAVE.ar[from]&&!!SAVE.ar[to]&&J(st.aw)===J([to])&&!!(st.ar&&st.ar[from])&&now.every((v,j)=>near(v,R[j],1e-9))&&P.hp<=P.mh+1e-9&&P.hp>0&&!ruleC();
    seen.push(door+': '+from+' -> '+to+': '+now.map(r2).join(' / '));if(!good)bad.push({door,from,to,pressed:ok,worn:SAVE.aw.join(),ownsTheOld:!!SAVE.ar[from],now,shouldBe:R,stored:st.aw,hp:P.hp})};
   /* the forge with its scenes off (window.__noCamp, the photo kit's default): the old bench, tapped to the end. He does not own the new piece yet */
   hero([from]);delete SAVE.ar[to];save();stats();if(typeof noScene==='function'&&noScene())noSc++;after('made at the forge (old bench)',forgeDo(to,0));
   hero([from]);{openMenu('inv');showMenu();const b=document.querySelector('#tab-inv [data-arw="'+to+'"]'),ok=!!b&&!b.disabled&&/^Equip$/.test(tx(b));if(ok)b.click();if(menuOpen)closeMenu();after('"Equip" on the Inventory page',ok)}
   hero([from]);{openMenu('admin');showMenu();render();const b=document.querySelector('#adl button[data-adm="use:ar:'+to+'"]'),ok=!!b&&!b.disabled&&/^Wear$/.test(tx(b));if(ok)b.click();if(menuOpen)closeMenu();after('"Wear" on the Debug tab',ok)}}
  note('k3. after each door: health / speed / damage / stopped / slowed',seen);
  rec('k3. the forge\'s scenes were off in all eight forge cases (the old bench ran)',noSc===8,noSc);
  rec('k3. a hero in a plate piece gets the leather piece of the same place on by three doors (made at the forge\'s old bench, "Equip" on the Inventory page, "Wear" on the Debug tab), and the other way round, for all four places (24 cases): afterwards only the new piece is worn in that place, the old one is still OWNED, the stored save says the same, and his health, speed, damage and what his armor stops and slows are exactly those of a hero who wears the new piece alone',n===24&&!bad.length,bad.slice(0,5))}
 /* ---- k4. the boost never passes its cap: 200 rounds of "lose 30% of the health he has, be healed" on Easy ---- */
 {fresh({d:0,armor:['lhelm'],perks:['vamp'],pl:5});const t00=ST.taken;let z=null;
  const land=()=>{empty();z=foe('zombie',P.x+330);z.hp=z.mh=1e12;z.s='idle';z.tm=999;P.crit=0},still=()=>{z.s='idle';z.tm=999;z.x=P.x+330;eshots=[];zones=zones.filter(q=>!q.foe)};
  land();const bad=[],by={heal:0,vampiric:0,rest:0,none:0},isl=[];let sum=0,top=0,lost=0,rg=0,vh=0;
  rec('k4. the hero of this check: the Grudge Cap alone (P.ltc 1), 100 health, the Vampiric perk heals him by his blows (P.ls), the most the cap gives is +100% (LTH.cap 1)',P.ltc===1&&P.mh===100&&P.ls>0&&LTH.cap===1&&(P.ltg||0)===0,{ltc:P.ltc,mh:P.mh,ls:P.ls,cap:LTH.cap,ltg:P.ltg});
  for(let r=0;r<200;r++){
   if(r&&r%50===0){const g=P.ltg;land();isl.push([r,r2(g),P.ltg]);if(P.ltg!==0)bad.push(['a new island did not set the boost to zero',r,P.ltg])}
   P.hurt=0;const hp0=P.hp,g0=P.ltg||0,x=.3*hp0,t0=ST.taken;hurtP(x/(P.red*DMUL));const g1=P.ltg||0,want=Math.min(1,g0+x/P.mh);
   if(near(P.hp,hp0-x,1e-9))lost++;else bad.push(['the blow did not take what it should',r,hp0,P.hp]);
   if(!near(ST.taken-t0,x,1e-9))bad.push(['"Damage taken" did not count the loss',r,x,ST.taken-t0]);sum+=x;
   if(!near(g1,want,1e-9))bad.push(['the boost is not what was lost',r,g0,g1,want]);if(g1>LTH.cap||g1>P.ltc||g1<g0)bad.push(['the boost passed its cap or fell',r,g0,g1]);top=Math.max(top,g1);
   /* healed: by heal() (a chest, a rest), by Vampiric blows, by standing still (his own healing after 2.5 quiet seconds); every seventh round he is not healed at all */
   const m=r%7===3?'none':r%10===8?'rest':r%2?'vampiric':'heal',h0=P.hp;by[m]++;
   if(m==='heal')heal();
   else if(m==='vampiric'){let k=0;while(P.hp<P.mh-1e-9&&k++<400){still();hurtFoe(z,20,'L')}vh+=P.hp-h0;if(P.hp<P.mh-1e-9)bad.push(['Vampiric did not heal him to full',r,P.hp])}
   else if(m==='rest'){ticks(4,still);rg+=P.hp-h0;if(P.hp<h0-1e-9)bad.push(['he lost health while resting',r,h0,P.hp]);heal()}
   if(m!=='none'&&!near(P.hp,P.mh,1e-9))bad.push(['not healed to full',r,m,P.hp]);
   if((P.ltg||0)!==g1)bad.push(['healing changed the boost',r,m,g1,P.ltg])}
  note('k4. rounds healed by: heal(), Vampiric blows, standing still, not at all',by);note('k4. health gained by Vampiric blows and by standing still, in all',[r2(vh),r2(rg)]);note('k4. the boost before and after each new island (round, before, after)',isl);note('k4. lost in all, "Damage taken" in all',[r2(sum),r2(ST.taken-t00),Math.round(ST.taken)]);
  rec('k4. 200 rounds on Easy, a hero in the Grudge Cap: each round one blow takes 30% of the health he has, then he is healed (by heal(), by Vampiric blows, by standing still; every seventh round not at all). All 200 blows took their health; after every one the boost is what he lost so far on this island, never above +100% (LTH.cap, P.ltc), and it reached +100%; no healing changed it; each of the three new islands on the way set it to zero',
   lost===200&&!bad.length&&top===1&&isl.length===3&&isl.every(q=>q[1]===1&&q[2]===0)&&by.vampiric>50&&vh>100&&by.rest>10,{lost,top,isl,by,vh,bad:bad.slice(0,6)});
  rec('k4. the "Damage taken" statistic counted every one of the 200 losses: their sum, to the last thousandth',near(ST.taken-t00,sum,1e-6)&&sum>1000,{sum,taken:ST.taken-t00});
  const g=P.ltg;P.hurt=0;hurtP(.3*P.hp/(P.red*DMUL));const g2=P.ltg;isle(6);const g3=P.ltg;camp();const g4=P.ltg;
  rec('k4. and at the end: the boost is there after one more blow, a real island of the journey (number 7) sets it to zero, so does a rest island',g2>0&&g3===0&&g4===0,{g,g2,g3,g4})}

}
rec('no error',!errs().length,errs());
}catch(e){rec('THE TEST THREW',false,String(e&&e.stack||e).slice(0,900))}
{const out={steps:BH.steps,data:BH.data,errors:errs()};window.__noCamp=1;const p=document.createElement('pre');p.id='__t';p.textContent='B64['+btoa(unescape(encodeURIComponent(JSON.stringify(out))))+']';document.body.appendChild(p)}
})();
