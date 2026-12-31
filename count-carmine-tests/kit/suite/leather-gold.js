/* leather-gold (2.18.0): the Grasshopper Boots (jump 1.12 times as hard) must not be the easy way out of a golden attack. The owner, 2026-12-28:
"also make it so that parries atck is hard to dodge by jumping". fix_gold2 (gj1 to gj6) lets goldUp, goldHome, goldPre, goldFly and goldBend follow a hero in the boots.
Nine fixed cells of the jump tables (jump timings every 0.05 s from the golden sign to the blow, counted: the timings that get clear): for a hero without leather the
live game's own numbers (2.17.1); for a hero in the boots at most 2 away from his. Then every golden attack of the six mini bosses and of the Count is parried by a block
pressed 0.10 s before its first blow, standing, with and without the boots; and the boots hero in a double jump parries the attacks that fix_gold2 changes.
Fails on a leather build without fix_gold2 (the nine "boots:" cells, by name). The robots are helper h2's core (S/t71/g7/core2.inc), copied in. Runs about 5 s. */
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
const PART='',DS=[0,2],HS='AB'.split('');
const SKIP=[];
/* ===== testC core (copied in front of jumps.js, human.js, dash.js, lock.js by make.py; edit core.inc, then run make.py) =====
   One trial = a new game (fresh), one enemy, one golden move started by hand, a robot hero with REAL keys, the whole loop at 120 pictures a second (no painting).
   What happens is read from the game's own functions, wrapped here (nothing in the game is changed):
     sw4T('p')            a golden sign comes up (its sound)                 -> cue 'sign'
     foeHit(.., {par:1})  a golden blow of a body arrives; its result 0/1/2  -> arrival 'm'
     a shot with .par     a golden shot: seen first -> cue 'shot', turns back -> cue 'back'; tbShot(a) says it has reached the hero -> arrival 's'
     parryFx              a parry;   hurtP: a loss (the hero never dies here: his health is put back, the loss is written down)
     B.sd flips           the swarm turns round at the wall                  -> cue 'turn'
   The Count's quick thrusts of phase 3 warn for a random time (rnd is the browser's own dice and cannot be seeded): wind() is thrown 61 times here
   and the SHORTEST (WMODE 'short', the default) or LONGEST ('long') warning is kept (and remembered, so the trials of a run agree to about 0.002 s). */
noDraw(1);
const HZ=120,DTF=1/HZ,PRE=.2,KEYS='adwcf';
const r3=v=>Math.round(v*1000)/1000,f2=v=>v==null?'?':(Math.round(v*100)/100).toFixed(2).replace(/^(-?)0\./,'$1.');
const has=n=>{try{return(0,eval)('typeof '+n)!=='undefined'}catch(e){return false}};
const MISSING=['P','G','WW','eshots','zones','enemies','foeHit','hurtP','parryFx','pwin','wind','bossStart','maStart','MV','MB','MINI','frame','sw4T'].filter(n=>!has(n));
if(MISSING.length)note('! names this build does not have (rows that need them say so)',MISSING.join(' '));
const L={arr:[],cue:[],loss:[],shots:new Map(),nshot:0,lastM:null,bs:undefined,bsd:undefined,bad:''};
let NOW=0,INF=0,GHOSTN=0,WMODE='short',CUR=null,TB0=null;
const pst=()=>({hurt:r3(P.hurt),blk:P.blk?1:0,bt:r3(P.bt),pcd:r3(Math.max(0,P.pcd||0)),pok:P.pok?1:0});
const near=(rx,ry)=>{let b=null,bd=1e9;for(const a of eshots)if(a.par){const dx=Math.abs(a.x-P.x),dy=Math.abs(a.y-(P.y-26));if(dx<rx&&dy<ry&&dx<bd){bd=dx;b=a}}return b};
const newArr=o=>{const a=Object.assign({n:L.arr.length,t:null,r:null,st:null},o);L.arr.push(a);return a};
const shotQ=a=>{let q=L.shots.get(a);if(!q){q={idx:L.nshot++,ph:a.back?1:0,arr:{}};L.shots.set(a,q);L.cue.push({t:NOW,k:'shot',idx:q.idx,ph:q.ph})}return q};
const shotArr=a=>{const q=shotQ(a),ph=a.back?1:0;if(!q.arr[ph])q.arr[ph]=newArr({k:'s',idx:q.idx,ph});return q.arr[ph]};
if(has('foeHit')){const f0=foeHit;foeHit=function(o,dm,cost,reach,opt){if(!(opt&&opt.par))return f0.apply(this,arguments);
  let a=L.lastM;const rep=a&&a.src===o&&NOW-a.tl<.1&&a.r===0;if(!rep)a=L.lastM=newArr({k:'m',src:o,t:NOW,st:pst()});a.tl=NOW;   /* one blow may ask several pictures in a row while it does no harm */
  if(a.n<GHOSTN){a.r=0;a.g=1;return 0}
  const st=pst();INF++;let r;try{r=f0.apply(this,arguments)}finally{INF--}if(r&&rep){a.t=NOW;a.st=st}a.r=r;return r}}
if(has('hurtP')){const h0=hurtP;hurtP=function(d,pc,iv){if(GHOSTN>0&&iv===.4&&!d)return;   /* a ghost run asks only about the timing: touching the enemy does nothing there (it would leave the hero untouchable for 0.4 s) */
  const b=P.hp,st=pst();P.hp=1e9;let x=0;try{h0.apply(this,arguments)}finally{x=1e9-P.hp;P.hp=b}
  if(x>1e-6){let k='o',ob=null;if(INF>0)k='m';else if(iv===.4&&!d)k='t';else if((ob=CUR||(TB0?null:near(46,64))))k='s';L.loss.push({t:r3(NOW),k});
   if(k==='s'){const a=shotArr(ob);if(a.r==null||a.r===0){a.r=1;a.t=NOW;a.st=st}}}}}
if(has('parryFx')){const p0=parryFx;parryFx=function(x,y){if(INF<=0){const ob=CUR||(TB0?null:near(46,64));if(ob){const a=shotArr(ob);a.r=2;a.t=NOW;a.st=pst()}}return p0.apply(this,arguments)}}
/* tbShot(a): the game's own question "does this shot meet the hero's body now?" (it is not asked while he cannot be hurt: watch() asks then) */
if(has('tbShot')){TB0=tbShot;tbShot=function(a){const r=TB0.apply(this,arguments);if(r&&a&&a.par){const ar=shotArr(a);if(ar.n<GHOSTN){if(ar.r==null){ar.r=0;ar.g=1;ar.t=NOW;ar.st=pst()}return false}CUR=a}return r}}
if(has('sw4T')){const s0=sw4T;sw4T=function(c,x){if(c==='p'){const q=L.cue[L.cue.length-1];if(!(q&&q.k==='sign'&&q.t===NOW))L.cue.push({t:NOW,k:'sign'})}return s0.apply(this,arguments)}}
const WEXT={};   /* the shortest and longest warning seen so far, by phase, kind of thrust and difficulty: after the first throws every trial gets the same one */
if(has('wind')){const w0=wind;wind=function(){w0();if(WMODE){const k=WMODE+B.ph+B.kind+(has('DIFF')?DIFF:''),pick=WMODE==='short'?Math.min:Math.max;const c0=eshots.length+'/'+zones.length+'/'+(has('timers')?timers.length:0)+'/'+enemies.length;let b=WEXT[k]===undefined?B.t:pick(WEXT[k],B.t);for(let i=0;i<60;i++){w0();b=pick(b,B.t)}B.t=WEXT[k]=b;
  if(c0!==eshots.length+'/'+zones.length+'/'+(has('timers')?timers.length:0)+'/'+enemies.length&&!WEXT.bad){WEXT.bad=1;note('! wind() now makes shots, zones, timers or enemies','this tool calls wind() 61 times per thrust to find the shortest warning: its numbers for the Count\'s thrusts are WRONG on this build')}}}}
const GOLDS={wind:1,swarm1:1,blades:1,fl1:1,cah1:1,mirror:1};   /* only used when the build has no sw4T: the states that show the golden mark in m5 */
const watch=()=>{CUR=null;
 for(const a of eshots)if(a.par){const q=shotQ(a),ph=a.back?1:0;if(ph!==q.ph){q.ph=ph;L.cue.push({t:NOW,k:'back',idx:q.idx,ph})}
  if(TB0){if(P.hurt>0&&TB0(a)){const ar=shotArr(a);if(ar.r==null){ar.r=0;ar.t=NOW;ar.st=pst()}}}
  else{const dx=Math.abs(a.x-P.x),dy=Math.abs(a.y-(P.y-26));
   if(dx<26&&dy<60){const ar=shotArr(a);if(ar.n<GHOSTN){P.hurt=Math.max(P.hurt,2.5*DTF);ar.g=1}}
   if(dx<18&&dy<32&&P.hurt>0){const ar=shotArr(a);if(ar.r==null){ar.r=0;ar.t=NOW;ar.st=pst()}}}}
 if(has('B')&&B){if(typeof B.sd==='number'&&B.s===L.bs&&L.bsd!==undefined&&sgn(B.sd)!==L.bsd)L.cue.push({t:NOW,k:'turn'});
  if(!has('sw4T')){const gd=!!GOLDS[B.s];if(gd&&!L.gd)L.cue.push({t:NOW,k:'sign'});L.gd=gd}
  L.bs=B.s;L.bsd=typeof B.sd==='number'?sgn(B.sd):undefined}};
/* ---------- the scenes ---------- */
const PHHP=[0,.99,.7,.45];
const miniSc=(t,id,ph,dist)=>({name:t+' '+id+' ph'+ph,grp:'mini',id,make(d,fo){fresh(Object.assign({d,w:[0,1]},fo||{}));const o=mini(t);if(!o)throw new Error('no mini boss '+t);
  gs.ev=null;enemies=[o];eshots=[];zones=[];o.ph=ph;if(o.x-dist<60)o.x=dist+60;P.x=o.x-dist;P.y=G;P.f=1;o.f=-1;
  return{foe:o,wt0:MV[id].wt*(ph>1?.82:1),freeze(){if(o.s!=='stagger'){o.s='rec';o.tm=9}},start(){o.s='idle';maStart(o,id);this.wt=o.tm},busy:()=>!(o.s==='rec'||o.s==='idle'||o.s==='stagger'),tail:()=>o.s==='rec'}}});
const cntSc=(nm,ph,st,o2)=>({name:'count '+nm+' ph'+ph,grp:'count',id:nm,make(d,fo){fresh(Object.assign({d,w:[0,1]},fo||{}));castle();if(!B)throw new Error('no Count');
  B.ph=ph;B.hp=B.mh*PHHP[ph];B.guard=0;eshots=[];zones=[];enemies=[];P.x=B.x-((o2&&o2.dist)||110);P.y=G;P.f=1;
  return{foe:B,freeze(){if(B.s!=='stagger'){B.drS='trans';B.s='trans';B.t=9}}   /* 'trans' (a change of phase) does nothing; B.drS is set first so that m5's effects do not play the roar of a new phase (it held the game still for 0.07 s) */,start(){B.s='idle';B.t=9;B.wz=0;B.sky=0;st()},busy:()=>!(B.s==='recover'||B.s==='idle'||B.s==='stagger'||B.s==='trans'),tail:()=>B.s==='recover'}}});
const SCENES=(()=>{const A=[];
 const GM={warlord:'gCleave',golem:'gFist',champion:'gVerdict',duelist:'gCoup',archmage:'gLance',necro:'gLance'};
 if(has('MB')&&has('MV')){for(const t in MB){let ids=(MB[t].mv||[]).map(m=>m[0]).filter(id=>MV[id]&&MV[id].tel==='p');if(!ids.length&&GM[t]&&MV[GM[t]])ids=[GM[t]];
   if(!ids.length){note('! '+t,'no golden move found (looked for tel p in MB.'+t+'.mv and for '+GM[t]+')');continue}
   for(const id of ids)for(const ph of [1,2])A.push(miniSc(t,id,ph,MB[t].melee?(/coup/i.test(id)?200:80):200))}}
 if(has('wind')&&has('bossStart')){
  const thr=n=>()=>{B.combo=n;B.last='thrust';wind()};
  A.push(cntSc('thrust',1,thr(0)),cntSc('thrust',2,thr(0)),cntSc('final thrust',3,thr(0)),
   cntSc('combo',1,thr(1)),cntSc('combo',2,thr(2)),cntSc('combo',3,thr(3)),
   cntSc('blink+thrust (tp)',1,()=>bossStart('tp',P.x-B.x)),cntSc('blink+thrust (tp)',3,()=>bossStart('tp',P.x-B.x)),
   cntSc('sky blink',1,()=>bossStart('sky',P.x-B.x)),cntSc('sky blink',3,()=>bossStart('sky',P.x-B.x)),
   cntSc('waltz',2,()=>bossStart('waltz',P.x-B.x)),cntSc('waltz',3,()=>bossStart('waltz',P.x-B.x)),cntSc('duel',3,()=>bossStart('duel',P.x-B.x)));
  let gl=['cahawk','fleche','swarm','blades','mirror'];if(has('SW4CT'))gl=Object.keys(SW4CT).filter(a=>SW4CT[a]==='p');
  for(const a of gl){let phs=[1,2,3];if(has('BW'))phs=phs.filter(p=>BW[p]&&BW[p][a]);if(!phs.length)phs=[3];phs=phs.length>1?[phs[0],phs[phs.length-1]]:phs;
   for(const ph of phs)A.push(cntSc(a,ph,()=>bossStart(a,P.x-B.x)))}}
 return A})();
/* ---------- one trial. o: {fo: more for fresh(), pre(s): after the scene is set, acts:[[t,fn(s,t)]], hook(s,t): every picture, ghost: n (the first n golden blows pass through the hero without harm
   and without leaving him untouchable: "he got out of their way somehow")}. Time 0 = the move starts; PRE s before it the enemy is held still.
   All times are the game's own clock (ST.time): a hit-stop (0.05 s after a parry) does not count, so a run with a parry and a run without stay in step.
   The end: after the move the enemy recovers as in the game (the hero may land on him and be touched: that is counted). When he would leave his recovery, or starts another move straight from it
   (ans: the Count's answer to a hero who jumps), he is held still; the trial ends when the hero stands on the floor and no golden shot or late throw is left. ---------- */
const trial=(sc,d,o)=>{o=o||{};keysUp();for(const k of KEYS)up(k);const s=sc.make(d,Object.assign({},o.fo||{},o.arm&&o.arm.length?{armor:o.arm}:{}));if(o.side)o.side(s);if(o.pre)o.pre(s);let wall=0;
 L.arr=[];L.cue=[];L.loss=[];L.shots=new Map();L.nshot=0;L.lastM=null;L.bs=undefined;L.bsd=undefined;L.gd=0;L.bad='';GHOSTN=o.ghost||0;
 const acts=(o.acts||[]).slice().sort((a,b)=>a[0]-b[0]);let ai=0,started=0,over=0,frozen=0,ans=0,quiet=0,fz=0,t=-PRE,gt=0;const hasST=has('ST');const x0=s.foe.x;
 for(let i=0;i<HZ*14;i++){t=gt-PRE;NOW=t;
  if(!started){if(t>=-1e-9){s.start();started=1}else{s.freeze();s.foe.x=x0}}
  while(ai<acts.length&&t>=acts[ai][0]-1e-6)acts[ai++][1](s,t);
  if(o.hook)o.hook(s,t);watch();
  {const g0=hasST?ST.time:0;BH.ts+=1000*DTF;frame(BH.ts);gt+=hasST?Math.max(0,ST.time-g0):DTF}   /* the clock is the game's own: it stands still in a hit-stop (after a parry), as the picture does */
  if(started&&(P.x<=30.5||P.x>=WW-30.5))wall=1;
  if(started&&t>.05){if(!over&&!s.busy())over=1;
   if(over&&!frozen){if(s.busy()){ans=1;frozen=1}else if(!s.tail())frozen=1}
   if(frozen){const h0=has('hst')?hst:0;s.freeze();fz++;if(fz===2&&has('hst')&&hst>h0+.01&&!L.hsw){L.hsw=1;note('! holding the enemy still started a hit-stop','times after the end of a move are up to '+f2(hst)+' s late on this build')}if(P.on&&(o.all?(!eshots.length&&!zones.length)||fz>HZ*4:!eshots.some(a=>a.par))&&(!(has('timers')&&timers.length)||fz>HZ*2.5)){if(++quiet>12)break}else quiet=0}}
  if(mode!=='play'){L.bad='the game left play: '+mode;break}}
 keysUp();for(const k of KEYS)up(k);
 const arr=L.arr.filter(a=>a.t!=null&&a.r!=null);arr.forEach((a,i)=>{a.i=i});
 return{s,ans,wall,arr,all:L.arr.slice(),cue:L.cue.slice(),loss:L.loss.slice(),end:t,bad:L.bad,gold:L.loss.filter(l=>l.k==='m'||l.k==='s').length,other:L.loss.filter(l=>l.k==='t'||l.k==='o').length}};
/* the sign a blow belongs to. A body's blow: the last golden sign (or turn of the swarm) before it. A shot: the sign that announced it when it is the first shot after that sign,
   else the moment the shot itself came up (or turned back): it has NO sign of its own. */
const cueOf=(res,a)=>{if(a.k==='m'){let c=null;for(const q of res.cue)if((q.k==='sign'||q.k==='turn')&&q.t<=a.t+1e-6)c=q;return c}
 let own=null;for(const q of res.cue)if(q.idx===a.idx&&q.ph===a.ph&&(q.k==='shot'||q.k==='back'))own=q;if(!own)return null;
 if(a.ph===0){let sg=null;for(const q of res.cue)if(q.k==='sign'&&q.t<=own.t+1e-6)sg=q;if(sg&&!res.cue.some(q=>q.k==='shot'&&q.t>=sg.t-1e-6&&q.t<own.t-1e-6))return sg}
 return own};
/* the robot's keys */
const tapK=(k,t,h)=>[[t,()=>down(k)],[t+(h||.05),()=>up(k)]];
const dirK=(s,away)=>{const left=P.x<s.foe.x;return away?(left?'a':'d'):(left?'d':'a')};
const holdDir=(t,away,len)=>{let k='';const a=[[t,s=>{k=dirK(s,away);down(k)}]];if(len)a.push([t+len,()=>{if(k)up(k)}]);return a};
/* n more jumps, each at the top of the one before (as S/t60/jump/measure.js does it: off the floor and no longer rising) */
const tops=(T0,n)=>{let cnt=0,upAt=0;return(s,t)=>{if(upAt&&t>=upAt){up('w');upAt=0}if(t>T0+.03&&cnt<n&&!upAt&&!P.on&&P.vy>=0){down('w');upAt=t+.05;cnt++}}};
const segs=l=>{if(!l.length)return'';const o=[];let a=l[0],b=l[0];for(let i=1;i<=l.length;i++){if(i<l.length&&l[i]-b<.051){b=l[i];continue}o.push(a===b?f2(a):f2(a)+'-'+f2(b));a=b=l[i]}return o.join(',')};
/* a grid of T (0.05 s) from the first golden sign until the last blow has landed; vs: {name: (T0 absolute, s0) => {acts,hook,pre,fo}}. An escape = no golden blow took health in the whole move.
   "+Nt": N more trials where no golden blow hit but something else did (he touched the enemy, a wall of the Circle ...): not counted as escapes.
   "Na": in N trials he started another move straight out of his recovery (cut off here, not played).
   "[1st N]" (moves of several blows): N trials in which nothing at all took health until halfway between the first and the second blow, so the FIRST blow was escaped. */
const gridRow=(sc,d,vs)=>{const out=[];let dry;try{dry=trial(sc,d,{})}catch(e){return'cannot run: '+String(e&&e.message||e).slice(0,160)}
 if(dry.bad)return dry.bad;if(!dry.gold)return'a hero who stands still is NOT hit (blows that arrived: '+dry.arr.length+')';
 const sg=dry.cue.find(q=>q.k==='sign'),s0=sg?sg.t:0,ts=dry.arr.map(a=>a.t),last=ts[ts.length-1];
 out.push('sign '+f2(s0)+(sg?'':'(none seen)')+' lands '+ts.map(f2).join(' ')+(dry.s.wt!==undefined&&Math.abs(dry.s.wt-dry.s.wt0)>.011?' WARNING '+f2(dry.s.wt)+' not '+f2(dry.s.wt0):''));
 const t2=ts.length>1?(ts[0]+ts[1])/2:9e9;
 for(const v in vs){const esc=[];let n=0,tch=0,first=0,an=0,err='';for(let T=0;T<=last-s0+1e-9;T+=.05){let r;try{const q=vs[v](s0+T,s0);r=trial(sc,d,q)}catch(e){err=String(e&&e.message||e).slice(0,80);break}n++;if(r.ans)an++;if(!r.loss.some(l=>l.t<t2))first++;if(!r.gold){if(r.other)tch++;else esc.push(Math.round(T*100)/100)}}
  out.push(v+' '+(err?'ERR '+err:esc.length+'/'+n+(esc.length?' ('+segs(esc)+') '+f2(esc.length*.05)+'s':'')+(tch?' +'+tch+'t':'')+(an?' '+an+'a':'')+(ts.length>1?' [1st '+first+']':'')))}
 return out.join(' | ')};
const PARTS=(typeof PART==='string'&&PART)?PART.split(','):null;
const pick=l=>PARTS?l.filter(sc=>PARTS.some(p=>sc.name.indexOf(p)>=0)):l;
/* ===== end of core ===== */

/* ===== leather additions (S/t71/h2): four heroes, one grid for all of them (the grid comes from a run of the hero WITHOUT leather who presses nothing) ===== */
const HEROES={A:[],B:['lboots'],C:['llegs'],D:['lhelm','lchest','llegs','lboots']};
/* mode 'gold': T counts from the first golden sign to the last golden blow; an escape = no golden blow took health and nothing else did.
   mode 'any': T counts from the start of the move to the last loss of the hero who stands still; an escape = nothing took health in the whole trial.
   A cell: esc/n/t/w/f:segments  (t: trials where only a touch or something not golden hurt; w: trials in which the hero reached a wall of the arena; f: trials in which the FIRST blow was escaped) */
const gridL=(sc,d,vs,mode,hs)=>{let dry=null,e1='';for(let k=0;k<3;k++){try{dry=trial(sc,d,{all:mode==='any'})}catch(e){return{err:'cannot run: '+String(e&&e.message||e).slice(0,160)}}
  if(dry.bad)return{err:dry.bad};if(mode==='gold'?dry.gold:dry.loss.length)break;e1='a hero who stands still is NOT hit';dry=null}
 if(!dry)return{err:e1};
 const sg=dry.cue.find(q=>q.k==='sign'),s0=mode==='gold'?(sg?sg.t:0):0,ts=mode==='gold'?dry.arr.map(a=>a.t):dry.loss.map(l=>l.t),last=ts[ts.length-1];
 const t2=ts.length>1&&ts[1]-ts[0]>.1?(ts[0]+ts[1])/2:9e9,out={head:(mode==='gold'?'sign '+f2(s0)+' lands ':'hits ')+ts.slice(0,6).map(f2).join(' '),rows:{}};
 for(const h of hs){const row=[];for(const v in vs){const esc=[];let n=0,tch=0,first=0,wl=0,err='';
   for(let T=0;T<=last-s0+1e-9&&n<70;T+=.05){let r;try{const q=vs[v](s0+T,s0);q.arm=HEROES[h];q.all=mode==='any';r=trial(sc,d,q)}catch(e){err=String(e&&e.message||e).slice(0,60);break}
    n++;if(r.wall)wl++;if(!r.loss.some(l=>l.t<t2))first++;if(mode==='gold'?!r.gold:!r.loss.length){if(mode==='gold'&&r.other)tch++;else esc.push(Math.round(T*100)/100)}}
   row.push(v+'='+(err?'ERR '+err:esc.length+'/'+n+'/'+tch+'/'+wl+'/'+first+':'+segs(esc)))}
  out.rows[h]=row.join(' ')}
 return out};
const runL=(scs,ds,vs,mode,hs)=>{for(const d of ds)for(const sc of scs){const r=gridL(sc,d,vs,mode,hs);if(r.err){note('X|d'+d+'|'+sc.name,r.err);continue}note('H|d'+d+'|'+sc.name,r.head);for(const h in r.rows)note('R|d'+d+'|'+h+'|'+sc.name,r.rows[h])}};
/* ===== leather-gold: the checks ===== */
const JUMP={a:T=>({acts:tapK('w',T)}),b:T=>({acts:tapK('w',T),hook:tops(T,1)}),e1:T=>({acts:holdDir(T,0).concat(tapK('w',T))}),e2:T=>({acts:holdDir(T,0).concat(tapK('w',T)),hook:tops(T,1)})};
const JN={a:'one jump straight up',b:'double jump straight up',e1:'one jump towards him',e2:'double jump towards him'},DNM=['Easy','Normal','Hard','God'];
const scn=n=>SCENES.find(s=>s.name===n);
trial(scn('warlord gCleave ph1'),0,{});   /* the first trial of a page starts one picture late: thrown away */
{fresh({d:0,w:[0,1],armor:['lboots']});rec('this build has the Grasshopper Boots: a hero who wears them jumps 1.12 times as hard (P.ltj)',P.ltj===1.12,{ltj:P.ltj});
 fresh({d:0,w:[0,1]});rec('a hero without leather has no P.ltj',P.ltj===undefined,{ltj:P.ltj})}
/* how many jump timings (every 0.05 s from the golden sign to the blow) get clear of the golden blow */
const cell=(sc,d,v,h)=>{const dry=trial(sc,d,{});if(!dry.gold)return{err:'a hero who stands still is not hit'};const sg=dry.cue.find(q=>q.k==='sign'),s0=sg?sg.t:0,last=dry.arr[dry.arr.length-1].t;const esc=[];let n=0;
 for(let T=0;T<=last-s0+1e-9&&n<70;T+=.05){const q=JUMP[v](s0+T);q.arm=HEROES[h];const r=trial(sc,d,q);n++;if(!r.gold&&!r.other)esc.push(f2(T))}return{n,esc}};
/* [scene, difficulty, jump, the live game's number for a hero without leather (2.17.1), which edit of fix_gold2 the cell needs] */
const CELLS=[['warlord gCleave ph1',2,'b',2,'gj1 goldUp'],['champion gVerdict ph2',2,'b',2,'gj1 goldUp'],['warlord gCleave ph2',0,'b',2,'gj1 goldUp'],
 ['archmage gLance ph1',0,'e1',0,'gj2 goldHome'],['necro gLance ph2',0,'a',0,'gj2 goldHome'],
 ['duelist gCoup ph1',2,'b',0,'gj3 goldPre, gj4 goldFly'],['duelist gCoup ph1',0,'b',0,'gj3 goldPre, gj4 goldFly'],
 ['count fleche ph2',2,'b',4,'gj5, gj6 goldBend'],['count fleche ph2',0,'b',4,'gj5, gj6 goldBend']];
for(const [nm,d,v,live,ed] of CELLS){const sc=scn(nm);if(!sc){rec('scene '+nm+' exists',false);continue}const A=cell(sc,d,v,'A'),B=cell(sc,d,v,'B'),lab=DNM[d]+', '+nm+', '+JN[v];
 if(A.err||B.err){rec(lab+': can be measured',false,A.err||B.err);continue}
 rec('no leather: '+lab+': '+live+' timings get clear, as in the live game',A.esc.length===live,{clear:A.esc.length,of:A.n,at:A.esc.join(' ')});
 rec('boots: '+lab+': within 2 of the hero without leather ('+ed+')',Math.abs(B.esc.length-A.esc.length)<=2,{boots:B.esc.length,noLeather:A.esc.length,of:B.n,bootsAt:B.esc.join(' '),noLeatherAt:A.esc.join(' ')})}
/* every golden attack is parried by a block pressed 0.10 s before its first blow reaches him (the middle of the window): standing, for both heroes; and for the boots hero in a double jump
   begun 0.2 s after the sign, for the attacks fix_gold2 changes (when the jump itself takes him out of the blow there is nothing to parry: that passes too, and is said) */
const parry=(sc,d,h,mv)=>{const dry=trial(sc,d,{});const sg=dry.cue.find(q=>q.k==='sign'),s0=sg?sg.t:0;
 const mk=()=>{const q=mv?JUMP[mv](s0+.2):{};q.arm=HEROES[h];return q};const r0=trial(sc,d,mk());const gl=r0.loss.find(l=>l.k==='m'||l.k==='s');if(!gl)return{ok:!mv?false:true,why:mv?'the jump took him out of the blow':'a hero who stands still is not hit'};
 const q=mk();q.acts=(q.acts||[]).concat(tapK('f',gl.t-.1,.25));const r=trial(sc,d,q);const first=r.arr[0];
 return{ok:!!first&&first.r===2&&!r.loss.some(l=>(l.k==='m'||l.k==='s')&&l.t<gl.t+.05),why:'blow at '+f2(gl.t)+', result '+(first?first.r:'none')+' (2 = parried), losses '+JSON.stringify(r.loss.slice(0,3))}};
for(const sc of SCENES)for(const h of ['A','B']){if(SKIP.some(p=>sc.name.indexOf(p)>=0))continue;let r;try{r=parry(sc,2,h,null)}catch(e){r={ok:false,why:String(e&&e.message||e).slice(0,120)}}
 rec('parried, '+(h==='A'?'no leather':'boots')+', standing: '+sc.name,r.ok,r.why)}
for(const nm of ['warlord gCleave ph1','golem gFist ph1','champion gVerdict ph1','archmage gLance ph1','necro gLance ph2','duelist gCoup ph1','duelist gCoup ph2','count fleche ph2'])for(const d of [0,2]){let r;try{r=parry(scn(nm),d,'B','b')}catch(e){r={ok:false,why:String(e&&e.message||e).slice(0,120)}}
 rec('parried or out of it, boots, double jump, '+DNM[d]+': '+nm,r.ok,r.why);if(r.why.indexOf('took him out')>=0)note('out by the jump (nothing to parry): '+DNM[d]+' '+nm,r.why)}
rec('no error',!errs().length,errs());
}catch(e){rec('THE TEST THREW',false,String(e&&e.stack||e).slice(0,900))}
{const out={steps:BH.steps,data:BH.data,errors:errs()};window.__noCamp=1;const p=document.createElement('pre');p.id='__t';p.textContent='B64['+btoa(unescape(encodeURIComponent(JSON.stringify(out))))+']';document.body.appendChild(p)}
})();
