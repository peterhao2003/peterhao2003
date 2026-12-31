/* leather armor, rules 4 of 11 (release 2.18.0): what the Grudge Cap's boost does to every kind of blow. 41 kinds of direct blow are exactly doubled at +100%. Like the Berserker perk, and decided so on 2026-12-31, it does NOT multiply fire, bleeding, the heavy blow that breaks a guard, or blows on an elite's shield: the test measures the Berserker on the same four and asks for the same answer. */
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
 /* ===== d (second half). what the boost does: every kind of blow on a plain enemy with very large health, P.ltg 0 against P.ltg 1 ===== */
 const dmg0=dmg;let LOG=[];dmg=function(o,a){const d=dmg0.apply(this,arguments);LOG.push(d);return d};
 const e6=x=>Math.round(x*1e6)/1e6;
 /* one use: o = what the hero has, act(z) = the keys. Gives the blows (each through hurtFoe/dmg) and what was dealt beside them (damage over time) */
 const one=(g,o,act)=>{fresh(Object.assign({d:0,armor:['lhelm'],w:[0,1]},o||{}));heldTip=1;cboTip=1;empty();PL=[];noDraw(1);const z=foe('zombie',P.x+46);z.hp=z.mh=1e9;z.ng=99;const X=P.x,ZX=z.x;
  const hold=()=>{P.ltg=g;P.hp=P.mh;P.crit=0;P.st=P.ms;z.s='idle';z.tm=9;z.run=null;z.x=ZX;z.guard=0;z.inv=0;eshots=[];zones=zones.filter(q=>!q.foe)};
  hold();stats();P.crit=0;P.ltg=g;LOG=[];const d0=ST.dealt;act({z,X,ZX,hold,fr:(s,f)=>frames(s,()=>{hold();return f&&f()})});const blows=LOG.slice(),sum=blows.reduce((a,b)=>a+b,0),all=ST.dealt-d0;keysUp();noDraw(0);
  return{n:blows.length,sum:e6(sum),dot:e6(all-sum),mul:P.mul,ltc:P.ltc}};
 const KIND={},ROW=[];
 const both=(name,o,act)=>{const a=one(0,o,act),b=one(1,o,act);const r={n0:a.n,n1:b.n,d0:a.sum,d1:b.sum,x:a.sum>0?e6(b.sum/a.sum):null,dot0:a.dot,dot1:b.dot,xd:a.dot>1e-6?e6(b.dot/a.dot):null};KIND[name]=r;ROW.push(name+': '+(r.x===null?'NO BLOW':'x'+r.x)+' ('+r.n0+'/'+r.n1+' blows, '+r.d0+' -> '+r.d1+')'+(r.xd!==null?'; over time x'+r.xd+' ('+r.dot0+' -> '+r.dot1+')':''));return r};
 const tap=(k,after)=>q=>{q.fr(.1);hit(k);q.fr(after||1.2)};
 const WN=['sword','spear','axe','bow','daggers','rapier','trident',"Storm's Rage"];
 both('light blow (sword)',{},tap('e'));
 both('heavy blow (sword)',{},tap('r',1.5));
 both('light blow (spear)',{w:[1,0]},tap('e'));
 both('heavy blow (axe)',{w:[2,0]},tap('r',1.8));
 both('fists',{w:[4,0]},q=>{weapon('fists');q.fr(.1);hit('e');q.fr(1)});
 both('blow in the air, light (sword)',{},q=>{q.fr(.1);P.y=G-60;P.on=false;P.vy=0;hit('e');q.fr(1.2)});
 both('smash from the air (sword, R in the air)',{},q=>{q.fr(.1);P.x=q.ZX-10;P.y=G-230;P.on=false;P.vy=0;hit('r');q.fr(3)});
 both('smash from the air (axe)',{w:[2,0]},q=>{q.fr(.1);P.x=q.ZX-10;P.y=G-230;P.on=false;P.vy=0;hit('r');q.fr(3)});
 both('thrown weapon (daggers, Q)',{w:[4,0]},q=>{q.fr(.1);P.x=q.ZX-160;hit('q');q.fr(2)});
 both('thrown weapon (trident, Q)',{w:[6,0]},q=>{q.fr(.1);P.x=q.ZX-160;hit('q');q.fr(3)});
 both('thrown weapon (Storm\'s Rage, Q)',{w:[7,0]},q=>{q.fr(.1);P.x=q.ZX-160;hit('q');q.fr(3)});
 both('arrows, light (bow)',{w:[3,0]},q=>{q.fr(.1);P.x=q.ZX-200;hit('e');q.fr(1.5)});
 both('arrow, heavy (bow)',{w:[3,0]},q=>{q.fr(.1);P.x=q.ZX-200;hit('r');q.fr(2)});
 for(let w=0;w<8;w++)both('skill tapped ('+WN[w]+')',{w:[w,w?0:1]},q=>{q.fr(.15);hit('g',2/60);q.fr(6,()=>{P.f=1})});
 for(let w=0;w<8;w++)both('skill held ('+WN[w]+')',{w:[w,w?0:1]},q=>{q.fr(.15);down('g');let t=0;q.fr(9,()=>{P.x=q.X;P.f=1;t+=1/60;return t>.2&&!P.sk0});up('g');q.fr(4)});
 for(const [a,b] of [[0,1],[2,7],[3,4],[4,5],[5,0],[6,1],[7,2],[1,6]])both('combo ('+WN[a]+' + '+WN[b]+')',{w:[a,b]},q=>{q.fr(.15);down('g');q.fr(1/60);down('2');let s=0;q.fr(4,()=>{if(P.sk0==='cbo'){s=1;return true}});up('2');if(s)q.fr(7,()=>P.sk0!=='cbo');up('g');q.fr(2.5)});
 both('thrown shield (X)',{sh:'thr',shl:1},q=>{q.fr(.1);P.x=q.ZX-150;hit('x');q.fr(3)});
 both('shield bash (F held, then E)',{sh:'std',shl:1},q=>{q.fr(.1);down('f');q.fr(.2);hit('e');q.fr(.6);up('f');q.fr(.6)});
 {/* the Storm perk: every fourth hit a bolt of 14+5x5 = 39 */
  const act=q=>{q.fr(.1);for(let i=0;i<4;i++){hit('e');q.fr(.55)}q.fr(1)};const a=one(0,{perks:['storm'],pl:5},act),b=one(1,{perks:['storm'],pl:5},act);
  const bolt=l=>l,r={n0:a.n,n1:b.n,d0:a.sum,d1:b.sum,x:a.sum>0?e6(b.sum/a.sum):null};KIND['Storm perk: four light blows and the bolt they set off']=r;ROW.push('Storm perk (4 light blows + bolt): x'+r.x+' ('+r.n0+'/'+r.n1+' blows, '+r.d0+' -> '+r.d1+')')}
 {/* the bolt alone, by the perk's own function */
  const z1=(g)=>{fresh({d:0,armor:['lhelm'],perks:['storm'],pl:5});empty();const z=foe('zombie',P.x+46);z.hp=z.mh=1e9;P.ltg=g;P.crit=0;LOG=[];zap(z,0);ticks(.3,()=>{P.ltg=g});return LOG.slice()};const a=z1(0),b=z1(1);
  KIND['Storm perk: the bolt alone (zap)']={n0:a.length,n1:b.length,d0:e6(a[0]||0),d1:e6(b[0]||0),x:a[0]>0?e6(b[0]/a[0]):null};ROW.push('Storm perk, the bolt alone: '+a[0]+' -> '+b[0]);
  rec('d. the Storm perk\'s bolt at level 5 is 39 and with the boost at 100% it is 78',a.length===1&&b.length===1&&near(a[0],39,1e-9)&&near(b[0],78,1e-9),{a,b})}
 /* damage over time: fire (the Ember relic: any blow sets 3 s of fire, 4 a second) and bleeding */
 const fire=both('fire after a light blow (Ember relic), 4 s',{relics:['ember']},q=>{q.fr(.1);hit('e');q.fr(4.2)});
 const bleed=both('bleeding after thrown daggers, 6 s',{w:[4,0]},q=>{q.fr(.1);P.x=q.ZX-160;hit('q');q.fr(6)});
 /* the Berserker beside it, for comparison: 50%+10% a level at no health; at level 5 and health 1 of 100: x(1+1*(.99)) = 1.99 */
 const bz=(act,o)=>{const m=(on)=>{fresh(Object.assign({d:0,armor:[],perks:on?['berserk']:[],pl:5,w:[0,1]},o||{}));empty();noDraw(1);const z=foe('zombie',P.x+46);z.hp=z.mh=1e9;const ZX=z.x;const hold=()=>{P.hp=1;P.crit=0;z.s='idle';z.tm=9;z.x=ZX};LOG=[];const d0=ST.dealt;act({z,X:P.x,ZX,hold,fr:(s,f)=>frames(s,()=>{hold();return f&&f()})});const s=LOG.reduce((a,b)=>a+b,0);noDraw(0);keysUp();return[e6(s),e6(ST.dealt-d0-s)]};const a=m(0),b=m(1);return{blow:e6(b[0]/a[0]),dot:a[1]>1e-6?e6(b[1]/a[1]):null}};
 const bzFire=bz(q=>{q.fr(.1);hit('e');q.fr(4.2)},{relics:['ember']});note('d. the Berserker perk (level 5, 1 health of 100) on the same light blow and its fire: factor of the blow, factor of the fire',bzFire);
 const bzBleed=bz(q=>{q.fr(.1);P.x=q.ZX-160;hit('q');q.fr(6)},{w:[4,0]});note('d. the Berserker perk on thrown daggers and their bleeding: factor of the throw, factor of the bleeding',bzBleed);
 note('d. FACTORS measured with P.ltg 1 against P.ltg 0 (blows with 0 / with 1, damage 0 -> 1)',ROW.slice(0,22));note('d. FACTORS, continued',ROW.slice(22));
 {const direct=Object.keys(KIND).filter(k=>!/^fire|^bleeding/.test(k));note('d. kinds measured',direct.length);const direct2=direct,none=direct.filter(k=>KIND[k].x===null),wrong=direct.filter(k=>KIND[k].x!==null&&KIND[k].n0===KIND[k].n1&&!near(KIND[k].x,2,1e-6)),odd=direct.filter(k=>KIND[k].x!==null&&KIND[k].n0!==KIND[k].n1);
  rec('d. every kind of direct blow landed in this test ('+direct.length+' kinds)',!none.length,none);
  rec('d. every kind of direct blow that landed the same number of times with and without the boost is multiplied by exactly 2 at +100% (once, not twice, not left out)',!wrong.length&&direct.length-none.length-odd.length>=30,wrong.map(k=>[k,KIND[k]]).slice(0,6));
  rec('d. no kind landed a different number of blows with the boost than without (if this fails the factor of those kinds is not proven here: see the note)',!odd.length,odd.map(k=>[k,KIND[k]]).slice(0,6));
  rec('d. the blow that sets the fire is doubled',near(fire.x,2,1e-6),fire);
  /* decided (2026-12-31): the Grudge does what the Berserker perk does. Neither multiplies damage over time: both raise the blow that sets it, and leave the fire and the bleeding as they are */
  rec('d. like the Berserker perk, the boost does not multiply fire (Ember relic): the fire is 12 with the boost at 0 and at 100% (x1), the blow that sets it x2; the Berserker on the same: the blow x1.99, its fire x1',fire.xd!==null&&near(fire.xd,1,1e-6)&&near(fire.dot0,12,1e-6)&&near(fire.x,2,1e-6)&&bzFire.dot!==null&&near(bzFire.dot,1,1e-6)&&near(bzFire.blow,1.99,.01),{fire,berserkerOnTheSame:bzFire});
  rec('d. like the Berserker perk, the boost does not multiply bleeding (thrown daggers): the bleeding is the same with the boost at 0 and at 100% (x1), the throw that sets it x2; the Berserker on the same: the throw x1.99, its bleeding x1',bleed.xd!==null&&bleed.dot0>1&&near(bleed.xd,1,1e-6)&&near(bleed.x,2,1e-6)&&bzBleed.dot!==null&&near(bzBleed.dot,1,1e-6)&&near(bzBleed.blow,1.99,.01),{bleed,berserkerOnTheSame:bzBleed})}
 {/* two paths in hurtFoe leave before the hero's "situational" bonuses are multiplied in: a heavy blow that breaks a guard, and a blow on an elite's shield.
     Decided (2026-12-31): the Grudge is left out there exactly as the Berserker perk is. g: the boost; bz: the Berserker at level 5 with 1 health of 100 (x1.99 on a plain blow) */
  const set=(g,bzOn,w)=>{fresh({d:0,armor:g===null?[]:['lhelm'],perks:bzOn?['berserk']:[],pl:5,w:w||[0,1]});empty();const z=foe('zombie',P.x+46);z.hp=z.mh=1e9;if(g!==null)P.ltg=g;if(bzOn!==undefined)P.hp=1;P.crit=0;LOG=[];return z};
  const plain=(g,bzOn)=>{const z=set(g,bzOn,[2,0]);hurtFoe(z,10,'H');return LOG.slice()},gb=(g,bzOn)=>{const z=set(g,bzOn,[2,0]);z.guard=1;hurtFoe(z,10,'H');return LOG.slice()},es=(g,bzOn)=>{const z=set(g,bzOn);z.esh=100;hurtFoe(z,10,'L');return 100-z.esh};
  const p0=plain(0),p1=plain(1),pb0=plain(null,0),pb1=plain(null,1);
  rec('d. the measure is a real one: the same heavy blow of 10 on an enemy who does NOT guard is doubled by the boost at 100% and is x1.99 with the Berserker',p0.length===1&&p1.length===1&&near(p1[0]/p0[0],2,1e-6)&&pb0.length===1&&pb1.length===1&&near(pb1[0]/pb0[0],1.99,.01),{grudge:[p0,p1],berserker:[pb0,pb1]});
  const a=gb(0),b=gb(1),ab=gb(null,0),bb=gb(null,1);
  note('d. a heavy blow of 10 that breaks a guard: damage with the boost at 0 and at 100%; without and with the Berserker',[a,b,ab,bb]);
  rec('d. like the Berserker perk, the boost does not multiply the heavy blow that breaks a plain enemy\'s guard: 10 with the boost at 0 and at 100% (x1); the Berserker on the same: x1',a.length===1&&b.length===1&&near(b[0]/a[0],1,1e-6)&&ab.length===1&&bb.length===1&&near(bb[0]/ab[0],1,1e-6),{grudge:[a,b],berserker:[ab,bb]});
  const c=es(0),d=es(1),cb=es(null,0),db=es(null,1);
  note('d. a light blow of 10 on an elite\'s shield of 100: what the shield loses with the boost at 0 and at 100%; without and with the Berserker',[c,d,cb,db]);
  rec('d. like the Berserker perk, the boost does not wear an elite enemy\'s shield down faster: the shield loses the same with the boost at 0 and at 100% (x1); the Berserker on the same: x1',c>0&&near(d/c,1,1e-6)&&cb>0&&near(db/cb,1,1e-6),{grudge:[c,d],berserker:[cb,db]})}
 dmg=dmg0;

}
rec('no error',!errs().length,errs());
}catch(e){rec('THE TEST THREW',false,String(e&&e.stack||e).slice(0,900))}
{const out={steps:BH.steps,data:BH.data,errors:errs()};window.__noCamp=1;const p=document.createElement('pre');p.id='__t';p.textContent='B64['+btoa(unescape(encodeURIComponent(JSON.stringify(out))))+']';document.body.appendChild(p)}
})();
