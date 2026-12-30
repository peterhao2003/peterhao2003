/* The words of a card in the travel book run as wide as the card (the owner, 2026-12-29: "you can make the lines longer as in wider").
Until 2.11.2 the text of a card stood in a column of its own beside the button: beside a wide button two or three words to a line, in a small book
one word. Now the button stands beside the name and the small words, and the text has the whole width under them. Looked at: a fight, camp with boons
and a forge, the merchant, in books of 1440, 1024, 800, 768 (a window of 800) and the narrow ones of 700 and 464, every tab with every section
unfolded, every page. The six skills, the
boons to pick and three or four ways on keep a layout of their own in the wide book. Two old flaws went with it: in a small book the two words "Cursed boon" were printed over a long
name, and the tally of the skill with a name of two words stood under its button. Fails on 2.11.2 (five checks). (2.12.0) */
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
/* the words of a card in the travel book run as wide as the card; its button stands beside the name (2.12.0) */
{const s=document.createElement('style');s.textContent='*{animation:none!important;transition:none!important}';document.head.appendChild(s)}
fresh({d:2,w:[0,2],perks:Object.keys(PK).slice(0,3),relics:Object.keys(RL).slice(0,3),armor:['helm','chest','legs','boots']});
const R=e=>e.getBoundingClientRect(),stage=$('stage');stage.style.maxWidth='none';document.body.style.width='2000px';
const flush=()=>{let n=0;while(TMJ.length&&n++<600)tmRush(TMJ[0])};
const vis=e=>e.checkVisibility?e.checkVisibility({checkOpacity:true,checkVisibilityCSS:true}):!!e.offsetParent;
/* the lines of text of a thing, each a box: only what is painted (the long text of a closed "Details" has boxes too, and is not) */
const lines=el=>{const out=[],tw=document.createTreeWalker(el,NodeFilter.SHOW_TEXT),rg=document.createRange();let nd;while((nd=tw.nextNode())){if(!nd.nodeValue.trim()||!nd.parentElement||!vis(nd.parentElement))continue;rg.selectNodeContents(nd);for(const r of rg.getClientRects())if(r.width>.5&&r.height>.5)out.push(r)}return out};
/* the ink of a line: a line's box is taller than its letters (this hand has long strokes), so a fifth is left off above and below */
const ink=r=>({left:r.left,right:r.right,top:r.top+r.height*.2,bottom:r.bottom-r.height*.2});
const hit=(a,b)=>Math.max(0,Math.min(a.right,b.right)-Math.max(a.left,b.left))*Math.max(0,Math.min(a.bottom,b.bottom)-Math.max(a.top,b.top));
const boons=()=>{const all=Object.keys(BOONS),n=all.filter(k=>!BOONS[k].cu),c=all.filter(k=>BOONS[k].cu);return [n[0],n[6],c[0]]};
const ST={fight(){isle(5,{goal:'clear'});gs.ev=null;enemies=[];foe('skeleton',760);cleared=false;P.sp=2;openMenu('inv');showMenu()},
  camp(){isle(5,{goal:'clear'});gs.ev=null;enemies=[];cleared=true;CUR.forge=1;pending=true;P.sp=9;BOFF={ids:boons(),done:null,rr:0};openMenu('inv');showMenu()},
  merchant(){const B4=Object.keys(BOONS).filter(k=>!BOONS[k].cu).slice(0,3);setupStage(6,{s:6,kind:'rest',goal:'rest',th:'autumn',name:TNAMES.autumn[0],haz:'',chest:false,forge:false,shop:[{k:'boon',id:B4[0],cost:6,sold:0},{k:'boon',id:B4[1],cost:20,sold:0},{k:'boon',id:B4[2],cost:2,sold:0},{k:'armor',id:'boots',cost:AR.boots.c,sold:0}]});cut=null;frames(5);P.sp=99;openMenu('shop');showMenu()}};
const unfold=t=>{for(let i=0;i<14;i++){const b=[...$('tab-'+t).querySelectorAll('.cfb')].find(b=>b.getAttribute('aria-expanded')!=='true');if(!b)break;b.click()}tmFit();flush()};
const narrow=[],over=[],small=[],tally=[],outside=[],onname=[],pages={};let cards=0,withBtn=0,kept=0,keptBtn=0,smallN=0,tallyN=0;
for(const w of [1440,1024,800,768,700,464]){stage.style.width=w+'px';
 for(const st in ST){closeMenu();pending=false;ST[st]();tmFit();const wide=$('menu').classList.contains('wd'),tabs=[...$('menu').querySelectorAll('[role=tab]')].filter(b=>!b.hidden).map(b=>b.id.slice(3));
  for(const t of tabs){$('tb-'+t).click();tmFit();unfold(t);const n=wide?tmCount():1;pages[w+' '+st+' '+t]=n;
   for(let pg=0;pg<n;pg++){if(wide){TMP[t]=pg;tmFit();flush()}const M=R($('menu')),u=M.width/1440;
    for(const c of $('tab-'+t).querySelectorAll('.card')){if(!vis(c))continue;const cr=R(c);if(wide&&(cr.right<M.left+20||cr.left>M.right-20))continue;   /* a page waiting to the left or right */
     const tx=c.querySelector(':scope>.tx');if(!tx)continue;const d=tx.querySelector(':scope>small,:scope>.hdd'),bt=tx.querySelector(':scope>.bt'),nm=tx.querySelector(':scope>b'),tg=tx.querySelector(':scope>.tg'),lv=tx.querySelector(':scope>.lv'),jk=tx.querySelector(':scope>.jk');
     const tr=R(tx),name=(nm?nm.textContent:'').slice(0,18),row=[w,st,t,pg+1,name];
     /* three kinds keep a layout of their own in the wide book: the six skills (one page), the boons to pick (a small button), three or four ways on */
     const own=wide&&(!!c.closest('#tab-skills')||!!c.closest('#bnl')||(!!c.closest('#rtl')&&$('rtl').children.length>=3));
     /* the small words beside a name (a boon to pick has them there) never stand on it; where they are kept for screen readers only they are one dot wide and not looked at */
     if(nm&&tg&&vis(tg)&&R(tg).width>2){const N=lines(nm).map(ink);const a=lines(tg).reduce((s,r)=>s+N.reduce((q,n)=>q+hit(ink(r),n),0),0);if(a>1.5)onname.push(row.concat(Math.round(a)))}
     cards++;if(bt)withBtn++;if(own){kept++;if(bt)keptBtn++}
     if(d&&!own&&R(d).width<tr.width-1.5)narrow.push(row.concat(Math.round(R(d).width),Math.round(tr.width)));
     if(bt){const bb=R(bt);for(const [what,el] of [['name',nm],['small words',tg&&vis(tg)?tg:null],['text',d],['joke',jk]]){if(!el)continue;const a=lines(el).reduce((s,r)=>s+hit(bb,ink(r)),0);if(a>1.5)over.push(row.concat(what,Math.round(a)))}
      if(lv&&vis(lv)&&hit(bb,R(lv))>1.5)over.push(row.concat('tally'));
      if(bb.right>cr.right+1.5||bb.left<tr.left-1.5)outside.push(row.concat(Math.round(bb.left-tr.left),Math.round(bb.right-cr.right)));
      if(lv&&vis(lv)&&!own){tallyN++;const lr=R(lv);if(Math.abs(lr.right-tr.right)>1.5||lr.bottom>bb.top+.6)tally.push(row.concat(Math.round(lr.right-tr.right),Math.round(lr.bottom-bb.top)))}
      if(wide&&M.width<1000&&tg&&vis(tg)&&!own){smallN++;if(R(tg).width<tr.width-1.5)small.push(row.concat(Math.round(R(tg).width),Math.round(tr.width)))}}}}}}}
closeMenu();
rec('the text of a card is as wide as the card, also where a button stands (a fight, camp with boons and a forge, the merchant; books of 1440, 1024, 800, 768 as in a window of 800, and the narrow ones of 700 and 464; every tab, every section unfolded, every page)',cards>900&&withBtn>400&&!narrow.length,{cards,withBtn,narrow:narrow.slice(0,8),all:narrow.length});
rec('no button stands on a name, the small words, a text, a joke or the tally',withBtn>400&&!over.length,over.slice(0,8));
rec('the small words of a card never stand on its name (in a small book "Cursed boon" was printed over "Blood Pact")',!onname.length,onname.slice(0,6));
rec('a button stays inside its card',!outside.length,outside.slice(0,6));
rec('the tally keeps its corner, and the button stands under it',tallyN>60&&!tally.length,{tallyN,tally:tally.slice(0,6)});
rec('in a small book (800 and 768) the small words run under the name and the button, not word by word beside it',smallN>80&&!small.length,{smallN,small:small.slice(0,6)});
rec('three kinds keep their own layout in the wide book and were looked at too: the six skills, the boons to pick, the ways on',kept>40&&keptBtn>40,{kept,keptBtn});
/* fewer pages: with wider lines the cards are shorter. Forge and Inventory only: what "Next island" needs depends on the two islands the dice offer */
{const P=k=>pages[k],got=[P('1440 camp forge'),P('1440 camp inv'),P('800 camp forge'),P('800 camp inv'),P('768 camp forge'),P('768 camp inv')];
 /* at 768 a sharp screen (two dots to a unit) breaks one line elsewhere and needs 4 pages for the Forge where a plain one needs 3: at most 4 holds for both */
 rec('the camp needs fewer pages, every section unfolded: Forge 2 and Inventory 6 at 1440 (3 and 7 in 2.11.2), 3 and 8 at 800 (4 and 10), at most 4 and 9 in the small book of 768 (5 and 10)',got[0]<=2&&got[1]<=6&&got[2]<=3&&got[3]<=8&&got[4]<=4&&got[5]<=9,got);
 note('pages of every tab, as [book, where, tab]: pages',pages)}
/* the six skills stay on one page, whatever they say */
{const one=[];for(const w of [1440,1024]){stage.style.width=w+'px';ST.camp();$('tb-skills').click();tmFit();for(const d of $('tab-skills').querySelectorAll('details.hdd'))d.open=true;tmFit();flush();one.push([w,tmCount()]);closeMenu();pending=false}
 rec('the Skills tab still fits on one page with every text opened (1440 and 1024)',one.every(q=>q[1]===1),one)}
rec('no error',!errs().length,errs());
}catch(e){rec('THE TEST THREW',false,String(e&&e.stack||e).slice(0,900))}
{const out={steps:BH.steps,data:BH.data,errors:errs()};window.__noCamp=1;const p=document.createElement('pre');p.id='__t';p.textContent='B64['+btoa(unescape(encodeURIComponent(JSON.stringify(out))))+']';document.body.appendChild(p)}
})();
