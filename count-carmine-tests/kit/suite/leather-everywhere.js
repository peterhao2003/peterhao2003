/* leather-everywhere (2.18.0, helper a9): the throne forearms and knees, the cap tally in play, leather leggings over his own boots, the calmer gold of stages 3 and 4; a hero without leather has none of it. */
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
/* leather-everywhere (2.18.0, helper a9): the leather look in the views the first sheets did not show: the throne's forearms and knees, the cap's tally in play,
   leather leggings over his own boots, and the calmer gold of stages 3 and 4. A hero without leather is painted without any of it. */
const PLK=['helm','chest','legs','boots'],LTK=['lhelm','lchest','llegs','lboots'];
const go=(keys,st,race)=>{fresh({w:[0],all:0,race:race||'human',armor:keys,save(){SAVE.al={};for(const k of keys)SAVE.al[k]=st-1}});empty();T=.4;P.wt=0;stats()};
const cvs=(w,h,z,fn)=>{const c=document.createElement('canvas');c.width=w*z;c.height=h*z;const x=c.getContext('2d'),S0=S;S=z;try{x.setTransform(z,0,0,z,0,0);onto(x,fn)}finally{S=S0}return c};
const hash=c=>{const d=c.getContext('2d').getImageData(0,0,c.width,c.height).data;let h=2166136261>>>0;for(let i=0;i<d.length;i+=4){h^=d[i]+(d[i+1]<<8)+(d[i+2]<<16)+(d[i+3]<<24);h=Math.imul(h,16777619)>>>0}return h};
const near=(c,r,g1,b,tol)=>{const d=c.getContext('2d').getImageData(0,0,c.width,c.height).data;let n=0;for(let i=0;i<d.length;i+=4)if(d[i+3]>250&&Math.abs(d[i]-r)<=tol&&Math.abs(d[i+1]-g1)<=tol&&Math.abs(d[i+2]-b)<=tol)n++;return n};
const count=(name,fn)=>{const o=window[name];let n=0;window[name]=function(){n++;return o.apply(this,arguments)};try{fn()}finally{window[name]=o}return n};
const seat=()=>cvs(60,70,5,()=>{g.translate(30,66);vtHero(0,0,1)});
const world=()=>cvs(60,70,6,()=>{g.translate(27-P.x,62-P.y);const p0=PSMD,b0=psbOn;PSMD=1;psbOn=1;try{drawPq()}finally{PSMD=p0;psbOn=b0}});
const still=()=>cvs(60,70,6,()=>jnHero(27,62,{f:1,on:1,sh:false}));
rec('this build has the leather look (LXT, lxCap, lxLace, lxKnee)',typeof LXT==='object'&&typeof lxCap==='function'&&typeof lxLace==='function'&&typeof lxKnee==='function',{});
if(typeof LXT==='object'){
/* 1. the throne: the jerkin's laced bracer on both forearms (from the side lxBracer paints it); without the jerkin there is none */
{go(LTK,2);const a=count('lxLace',seat);go(['lhelm','llegs','lboots'],2);const b=count('lxLace',seat);go(PLK,2);const c=count('lxLace',seat);
 rec('on the throne both forearms wear the jerkin\'s laced bracer (laces: 1 down the chest + 2 bracers), and none without the jerkin',a===3&&b===0&&c===0,{withJerkin:a,noJerkin:b,plate:c})}
/* 2. the throne: the knee pad has the cross of stages 3 and 4, as from the side; not at stages 1 and 2 */
{const cross=st=>{go(LTK,st);const M=[],o=CanvasRenderingContext2D.prototype.moveTo;CanvasRenderingContext2D.prototype.moveTo=function(x,y){M.push([x,y]);return o.apply(this,arguments)};try{seat()}finally{CanvasRenderingContext2D.prototype.moveTo=o}
  return M.filter(q=>Math.abs(q[0]-10.1)<1.4&&Math.abs(q[1]+14.2)<1.4).length};const n=[1,2,3,4].map(cross);
 rec('on the throne the knee pad has a stitched cross at stages 3 and 4 (two strokes that start inside each pad), none at 1 and 2',n[0]===0&&n[1]===0&&n[2]>=4&&n[3]>=4,n)}
/* 3. in play the tally on the cap is alight by the Grudge: one mark for every fifth; a still picture (a scene, a cached phantom, the book) keeps it dark */
{go(LTK,4);frames(.1);T=.4;P.ltg=0;const a=hash(world()),s0=hash(still());P.ltg=.6;const b=hash(world()),s1=hash(still()),lit=near(world(),0xff,0x6a,0x5a,40);P.ltg=.19;const c=hash(world());P.ltg=0;
 const red=typeof ARC==='object'&&ARC.lhelm;
 rec('the cap\'s tally lights with the Grudge on the hero of the world (60%: another picture than 0%), not below one fifth, and never in a still picture',a!==b&&a===c&&s0===s1,{a,b,c,s0,s1,red,lit})}
/* 4. leather leggings over his own boots: the boot's gold trim (#ffd24a) is not stroked across the gaiter */
{const legPic=(lLg)=>cvs(30,34,6,()=>{g.translate(12,6);g.lineJoin='round';g.lineCap='round';g.strokeStyle=OL;g.lineWidth=1.3;hxLeg(0,0,0,0,11,1,0,0,0,0,lLg,0)});
 const a=near(legPic(2),255,210,74,10),b=near(legPic(0),255,210,74,10);
 rec('leather leggings over his own boots: no stroke of the boot\'s gold trim on the gaiter (the bare leg keeps it)',a===0&&b>20,{withLeggings:a,bare:b})}
/* 5. the gold of stages 3 and 4 is calmer than the plate's gold trim ("less dramatic"), and each stage's is still its own */
{const lum=c=>{const v=parseInt(c.slice(1),16);return Math.round(.299*(v>>16)+.587*(v>>8&255)+.114*(v&255))},L=[1,2,3,4].map(i=>lum(LXT[i].t)),ref=lum('#ffd24a');
 rec('the gold of leather stages 3 and 4 is darker than the plate\'s gold trim #ffd24a (brightness '+ref+'), and the four stages differ',L[2]<ref-12&&L[3]<ref-12&&new Set([1,2,3,4].map(i=>LXT[i].t)).size===4,{L,ref})}
/* 6. a hero without leather: none of this paints (no lace, no leather painter), bare and plate, side and throne */
{const bad=[];for(const keys of [[],PLK])for(const rc of ['human','vampire']){go(keys,3,rc);for(const n of ['lxLace','lxSt','lxKnee','lxCap','lxVBand','lxBracer']){const k=count(n,()=>{seat();still()});if(k)bad.push((keys.length?'plate ':'bare ')+rc+' '+n+' '+k)}}
 rec('without leather no lace, stitch, cap or bracer is painted (bare and plate, side and throne)',!bad.length,bad)}
}
rec('no error',!errs().length,errs());
}catch(e){rec('THE TEST THREW',false,String(e&&e.stack||e).slice(0,900))}
{const out={steps:BH.steps,data:BH.data,errors:errs()};window.__noCamp=1;const p=document.createElement('pre');p.id='__t';p.textContent='B64['+btoa(unescape(encodeURIComponent(JSON.stringify(out))))+']';document.body.appendChild(p)}
})();
