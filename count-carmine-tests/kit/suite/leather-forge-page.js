/* leather armor, the Forge page of the camp book (release 2.18.0): ONE section "Armor" with the switch Plate · Leather; which list shows first and when it turns; the words of the cards ("Helmet · you have 0 of 6 leather", a greyed "Make it" with the number, plate cards alike with iron); no name broken inside a word and no button outside its card at four sizes of the book. On a game without the leather armor the first check fails by name and the rest is skipped. */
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
/* m1/forge.js: the Forge page's one Armor section with its switch, and the words of its cards. Photo-kit form (body only) */
{const s=document.createElement('style');s.textContent='*{animation:none!important;transition:none!important}';document.head.appendChild(s)}
const stage=$('stage');stage.style.maxWidth='none';document.body.style.width='2000px';
const flush=()=>{let n=0;while(TMJ.length&&n++<600)tmRush(TMJ[0])},tx=e=>e?e.textContent.replace(/\s+/g,' ').trim():'';
const ALL=['lhelm','lchest','llegs','lboots'],PL=['helm','chest','legs','boots'];
const go=(o,sp,w)=>{fresh(Object.assign({d:1,w:[0,1]},o));isle(5,{kind:'rest',goal:'rest',th:'dusk',name:'Rest',forge:true});cleared=true;P.sp=sp===undefined?120:sp;stage.style.width=(w||1440)+'px';openMenu('forge');showMenu();tmFit();flush()};
const showing=()=>$('fgtl')&&!$('fgtl').hidden?'l':'p',sw=k=>$(k==='l'?'fgsl':'fgsp');
const heads=()=>[...$('tab-forge').querySelectorAll('h3')].map(h=>(h.firstChild&&h.firstChild.nodeType===3?h.firstChild.nodeValue:h.textContent).trim());
/* 1. one section */
go({});
rec('the Forge page has three sections: Enhance a weapon, Armor, Make a weapon; no section "Leather armor"',heads().join('|')==='Enhance a weapon|Armor|Make a weapon'&&!('forge:Leather armor' in CFT),heads());
rec('the Armor heading holds the switch: two buttons, Plate and Leather',!!$('fgsw')&&!!$('fgsw').closest('h3')&&tx(sw('p'))==='Plate'&&tx(sw('l'))==='Leather'&&/^Armor\s*Plate\s*·\s*Leather/.test(tx($('fgsw').closest('h3'))),$('fgsw')&&tx($('fgsw').closest('h3')));
rec('one list shows at a time (the other is in the page, hidden)',$('fgal').hidden!==$('fgtl').hidden&&$('fgal').querySelectorAll('.card').length===4&&$('fgtl').querySelectorAll('.card').length===4);
/* 2. which list shows first */
const first=[];
go({},0);first.push(['nothing can be made, first visit',showing(),'p']);
go({save(){SAVE.mat.leather=9}},0);first.push(['9 leather, no blueprint',showing(),'l']);
go({save(){SAVE.mat.leather=9;SAVE.bp.helm=1;SAVE.mat.iron=12}},0);first.push(['9 leather and a blueprint with iron (both)',showing(),'p']);
go({save(){SAVE.bp.helm=1;SAVE.mat.iron=12}},0);first.push(['only plate can be made',showing(),'p']);
go({armor:ALL},3);first.push(['four leather pieces and 3 points (leather can be raised, nothing else)',showing(),'l']);
go({armor:PL.concat(ALL)},3);first.push(['eight pieces and 3 points (both can be raised)',showing(),'p']);
go({armor:PL,save(){SAVE.mat.leather=6}},0);first.push(['four plate, no points, 6 leather',showing(),'l']);
rec('which list shows first: the one in which a piece can be made or raised now; both or neither: Plate at first',first.every(q=>q[1]===q[2]),first);
/* 3. a press holds while the page is drawn again, and the other word carries the mark */
go({save(){SAVE.mat.leather=9}},0);const a0=showing();sw('p').click();flush();const a1=showing();render();render();const a2=showing();
rec('only leather can be made: it opens on Leather; a press on Plate shows Plate and it stays when the page is drawn again',a0==='l'&&a1==='p'&&a2==='p',{a0,a1,a2});
rec('the word that is not showing carries the mark when something can be made there (Leather), and says so to a screen reader',sw('l').classList.contains('can')&&!sw('p').classList.contains('can')&&/can make/.test(sw('l').getAttribute('aria-label'))&&getComputedStyle(sw('l'),'::after').content!=='none',{l:sw('l').className,al:sw('l').getAttribute('aria-label')});
sw('l').click();flush();rec('back to Leather: the showing word is pressed, no mark on either (plate has nothing to make)',showing()==='l'&&sw('l').getAttribute('aria-pressed')==='true'&&sw('p').getAttribute('aria-pressed')==='false'&&!sw('l').classList.contains('can')&&!sw('p').classList.contains('can'));
go({},0);sw('l').click();flush();const b1=showing();openMenu('inv');openMenu('forge');const b2=showing();closeMenu();openMenu('forge');showMenu();const b3=showing();
rec('nothing can be made: the list the player chose last stays, over a change of tab and over closing the book on the same island',b1==='l'&&b2==='l'&&b3==='l',{b1,b2,b3});
SAVE.bp.helm=1;SAVE.mat.iron=12;render();const b4=showing();rec('when the answer changes (a blueprint and iron arrive: only plate can be made) the page turns to that list',b4==='p',{b4});
go({},0);rec('a new island begins with Plate again',showing()==='p');
rec('the switch changes nothing on the hero or in the save',!('fgSw' in P)&&!('fgSw' in SAVE)&&Object.keys(P).filter(k=>/^fg/.test(k)).length===0);
/* 4. the words */
go({},120);sw('l').click();flush();
const info0=tx($('fga'));
rec('leather info line, said once: no blueprint, who sells it, how much he has, what all four do (numbers from LTH)',info0==='No blueprint needed: the merchant sells leather. You have 0. All four: '+Math.round(LTH.setSp*100)+'% faster, +'+Math.round(LTH.setDm*100)+'% damage, '+Math.round(LTH.set*100)+'% less health.',info0);
{const cs=[...$('fgtl').querySelectorAll('.card')],tg=cs.map(c=>tx(c.querySelector('.tg'))),bt=cs.map(c=>c.querySelector('button')),all=tx($('fgtl'))+' '+cs.map(c=>c.textContent).join(' ');
 rec('0 leather: tags "Helmet · you have 0 of 6 leather" ..., every card pale, every button a greyed "Make it" with the number',tg.join('|')==='Helmet · you have 0 of 6 leather|Chestplate · you have 0 of 10 leather|Leggings · you have 0 of 8 leather|Boots · you have 0 of 7 leather'&&cs.every(c=>c.classList.contains('lk'))&&bt.every((b,i)=>b&&b.disabled&&/^Make it: ?\d+ leather$/.test(tx(b))&&tx(b).includes(String(AR[ALL[i]].lth))),{tg,bt:bt.map(tx)});
 rec('no card repeats the set sentence or "Leather stops no damage", also not in its Details',!/All four leather|stops no damage|together/.test(all),all.slice(0,300));
 rec('no button says "You need"',!/You need \d+ more/.test(tx($('tab-forge'))))}
go({save(){SAVE.mat.leather=9}},120);
{const cs=[...$('fgtl').querySelectorAll('.card')],tg=cs.map(c=>tx(c.querySelector('.tg'))),bt=cs.map(c=>c.querySelector('button'));
 rec('9 leather: opens on Leather; helmet, leggings, boots can be made (not pale, "you have the leather"), the jerkin not (pale, "you have 9 of 10 leather")',showing()==='l'&&tg.join('|')==='Helmet · you have the leather|Chestplate · you have 9 of 10 leather|Leggings · you have the leather|Boots · you have the leather'&&cs.map(c=>c.classList.contains('lk')?1:0).join('')==='0100'&&bt.map(b=>b.disabled?1:0).join('')==='0100',{tg,lk:cs.map(c=>c.className)});
 rec('leather info line counts the leather',/You have 9\./.test(tx($('fga'))),tx($('fga')));
 window.__noCamp=0;bt[0].click();rec('the button starts the work on the Grudge Cap and closes the book',!!FG&&FG.ar==='lhelm'&&!menuOpen);FG=null;window.__noCamp=1}
go({save(){SAVE.bp.helm=1;SAVE.bp.chest=1;SAVE.mat.iron=12}},120);
{const cs=[...$('fgal').querySelectorAll('.card')],tg=cs.map(c=>tx(c.querySelector('.tg'))),bt=cs.map(c=>c.querySelector('button'));
 rec('plate, 12 iron: helmet (7) can be made, the chestplate (15) says "you have 12 of 15 iron" with a greyed "Make it", the others have no blueprint',showing()==='p'&&tg[0]==='Helmet · you have the blueprint'&&tg[1]==='Chestplate · you have 12 of '+AR.chest.fe+' iron'&&/no blueprint yet/.test(tg[2])&&!bt[0].disabled&&bt[1].disabled&&/^Make it: ?\d+ iron$/.test(tx(bt[1]))&&!bt[2],{tg,bt:bt.map(tx)});
 rec('the plate info line is the live game\'s',/^You make a piece from iron with its blueprint\./.test(tx($('fga'))),tx($('fga')))}
/* 5. no name breaks inside a word, the heading is one line, a button stays in its card: every state, both lists, three sizes */
const ST={'nothing owned, 0':{save(){SAVE.bp.helm=1;SAVE.bp.chest=1;SAVE.mat.iron=3}},'blueprints for all, 99 iron, 99 leather':{save(){for(const k of PL)SAVE.bp[k]=1;SAVE.mat.iron=99;SAVE.mat.leather=99}},
 'blueprints for all, 0 iron':{save(){for(const k of PL)SAVE.bp[k]=1;SAVE.mat.iron=0}},'all owned, stage 1':{armor:PL.concat(ALL)},'all owned, stage 3':{armor:PL.concat(ALL),save(){for(const k of PL.concat(ALL))SAVE.al[k]=2}},'all owned, stage 4':{armor:PL.concat(ALL),save(){for(const k of PL.concat(ALL))SAVE.al[k]=3}}};
const broken=[],outside=[],tall=[],onname=[],seal=[];let names=0,seals=0;
const R=e=>e.getBoundingClientRect();
for(const sn in ST)for(const sp of [0,120])for(const w of [1440,1024,800,768])for(const hud of ['simple','full']){if(hud==='full'&&(sp===0||w===1024))continue;sgSet('hud',hud);go(ST[sn],sp,w);
 for(const L of ['p','l']){if(showing()!==L){sw(L).click();flush()}tmFit();flush();
  const h=$('fgsw').closest('h3'),hl=new Set([...h.querySelectorAll('button,.fsw')].map(e=>Math.round(R(e).top)));const lh=parseFloat(getComputedStyle(h).fontSize);if(R(h).height>lh*1.6)tall.push([sn,w,L,Math.round(R(h).height),Math.round(lh)]);
  for(const c of $(L==='l'?'fgtl':'fgal').querySelectorAll('.card')){const b=c.querySelector('.tx>b'),bt=c.querySelector('.tx>.bt'),t=b.firstChild;names++;let off=0;
   for(const wd of b.textContent.split(/(\s+)/)){if(wd.trim()){const rg=document.createRange();rg.setStart(t,off);rg.setEnd(t,off+wd.length);if(rg.getClientRects().length>1)broken.push([sn,sp,w,hud,tx(b),wd])}off+=wd.length}
   if(bt){const bb=R(bt),cr=R(c);for(const q of bt.querySelectorAll('button')){const pr=q.querySelector('.pr');if(!pr)continue;seals++;const qr=R(q),sr=R(pr),tw=document.createTreeWalker(q,NodeFilter.SHOW_TEXT);let wr=null,nd;while((nd=tw.nextNode()))if(nd.parentElement===q&&nd.nodeValue.trim()){const rg=document.createRange();rg.selectNodeContents(nd);wr=rg.getBoundingClientRect()}
     /* the seal stands BESIDE the button's words (its middle within their line, right of them), and the button is one line high */
     if(!wr||sr.left<wr.right-1.5||Math.abs((sr.top+sr.bottom)/2-(wr.top+wr.bottom)/2)>wr.height*.5||qr.height>wr.height*2.4)seal.push([sn,sp,w,hud,tx(b),tx(q),Math.round(qr.height),wr&&Math.round(wr.height)])}if(bb.right>cr.right+1.5||bb.left<R(c.querySelector('.tx')).left-1.5)outside.push([sn,sp,w,hud,tx(b)]);const rg=document.createRange();rg.selectNodeContents(b);for(const q of rg.getClientRects())if(Math.min(q.right,bb.right)-Math.max(q.left,bb.left)>1.5&&Math.min(q.bottom-q.height*.2,bb.bottom)-Math.max(q.top+q.height*.2,bb.top)>1.5)onname.push([sn,sp,w,hud,tx(b)])}}}}
sgSet('hud','simple');closeMenu();
rec('no name of an armor card breaks inside a word (plate and leather; nothing owned, makeable, too little, owned at stages 1, 3, 4; with and without points; books of 1440, 1024, 800, 768; simple and full detail)',names>500&&!broken.length,{names,broken:broken.slice(0,10),all:broken.length});
rec('a button stays inside its card and never stands on the name',!outside.length&&!onname.length,{outside:outside.slice(0,6),onname:onname.slice(0,6)});
rec('a seal with a number (iron, leather, skill points) stands beside the words of its button, on their line',seals>150&&!seal.length,{seals,seal:seal.slice(0,8),all:seal.length});
rec('the Armor heading is one line at every size',!tall.length,tall.slice(0,6));
rec('no errors',!errs().length,errs());
}
}catch(e){rec('THE TEST THREW',false,String(e&&e.stack||e).slice(0,900))}
{const out={steps:BH.steps,data:BH.data,errors:errs()};window.__noCamp=1;const p=document.createElement('pre');p.id='__t';p.textContent='B64['+btoa(unescape(encodeURIComponent(JSON.stringify(out))))+']';document.body.appendChild(p)}
})();
