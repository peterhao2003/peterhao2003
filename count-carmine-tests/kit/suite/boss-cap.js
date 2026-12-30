/* Against a boss (the Count, a mini boss, a sea boss) the hero's own bonuses stop counting once one use of a skill takes about 8% of the boss's whole
health, one weapon combo about 12%; and a use is never weaker than the same use without any bonus. The owner, 2026-12-29: "try to balance atks so that you don't kill boses too
easily", "make some abilites do a set amount of damage against bosses like a cap". Every skill (tapped and held) and all 56 combos are played with real
key presses on the Golem (Hard and Easy), the Count and the Hydra, each three times: the hero's bonuses switched off, on, off again. What a hero
without a bonus does must equal 2.12.0 to the hundredth (the table OLD was measured there with this test). Also checked: what the cap leaves alone
(somebody who is no boss, a plain heavy blow, a staggered boss's 1.6, the Debug tab's damage), a combo begun late, and hits that land after the skill
(the trident's bubbles), a vampire's Bat Swarm, the Storm perk's lightning, and a hero with every skill, boon, perk and relic. Fails on 2.12.0
(thirteen checks). (2.13.0) */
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
/* boss-cap: against a boss one use of a skill or of a weapon combo takes a set share of its health at most (2.13.0) */
const H=[131,40,162,67,100,140,73,209];   /* what each held skill does to one plain enemy: written out here, not read from the game */
/* the hero of every stage has every damage bonus (Strength 10, three Whetstones, Blood Pact, eight forge visits, Glass Cannon 5, the Hunter's Lens): each blow counts 15.95 times, on a boss
   20.73 times. PLAIN=1 switches his bonuses off for one use, so the two heroes strike the same boss from the same place one after the other */
let PLAIN=0;const stats0=stats;stats=function(){const r=stats0.apply(this,arguments);if(PLAIN&&P){P.mul=1;P.lens=0}return r};
const r2=x=>Math.round(x*100)/100,PAIRS=[];for(let a=0;a<8;a++)for(let b=0;b<8;b++)if(a!==b)PAIRS.push([a,b]);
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
function stage(t,d,o){o=o||{};PLAIN=0;fresh({d,w:[0,1],armor:[],perks:['glass'],pl:5,relics:['lens']});heldTip=1;cboTip=1;stag=0;dummy=null;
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
const calm=()=>{P.crit=0;P.hp=P.mh;eshots=[];zones=[];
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
/* how many times more the built hero's use took than the same use without the bonuses */
const seq=q=>Object.keys(q[1]).map(k=>q[1][k]);
const most=big=>big[3]>0?big[0]/big[3]:0;
const NEW={},BG={};
function all(tag,t,d,pairs){const mul=stage(t,d),n=NEW[tag]={mh:MH,mul:1,T:[],G:[],D:{}},g=BG[tag]={mh:MH,mul,T:[],G:[],D:{}};
 for(let w=0;w<8;w++)for(const k of ['T','G']){const q=both(k,w);n[k].push(q[0]);g[k].push(q[1])}for(const [a,b] of pairs){const q=both('D',a,b);n.D[a+''+b]=q[0];g.D[a+''+b]=q[1]}}
all('g2','golem',2,PAIRS);all('c2','count',2,SOME);all('h2','sea3',2,SOME);all('g0','golem',0,PAIRS);
const flat=o=>({T:o.T.map(q=>q[0]),G:o.G.map(q=>q[0]),D:Object.fromEntries(Object.entries(o.D).map(([k,q])=>[k,q[0]]))});
if(!OLD)note('OLD',{g2:flat(NEW.g2),c2:flat(NEW.c2),h2:flat(NEW.h2)});
rec('the stages are right: the Golem has 7,200 on Hard and 1,100 on Easy, the Count 22,320, the Hydra 16,200; the hero without a bonus counts once, the built one 15.95 times',
 NEW.g2.mh===7200&&NEW.g0.mh===1100&&NEW.c2.mh===22320&&NEW.h2.mh===16200&&Math.abs(BG.g2.mul-15.95)<.01&&Math.abs(BG.h2.mul-15.95)<.01,[NEW.g2.mh,NEW.g0.mh,NEW.c2.mh,NEW.h2.mh,BG.g2.mul]);
{const bad=[];if(OLD)for(const s of ['g2','c2','h2']){const n=flat(NEW[s]),o=OLD[s];for(let w=0;w<8;w++){if(Math.abs(n.T[w]-o.T[w])>.011)bad.push([s,'T',w,n.T[w],o.T[w]]);if(Math.abs(n.G[w]-o.G[w])>.011)bad.push([s,'G',w,n.G[w],o.G[w]])}
  for(const k in o.D)if(Math.abs(n.D[k]-o.D[k])>.011)bad.push([s,k,n.D[k],o.D[k]])}
 rec('a hero without a bonus does to the Golem, the Count and the Hydra exactly what he did in 2.12.0: 24 tapped skills, 24 held ones, 72 combos',!!OLD&&!bad.length&&Object.keys(OLD.g2.D).length===56,OLD?bad.slice(0,8):'no table yet')}
/* M: how many times the hero's own bonuses may count for a use against this boss */
const Mh=(mh,w)=>Math.max(1,.08*mh/H[w]),Md=(mh,a,b)=>Math.max(1,.12*mh/(1.35*(H[a]+H[b])*(a+b===13&&a*b===42?.7:1)));
{const bad=[],sh=[];let full=0,odd=0;for(const s of ['g2','c2','h2']){const n=NEW[s],g=BG[s];for(let w=0;w<8;w++)for(const k of ['T','G']){const q=g[k][w],m=most(q),M=Math.min(Mh(n.mh,w),s==='h2'?15.947:20.731);if(q[3]!==q[4])odd++;
   if(m>M*1.002||!(m>=1))bad.push([s,k,w,r2(m),r2(M),q[3],q[4]]);if(m>M*.998)full++;if(k==='G')sh.push(r2(q[0]/n.mh*100))}}
 rec('the built hero\'s skills against the Golem, the Count and the Hydra on Hard: a tapped or held skill never takes more than M times what the hero without a bonus takes with it, M being 8% of the boss\'s health over the skill\'s plain worth (48 uses; late arrows, crescents, ground waves, cracks and the trident\'s shield are in them), and at least 44 of them take exactly M times (M is never more than his bonuses: 20.73 on land, 15.95 at sea)',!bad.length&&full>=44&&odd<=8,{full,odd,bad:bad.slice(0,8)});
 {const ax=[sh[2],sh[10],sh[18]],rp=[sh[5],sh[13],sh[21]],rest=sh.filter((x,i)=>i%8!==2&&i%8!==5);
  rec('so a held skill takes 8% of the boss; the rapier\'s 9.1% (on a boss that stands still its crescents land better than its table says) and the axe\'s up to 12% (its own slam staggers the boss, and that 1.6 is the fight\'s, not the hero\'s)',
   Math.max(...rest)<8.05&&Math.max(...rest)>7.95&&Math.max(...rp)<9.3&&Math.max(...ax)<12.5,{rest:Math.max(...rest),rapier:rp,axe:ax})}
 note('held skills of the built hero, % of the boss: Golem, Count, Hydra',sh)}
{const g=BG.g2,n=NEW.g2,sh=PAIRS.map(([a,b])=>g.D[a+''+b][0]/n.mh*100),was=PAIRS.map(([a,b])=>n.D[a+''+b][0]*20.73/n.mh*100);
 rec('all 56 combos of the built hero take between 11.5% and 14% of the Hard Golem (without the cap: 44% to 161%)',sh.length===56&&Math.min(...sh)>11.5&&Math.max(...sh)<14,{least:r2(Math.min(...sh)),most:r2(Math.max(...sh)),without:[Math.round(Math.min(...was)),Math.round(Math.max(...was))]});
 const bad=[];for(const [a,b] of PAIRS){const m=most(g.D[a+''+b]);if(m>Math.max(Md(n.mh,a,b),Mh(n.mh,a))*1.002||!(m>=1))bad.push([a,b,r2(m)])}rec('and none of them takes more times the plain combo than its share allows',!bad.length,bad.slice(0,8))}
{const out={};for(const s of ['c2','h2']){const g=BG[s],n=NEW[s];out[s]=SOME.map(([a,b])=>r2(g.D[a+''+b][0]/n.mh*100))}
 rec('against the Count a combo of the built hero takes 12% to 14%; against the Hydra 12%, and up to 20% with the trident first, whose tide bonus in the water is the fight\'s and not the hero\'s',
  Math.min(...out.c2)>11.5&&Math.max(...out.c2)<14&&Math.min(...out.h2)>11.5&&Math.max(...out.h2)<20.5&&out.h2.filter(x=>x>12.6).length<=2,out)}
{const g=BG.g0,n=NEW.g0,bad=[];for(const [a,b] of PAIRS){const q=g.D[a+''+b],x=q[0];if(x<q[4]-.011||x>q[3]+.08*n.mh+.011)bad.push([a,b,x,q[4],q[3]])}
 const same=PAIRS.filter(([a,b])=>{const q=g.D[a+''+b];return Math.abs(q[0]-q[3])<.011||Math.abs(q[0]-q[4])<.011}).length;
 rec('on Easy a plain combo is already more than 12% of the Golem: there the built hero\'s combo is never less than the plain one, and at most the tapped beginning\'s 8% more (56 combos)',!bad.length&&same>=40,{same,bad:bad.slice(0,6)})}
/* ---------- what the cap leaves alone ---------- */
{stage('zombie',2);const x=both('G',4),y=both('D',2,7),n=[x[1][3],y[1][3]],g=[x[1][0],y[1][0]],q=g.map((v,i)=>v/n[i]);
 rec('somebody who is not a boss, with the Golem\'s size of health: the built hero\'s held skill and combo count in full, 15.95 times',n[0]>50&&q.every(x=>Math.abs(x-15.947)<.02),{plain:n,built:g,times:q.map(r2)})}
{stage('golem',2);const hx=HX,vb0=vortexBurst;let vb=0;vortexBurst=function(){vb++;return vb0.apply(this,arguments)};SAVE.race='vampire';HX=X0-30;
 const [n,g]=both('G',5);vortexBurst=vb0;SAVE.race='human';HX=hx;stats();P.crit=0;const m=most(g),M=Mh(7200,5);note('bat swarm on the Hard Golem: plain, built, times, share %',[n[0],g[0],r2(m),r2(g[0]/MH*100)]);
 rec('a vampire\'s Bat Swarm, which he gets for the rapier\'s held skill, is held back by the rapier\'s measure: the sweep and its burst count M times the plain ones (3 uses, each ended in the burst)',vb===3&&!P.vamp&&n[0]>60&&m<=M*1.002&&m>M*.9&&g[0]<.0805*MH,{bursts:vb,plain:n[0],built:g[0],m:r2(m),M:r2(M),share:r2(g[0]/MH*100)})}
{stage('golem',2);const [n,g]=both('R',0);
 rec('a plain heavy blow right after a held skill is not held back: 20.73 times the plain one',n[2]>5&&Math.abs(g[2]/n[2]-20.73)<.03,{plain:n[2],built:g[2],times:r2(g[2]/n[2])})}
{const a=use('G',4)[0];stag=1;const b=use('G',4)[0];stag=0;
 rec('a staggered boss still takes 1.6 times as much from the same held skill',a>100&&Math.abs(b/a-1.6)<.02,{open:a,staggered:b,times:r2(b/a)})}
{const a=use('G',4)[0];DBX.dm=200;const b=use('G',4)[0];DBX.dm=0;
 rec('while the Debug tab sets the damage nothing is held back: twice the damage is twice the full 20.73 times',Math.abs(b/(100*20.7312*2)-1)<.01&&a<b/6,{capped:a,debug:b})}
{const l=use('L',0,1),sh=l[0]/MH*100;
 rec('a combo begun late, after 1.5 s of the held skill: the skill\'s part comes off the combo\'s share, together 12% of the Golem',l[0]>0&&sh>11.5&&sh<12.6,{took:l[0],share:r2(sh)})}
{stage('sea1',2);const [n,g]=both('T',6),m=most(g);
 rec('the trident\'s tapped skill in the water puts the crab in bubbles that hurt for 3 s after the skill: every one of those hurts is held back too',n[0]>10&&seq(g).length>=5&&seq(g).length===seq(n).length&&m<=Mh(10800,6)*1.002&&m>Mh(10800,6)*.98,{plain:n[0],built:g[0],most:r2(m),M:r2(Mh(10800,6))})}
/* the Storm perk: every fourth hit sets off lightning, a hit of its own a moment later. Set off by a blow of a use it belongs to the use, also when it lands after the skill
   (the rapier's crescents are still in the air then), and counts once: 39 at level 5, without the hero's multipliers */
{stage('golem',2);SAVE.perks=[...new Set(SAVE.perks.concat(['storm']))];SAVE.pl.storm=5;SAVE.pe=['glass','storm'];P.pk=['glass','storm'];stats();P.crit=0;
 const zp0=zap;let zc=0;zap=function(){zc++;return zp0.apply(this,arguments)};const out=[],bad=[];
 for(const w of [5,0,4]){PLAIN=1;P.hc=0;const n=use('G',w);PLAIN=0;P.hc=0;zc=0;const g=use('G',w),z=zc;PLAIN=1;P.hc=0;const n2=use('G',w);PLAIN=0;
  const nm=Math.max(n[0],n2[0]),M=Mh(7200,w),top=M*(nm-39*z)+39*z;out.push([w,nm,g[0],z,r2(top),r2(g[0]/MH*100)]);if(!(z>=1)||g[0]>top*1.002+.02||g[0]<nm||g[0]>.125*MH)bad.push([w,nm,g[0],z,r2(top)])}
 zap=zp0;note('storm perk: weapon, plain, built, bolts, the most allowed, share %',out);
 rec('the Storm perk\'s lightning, set off by a blow of a skill, belongs to the skill: the rapier\'s, the sword\'s and the daggers\' held skill take M times their own hits and each bolt once, the bolts of late crescents too',P.stm===5&&!bad.length,{stm:P.stm,bad,out})}
/* a hero with EVERYTHING a run can give: all six skills at 10, every boon at its highest level, Glass Cannon and one more perk at 5, as many relics as he may wear, every
   forge visit, Lucky's crits. Every perk beside Glass Cannon and every relic in turn. What is above 8% and 12% here is the fight's or burns on: the axe's own slam breaks the
   guard (1.6), and fire (the Hot Iron boon after an axe, trident or storm skill, the Ember relic after any hit) burns 4 a second times his bonuses for 3 to 6 s more, like
   after a plain heavy blow: up to 5.7% of the Golem. WHOEVER ADDS A BOON, PERK OR RELIC THAT HITS: if this fails, a new kind of hit goes past capCut (see the notes). */
{const RK=Object.keys(RL),PKS=Object.keys(PK).filter(k=>k!=='glass'),CAP=Math.max(1,typeof relCap==='function'?relCap():2),OUT=[];
 const n=Math.max(PKS.length,Math.ceil(RK.length/CAP));let wG=0,wD=0,lG=1e9,lD=1e9;
 for(let L=0;L<n;L++){const pk=['glass',PKS[L%PKS.length]],rl=[];for(let j=0;j<CAP;j++)rl.push(RK[(L*CAP+j)%RK.length]);
  stage('golem',2);for(const s of SK)P.sk[s.k]=10;for(const q in BOONS)P.bo[q]=BOONS[q].max;
  SAVE.perks=[...new Set(SAVE.perks.concat(pk))];for(const k of pk)SAVE.pl[k]=5;SAVE.pe=pk.slice();P.pk=pk.slice();SAVE.relics=[...new Set(SAVE.relics.concat(rl))];SAVE.eq=rl.slice();P.eq=rl.slice();
  stats();const cr=P.crit;Object.defineProperty(P,'crit',{get(){return cr},set(v){},configurable:true});   /* prep sets crit to 0: here Lucky keeps its crits */
  const row={perks:pk.join('+'),relics:P.eq.join('+'),mul:r2(P.mul),crit:r2(cr),G:[],D:[]};
  for(let w=0;w<8;w++){tg[0].hp=1e9;use('G',w);row.G.push(r2((1e9-tg[0].hp)/MH*100))}
  for(const [a,b] of [[0,2],[2,0],[4,5],[6,1],[7,0],[3,4],[5,7],[1,6]]){tg[0].hp=1e9;use('D',a,b);row.D.push(r2((1e9-tg[0].hp)/MH*100))}
  wG=Math.max(wG,...row.G);wD=Math.max(wD,...row.D);lG=Math.min(lG,...row.G);lD=Math.min(lD,...row.D);OUT.push(row)}
 note('a hero with everything, % of the Hard Golem lost per held skill (8 weapons) and per combo (8 pairs), by loadout',OUT);
 rec('a hero with every skill, boon, perk and relic (each perk and relic in turn, crits on): no held skill takes more than 18.5% of the Hard Golem and no combo more than 19.5%, fire that burns on included (without the cap: several times its health)',
  OUT.length>=7&&wG<18.5&&wD<19.5&&lG>5&&lD>11.5,{loadouts:OUT.length,mostHeld:wG,mostCombo:wD,leastHeld:lG,leastCombo:lD})}
rec('no error',!errs().length,errs());
}catch(e){rec('THE TEST THREW',false,String(e&&e.stack||e).slice(0,900))}
{const out={steps:BH.steps,data:BH.data,errors:errs()};window.__noCamp=1;const p=document.createElement('pre');p.id='__t';p.textContent='B64['+btoa(unescape(encodeURIComponent(JSON.stringify(out))))+']';document.body.appendChild(p)}
})();
