/* A section of the travel book that is opened or folded stays in sight: the book turns to the page its heading now lies on. (On the second double page
of Run, opening "Difficulty" made room on the first one: its heading went back there and the book stayed where it was.) Every section of seven tabs,
pressed twice, with few and with many things owned (2.11.1) */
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
/* a section of the travel book that is opened or folded stays in sight: the book turns to the page its heading now lies on (2.11.1) */
{const s=document.createElement('style');s.textContent='*{animation:none!important;transition:none!important}';document.head.appendChild(s)}
const R=e=>e.getBoundingClientRect(),stage=$('stage');stage.style.maxWidth='none';document.body.style.width='2000px';stage.style.width='1440px';
const seenBox=tab=>{const e=$('tab-'+tab),r=R(e),q=/inset\((-?[\d.]+)px (-?[\d.]+)px (-?[\d.]+)px (-?[\d.]+)px\)/.exec(getComputedStyle(e).clipPath||'');if(!q)return null;return {top:r.top+ +q[1],right:r.right- +q[2],bottom:r.bottom- +q[3],left:r.left+ +q[4]}};
/* in sight: the middle of the heading's name lies in what the page shows of its tab */
const inSight=(tab,h)=>{const v=seenBox(tab),r=R(h);if(!v||r.width<2)return false;const x=r.left+Math.min(r.width,120)/2,y=(r.top+r.bottom)/2;return x>v.left&&x<v.right&&y>v.top&&y<v.bottom};
const heads=tab=>[...$('tab-'+tab).querySelectorAll('h3')].filter(h=>h.querySelector('.cfb')&&h.offsetParent);
const head=(tab,k)=>heads(tab).find(h=>cfKey(h)===k);
const setup=(big)=>{fresh({d:2,w:[0,2],perks:Object.keys(PK).slice(0,big?99:2),relics:Object.keys(RL).slice(0,big?99:2),armor:['helm','chest','legs','boots'],save(){if(big){for(const k of Object.keys(SH))SAVE.shs[k]=1;SAVE.races=Object.keys(RC)}}});
 isle(5,{goal:'clear'});gs.ev=null;enemies=[];cleared=true;P.sp=30;CFO=null;sgSet('cfold','')};
const show=t=>{openMenu(t);showMenu();mtab=t;render();tmFit()};
const bad=[],moved=[],seen={};let n=0,twoPage=0;
for(const big of [0,1])for(const tab of ['inv','skills','race','run','save','sound','admin']){setup(big);show(tab);const keys=heads(tab).map(cfKey);seen[tab+(big?' full':'')]=[tmCount(),keys.length];if(tmCount()>1)twoPage++;
 for(const k of keys){
  /* from the book's own first state each time: go to the page the heading is on, as a player who wants to press its arrow */
  setup(big);show(tab);let h=head(tab,k);if(!h){bad.push([tab,k,'heading gone']);continue}
  tmSeek(h);if(!inSight(tab,h)){bad.push([tab,k,'cannot be brought in sight before the click',TMP[tab]|0]);continue}
  for(const step of ['first press','second press']){const p0=TMP[tab]|0,b=h.querySelector('.cfb'),was=b.getAttribute('aria-expanded');b.click();n++;
   h=head(tab,k);if(!h){bad.push([tab,k,step,'heading gone']);break}
   const b2=h.querySelector('.cfb');if(!b2||b2.getAttribute('aria-expanded')===was){bad.push([tab,k,step,'the arrow did nothing']);break}
   if((TMP[tab]|0)!==p0)moved.push([tab+(big?' full':''),k,step,p0+1,(TMP[tab]|0)+1]);
   if(!inSight(tab,h))bad.push([tab+(big?' full':''),k,step,'the heading is not on the page shown',{page:(TMP[tab]|0)+1,of:tmCount(),x:Math.round((R(h).left-R($('menu')).left))}])}}}
rec('after an arrow is pressed its heading is on the page the book shows, opened and folded again ('+n+' presses: every section of 7 tabs, with few and with many things owned)',n>=40&&!bad.length,bad.slice(0,12));
rec('the case is in it: tabs with more than one double page, and presses after which the book had to turn',twoPage>=2&&moved.length>=1,{twoPage,moved:moved.slice(0,8)});
note('double pages and sections per tab',seen);note('presses after which the book turned (tab, section, press, from page, to page)',moved.slice(0,20));
/* the owner's case by hand: the second double page of Run, "Difficulty" */
{setup(0);show('run');const h=head('run','run:Difficulty');tmSeek(h);const p0=(TMP.run|0)+1;h.querySelector('.cfb').click();const h2=head('run','run:Difficulty');
 rec('Run, "Difficulty", pressed where it lies folded: it is in sight afterwards, and so is the first line of its text',inSight('run',h2)&&cfBody(h2).some(e=>e.offsetParent&&inSight('run',e)),{from:p0,to:(TMP.run|0)+1,pages:tmCount()})}
/* a narrow window has no pages: the arrow still works and nothing breaks */
{stage.style.width='700px';setup(0);show('run');const h=head('run','run:Difficulty'),b=h.querySelector('.cfb'),was=b.getAttribute('aria-expanded');b.click();rec('in a narrow window the arrow opens its section as before',head('run','run:Difficulty').querySelector('.cfb').getAttribute('aria-expanded')!==was&&!$('menu').classList.contains('wd'),{});stage.style.width='1440px'}
rec('no error',!errs().length,errs());
}catch(e){rec('THE TEST THREW',false,String(e&&e.stack||e).slice(0,900))}
{const out={steps:BH.steps,data:BH.data,errors:errs()};window.__noCamp=1;const p=document.createElement('pre');p.id='__t';p.textContent='B64['+btoa(unescape(encodeURIComponent(JSON.stringify(out))))+']';document.body.appendChild(p)}
})();
