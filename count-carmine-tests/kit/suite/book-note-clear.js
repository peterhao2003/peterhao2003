/* The note of a fight in the travel book ("Enemies are still here. ...") lies over nothing. Before 2.11.1 it had two lines and lay over the foot of every
left page: the knight's feet on Skills and Inventory, a handwritten line on Race, the strip of points and a corner of the fold on a later page. 2.11.1
made it one slim line with words for the open tab, on the book's lower edge. 2.11.2 shows the left pages whole (see book-foot-whole), and their foot
belongs to the drawings: so the note is a slip on the book's UPPER edge now, right of the tabs, the same place on every page. Seven tabs, every page,
six window widths down to the smallest wide book; it is measured against every thing that lies in the book, not against a list of names (the first
version of this test named a button that does not exist and so never looked at it).
A lesson kept in the test: the drawings of the left pages are painted a little later, in small jobs (TMJ). A test that looks at once sees an empty
page and finds nothing under the note, on a broken game too. So the jobs are finished first, and one check proves that the drawings can be seen (2.11.2) */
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
/* the note of a fight in the travel book ("Enemies are still here ...") is a slip on the book's upper edge and lies over nothing (2.11.1; its place since 2.11.2) */
{const s=document.createElement('style');s.textContent='*{animation:none!important;transition:none!important}';document.head.appendChild(s)}
fresh({d:2,w:[0,2],perks:Object.keys(PK).slice(0,3),relics:Object.keys(RL).slice(0,3),armor:['helm','chest','legs','boots']});
const R=e=>e.getBoundingClientRect(),stage=$('stage');stage.style.maxWidth='none';document.body.style.width='2000px';
/* the drawings of the left pages are painted a little later, in small steps: finish them now */
const flush=()=>{let n=0;while(TMJ.length&&n++<400)tmRush(TMJ[0])};
const show=t=>{openMenu(t);showMenu();mtab=t;render();tmFit();flush()};
/* what of a tab can be seen: the page cuts its tab off a little outside the tab's own box (clip-path: inset(...) on the tab) */
const seenBox=tab=>{const e=$('tab-'+tab),r=R(e),q=/inset\((-?[\d.]+)px (-?[\d.]+)px (-?[\d.]+)px (-?[\d.]+)px\)/.exec(getComputedStyle(e).clipPath||'');if(!q)return {left:-1e9,right:1e9,top:-1e9,bottom:1e9,none:1};return {top:r.top+ +q[1],right:r.right- +q[2],bottom:r.bottom- +q[3],left:r.left+ +q[4]}};
/* how much of what is PAINTED in a tab (every drawing of it that lies on the open pages) lies under a box: pixels that are more than faint */
const under=(tab,box)=>{let n=0,cv=0;const v=seenBox(tab),m=R($('menu'));for(const c of $('tab-'+tab).querySelectorAll('canvas')){const r=R(c);if(r.width<8||c.width<8||r.right<m.left+20||r.left>m.right-20)continue;cv++;
  const x0=Math.max(box.left,r.left,v.left),x1=Math.min(box.right,r.right,v.right),y0=Math.max(box.top,r.top,v.top),y1=Math.min(box.bottom,r.bottom,v.bottom);if(x1-x0<1||y1-y0<1)continue;
  const fx=c.width/r.width,fy=c.height/r.height,px=Math.max(0,Math.floor((x0-r.left)*fx)),py=Math.max(0,Math.floor((y0-r.top)*fy)),pw=Math.max(1,Math.min(c.width-px,Math.ceil((x1-x0)*fx))),ph=Math.max(1,Math.min(c.height-py,Math.ceil((y1-y0)*fy)));
  const d=c.getContext('2d').getImageData(px,py,pw,ph).data;for(let i=3;i<d.length;i+=4)if(d[i]>60)n++}return {n,cv}};
const cut=(a,b)=>Math.max(0,Math.min(a.right,b.right)-Math.max(a.left,b.left))*Math.max(0,Math.min(a.bottom,b.bottom)-Math.max(a.top,b.top));
const TABS=['skills','inv','race','run','save','sound','admin'],want={skills:'skill points now',inv:'your gear',race:'your race'},other='Only skill points',bad=[],seen={},drawn={};let n=0,most=0,lines=0,gapTabs=1e9,gapText=1e9,things=0;
for(const w of [1280,1440,1920,1024,800,760]){stage.style.width=w+'px';
 isle(5,{goal:'clear'});gs.ev=null;enemies=[];foe('skeleton',700);P.sp=2;
 for(const t of TABS){show(t);const pages=tmCount();
  for(let pg=0;pg<pages;pg++){TMP[t]=pg;tmFit();flush();n++;const k=[w,t,'page '+(pg+1)].join(' '),m=$('menu'),M=R(m),u=M.width/1440,ln=$('lockn');
   if(!m.classList.contains('wd')){bad.push([k,'the book is not wide here']);continue}
   if(ln.hidden){bad.push([k,'no note']);continue}
   const b=R(ln),tx=ln.textContent,rg=document.createRange();rg.selectNodeContents(ln);const rows=new Set([...rg.getClientRects()].map(q=>Math.round(q.top/4))).size;
   lines=Math.max(lines,rows);
   if(rows!==1)bad.push([k,'the note has '+rows+' lines',tx]);
   if(tx.indexOf('Enemies are still here.')!==0||tx.indexOf(want[t]||other)<0)bad.push([k,'its words',tx]);
   /* its place: on the book's upper edge, over the right page, the same on every page */
   if((b.bottom-M.top)/u>72||b.left<M.left+M.width/2)bad.push([k,'it is not on the upper edge over the right page',[Math.round((b.left-M.left)/u),Math.round((b.top-M.top)/u),Math.round(b.width/u),Math.round(b.height/u)]]);
   /* #menu cuts off what goes beyond its box: the slip lies inside it */
   if(b.top<M.top-.5||b.right>M.right+.5)bad.push([k,'it leaves the box of the book',[Math.round((b.top-M.top)/u),Math.round((M.right-b.right)/u)]]);
   /* no drawing under it */
   const q=under(t,b);most=Math.max(most,q.n);if(!pg&&w===1440){const c=$('fd-'+t);drawn[t]=c&&!c.hidden&&c.width>1?under(t,R(c)).n:-1}if(q.n>0)bad.push([k,'it lies over a drawing',q]);
   /* nothing else of the book under it: every thing that lies in the book (all but the two sheets of paper, the layer of a turning leaf and the open tab, whose text is looked at below) */
   for(const e of m.children){if(e===ln||e.hidden||e.getAttribute('role')==='tabpanel')continue;const r=R(e),cs=getComputedStyle(e);if(r.width<2||r.height<2||cs.display==='none'||cs.visibility==='hidden')continue;if(r.width>M.width*.9&&r.height>M.height*.9)continue;things++;
    const a=cut(b,r)/(u*u);if(a>2)bad.push([k,'it lies over #'+(e.id||e.tagName),Math.round(a)])}
   /* the tabs: none under it, and room to the last one */
   {const tb=[...m.querySelectorAll('[role=tab]')].filter(x=>!x.hidden&&R(x).width>2);let last=-1e9;for(const x of tb){const r=R(x);if(cut(b,r)/(u*u)>2)bad.push([k,'it lies over the tab '+x.id]);last=Math.max(last,r.right)}
    const gap=(b.left-last)/u;gapTabs=Math.min(gapTabs,gap);if(tb.length<7||gap<16)bad.push([k,'it comes too near the tabs',[tb.length,Math.round(gap)]])}
   /* the text of the page: none under it, and room above the first line of the right page */
   for(const e of $('tab-'+t).querySelectorAll('h3,p,button,.card,small,b,li')){if(!e.offsetParent)continue;const r=R(e);if(r.width<2||r.left>M.right||r.right<M.left)continue;if(cut(b,r)/(u*u)>2){bad.push([k,'it lies over text of the page',(e.textContent||'').slice(0,30)]);break}
    if(r.right>b.left&&r.left<b.right&&r.top>b.top){const gap=(r.top-b.bottom)/u;if(gap<gapText)gapText=gap}}
   if(parseFloat(getComputedStyle(ln).fontSize)<11.5)bad.push([k,'small letters',getComputedStyle(ln).fontSize]);
   seen[w+' '+t+(pg?' p'+(pg+1):'')]=[Math.round((b.left-M.left)/u),Math.round((b.top-M.top)/u),Math.round(b.width/u),Math.round(b.height/u)]}}}
if(gapText<6)bad.push(['all','it comes too near the text of the right page',Math.round(gapText*10)/10]);
rec('in a fight the note is one line on the book\'s upper edge, says what the open tab needs, and lies over nothing: no drawing, no tab, not the pinned note, the buttons, the corners or the text ('+n+' pages: 7 tabs, every page, 6 widths down to the smallest wide book)',n>=54&&things>100&&!bad.length,bad.slice(0,12));
rec('the test can see the drawings: the left pages of Skills, Inventory, Race and Run are painted (more than 20,000 pixels each), and it knows where a page cuts its tab off',['skills','inv','race','run'].every(t=>drawn[t]>20000)&&!seenBox('skills').none,[drawn,getComputedStyle($('tab-skills')).clipPath]);
note('where the note is (left, top, width, height in units of the book)',seen);note('least room between the tabs and the note, in units',Math.round(gapTabs*10)/10);note('least room between the note and the text under it, in units',Math.round(gapText*10)/10);note('most painted pixels under the note',most);
/* the tab buttons themselves change its words */
{stage.style.width='1440px';show('skills');const T=[];for(const t of ['inv','skills','race','run']){$('tb-'+t).click();T.push([t,mtab,$('lockn').textContent])}
 rec('a click on a tab changes the words of the note to that tab\'s',T.every(([t,mt,tx])=>mt===t&&tx.indexOf(want[t]||other)>0),T)}
/* however the book is opened or its tab changed, the note speaks for the tab that is shown. Its words are chosen in render() from mtab, and mtab is set in four
   places (openMenu, toggleMenu, menuAct, and render itself when a fight does not show the tab): each is driven here, with the keys a player uses */
{stage.style.width='1440px';isle(5,{goal:'clear'});gs.ev=null;enemies=[];foe('skeleton',700);P.sp=2;
 const shown=()=>TABS.concat(['next','shop','forge']).filter(k=>!$('tab-'+k).hidden),ok=[],badW=[];
 const chk=how=>{const v=shown(),tx=$('lockn').textContent,w=v.length===1?(want[v[0]]||other):'?',good=menuOpen&&v.length===1&&v[0]===mtab&&!$('lockn').hidden&&tx.indexOf(w)>0;(good?ok:badW).push([how,v.join('+'),mtab,tx.slice(24)])};
 for(const last of ['shop','forge','next']){closeMenu();mtab=last;openMenu();showMenu();chk('opened plainly after '+last)}
 closeMenu();mtab='shop';keysUp();hit('Tab');showMenu();chk('the Tab key');
 hit('i');chk('the I key while it is open');
 hit('i');const closed=!menuOpen;hit('i');showMenu();chk('the I key opens it');
 toggleMenu('race');chk('toggleMenu');menuAct({tab:'run'},'');chk('the action of a tab button');
 mtab='forge';render();chk('a tab that a fight does not show');
 rec('however the book is opened or its tab changed in a fight, the note speaks for the tab that is shown ('+(ok.length+badW.length)+' ways)',ok.length===9&&!badW.length&&closed,{badW,ok,closed});
 note('ways the book was opened or its tab changed (how, tab shown, mtab, words)',ok.concat(badW))}
/* a turning leaf is a copy of the pages: the pinned note and the button go with it, the slip on the book's edge does not */
{show('inv');const q=tmSnap(0),ids=[...q.children].map(e=>e.id||e.tagName);rec('a turning leaf carries the page, its pinned note and its button, and no copy of the slip',!$('lockn').hidden&&ids.includes('tab-inv')&&ids.includes('sp')&&ids.includes('end')&&!ids.includes('lockn'),ids);closeMenu();keysUp()}
/* a narrow window: the note stands in the text and is not hidden */
{stage.style.width='700px';show('skills');const ln=$('lockn');rec('in a narrow window the book is not wide and the note stands in the page',!$('menu').classList.contains('wd')&&!ln.hidden&&getComputedStyle(ln).position!=='absolute',[getComputedStyle(ln).position,ln.hidden]);stage.style.width='1440px'}
/* after the fight: no note */
enemies=[];cleared=true;show('skills');rec('no note once the island is cleared',$('lockn').hidden,{});
rec('no error',!errs().length,errs());
}catch(e){rec('THE TEST THREW',false,String(e&&e.stack||e).slice(0,900))}
{const out={steps:BH.steps,data:BH.data,errors:errs()};window.__noCamp=1;const p=document.createElement('pre');p.id='__t';p.textContent='B64['+btoa(unescape(encodeURIComponent(JSON.stringify(out))))+']';document.body.appendChild(p)}
})();
