/* The number keys open the tabs of the travel book, counted from the left as they are shown (the owner, 2026-12-29: "add the ability to switch between
inv main tabs with 1 2 3 4 5 6 7"). Each tab shows its key in its upper corner. On "Next island" the numbers belong to its cards (Take 1, Go here 2):
no tab shows a key there, and for half a second after a tab's key brought the player there a number chooses nothing. Real key presses: a fight, camp,
the merchant with ten tabs, fields one types into, the player's own keys, the title screen, four widths of the book. A key held down stays one press. Fails on 2.11.2 (18 checks). (2.12.0) */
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
/* the number keys open the tabs of the travel book (2.12.0) */
{const s=document.createElement('style');s.textContent='*{animation:none!important;transition:none!important}';document.head.appendChild(s)}
fresh({d:2,w:[0,2],perks:Object.keys(PK).slice(0,3),relics:Object.keys(RL).slice(0,3),armor:['helm','chest','legs','boots']});
const R=e=>e.getBoundingClientRect(),stage=$('stage');stage.style.maxWidth='none';document.body.style.width='2000px';stage.style.width='1440px';
const has=typeof tbNum==='function';
const tabs=()=>[...$('tabs').children].filter(b=>!b.hidden),ids=()=>tabs().map(b=>b.dataset.tab),keys=()=>tabs().map(b=>b.getAttribute('data-tk')||'-').join('');
/* a real key: down, one picture, up, then a while */
const key=(k,wait)=>{down(k);frames(1/60);up(k);frames(wait===undefined?.1:wait)};
const state=()=>JSON.stringify({tab:mtab,pg:TMP[mtab]|0,sel:tabs().filter(b=>b.getAttribute('aria-selected')==='true').map(b=>b.dataset.tab).join(),shown:[...document.querySelectorAll('#menu [role=tabpanel]')].filter(p=>!p.hidden).map(p=>p.id).join(),open:menuOpen});
const boons=()=>{const all=Object.keys(BOONS),n=all.filter(k=>!BOONS[k].cu),c=all.filter(k=>BOONS[k].cu);return [n[0],n[6],c[0]]};
const fight=t=>{closeMenu();isle(5,{goal:'clear'});gs.ev=null;enemies=[];foe('skeleton',760);cleared=false;P.sp=2;openMenu(t||'inv');showMenu();tmFit();frames(.1)};
const camp=(t,boon)=>{closeMenu();isle(5,{goal:'clear'});gs.ev=null;enemies=[];cleared=true;CUR.forge=1;pending=true;P.sp=9;BOFF=boon===0?null:{ids:boons(),done:boon===2?boons()[0]:null,rr:0};openMenu(t||'inv');showMenu();tmFit();frames(.1)};
const mark=b=>{const c=getComputedStyle(b,'::before');return {content:c.content,fs:parseFloat(c.fontSize)||0,left:parseFloat(c.left),top:parseFloat(c.top),pos:c.position}};

/* ---- 1. in a fight: seven tabs, seven keys ---- */
{fight('inv');const T=ids(),bad=[];
 rec('in a fight the book has seven tabs and each shows its key, 1 to 7 from the left',T.join()==='inv,skills,race,run,save,sound,admin'&&keys()==='1234567'&&tabs().every((b,i)=>mark(b).content.includes('"'+(i+1)+'"')&&b.getAttribute('aria-keyshortcuts')===''+(i+1)),{T,keys:keys(),first:tabs()[0]&&mark(tabs()[0])});
 for(let i=0;i<T.length;i++){key(''+(i+1));const s=JSON.parse(state());if(s.tab!==T[i]||s.sel!==T[i]||s.shown!=='tab-'+T[i]||s.pg!==0||!s.open)bad.push([i+1,T[i],s])}
 rec('every key opens its tab: the tab is chosen, its page is shown, the book stays open',has&&!bad.length,bad.slice(0,4));
 /* the same end as a click on that tab, from every other tab */
 const dif=[];for(const t of T){const from=T[(T.indexOf(t)+3)%T.length];$('tb-'+from).click();frames(.1);key(''+(T.indexOf(t)+1));const a=state();$('tb-'+from).click();frames(.1);$('tb-'+t).click();frames(.1);const b=state();if(a!==b)dif.push([t,a,b])}
 rec('a key ends exactly where a click on the tab ends (tab, page, what is shown)',has&&!dif.length,dif.slice(0,3));
 /* pages: the key of the tab one is on changes nothing, coming back by key starts at its first page */
 $('tb-inv').click();frames(.1);const n=tmCount();tmTurn(1);frames(.6);const p1=TMP.inv|0;key('1');const same=mtab==='inv'&&(TMP.inv|0)===p1;key('2');key('1');
 rec('the key of the open tab changes nothing (Inventory stays on its second page); back by key it starts on the first, as with a click',has&&n>1&&p1===1&&same&&mtab==='inv'&&(TMP.inv|0)===0,{n,p1,same,tab:mtab,pg:TMP.inv});
 const before=state();for(const k of ['8','9','0'])key(k);rec('a number without a tab does nothing (8, 9, 0 with seven tabs)',state()===before,{before,now:state()});
 /* the weapon keys stay what they are outside the book */
 const w0=P.w;key('2');key('1');key('2',0);closeMenu();frames(.6);const w1=P.w;
 rec('1 and 2 pressed in the book change no weapon, in the book or half a second after it is shut',has&&w0===0&&w1===0&&!menuOpen,{w0,w1});
 down('2');frames(1/60);up('2');frames(.5);rec('(and in the fight itself 2 still changes the weapon)',P.w===2,{w:P.w});P.w=0;stats()}

/* ---- 2. camp: nine tabs; on "Next island" the numbers belong to its cards ---- */
{camp('inv',1);const T=ids();
 rec('camp with a forge: nine tabs, keys 1 to 9',T.join()==='next,forge,inv,skills,race,run,save,sound,admin'&&keys()==='123456789',{T,keys:keys()});
 key('2');const a=mtab;key('9');const b=mtab;key('3');const c=mtab;
 rec('2 opens the Forge, 9 the last tab, 3 the Inventory',has&&a==='forge'&&b==='admin'&&c==='inv',{a,b,c});
 $('tb-next').click();frames(.2);const k1=keys(),m1=mark(tabs()[2]).content;
 rec('on "Next island" no tab shows a key',mtab==='next'&&k1==='---------'&&!/\d/.test(m1),{k1,m1});
 key('2');rec('there 2 takes the second boon, as it always did, and the page stays',mtab==='next'&&!!BOFF&&BOFF.done===boons()[1],{tab:mtab,done:BOFF&&BOFF.done});
 /* the hand-off: the key that brings one to "Next island" is not followed by a choice */
 camp('forge',1);key('1',.13);const at=mtab;key('2',.1);const t1=BOFF.done,k2=keys();frames(.45);key('2');const t2=BOFF.done;
 rec('coming to "Next island" by its key, a number pressed right after takes no boon; a little later it does',has&&at==='next'&&t1===null&&k2==='---------'&&t2===boons()[1],{at,t1,t2});
 camp('forge',2);key('1',.13);const at2=mtab;key('1',.1);key('3',.1);const still=menuOpen&&pending&&mtab==='next'&&!NEXT;frames(.45);key('1');
 rec('nor does it choose the way: the book stays open on "Next island"; a little later 1 goes on',has&&at2==='next'&&still&&!menuOpen,{at2,still,open:menuOpen});
 /* a key held down: the browser sends it again and again (40 times in a second and a half here). It stays one press */
 camp('forge',1);down('1');frames(1/60);for(let i=0;i<38;i++){document.body.dispatchEvent(new KeyboardEvent('keydown',{key:'1',repeat:true,bubbles:true,cancelable:true}));frames(.04)}const h1=mtab,h2=BOFF.done,h3=menuOpen;up('1');frames(.1);
 rec('1 held down on the Forge for a second and a half: "Next island" opens, and nothing is taken or chosen',has&&h1==='next'&&h2===null&&h3&&menuOpen&&BOFF.done===null,{h1,h2,h3});
 cut=null;fade=0}

/* ---- 3. ten tabs: the merchant's camp with a forge, on the way on ---- */
{closeMenu();const B4=Object.keys(BOONS).filter(k=>!BOONS[k].cu).slice(0,3);setupStage(6,{s:6,kind:'rest',goal:'rest',th:'autumn',name:TNAMES.autumn[0],haz:'',chest:false,forge:true,shop:[{k:'boon',id:B4[0],cost:6,sold:0},{k:'armor',id:'boots',cost:AR.boots.c,sold:0}]});cut=null;frames(5);P.sp=99;cleared=true;CUR.forge=1;pending=true;BOFF=null;openMenu('inv');showMenu();tmFit();frames(.1);
 const T=ids(),k=keys();key('0');const a=mtab;key('2');const b=mtab;
 rec('ten tabs: the tenth has the key 0, the merchant the key 2',T.length===10&&k==='1234567890'&&a==='admin'&&b==='shop',{T,k,a,b});closeMenu();pending=false}

/* ---- 4. a number typed into a field is not a key of the book ---- */
{fight('admin');const typed=[];
 const type=(el,k,want)=>{try{el.focus()}catch(e){}el.dispatchEvent(new KeyboardEvent('keydown',{key:k,bubbles:true,cancelable:true}));frames(.1);el.dispatchEvent(new KeyboardEvent('keyup',{key:k,bubbles:true}));frames(.05);typed.push([el.id||el.className||el.type,want,mtab])};
 for(const el of [...document.querySelectorAll('#tab-admin input')].slice(0,2))type(el,'3','admin');
 ADM=true;render();frames(.1);for(const el of [...document.querySelectorAll('#tab-admin input')].slice(0,4))type(el,'2','admin');
 $('tb-save').click();frames(.1);for(const el of [...document.querySelectorAll('#tab-save input')].slice(0,3))type(el,'4','save');
 /* and the same key outside a field does open a tab: the test's own proof that these presses would have counted */
 try{document.activeElement.blur()}catch(e){}key('4');const out=mtab;
 rec('a number typed into a field of the Debug tab or the Save tab opens no tab (the same key outside a field does)',typed.length>=3&&typed.every(q=>q[1]===q[2])&&out==='run',{typed,out});
 ADM=false}

/* ---- 5. the player's own keys ---- */
{fight('sound');const slot=document.querySelector('[data-sgk="1:0"]');let got='';
 if(slot){slot.click();frames(.05);const cap=!!SG.cap;key('z');got=JSON.stringify({cap,b:SG.b['1'],tab:mtab})}
 const k1=keys(),lab=tabs()[0].getAttribute('data-tk');key('3');const a=mtab;key('z');const b=mtab;key('3');key('1');const c=mtab;
 rec('"First weapon" moved to Z in Settings: the tab stays while the key is taken, then the first tab shows Z, Z opens it and 1 does nothing',has&&!!slot&&/"z"/.test(got)&&/"tab":"sound"/.test(got)&&lab==='Z'&&k1==='Z234567'&&a==='race'&&b==='inv'&&c==='race',{got,k1,lab,a,b,c});
 /* a number key given to another action is no tab key any more */
 $('tb-sound').click();frames(.1);const s2=document.querySelector('[data-sgk="c:1"]');if(s2){s2.click();frames(.05);key('5')}const k2=keys();$('tb-inv').click();frames(.1);key('5');const d=mtab;
 rec('5 given to the dash: the fifth tab shows no key, and 5 opens nothing',has&&!!s2&&k2==='Z234-67'&&d==='inv',{k2,d,dash:SG.b.c});
 sgReset();frames(.1);rec('all keys back: 1 to 7 again',keys()==='1234567',{k:keys()});closeMenu()}

/* ---- 6. the book of the title screen ---- */
{toTitle();frames(.3);key('tab',.3);const o=menuOpen,T=ids(),k=keys();key('2');const a=mtab;key(''+T.length);const b=mtab;
 rec('on the title screen the book takes the numbers too',has&&o&&k===T.map((x,i)=>''+(i+1)).join('')&&a===T[1]&&b===T[T.length-1],{o,T,k,a,b});closeMenu()}

/* ---- 7. the numbers can be read and touch nothing: four widths ---- */
{const bad=[],sizes=[];for(const w of [1440,1024,800,768,700]){stage.style.width=w+'px';fresh({d:2,w:[0,2]});isle(5,{goal:'clear'});gs.ev=null;enemies=[];cleared=true;CUR.forge=1;pending=true;BOFF=null;openMenu('inv');showMenu();tmFit();frames(.1);
  const wide=$('menu').classList.contains('wd'),W0={};for(const b of tabs()){const m=mark(b),r=R(b),rg=document.createRange();rg.selectNodeContents(b);const tr=rg.getBoundingClientRect(),right=m.left+m.fs*.62,gap=tr.left-r.left-right;W0[b.dataset.tab]=r.width;
    sizes.push(m.fs);if(!(m.fs>=8.4)||m.pos!=='absolute'||!(m.left>=1)||!(m.top>=0)||!(gap>=1)||!(m.top+m.fs<=r.height))bad.push([w,b.dataset.tab,m,Math.round(gap*10)/10])}
  /* the tabs are as wide with their numbers as without (on "Next island" they have none) */
  $('tb-next').click();frames(.1);for(const b of tabs()){if(b.getAttribute('aria-selected')==='true'||b.dataset.tab==='inv')continue;const d=R(b).width-W0[b.dataset.tab];if(Math.abs(d)>.6)bad.push([w,b.dataset.tab,'wider by',d])}
  if(wide!==(w>=768))bad.push([w,'wide?',wide]);closeMenu();pending=false}
 rec('each number stands inside its tab, at least 8.5 dots high, clear of the name, and no tab is wider for it (book of 1440, 1024, 800, 768 as in a window of 800, and the narrow one of 700)',has&&sizes.length>=45&&!bad.length,bad.slice(0,6));note('smallest and largest number, in dots',[Math.min(...sizes),Math.max(...sizes)]);stage.style.width='1440px'}

rec('How to play says it',/number keys open its tabs/.test($('helptx').textContent),{});
rec('no error',!errs().length,errs());
}catch(e){rec('THE TEST THREW',false,String(e&&e.stack||e).slice(0,900))}
{const out={steps:BH.steps,data:BH.data,errors:errs()};window.__noCamp=1;const p=document.createElement('pre');p.id='__t';p.textContent='B64['+btoa(unescape(encodeURIComponent(JSON.stringify(out))))+']';document.body.appendChild(p)}
})();
