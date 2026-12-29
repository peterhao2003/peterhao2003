/* gold-parry-only: GOLD is the fourth kind of warning: it can be parried and cannot be blocked (2.10.0). The owner, 2026-12-28:
"can you add moves that are unblockable and only parryable to the miniboss?", "for count i want mostly parry moves and red mvoes",
"also parry moves will do full damage if blocked now". The rule on one blow, each mini boss's golden move, the Count's blade, the sea, the words. */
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
/* GOLD = parry only (2.10.0). The owner, 2026-12-28: "can you add moves that are unblockable and only parryable to the miniboss?",
   "for count i want mostly parry moves and red mvoes", "also parry moves will do full damage if blocked now".
   guard(1): a raised guard that is no parry (held for a second); guard(2): a parry (the guard went up this very moment); guard(0): no guard */
const has=n=>typeof window[n]!=='undefined'||(()=>{try{return eval('typeof '+n)!=='undefined'}catch(e){return false}})();
const guard=k=>{K.f=k?1:0;P.blk=k?1:0;P.bt=k===2?0:1;P.pcd=0;P.pok=0;if(k)P.st=P.ms};
const GM={warlord:'gCleave',archmage:'gLance',golem:'gFist',necro:'gLance',duelist:'gCoup',champion:'gVerdict'};
/* ---- 1. the rule itself, on one blow */
{const one=(k,opt)=>{fresh({d:2,w:[0,1]});empty();const o=foe('knight',P.x+40);o.f=-1;P.f=1;ticks(.05);P.mh=P.hp=1e6;P.hurt=0;P.st=P.ms;guard(k);const st=P.st;const r=foeHit(o,20,30,80,opt);return{r,lost:r2(P.mh-P.hp),st:r2(st-P.st)}};
 const open=one(0,{par:1}),held=one(1,{par:1}),tap=one(2,{par:1}),blue=one(1,{}),bluet=one(2,{}),red=one(2,{unb:1});
 rec('a golden blow goes through a raised guard with all its damage: as much as with no guard at all, and no stamina is paid',held.r===1&&open.r===1&&held.lost>0&&held.lost===open.lost&&held.st===0,{open,held});
 rec('a golden blow is parried by a guard that goes up in time: no damage',tap.r===2&&tap.lost===0,tap);
 rec('a blue blow is still blocked (stamina) and parried, a red one still cannot be parried',blue.r===3&&blue.lost===0&&blue.st>0&&bluet.r===2&&red.r===1&&red.lost>0,{blue,bluet,red})}
/* ---- 1b. the label over the hero who only blocked */
{fresh({d:2,w:[0,1]});empty();const o=foe('knight',P.x+40);o.f=-1;P.f=1;ticks(.05);P.mh=P.hp=1e6;const say=()=>{P.hurt=0;P.x=400;P.y=G;P.f=1;o.x=440;o.y=G;o.f=-1;guard(1);pops=[];foeHit(o,20,30,80,{par:1});return pops.filter(p=>p.t==='Parry only!').length};
 if(has('goldSay'))goldSay.t=ST.time+500;const a=has('goldSay')?say():0,b=has('goldSay')?say():1;ticks(1.6);const c=has('goldSay')?say():0;
 rec('"Parry only!" is said over a hero who only blocked: once, not again within 1.4 s, and a time left over from another run does not silence it',a===1&&b===0&&c===1,{a,b,c})}
/* ---- 2. every mini boss has one golden move; it is what its warning says */
{const run=(t,k)=>{fresh({d:2,w:[0,1]});const o=mini(t),id=GM[t];gs.ev=null;enemies=[o];eshots=[];zones=[];P.x=o.x-(MB[t].melee?(id==='gCoup'?200:80):200);P.y=G;P.f=1;o.f=-1;ticks(.1);P.mh=P.hp=1e6;P.hurt=0;if(has('goldSay'))goldSay.t=0;
  maStart(o,id);const wt=o.tm,tel=o.tel;let stg=0,lost=0,pop=0,gone=0;
  ticks(wt+1.7,()=>{guard(k);P.f=o.x>=P.x?1:-1;if(o.s==='stagger')stg=Math.max(stg,o.tm);else if(stg)return true;if(o.s!=='wind')gone=1;if(gone&&o.s==='wind')return true;lost=Math.max(lost,P.mh-P.hp);if(pops.some(p=>p.t==='Parry only!'))pop=1;if(lost>0)P.hurt=9});
  ticks(.5,()=>{guard(0);P.hurt=9});return{wt:r2(wt),tel,stg:r2(stg),lost:r2(lost),pop,hp:r2((o.mh-o.hp)/o.mh),dead:!!o.dead}};
 const bad=[],info={};
 for(const t in GM){const id=GM[t],L=MB[t].mv.map(m=>m[0]);if(!L.includes(id)||!has('MV')||!MV[id]){bad.push(t+': '+id+' is not in his list');continue}
  const a=run(t,0),b=run(t,1),c=run(t,2);info[t]={open:a.lost,held:b.lost,parried:c.lost,stagger:c.stg,warning:a.wt};
  if(a.tel!=='p')bad.push(t+': the warning is not gold');
  if(!(a.wt>=.6))bad.push(t+': warning '+a.wt);
  if(!(a.lost>0))bad.push(t+': it missed a hero who stands there');
  if(a.lost!==b.lost)bad.push(t+': a raised guard changed the damage '+a.lost+' -> '+b.lost);
  if(!b.pop)bad.push(t+': no "Parry only!" over the hero who only blocked');
  if(c.lost!==0)bad.push(t+': the parry did not save him '+c.lost);
  if(!(c.stg>=1.7))bad.push(t+': parried, he reels only '+c.stg);
  if(c.dead||c.hp>.03)bad.push(t+': the parry alone cost him '+Math.round(c.hp*100)+'% of his health')}
 note('golden moves',info);
 rec('each of the six mini bosses has one golden move: its warning is gold and at least 0.6 s long, a raised guard does not change its damage, a parry takes none, makes him reel 1.7 s or more and does not kill him',!bad.length&&Object.keys(info).length===6,bad);
 const gold=has('MV')?Object.keys(MV).filter(k=>MV[k].tel==='p').sort():[];
 rec('gold is on exactly five moves of the mini bosses, and the Necromancer no longer calls his wraiths',gold.join()==='gCleave,gCoup,gFist,gLance,gVerdict'&&!MB.necro.mv.some(m=>m[0]==='wraiths')&&MB.archmage.mv.some(m=>m[0]==='rain'),{gold,necro:MB.necro.mv.map(m=>m[0])})}
/* ---- 3. a blue move of a mini boss is as it was: a raised guard stops it */
{fresh({d:2,w:[0,1]});const o=mini('warlord');gs.ev=null;enemies=[o];P.x=o.x-80;P.y=G;P.f=1;o.f=-1;ticks(.1);P.hp=P.mh;maStart(o,'cleave');let lost=0;ticks(3,()=>{guard(1);lost=Math.max(lost,P.mh-P.hp)});
 rec('the Warlord\'s blue cleave is still stopped by a raised guard',lost===0,{lost})}
/* ---- 4. Count Carmine: every blow of his blade is gold */
{const cnt=(start,k,ph)=>{fresh({d:2,w:[0,1]});castle();B.ph=ph||1;B.hp=B.mh*[0,.99,.7,.45][B.ph];B.guard=0;eshots=[];zones=[];enemies=[];P.x=B.x-110;P.y=G;P.f=1;ticks(.05);P.mh=P.hp=1e6;P.hurt=0;if(has('goldSay'))goldSay.t=0;start();
  let stg=0,lost=0,pop=0,n=0;ticks(6,()=>{guard(k);P.f=B.x>=P.x?1:-1;if(B.s==='stagger'){stg=1;return true}if(n++>30&&B.s==='idle'&&!eshots.some(a=>a.par))return true;lost=Math.max(lost,P.mh-P.hp);if(pops.some(p=>p.t==='Parry only!'))pop=1;if(lost>0)P.hurt=9;B.hp=Math.max(B.hp,B.mh*.3)});return{lost:r2(lost),stg,pop}};
 const M={thrust:[()=>{B.combo=0;B.last='thrust';wind()},1],'last thrust':[()=>{B.combo=0;B.last='thrust';wind()},3],fleche:[()=>bossStart('fleche',1),2],heron:[()=>bossStart('cahawk',1),1],swarm:[()=>bossStart('swarm',1),2],blades:[()=>bossStart('blades',P.x-B.x),1],mirror:[()=>bossStart('mirror',1),2]};
 const bad=[],info={};
 for(const n in M){const a=cnt(M[n][0],0,M[n][1]),b=cnt(M[n][0],1,M[n][1]),c=cnt(M[n][0],2,M[n][1]);info[n]={open:a.lost,held:b.lost,parried:c.lost,reels:c.stg};
  if(!(a.lost>0))bad.push(n+': it missed a hero who stands there');if(b.lost!==a.lost)bad.push(n+': a raised guard changed the damage '+a.lost+' -> '+b.lost);if(!b.pop)bad.push(n+': no "Parry only!"');if(c.lost!==0)bad.push(n+': a parry did not stop it '+c.lost)}
 note('the Count',info);
 /* the lanes of the Mirror Duel say what his sign says: gold, not red */
 {fresh({d:2,w:[0,1]});castle();B.ph=2;P.x=B.x-200;const seen=[],o=window.abRise;window.abRise=function(x0,x1,yt,yb,c){if(B.s==='mirror')seen.push(c);return o.apply(this,arguments)};
  bossStart('mirror',1);frames(.4,()=>{P.hp=P.mh});window.abRise=o;
  rec('the Mirror Duel marks its lanes on the floor in gold, as his sign is',seen.length>0&&seen.every(c=>c===TELC.p),{n:seen.length,c:seen[0]})}
 rec('the Count\'s thrust, last thrust, Fleche, Heron, swarm, blades and phantoms all go through a raised guard and are all stopped by a parry',!bad.length,bad);
 rec('a parried thrust, Fleche or Heron still makes him reel',info.thrust.reels&&info.fleche.reels&&info.heron.reels,info)}
/* ---- 5. the sea knows the kind (no sea boss uses it yet) */
{fresh({d:2,w:[0,1]});const b=sea(1);b.st.cd=1e9;P.x=400;P.y=G;ticks(.8);P.hurt=0;P.hp=P.mh;const sh=()=>({x:P.x,y:P.y-26,r:40,pc:.1,d:1});
 const w0=oqWarn('p',sh(),.5),a=[w0.unb,w0.par,w0.hide];guard(1);const r1=oqResolve(w0),l1=P.mh-P.hp;P.hurt=0;P.hp=P.mh;guard(2);const r2_=oqResolve(oqWarn('p',sh(),.5)),l2=P.mh-P.hp;P.hurt=0;P.hp=P.mh;guard(1);const r3=oqResolve(oqWarn('w',sh(),.5));gs.oqW=[];
 rec('a golden attack of the sea: a raised guard is hurt, a parry is not, and blue is blocked as before',a[0]===false&&a[1]===true&&r1===1&&l1>0&&r2_===2&&l2===0&&r3===3,{a,r1,l1,r2_,l2,r3})}
/* ---- 6. what the player is told */
{const tx=document.body.textContent.replace(/\s+/g,' ');
 rec('How to play tells the four colours: blue, gold, red and purple',/blue can be blocked or parried\. Gold can only be parried: a block does not stop it, and it follows you into the air\. Red and purple cannot be stopped/.test(tx),tx.slice(tx.indexOf('Warnings in a fight'),tx.indexOf('Warnings in a fight')+220));
 rec('the colour, the sound and the first hint are there',has('TELC')&&TELC.p==='#ffd24a'&&SW4T.p==='tel_gold'&&has('GOLDH')&&/Gold!/.test(GOLDH),{p:has('TELC')&&TELC.p})}
rec('no error',!errs().length,errs());
}catch(e){rec('THE TEST THREW',false,String(e&&e.stack||e).slice(0,900))}
{const out={steps:BH.steps,data:BH.data,errors:errs()};window.__noCamp=1;const p=document.createElement('pre');p.id='__t';p.textContent='B64['+btoa(unescape(encodeURIComponent(JSON.stringify(out))))+']';document.body.appendChild(p)}
})();
