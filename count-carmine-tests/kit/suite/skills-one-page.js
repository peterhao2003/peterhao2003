/* The Skills tab is one double page (2.8.0) */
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
/* the Skills tab is ONE double page (the owner, 2026-12-28: "also make it so that the skills tab will fit all skills in one padge"): at every usual width, with every text
   opened, at any level, in a fight or after it, all skills of SK stand on the right page, none leaves it or lies on another, nothing is cut and no letter is tiny */
const MINU=15,MINPX=11.5;      /* the smallest letter of a card: 15 units of the book (13 px in a window of 1280 x 800), and never under 11.5 px on the screen */
{const s=document.createElement('style');s.textContent='*{animation:none!important;transition:none!important}';document.head.appendChild(s)}
fresh({d:3,w:[0,5],perks:Object.keys(PK),relics:Object.keys(RL),armor:['helm','chest','legs','boots'],race:'vampire',save(){SAVE.races=Object.keys(RC)}});
const R=e=>e.getBoundingClientRect(),INK=e=>{if(e.tagName==='IMG'||e.tagName==='BUTTON'||!e.textContent.trim())return R(e);const r=document.createRange();r.selectNodeContents(e);return r.getBoundingClientRect()},   /* INK: where an element's words really are, not its whole row */
 stage=$('stage');stage.style.maxWidth='none';document.body.style.width='2000px';
const show=()=>{openMenu('skills');showMenu();mtab='skills';render();tmFit()};
const LV={worst:[10,9,10,7,10,9]};for(let l=0;l<=10;l++)LV['all'+l]=[l,l,l,l,l,l];
const bad=[],seen={};let n=0,gap=999,minU=99,minPx=99,minWhat='',maxEnd=0;
const fail=(k,what,info)=>{if(bad.length<14)bad.push([k,what,info])};
for(const w of [1280,1440,1920,1024]){stage.style.width=w+'px';
 for(const fight of [0,1])for(const hud of ['simple','open','full'])for(const lv in LV){
  if(fight&&lv!=='worst')continue;
  isle(5,{goal:'clear'});gs.ev=null;enemies=[];if(fight)foe('skeleton',700);else cleared=true;P.sp=fight?2:30;
  SG.pref.hud=hud==='full'?'full':'simple';for(const k in HDO)delete HDO[k];if(hud==='open')for(const s of SK)HDO[hdKeyOf('sk',s.k)]=1;
  SK.forEach((s,i)=>P.sk[s.k]=LV[lv][i]);stats();TMP.skills=0;show();n++;
  const k=[w,fight?'fight':'camp',hud,lv].join(' '),p=$('tab-skills'),m=$('menu'),b=R(p),u=b.width/1244,cs=[...p.querySelectorAll('#sl .card')];
  if(!m.classList.contains('wd')){fail(k,'the book is not wide here',tmW());continue}
  if(tmCount()!==1)fail(k,'double pages',tmCount());
  if(fight&&$('lockn').hidden)fail(k,'the note of a fight is missing');
  if(cs.length!==SK.length)fail(k,'cards',cs.length);
  const B=cs.map(c=>{const r=R(c);return{x:(r.left-b.left)/u,y:(r.top-b.top)/u,w:r.width/u,h:r.height/u}});
  B.forEach((r,i)=>{if(r.x<676||r.x+r.w>678+568||r.y<-1||r.y+r.h>637||r.h<40)fail(k,'card '+SK[i].k+' leaves the right page',[r.x|0,r.y|0,r.w|0,r.h|0]);maxEnd=Math.max(maxEnd,r.y+r.h);
   for(let j=0;j<i;j++){const q=B[j];if(Math.min(r.x+r.w,q.x+q.w)-Math.max(r.x,q.x)>1&&Math.min(r.y+r.h,q.y+q.h)-Math.max(r.y,q.y)>1)fail(k,'cards '+SK[j].k+' and '+SK[i].k+' overlap')}});
  cs.forEach((c,i)=>{const s=SK[i],bt=c.querySelector('button[data-s="'+s.k+'"]'),nm=c.querySelector('.tx>b'),lvE=c.querySelector('.lv'),tx=c.querySelector('.tx>small,.tx>.hdd'),cr=R(c);
   if(!bt||!nm||nm.textContent!==s.n||!lvE||!tx){fail(k,s.k+': name, level, text or button is missing');return}
   const l=P.sk[s.k],want=l>=10?'Highest level':'Upgrade';if(bt.textContent.indexOf(want)!==0||(l<10&&bt.textContent.indexOf(String(scost(l)))<0))fail(k,s.k+': the button does not say its price',bt.textContent);
   const shown=tx.tagName==='DETAILS'?(tx.open?tx.querySelector('.hdf'):tx.querySelector('.hds')):tx;if(hud!=='simple'&&hdPlain(shown.innerHTML)!==hdPlain(uiCw(sgTx(s.d))))fail(k,s.k+': not the whole text',shown.textContent);
   const br=R(bt);gap=Math.min(gap,(br.left-R(lvE).right)/u,(br.left-INK(nm).right)/u);if(br.width/u<100||br.height/u<40)fail(k,s.k+': the button is small',[br.width/u|0,br.height/u|0]);
   const parts=[nm,lvE,shown,c.querySelector('.jk'),bt,c.querySelector('.ic'),c.querySelector('.hdb')].filter(e=>e&&R(e).width>1);
   for(const e of parts){const r=R(e);if(r.left<cr.left-1||r.right>cr.right+1||r.top<cr.top-1||r.bottom>cr.bottom+1)fail(k,s.k+': '+(e.className||e.tagName)+' leaves its card',[(r.left-cr.left)/u|0,(r.top-cr.top)/u|0,r.width/u|0,r.height/u|0]);
    if(e!==bt&&e.scrollWidth>e.clientWidth+1&&e.clientWidth>0&&getComputedStyle(e).display!=='inline')fail(k,s.k+': '+(e.className||e.tagName)+' is cut',[e.scrollWidth,e.clientWidth])}
   /* the button lies on no word, the picture on none either */
   for(const e of parts){if(e===bt)continue;const a=INK(e);for(const o of [bt,c.querySelector('.ic')]){if(o===e)continue;const q=R(o);if(Math.min(a.right,q.right)-Math.max(a.left,q.left)>1&&Math.min(a.bottom,q.bottom)-Math.max(a.top,q.top)>1)fail(k,s.k+': '+(e.className||e.tagName)+' lies under '+(o.className||o.tagName),[(Math.min(a.right,q.right)-Math.max(a.left,q.left))/u|0,(Math.min(a.bottom,q.bottom)-Math.max(a.top,q.top))/u|0])}}
   /* every letter of the card */
   const tw=document.createTreeWalker(c,NodeFilter.SHOW_TEXT);let t;while((t=tw.nextNode())){const e=t.parentElement;if(!t.nodeValue.trim()||e.closest('.tg')||!e.offsetParent)continue;const r=R(e);if(r.width<2||r.height<2)continue;const px=parseFloat(getComputedStyle(e).fontSize);
    if(px/u<minU){minU=px/u;minWhat=(e.className||e.tagName)+' "'+t.nodeValue.trim().slice(0,20)+'"'}minPx=Math.min(minPx,px);if(px/u<MINU||px<MINPX)fail(k,s.k+': small letters',[e.className||e.tagName,r2(px),r2(px/u)])}});
  seen[w]=[r2(u),tmCount(),Math.round(B.reduce((a,r)=>Math.max(a,r.y+r.h),0))]}}
rec('the Skills tab is one double page with every skill on it, in '+n+' situations (4 widths; camp and fight; short, opened and full texts; every level 0 to 10)',n===156&&!bad.length,bad);
rec('the lowest card ends above the foot of the page (636 units), with room to spare',maxEnd>300&&maxEnd<=626,r2(maxEnd));
rec('the smallest letter of a card is at least '+MINU+' units and '+MINPX+' px',minU>=MINU&&minPx>=MINPX,[r2(minU),r2(minPx),minWhat]);
note('per width: px per unit, double pages, where the last card ends',seen);note('the lowest end of a card in all situations',r2(maxEnd));note('smallest room between a name or its tally and the button (units)',r2(gap));note('smallest letter (units, px, where)',[r2(minU),r2(minPx),minWhat]);note('the handwriting is loaded',document.fonts.check('700 20px "Carmine Hand"'));
/* a narrow window is one sheet that scrolls, as before: none of the book's rules reach it */
stage.style.width='700px';SG.pref.hud='simple';isle(5,{goal:'clear'});enemies=[];cleared=true;show();
{const m=$('menu'),cs=[...$('tab-skills').querySelectorAll('#sl .card')],ic=cs[0]&&cs[0].querySelector('.ic'),jk=cs[0]&&cs[0].querySelector('.jk');
 rec('at 700 px the tab is the narrow sheet with all skills, its cards untouched by the new rules',!m.classList.contains('wd')&&cs.length===SK.length&&ic&&getComputedStyle(cs[0]).gridTemplateColumns.indexOf(Math.round(R(ic).width)+'px')===0,[m.className,cs.length,ic&&R(ic).width,cs[0]&&getComputedStyle(cs[0]).gridTemplateColumns]);
 note('narrow: first card',[cs[0]&&getComputedStyle(cs[0]).gridTemplateColumns,ic&&r2(R(ic).width),jk&&getComputedStyle(jk).gridColumn,cs.map(c=>Math.round(R(c).height))])}
rec('no error',!errs().length,errs());
}catch(e){rec('THE TEST THREW',false,String(e&&e.stack||e).slice(0,900))}
{const out={steps:BH.steps,data:BH.data,errors:errs()};window.__noCamp=1;const p=document.createElement('pre');p.id='__t';p.textContent='B64['+btoa(unescape(encodeURIComponent(JSON.stringify(out))))+']';document.body.appendChild(p)}
})();
