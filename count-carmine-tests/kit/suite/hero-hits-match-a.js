/* The hero's hits match his effects (block hq). The owner, 2026-12-22: "if dramatic effects however make the hitbox match the dramatic effects for all moves".
   For the bosses that is what-you-see-hits.js; this is the same for the HERO. Every swing of the eight weapons and of the bare fists (light 1 to 3, heavy 1 and 2,
   light 1 to 3 and heavy 1 and 2 in the air, the Air Smash, the shield's bash and slam) and the spear's Lunge is done with real keys, again and again, each time with ONE dummy (a plain enemy
   with endless health, held still) at another place: every 16 px from 96 behind him to 304 before him, on the floor, 60 and 120 above it. After every picture
   the world without the dummy, without sparks, numbers and hit marks is painted on a stamp round the dummy. A picture that stands right over the middle of the
   dummy for two pictures and never hurts it (nor the place beside it) is "seen but harmless"; a blow with nothing painted within 14 px of its body is "hurts
   unseen". The hero's own body and the wind-up of a swing do not count as a blow. A move may have two such places (thin tips), not more. Two files, a (sword, spear, axe, daggers) and b (fists, rapier, trident, Storm's Rage): 7,098 plays in all, 30 to 50 s each.
   On the version before, the great turning cuts, Storm's Rage's bolt and sweep, the sword's diving slice, the axe's wheel in the air, the trident's plunge and
   the Lunge had more than 80 such places (seven of the eight weapons fail); now none has more than its two. Also: every place that was hurt before (JOB.base, measured on the version before) still is.
   A new swing: if its picture sweeps beyond the plain reach of strike(), give it a row in HQX and look at what this test prints. */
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
const JOB={"suite": 1, "w": [0, 1, 2, 4], "moves": ["L1", "L2", "L3", "H1", "H2", "airL", "airL2", "airL3", "airH", "airH2", "airSmash", "bash", "slam"], "extra": [[1, "Gtap"]], "rows": ["floor", "up60", "up120"], "grid": [-96, -80, -64, -48, -32, -16, 0, 16, 32, 48, 64, 80, 96, 112, 128, 144, 160, 176, 192, 208, 224, 240, 256, 272, 288, 304], "places": 78, "allow": 2, "weak": 0, "base": {"Sword L1": {"floor": "...,,,nhHhhHh,............", "up60": "...,,,nhhhHHh,............", "up120": ".........................."}, "Sword L2": {"floor": "...,,,nhHHhHh,............", "up60": "...,,,nhHhHHh,............", "up120": "......,ss,,..............."}, "Sword L3": {"floor": "...,,,nhHHHHh,............", "up60": "...,s,nhhhhhh.............", "up120": ".........................."}, "Sword H1": {"floor": ".,,,,,hHHHHhHHs,..........", "up60": "..,,,,hhhhHHHH,...........", "up120": ".........................."}, "Sword H2": {"floor": ".,ss,,hhHHHHHHs,..........", "up60": ",.,,,,nhhhHhhH,...........", "up120": ".,sssSSSSSSss,............"}, "Sword airL": {"floor": "...,,,sssss,..............", "up60": "..,,ssHhhhHHh,............", "up120": "...,,snhHHHHH,............"}, "Sword airSmash": {"floor": "sHHHHhhHHHHHHHHHHHHHHHHHHH", "up60": ".hhhhhHHHHHHSSSSSSSSSSSSSs", "up120": "...,,hhhs,,..............."}, "Sword airL2": {"floor": ".,,sssssss,,..............", "up60": "sSsssshhHhHHh,............", "up120": "ssssssnhHHHHH,............"}, "Sword airL3": {"floor": "...,,,,,,,,...............", "up60": "...,,,hhhhHhh.............", "up120": "..,,ssnhHHHHH,............"}, "Sword airH": {"floor": "...,,,hHHHHhHHs,..........", "up60": ".,,,s,hhhhHHHh,...........", "up120": ".,,,,,,,,,,,.............."}, "Sword airH2": {"floor": "...,,,hhHHHHHHs,..........", "up60": ".,,,s,hhHhHHHH,...........", "up120": ".,,,,,,,,,,,.............."}, "Sword bash": {"floor": "...,,,nhHHHH..............", "up60": "...,s,nhHHHH..............", "up120": ".........................."}, "Sword slam": {"floor": ".,sssShhHHHHhs,...........", "up60": "...,,snhHHhHh.............", "up120": ".........................."}, "Spear L1": {"floor": "...,,,nhHHHHHhh,..........", "up60": "....,,nhhhhhhhh...........", "up120": ".........................."}, "Spear L2": {"floor": "...,,,nhhhhhhhHs,.........", "up60": "....,,nhhhHHhHh,..........", "up120": ".........,,s,............."}, "Spear L3": {"floor": "...,,,nhHHHHHHh,..........", "up60": "....,,nhhhhhhhh...........", "up120": ".........................."}, "Spear H1": {"floor": ",,,ss,hhHHHHHHHH,.........", "up60": ",,,,,,nhHHhhhhhh,.........", "up120": "...,,,,,,,,..............."}, "Spear H2": {"floor": "...,,,hhHHHHHHHH,,........", "up60": "...,,,nhhhhhhhhh,.........", "up120": ".........................."}, "Spear airL": {"floor": "...,,,,,s,,s,,,...........", "up60": "...,,,hhhhHHHHh,..........", "up120": "...,,,nhhhhhHhh..........."}, "Spear airSmash": {"floor": "sHHHHhhHHHHHss,,..........", "up60": ".hHhhhHhhhHhss,...........", "up120": "...,,hHHssssss,..........."}, "Spear airL2": {"floor": ",ssssssssssss,,...........", "up60": "sssssshhhHHHHHh,..........", "up120": "...,,,nhhhhHHhHs,........."}, "Spear airL3": {"floor": "...,,,,,ss,,,,,...........", "up60": "...,,,hhhhhHHhh,..........", "up120": "...,,,nhHHHHHhh,.........."}, "Spear airH": {"floor": "...,s,HHHHHHHhhh,.........", "up60": "...,,,hhHHHHhhHh..........", "up120": "..,,,,,,,,,,,,............"}, "Spear airH2": {"floor": "...,s,HHHHHHHhhh,.........", "up60": "...,,,hhhhhhhhHH..........", "up120": "..,,,,,,,,,,,,............"}, "Spear Gtap": {"floor": "ssssssshhHHHHHHHHHHHSSSSSs", "up60": ".,,,sssHhHHHHHHHHHHH,,sss,", "up120": ".........................."}, "Axe L1": {"floor": "...,,,nhHHHHHs,...........", "up60": ".,,,,,hhHHHhh,............", "up120": ".........................."}, "Axe L2": {"floor": "..,,,,nhhhHHHs,...........", "up60": ".,sSSshhHHHHh,............", "up120": ".,ssssssss,..............."}, "Axe L3": {"floor": ",ssss,nhHhHHhs,,..........", "up60": ".,,,,,nhHHHhh,............", "up120": ".........................."}, "Axe H1": {"floor": ",,,,,shhHHHHHHss,.........", "up60": ",,,,,,hhHHHHHH,...........", "up120": "...,,,,,,,,,.,............"}, "Axe H2": {"floor": ".,,,,shhHHHHHHss,.........", "up60": "..,sSshhHHHHHHs,..........", "up120": "..,ssSSSSSsss,............"}, "Axe airL": {"floor": "..,ssSSSSSSs,.............", "up60": "..,sSSHHHHHHh,............", "up120": ".,,,,,nhhhHHh,............"}, "Axe airSmash": {"floor": "HHHHHhHHHHHHHHHHHHHHHHhHHH", "up60": "HhHHHhhhHHHHHh............", "up120": ".,,sshhhsss,,............."}, "Axe airL2": {"floor": ",,,,,,sssSSs,,,...........", "up60": ",ssss,hHHHHhhs,...........", "up120": ",ssss,nhHHHhh,............"}, "Axe airL3": {"floor": "...,,,s,sssss,,...........", "up60": ".,,,,sHHHHHhhs,...........", "up120": ".,sSSshhHHHHH,............"}, "Axe airH": {"floor": ",,,,,,HHHHHHHHss,.........", "up60": ",,,,,,hHHHHHHHs,..........", "up120": ",,,,,,,,,,,,,,............"}, "Axe airH2": {"floor": ",,,,,,HHHHHHHHss,.........", "up60": ",,,,,,HHHHHHHHs,..........", "up120": ",,,,,,,,,,,,,,............"}, "Daggers L1": {"floor": "...,,,nhHHH,..............", "up60": "....,,nhhHh,..............", "up120": ".........................."}, "Daggers L2": {"floor": "...,,,nhHHH,..............", "up60": "....,,nhhHh,..............", "up120": ".........................."}, "Daggers L3": {"floor": "...,,,nhHHH,,.............", "up60": "....,,nhhhh...............", "up120": ".........................."}, "Daggers H1": {"floor": "...,,,nhHHHH,.............", "up60": "..,,,,nhHHhh..............", "up120": ".........................."}, "Daggers H2": {"floor": "..,ss,nhHHHH,.............", "up60": "....,,nhHhHh..............", "up120": ".........................."}, "Daggers airL": {"floor": "...,,,,,s,,...............", "up60": "...,,sHHHHh,..............", "up120": "...,,,nhhHH,.............."}, "Daggers airSmash": {"floor": "sshHHhHHHHhssss,,.........", "up60": "..hhhhHHhHh...............", "up120": "...,,hhhh,................"}, "Daggers airL2": {"floor": "...,,,,,s,,...............", "up60": "...,,,hhhhh...............", "up120": "..,ss,nhHHH,.............."}, "Daggers airL3": {"floor": "...,,,,,s,,...............", "up60": "...,,,hhhhh...............", "up120": "....,,nhHHH,.............."}, "Daggers airH": {"floor": "...,,ssSSSss,.............", "up60": "..,,ssHhHHHh,.............", "up120": ".,,,,,nhHHHh,............."}, "Daggers airH2": {"floor": "...,,ssSSSss,.............", "up60": "..,,ssHHHHHh,.............", "up120": ".,,,,,nhHHHh,............."}}};
/* hbh measuring body. Before it stands: const JOB={w:[...weapons], moves:[names]|null, grid:'fine'|'coarse', pic:0|1}
   One dummy (a zombie with endless health, held still every frame) at one place; the move is done with real keys; hurtFoe is watched;
   after every frame the world WITHOUT the dummy, sparks, numbers and hit marks is painted on a stamp round the dummy. */
noDraw(1);const HX=800,D1={};let DUM=null,HITS=[],FR=0;
const hf0=hurtFoe;hurtFoe=function(o,a,k){const r=hf0.apply(this,arguments);if(o===DUM&&a>0&&r!==false)HITS.push([FR,Math.round((o.x-P.x)*P.f),k]);return r};
const af0=autoFace;
const CW=120,FX=60,FY=105,cx=document.createElement('canvas');cx.width=cx.height=CW;const x2=cx.getContext('2d',{willReadFrequently:true});
/* the picture round the dummy: [near, body, core] */
function paint(o,keep){const s=o.sc||1,sv=[fx,enemies,pops,groundCv,bursts,ghosts,FRD];x2.setTransform(1,0,0,1,0,0);x2.clearRect(0,0,CW,CW);x2.setTransform(1,0,0,1,FX-o.x,FY-o.y);
 fx=[];enemies=[];pops=[];groundCv=null;bursts=[];ghosts=[];FRD=1;const g0=g;g=x2;try{drawWorld()}catch(e){D1.paintErr=String(e&&e.stack||e).slice(0,300)}finally{g=g0;[fx,enemies,pops,groundCv,bursts,ghosts,FRD]=sv;x2.setTransform(1,0,0,1,0,0)}
 const d=x2.getImageData(0,0,CW,CW).data,bw=Math.round(12*s),bh=Math.round(40*s),cw=Math.round(5*s),c0=Math.round(6*s),c1=Math.round(34*s);let near=0,body=0,core=0;   /* the hero's own body (and the weapon on his back) is no blow: his box is left out of body and core */
 const hc=FX+P.x-o.x,hx0=hc+(P.f>0?-30:-24),hx1=hc+(P.f>0?24:30),hy1=FY+P.y-o.y+2,hy0=hy1-100;
 for(let y=FY-bh-14;y<FY;y++)for(let x=FX-bw-14;x<FX+bw+14;x++){if(x<0||y<0||x>=CW)continue;if(d[(y*CW+x)*4+3]>110){near++;if(x>=hx0&&x<hx1&&y>=hy0&&y<hy1)continue;if(x>=FX-bw&&x<FX+bw&&y>=FY-bh){body++;if(x>=FX-cw&&x<FX+cw&&y>=FY-c1&&y<FY-c0)core++}}}
 return[near>=6,body>=24,core>=.4*(2*cw)*(c1-c0)]}
const calm=()=>{keysUp();enemies=[];zones=[];eshots=[];knives=[];rings=[];fx=[];bursts=[];blasts=[];pops=[];cracks.length=0;streaks.length=0;chests=[];drops=[];bolts=[];pw=[];ghosts=[];dzfx=[];if(typeof AKG!=='undefined')AKG.length=0;shake=hst=flash=0;msg.l=0;PL=[];amb=[];
 P.act='';P.sk0='';P.hk=0;P.did=0;P.x=HX;P.y=G;P.on=true;P.vx=P.vy=0;P.ivx=0;P.f=1;P.st=P.ms;P.acd=0;P.dash=0;P.dcd=0;P.hurt=0;P.lat=9;P.blk=0;P.stun=0;P.srX=null;P.shOut=null;P.kt=P.ktk=P.dkt=0;P.cmb=0;P.hv=-1;P.cds=P.cds.map(()=>0);heldTip=1;mode='play';cut=null};
let CURW=null,CURO='';
function setup(w,opt){opt=opt||{};const key='';{CURO=key;fresh({d:0,w:[w==='fists'?4:w,opt.w2!==undefined?opt.w2:w===0?1:0],sh:opt.sh,shl:opt.sh?3:undefined,race:opt.race});}
 empty();gs.ev=null;goalStep=()=>{};calm();weapon(w);if(opt.race==='vampire')P.vamp=P.vamp||1;
 if(w==='fists'){const z=mk('zombie',1560,G,{tm:99});z.hp=z.mh=1e6;z.s='idle';z.tm=99;z.stuck=2;z.inv=1;enemies.push(z)}cam=clamp(HX-400,0,WW-800);camY=0}
const hold=(o,X,Y)=>{o.x=X;o.y=Y;o.vy=0;o.on=true;o.s='idle';o.tm=99;o.hp=o.mh=1e7;o.f=-1;o.dead=0;o.cd=9};
const jump=()=>{hit('w');let n=0;while(P.vy<-140&&n++<60)frames(1/60)};
const key=(k,f0,f1)=>[[f0||0,()=>down(k)],[f1===undefined?(f0||0)+2:f1,()=>up(k)]];
/* the moves. n: frames watched; keys: [[frame, fn]]; pre: before the dummy counts; opt: shield, race; g: grid kind */
function movesOf(w){const M=[],sh=w===0?{sh:'std'}:null,air=()=>jump();
 if(w!==3){M.push({id:'L1',n:40,keys:key('e')},{id:'L2',n:40,pre:()=>{P.cmb=0;P.lat=0},keys:key('e')},{id:'L3',n:44,pre:()=>{P.cmb=1;P.lat=0},keys:key('e')},
  {id:'H1',n:80,pre:()=>{P.hv=-1},keys:key('r')},{id:'H2',n:80,pre:()=>{P.hv=0},keys:key('r')},{id:'airL',n:44,pre:air,keys:key('e')},{id:'airSmash',n:90,pre:air,keys:key('r')},
  {id:'airL2',n:44,pre:()=>{air();P.cmb=0;P.lat=0},keys:key('e')},{id:'airL3',n:44,pre:()=>{air();P.cmb=1;P.lat=0},keys:key('e')},{id:'airH',n:80,pre:()=>{air();P.acd=3;P.hv=-1},keys:key('r')},{id:'airH2',n:80,pre:()=>{air();P.acd=3;P.hv=0},keys:key('r')})}   /* airH: the heavy in the air while the Air Smash recharges */
 else M.push({id:'L',n:70,g:'far',keys:key('e')},{id:'H',n:110,g:'far',keys:key('r',0,2)},{id:'airL',n:70,g:'far',pre:air,keys:key('e')},{id:'skyShot',n:90,g:'far',pre:air,keys:key('r')});
 if(w===0)M.push({id:'bash',n:44,opt:sh,pre:()=>{P.cmb=1;P.lat=0},keys:key('e')},{id:'slam',n:80,opt:sh,pre:()=>{P.hv=1},keys:key('r')},{id:'shieldThrow',n:150,g:'far',opt:{sh:'thr'},keys:key('x')});
 if(w===1)M.push({id:'dash',n:30,keys:key('c')});
 if(w===5)M.push({id:'vampSmash',n:120,g:'far',opt:{race:'vampire'},pre:air,keys:key('r')},{id:'orbs',n:150,g:'far',opt:{race:'vampire'},keys:key('q')},{id:'vampDash',n:40,opt:{race:'vampire'},keys:key('c')});
 if(w!=='fists'){M.push({id:'Gtap',n:260,g:'far',keys:key('g',0,3)},{id:'Gheld',n:460,g:'far',keys:key('g',0,440)});
  M.push(w===7?{id:'throw',n:170,g:'far',keys:key('q').concat(key('q',70))}:{id:'throw',n:w===6?200:110,g:'far',keys:key('q')})}
 if(JOB.cbo&&w!=='fists'){M.length=0;for(let b=0;b<8;b++)if(b!==w)M.push({id:'combo>'+WP[b].n.split(' ').pop(),n:230,g:'cbo',opt:{w2:b},pre:()=>{heldTip=1;if(typeof cboTip!=='undefined')cboTip=1;down('g');let n=0;while(!P.hk&&n++<240)frames(1/60);frames(.05);P.x=HX},keys:[[0,()=>down('2')],[2,()=>up('2')],[225,()=>up('g')]]})}
 return M}
const GRID={fine:[],far:[],cbo:[-208,-96,64,160,288]};for(let x=-96;x<=208;x+=8)GRID.fine.push(x);for(let x=-176;x<=336;x+=16)GRID.far.push(x);
const ROWS=[['floor',0,1],['up60',60,1],['up120',120,1],['big',0,1.75]];
function busy(){return !!(P.act||P.sk0||P.dash>0||knives.length||blasts.length||zones.length||pw.length||bolts.length||P.shOut||P.srX||(typeof trGone==='function'&&trGone())||!P.on)}
function play(mv,w,dx,h,sc){setup(w,mv.opt);autoFace=dx<0?()=>{}:af0;const o=mk('zombie',HX+dx,G-h,{tm:99,sc});o.inv=1;enemies.push(o);hold(o,HX+dx,G-h);DUM=null;if(mv.pre)mv.pre();P.st=P.ms;o.inv=0;DUM=o;HITS=[];
 const N=[],C=[],Bd=[];let last=0;for(const q of mv.keys)last=Math.max(last,q[0]);let quiet=0;
 for(FR=0;FR<mv.n;FR++){for(const q of mv.keys)if(q[0]===FR)q[1]();hold(o,HX+dx,G-h);P.hp=P.mh;P.st=P.ms;const hp0=o.hp;frames(1/60);if(o.hp<hp0-1e-6&&!(o.stuck>0)&&!HITS.some(q=>q[0]===FR))HITS.push([FR,Math.round((o.x-P.x)*P.f),'hp']);hold(o,HX+dx,G-h);const r=paint(o);const gate=!(P.act&&!P.did&&P.e<WP[mvW()][P.act].h-.05)&&!(P.srW>0)&&!(P.trW>0);   /* the wind-up of a swing is no blow yet: the weapon held back counts for nothing */
  N.push(r[0]);Bd.push(r[1]&&gate);C.push(r[2]&&gate);
  if(FR>last+6&&!busy()){if(++quiet>12)break}else quiet=0}
 keysUp();autoFace=af0;const H=HITS.map(q=>q[0]);
 const unseen=H.some(i=>{for(let k=Math.max(0,i-4);k<=i+4;k++)if(N[k])return false;return true});
 let core=0;for(let i=0;i<C.length-1&&!core;i++)if(C[i]&&C[i+1])core=1;
 return{h:H.length,u:unseen?1:0,c:core,b:Bd.some(v=>v)?1:0,n:N.some(v=>v)?1:0,dd:HITS.length?HITS[0][1]:null,f:H[0]}}
const T0=performance.now();D1.moves={};
for(const w of JOB.w){for(const mv of movesOf(w)){if(JOB.moves&&!JOB.moves.includes(mv.id)&&!(JOB.extra||[]).some(q=>q[0]===w&&q[1]===mv.id))continue;const name=(w==='fists'?'fists':WP[w].n.split(' ').pop())+' '+mv.id,R={};let err='';
  for(const [rn,h,sc] of ROWS){if(JOB.rows&&!JOB.rows.includes(rn))continue;let s='';const xs=JOB.grid||GRID[mv.g||'fine'];for(const dx of xs){let r;try{r=play(mv,w,dx,h,sc)}catch(e){err=String(e&&e.stack||e).slice(0,300);s+='!';continue}
    s+=r.h?(r.u?'U':r.c?'H':r.b?'h':'n'):(r.c?'S':r.b?'s':r.n?',':'.')}R[rn]=s}
  D1.moves[name]={g:mv.g||'fine',xs:JOB.grid||GRID[mv.g||'fine'],rows:R,err}}}
D1.sec=Math.round((performance.now()-T0)/100)/10;note('hb',D1);
/* ---------- the suite's verdict: per weapon, the places where a picture stands right over the dummy and does nothing (S, with no hurting place beside it), and the places hurt with nothing painted (U) */
if(JOB.suite){const per={},isH=c=>'HhnU'.includes(c);let all=0,plays=0,hits=0,weaker=[];
 for(const k in D1.moves){const m=D1.moves[k],wn=k.split(' ')[0],q=per[wn]=per[wn]||{moves:0,S:0,U:0,bad:[]};q.moves++;let s=0,u=0;const w=[];
  for(const rn in m.rows){const r=m.rows[rn];for(let i=0;i<r.length;i++){plays++;if(isH(r[i]))hits++;if(r[i]==='U'){u++;w.push('U'+rn+'/'+m.xs[i])}if(r[i]==='S'&&!isH(r[i-1]||'.')&&!isH(r[i+1]||'.')){s++;w.push('S'+rn+'/'+m.xs[i])}
    const b=JOB.base&&JOB.base[k]&&JOB.base[k][rn];if(b&&isH(b[i])&&!isH(r[i])&&!(isH(r[i-1]||'.')||isH(r[i+1]||'.')))weaker.push(k+' '+rn+'/'+m.xs[i])}}
  q.S+=s;q.U+=u;all+=s+u;if(s+u>JOB.allow)q.bad.push(k+': '+w.join(' '))}
 for(const wn in per){const q=per[wn];rec(wn+': '+q.moves+' moves, a dummy at '+JOB.places+' places each: what is painted over it hurts it, what hurts it is painted',q.bad.length===0&&q.moves>0,{seenButHarmless:q.S,hurtsUnseen:q.U,bad:q.bad.slice(0,8)})}
 D1.all=[plays,hits,all].join(' ');rec('the moves hit at all (the measuring works)',hits>plays*.2,[plays,hits]);
 rec('nothing became weaker: every place that was hurt before is still hurt (or the place beside it)',weaker.length<=JOB.weak,weaker.slice(0,20));
 const has=n=>{try{return eval('typeof '+n)!=='undefined'}catch(e){return false}};
 if(has('hqX')){const src=String(hqX);rec('the rule of the block throws no dice',!/\brnd\(|Math\.random/.test(src),src.length)}}
rec('no error',!errs().length,errs());

}catch(e){rec('THE TEST THREW',false,String(e&&e.stack||e).slice(0,900))}

{const out={steps:BH.steps,data:BH.data,errors:errs()};window.__noCamp=1;
if(BH.sn.length){const cw=BH.cw,cols=Math.min(BH.cols,BH.sn.length),rows=Math.ceil(BH.sn.length/cols),ch=Math.max(...BH.sn.map(q=>q.c.height))+18,s=document.createElement('canvas');s.width=cols*(cw+4);s.height=rows*(ch+4);
 const x=s.getContext('2d');x.fillStyle='#15121c';x.fillRect(0,0,s.width,s.height);x.font='12px sans-serif';BH.sn.forEach((q,i)=>{const cx=(i%cols)*(cw+4),cy=Math.floor(i/cols)*(ch+4);x.drawImage(q.c,cx,cy+16);x.fillStyle='#fff';x.fillText(q.label,cx+4,cy+12)});
 const p=document.createElement('pre');p.id='__png';p.textContent='PNG['+s.toDataURL('image/png').split(',')[1]+']';document.body.appendChild(p)}
const p=document.createElement('pre');p.id='__t';p.textContent='B64['+btoa(unescape(encodeURIComponent(JSON.stringify(out))))+']';document.body.appendChild(p)}
})();