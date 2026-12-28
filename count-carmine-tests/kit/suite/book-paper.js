/* The book is never open without its paper (2.7.3) */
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
/* The book is never open without its paper. The owner, 2026-12-28, with a picture of the Inventory tab lying on the bare table, dark ink on dark oak: "fix this bug", "the tab is bugged".
   Two ways led there: the paper still waited for a quiet moment when somebody began to play right after the page's start, and opening the book did not hurry it; and a browser that
   drops its pictures (after sleep, or short of graphics memory) left the two sheets empty for good, because the zoom had not changed. */
window.__noCamp=1;$('stage').style.width='1440px';$('stage').style.maxWidth='none';document.body.style.width='1500px';{const s=document.createElement('style');s.textContent='*{animation:none!important;transition:none!important}';document.head.appendChild(s)}
const PX=document.createElement('canvas');PX.width=PX.height=1;const px=PX.getContext('2d',{willReadFrequently:true});
const al=(id,ux,uy)=>{const c=document.getElementById(id);if(!c||c.width<8)return 0;px.clearRect(0,0,1,1);px.drawImage(c,Math.round(ux/1440*c.width),Math.round(uy/810*c.height),1,1,0,0,1,1);return px.getImageData(0,0,1,1).data[3]};
const paper=()=>({cover:al('tmt',720,60),left:al('tms',380,400),right:al('tms',1050,400)}),there=q=>q.cover>200&&q.left>200&&q.right>200;
const drawn=id=>{const c=document.getElementById(id);if(!c||c.width<8)return 0;let n=0;for(let i=1;i<12;i++)for(let j=1;j<12;j++)if(al2(c,i/12,j/12)>40)n++;return n},al2=(c,u,v)=>{px.clearRect(0,0,1,1);px.drawImage(c,Math.round(u*c.width),Math.round(v*c.height),1,1,0,0,1,1);return px.getImageData(0,0,1,1).data[3]};
const drop=ids=>{for(const id of ids){const c=document.getElementById(id);if(c)c.width=c.width}};   /* what a lost graphics memory leaves: the picture empty, at its size */
const jobs=()=>{let n=0;while(TMJ.length&&n++<400)tmRush(TMJ[0])};
const start=()=>{fresh({d:2,w:[5,2],armor:['helm','chest'],race:'vampire'});isle(5);enemies=[];foe('brute',P.x+300);cleared=false;frames(.2)};
/* 1. somebody plays at once: the paper has been asked for (as the page's start does) but its turn has not come */
start();if(menuOpen)closeMenu();drop(['tmt','tms']);tmZ=0;if(typeof tmPd!=='undefined')tmPd=0;TMJ.length=0;tmPaint(1);
rec('before the book opens the paper only waits its turn',!there(paper())&&TMJ.length>0,{p:paper(),jobs:TMJ.length});
openMenu('inv');const p1=paper();rec('opened in a fight right after the start: the paper is there at once',there(p1)&&$('menu').classList.contains('wd'),p1);
jobs();rec('and the drawing of the hero follows',drawn('fd-inv')>3,drawn('fd-inv'));
/* 2. the browser drops the pictures while the book is shut */
closeMenu();drop(['tmt','tms','fd-inv']);rec('(the pictures are empty now)',!there(paper())&&drawn('fd-inv')===0,paper());
openMenu('inv');const p2=paper();jobs();rec('dropped while it was shut: opening it paints the paper again',there(p2),p2);rec('and the hero\'s drawing',drawn('fd-inv')>3,drawn('fd-inv'));
/* 3. ... and while it lies open: seen within about a second */
drop(['tmt','tms','fd-inv']);const t3=frames(1.3,()=>there(paper()));jobs();const p3=paper();rec('dropped while it lay open: painted again within about a second',there(p3)&&t3<1.25,{p3,t3});rec('with the drawing of the open part',drawn('fd-inv')>3,drawn('fd-inv'));
/* 4. the browser says so itself */
drop(['tmt','tms']);$('tmt').dispatchEvent(new Event('contextrestored'));const p4=paper();rec('the browser reports its pictures restored: painted again at once',there(p4),p4);
/* 5. under the painted book lies a plain one, so that ink never stands on the dark table */
const bg=getComputedStyle($('menu')).backgroundImage;rec('a plain book of leather and paper lies under the painted one',/gradient/.test(bg),bg.slice(0,90));
/* 6. another part, another size, the narrow sheet: nothing breaks */
toggleMenu('skills');jobs();rec('another part keeps the paper',there(paper()),paper());closeMenu();
$('stage').style.width='1100px';openMenu('inv');jobs();rec('a smaller book is painted for its size',there(paper())&&$('menu').classList.contains('wd'),paper());closeMenu();
$('stage').style.width='620px';openMenu('inv');jobs();rec('the narrow sheet opens without the book',!$('menu').classList.contains('wd')&&getComputedStyle($('tmt')).display==='none',{wd:$('menu').classList.contains('wd')});closeMenu();
$('stage').style.width='1440px';openMenu('inv');jobs();rec('and wide again the paper is back',there(paper()),paper());closeMenu();
rec('no error',!errs().length&&!tmErr,{e:errs(),tm:String(tmErr).slice(0,300)});
}catch(e){rec('THE TEST THREW',false,String(e&&e.stack||e).slice(0,900))}
{const out={steps:BH.steps,data:BH.data,errors:errs()};window.__noCamp=1;const p=document.createElement('pre');p.id='__t';p.textContent='B64['+btoa(unescape(encodeURIComponent(JSON.stringify(out))))+']';document.body.appendChild(p)}
})();
