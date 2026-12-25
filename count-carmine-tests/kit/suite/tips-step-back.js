/* Tips step back (since 2.3.0): a tip is shown on three islands, then the player knows it and it stays away (cc_tips, per device; Settings, Game: the first times, always, never). Until then every
   tip came again on every island, in the middle of the fight. A broken guard is a word over the enemy now, the first banner of an island no longer repeats what the journey has just told, and the
   banner hangs higher */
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
/* a new player on this device */
TIPS={};localStorage.removeItem('cc_tips');fresh({d:0,w:[0,1]});TIPS={};sgSet('tips','few');
const isl=(s,o)=>{setupStage(s,Object.assign({s,kind:'normal',goal:'clear',th:'meadow',name:'Sunlit Meadow',haz:'',chest:false,forge:false},o||{}));cut=null;gs.ev=null;enemies=[];fade=0;qfBanClr();P.x=200;const e=foe('skeleton',1100);e.tm=99;e.hp=e.mh=1e6;P.hurt=9};   /* somebody far away, or the island is cleared at once and says so */
const G0='It is blocking! Break its guard with a heavy attack (R), a skill (G), a shield bash or a parry (F)',shown=(k,t,n)=>{const L=[];for(let i=0;i<n;i++){isl(3+i);hintOnce(k,t);frames(.2);L.push(msg.l>0&&msg.t===t?1:0)}return L.join('')};
const a=shown('bqgd',G0,6);rec('a tip comes on three islands, then the player knows it',a==='111000',a);
rec('what was read is remembered on this device',JSON.parse(localStorage.getItem('cc_tips')||'{}').bqgd===3,localStorage.getItem('cc_tips'));
const w=shown('wtair','Your air is running out! Swim up with W',6);rec('a warning of what happens right now always comes',w==='111111',w);
sgSet('tips','all');const b=shown('bqgd',G0,4);sgSet('tips','off');const c=shown('ray','A ray aims at you! Get off the line and keep moving',3);sgSet('tips','few');rec('Settings: always, never',b==='1111'&&c==='000',{b,c});
{const r=SGROWS.find(q=>q.label==='Tips in a fight');r.set('few');const d=shown('bqgd',G0,4);rec('Settings: At first, chosen again, starts over',!!r&&d==='1110'&&r.get()==='few',{d})}
/* a queued tip that never came on the screen does not count */
{TIPS={};isl(4);say('New relic: Iron Heart. Equip it in the camp (Tab)',3.6);frames(.05);hintOnce('sniper','A sniper on the high ledge! Tap F just as its arrow arrives to send it back');frames(.05);const live=msg.t;let n=0;while(TIPS.sniper!==1&&n++<600)frames(1/60);rec('a tip that waits its turn counts when it is read',TIPS.sniper===1&&msg.t.startsWith('A sniper'),{live:live.slice(0,30),n,t:msg.t.slice(0,30),TIPS})}
/* a broken guard: a word over the enemy, every time; the banner only the first times */
{TIPS={};fresh({d:0,w:[2,0]});TIPS={};const L=[];for(let i=0;i<5;i++){isl(5);weapon(2);const e=foe('knight',455);e.hp=e.mh=1e6;e.guard=3;e.tm=9;P.x=400;P.f=1;pops.length=0;hurtFoe(e,20,'H');L.push([pops.some(p=>p.t==='Guard broken!')?1:0,msg.l>0&&/Guard broken/.test(msg.t)?1:0].join(''))}rec('a broken guard: the word over the enemy each time, the banner three times',L.join()==='11,11,11,10,10',L)}
/* the island's name and goal are not said twice */
{fresh({d:0,w:[0,1]});scenes(1);const go=skip=>{isl(8);const from=CUR,to={s:9,kind:'normal',goal:'clear',th:'snow',name:'Winter Shelf',haz:'',chest:false,forge:false};setupStage(9,to);cut=null;jnTold=null;jnBegin(from,'jaSnow');let n=0;if(skip){frames(.4);hit('enter')}while((jnOn()||cut)&&n++<1500)frames(1/60);frames(.3);const L=[msg.t].concat(qfQ.map(q=>q.t)).join(' | ');return/Winter Shelf/.test(L)&&msg.l>0};const r1=go(0),r2=go(1);scenes(0);rec('after a journey the first banner does not repeat name and goal; after a skipped one it tells them',!r1&&r2,{r1,r2})}
/* it hangs higher, out of the fight */
{fresh({d:0,w:[0,1]});isl(3);sgSet('hud','simple');say(G0,3);let Y=[],u0=uiRib;uiRib=function(x0,x1,y,h){Y.push([y,h]);return u0.apply(this,arguments)};hudT=-1;frames(.05);uiRib=u0;const m=Y.filter(q=>q[0]>90);rec('Simple: the banner hangs between the icons and the fight (112 to 166)',m.length===1&&m[0][0]===112&&m[0][0]+m[0][1]<=167,Y)}
TIPS={};localStorage.removeItem('cc_tips');rec('no error',!errs().length,errs());
}catch(e){rec('THE TEST THREW',false,String(e&&e.stack||e).slice(0,900))}
{const out={steps:BH.steps,data:BH.data,errors:errs()};window.__noCamp=1;const p=document.createElement('pre');p.id='__t';p.textContent='B64['+btoa(unescape(encodeURIComponent(JSON.stringify(out))))+']';document.body.appendChild(p)}
})();
