/* hero-new-look: the knight's look of 2.15.0.
   The owner, 2026-12-30, on sheets of the hero in plate armour: "the models arnt matching well for both armors", "make it less dramatic" (the metal ones),
   "make the models fit better", "also make the cape more clear", "the chestplate is slightly too big", "make his leggs bigger",
   "put the sword sheive on the waist or smth".
   Measured on the knight painted alone on an empty canvas, and in play:
   - his legs are drawn about a quarter wider and a sixth longer than the rest of him, his soles stand on the floor, and the top of his head is where it was
     (he did not get taller: nothing above the belt moved);
   - plate armour of every stage stays inside the box round the knight's own armour: its top, back and front edge (it stood up to 4.2 px higher and 2.5 px further back);
   - the cape is one cloth with a quiet hem (it had teeth) and reaches further behind him;
   - the sword's sheath hangs at his belt (it stood on his back), a sword put away shows its hilt at his waist, and the sheath's end is never under the floor:
     standing with the sword in hand, standing with it put away, running, a jump and its landing, on guard, striking, dashing, shooting the bow,
     a goblin's duck, hurt, a weapon switch, at the camp
     (at the forge he carries no weapon: the forge's own tests look at his feet there);
   - struck down, on the ground or out of the air, he kneels on the floor (the bigger legs are enlarged from the floor under him: the fall tells them where it is),
     and when he lies the sheath lies along him instead of standing up into the air;
   - on the sled, where he sits on a pose "in the air" and the sheath would hang straight down through the sled, it lies on the sled behind him
     (the pose names the floor for the sheath: sfl);
   - in the sling's pouch, where he sits on the ground on a pose "in the air" and leans back, neither the sheath's end nor the cape's hem hangs through the
     ground: the sheath rests on the pouch's rim and the cape ends on the ground (the pose names the floors: sfl for the sheath, cfl for the cape);
   - a finishing scene is painted to its end without an error, with the sword in his hand and with it put away (for some pictures the knight is drawn
     there without a pose; an earlier form of the sheath's rule fell over there, and tests that do not paint could not see it). */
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
const PCS=['helm','chest','legs','boots'];
const Z=4,OX=70,OY=105,CW=110*Z,CH=120*Z,c=document.createElement('canvas');c.width=CW;c.height=CH;const cx=c.getContext('2d',{willReadFrequently:true});
let SH=null,LEG=null,BODY=null,CAPE=null,GRIP=null,BARE=0,R=null,FLR=null,SLED=null,FLG=null;   /* FLG: the sling ride: the sheath's end and the cape's hem, px under his place */   /* FLR: the floor, where the test knows it better than P.y (a fall out of the air) */
const s0=stSheath,l0=hxLeg,h0=hxHips,cape0=hxCape,w0=weapon2,p0=stowPic,d0=drawP;
const un=(m,x,y)=>[+((m.a*x+m.c*y+m.e)/Z-OX).toFixed(1),+((m.b*x+m.d*y+m.f)/Z-OY).toFixed(1)];
/* on the test's own canvas: where the sheath, the legs, the hips, the cape and a stowed sword are painted; in play (R): how far the sheath's two ends are from the floor */
stSheath=function(w){if(w===0){const m=g.getTransform();if(SLED&&SLED.b)SLED.en=(m.b*59.4+m.f-SLED.b.f)/SLED.b.d;if(FLG&&FLG.b)FLG.en=(m.b*59.4+m.f-FLG.b.f)/FLG.b.d;if(g===cx)SH={mouth:un(m,4.6,0),end:un(m,59.4,0)};else if(R&&R.b&&(P.on||FLR!==null)){const y=L=>(m.b*L+m.f-R.b.f)/R.b.d-(FLR!==null?FLR:P.y),e=y(59.4),o=y(4.6);R.n++;if(e>R.max){R.max=e;R.at=R.t}R.up=Math.max(R.up,o-e);R.mouth=Math.max(R.mouth,o)}}return s0.apply(this,arguments)};
hxLeg=function(hx,hy,t,k2,L,fr,vp,al,ab,fx){if(g===cx){const m=g.getTransform();LEG=[Math.hypot(m.a,m.b),Math.hypot(m.c,m.d)]}
 if(SLED&&SLED.b){/* toe and heel of this foot, in px under his place */const m=g.getTransform(),a=t+k2,ax=hx-Math.sin(t)*11-Math.sin(a)*8.6,ay=hy+Math.cos(t)*11+Math.cos(a)*8.6,b=a+(fx||0),q=(x,y)=>{const u=ax+x*Math.cos(b)-y*Math.sin(b),v=ay+x*Math.sin(b)+y*Math.cos(b);return(m.b*u+m.d*v+m.f-SLED.b.f)/SLED.b.d};SLED.so.push(q(10.4,5.4),q(-4.4,5.4))}
 return l0.apply(this,arguments)};
hxHips=function(){if(g===cx){const m=g.getTransform();BODY=[Math.hypot(m.a,m.b),Math.hypot(m.c,m.d)]}return h0.apply(this,arguments)};
hxCape=function(){if(g===cx)CAPE={m:g.getTransform(),a:[].slice.call(arguments),ss:g.strokeStyle,lw:g.lineWidth};if(BARE)return;
 if(FLG&&FLG.b){/* the lowest point of the cape's outline: its first path, end points and the middle between a control point and its end */const q0=g.quadraticCurveTo,m0=g.moveTo,c0=g.closePath,m=g.getTransform(),B=FLG.b;let on=1,mx=-1e9;const see=(x,y)=>{if(on)mx=Math.max(mx,(m.b*x+m.d*y+m.f-B.f)/B.d)};
  g.quadraticCurveTo=function(a,b,c,d){see(c,d);see((a+c)/2,(b+d)/2);return q0.apply(this,arguments)};g.moveTo=function(x,y){see(x,y);return m0.apply(this,arguments)};g.closePath=function(){on=0;return c0.apply(this,arguments)};
  try{return cape0.apply(this,arguments)}finally{g.quadraticCurveTo=q0;g.moveTo=m0;g.closePath=c0;FLG.hem=mx}}
 return cape0.apply(this,arguments)};
weapon2=function(){if(BARE&&g===cx)return;return w0.apply(this,arguments)};
stowPic=function(w,by,n,en,p){if(g===cx){if(w===0&&n>=0&&p)GRIP=un(g.getTransform(),p.x,p.y+by);if(BARE)return}return p0.apply(this,arguments)};
drawP=function(){if(R)R.b=g.getTransform();if(FLG){FLG.b=g.getTransform();FLG.en=null;FLG.hem=null}if(SLED){SLED.b=g.getTransform();SLED.so=[];SLED.en=null;SLED.sit=PZ&&PZ.air&&PZ.y>=10?1:0}return d0.apply(this,arguments)};
const clear=()=>{cx.setTransform(1,0,0,1,0,0);cx.clearRect(0,0,CW,CH)};
const paint=()=>{clear();const S0=S;S=Z;try{cx.setTransform(Z,0,0,Z,0,0);onto(cx,()=>{const x=P.x,y=P.y;P.x=0;P.y=0;try{g.translate(OX,OY);d0()}finally{P.x=x;P.y=y}})}finally{S=S0}return cx.getImageData(0,0,CW,CH).data.slice()};
const box=d=>{let x0=1e9,x1=-1e9,y0=1e9,y1=-1e9;for(let y=0;y<CH;y++)for(let x=0;x<CW;x++)if(d[(y*CW+x)*4+3]>128){if(x<x0)x0=x;if(x>x1)x1=x;if(y<y0)y0=y;if(y>y1)y1=y}return{l:+(x0/Z-OX).toFixed(1),r:+(x1/Z-OX).toFixed(1),t:+(y0/Z-OY).toFixed(1),b:+(y1/Z-OY).toFixed(1)}};
/* the cape alone, as the game painted it a moment ago: its lower edge column by column, and how often that edge turns by a unit or more (a tooth is two turns) */
const hem=()=>{clear();const S0=S;S=Z;try{onto(cx,()=>{g.setTransform(CAPE.m);g.lineJoin='round';g.lineCap='round';g.strokeStyle=CAPE.ss;g.lineWidth=CAPE.lw;cape0.apply(null,CAPE.a)})}finally{S=S0}
 const d=cx.getImageData(0,0,CW,CH).data,low=[];for(let x=0;x<CW;x++){let m=-1;for(let y=CH-1;y>=0;y--)if(d[(y*CW+x)*4+3]>128){m=y;break}if(m>=0)low.push(m/Z)}
 let turns=0,dir=0,ext=low[0];for(const v of low){if(!dir){if(v<ext-1){dir=-1;ext=v}else if(v>ext+1){dir=1;ext=v}}else if(dir>0){if(v>ext)ext=v;else if(v<ext-1){turns++;dir=-1;ext=v}}else{if(v<ext)ext=v;else if(v>ext+1){turns++;dir=1;ext=v}}}
 return{turns,box:box(d)}};
const still=(w,st,race)=>{fresh({w,all:0,race:race||'human',armor:st?PCS:[],save(){SAVE.al={};if(st)for(const k of PCS)SAVE.al[k]=st-1}});empty();T=.4;P.wt=0;stats();frames(.4);T=.4};
try{
/* ---- 1. alone on an empty canvas: own armour and the four stages of plate, the sword in his hand ---- */
const M={};
for(const st of [0,1,2,3,4]){still([0],st);SH=LEG=BODY=CAPE=null;BARE=0;paint();const sh=SH,lg=LEG&&BODY?[+(LEG[0]/BODY[0]).toFixed(3),+(LEG[1]/BODY[1]).toFixed(3)]:null;BARE=1;const C=box(paint());BARE=0;M[st]={sh,lg,body:C,cape:CAPE?hem():null}}
BH.data.alone=M;
rec('the legs are drawn 1.2 to 1.3 times as wide and 1.1 to 1.25 times as long as the rest of him',[0,4].every(st=>M[st].lg&&M[st].lg[0]>=1.2&&M[st].lg[0]<=1.3&&M[st].lg[1]>=1.1&&M[st].lg[1]<=1.25),[M[0].lg,M[4].lg]);
rec('his soles stand on the floor and the top of his head is where it was, 63.3 px up (he is not taller)',Math.abs(M[0].body.t+63.3)<=1.5&&[0,1,2,3,4].every(st=>M[st].body.b>=-1.5&&M[st].body.b<=1),[0,1,2,3,4].map(st=>[M[st].body.t,M[st].body.b]));
{const o=M[0].body,bad=[1,2,3,4].filter(st=>{const b=M[st].body;return b.t<o.t-1.5||b.l<o.l-1.5||b.r>o.r+1.5});
 rec('plate armour of every stage stays inside the box round the knight\'s own armour, give or take 1.5 px (top, back, front)',!bad.length,{own:o,plate:[1,2,3,4].map(st=>M[st].body)})}
rec('the cape is one cloth: its lower edge turns at most 3 times (teeth were more), and it reaches at least 27 px behind him',[0,4].every(st=>M[st].cape&&M[st].cape.turns<=3&&M[st].cape.box.l<=-27),[0,4].map(st=>M[st].cape));
{const s=M[0].sh;rec('the sword\'s sheath hangs at the belt: its mouth 20 to 34 px over the floor at his middle, its end behind him, lower, and over the floor',!!s&&s.mouth[1]<=-20&&s.mouth[1]>=-34&&Math.abs(s.mouth[0])<=8&&s.end[0]<s.mouth[0]-8&&s.end[1]>s.mouth[1]+10&&s.end[1]<=-1,s)}
{still([1,0],2);GRIP=null;paint();rec('a sword put away shows its hilt at his waist, 22 to 36 px over the floor',!!GRIP&&GRIP[1]<=-22&&GRIP[1]>=-36&&Math.abs(GRIP[0])<=8,GRIP)}
/* ---- 2. in play: the sheath's end against the floor ---- */
const go=(w,o)=>{fresh(Object.assign({w,all:0},o||{}));empty();P.wt=0;stats();frames(.2)};
const meas=(sec,each)=>{R={n:0,max:-99,up:-99,mouth:-99,t:0,at:0,b:null};frames(sec,t=>{R.t=t;if(each)return each(t)});const r=R;R=null;return r};
const near=(t,x)=>Math.abs(t-x)<.009,all=[];
go([0,1]);all.push(['stands, the sword in his hand',meas(1.2)]);
go([1,0]);all.push(['stands, the sword put away',meas(1.2)]);
go([0,1]);down('d');all.push(['runs',meas(1.2)]);up('d');
go([0,1]);all.push(['jumps and lands',meas(1.6,t=>{if(near(t,.1))down('w');if(near(t,.2))up('w')})]);
go([0,1]);down('f');all.push(['on guard',meas(.8)]);up('f');
go([0,1]);all.push(['strikes',meas(2.4,t=>{if(near(t,.1)||near(t,.5)||near(t,.9))hit('e');if(near(t,1.5))hit('r')})]);
go([0,1]);down('d');all.push(['dashes',meas(1,t=>{if(near(t,.2))hit('c')})]);up('d');
go([3,0]);all.push(['shoots the bow',meas(2,t=>{if(near(t,.2)||near(t,.8))hit('e');if(near(t,1.3))hit('r')})]);
go([0,1],{race:'goblin'});down('s');all.push(['a goblin ducks',meas(.9)]);up('s');
go([0,1]);all.push(['is hurt',meas(1,t=>{if(near(t,.1)){P.hp=P.mh;hurtP(3)}})]);
go([0,1]);all.push(['switches weapons',meas(1,t=>{if(near(t,.1))hit('2');if(near(t,.6))hit('1')})]);
go([0,1]);scenes(1);hit('Tab');all.push(['at the camp',meas(3.2)]);scenes(0);
BH.data.sheath=all.map(a=>[a[0],a[1].n,+a[1].max.toFixed(1)]);
{const bad=all.filter(a=>a[1].n<5||a[1].max>.5);rec('the sheath is painted in each of these 12 moments of play and its end never stands in the floor',!bad.length,bad.map(a=>[a[0],a[1].n,+a[1].max.toFixed(1)]))}
/* ---- 3. struck down: he kneels on the floor, and the sheath of the lying knight lies along him ---- */
const lc=document.createElement('canvas');lc.width=300;lc.height=260;const lx=lc.getContext('2d',{willReadFrequently:true});
const low=fl=>{lx.setTransform(1,0,0,1,0,0);lx.clearRect(0,0,300,260);lx.setTransform(1,0,0,1,150-P.x,200-fl);onto(lx,()=>d0());const d=lx.getImageData(0,0,300,260).data;let m=-1;for(let y=259;y>=0&&m<0;y--){let n=0;for(let x=0;x<300;x++)if(d[(y*300+x)*4+3]>200)n++;if(n>=3)m=y}return m-200};
for(const [label,w,put] of [['on the ground',[0,1],()=>{P.x=420;P.y=G;P.on=true;P.f=1}],['out of the air',[1,0],()=>{P.x=420;P.y=G-140;P.on=false;P.vy=-50;P.f=1}]]){
 fresh({w,all:0});isle(5,{});gs.ev=null;enemies=[];chests=[];enemies.push(mk('skeleton',WW-120,G,{tm:1e9}));P.hp=P.mh;P.hurt=0;falK=null;put();scenes(1);for(let n=0;n<6&&mode!=='lose';n++){P.hp=1;P.hurt=0;hurtP(999)}frames(1/60);
 const k=falK&&{fl:falK.fl,td:falK.td};if(!k){scenes(0);rec('struck down '+label+': he falls',false,mode);continue}
 const kn=[],NR=()=>({n:0,max:-99,up:-99,mouth:-99,t:0,at:0,b:null});let lie=null,knl=null;FLR=k.fl;
 frames(2.3,()=>{const q=falQ();if(q>k.td+.45&&q<k.td+.7){kn.push(low(k.fl));if(!knl&&q>k.td+.55){R=NR();draw();knl=R;R=null}}if(q>k.td+1.5&&!lie){R=NR();draw();lie=R;R=null}});FLR=null;scenes(0);
 const f1=r=>r&&{n:r.n,end:+r.max.toFixed(1),mouthOverEnd:+r.up.toFixed(1),mouth:+r.mouth.toFixed(1)};BH.data['fall '+label]={kneel:[kn.length,Math.min(...kn),Math.max(...kn)],kneelSheath:f1(knl),lying:f1(lie)};
 rec('struck down '+label+': while he kneels his lowest point is within 2 px of the floor',kn.length>8&&Math.min(...kn)>=-2&&Math.max(...kn)<=2,[kn.length,Math.min(...kn),Math.max(...kn)]);
 rec('struck down '+label+': while he kneels the sheath hangs down from his belt (its end 8 px or more under its mouth) and its end is over the floor',!!knl&&knl.n>0&&knl.up<=-8&&knl.max<=.5,f1(knl));
 rec('struck down '+label+': when he lies the sheath lies along him: its end is over the floor and at most 6 px higher than its mouth',!!lie&&lie.n>0&&lie.max<=.5&&lie.up>-99&&lie.up<=6&&lie.mouth<=-1,f1(lie))}
/* ---- 4. the sled ride: he sits on a pose "in the air", where the sheath is left to hang. It must lie on the sled, not hang through it ---- */
{window.__noFast=1;const def=(s,goal,t,o)=>Object.assign({s,kind:'normal',goal,th:t,name:'Test',haz:'',chest:false,forge:false},o||{});
 fresh({w:[0,1],all:0});scenes(0);setupStage(5,def(5,'clear','meadow'));cut=null;gs.ev=null;const from=CUR,th=Object.keys(TH).find(t=>!/^castle$|^oq/.test(t)&&+JN.jeSled.pick(def(5,'clear','meadow'),def(9,'clear',t))>0)||'snow';
 setupStage(9,def(9,'clear',th));cut=null;gs.ev=null;P.w=0;stats();P.hp=P.mh;scenes(1);jnBegin(from,'jeSled');const s=cut,ok=!!s&&s.jn==='jeSled';let mx=-99,n=0;
 if(ok){SLED={b:null,so:[],en:null,sit:0};frames(s.dur+1,()=>{if(cut!==s)return true;const q=SLED;if(q.en!==null&&q.so.length&&q.sit){n++;mx=Math.max(mx,q.en-Math.max(...q.so))}q.en=null;q.so=[]});SLED=null}
 scenes(0);cut=null;window.__noFast=0;BH.data.sled={theme:th,pictures:n,endUnderLowestSole:+mx.toFixed(1)};
 rec('on the sled the sheath lies on the sled behind him: while he sits its end is at most 3 px lower than his lowest sole',ok&&n>60&&mx<=3,[ok,n,+mx.toFixed(1)])}
/* ---- 4b. the sling ride: he sits in the pouch on the ground, on a pose "in the air", his place 14 px under the ground line (y 0 of that scene; he is drawn 1.06
   times as large). What hangs went through the ground there: the sheath, and the cape, which swings down behind him as he leans back ---- */
{window.__noFast=1;const def=(s,goal,t,o)=>Object.assign({s,kind:'normal',goal,th:t,name:'Test',haz:'',chest:false,forge:false},o||{});
 fresh({w:[0,1],all:0});scenes(0);setupStage(5,def(5,'clear','meadow'));cut=null;gs.ev=null;const from=CUR,th=Object.keys(TH).find(t=>!/^castle$|^oq/.test(t)&&+JN.jeFling.pick(def(5,'clear','meadow'),def(9,'clear',t))>0)||'sunset';
 setupStage(9,def(9,'clear',th));cut=null;gs.ev=null;P.w=0;stats();P.hp=P.mh;scenes(1);jnBegin(from,'jeFling');const s=cut,ok=!!s&&s.jn==='jeFling'&&typeof jefWay==='function';let sm=-99,cm=-99,n=0;
 if(ok){FLG={b:null,en:null,hem:null};frames(JEF.T.rel+.2,()=>{if(cut!==s)return true;const q=FLG,w=jefWay(s.t);if(q.en!==null&&q.hem!==null&&w.how==='sit'&&!(w.k>0)&&s.t>JEF.T.sit+.05){const gr=-w.y/1.06;n++;sm=Math.max(sm,q.en-gr);cm=Math.max(cm,q.hem-gr)}q.en=null;q.hem=null});FLG=null}
 scenes(0);cut=null;window.__noFast=0;BH.data.sling={theme:th,pictures:n,sheathEndUnderGround:+sm.toFixed(1),capeHemUnderGround:+cm.toFixed(1)};
 rec('in the sling\'s pouch neither the sheath nor the cape hangs through the ground: while he sits, the sheath\'s end and the cape\'s hem are over it',ok&&n>30&&sm<=0&&cm<=0,[ok,n,+sm.toFixed(1),+cm.toFixed(1)])}
/* ---- 5. a finishing scene, painted. For some pictures the knight is drawn there without a pose of the scene's own; an earlier form of the sheath's floor rule
   fell over exactly there, and the tests that do not paint could not see it ---- */
for(const [label,w] of [['the sword in his hand',[0,1]],['the sword put away',[1,0]]]){let err='',n=0,sc=0;
 try{fresh({w,all:0});const m=mini('warlord');scenes(1);P.x=m.x-80;P.f=1;frames(.2);finish(m);frames(7,()=>{n++;if(SCN)sc++})}catch(e){err=String(e&&e.message||e).slice(0,200)}
 scenes(0);keysUp();
 rec('a finishing scene, '+label+', is painted to its end without an error',!err&&n>300&&sc>30,[err,n,sc])}
}finally{stSheath=s0;hxLeg=l0;hxHips=h0;hxCape=cape0;weapon2=w0;stowPic=p0;drawP=d0}
if(typeof note==='function'){note('fall on the ground',BH.data['fall on the ground']);note('fall out of the air',BH.data['fall out of the air']);note('sled',BH.data.sled);note('sling',BH.data.sling)}
rec('no error',!errs().length,errs());
}catch(e){rec('THE TEST THREW',false,String(e&&e.stack||e).slice(0,900))}
{const out={steps:BH.steps,data:BH.data,errors:errs()};window.__noCamp=1;const p=document.createElement('pre');p.id='__t';p.textContent='B64['+btoa(unescape(encodeURIComponent(JSON.stringify(out))))+']';document.body.appendChild(p)}
})();
