/* leather armor, the Inventory page of the camp book (release 2.18.0): ONE card "Leather armor" in "Still to find" for all the pieces not made yet ("4 pieces · made at a forge from leather"), the count of items (36), the tags of owned pieces ("Helmet · leather · stage 3 of 4"), and the line that says what the leather worn does. On a game without the leather armor the first check fails by name and the rest is skipped. */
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
/* m1/inv.js: the Inventory page and the leather armor. Photo-kit form (body only) */
{const s=document.createElement('style');s.textContent='*{animation:none!important;transition:none!important}';document.head.appendChild(s)}
const stage=$('stage');stage.style.maxWidth='none';document.body.style.width='2000px';
const flush=()=>{let n=0;while(TMJ.length&&n++<600)tmRush(TMJ[0])},tx=e=>e?e.textContent.replace(/\s+/g,' ').trim():'';
const ALL=['lhelm','lchest','llegs','lboots'],PL=['helm','chest','legs','boots'];
const go=(o,w)=>{fresh(Object.assign({d:1,w:[0,1]},o));isle(5,{kind:'rest',goal:'rest',th:'dusk',name:'Rest',forge:true});cleared=true;P.sp=20;stage.style.width=(w||1440)+'px';openMenu('inv');showMenu();tmFit();flush()};
const lcards=()=>[...$('avl').querySelectorAll('.card')].filter(c=>/leather|Leather|Cap|Jerkin|Courier|Grasshopper/.test(tx(c)));
const items=()=>{const m=/(\d+) of (\d+) items/.exec(tx($('sp')));return m?[+m[1],+m[2]]:null},still=()=>{const m=/Still to find (\d+)/.exec(tx($('avh')));return m?+m[1]:0};
/* 1. one card for all the leather not made */
go({});{const L=lcards(),c=L[0],it=items();
 rec('"Still to find": ONE leather card, the last one',L.length===1&&c===$('avl').lastElementChild,{n:L.length,t:L.map(tx)});
 rec('its words: "4 pieces · made at a forge from leather", "Leather armor", one short text, no joke, no Details, pale',tx(c.querySelector('.tg'))==='4 pieces · made at a forge from leather'&&tx(c.querySelector('.tx>b'))==='Leather armor'&&tx(c.querySelector('.tx>small'))==='Fast and hard-hitting, but no protection.'&&!c.querySelector('.jk')&&!c.querySelector('.hdd')&&c.classList.contains('lk'),tx(c));
 rec('the counts are those of every piece: 36 items in all, and "Still to find" names as many as are missing',it&&it[1]===36&&still()===it[1]-it[0],{it,still:still()})}
for(const w of [800,768]){go({},w);for(const b of $('tab-inv').querySelectorAll('.cfb'))if(b.getAttribute('aria-expanded')!=='true')b.click();tmFit();flush();const c=lcards()[0],lh=e=>Math.round(e.getBoundingClientRect().height/parseFloat(getComputedStyle(e).lineHeight));
 rec('small book '+w+': its tag and its text are one line each',lh(c.querySelector('.tg'))===1&&lh(c.querySelector('.tx>small'))===1,[lh(c.querySelector('.tg')),lh(c.querySelector('.tx>small'))])}
go({armor:['lhelm','lchest','llegs']});{const L=lcards().filter(c=>c.closest('#avl')),it=items();rec('one piece left: "1 piece · made at a forge from leather"; 3 of them count as found',L.length===1&&tx(L[0].querySelector('.tg'))==='1 piece · made at a forge from leather'&&still()===it[1]-it[0],{t:L.map(tx),it,still:still()})}
go({armor:ALL});rec('all four made: no leather card in "Still to find"',![...$('avl').querySelectorAll('.card')].some(c=>/Leather armor/.test(tx(c))));
{go({armor:PL.concat(ALL),perks:Object.keys(PK),relics:Object.keys(RL),save(){for(const k in SH)SAVE.shs[k]=1}});const av=$('avh'),it=items();rec('with everything found: "You have found everything", 36 of 36 items',/found everything/.test(tx(av))&&it&&it[0]===36&&it[1]===36&&!$('avl').children.length,{t:tx(av),it})}
/* 2. an owned leather piece says so */
go({armor:PL.concat(ALL),save(){SAVE.al.helm=2;SAVE.al.lhelm=2;SAVE.aw=['helm','lchest','legs','lboots']}});
{const tg=[...$('invl').querySelectorAll('.card')].filter(c=>c.querySelector('[data-arw]')).map(c=>tx(c.querySelector('.tg')));
 rec('owned pieces: "Helmet · stage 3 of 4" for plate, "Helmet · leather · stage 3 of 4" for leather; no two tags of the eight read the same',tg.includes('Helmet · stage 3 of 4')&&tg.includes('Helmet · leather · stage 3 of 4')&&tg.length===8&&new Set(tg).size===8,tg);
 const c=$('invl').querySelector('[data-arw="lhelm"]').closest('.card');rec('a leather card keeps its tally (3 of 4) and does not repeat the set sentence',!!c.querySelector('.lv')&&c.querySelectorAll('.lv i.o').length===3&&!/All four leather|stops no damage/.test(c.textContent)&&/Its stages add 6% damage/.test(c.textContent)&&/The next stage adds 3% damage: \d+ skill points at a forge/.test(c.textContent),c.textContent.slice(0,400));
 rec('the line above the cards still says what the leather worn does',/Leather: /.test(tx($('invl'))))}
/* (3. "15 slots stay on the first double page" is checked once, in leather-slots: the same hero at the same three sizes, and seven more) */
closeMenu();rec('no errors',!errs().length,errs());
}
}catch(e){rec('THE TEST THREW',false,String(e&&e.stack||e).slice(0,900))}
{const out={steps:BH.steps,data:BH.data,errors:errs()};window.__noCamp=1;const p=document.createElement('pre');p.id='__t';p.textContent='B64['+btoa(unescape(encodeURIComponent(JSON.stringify(out))))+']';document.body.appendChild(p)}
})();
