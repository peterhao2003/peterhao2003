/* leather armor, the merchant's low leather card and three neighbours (release 2.18.0): the card's words in every state ("15 of 15 left here", "For leather armor. You have 0.", Buy 1 / Buy 5, Sold out, the cat's discount); the Debug tab's "Wear" for a leather piece over plate; the old forge bench's words for leather (cut and stitch, "is made" / "are made"); "Grudge +40%" at the health bar of the simple screen; the bottom row of the screen with the leather box. (The Grudge on the full screen is a row of bars now: the test leather-bars has it.) On a game without the leather armor the first check fails by name and the rest is skipped. */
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
/* helper m2 (leather, round 2): the merchant's leather card in every state, the Debug tab's "Wear", the forge's words, the Grudge under the bars.
   Photo-kit form (body only): cd / && bash S/bh/t.sh S/t71/m2/m2-leather.js <page.html> */
const REST=o=>{isle(5,Object.assign({kind:'rest',goal:'rest',th:'dusk',name:'Rest',forge:true},o||{}));cut=null;fade=0;cleared=true;P.hurt=0;enemies=[]};
const txt=e=>e?e.textContent.replace(/\s+/g,' ').trim():'';
const cardNow=()=>{openMenu('shop');showMenu();render();const c=document.querySelector('#shl .card.lsc')||[...document.querySelectorAll('#shl .card')].find(q=>/^Leather$/.test(txt(q.querySelector('.tx>b'))));
 return c?{cls:c.className,tag:txt(c.querySelector('.tg')),name:txt(c.querySelector('.tx>b')),text:txt(c.querySelector('.tx>small')),joke:txt(c.querySelector('.jk')),btn:[...c.querySelectorAll('button')].map(b=>({t:b.innerHTML.replace(/<s class="op">(\d+)<\/s>/,' ~$1~ ').replace(/<[^>]*>/g,' ').replace(/\s+/g,' ').trim(),off:b.disabled}))}:null};
/* ---- 1 the merchant's card */
fresh({d:1,w:[0,1]});REST();P.sp=120;const LT=()=>CUR.shop.find(q=>q.k==='leather');
const c1=cardNow();note('card fresh',c1);
rec('fresh: tag "15 of 15 left here", text "For leather armor. You have 0.", buttons "Buy 1" 10 and "Buy 5" 50',c1&&c1.tag==='15 of 15 left here'&&c1.text==='For leather armor. You have 0.'&&c1.btn.length===2&&/^Buy 1 :? ?10/.test(c1.btn[0].t)&&/^Buy 5 :? ?50/.test(c1.btn[1].t)&&!c1.btn[0].off&&!c1.btn[1].off,c1);
rec('the card says neither "Material" nor "yours forever", and has no line more',c1&&!/Material|forever/.test(c1.tag+c1.text)&&!c1.joke,c1);
LT().left=9;SAVE.mat.leather=6;const c2=cardNow();note('card 9 left',c2);rec('9 left: "9 of 15 left here", "You have 6."',c2.tag==='9 of 15 left here'&&c2.text==='For leather armor. You have 6.'&&/^Buy 5/.test(c2.btn[1].t),c2);
LT().left=3;SAVE.mat.leather=12;const c3=cardNow();note('card 3 left',c3);rec('3 left: "3 of 15 left here", the second button is "Buy 3" for 30',c3.tag==='3 of 15 left here'&&/^Buy 3 :? ?30/.test(c3.btn[1].t),c3);
LT().left=1;const c3b=cardNow();note('card 1 left',c3b);rec('1 left: one button only',c3b.tag==='1 of 15 left here'&&c3b.btn.length===1&&/^Buy 1/.test(c3b.btn[0].t),c3b);
LT().left=0;LT().sold=1;SAVE.mat.leather=15;const c4=cardNow();note('card sold out',c4);rec('sold out: "none left here", one greyed button "Sold out"',c4.tag==='none left here'&&c4.btn.length===1&&c4.btn[0].t==='Sold out'&&c4.btn[0].off,c4);
closeMenu();fresh({d:1,w:[0,1]});REST();P.sp=4;const c5=cardNow();note('card with 4 points',c5);rec('too few points (4): the same words, both buttons greyed',c5.tag==='15 of 15 left here'&&c5.btn.length===2&&c5.btn[0].off&&c5.btn[1].off,c5);
P.sp=30;const c6=cardNow();rec('30 points: "Buy 1" can be pressed, "Buy 5" is greyed',!c6.btn[0].off&&c6.btn[1].off,c6);
P.sp=120;CUR.gxCat=2;{const it=LT();/* the third pat, as catPat does it */CUR.gxCat=3;CUR.pat=1;for(const q of CUR.shop)if(!q.sold&&q.cost>2){q.o=q.cost;q.cost=catOff(q.cost)}}
const c7=cardNow();note('card with the cat\'s discount',c7);rec('the cat\'s discount: the old prices 10 and 50 struck out, 9 and 45 to pay',/^Buy 1 ~10~ :? ?9( SP)?$/.test(c7.btn[0].t)&&/^Buy 5 ~50~ :? ?45( SP)?$/.test(c7.btn[1].t),c7);
{const sp=P.sp,l0=SAVE.mat.leather|0,b=document.querySelector('#shl .card.lsc button[data-n="5"]');if(b)b.click();rec('a press on "Buy 5" buys five for 45',(SAVE.mat.leather|0)===l0+5&&P.sp===sp-45&&LT().left===10,{sp,now:P.sp,l0,l:SAVE.mat.leather,left:LT().left})}
rec('the cat has a second place on the first page for a full list',!!TMD.shop2.alt&&TMD.shop2.alt.length===3,TMD.shop2.alt);closeMenu();
/* ---- 2 the Debug tab: Wear for a leather piece while four plate pieces are worn */
fresh({d:1,w:[0,1],armor:['helm','chest','legs','boots'],save(){for(const k of ARL)SAVE.ar[k]=1}});REST();ADM=true;openMenu('admin');showMenu();render();
const adB=k=>document.querySelector('#adl button[data-adm="use:ar:'+k+'"]'),adH=()=>txt([...document.querySelectorAll('#adl .adh')].find(p=>/^Armor/.test(txt(p))));
note('debug label before',adH());const w0=ARL.map(k=>{const b=adB(k);return b?[txt(b),b.disabled]:null});
rec('four plate pieces worn: every leather piece has a "Wear" that can be pressed',w0.every(q=>q&&q[0]==='Wear'&&!q[1]),w0);
rec('the label counts "4 of 4 worn"',/8 of 8 owned, 4 of 4 worn/.test(adH()),adH());
adB('lhelm').click();render();rec('Wear on the Grudge Cap: the cap is on, the Warded Helm is off, still four pieces',worn('lhelm')&&!worn('helm')&&SAVE.aw.length===4&&/4 of 4 worn/.test(adH())&&txt(adB('lhelm'))==='Worn'&&txt(adB('helm'))==='Wear',{aw:SAVE.aw,h:adH()});
for(const k of ['lchest','llegs','lboots'])adB(k).click();render();rec('all four leather pieces by "Wear": four worn, none of plate',ARL.every(worn)&&!ARP.some(worn)&&/4 of 4 worn/.test(adH()),{aw:SAVE.aw,h:adH()});
adB('lhelm').click();render();rec('"Worn" takes the cap off: 3 of 4 worn',!worn('lhelm')&&/3 of 4 worn/.test(adH()),{aw:SAVE.aw,h:adH()});
ADM=false;closeMenu();
/* ---- 3 the words of the old forge bench (scenes are off in this kit: window.__noCamp) */
const said=[];{const s0=say;say=function(t){said.push(String(t));return s0.apply(this,arguments)}}
const bench=(k,enh,pre)=>{fresh({d:1,w:[0,1],armor:enh?[k]:[],save(){SAVE.mat.leather=40;SAVE.mat.iron=40;for(const q of ARP)SAVE.bp[q]=1;if(pre)pre()}});REST();P.sp=50;said.length=0;startForge(P.w,enh?1:0,k);
 if(!FG)return{k,err:'no forge'};const o={k,scene:fsUp(),first:said[0],h0:forgeHint(FG)};let n=0;
 while(FG&&!FG.hot&&n++<40){D.e=1;step(1/120)}o.mid=said[1];o.h1=FG?forgeHint(FG):'';while(FG&&!(FG.done>0)&&n++<200){D.e=1;step(1/120)}o.last=said[said.length-1];o.all=said.slice();FG=null;return o};
const B={};for(const k of ARL.concat(ARP))B[k]=bench(k,0);for(const k of ['llegs','lboots','lhelm','legs','boots','helm'])B[k+'+']=bench(k,1);note('bench',B);
const ST=/steel|bellows|hammer|white hot|forg/i;
rec('a leather piece on the old bench: no word of steel, bellows, hammer or forging in any line',ARL.every(k=>!B[k].scene&&B[k].all.length>=3&&!B[k].all.concat([B[k].h0,B[k].h1]).some(t=>ST.test(t)))&&['llegs+','lboots+','lhelm+'].every(k=>!B[k].all.concat([B[k].h0,B[k].h1]).some(t=>ST.test(t))),ARL.map(k=>B[k].all.concat([B[k].h0,B[k].h1])));
rec('its lines: "Cut the leather first! ...", "Cut it! Tap Space", "Cut! Now stitch it together", "Stitch it! Tap Space"',ARL.every(k=>B[k].first==='Cut the leather first! Tap Space as fast as you can'&&B[k].h0==='Cut it! Tap Space'&&B[k].mid==='Cut! Now stitch it together'&&B[k].h1==='Stitch it! Tap Space'),B.lhelm);
rec('a plate piece keeps its lines',ARP.every(k=>B[k].first==='Heat the steel first: pump the bellows! Tap Space as fast as you can'&&B[k].h0==='Pump the bellows! Tap Space'&&B[k].mid==='White hot! Now hammer it into shape'&&B[k].h1==='Hammer it! Tap Space'),B.helm);
rec('made: "Grudge Cap is made.", "Smuggler\'s Jerkin is made.", "Courier\'s Leggings are made.", "Grasshopper Boots are made."',/^Grudge Cap is made\. You wear it now\. /.test(B.lhelm.last)&&/^Smuggler's Jerkin is made\. You wear it now\. /.test(B.lchest.last)&&/^Courier's Leggings are made\. You wear them now\. /.test(B.llegs.last)&&/^Grasshopper Boots are made\. You wear them now\. /.test(B.lboots.last),ARL.map(k=>B[k].last));
rec('forged: "Warded Helm is forged.", "Reliquary Leggings are forged.", "Quake Boots are forged."',/^Warded Helm is forged\. /.test(B.helm.last)&&/^Thornmail Chestplate is forged\. /.test(B.chest.last)&&/^Reliquary Leggings are forged\. /.test(B.legs.last)&&/^Quake Boots are forged\. /.test(B.boots.last),ARP.map(k=>B[k].last));
rec('stronger: "Courier\'s Leggings are stronger.", "Grasshopper Boots are stronger.", "Grudge Cap is stronger.", and the plate ones alike',/^Courier's Leggings are stronger\. Stage 2 of 4\. /.test(B['llegs+'].last)&&/^Grasshopper Boots are stronger\. /.test(B['lboots+'].last)&&/^Grudge Cap is stronger\. /.test(B['lhelm+'].last)&&/^Reliquary Leggings are stronger\. /.test(B['legs+'].last)&&/^Quake Boots are stronger\. /.test(B['boots+'].last)&&/^Warded Helm is stronger\. /.test(B['helm+'].last),['llegs+','lboots+','lhelm+','legs+','boots+','helm+'].map(k=>B[k].last));
/* ---- 4 the bars in play, full screen: the Grudge */
size(800,1);
{const CP=CanvasRenderingContext2D.prototype,f0=CP.fillText;let L=[],on=0;CP.fillText=function(t,x,y,mw){if(on)L.push({t:String(t),c:String(this.fillStyle),x,y,mw,w:this.measureText(t).width,f:this.font});return f0.apply(this,arguments)};
 const bars=(o,ltg,full)=>{fresh(Object.assign({d:1,w:[0,1],armor:['lhelm','lchest','llegs','lboots'],save(){SAVE.mat.leather=9;SAVE.mat.iron=12;SAVE.mat.wood=4}},o||{}));empty();foe('skeleton',620);P.x=400;sgSet('hud',full?'full':'simple');hudT=-1;P.ltg=ltg;if(ltg)P.hp=P.mh*(1-Math.min(.9,ltg));for(let i=0;i<20;i++)step(1/120);L=[];on=1;draw();on=0;return L.slice()};
 const g0=bars({},0,1);snap('full screen, cap worn, nothing lost yet',0,0,400,225);
 /* (2.18.0, round 3) three checks stood here: "the word Grudge stands nowhere" at +0%, "Grudge +40%" at the end of the line under the bars, and that line's end at 248.
    The Grudge left that line: on the full screen it is a row of bars of its own now. The test leather-bars holds its checks; the three pictures stay on the sheet. */
 const g4=bars({},.4,1);snap('full screen, Grudge +40%',0,0,400,225);
 const gp=bars({perks:Object.keys(PK).slice(0,3),race:'vampire'},1,1);snap('full screen, vampire, 3 perks, Grudge +100%',0,0,400,225);
 const gn=bars({armor:['lchest','llegs'],perks:Object.keys(PK).slice(0,2)},0,1);const qn=gn.filter(q=>q.c==='#d8c8ff'&&/ \+ /.test(q.t));rec('no cap: the line of perks is drawn as in the live game (one line, squeezed into 232)',qn.length===1&&qn[0].mw===232&&!/Grudge/.test(qn[0].t),qn);
 const s0=bars({},0,0);rec('simple screen, nothing lost: no Grudge',!s0.some(q=>/Grudge/.test(q.t)));const s4=bars({},.4,0).filter(q=>/Grudge/.test(q.t));snap('simple screen, Grudge +40%',0,0,400,225);rec('simple screen, 40% lost: "Grudge +40%" in #ffb08a',s4.length===1&&s4[0].t==='Grudge +40%'&&s4[0].c==='#ffb08a',s4);
 /* the bottom row */
 {bars({save(){SAVE.mat.leather=9;SAVE.mat.iron=12;SAVE.mat.wood=4}},0,1);const r=HUDP[2],x0=hdX0(),x1=x0+238;rec('with the leather box the bottom row (283 to 521) lies inside its own picture and is centred',hdMat()&&x0>=r[0]+2&&x1<=r[0]+r[2]-2&&Math.abs((x0+x1)/2-(W/2+2))<1,{x0,x1,r})}   /* the live row (322 to 482) has its middle at 402 too */
 for(const n of [0,9,9999]){const b=bars({save(){SAVE.mat.leather=n;SAVE.mat.iron=12;SAVE.mat.wood=4}},0,1);snap('bottom row, full screen, '+n+' leather',200,380,400,70);
  const row=b.filter(q=>q.y>H-45&&/Iron|Wood|Leather|^\d+$/.test(q.t));note('bottom row '+n,row.map(q=>[q.t,Math.round(q.x),Math.round(q.w)]))}
 {const b=bars({save(){SAVE.mat.leather=9999;SAVE.mat.iron=9999;SAVE.mat.wood=9999}},0,0);snap('bottom row, simple screen, 9999 of each',200,380,400,70)}
 CP.fillText=f0}
rec('no errors',!errs().length,errs());
}
}catch(e){rec('THE TEST THREW',false,String(e&&e.stack||e).slice(0,900))}
{const out={steps:BH.steps,data:BH.data,errors:errs()};window.__noCamp=1;const p=document.createElement('pre');p.id='__t';p.textContent='B64['+btoa(unescape(encodeURIComponent(JSON.stringify(out))))+']';document.body.appendChild(p)}
})();
