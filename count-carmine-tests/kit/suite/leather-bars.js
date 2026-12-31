/* The bars in play with the leather armor (2.18.0, the owner 2026-12-30: "the helmet abilbities is any damage recived will be transfered to a damage boost"; 2026-12-31: "don't make anything sloppy").
   On the full screen the Grudge is a bar row of its own; the panel has 5 to 8 rows; the message banner stands under it (152, and 17 lower for every row over six); on the simple screen
   "Grudge +N%" stands at the end of the health bar. The game paints the bars into six small cached pictures (HUDP, hudLayer) and a frame only copies them: what is painted outside a
   picture's rectangle is silently lost (an eighth row once vanished that way). So every part is painted directly on a canvas as large as the screen and through the cached pictures,
   in some 300 states (three windows: 800 wide, 1440 wide, zoom 1.6; four heroes; island, the Count, the sea; sword, bow, trident; both screens; Grudge 0 and 1; a banner of one and of
   two lines; 0, 9 and 9999 leather): not one painted dot lies outside its picture. A hero without leather keeps the live game's six pictures, words and places (fingerprints measured on
   2.17.1), except that the banner no longer lies over a seven-row panel; and the pictures are never rebuilt while he swaps weapons, gains Grudge or goes to sea.
   Everything is measured by watching what hud() paints (words, boxes, ribbons, bars, dots), not by asking the game how many rows it has */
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
/* the bars in play with the leather armor (2.18.0). Measured by watching what hud() paints, never by asking the game how many rows it has. */
const LIVE=[[0,0,268,172],[316,0,484,76],[316,396,252,54],[0,428,96,24],[40,108,720,102],[676,420,124,32]];   /* the six pictures of the live game 2.17.1 */
const TALL=[[0,0,312,192],null,[276,396,332,54],null,[40,108,720,138],null];
const LEA=typeof LTH!=='undefined'&&typeof ARL!=='undefined'&&typeof AR.lhelm!=='undefined',NEW=typeof hdRows!=='undefined'&&typeof HUDW!=='undefined'&&typeof hudB!=='undefined';
rec('the build has the leather armor (LTH, ARL, the Grudge Cap)',LEA);
rec('the build has the bars that grow with it (hdRows, HUDW, hudB)',NEW);
rec('his handwriting has loaded, or every width would be wrong',document.fonts.check('16px '+PNF),PNF);
const LSET=['lhelm','lchest','llegs','lboots'],jn=a=>JSON.stringify(a),r1=v=>Math.round(v*10)/10;
/* what the state says, worked out here and not by the game's hdRows */
const thrHand=()=>SAVE.she==='thr'&&(SAVE.shs.thr|0)>0&&(P.w<2||P.w===6||(P.w===4&&P.dg<=0)),capOn=()=>LEA&&!!SAVE.ar.lhelm&&SAVE.aw.includes('lhelm'),atSea=()=>CUR.goal==='oq'&&!CUR.oqOut;
const rowsWant=()=>6+(thrHand()?1:0)+(capOn()?1:0)-(atSea()?1:0);
/* ---------- watching: every word, box, ribbon and bar a part paints, in screen units */
const CP=CanvasRenderingContext2D.prototype,ft0=CP.fillText;let on=0,TX=[],BX=[],RB=[],HB=[];
CP.fillText=function(t,x,y,mw){if(on&&String(t).trim()){const m=this.measureText(t),q=mw!==undefined&&m.width>mw?mw/m.width:1,M=this.getTransform(),k=W/this.canvas.width,X=[],Y=[];
  for(const px of [x-m.actualBoundingBoxLeft*q,x+m.actualBoundingBoxRight*q])for(const py of [y-m.actualBoundingBoxAscent,y+m.actualBoundingBoxDescent]){X.push((M.a*px+M.c*py+M.e)*k);Y.push((M.b*px+M.d*py+M.f)*k)}
  TX.push({t:String(t),x:r1((M.a*x+M.e)*k),y:r1((M.d*y+M.f)*k),f:String(this.fillStyle),font:this.font.replace(/,.*$/,''),mw,q,al:this.textAlign,a:Math.min(...X),b:Math.max(...X),c:Math.min(...Y),d:Math.max(...Y)})}return ft0.apply(this,arguments)};
const scr=(x0,y0,x1,y1)=>{const M=g.getTransform(),k=W/g.canvas.width;return[(M.a*x0+M.e)*k,(M.d*y0+M.f)*k,(M.a*x1+M.e)*k,(M.d*y1+M.f)*k]};
const box0=box,rib0=uiRib,hbar0=hbar,mk0=mkCv,hl0=hudLayer;let inL=0,nMk=0;
box=function(x,y,w,h){if(on)BX.push(scr(x,y,x+w,y+h));return box0.apply(this,arguments)};
uiRib=function(x0,x1,y,h){if(on)RB.push(scr(x0,y,x1,y+h));return rib0.apply(this,arguments)};
hbar=function(x,y,w,h,v){if(on)HB.push(scr(x,y,x+w,y+h).concat([v]));return hbar0.apply(this,arguments)};
mkCv=function(){if(inL)nMk++;return mk0.apply(this,arguments)};hudLayer=function(){inL++;try{return hl0.apply(this,arguments)}finally{inL--}};
/* ---------- three canvases as large as the screen: one part painted directly, all parts painted directly, all parts through the cached pictures */
let CT,CA,CL;const mkC=()=>{const c=document.createElement('canvas');c.width=Math.round(W*S);c.height=Math.round(H*S);return c.getContext('2d',{willReadFrequently:true})};
const wipe=x=>{x.setTransform(1,0,0,1,0,0);x.globalAlpha=1;x.clearRect(0,0,x.canvas.width,x.canvas.height);x.setTransform(S,0,0,S,0,0)};
const paint=(i,x,keep)=>{if(!keep)wipe(x);TX=[];BX=[];RB=[];HB=[];x.globalAlpha=1;on=1;try{onto(x,()=>hud(i))}finally{on=0}return{tx:TX,bx:BX,rb:RB,hb:HB}};
const px=x=>new Uint32Array(x.getImageData(0,0,x.canvas.width,x.canvas.height).data.buffer);
/* all painted dots of a canvas: their frame (any dot; solid dots), and those that lie outside the rectangle r of a cached picture (they would be lost) */
const scan=(x,r)=>{const w=x.canvas.width,h=x.canvas.height,d=px(x),X0=Math.floor(r[0]*S+1e-6),Y0=Math.floor(r[1]*S+1e-6),X1=Math.ceil(r[0]*S+Math.ceil(r[2]*S)-1e-6),Y1=Math.ceil(r[1]*S+Math.ceil(r[3]*S)-1e-6);
 let a=w,b=-1,c=h,e=-1,sa=w,sb=-1,sc=h,se=-1,out=0,om=0,ow=null;
 for(let y=0,i=0;y<h;y++)for(let X=0;X<w;X++,i++){const al=d[i]>>>24;if(!al)continue;if(X<a)a=X;if(X>b)b=X;if(y<c)c=y;if(y>e)e=y;
  if(al>128){if(X<sa)sa=X;if(X>sb)sb=X;if(y<sc)sc=y;if(y>se)se=y}
  if(X<X0||X>=X1||y<Y0||y>=Y1){out++;if(al>om){om=al;ow=[r1(X/S),r1(y/S)]}}}
 return{any:b<0?null:[a/S,c/S,(b+1)/S,(e+1)/S],solid:sb<0?null:[sa/S,sc/S,(sb+1)/S,(se+1)/S],out,om,ow}};
/* ---------- windows */
const stg=$('stage'),WINS=[['800 x 600',800,0,1],['1440 x 900',1440,0,1.75],['zoom 1.6',800,1.6,1.6]];let win=WINS[0];
const setWin=()=>{stg.style.width=win[1]+'px';stg.style.maxWidth='none';document.body.style.width=(win[1]+60)+'px';fit();if(win[2]&&S!==win[2]){S=win[2];cv.width=W*S;cv.height=H*S;dirty=true}};
/* ---------- heroes */
g.font='400 13px '+PNF;const PKL=Object.keys(PK).map(k=>[k,g.measureText(PK[k].n).width]).sort((a,b)=>b[1]-a[1]).slice(0,3).map(q=>q[0]);   /* the three perks with the longest names */
const hero=(o,place,forge)=>{fresh({d:1,w:place==='sea'?[6,3]:[0,3],sh:o.thr?'thr':undefined,shl:3,race:o.race||'human',armor:LEA?o.arm||[]:[],perks:PKL.slice(0,o.perks||0),
  save(){SAVE.mat.leather=LEA?o.lea|0:0;SAVE.mat.iron=40;SAVE.mat.wood=20;if(o.st&&LEA)for(const k of o.arm)SAVE.al[k]=3}});
 if(place==='sea')sea(1);else if(place==='castle')castle();else{empty(forge?{forge:true}:{});if(forge)cleared=true}
 P.bo={};Object.keys(BOONS).slice(0,o.bo||0).forEach(k=>{P.bo[k]=1});stats();P.hp=P.mh;svT=1;setWin();return P};
const HERO={
 D:{lab:'no leather, no throwing shield',o:{race:'goblin',perks:2,bo:3}},
 A:{lab:'no leather, throwing shield',o:{thr:1,race:'goblin',perks:2,bo:3}},
 C:{lab:'Grudge Cap only',o:{arm:['lhelm']},lea:1},
 B:{lab:'vampire, leather set stage 4, throwing shield, 3 perks, 12 Boons',o:{thr:1,arm:LSET,st:1,race:'vampire',perks:3,bo:12,lea:9},lea:1}};
const ONE="Smuggler's Jerkin is stronger. Stage 2 of 4. +3% damage",TWO='Heat the leather first: pump the bellows! Tap Space as fast as you can, and do not stop before the awl is hot';
const hash=s=>{let h=2166136261>>>0;for(let i=0;i<s.length;i++){h^=s.charCodeAt(i);h=Math.imul(h,16777619)>>>0}return h.toString(36)};
/* the words and places of the bars of a hero WITHOUT leather, measured on the live game 2.17.1 with this very test (state: fingerprint) */
const LIVESIG={"D isle bow full":"uv89wk","D isle bow simple":"1x79ddj","D castle bow full":"uv89wk","D castle bow simple":"1x79ddj","A isle sword full":"1egbjg9","A isle sword simple":"grgtub","A isle bow full":"uv89wk","A isle bow simple":"1x79ddj","A castle sword full":"1egbjg9","A castle sword simple":"grgtub","A castle bow full":"uv89wk","A castle bow simple":"1x79ddj","A sea trident full":"1qtqon7","A sea trident simple":"175ercn","A sea bow full":"12bbobf","A sea bow simple":"mdi9mr"};
const F={},bad=(k,v)=>{(F[k]=F[k]||[]).push(v)},N={states:0,parts:0,banners:0,rowsSeen:{},lost:0},MARG={},MARGW={},SIG={};
const inside=(p,q,m)=>p.a>=q[0]+m&&p.b<=q[2]-m&&p.c>=q[1]-.5&&p.d<=q[3]+.5;
/* ---------- one state: every part painted directly and through the cached pictures */
const shot=(lab,st)=>{N.states++;const L=win[0]+' | '+lab,full=!hdOn(),rows=rowsWant(),cap=capOn();N.rowsSeen[(full?'full ':'simple ')+rows]=1;
 if(S!==win[3])bad('the window has the zoom the test asked for',[L,S,win[3]]);
 wipe(CL);hudT=-1;onto(CL,()=>hudLayer());   /* first: this also brings HUDP up to date */
 const R=HUDP.map(r=>r.slice()),onP=[1,1,mode==='play',full,msg.l>0&&mode!=='lose',svT>0],O=[];
 /* check 4a: the sizes of the pictures */
 {const b0=cap?1:0,b1=SAVE.mat.leather>0?1:0,b2=full&&(cap||SAVE.she==='thr'&&(SAVE.shs.thr|0)>0)?1:0,want=LIVE.map((r,i)=>i===0&&b0?TALL[0]:i===2&&b1?TALL[2]:i===4&&b2?TALL[4]:r);
  if(jn(R)!==jn(want))bad(b0||b1||b2?'a picture is larger exactly when it must be (cap on: the bars; leather owned: the bottom row; full screen with the cap or the throwing shield chosen: the message)':'a hero without leather has the six pictures of the live game',[L,jn(R),jn(want)])}
 wipe(CA);
 for(let i=0;i<6;i++){if(!onP[i])continue;N.parts++;const o=paint(i,CT),s=scan(CT,R[i]);O[i]=Object.assign(o,s);paint(i,CA,1);
  /* check 3: not one painted dot outside the picture's rectangle */
  if(s.out)bad('nothing a part paints lies outside its cached picture',[L,'part '+i,s.out+' dots, strongest '+s.om+' of 255 at '+s.ow,'painted '+(s.any||[]).map(r1),'picture '+[R[i][0],R[i][1],R[i][0]+R[i][2],R[i][1]+R[i][3]]]);
  if(s.any){const m=MARG[i]=MARG[i]||[1e9,1e9,1e9,1e9],q=[s.any[0]-R[i][0],s.any[1]-R[i][1],R[i][0]+R[i][2]-s.any[2],R[i][1]+R[i][3]-s.any[3]];for(let k=0;k<4;k++)if(q[k]<m[k]){m[k]=r1(q[k]);MARGW[i+'.'+k]=L}}}
 /* check 3b: what the cached pictures put on the screen is what was painted: no solid dot is missing */
 if(st.cmp){const a=px(CA),b=px(CL),w=CA.canvas.width,so=i=>(a[i]>>>24)>=128;let lost=0,wh=null;for(let i=w+1;i<a.length-w-1;i++)if(so(i)&&(b[i]>>>24)<16&&so(i-1)&&so(i+1)&&so(i-w)&&so(i+w)&&so(i-w-1)&&so(i-w+1)&&so(i+w-1)&&so(i+w+1)){lost++;if(!wh)wh=[r1(i%w/S),r1(Math.floor(i/w)/S)]}N.lost+=lost;if(lost)bad('every solid dot painted directly (solid neighbours all round) is on the screen after the copy from the cached pictures',[L,lost+' dots, first at '+wh])}
 const p0=O[0],tx=p0.tx;
 if(!HEROK.lea&&win===WINS[0]){const k=st.key;SIG[k]=hash(jn(tx.map(q=>[q.t,q.x,q.y,q.f,q.font,q.mw===undefined?-1:q.mw,q.al])));if(SIG[k]!==LIVESIG[k])bad('the bars of a hero without leather say the live game\'s words at the live game\'s places',[L,SIG[k],LIVESIG[k],tx.slice(-2).map(q=>[q.t,q.x,q.y])])}
 /* check 1: the panel, its rows, the Grudge row, the two lines under the rows */
 if(full){const bx=p0.bx[0];if(!bx||Math.abs(bx[3]-bx[1]-(41+17*rows))>.01||Math.abs(bx[0]-8)>.01||Math.abs(bx[2]-260)>.01)bad('the panel is as tall as its rows need (41 + 17 for each row)',[L,'rows '+rows,'box '+(bx||[]).map(r1)]);
  const ye=tx.find(q=>/ {3}SP \d+$/.test(q.t)),vi=tx.find(q=>q.f==='#d8c8ff');
  if(!ye||ye.f!=='#ffd24a'||ye.x!==19||ye.y!==26+17*rows||!bx||!inside(ye,bx,2))bad('the yellow line (weapon, shield, SP) stands under the last row, inside the box',[L,ye&&[ye.t,ye.x,ye.y,r1(ye.b)],26+17*rows,'box '+(bx||[]).map(r1)]);
  if(HEROK.o.race||HEROK.o.perks||HEROK.o.bo){const wantV=(SAVE.race!=='human'?[RC[SAVE.race].n]:[]).concat(P.pk.map(k=>PK[k].n),HEROK.o.bo?['Boons '+HEROK.o.bo]:[]).join(' + ');
   if(!vi||vi.t!==wantV||vi.x!==19||vi.y!==39+17*rows||vi.mw!==232||!bx||!inside(vi,bx,2))bad('the violet line (race, perks, Boons) stands under the yellow one, inside the box, and says nothing else',[L,vi&&[vi.t,vi.x,vi.y,r1(vi.b)],wantV,39+17*rows,'box '+(bx||[]).map(r1)])}
  if(cap){const yy=26+17*(rows-1),lb=tx.find(q=>q.t==='Grudge'),hb=p0.hb.find(q=>Math.abs(q[1]-(yy-8))<.01),nums=tx.filter(q=>/^\+\d+%$/.test(q.t)),n=Math.round((P.ltg||0)*100);
   if(!lb||lb.x!==19||lb.y!==yy||lb.b>110)bad('with the Grudge Cap on, the last row of bars is called "Grudge"',[L,lb?[lb.t,lb.x,lb.y,r1(lb.b)]:'no such label','want y '+yy,tx.map(q=>q.t).join(' | ').slice(0,260)]);
   if(!hb||Math.abs(hb[0]-111)>.01||Math.abs(hb[2]-247)>.01||Math.abs(hb[3]-hb[1]-8)>.01||Math.abs(hb[4]-Math.min(1,P.ltg||0))>1e-6)bad('the Grudge bar is as full as the Grudge (P.ltg of 1)',[L,hb?hb.map(r1):'no bar in that row',P.ltg]);
   if(n<1?nums.length:nums.length!==1||nums[0].t!=='+'+n+'%')bad('the number stands in the Grudge bar once it is 1 or more: none at 0, "+40%", "+100%"',[L,n,nums.map(q=>q.t)]);
   else if(n>=1){const q=nums[0];if(q.a<111||q.b>247||q.c<yy-14||q.d>yy+5||!bx||!inside(q,bx,2)||(lb&&q.a<lb.b+2)||q.q<1)bad('the number is in the bar and not cut or squeezed',[L,q.t,[q.a,q.c,q.b,q.d].map(r1),'bar 111..247, row '+yy])}}
  else if(tx.some(q=>/Grudge/.test(q.t)))bad('without the cap nothing says Grudge',[L])}
 else{const gr=tx.filter(q=>/Grudge/.test(q.t)),n=Math.round((P.ltg||0)*100);
  if(cap&&n>=1){const q=gr[0];if(gr.length!==1||q.t!=='Grudge +'+n+'%'||q.x!==200||q.y!==22.8||q.a<193||q.b>R[0][0]+R[0][2]-1||q.q<1)bad('simple screen: "Grudge +N%" stands at the end of the health bar, whole',[L,gr.map(q=>[q.t,q.x,q.y,r1(q.a),r1(q.b)]),'picture ends at '+(R[0][0]+R[0][2])])}
  else if(gr.length)bad('simple screen: no word about the Grudge before it is 1% (and none without the cap)',[L,gr.map(q=>q.t)])}
 /* check 2: the banner */
 if(st.ban){N.banners++;const p4=O[4],rb=p4&&p4.rb[0],wantY=full?152+17*Math.max(0,rows-6):112,wantH=st.ban>1?54:32;
  if(!rb||p4.tx.length!==st.ban)bad('the banner shows the message in one line, or in two when it is long',[L,p4&&p4.tx.map(q=>q.t)]);
  else{if(Math.abs(rb[1]-wantY)>.01||Math.abs(rb[3]-rb[1]-wantH)>.01)bad('the banner stands at 152 with six rows and 17 lower for every row more (simple screen: 112)',[L,'rows '+rows,'banner at '+r1(rb[1])+', '+r1(rb[3]-rb[1])+' high','want '+wantY+', '+wantH]);
   const bot=full?(p0.bx[0]||[0,0,0,0])[3]:p0.solid?p0.solid[3]:0,top=full?rb[1]:p4.solid[1];if(top<bot-.01)bad('the banner never lies over the bars',[L,'bars end at '+r1(bot),'banner begins at '+r1(top)]);
   if(rb[0]<-.01||rb[2]>W+.01||rb[3]>H||p4.tx.some(q=>!inside(q,rb,2)||q.a<1||q.b>W-1))bad('the banner and its words are whole: on the screen, the words on the ribbon',[L,rb.map(r1),p4.tx.map(q=>[q.t.slice(0,20),r1(q.a),r1(q.c),r1(q.b),r1(q.d)])])}}
 return O};
/* ---------- the tour: every window, hero, place, weapon in the hand, screen, Grudge, banner */
let HEROK=HERO.D;
for(const w of WINS){win=w;setWin();CT=mkC();CA=mkC();CL=mkC();
 for(const hk of ['D','A','C','B']){const hh=HERO[hk];if(hh.lea&&!LEA)continue;HEROK=hh;
  for(const place of hh.o.thr?['isle','castle','sea']:['isle','castle']){hero(hh.o,place);
   if(hk==='B'&&w===WINS[0]){rec('the rich hero is what he should be: a vampire, the whole leather set at stage 4, the three perks with the longest names, 12 Boons',SAVE.race==='vampire'&&P.vamp&&jn(SAVE.aw)===jn(LSET)&&LSET.every(k=>SAVE.al[k]===3)&&jn(P.pk)===jn(PKL)&&Object.values(P.bo).reduce((a,b)=>a+b,0)===12&&P.ltc===1,{race:SAVE.race,aw:SAVE.aw,al:SAVE.al,pk:P.pk,want:PKL,bo:P.bo,ltc:P.ltc})}
   for(const hand of hh.o.thr?(place==='sea'?[6,3]:[0,3]):[3]){P.w=hand;stats();
    for(const scrn of ['full','simple']){sgSet('hud',scrn);
     for(const lt of hh.lea&&SAVE.aw.includes('lhelm')?[0,.4,1]:[0])for(const ban of [1,2]){if(LEA&&P.ltc)P.ltg=lt;say(ban>1?TWO:ONE,4);msg.l=4;
      shot(hh.lab+' | '+place+', '+(hand===3?'bow':hand===6?'trident':'sword')+' in the hand | '+scrn+' | Grudge '+lt+' | banner of '+ban,{ban,cmp:ban===2,key:hk+' '+place+' '+(hand===3?'bow':hand===6?'trident':'sword')+' '+scrn})}}}}}
 /* the bottom row with 0, 9 and 9999 leather: full screen, and the simple screen at a forge after the fight */
 for(const lea of [0,9,9999])for(const scrn of ['full','simple']){HEROK=HERO.B;hero(Object.assign({},HERO.B.o,{lea}),'isle',1);sgSet('hud',scrn);if(!LEA)SAVE.mat.leather=0;msg.l=0;const O=shot('leather '+lea+' in the bag, at a forge | '+scrn,{cmp:1}),t=O[2].tx.map(q=>q.t);
  if(LEA&&(lea>0?!(t.includes('Leather')&&t.includes(''+lea)):t.includes('Leather')))bad('the bottom row shows the leather he has, and no box when he has none',[win[0],lea,scrn,t]);
  if(LEA&&lea>0){const x0=W/2-78-39,q=O[2].tx.filter(q=>q.t==='Leather'||q.t===''+lea);if(q.some(p=>p.a<x0+164+2||p.b>x0+238-2))bad('the leather box holds its two lines',[win[0],lea,scrn,q.map(p=>[p.t,r1(p.a),r1(p.b)]),'box '+(x0+164)+'..'+(x0+238)])}}
 /* the Grudge bar's length, counted in dots: the row painted with 0, .4 and 1 */
 if(LEA){HEROK=HERO.B;hero(HERO.B.o,'isle');P.w=0;stats();sgSet('hud','full');const yy=26+17*(rowsWant()-1),row=v=>{P.ltg=v;const o=paint(0,CT),num=o.tx.find(q=>/^\+\d+%$/.test(q.t)),d=CT.getImageData(0,Math.round((yy-4)*S),CT.canvas.width,1).data;return{d,num}},z=row(0),len={};
  for(const v of [.4,1]){const o=row(v);let end=-1;for(let X=Math.round(100*S);X<Math.round(256*S);X++){const u=X/S;if(o.num&&u>o.num.a-3&&u<o.num.b+3)continue;let df=0;for(let k=0;k<4;k++)df+=Math.abs(o.d[X*4+k]-z.d[X*4+k]);if(df>24)end=u}len[v]=r1(end)}
  N['bar '+win[0]]=len;if(Math.abs(len[.4]-(111+136*.4))>4||len[1]<241||len[1]>248)bad('the Grudge bar is as long as the Grudge: 40% ends near 165, 100% near 247 (counted in dots)',[win[0],len])}
}
/* ---------- check 4: who gets larger pictures, when they go back, and that nothing is rebuilt in a fight */
win=WINS[0];
if(NEW){const live=i=>jn(HUDP[i])===jn(LIVE[i]),tall=i=>jn(HUDP[i])===jn(TALL[i]),see=()=>{hudT=-1;draw()};
 HEROK=HERO.B;hero(HERO.B.o,'isle');P.w=0;stats();sgSet('hud','full');see();const a=[tall(0),tall(2),tall(4)];
 SAVE.aw=SAVE.aw.filter(k=>k!=='lhelm');stats();see();const b=[live(0),tall(2),tall(4),!P.ltc];   /* cap off: the bars go back; the message stays tall for the throwing shield */
 SAVE.mat.leather=0;see();const c=[live(0),live(2),tall(4)];SAVE.she='std';SAVE.shs.std=1;see();const d=[live(0),live(2),live(4)];
 SAVE.she='thr';see();const e=[live(0),live(2),tall(4)];sgSet('hud','simple');see();const f=[live(0),live(2),live(4)];
 arPut('lhelm');stats();SAVE.mat.leather=3;see();const h=[tall(0),tall(2),live(4)];
 rec('the three pictures switch: all tall in full leather; the bars back when the cap comes off; the bottom row back when the leather is used up; the message back when no throwing shield is chosen, or on the simple screen; and tall again when he puts the cap on and buys leather',[a,b,c,d,e,f,h].every(q=>q.every(Boolean)),{a,b,c,d,e,f,h,HUDP:jn(HUDP)})}
{const res={};for(const hk of ['A','B'])for(const scrn of ['full','simple']){if(HERO[hk].lea&&!LEA)continue;HEROK=HERO[hk];hero(HERO[hk].o,'isle');sgSet('hud',scrn);P.w=0;stats();hudT=-1;draw();
  const n0=nMk,s0=S,b0=NEW?hudB:0,seen={};let k=0;
  for(let i=0;i<50;i++){P.w=i%2?0:3;stats();seen[rowsWant()]=1;hudT=-1;draw();k++}   /* the seventh row comes and goes with the weapon in his hand */
  const n1=nMk-n0;
  for(const v of [.3,.7,1,0]){if(LEA&&P.ltc)P.ltg=v;else P.hp=P.mh*(1-v*.9);hudT=-1;draw()}let blow=null;if(LEA&&P.ltc){P.hurt=0;P.hp=P.mh;const g0=P.ltg,h0=P.hp;hurtP(0,.1);blow=[g0,r2(P.ltg),r2(h0),r2(P.hp)];hudT=-1;draw()}const n2=nMk-n0-n1;
  const m0=nMk,g0=CUR.goal;CL=CL||mkC();CUR.goal='oq';const sea1=rowsWant();hudT=-1;wipe(CL);onto(CL,()=>hudLayer());CUR.goal=g0;hudT=-1;wipe(CL);onto(CL,()=>hudLayer());draw();const n3=nMk-m0;   /* into the sea and out again: the air row goes and comes */
  res[hk+' '+scrn]={blow,swaps:k,rows:Object.keys(seen).join('/'),rowsAtSea:sea1,rebuiltBySwaps:n1,byGrudge:n2,bySea:n3,S:[s0,S],hudB:[b0,NEW?hudB:0]};
  rec(HERO[hk].lab+', '+scrn+' screen: 50 swaps of the weapon, Grudge gained and lost, into the sea and out: the six pictures are never rebuilt',n1===0&&n2===0&&n3===0&&s0===S&&(!NEW||b0===hudB)&&Object.keys(seen).length===2&&(!blow||Math.abs(blow[1]-blow[0]-.1)<.02),res[hk+' '+scrn]);
  if(NEW&&hk==='B'){const c0=nMk;SAVE.aw=SAVE.aw.filter(q=>q!=='lhelm');stats();hudT=-1;draw();res['control '+scrn]=nMk-c0;rec('the counter does count: taking the cap off rebuilds the six pictures once ('+scrn+' screen)',nMk-c0===6,nMk-c0)}}
 note('rebuilds',res)}
/* a hero without leather whose throwing shield is chosen, bow in the hand (six rows), full screen: is his banner the live game's to the dot although its picture is taller? */
if(NEW){const df={};for(const z of [1,1.25,1.5,1.6,1.75,2,2.25,2.5]){const w=win=['zoom '+z,800,z,z];setWin();CL=mkC();CA=mkC();HEROK=HERO.A;hero(HERO.A.o,'isle');P.w=3;stats();sgSet('hud','full');say(TWO,4);msg.l=4;
  const one=r=>{hudT=-1;hudS=0;wipe(CL);onto(CL,()=>hudLayer());if(r){HUDP[4]=r.slice();hudS=0;hudT=-1;wipe(CL);onto(CL,()=>hudLayer())}return px(CL)},nw=one(),ol=one(LIVE[4]);let n=0,mx=0;
  for(let i=0;i<nw.length;i++)if(nw[i]!==ol[i]){n++;for(let k=0;k<32;k+=8)mx=Math.max(mx,Math.abs((nw[i]>>>k&255)-(ol[i]>>>k&255)))}df[w[0]]={dots:n,most:mx};hudB=-1;hudT=-1}
 note('banner of a no-leather hero with six rows, tall picture against the live picture',df);
 rec('at every zoom the game can choose (1 to 2.5 in quarters) that banner is the live game\'s to the dot',[1,1.25,1.5,1.75,2,2.25,2.5].every(z=>df['zoom '+z].dots===0),df)}
/* ---------- the verdicts */
CP.fillText=ft0;box=box0;uiRib=rib0;hbar=hbar0;mkCv=mk0;hudLayer=hl0;
const NAMES=['the window has the zoom the test asked for','the panel is as tall as its rows need (41 + 17 for each row)','with the Grudge Cap on, the last row of bars is called "Grudge"','the Grudge bar is as full as the Grudge (P.ltg of 1)','the number stands in the Grudge bar once it is 1 or more: none at 0, "+40%", "+100%"','the number is in the bar and not cut or squeezed','the Grudge bar is as long as the Grudge: 40% ends near 165, 100% near 247 (counted in dots)','without the cap nothing says Grudge',
 'the yellow line (weapon, shield, SP) stands under the last row, inside the box','the violet line (race, perks, Boons) stands under the yellow one, inside the box, and says nothing else','the bars of a hero without leather say the live game\'s words at the live game\'s places',
 'simple screen: "Grudge +N%" stands at the end of the health bar, whole','simple screen: no word about the Grudge before it is 1% (and none without the cap)',
 'the banner shows the message in one line, or in two when it is long','the banner stands at 152 with six rows and 17 lower for every row more (simple screen: 112)','the banner never lies over the bars','the banner and its words are whole: on the screen, the words on the ribbon',
 'nothing a part paints lies outside its cached picture','every solid dot painted directly (solid neighbours all round) is on the screen after the copy from the cached pictures',
 'a hero without leather has the six pictures of the live game','a picture is larger exactly when it must be (cap on: the bars; leather owned: the bottom row; full screen with the cap or the throwing shield chosen: the message)',
 'the bottom row shows the leather he has, and no box when he has none','the leather box holds its two lines'];
for(const k of Object.keys(F))if(!NAMES.includes(k))NAMES.push(k);
for(const k of NAMES)rec(k,!F[k],F[k]&&[F[k].length+' cases'].concat(F[k].slice(0,4)));
{const rs=Object.keys(N.rowsSeen).sort();rec('the tour saw the full screen with 5, 6, 7 and 8 rows and the simple screen',!LEA||['full 5','full 6','full 7','full 8'].every(k=>N.rowsSeen[k]),rs);note('seen',N);note('least room between what is painted and the picture\'s edge (left, top, right, bottom), per part',MARG);note('signatures',SIG);note('tightest',MARGW)}
rec('no error',!errs().length,errs());
}catch(e){rec('THE TEST THREW',false,String(e&&e.stack||e).slice(0,900))}
{const out={steps:BH.steps,data:BH.data,errors:errs()};window.__noCamp=1;const p=document.createElement('pre');p.id='__t';p.textContent='B64['+btoa(unescape(encodeURIComponent(JSON.stringify(out))))+']';document.body.appendChild(p)}
})();
