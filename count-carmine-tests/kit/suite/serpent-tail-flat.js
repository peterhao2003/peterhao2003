/* The dead Sea Serpent's tail fin lies on the floor. The fin has two halves, and one of them reached about 28 units below the floor line when the
serpent lay dead: across the band of sand and, when it died in the middle of its level, into the dark earth. In its remains that half is pressed flat now.
Three deaths at different places; the test proves that it saw the fin (2.11.2) */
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
/* the dead Sea Serpent's tail fin lies on the floor: its remains hold nothing of the fin deeper than a few units below the floor line (2.11.2) */
window.__oqOn=1;
const line=()=>typeof BESF==='undefined'?0:BESF;   /* the floor line of the remains (0: none; the game before 2.11.2 has no such thing) */
/* painted dots of the remains' picture deeper than `deep` units below the floor line, within 90 units of the tail's end; and the deepest painted row there */
const under=(k,tx,deep)=>{const q=k.q,c=k.cv,x=c.getContext('2d'),x0=Math.max(0,Math.round((tx-90-k.x)*q)),x1=Math.min(c.width,Math.round((tx+90-k.x)*q)),y0=Math.max(0,Math.round((G+deep-k.y)*q));
 let n=0,low=-1e9,all=0;if(x1<=x0)return {n:0,low:null,all:0,out:1};const d=x.getImageData(x0,0,x1-x0,c.height).data,w=x1-x0;
 for(let yy=0;yy<c.height;yy++)for(let xx=0;xx<w;xx++){if(d[(yy*w+xx)*4+3]>48){all++;if(yy>=y0)n++;const wy=k.y+yy/q;if(wy>low)low=wy}}
 return {n,low:Math.round((low-G)*10)/10,all}};
const out={},bad=[];let seenTail=0,cases=0;
for(const wait of [4.2,7.3,5.6]){
 fresh({d:2,w:[0,2],armor:['helm','chest','legs','boots']});
 const b=sea(2);let tt=0;while(tt<wait){frames(.1);tt+=.1;P.hp=P.mh;gs.oqT=1e6;P.x=300;P.y=G;P.vx=0;P.vy=0}
 scenes(1);
 for(const o of b.tg){if(!o.dead){o.hp=1;hurtFoe(o,5,'X')}frames(.05)}
 const played=!!SCN;let t=0;while((SCN||FG||cut)&&t<20){frames(.1);t+=.1}
 frames(.1);const r=b.oqvRm,k=r&&r.bk;cases++;
 if(!played||!k){bad.push([wait,'no remains',{played,k:!!k}]);continue}
 const N=OQS_N-1,tx=OQS_SX[N],ty=OQS_SY[N],u=under(k,tx,10);
 /* the tail's end lies on the floor, inside the level and inside the picture: the fin is in what was looked at */
 const lying=ty>G-30&&ty<G+12,inside=tx>40&&tx<WW-40&&tx>k.x&&tx<k.x+k.w;
 out['killed after '+wait+' s']={tail:[Math.round(tx),Math.round(ty-G)],lying,inside,dotsOfTheTailEnd:u.all,deeperThan10:u.n,deepest:u.low,box:[Math.round(k.x),Math.round(k.y),Math.round(k.w),Math.round(k.h)]};
 if(lying&&inside&&u.all>400)seenTail++;
 if(u.n>0)bad.push([wait,'the fin reaches below the floor',u]);
 if(line()!==0)bad.push([wait,'the floor line of the remains is still set',line()])}
rec('the remains of the Sea Serpent hold nothing of its tail fin deeper than 10 units below the floor line ('+cases+' deaths at different places)',cases===3&&!bad.length,bad);
rec('the test saw the fin: in at least two deaths the tail\'s end lay on the floor, inside the level, with more than 400 painted dots round it',seenTail>=2,out);
note('where the tail ended and how deep its picture reaches (units below the floor line)',out);
/* the living serpent is drawn as before: the floor line is only set while the remains are made */
{fresh({d:2,w:[0,2]});const b=sea(2);frames(1);draw();rec('while the serpent lives no floor line is set',line()===0&&!b.dead,line())}
rec('no error',!errs().length&&!oqErr&&!scErr,[errs(),oqErr,scErr]);
}catch(e){rec('THE TEST THREW',false,String(e&&e.stack||e).slice(0,900))}
{const out={steps:BH.steps,data:BH.data,errors:errs()};window.__noCamp=1;const p=document.createElement('pre');p.id='__t';p.textContent='B64['+btoa(unescape(encodeURIComponent(JSON.stringify(out))))+']';document.body.appendChild(p)}
})();
