/* A boss's health among its phases: 40 and 60 % with two phases; 25, 25 and 50 % with three (2.9.1) */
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
/* how a boss's health is shared among its phases (the owner, 2026-12-28: "make it so that mini bossphase on has 40% hp 60% phase 2", "for 3 phase enmies, 25% 25% than 50%"):
   a mini boss with two phases changes when 60 % of his health is left; a boss with three (the Crimson Champion, Count Carmine) at 75 % and at 50 %.
   The marks on the boss's bar stand there, and one blow across both marks shows the second phase first: the third comes with the next blow */
const keep=()=>{P.hp=P.mh},
 over=(o,u)=>{o.hp=Math.floor(o.mh*u)+1;afterHit(o)},      /* a blow that leaves just more than the share u; afterHit is what the game does after every blow */
 at=(o,u)=>{o.hp=Math.floor(o.mh*u);afterHit(o)};
{const bad=[];for(const t of ['warlord','archmage','golem','necro','duelist'])for(const d of [0,2]){fresh({d});const o=mini(t);frames(.3,keep);const a=[];
  over(o,.6);a.push(o.ph);at(o,.6);a.push(o.ph,o.s);frames(2,keep);at(o,.3);a.push(o.ph);at(o,.02);a.push(o.ph);if(String(a)!=='1,2,roar,2,2'||MB[t].ph!==2)bad.push([t,d,a])}
 rec('a mini boss with two phases: phase 2 begins when 60 % of his health is left, not before (all five, Easy and Hard)',!bad.length,bad)}
{const bad=[];for(const d of [0,2]){fresh({d});const o=mini('champion');frames(.3,keep);const a=[];
  over(o,.75);a.push(o.ph);at(o,.75);a.push(o.ph);frames(2,keep);over(o,.5);a.push(o.ph);at(o,.5);a.push(o.ph);frames(2,keep);at(o,.05);a.push(o.ph);if(String(a)!=='1,2,2,3,3'||MB.champion.ph!==3)bad.push([d,a])}
 rec('the Crimson Champion (three phases): phase 2 when 75 % is left, phase 3 at 50 %',!bad.length,bad)}
{const bad=[];for(const d of [0,2]){fresh({d});castle();const a=[],ov=u=>{B.hp=Math.floor(B.mh*u)+1;check()},on=u=>{B.hp=Math.floor(B.mh*u);check()};
  ov(.75);a.push(B.ph);on(.75);a.push(B.ph,B.s);frames(2.6,keep);ov(.5);a.push(B.ph);on(.5);a.push(B.ph,B.s);frames(2.6,keep);on(.05);a.push(B.ph);if(String(a)!=='1,2,trans,2,3,trans,3')bad.push([d,a])}
 rec('Count Carmine: the Blood Shield when 75 % is left, the Eclipse at 50 %',!bad.length,bad)}
{fresh({d:1});const o=mini('golem');frames(.3,keep);o.hp=Math.floor(o.mh*.6)+3;let n=0;while(o.hp>o.mh*.6&&n++<60)hurtFoe(o,2,'L');
 rec('a real blow does it: the Quarry Golem goes into phase 2 with the blow that takes him to 60 %',o.ph===2&&o.hp<=o.mh*.6&&o.hp>o.mh*.55,[o.ph,o.hp,o.mh,n])}
{const out=[];
 {fresh({d:0});const o=mini('champion');frames(.3,keep);o.hp=Math.floor(o.mh*.4);afterHit(o);const p1=o.ph,s1=o.s;frames(.4,keep);const p2=o.ph;o.hp-=1;afterHit(o);const p3=o.ph,s3=o.s;frames(3,keep);out.push(['champion',p1,s1,p2,p3,s3,o.ph,!!o.noG])}
 {fresh({d:0});castle();B.hp=Math.floor(B.mh*.4);check();const p1=B.ph,s1=B.s;frames(2.6,keep);const p2=B.ph;B.hp-=1;check();const p3=B.ph,s3=B.s;frames(3,keep);out.push(['count',p1,s1,p2,p3,s3,B.ph,B.s!=='trans'])}
 rec('one blow from full health down to 40 %: phase 2 is shown first, phase 3 comes with the next blow, and the fight goes on (Champion and Count)',
  JSON.stringify(out)===JSON.stringify([['champion',2,'roar',2,3,'roar',3,true],['count',2,'trans',2,3,'trans',3,true]]),out)}
{const xs=[],d0=uiDia;uiDia=function(x,y,r,q){if(y===39&&r===3.6)xs.push(Math.round(x*10)/10);return d0.apply(this,arguments)};
 try{const got={},see=()=>{xs.length=0;frames(.3,keep);return[...new Set(xs)]};      /* the HUD is not painted anew in every frame: watch for a moment */
  for(const t of ['warlord','champion']){fresh({d:1});mini(t);frames(.2,keep);got[t]=see()}
  fresh({d:1});castle();frames(.2,keep);got.count=see();
  rec('the marks on the boss\'s bar stand where the fill ends when a phase ends: at 60 % for two phases, at 75 % and 50 % for three',JSON.stringify(got)===JSON.stringify({warlord:[616.4],champion:[680,574],count:[680,574]}),got)}finally{uiDia=d0}}
{const got=[];for(const[L,k]of[[1,'crab'],[2,'serp']]){fresh({d:2});const b=sea(L);frames(.4,()=>{P.hp=P.mh;gs.oqT=1e6});const o=b.tg[0];o.hp=Math.floor(o.mh*.55);frames(.3,()=>{P.hp=P.mh;gs.oqT=1e6});const a=b.st.ph;o.hp=Math.floor(o.mh*.49);frames(.3,()=>{P.hp=P.mh;gs.oqT=1e6});got.push([k,a,b.st.ph])}
 rec('the Crab and the Sea Serpent still change at half of their health (the wish names the mini bosses)',JSON.stringify(got)===JSON.stringify([['crab',1,2],['serp',1,2]]),got)}
rec('no error',!errs().length,errs());
}catch(e){rec('THE TEST THREW',false,String(e&&e.stack||e).slice(0,900))}
{const out={steps:BH.steps,data:BH.data,errors:errs()};window.__noCamp=1;const p=document.createElement('pre');p.id='__t';p.textContent='B64['+btoa(unescape(encodeURIComponent(JSON.stringify(out))))+']';document.body.appendChild(p)}
})();
