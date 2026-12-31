/* leather armor, rules 5 of 11 (release 2.18.0): the limit on what one skill or combo may take from a boss holds for a hero in the full leather set at stage 4 with the Grudge at +100%: use for use the same share of the boss as for a hero without leather (the Hard Golem and the Hard Count); a plain enemy is not held back. */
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

 /* ===== d (boss). one use of a skill or of a combo against a boss takes no more than the cap allows, also with P.ltg 1 and all four pieces at stage 4.
    The stage and the uses are those of the suite test boss-cap.js (copied; the hero there has Strength 10, three Whetstones, Blood Pact, eight forge visits, Glass Cannon 5 and the
    Hunter's Lens: each blow 15.95 times, 20.73 on a boss). LARM, LAL, LG: the leather he wears on top, its stages, the boost held at every frame ===== */
 let LARM=[],LAL=null,LG=0;const __t5=performance.now();let __f5=0;const frame5=frame;frame=function(){__f5++;return frame5.apply(this,arguments)};
 const H=[131,40,162,67,100,140,73,209];   /* what each held skill does to one plain enemy (boss-cap.js) */
let PLAIN=0;const stats0=stats;stats=function(){const r=stats0.apply(this,arguments);if(PLAIN&&P){P.mul=1;P.lens=0}return r};
const PAIRS=[];for(let a=0;a<8;a++)for(let b=0;b<8;b++)if(a!==b)PAIRS.push([a,b]);
const SOME=[[0,1],[2,7],[7,2],[3,4],[4,5],[5,0],[6,1],[1,6]];   /* eight combos, every weapon first once */
/* OLD: what a hero WITHOUT any bonus did in 2.12.0, measured there with this very test (it writes the table as a note when OLD is null). g2: the Golem on Hard, c2: the Count on Hard,
   h2: the Hydra on Hard. T: a tapped skill, G: a skill held to its end, then the combos by their two weapons */
const OLD={
 g2:{T:[14,16,59.6,8.4,25,40,35,34],G:[131,40,238.64,46.9,100,160,73,199.6],D:{"10":246.85,"12":288.7,"13":160.45,"14":205,"15":259,"16":168.55,"17":352.15,"20":534.26,"21":386.84,"23":430.58,"24":484.04,"25":548.84,"26":440.3,"27":560.45,"30":275.7,"31":152.85,"32":317.55,"34":233.85,"35":287.85,"36":197.4,"37":381,"40":336.85,"41":214,"42":378.7,"43":250.45,"45":349,"46":258.55,"47":442.15,"50":405.85,"51":283,"52":447.7,"53":319.45,"54":364,"56":327.55,"57":511.15,"60":280.4,"61":157.55,"62":322.25,"63":194,"64":238.55,"65":292.55,"67":271.49,"70":493,"71":370.15,"72":534.85,"73":406.6,"74":451.15,"75":505.15,"76":300.49,"01":244.85,"02":409.55,"03":281.3,"04":325.85,"05":379.85,"06":289.4,"07":473}},
 c2:{T:[14,16,59.6,12,25,40,35,34],G:[131,40,238.64,67,100,160,73,199.6],D:{"16":168.55,"27":560.45,"34":237.45,"45":349,"50":405.85,"61":157.55,"72":534.85,"01":244.85}},
 h2:{T:[14,16,46,7.2,25,40,7.5,34],G:[131,16,149.9,40.2,100,130,62.5,158],D:{"16":168.55,"27":546.85,"34":232.65,"45":349,"50":405.85,"61":251.2,"72":534.85,"01":244.85}}};
rec('the build has the cap: a held skill 8% and a weapon combo 12% of a boss\'s whole health',typeof capCut==='function'&&typeof CAPD==='number'&&CAPD===.12&&CAPH===.08,typeof CAPD==='number'?[CAPD,CAPH]:'no cap');
/* ---------- the stage: a boss that stands still, with its real size (mh) but so much health left that no phase starts ---------- */
let bs,tg,kind,X0,HX,HY,MH,stag=0,dummy=null;
function stage(t,d,o){o=o||{};PLAIN=0;fresh({d,w:[0,1],armor:LARM.slice(),perks:['glass'],pl:5,relics:['lens'],save(){if(LAL)SAVE.al=Object.assign({},LAL)}});heldTip=1;cboTip=1;stag=0;dummy=null;
 kind=t==='count'?'B':t.startsWith('sea')?'S':t==='zombie'?'Z':'M';
 if(kind==='M'){bs=mini(t);tg=[bs]}else if(kind==='B'){bs=castle();tg=[bs]}else if(kind==='Z'){empty();bs=dummy=foe('zombie',500);bs.mh=o.mh||7200;bs.ng=99;tg=[bs]}else{bs=sea(+t[3]);frames(.3);tg=bs.tg}
 P.sk.mig=10;P.bo=P.bo||{};P.bo.might=3;P.bo.cblood=1;P.en=P.en||{};for(let w=0;w<8;w++)P.en[w]=8;stats();P.crit=0;
 MH=tg.reduce((s,q)=>s+q.mh,0);for(const q of tg)q.hp=1e9;
 if(kind==='S'){gs.oqT=Infinity;if(bs.key==='hydra'){P.x=1300;P.y=G;frames(6,()=>{P.hp=P.mh;gs.oqW=[];eshots=[];zones=[];P.x=1300;P.hurt=1})}
  bs.def.ai=()=>{};   /* the test's own freeze: the beast's thinking does not run from here on (the game file is untouched) */
  const h=bs.key==='hydra'?bs.st.hd.find(q=>q.m===1).o:tg[0];if(bs.key!=='hydra'){h.oqx=h.x=500;h.oqy=h.y=G-34}
  X0=h.x;HX=h.x-(h.oqr||30)-30;HY=bs.key==='hydra'?h.y+30:G}
 else{X0=kind==='B'?450:500;HX=X0-60;HY=G}
 return P.mul}
/* the same use three times: without the bonuses, with them, without them again. Now and then one hit more or fewer lands (a crescent passes a boss that has just moved its arm, the
   trident's shield touches another part of the Hydra), so the built hero's use is measured against the larger of the two plain ones */
const both=(k,a,b)=>{PLAIN=1;const n=use(k,a,b);PLAIN=0;const g=use(k,a,b);PLAIN=1;const n2=use(k,a,b);PLAIN=0;g[3]=Math.max(n[0],n2[0]);g[4]=Math.min(n[0],n2[0]);return[n,g]};
const calm=()=>{if(P.ltc)P.ltg=PLAIN?0:LG;P.crit=0;P.hp=P.mh;eshots=[];zones=[];
 if(kind==='M'||kind==='Z'){if(stag){bs.s='stagger';bs.tm=9}else if(bs.s!=='stagger'&&bs.s!=='roar'){bs.tm=9;bs.s='idle'}bs.run=null;bs.x=X0;bs.inv=0;bs.guard=0;bs.ng=99}
 else if(kind==='S'){gs.oqW=[];gs.oqT=Infinity;P.oqHid=0}
 else{if(B.s!=='stagger'&&B.s!=='trans'&&B.s!=='dying'){B.s='idle';B.t=9}B.x=X0;B.y=B.base=G-34;B.guard=0;B.ng=99}};
const place=()=>{P.x=HX;P.y=HY;P.on=true;P.vy=0;P.f=1};
const prep=(a,b)=>{up('g');keysUp();SAVE.wl=[a,b];P.w=a;stats();P.crit=0;P.dg=2;P.srX=null;P.srGs=gs;P.trO=null;P.trW=0;P.cds=P.cds.map(()=>0);P.cdt=P.cdt.map(()=>0);if(typeof bqFill==='function')bqFill();
 P.acd=0;P.kt=0;P.ktk=0;P.trQ=0;P.srQ=0;P.dcd=0;P.st=P.ms;P.sk0='';P.hk=0;P.act='';P.hurt=0;P.stun=0;knives=[];pw=[];if(kind==='M'||kind==='Z'){bs.s='idle';bs.tm=9}if(kind==='B'&&B.s==='stagger'){B.s='idle';B.t=9}
 for(const q of tg){q.bl=0;q.bn=0;q.trZ=null;q.trB=0}if(bs)bs.trB=0;P.trAt=0;P.trA=0;place();calm();noDraw(1);frames(.15,calm)};
/* one use. k: 'T' the skill tapped, 'G' held to its end (the hero kept in his place), 'D' the combo of a and b, 'L' the combo begun late (1.5 s into the held skill),
   'R' a skill held to its end and a plain heavy blow right after. Gives [all it took, what each moment took {time: amount}, what the heavy blow took] */
function use(k,a,b){prep(a,b===undefined?(a?0:1):b);const d0=ST.dealt,tl={};let t=0,last=ST.dealt,extra=0;
 const fr=(sec,each)=>frames(sec,()=>{calm();const r=each&&each();if(ST.dealt>last+1e-9){tl[r2(t)]=r2(ST.dealt-last);last=ST.dealt}t+=1/60;return r});
 if(k==='T'){hit('g',2/60);t+=2/60;let e=-1;fr(6,()=>{if(e<0&&!P.sk0){e=t;return true}});fr(4)}
 else if(k==='G'||k==='R'){down('g');let e=-1;fr(9,()=>{P.x=HX;P.f=1;if(t>.1&&!P.sk0){e=t;return true}});up('g');
  if(k==='R'){fr(.3);const d1=ST.dealt;hit('r');t+=1/60;fr(1.2);extra=ST.dealt-d1}else fr(4)}
 else{down('g');if(k==='L'){fr(4,()=>{P.x=HX;P.f=1;return !!P.hk});fr(1.5,()=>{P.x=HX;P.f=1})}else fr(1/60);down('2');let s=-1;fr(4,()=>{if(P.sk0==='cbo'){s=t;return true}});up('2');
  if(s<0){up('g');return[-1,tl,0]}fr(7,()=>P.sk0!=='cbo');up('g');fr(2.5)}
 noDraw(0);return[r2(ST.dealt-d0),tl,r2(extra)]}

 const most=q=>q[3]>0?q[0]/q[3]:0,Mh=(mh,w)=>Math.max(1,.08*mh/H[w]),Md=(mh,a,b)=>Math.max(1,.12*mh/(1.35*(H[a]+H[b])*(a+b===13&&a*b===42?.7:1)));
 const run=(t)=>{const mul=stage(t,2),o={mul,mh:MH,ltg:P.ltg,ltn:P.ltn,hmh:P.mh,G:[],T:[],D:[]};for(let w=0;w<8;w++){o.G.push(both('G',w)[1]);if(t==='golem')o.T.push(both('T',w)[1])}if(t==='golem')for(const [a,b] of SOME)o.D.push(both('D',a,b)[1]);return o};
 LARM=[];LAL=null;LG=0;const A=run('golem');
 LARM=LT4;LAL={lhelm:3,lchest:3,llegs:3,lboots:3};LG=1;const Bg=run('golem');
 const pc=(o,k)=>o[k].map(q=>r2(q[0]/o.mh*100));
 note('d. the Hard Golem (7200): the built hero without leather: multiplier, % of the boss per held skill (8 weapons), per tapped skill, per combo (8 pairs)',{mul:r2(A.mul),G:pc(A,'G'),T:pc(A,'T'),D:pc(A,'D')});
 note('d. the same hero in all four leather pieces at stage 4 with the boost held at +100%: multiplier (x2 more from the boost), his health, the same uses',{mul:r2(Bg.mul),ltg:LG,health:Bg.hmh,G:pc(Bg,'G'),T:pc(Bg,'T'),D:pc(Bg,'D')});
 rec('d. the stage: the Golem has 7200 on Hard; the built hero counts 15.95 times, in full leather at stage 4 15.95 x 1.496 = 23.86 times (and twice that with the boost)',A.mh===7200&&Math.abs(A.mul-15.947)<.01&&Math.abs(Bg.mul-15.947*1.496)<.02&&Bg.ltn===4,[A.mh,A.mul,Bg.mul,Bg.ltn]);
 {const bad=[],sh=pc(Bg,'G');for(let w=0;w<8;w++)for(const k of ['G','T']){const q=Bg[k][w],m=most(q),M=Math.min(Mh(7200,w),20.731*1.496*2);if(m>M*1.002||!(m>=1))bad.push([k,w,r2(m),r2(M),q[3],q[4]])}
  rec('d. leather at stage 4 and the boost at +100% on the Hard Golem: no tapped or held skill takes more than M times the same use of a hero without bonuses (M = 8% of 7200 over the skill\'s plain worth): 16 uses',!bad.length,bad);
  const rest=sh.filter((x,i)=>i!==2&&i!==5);
  rec('d. so a held skill still takes 8% of the Golem (the rapier up to 9.3%, the axe up to 12.5%, as without leather)',Math.max(...rest)<8.05&&Math.max(...rest)>7.9&&sh[5]<9.3&&sh[2]<12.5,sh);
  const a=pc(A,'G'),worse=sh.map((x,i)=>r2(x-a[i]));rec('d. and no held skill takes more of the Golem than the same hero\'s without leather and boost (within 0.1% of its health)',worse.every(x=>x<=.1),{with:sh,without:a})}
 {const bad=[],sh=pc(Bg,'D'),a=pc(A,'D');SOME.forEach(([x,y],i)=>{const m=most(Bg.D[i]);if(m>Math.max(Md(7200,x,y),Mh(7200,x))*1.002||!(m>=1))bad.push([x,y,r2(m)])});
  rec('d. the eight combos with leather and boost: none takes more times the plain combo than its 12% share allows; each takes between 11.5% and 14% of the Golem, and not more than without leather (within 0.1%)',!bad.length&&Math.min(...sh)>11.5&&Math.max(...sh)<14&&sh.every((x,i)=>x<=a[i]+.1),{bad,with:sh,without:a})}
 {/* the Count */
  const C=run('count'),sh=pc(C,'G'),rest=sh.filter((x,i)=>i!==2&&i!==5);note('d. the Count on Hard (22320), leather stage 4, boost +100%: % per held skill',sh);
  rec('d. against the Count on Hard the eight held skills take 8% (rapier up to 9.3%, axe up to 12.5%)',C.mh===22320&&Math.max(...rest)<8.05&&sh[5]<9.3&&sh[2]<12.5&&Math.min(...sh)>3,sh)}
 {/* somebody who is not a boss, with the Golem's health: nothing is held back, the leather and the boost count in full */
  stage('zombie',2);const x=both('G',4),y=both('D',2,7),q=[x[1][0]/x[1][3],y[1][0]/y[1][3]];
  rec('d. an enemy that is no boss (a zombie with 7200 health): the held skill of the daggers and a combo count 15.947 x 1.496 x 2 = 47.71 times the plain ones: the leather\'s damage and the boost in full',q.every(v=>Math.abs(v-47.713)<.06),{times:q.map(r2),plain:[x[1][3],y[1][3]]})}
 {/* a plain heavy blow right after a held skill is not held back: 20.73 x 1.496 x 2 */
  stage('golem',2);const [n,g]=both('R',0);rec('d. a plain heavy blow right after a held skill is no use of a skill: 20.731 x 1.496 x 2 = 62.03 times the plain one',n[2]>5&&Math.abs(g[2]/n[2]-62.03)<.1,{plain:n[2],built:g[2],times:r2(g[2]/n[2])})}
 stats=stats0;frame=frame5;note('d. this file: frames of the game played, seconds of computing',[__f5,r2((performance.now()-__t5)/1000)]);

}
rec('no error',!errs().length,errs());
}catch(e){rec('THE TEST THREW',false,String(e&&e.stack||e).slice(0,900))}
{const out={steps:BH.steps,data:BH.data,errors:errs()};window.__noCamp=1;const p=document.createElement('pre');p.id='__t';p.textContent='B64['+btoa(unescape(encodeURIComponent(JSON.stringify(out))))+']';document.body.appendChild(p)}
})();
