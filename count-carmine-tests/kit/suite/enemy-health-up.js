/* Every enemy has more health by difficulty: 10, 15, 20, 30 % on Easy, Normal, Hard, God (2.9.1) */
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
/* every enemy has more health, by difficulty (the owner, 2026-12-28: "give all enimies on easy 10% more hp give all on normal 15% on hard 20% on god 30%"):
   compared with version 2.9.0 everything that can be fought has 10, 15, 20, 30 % more health on Easy, Normal, Hard, God: every kind of enemy, the mini bosses, the Count,
   the ward totems (and the clock of their race), the sea bosses. The damage of enemies is as it was, and the three texts that tell a difficulty's health tell the new numbers */
const F=[110,276,720,1300],      /* in hundredths: the factors of 2.9.0 (1, 2.4, 6, 10) times 1.1, 1.15, 1.2, 1.3 */
 /* 2.12.0: the six mini bosses have a quarter more on top of that (the owner, 2026-12-29: "and make mini bosses more tanky"); nobody else has */
 want=(base,d,mini)=>Math.round(base*F[d]/100*(mini?1.25:1)),DN=['Easy','Normal','Hard','God'],keep=()=>{P.hp=P.mh};
{const bad=[];let n=0;
 for(const d of [0,1,2,3]){fresh({d});isle(5,{goal:'clear'});enemies=[];
  for(const k of Object.keys(EN)){if(k==='oqt')continue;const o=mk(k,400,G,{});n++;if(o.mh!==want(EN[k].hp,d,EN[k].mini)||o.hp!==o.mh)bad.push([DN[d],k,o.mh,want(EN[k].hp,d,EN[k].mini)])}}
 rec('every kind of enemy has 10, 15, 20, 30 % more health than in 2.9.0 on Easy, Normal, Hard, God ('+n+' cases; the mini bosses a quarter more on top since 2.12.0)',!bad.length&&n>=120&&Object.keys(EN).filter(k=>EN[k].mini).length===6,bad.slice(0,8));
 fresh({d:0});isle(5,{goal:'clear'});const kn=mk('knight',400,G,{}).mh,bt=mk('bat',400,G-40,{}).mh;fresh({d:2});isle(5,{goal:'clear'});
 rec('for example: a knight on Easy 83 (it was 75), a bat on Easy 9 (8), a brute on Hard 792 (660)',kn===83&&bt===9&&mk('brute',400,G,{}).mh===792,[kn,bt,mk('brute',400,G,{}).mh])}
{const bad=[];for(const d of [0,1,2,3])for(const s in MINI){fresh({d});const o=mini(MINI[s]);if(!o||o.mh!==want(EN[MINI[s]].hp,d,1))bad.push([DN[d],MINI[s],o&&o.mh,want(EN[MINI[s]].hp,d,1)])}
 rec('each of the six mini bosses on his own island as well (with the quarter more of 2.12.0: Gorrak on Easy 715, it was 572)',!bad.length&&want(520,0,1)===715,bad)}
{const got=[];for(const d of [0,1,2,3]){fresh({d});castle();got.push(B.mh)}
 rec('Count Carmine: 3,410, 8,556, 22,320 and 40,300 (they were 3,100, 7,440, 18,600 and 31,000)',String(got)==='3410,8556,22320,40300'&&String([0,1,2,3].map(d=>want(3100,d)))===String(got),got)}
{const bad=[];for(const d of [0,1,2,3]){fresh({d});isle(7,{goal:'totems'});const t=enemies.filter(e=>e.t==='totem'),ck=Math.round(10+12*F[d]/100);
  if(!t.length||t.some(o=>o.mh!==want(34+7*3,d))||gs.tw0!==ck)bad.push([DN[d],t.map(o=>o.mh),want(55,d),gs.tw0,ck])}
 rec('the ward totems of island 8 (61, 152, 396, 715) and the clock of their race (23, 43, 96, 166 s) grow with it',!bad.length&&String([0,1,2,3].map(d=>want(55,d)))==='61,152,396,715',bad)}
{const got={};for(const d of [2,3])for(const L of [1,2,3]){fresh({d});sea(L);got[DN[d]+L]=gs.oqB.tg.map(o=>o.mh).join('+')}
 rec('the sea bosses on Hard and God: Crab 10,800 and 17,550, Serpent 12,600 and 20,475, the Hydra\'s heads 4,800 + 5,400 + 6,000 and 7,800 + 8,775 + 9,750',
  JSON.stringify(got)===JSON.stringify({Hard1:'10800',Hard2:'12600',Hard3:'4800+5400+6000',God1:'17550',God2:'20475',God3:'7800+8775+9750'}),got)}
{const got=[];for(const d of [0,1,2,3]){fresh({d});isle(5,{goal:'clear'});got.push(DMUL)}
 rec('the damage of enemies is as it was: times 1, 4, 10, 10',String(got)==='1,4,10,10',got)}
{fresh({d:1,tier:2});isle(5,{goal:'clear'});const a=mk('goblin',400,G,{}).mh;isle(NS+3,{goal:'clear'});const b=mk('goblin',400,G,{}).mh;
 rec('Danger levels and the endless islands still come on top (a goblin on Normal, Danger 2: 122; three islands past the Count: 151)',a===Math.round(34*1.3*2.76)&&b===Math.round(34*1.3*1.24*2.76)&&a===122&&b===151,[a,b])}
{fresh(1);const X=d=>{const v=F[d]/F[0];return v<10?Math.round(v*10)/10:Math.round(v)},W3=[1,2,3].map(d=>X(d)+' times the health'),
  help=[...document.querySelectorAll('.hw')].map(e=>e.textContent).join(' ');
 openMenu('run');showMenu();mtab='run';render();const camp=$('runl').textContent;
 askDiff();renderTitle();const ttl=$('title').textContent,miss=[];
 for(const[k,t]of[['help',help],['camp',camp],['title',ttl]]){for(const w of W3)if(!t.includes(w))miss.push([k,w]);for(const w of ['2.4 times the health',' 6 times the health','10 times the health','and the health'])if(t.includes(w))miss.push([k,'old: '+w])}
 rec('the help, the camp and the title tell a difficulty\'s health as it is now: 2.5, 6.5 and 12 times that of Easy',String(W3)==='2.5 times the health,6.5 times the health,12 times the health'&&!miss.length&&help.length>200&&camp.length>200&&ttl.length>100,miss.concat([[help.length,camp.length,ttl.length]]))}
rec('no error',!errs().length,errs());
}catch(e){rec('THE TEST THREW',false,String(e&&e.stack||e).slice(0,900))}
{const out={steps:BH.steps,data:BH.data,errors:errs()};window.__noCamp=1;const p=document.createElement('pre');p.id='__t';p.textContent='B64['+btoa(unescape(encodeURIComponent(JSON.stringify(out))))+']';document.body.appendChild(p)}
})();
