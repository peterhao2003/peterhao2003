/* The foot of the travel book's left pages is shown whole. Since the book was made, a tab was seen only 40 units below its text box: the rule that hides
the pages waiting to the left and right also had a measure downwards. The drawing of a left page reaches 31 units deeper, to the foot of the paper.
So nobody ever saw the ground under the knight's feet with its hatching (its main stroke was cut along its length), the tip of his sword running off
the page with the handwritten "no more room." beside it, "not to scale." under the map of Run, or the lower ends of the hatching under the merchant.
The big note of a fight used to lie over that place, which is how it went unnoticed; 2.11.1 made the note small, and a photo of it showed the cut.
The test counts, for every drawing of a tab on the open pages, the painted dots the page does not show: none, with each of the eight weapons in hand
(the knight holds each differently) and in four widths of the book. It names what was hidden, and it proves first that it can see the drawings.
It also checks that nothing but drawings shows in the strip a tab is seen deeper: in a fight, in camp and at the merchant, in three widths, no thing of
a page reaches below its column as the book opens, and no line of text does with every description opened. (Known, and so before: in the smallest
wide book a card that is longer than a page has a box longer than its column, and its wash then reaches the foot of the paper.) (2.11.2) */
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
/* the foot of the travel book's left pages is shown whole (2.11.2) */
{const s=document.createElement('style');s.textContent='*{animation:none!important;transition:none!important}';document.head.appendChild(s)}
fresh({d:2,w:[0,2],perks:Object.keys(PK).slice(0,3),relics:Object.keys(RL).slice(0,3),armor:['helm','chest','legs','boots']});
const R=e=>e.getBoundingClientRect(),stage=$('stage');stage.style.maxWidth='none';document.body.style.width='2000px';
/* the drawings are painted a little later, in small steps: finish them now */
const flush=()=>{let n=0;while(TMJ.length&&n++<600)tmRush(TMJ[0])};
const show=t=>{openMenu(t);showMenu();mtab=t;render();tmFit();flush()};
/* what of a tab can be seen: the page cuts its tab off a little outside the tab's own box (clip-path: inset(...) on the tab) */
const seenBox=tab=>{const e=$('tab-'+tab),r=R(e),q=/inset\((-?[\d.]+)px (-?[\d.]+)px (-?[\d.]+)px (-?[\d.]+)px\)/.exec(getComputedStyle(e).clipPath||'');if(!q)return null;return {top:r.top+ +q[1],right:r.right- +q[2],bottom:r.bottom- +q[3],left:r.left+ +q[4]}};
/* every drawing of a tab that lies on the open pages: how many of its painted dots there are, and how many of them the page does not show */
const scan=tab=>{const M=R($('menu')),u=M.width/1440,v=seenBox(tab),out={tot:0,hid:0,low:0,cv:0,by:[]};for(const c of $('tab-'+tab).querySelectorAll('canvas')){const r=R(c);if(r.width<8||c.width<8||r.right<M.left+20||r.left>M.right-20)continue;
  const W=c.width,H=c.height,d=c.getContext('2d').getImageData(0,0,W,H).data,sx=r.width/W,sy=r.height/H;let tot=0,hid=0,low=-1;
  for(let y=0;y<H;y++){const Y=r.top+(y+.5)*sy,in1=!v||(Y<=v.bottom&&Y>=v.top);for(let x=0;x<W;x++){if(d[(y*W+x)*4+3]<=60)continue;tot++;low=y;if(!in1){hid++;continue}const X=r.left+(x+.5)*sx;if(v&&(X<v.left||X>v.right))hid++}}
  out.cv++;out.tot+=tot;out.hid+=hid;out.low=Math.max(out.low,Math.round(((r.top-M.top)+(low+1)*sy)/u));out.by.push([c.id,tot,hid])}return out};
/* painted dots of a tab's left drawing inside a box given in units of the book, as far as the page shows them */
const inBox=(tab,x0,y0,x1,y1)=>{const c=$('fd-'+tab);if(!c||c.width<8)return -1;const M=R($('menu')),u=M.width/1440,r=R(c),v=seenBox(tab)||{top:-1e9,bottom:1e9,left:-1e9,right:1e9},W=c.width,H=c.height,d=c.getContext('2d').getImageData(0,0,W,H).data,sx=r.width/W,sy=r.height/H;let n=0;
  for(let y=0;y<H;y++){const Y=r.top+(y+.5)*sy,U=(Y-M.top)/u;if(U<y0||U>y1||Y>v.bottom||Y<v.top)continue;for(let x=0;x<W;x++){if(d[(y*W+x)*4+3]<=60)continue;const X=r.left+(x+.5)*sx,V=(X-M.left)/u;if(V>=x0&&V<=x1&&X>=v.left&&X<=v.right)n++}}return n};
const camp=()=>{isle(5,{goal:'clear'});gs.ev=null;enemies=[];cleared=true;P.sp=2};
const LEFT=['inv','skills','race','run'],bad=[],lows={};let n=0,most=0,tot1440={};
/* every weapon in hand (the knight holds each differently, the long ones reach furthest), four widths of the book */
for(const w of [1440,1024,800,1920]){stage.style.width=w+'px';camp();
 for(let k=0;k<8;k++){weapon(k);
  for(const t of LEFT){show(t);TMP[t]=0;tmFit();flush();n++;if(!$('menu').classList.contains('wd')){bad.push([w,k,t,'the book is not wide here']);continue}
   const q=scan(t);most=Math.max(most,q.hid);if(!q.cv||q.tot<8000)bad.push([w,k,t,'no drawing to look at',q.by]);if(q.hid>0)bad.push([w,k,t,'the page hides '+q.hid+' painted dots of its drawing',q.by,'lowest at '+q.low]);
   if(w===1440){lows[t]=Math.max(lows[t]||0,q.low);if(!k)tot1440[t]=q.tot}}}
 closeMenu()}
rec('no left page cuts its drawing off: Inventory, Skills, Race and Run, with each of the eight weapons in hand, in four widths of the book ('+n+' pages)',n===128&&!bad.length,bad.slice(0,10));
rec('the test can see the drawings (more than 20,000 painted dots each on the four left pages)',LEFT.every(t=>tot1440[t]>20000)&&!!seenBox('skills'),tot1440);
note('how deep each left drawing reaches at most, in units of the book (the paper ends at 791)',lows);note('most painted dots a page hid',most);
/* what was never seen before, by name: with the sword in hand at the usual width */
{stage.style.width='1440px';camp();weapon(0);show('skills');const tip=inBox('skills',440,764,522,792),joke=inBox('skills',524,766,650,792),hatchS=inBox('skills',150,764,438,778);
 show('inv');const hatchI=inBox('inv',196,764,604,778);show('run');const scale=inBox('run',552,760,668,786);
 rec('Skills: the ground under the knight has its hatching, the tip of his sword runs off the page, and "no more room." stands beside it',hatchS>60&&tip>150&&joke>60,{hatchS,tip,joke});
 rec('Inventory: the ground under the knight has its hatching',hatchI>60,{hatchI});
 rec('Run: "not to scale." stands under the map',scale>60,{scale});
 weapon(2);show('skills');const joke2=inBox('skills',524,776,650,792);rec('(the line about room belongs to the sword: with the axe in hand it is not written)',joke2<10,{joke2});weapon(0);closeMenu()}
/* the merchant's page */
{const B4=Object.keys(BOONS).filter(k=>!BOONS[k].cu).slice(0,3);setupStage(6,{s:6,kind:'rest',goal:'rest',th:'autumn',name:TNAMES.autumn[0],haz:'',chest:false,forge:false,shop:[{k:'boon',id:B4[0],cost:6,sold:0},{k:'boon',id:B4[1],cost:20,sold:0},{k:'boon',id:B4[2],cost:2,sold:0},{k:'armor',id:'boots',cost:AR.boots.c,sold:0}]});cut=null;frames(5);P.sp=99;
 show('shop');const q=scan('shop');rec('the merchant\'s page cuts nothing of its drawings off either',mtab==='shop'&&q.cv>=1&&q.tot>20000&&q.hid===0,q.by);closeMenu()}
/* what a tab shows more of is drawing only. As the book opens, nothing else of a page that can be seen reaches below its column (the lines end at 720 units; a tab
   is seen to 792): in a fight, in camp with the tabs of the next island and the forge, and at the merchant, in three widths, every tab and page, every part of every
   thing (a text that runs over several columns has a part in each). And with every description opened (the Details of a card) no line of text hangs there either */
{const low=[],wash=[];let parts=0,pages=0,opened=0;const vis=e=>e.checkVisibility?e.checkVisibility({checkOpacity:true,checkVisibilityCSS:true}):!!e.offsetParent,rg=document.createRange(),
  ST={fight(){isle(5,{goal:'clear'});gs.ev=null;enemies=[];foe('skeleton',700);cleared=false;P.sp=2;openMenu('skills');showMenu()},
      camp(){isle(5,{goal:'clear'});gs.ev=null;enemies=[];cleared=true;CUR.forge=1;pending=true;P.sp=2;openMenu('inv');showMenu()},
      merchant(){const B4=Object.keys(BOONS).filter(k=>!BOONS[k].cu).slice(0,3);setupStage(6,{s:6,kind:'rest',goal:'rest',th:'autumn',name:TNAMES.autumn[0],haz:'',chest:false,forge:false,shop:[{k:'boon',id:B4[0],cost:6,sold:0},{k:'boon',id:B4[1],cost:20,sold:0},{k:'boon',id:B4[2],cost:2,sold:0},{k:'armor',id:'boots',cost:AR.boots.c,sold:0}]});cut=null;frames(5);P.sp=99;openMenu('shop');showMenu()}};
 for(const det of [0,1])for(const w of [1440,1024,800]){stage.style.width=w+'px';
  for(const st in ST){closeMenu();ST[st]();const tabs=[...$('menu').querySelectorAll('[role=tab]')].filter(b=>!b.hidden&&R(b).width>2).map(b=>b.id.slice(3));
   for(const t of tabs){$('tb-'+t).click();tmFit();flush();if(det){for(const d of $('tab-'+t).querySelectorAll('details.hdd'))if(!d.open){d.open=true;opened++}tmFit();flush()}
    const n=tmCount();for(let pg=0;pg<n;pg++){TMP[t]=pg;tmFit();flush();pages++;const M=R($('menu')),u=M.width/1440,v=seenBox(t),
      /* a heading kept for screen readers only (one dot wide, cut away with clip-path: inset(50%)): nothing of it or in it is painted */
      sr=e=>{for(let x=e;x&&x.id!=='tab-'+t;x=x.parentElement)if(getComputedStyle(x).clipPath==='inset(50%)')return true;return false},
      look=(r,el,row,list)=>{if(r.width<1||r.height<1||r.right<v.left+2||r.left>v.right-2)return;parts++;const b=(r.bottom-M.top)/u;if(b>726&&!sr(el))list.push(row.concat(Math.round(b)))};
     for(const e of $('tab-'+t).querySelectorAll('*')){if(e.tagName==='CANVAS'||!vis(e))continue;
      for(const r of e.getClientRects())look(r,e,[det?'descriptions open':'as it opens',w,st,t,pg+1,e.tagName+(e.id?'#'+e.id:''),(e.textContent||'').slice(0,20)],det?wash:low)}
     /* the lines of text themselves, each on its own */
     if(det){const tw=document.createTreeWalker($('tab-'+t),NodeFilter.SHOW_TEXT);let nd;while((nd=tw.nextNode())){if(!nd.nodeValue.trim())continue;const pe=nd.parentElement;if(!pe||!vis(pe))continue;
       rg.selectNodeContents(nd);for(const r of rg.getClientRects())look(r,pe,['descriptions open, a line of text',w,st,t,pg+1,pe.tagName,nd.nodeValue.trim().slice(0,20)],low)}}}}}}
 rec('nothing but drawings shows deeper: as the book opens, no thing of a page reaches below its column, and with every description opened no line of text does (a fight, camp with the next island and the forge, the merchant; three widths; every tab and page)',pages>=200&&parts>8000&&opened>200&&!low.length,{pages,parts,opened,low:low.slice(0,8)});
 note('pages, parts of things and lines looked at, descriptions opened',[pages,parts,opened]);
 note('with every description opened: boxes of cards longer than a page, whose wash then reaches the foot of the paper (no text does)',wash.slice(0,6));closeMenu()}
rec('no error',!errs().length,errs());
}catch(e){rec('THE TEST THREW',false,String(e&&e.stack||e).slice(0,900))}
{const out={steps:BH.steps,data:BH.data,errors:errs()};window.__noCamp=1;const p=document.createElement('pre');p.id='__t';p.textContent='B64['+btoa(unescape(encodeURIComponent(JSON.stringify(out))))+']';document.body.appendChild(p)}
})();
