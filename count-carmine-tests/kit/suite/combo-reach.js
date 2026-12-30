/* The great moment of a weapon combo hurts whom its picture reaches (2.14.0). The owner, 2026-12-29: "I love how the aoe for duo atks are large
however still make them somewhat logical". All 56 orders, begun through the real keys: with a crowd of eleven round the six he fights (on a high
ledge, at both edges of the floor, fliers at four heights) exactly those of the crowd are hurt whom the great picture reaches, for half a share,
and the floor is wounded under exactly those; with four of the six in the air each of the six still takes a whole share, and whom the great picture
does not reach is struck by the weapon itself, painted on him. The blow is decided in one tick and the tongues keep to it. When all six fly,
the shape is up there with them and whoever stands on the ground far below it is not hurt. */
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
/* combo-reach: the great moment of a weapon combo hurts whom its picture reaches (2.14.0).
   The owner, 2026-12-29: "I love how the aoe for duo atks are large however still make them somewhat logical".
   Until 2.13 the great moment hurt everybody on the screen wherever he was. Now: along the floor it is as wide as the screen, as before; upwards each striking weapon
   reaches as far as its shape does (UP below: how high somebody's feet may be over the strike's floor), arrows fall from the sky on everybody, an attack of its own
   reaches as far as its picture (all of the screen for twenty of them, less for the four in want()). One of the six he fights is never weaker for it: whom the great
   picture does not reach is struck by the weapon itself (a strike drawn on him) for the same third. Whoever else is out of reach is not hurt, and has no wound under him.
   All 56 orders, each begun through the real keys, twice: with a crowd round the six (who of the crowd is hurt?) and with four of the six in the air.
   What is smaller than in 2.13, said plainly: in the air the floor shapes of sword, spear, axe, daggers, rapier and trident reached everybody and now reach as
   high as UP; the Ballista hurts nobody behind it any more, on the floor either. The four smaller pictures begun in a jump still hurt the whole screen. */
const HAS=typeof cboIn==='function',PAIRS=[];for(let a=0;a<8;a++)for(let b=0;b<8;b++)if(a!==b)PAIRS.push([a,b]);
const nm=(a,b)=>CBONM[a][b]+' ('+WP[a].n+' + '+WP[b].n+')';
const prep=(a,b)=>{heldTip=1;cboTip=1;SAVE.wl=[a,b];P.w=a;stats();P.dg=2;P.srX=null;P.cds=P.cds.map(()=>0);P.cdt=P.cdt.map(()=>0);if(typeof bqFill==='function')bqFill();P.crit=0};
/* the test's own table, read off the pictures: how high the feet may be for the floor shape of each striking weapon to reach him */
const UP=[160,180,100,1e9,200,160,160,1e9],LOW=60;   /* and not more than LOW below it */
/* c.sb: the weapon that strikes (the second one; in Shadow Volley the bow). c.f: the way the attack looks. Where its things stand (c.q) is read from the attack itself */
const want=(a,b,e,c)=>{const k=a*8+b,lift=G-c.gy,rel=e.feet-lift;   /* lift: how far the strike's floor lies above the ground (the lowest floor of the six); rel: his feet above it */
 if(!CBOX2[k])return UP[c.sb]>1e8||rel<=UP[c.sb]&&rel>-LOW;
 if(lift>1)return true;   /* the four smaller pictures are only measured on the island's own floor */
 if(k===8)return e.feet<=160||Math.abs(e.x1-P.x)<=34;                                  /* the Carousel: the flat disc, and the cut down the pole */
 if(k===11)return (e.x1-P.x)*c.f>-24&&e.feet<=115||Math.abs(e.x1-c.q.cx)<=95;      /* the Ballista: ahead of him, or where the tower stands */
 if(k===19)return e.feet<=50||Math.abs(e.x1-c.q.Lx)<=115;                           /* the Returning Axe: the split floor, and where the axe comes down */
 if(k===24)return e.feet<=40||Math.abs(e.x1-c.q.Lx)<=50;                            /* the Pendulum: the floor's shock, and the blade */
 return true};
const bad=[];let stuck=0;
/* what the combo paints in this very moment, alone on a colour no weapon has (the game's own painter, behind him and in front of him; as in combo-wide), and how
   much of a box of 28 x 44 round somebody's middle is painted then (0 to 1) */
const alone=()=>{g.save();g.setTransform(1,0,0,1,0,0);g.globalAlpha=1;g.fillStyle='#ff00ff';g.fillRect(0,0,cv.width,cv.height);g.setTransform(S,0,0,S,0,0);g.translate(-cam,-camY);cboDraw(0);cboDraw(1);g.restore();
 const d=g.getImageData(0,0,cv.width,cv.height).data;draw0();return d};
const painted=(A,e)=>{const k=cv.width/W,x0=Math.round((e.x-cam-14)*k),y0=Math.round((cy(e)-camY-22)*k),w=Math.round(28*k),h=Math.round(44*k);let n=0,m=0;
 for(let y=Math.max(0,y0);y<Math.min(cv.height,y0+h);y++)for(let x=Math.max(0,x0);x<Math.min(cv.width,x0+w);x++){const i=(y*cv.width+x)*4;m++;if(Math.abs(A[i]-255)+A[i+1]+Math.abs(A[i+2]-255)>45)n++}return m?n/m:0};
const start=(tag,calm)=>{down('g');let n=0;while(!P.hk&&n++<300){calm();frames(1/60)}if(!P.hk){bad.push([tag,'no held skill',P.sk0]);up('g');keysUp();return false}frames(.05,calm);
 down('2');n=0;while(P.sk0!=='cbo'&&n++<12){calm();frames(1/60)}up('2');if(P.sk0!=='cbo'){bad.push([tag,'did not start',P.sk0]);up('g');keysUp();return false}return true};
/* a stage: T the six he fights [dx, feet above the floor], O whoever else [kind, dx, feet]; one ledge 210 over the floor, 300 behind him, the island's others put away */
const stage=(a,b,T,O)=>{fresh({d:1,w:[a,b],armor:[]});empty();prep(a,b);P.x=Math.round(WW/2);P.f=1;const x0=P.x;
 const p=PL.find(q=>!q.dead&&q.w>90);PL.forEach(q=>{q.mvx=q.cr=q.bo=0;q.ct=0;if(q!==p)q.x=q.x0=-9000});if(p){p.x=p.x0=x0-300-p.w/2;p.y=G-210}
 const mk=(t,dx,feet,tg)=>{const e=foe(t,x0+dx);e.hp=e.mh=1e6;e.ng=99;e.x1=x0+dx;e.dx=dx;e.feet=feet;e.tg=tg;if(feet){e.y=e.y1=FLY[t]?G-feet-24:G-feet;if(FLY[t])e.hy=e.y}return e};
 const es=T.map(([dx,feet])=>mk(feet?'bat':'zombie',dx,feet,1)).concat(O.map(([t,dx,feet])=>mk(t,dx,feet,0)));
 /* he stays where he stands until the combo begins (a held skill would carry him and the picture away) */
 const calm=()=>{P.crit=0;P.hp=P.mh;if(P.sk0!=='cbo'){P.x=x0;P.vx=0;P.f=1}for(const e of es){e.tm=9;e.s='idle';e.vx=0;e.x=e.x1;if(e.y1){e.y=e.y1;e.vy=0;if(!FLY[e.t])e.on=true}}eshots=[];zones=[]};
 return{es,calm,p,x0}};
/* one order on a stage: what each enemy lost in the tick of the great moment (g), in the whole combo (all), the strikes of the weapon itself (own), the great moment's wounds */
const play=(a,b,T,O,how,X)=>{const tag=nm(a,b),St=stage(a,b,T,O),es=St.es,calm=St.calm;X=X||{};noDraw(1);frames(1.6,calm);   /* the picture comes to rest on him */
 if(how==='air'){calm();P.y=G-130;P.on=false;P.vy=0;P.f=1;cboGo(a,b)}else if(!start(tag,calm)){noDraw(0);return null}
 cracks=[];const c=CBO,h0=es.map(e=>e.hp);let last=h0.slice(),was=0,g=null,own=null,asked=null,t=0,pic=null,hG=null;
 const tgOk=es.every(e=>!!e.tg===c.L.includes(e))&&c.L.length===T.length;
 t=ticks(6,()=>{if(P.sk0!=='cbo')return true;if(how==='air'){P.y=G-130;P.vy=0}const now=es.map(e=>e.hp);
  if(c.fd&&!was){was=1;g=now.map((h,i)=>last[i]-h);own=c.pts.filter(q=>q.gx).map(q=>es.indexOf(q.o));asked=es.map(e=>want(a,b,e,c));hG=now.slice();if(X.great)X.great(es)}
  if(was&&!pic&&X.pic&&c.t-c.tf>=.1){calm();pic=es.map(e=>r2(painted(alone(),e)))}   /* a tenth of a second after the blow: how much of the picture is on each */
  last=now;calm()});
 up('g');keysUp();noDraw(0);if(!(t<5.9)||!g){stuck++;bad.push([tag,'it does not come to its great moment or does not end',r2(t)]);return null}
 return{tag,es,g,own,asked,tgOk,pic,later:hG?es.map((e,i)=>hG[i]-e.hp):null,cam:Math.round(cam-(St.x0-W/2)),tot:c.tot,all:es.map((e,i)=>h0[i]-e.hp),gm:cracks.filter(k=>k.cb===1),S:St,f:c.f}};

rec('this build has the rule (cboIn)',HAS,typeof cboIn);

/* ---------- 1. a crowd round the six: who of the crowd is hurt ---------- */
const T1=[[-120,0],[-80,0],[-40,0],[50,0],[90,0],[130,0]];
const O1=[['zombie',-300,210],['zombie',360,0],['zombie',-350,0],['bat',300,86],['bat',-280,86],['bat',240,126],['bat',-230,126],['bat',190,176],['bat',-185,176],['bat',345,226],['bat',-335,226]];
const wrong=[],half=[],plan=[],mark=[],table={};let nOut=0,nIn=0,ledgeGone=0;
for(const [a,b] of PAIRS){const r=play(a,b,T1,O1);if(!r)continue;const by=r.es.filter(e=>!e.tg),ix=e=>r.es.indexOf(e);
 if(!r.tgOk||Math.abs(r.cam)>60)plan.push([r.tag,r.tgOk,r.f,r.cam]);
 const got=by.map(e=>r.g[ix(e)]>0),exp=by.map(e=>r.asked[ix(e)]);table[r.tag]=got.map(x=>x?'X':'.').join('');
 if(String(got)!==String(exp))wrong.push([r.tag,'hurt '+got.map(x=>x?'X':'.').join(''),'should be '+exp.map(x=>x?'X':'.').join('')]);
 by.forEach((e,i)=>{if(exp[i])nIn++;else nOut++;if(got[i]&&Math.abs(r.g[ix(e)]-r.tot/2)>.51)half.push([r.tag,e.dx,e.feet,r2(r.g[ix(e)]),r2(r.tot/2)])});
 /* the wounds: under each of the three others who have a floor under them (on the ledge, at both edges) exactly when he is hurt; the axe's held skill may break the ledge */
 const L=by[0],at=(e,Y)=>r.gm.filter(k=>Math.abs(k.x-e.x1)<45&&Math.abs(k.y-Y)<1).length;
 if(r.S.p&&r.S.p.dead)ledgeGone++;else if(at(L,G-210)!==(got[0]?1:0)||at(by[1],G)!==(got[1]?1:0)||at(by[2],G)!==(got[2]?1:0))mark.push([r.tag,got[0],r.gm.map(k=>[Math.round(k.x-r.S.x0),Math.round(G-k.y)])])}
note('who of the eleven others is hurt, in the order: on the ledge 210 up, at both edges of the floor, fliers with their feet 86, 86, 126, 126, 176, 176, 226, 226 up',table);
rec('all 56 orders come to their great moment and end, and the six nearest are the six he fights',!stuck&&!plan.length,[stuck,plan.slice(0,6)]);
rec('of the eleven others exactly those are hurt whom the great picture reaches, in all 56 orders ('+nIn+' reached, '+nOut+' out of reach)',!wrong.length&&nOut>150,[wrong.length,wrong.slice(0,8)]);
rec('whom it reaches takes half a share, as before',!half.length,half.slice(0,6));
rec('the floor is wounded under each of the three others who stand (on the ledge, at both edges) exactly when he is hurt',!mark.length&&ledgeGone<20,[ledgeGone,mark.slice(0,6)]);

/* ---------- 2. four of the six in the air: nobody he fights is weaker, and whom the picture does not reach is struck by the weapon itself ---------- */
const T2=[[-45,0],[55,0],[115,126],[-120,176],[195,226],[-150,86]],weak=[],strikes=[],plan2=[];let nOwn=0;
for(const [a,b] of PAIRS){const r=play(a,b,T2,[]);if(!r)continue;
 if(!r.tgOk)plan2.push([r.tag,r.tgOk,r.f]);
 r.es.forEach((e,i)=>{if(!(r.all[i]>=r.tot-1)||Math.abs(r.g[i]-r.tot/3)>.51)weak.push([r.tag,e.dx,e.feet,r2(r.all[i]),r2(r.g[i]),r2(r.tot)])});
 const exp=r.es.map((e,i)=>r.asked[i]?-1:i).filter(i=>i>=0),got=r.own.slice().sort((x,y)=>x-y);nOwn+=exp.length;
 if(String(exp)!==String(got))strikes.push([r.tag,'drawn on '+got,'should be on '+exp])}
rec('the six are the six he fights in all 56 orders',!plan2.length,plan2.slice(0,6));
rec('each of the six takes a third in the great moment and a whole share in all, on the floor or in the air, in or out of reach',!weak.length,[weak.length,weak.slice(0,6)]);
rec('exactly those of the six whom the great picture does not reach are struck by the weapon itself, a strike drawn on each ('+nOwn+' in the 56 orders)',!strikes.length&&nOwn>60,[strikes.length,strikes.slice(0,8)]);

/* ---------- 2b. that strike is SEEN: a tenth of a second after the blow something of the combo's is painted on each of the six whom the great picture does not
   reach, also in the four attacks of their own with a smaller picture (their painter knows no ready-made strikes) ---------- */
const unseen=[];let nSeen=0;for(const [a,b] of [[1,0],[1,3],[2,3],[3,0],[5,0],[1,2]]){const r=play(a,b,T2,[],'',{pic:1});if(!r||!r.pic){unseen.push([nm(a,b),'no picture']);continue}
 r.es.forEach((e,i)=>{if(r.asked[i])return;nSeen++;if(!(r.pic[i]>=.04))unseen.push([r.tag,e.dx,e.feet,r.pic[i]])})}
rec('a strike is painted on each of the six who is out of reach ('+nSeen+' of them in six orders, four of these attacks of their own)',!unseen.length&&nSeen>=12,unseen.slice(0,8));

/* ---------- 2c. the blow is decided in one tick, and the tongues keep to it: of two fliers one is within reach of the sword's shape in the great moment (feet 126)
   and one is not (176); right after the blow the first is carried up out of reach and the second comes down into it. The first is hurt and the tongue still goes to
   him; the second is not hurt, then or later, and no tongue goes to him ---------- */
{const O3=[['bat',240,126],['bat',-230,176]],r=play(5,0,T1,O3,'',{pic:1,great:es=>{const A=es[6],B=es[7];A.feet=230;A.y=A.y1=A.hy=G-230-24;B.feet=86;B.y=B.y1=B.hy=G-86-24}});
 const ok=!!r&&r.pic&&r.g[6]>0&&r.g[7]===0&&r.later[7]===0&&r.pic[6]>=.04&&r.pic[7]<.01;
 rec('two fliers change places right after the blow: the one who was reached is hurt and keeps his tongue, the other is not hurt and gets none',ok,r?[r.g[6],r.g[7],r.later[7],r.pic&&r.pic[6],r.pic&&r.pic[7]]:'did not run')}

/* ---------- 2d. when all six fly, the strike's floor is up there with them (feet 126 up) and so is the shape: whoever stands on the ground, 126 below it, is not
   hurt, a flier at their height is, one 174 higher only by spear and daggers. Arrows fall on all of them. One order per striking weapon with a floor shape ---------- */
{const T3=[[-120,126],[-80,126],[-40,126],[50,126],[90,126],[130,126]],O4=[['zombie',220,0],['zombie',-240,0],['bat',280,126],['bat',-300,300]],low=[];let nLow=0;
 for(const [a,b] of [[2,0],[2,1],[1,2],[0,3],[1,4],[0,5],[0,6]]){const r=play(a,b,T3,O4);if(!r){low.push([nm(a,b),'did not run']);continue}
  const got=r.es.slice(6).map((e,i)=>r.g[6+i]>0?1:0).join(''),exp=b===3?'1111':b===1||b===4?'0011':'0010';nLow++;
  if(!r.tgOk||got!==exp||got!==r.es.slice(6).map((e,i)=>r.asked[6+i]?1:0).join(''))low.push([r.tag,r.tgOk,'hurt '+got,'should be '+exp])}
 rec('all six in the air: the two on the ground far below the shape are not hurt, the flier beside the six is, the one far above only by spear and daggers; arrows fall on all four ('+nLow+' orders)',!low.length&&nLow===7,low)}

/* ---------- 3. the four smaller pictures are only measured on the island's floor: begun in the air they reach as before ---------- */
const air=[];for(const [a,b] of [[1,0],[1,3],[2,3],[3,0]]){const r=play(a,b,T1,O1,'air');if(!r)continue;const miss=r.es.filter((e,i)=>!e.tg&&!(r.g[i]>0)).map(e=>[e.dx,e.feet]);if(miss.length)air.push([r.tag,miss])}
rec('the Carousel, the Ballista, the Returning Axe and the Pendulum begun in the air hurt everybody on the screen, as before',!air.length,air);
rec('nothing else went wrong',!bad.length,bad.slice(0,8));
rec('no error',!errs().length,errs());
}catch(e){rec('THE TEST THREW',false,String(e&&e.stack||e).slice(0,900))}
{const out={steps:BH.steps,data:BH.data,errors:errs()};window.__noCamp=1;const p=document.createElement('pre');p.id='__t';p.textContent='B64['+btoa(unescape(encodeURIComponent(JSON.stringify(out))))+']';document.body.appendChild(p)}
})();
