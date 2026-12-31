/* leather armor, the slots of "Equipped now" on the Inventory page (release 2.18.0): a hero in leather has up to 15 slots (one for each place on the body, Perk 3 and Relic 3 with the jerkin, Relic 4 with plate leggings too). All of them stand on the first double page, in books of 1440, 800 and 768, for eight heroes with 12 to 15 slots and the longest names. On a game without the leather armor the first check fails by name and the rest is skipped. */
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
/* m1/slots.js: where the slots of "Equipped now" stand: [label, single page 1.., top in units] for heroes with 12 to 15 slots */
{const s=document.createElement('style');s.textContent='*{animation:none!important;transition:none!important}';document.head.appendChild(s)}
const stage=$('stage');stage.style.maxWidth='none';document.body.style.width='2000px';
const flush=()=>{let n=0;while(TMJ.length&&n++<600)tmRush(TMJ[0])},tx=e=>e?e.textContent.replace(/\s+/g,' ').trim():'';
const LT=typeof ARL!=='undefined',pk=Object.keys(PK),rl=Object.keys(RL);
const HS=[['12 slots: no armor, 2 perks, 2 relics',{d:1,w:[0,1],perks:pk.slice(0,2),relics:rl.slice(0,2)}],
 ['12 slots: four plate without leggings worn',{d:1,w:[0,1],armor:['helm','chest','boots'],perks:pk.slice(0,2),relics:rl.slice(0,2)}],
 ['13 slots: four plate, 3 relics',{d:1,w:[0,1],armor:['helm','chest','legs','boots'],perks:pk.slice(0,2),relics:rl.slice(0,3)}],
 ['13 slots: long names (rapier, Storm\'s Rage, throwing shield)',{d:1,w:[5,7],sh:'thr',armor:['helm','chest','legs','boots'],perks:['glass','second'],relics:['sheath','lens','phantom']}]]
 .concat(LT?[['14 slots: all leather',{d:1,w:[0,1],armor:['lhelm','lchest','llegs','lboots'],perks:pk.slice(0,3),relics:rl.slice(0,3)}],
 ['15 slots: jerkin + plate leggings (h4)',{d:1,w:[0,1],armor:['lchest','legs'],perks:pk.slice(0,3),relics:rl.slice(0,4)}],
 ['15 slots: jerkin + 3 plate, the longest names',{d:1,w:[5,7],sh:'thr',armor:['helm','lchest','legs','boots'],perks:['glass','second','storm'],relics:['sheath','lens','phantom','chrono']}],
 ['15 slots: jerkin, plate leggings, leather boots, long names',{d:1,w:[5,7],sh:'lng',armor:['lhelm','lchest','legs','lboots'],perks:['glass','second','storm'],relics:['sheath','lens','phantom','chrono']}]]:[]);
const out={};let bad=[],cnt=[];
for(const [lab,o] of HS)for(const w of [1440,800,768]){fresh(o);isle(5,{kind:'rest',goal:'rest',th:'dusk',name:'Rest',forge:true});cleared=true;stage.style.width=w+'px';openMenu('inv');showMenu();tmFit();flush();
 const M=$('menu').getBoundingClientRect(),k=M.width/1440,sl=[...$('eqp').querySelectorAll('.slot')];
 const pos=sl.map(s=>{const r=s.getBoundingClientRect();return [tx(s.querySelector('small')),Math.floor((r.left-M.left)/(M.width/2))+1,Math.round((r.top-M.top)/k),Math.round(r.height/k)]});
 const split=sl.filter(s=>{const b=s.querySelector('b');if(!b||!b.firstChild)return false;const words=b.textContent.split(/(\s+)/);let off=0,br=false;for(const wd of words){if(wd.trim()){const rg=document.createRange();rg.setStart(b.firstChild,off);rg.setEnd(b.firstChild,off+wd.length);if(rg.getClientRects().length>1)br=true}off+=wd.length}return br}).map(s=>tx(s.querySelector('b')));
 const far=pos.filter(p=>p[1]>2||(TMP.inv|0)!==0);if(far.length)bad.push([lab,w,far.map(p=>p[0])]);if(sl.length!==parseInt(lab,10))cnt.push([lab,w,sl.length]);
 out[lab+' | '+w]={n:sl.length,pages:tmCount(),last:pos.slice(-3),all:pos.map(p=>p[1]+':'+p[2]).join(' '),bottom:Math.round((Math.max(...sl.filter((s,i)=>pos[i][1]<=2).map(s=>s.getBoundingClientRect().bottom))-M.top)/k),'names broken inside a word':split};closeMenu()}
for(const k in out)note(k,out[k]);
rec('the leather heroes have 14 and 15 slots (one for each place, Perk 3 and Relic 3 with the jerkin, Relic 4 with plate leggings too), the others 12 and 13 as in the live game',!cnt.length&&HS.length===8,cnt);
rec('every slot stands on the first double page (eight heroes with 12 to 15 slots, books of 1440, 800 and 768), and the book opens on it',!bad.length,bad);rec('no errors',!errs().length,errs());
}
}catch(e){rec('THE TEST THREW',false,String(e&&e.stack||e).slice(0,900))}
{const out={steps:BH.steps,data:BH.data,errors:errs()};window.__noCamp=1;const p=document.createElement('pre');p.id='__t';p.textContent='B64['+btoa(unescape(encodeURIComponent(JSON.stringify(out))))+']';document.body.appendChild(p)}
})();
