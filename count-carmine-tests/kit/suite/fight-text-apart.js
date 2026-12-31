/* Every line the fight writes on the screen, measured letter by letter in some 730 situations (every island a run can offer on all four difficulties, all guardians, the Count's phases, the three
   beasts at every hour of their clock, every race with every weapon, the longest key names, tutorial, defeat, victory with news and opened plates; Simple and Full detail): no two lines touch, none
   leaves the screen or the ribbon it is written on, and each stands out from what is behind it by 3.2 : 1 or more.
   Found with it on 2026-12-25: two lines ran into each other on the Hydra's ribbon, "New trophy!" lay under the sheet of news, the numbers on a trophy's plate were white on paper (1 : 1), and the
   clock of the ocean quest turned red on green in its last half minute (1.9 : 1).
   2.18.0: a second pass with a rich hero in leather (block 7): with the Grudge row the panel has up to eight rows, and the banner must stand under it */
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
/* every line the fight writes on the screen, measured letter by letter: no two lines run into each other and none leaves the screen */
const CP=CanvasRenderingContext2D.prototype,ft0=CP.fillText;let R=[],Q=[],on=0;
/* how well a line stands out: its colour against the pixels already there (1 = the same, 21 = black on white) */
const lin=v=>{v/=255;return v<=.04045?v/12.92:Math.pow((v+.055)/1.055,2.4)},lum=(r,g2,b)=>.2126*lin(r)+.7152*lin(g2)+.0722*lin(b);
const con=(c,a,b,d,e)=>{const m=/^#(..)(..)(..)$/.exec(c.fillStyle)||/^rgba?\((\d+), (\d+), (\d+)/.exec(c.fillStyle);if(!m)return null;const hx=m[0][0]==='#',C=[1,2,3].map(i=>hx?parseInt(m[i],16):+m[i]),w=Math.round(d-a),h=Math.round(e-b);if(w<2||h<2)return null;const D=c.getImageData(Math.round(a),Math.round(b),w,h).data;let n=0,l=0;for(let i=0;i<D.length;i+=4*3)if(D[i+3]>150){n++;l+=lum(D[i],D[i+1],D[i+2])}if(n<D.length/12*.6)return null;l/=n;const L=lum(C[0],C[1],C[2]);return(Math.max(L,l)+.05)/(Math.min(L,l)+.05)};
CP.fillText=function(t,x,y,mw){if(on&&String(t).trim()){const m=this.measureText(t),q=mw!==undefined&&m.width>mw?mw/m.width:1,T=this.getTransform(),k=this===CT?1:1/S,B=[[-m.actualBoundingBoxLeft*q,-m.actualBoundingBoxAscent],[m.actualBoundingBoxRight*q,m.actualBoundingBoxDescent]],X=[],Y=[];
  for(const i of [0,1])for(const j of [0,1]){const px=x+B[i][0],py=y+B[j][1];X.push((T.a*px+T.c*py+T.e)*k);Y.push((T.b*px+T.d*py+T.f)*k)}
  if(this.globalAlpha>.15)R.push({t:String(t),q:this.globalAlpha>.6?con(this,Math.min(...X)/k,Math.min(...Y)/k,Math.max(...X)/k,Math.max(...Y)/k):null,f:String(this.fillStyle),font:this.font,al:this.textAlign,mw,X:(T.a*x+T.c*y+T.e)*k,Y:(T.b*x+T.d*y+T.f)*k,a:Math.min(...X),b:Math.max(...X),c:Math.min(...Y),d:Math.max(...Y)})}return ft0.apply(this,arguments)};
const cT=document.createElement('canvas');cT.width=800;cT.height=450;const CT=cT.getContext('2d');
/* the ribbons, sheets, plates and paper tags the lines are written on */
const plate=(x0,y0,x1,y1)=>{if(!on)return;const T=g.getTransform(),k=g===CT?1:1/S;Q.push([(T.a*x0+T.e)*k,(T.d*y0+T.f)*k,(T.a*x1+T.e)*k,(T.d*y1+T.f)*k])};
{const r0=uiRib,p0=uiPanel,b0=box;uiRib=function(x0,x1,y,h){plate(x0,y,x1,y+h);return r0.apply(this,arguments)};uiPanel=function(x,y,w,h){cut0=R.length;plate(x,y,x+w,y+h);return p0.apply(this,arguments)};box=function(x,y,w,h){plate(x,y,x+w,y+h);return b0.apply(this,arguments)}}
/* the six panes of the fight screen, all painted on one canvas in screen units */
const panes=()=>{R=[];Q=[];CT.setTransform(1,0,0,1,0,0);CT.globalAlpha=1;const o=[1,1,mode==='play',!hdOn(),msg.l>0&&mode!=='lose',svT>0];on=1;for(let i=0;i<6;i++)if(o[i])onto(CT,()=>hud(i));on=0;return R};
/* a whole page painted by draw(): victory, defeat, tutorial */
let cut0=0;const page=top=>{R=[];Q=[];cut0=0;on=1;draw();on=0;return top?R.slice(cut0):R};
const bad={},seen={n:0,L:0};
const look=(nm,L)=>{seen.n++;seen.L+=L.length;for(let i=0;i<L.length;i++){const p=L[i];if(p.a<1||p.b>W-1||p.c<0||p.d>H){const k='LEAVES THE SCREEN: '+p.t;bad[k]=bad[k]||[nm,p.a,p.b,p.c,p.d].map(v=>typeof v==='number'?+v.toFixed(1):v)}
  const mx=(p.a+p.b)/2,my=(p.c+p.d)/2,I=Q.filter(q=>mx>q[0]&&mx<q[2]&&my>q[1]&&my<q[3]).sort((u,v)=>(u[2]-u[0])*(u[3]-u[1])-(v[2]-v[0])*(v[3]-v[1]))[0];
  if(I&&(p.a<I[0]+2||p.b>I[2]-2||p.c<I[1]-.5||p.d>I[3]+.5)){const k='OVER THE EDGE: '+p.t.replace(/\d+/g,'#');if(!bad[k])bad[k]=[nm,'line '+[p.a,p.c,p.b,p.d].map(v=>v.toFixed(1)).join(' '),'sheet '+I.map(v=>v.toFixed(1)).join(' ')]}
  for(let j=i+1;j<L.length;j++){const q=L[j];if(p.t===q.t&&Math.abs(p.a-q.a)<4&&Math.abs(p.c-q.c)<4)continue;const w=Math.min(p.b,q.b)-Math.max(p.a,q.a),h=Math.min(p.d,q.d)-Math.max(p.c,q.c);if(w>.6&&h>.6){const k=p.t.replace(/\d+/g,'#')+' | '+q.t.replace(/\d+/g,'#');if(!bad[k])bad[k]=[nm,'by '+w.toFixed(1)+' x '+h.toFixed(1)]}}}};
const pale={};const look0=look,look2=(nm,L)=>{for(const p of L)if(p.q!==null&&p.q<3.2){const k=p.t.replace(/\d+/g,'#')+' '+p.f;if(!pale[k]||pale[k][1]>p.q)pale[k]=[nm,+p.q.toFixed(2)]}return look0(nm,L)};
const both=(nm,f)=>{for(const d of ['simple','full']){sgSet('hud',d);f(d);look2(nm+' '+d,panes())}};
const rich=o=>fresh(Object.assign({d:2,w:[0,1],sh:'thr',shl:3,armor:['helm','chest','legs','boots']/* the plate set: one piece per place (2.18.0 has leather too) */,relics:Object.keys(RL).slice(0,3),perks:Object.keys(PK).slice(0,3)},o||{}));
rec('his handwriting has loaded, or every width would be wrong',document.fonts.check('16px '+PNF),PNF);
/* 1 every island a run can offer, each goal, every difficulty: its name, its goal line */
for(let d=0;d<4;d++){rich({d});for(let s=0;s<=NS;s++)for(const def of routeOpts(s)){setupStage(s,def);cut=null;fade=0;msg.l=0;both('island '+(s+1)+' '+(def.goal||def.kind)+' '+def.name,()=>{});cleared=true;look2('cleared '+(s+1),panes())}}
/* 2 the guardians and the Count, in every phase */
rich();for(const k of Object.values(MINI)){const o=mini(k);both('guardian '+k,()=>{});for(const s of ['stun','rage'])try{o[s]=3;look2('guardian '+k+' '+s,panes())}catch(e){}}
castle();for(const p of [1,2,3]){B.ph=p;both('the Count, phase '+p,()=>{})}
/* 3 the three beasts of the ocean quest: time, parts, the sea race, beaten */
for(const L of [1,2,3]){rich({w:[6,1]});sea(L);for(const t of [329,61,24,3,Infinity])for(const parts of L===3?[0,1,3,7]:[0]){gs.oqT=t;gs.oqParts=parts;both('beast '+L+' time '+t+' parts '+parts,()=>{})}if(L<3){const c0=cleared;cleared=true;look2('beast '+L+' beaten',panes());cleared=c0}}
/* 4 every weapon beside every other, with everything that can glow or count: recharging, boosted, low on life, the vampire's bar */
for(const race of Object.keys(RC))for(let a=0;a<8;a++){const b=(a+3)%8;rich({w:[a,b],race});isle(9,{goal:'survive',th:'snow',name:'Winter Shelf'});P.w=a;for(let i=0;i<8;i++)P.en[i]=4;stats();P.cds=P.cds.map(()=>9.4);P.cdt=P.cdt.map(()=>20);P.dcd=.4;P.acd=3;P.ktk=2;P.trQ=2;P.srQ=2;P.hp=P.mh*.2;P.st=12;if(a===0)P.fire=9;P.boost=4;both(RC[race].n+' '+WP[a].n,()=>{});try{P.srBt=6;P.srBn=3;look2('boosted '+a,panes())}catch(e){}}
/* 5 keys with the longest names the Settings tab allows */
{rich({w:[6,1]});const long=['backspace','pagedown','arrowright','mouse1','escape'];const B0=JSON.stringify(SG.b);['h','g','c','q','r'].forEach((a,i)=>{SG.b[a]=[long[i]]});try{sgTexts&&sgTexts()}catch(e){}for(const a in SG.lab)if(['h','g','c','q','r'].includes(a)){SG.lab[a]=sgLabel(SG.b[a][0]);SG.tiny[a]=sgLabel(SG.b[a][0],1)}sea(3);both('long key names, the Hydra',()=>{});isle(9,{goal:'survive',th:'snow',name:'Winter Shelf'});both('long key names',()=>{});SG.b=JSON.parse(B0)}
/* 6 whole pages: the tutorial's steps, defeat by everybody, victory with everything */
sgSet('hud','simple');fresh({d:0,w:[0]});startTut();cut=null;for(let i=0;i<14;i++){TUT&&(TUT.st=i);try{frames(.1)}catch(e){}if(!TUT)break;look2('tutorial step '+i,page())}
rich();isle(6,{th:'storm',name:'Stormwatch'});frames(.2);enemies=[];pops.length=0;P.hp=0;mode='lose';frames(1.6);look2('defeat',page());newSR=1;look2('defeat with news',page());newSR=0;
rich({d:3,w:[2,0]});SAVE.tro=troClean({0:{n:3,t:1911,w:0,rc:'human',dl:31200,tk:410},1:{n:2,t:2400,w:3,rc:'sylph',dl:40100,tk:900},2:{n:1,t:3010,w:6,rc:'vampire',dl:90500,tk:1500}});castle();ST.time=3185;ST.dealt=88211;ST.taken=1322;ST.kills=241;ST.chests=11;ST.sp=61;newWeap=0;newPerk='';newRace='';newTier=0;mode='win';frames(3.2);look2('victory',page());for(const d of [0,1,2,3]){TRO.open=d;TRO.ot=T-1;look2('trophy plate '+d,page(1))}SAVE.tro=troClean({0:{n:1,t:1911,w:0,rc:'human',dl:31200,tk:410}});for(const d of [1,2,3]){TRO.open=d;TRO.ot=T-1;look2('plate of a trophy not won '+d,page(1))}TRO.open=-1;newRace='goblin';newPerk='tank';newWeap=5;newTier=2;newSR=0;frames(.2);look2('victory with news',page());newWeap=0;newPerk='';newRace='';newTier=0;
/* 7 (2.18.0) a second rich hero, in leather: not a human, the whole leather set at stage 4, the three perks with the longest names, two-digit Boons, the throwing shield,
   the Grudge at 0, 40 and 100%, both screens, on an island and in the Count's fight, each with a banner showing (one line, then two). The plate pass above stays as it was */
{const k0=new Set(Object.keys(bad)),p0=new Set(Object.keys(pale)),n0=seen.n,LEA=typeof ARL!=='undefined'&&typeof LTH!=='undefined';rec('the build has the leather armor (the leather pass needs it)',LEA);
 if(LEA){CT.font='400 13px '+PNF;const PK3=Object.keys(PK).map(k=>[k,CT.measureText(PK[k].n).width]).sort((a,b)=>b[1]-a[1]).slice(0,3).map(q=>q[0]),BAN=["Smuggler's Jerkin is stronger. Stage 2 of 4. +3% damage",'Heat the leather first: pump the bellows! Tap Space as fast as you can, and do not stop before the awl is hot'];let okH=1,why=null,rowsSeen={};const lastL={},soft=[];
  /* two lines whose frames overlap by a hair (a g above, a d below, at different places): do their letters touch? Each line is written alone and the ink compared, dot by dot */
  const cI=[0,1].map(()=>{const c=document.createElement('canvas');c.width=800;c.height=450;return c.getContext('2d',{willReadFrequently:true})}),nrm=t=>t.replace(/\d+/g,'#'),
   ink=(p,q)=>{const D=[p,q].map((o,i)=>{const c=cI[i];c.clearRect(0,0,800,450);c.font=o.font;c.textAlign=o.al;c.fillStyle='#000';ft0.apply(c,o.mw===undefined?[o.t,o.X,o.Y]:[o.t,o.X,o.Y,o.mw]);return c.getImageData(0,0,800,450).data});let n=0;for(let i=3;i<D[0].length;i+=4)if(D[0][i]>100&&D[1][i]>100)n++;return n};
  for(const race of Object.keys(RC).filter(k=>k!=='human'))for(const place of ['island','the Count']){
   fresh({d:2,w:[0,3],sh:'thr',shl:3,race,armor:ARL.slice(),relics:Object.keys(RL).slice(0,4),perks:PK3,save(){for(const k of ARL)SAVE.al[k]=3;SAVE.mat.leather=9}});
   if(place==='island')isle(9,{goal:'survive',th:'snow',name:'Winter Shelf'});else castle();P.bo={};Object.keys(BOONS).slice(0,12).forEach(k=>{P.bo[k]=1});
   for(const hand of [0,3]){P.w=hand;stats();
    if(!(SAVE.race===race&&JSON.stringify(SAVE.aw)===JSON.stringify(ARL)&&ARL.every(k=>SAVE.al[k]===3)&&JSON.stringify(P.pk)===JSON.stringify(PK3)&&Object.values(P.bo).reduce((a,b)=>a+b,0)===12&&P.ltc)){okH=0;why=why||{race,aw:SAVE.aw,al:SAVE.al,pk:P.pk,PK3,bo:P.bo,ltc:P.ltc}}
    for(const lt of [0,.4,1])for(const b of [0,1]){P.ltg=lt;P.hp=Math.max(1,P.mh*(1-lt));msg.l=0;say(BAN[b],4);msg.l=4;if(typeof hdRows!=='undefined')rowsSeen[hdRows()]=1;const nm='LEATHER '+RC[race].n+', '+place+', '+(hand?'bow':'sword')+', Grudge '+lt+', banner of '+(b+1);for(const d of ['simple','full']){sgSet('hud',d);const L=panes();lastL[nm+' '+d]=L;look2(nm+' '+d,L)}}}}
  msg.l=0;rec('the leather hero is what he should be: not a human, the whole set at stage 4, the three perks with the longest names, 12 Boons, the cap on',okH,why);note('leather pass',{states:seen.n-n0,rows:Object.keys(rowsSeen),perks:PK3});
  let LB=Object.keys(bad).filter(k=>!k0.has(k));const LP=Object.keys(pale).filter(k=>!p0.has(k));
  LB=LB.filter(k=>{const m=/^by [\d.]+ x ([\d.]+)$/.exec(bad[k][1]||''),L=lastL[bad[k][0]];if(!m||+m[1]>=2.5||!L)return true;
   for(let i=0;i<L.length;i++)for(let j=i+1;j<L.length;j++)if(nrm(L[i].t)+' | '+nrm(L[j].t)===k){const n=ink(L[i],L[j]);if(n===0){soft.push([k,bad[k][0],bad[k][1],'no ink touches']);delete bad[k];return false}bad[k].push(n+' dots of ink on each other');return true}return true});
  note('frames that overlap by less than 2.5 while no letter touches another (not counted)',soft);
  rec('in leather: no two lines of the fight touch, none leaves the screen or its sheet',!LB.length,LB.slice(0,30).map(k=>[k,bad[k]]));
  rec('in leather: every line stands out from what is behind it (3.2 : 1 or more)',!LP.length,LP.slice(0,30).map(k=>[k,pale[k]]));
  for(const k of LB)delete bad[k];for(const k of LP)delete pale[k]}}
CP.fillText=ft0;const K=Object.keys(bad);rec('no two lines of the fight touch, none leaves the screen',!K.length,K.slice(0,30).map(k=>[k,bad[k]]));
{const K=Object.keys(pale);note('looked at',seen);rec('every line stands out from what is behind it (3.2 : 1 or more)',!K.length,K.slice(0,30).map(k=>[k,pale[k]]))}
rec('no error',!errs().length,errs());
}catch(e){rec('THE TEST THREW',false,String(e&&e.stack||e).slice(0,900))}
{const out={steps:BH.steps,data:BH.data,errors:errs()};window.__noCamp=1;const p=document.createElement('pre');p.id='__t';p.textContent='B64['+btoa(unescape(encodeURIComponent(JSON.stringify(out))))+']';document.body.appendChild(p)}
})();
