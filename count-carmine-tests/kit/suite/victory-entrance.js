/* victory-entrance: how the knight arrives on the throne of the Victory screen, as of 2.17.0.
   The owner, 2026-12-30, on a sheet of the seated knight: "make his leggs bigger" and "also rework the throne animation to a better one".
   Until then the Victory screen cut in complete: the knight already seated, his weapons already on the steps, the title and the papers already there.
   Now, when the Count's last moment ends and scenes are on, the screen has an entrance of 2.8 s (WND): the hall comes out of the dark with the throne
   empty; the knight leaps in from the side of the hall the fight left him on, over the top of the throne's back, turning over once; he lands in the
   seat (the hall jolts, dust runs along the floor); his shield and his two weapons fall onto the steps after him; the night in the windows turns to
   morning; VICTORY is written, the papers slide in, the ribbon of the keys rises. The settled screen is what it was (with the morning in the windows
   and the longer legs, which win-hero measures).
   The entrance is a state of its own (WN = its clock and its side; null = the settled screen). It never writes to the hero: E on the Victory screen
   carries the same hero on into the endless isles.
   The test:
   - without scenes (as every other test runs) and when a test sets the screen by hand there is no entrance: the screen comes settled;
   - a real win with scenes on begins it, from the hero's side; it runs 2.8 s by its own clock and leaves no state behind;
   - a watcher around the screen's painters reads every painted frame: the throne is empty at first; the leap comes from outside the picture, moves
     steadily toward the throne, passes over the top of its back and turns over once; he sits upright where the settled screen has him; the weapons
     fall after he has landed and lie where the settled screen has them; VICTORY and the falling paper come only after that; the trophy's own clock
     stands until the entrance is over; the morning rises steadily from the landing and is complete before the end;
   - the settled screen painted twice in one tick is the same picture, and the entrance's last moment is the settled picture, pixel for pixel;
   - keys by the defeat screen's rule: nothing acts until he has landed (the first 1.1 s, WNK: a player still hammering the attack key sees the leap
     and the landing); then the first Enter, E, M, Tab, Esc or tap ends the entrance and leaves the Victory screen up; a tap on a trophy during it
     opens no plate, a trophy's number does nothing then or right after; an E that ended it starts E's own 0.8 s guard again, so a player hammering E
     gets to read the settled screen before the endless isles begin;
   - once the ribbon of the keys is fully up (2.41 s, WNQ) a key or a click does what it does on the settled screen: no press is taken without
     anything to see, and the moment the entrance ends by itself is no border for the keys (a press in its very last frame used to fall through to
     the settled screen's keys while a press one frame earlier was taken);
   - a painter's error inside the entrance ends it: the error is kept in scErr and the settled screen is painted in the same frame; the game's B,
     which the screen takes away while the hall's own painter runs, comes back even when that painter throws;
   - four wins in other states (the blow struck in the air with the trident thrown; with the fists; a vampire in full plate with the dash key pressed
     three frames before; G held and the other weapon's key pressed, a shield on his arm): the entrance runs to its end without an error and the
     hero is left as he was;
   - every race, plain and in full plate, with every weapon: twelve moments of the entrance are painted without an error (1,152 pictures).
   A build before 2.17.0 has no entrance: the test fails at its first check there. */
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
const NEW=typeof wnGo==='function'&&typeof winPaint==='function'&&typeof wnHero==='function'&&typeof WND==='number';
rec('this build has the knight\'s entrance on the Victory screen (wnGo, winPaint, wnHero)',NEW,'none: the build before 2.17.0');
if(NEW){
 window.__srOn=1;
 const kx=cv.width/W,pix=()=>g.getImageData(0,0,cv.width,cv.height).data,
  rgb=(d,x,y)=>{const i=(Math.round(y*kx)*cv.width+Math.round(x*kx))*4;return[d[i],d[i+1],d[i+2]]},
  differ=(a,b)=>{let n=0;for(let i=0;i<a.length;i+=4)if(Math.abs(a[i]-b[i])+Math.abs(a[i+1]-b[i+1])+Math.abs(a[i+2]-b[i+2])>12)n++;return n},
  paint=()=>{draw();return pix()};
 /* a real win: the Count gets his last blow by the rules (pre(): the state the hero is in at that moment). With scenes on his finishing move begins and is
    skipped 0.6 s in; the Victory screen comes 2.4 s after that. Gives back what was true in the first moment of the screen */
 const win=(o,pre)=>{fresh(Object.assign({d:0,w:[0,1]},o||{}));castle();P.x=B.x-70;P.f=1;if(pre)pre();const st={act:P.act,air:!P.on,hand:P.w,px:Math.round(P.x),thrown:!!P.trO,fists:P.dg===0};finish(B);st.scn=!!SCN;
  frames(.6,()=>{P.hp=P.mh;return mode==='win'});if(SCN)hit('Enter');frames(9,()=>{P.hp=P.mh;return mode==='win'});
  return Object.assign(st,{win:mode==='win',e:WN?{t:r2(WN.t),d:WN.d}:null,side:P.x-cam>W/2?-1:1})};
 /* every painted frame of the screen, told by the screen's own painter: its time e (99 = settled), where the middle of the hero's body is and how far he
    is turned, where each weapon is drawn, whether VICTORY is written, how much paper is in the air, the trophy's clock, how far the dawn has come */
 const watch=fn=>{const P0=winPaint,V0=vtHero,W0=weapon2,L0=jxoLive,F0=g.fillText,fr=[];let cur=null;
  winPaint=function(e){cur={e,h:null,w:[],v:0,fx:fx.length,tro:TRO?TRO.t:null,dw:null};fr.push(cur);return P0.apply(this,arguments)};
  vtHero=function(x,y){if(cur){const m=g.getTransform(),p=m.transformPoint(new DOMPoint(x,y-63));cur.h={x:p.x/S,y:p.y/S,a:Math.atan2(m.b,m.a)}}return V0.apply(this,arguments)};
  weapon2=function(x,y){if(cur){const m=g.getTransform(),p=m.transformPoint(new DOMPoint(x,y));cur.w.push([+(p.x/S).toFixed(2),+(p.y/S).toFixed(2)])}return W0.apply(this,arguments)};
  jxoLive=function(dw){if(cur)cur.dw=dw;return L0.apply(this,arguments)};
  g.fillText=function(s){if(cur&&s==='VICTORY')cur.v=1;return F0.apply(this,arguments)};
  try{fn()}finally{winPaint=P0;vtHero=V0;weapon2=W0;jxoLive=L0;delete g.fillText}return fr};
 /* the hero as he is: every field of P by its value (or, for an object, by which object it is) */
 const heroNow=()=>{const o={};for(const k in P)o[k]=P[k];return o},heroSame=(a,b)=>{const no=[];for(const k of new Set(Object.keys(a).concat(Object.keys(b))))if(!Object.is(a[k],b[k]))no.push(k);return no};

 /* ---- 1. when it begins ---- */
 scenes(0);{const r=win();note('without scenes',r);rec('without scenes (every other test): the Victory screen comes settled, no entrance',r.win&&r.e===null&&WN===null,r)}
 scenes(1);{fresh({d:0,w:[0,1]});castle();mode='win';frames(.1);rec('the screen set by hand (as the other tests do, scenes on or off): no entrance',mode==='win'&&WN===null,{mode,WN})}
 /* ---- 2. the real win, scenes on: the hero stood right of the hall's middle, on the floor, the sword in his hand ---- */
 const r1=win({},()=>{P.x=560;B.x=640});note('win 1',r1);
 rec('with scenes on the real win begins the entrance: its clock at 0, from the side the hero stood on (the right)',r1.win&&!!r1.e&&r1.e.t<=.04&&r1.e.d===r1.side&&r1.side===-1,r1);
 const h0=heroNow(),tro0=TRO?TRO.t:null,T0=T;
 const fr=watch(()=>frames(WND+.5));const h1=heroNow();
 const run=fr.filter(q=>q.e<90),set=fr.filter(q=>q.e>=90),fly=run.filter(q=>q.h&&q.e<WNL),sat=run.filter(q=>q.e>=WNL+.7);
 note('frames',{all:fr.length,entrance:run.length,settled:set.length,flying:fly.length});
 rec('it runs '+WND+' s by its own clock (one step a frame), then the settled screen follows and the state is gone',Math.abs(run.length-WND*60)<=2&&set.length>=20&&WN===null&&run.every((q,i)=>!i||q.e>run[i-1].e),{n:run.length,set:set.length,WN});
 rec('the hero is not written to while it runs, and no scene pose is left on him',heroSame(h0,h1).length===0&&PZ===null,{changed:heroSame(h0,h1),PZ});
 /* the throne is empty at first */
 {const before=run.filter(q=>q.e<WNA);rec('at first the throne is empty: the hero is not drawn before '+WNA+' s, nor a weapon',before.length>=10&&before.every(q=>!q.h&&!q.w.length),{n:before.length,drawn:before.filter(q=>q.h||q.w.length).length})}
 /* the leap */
 {const xs=fly.map(q=>q.h.x),ys=fly.map(q=>q.h.y);let turn=0;for(let i=1;i<fly.length;i++){let d=fly[i].h.a-fly[i-1].h.a;while(d>PI)d-=TAU;while(d<-PI)d+=TAU;turn+=d}
  const mono=xs.every((x,i)=>!i||x<xs[i-1]),info={n:fly.length,x0:r2(xs[0]),x1:r2(xs[xs.length-1]),top:r2(Math.min(...ys)),turn:r2(turn),mono};note('leap',info);
  rec('he leaps in from outside the picture on that side (the right), steadily toward the throne, over the top of its back (G-206), and turns over once on the way',
   fly.length>=25&&xs[0]>W+20&&mono&&Math.abs(xs[xs.length-1]-WINX)<30&&Math.min(...ys)<G-206&&Math.abs(Math.abs(turn)-TAU)<.2,info)}
 /* the landing and the rest */
 {const bad=sat.filter(q=>!q.h||Math.abs(q.h.x-WINX)>.01||Math.abs(q.h.y-(WINY-63))>.3||Math.abs(q.h.a)>.001);
  rec('from 0.7 s after the landing he sits where the settled screen has him, upright',sat.length>=30&&!bad.length,{n:sat.length,bad:bad.slice(0,3)})}
 {const lying=set[set.length-1].w,first=run.findIndex(q=>q.w.length>0),all=run.findIndex(q=>q.w.length===2),last=run[run.length-1].w;
  const up=run.filter(q=>q.w.length&&q.e<WNW[0]).map(q=>q.w[0][1]),info={lying,first:first>=0?r2(run[first].e):null,both:all>=0?r2(run[all].e):null,last,highest:r2(Math.min(...up))};note('weapons',info);
  rec('his two weapons fall onto the steps after him (the first not before he has landed, from above the picture) and lie where the settled screen has them',
   lying.length===2&&first>=0&&run[first].e>=WNL-.2&&all>first&&Math.min(...up)<0&&JSON.stringify(last)===JSON.stringify(lying),info)}
 {const v=run.find(q=>q.v),pap=run.find(q=>q.fx>0),info={victory:v?r2(v.e):null,paper:pap?r2(pap.e):null};
  rec('VICTORY is written only once he sits and his weapons lie ('+WNV+' s), and no paper falls before it',!!v&&v.e>=WNV-.001&&v.e<WNV+.05&&(!pap||pap.e>=WNV-.001)&&set.every(q=>q.v===1),info)}
 rec('the trophy waits for him: its clock stands while the entrance runs and runs afterwards',run.every(q=>q.tro===tro0)&&set[set.length-1].tro>tro0+.2,{tro0,during:run[run.length-1].tro,after:set[set.length-1].tro});
 {const d=run.map(q=>q.dw),up=d.every((v,i)=>!i||v>=d[i-1]-1e-9),i1=run.findIndex(q=>q.dw>0),info={first:i1>=0?r2(run[i1].e):null,last:r2(d[d.length-1]),up,settled:set[0].dw};
  rec('the night in the windows turns to morning: nothing of it before he lands, then steadily more, all of it before the end and on the settled screen',up&&d[0]===0&&i1>=0&&run[i1].e>=WNL&&d[d.length-1]===1&&set.every(q=>q.dw===1),info)}
 /* the two pictures of the windows themselves: night blue, morning warm (a spot of sky in the right window, away from the throne's light) */
 {g.setTransform(S,0,0,S,0,0);g.globalAlpha=1;const sv=B;B=null;let a,b;try{jxoLive(0);a=rgb(pix(),684,170);jxoLive(1);b=rgb(pix(),684,170)}finally{B=sv}
  rec('the windows: blue at night, warm in the morning',a[2]>a[0]+25&&b[0]>b[2]+25,{night:a,dawn:b})}
 /* ---- 3. no jump at the end, and no dice in the painting ---- */
 {const s1=paint(),s2=paint();WN={t:WND-.002,d:1};const e1=paint();WN={t:WND-.002,d:-1};const e2=paint();WN=null;
  rec('the settled screen painted twice in one tick is the same picture (the painting throws no dice)',differ(s1,s2)===0,{px:differ(s1,s2)});
  rec('the last moment of the entrance is the settled picture, from either side: it ends without a jump',differ(s1,e1)===0&&differ(s1,e2)===0,{left:differ(s1,e1),right:differ(s1,e2)})}
 /* ---- 4. keys: nothing acts until he has landed (the first 1.1 s, WNK); then the first one ends the entrance and only the next one acts; once the
         ribbon of the keys is up (2.41 s, WNQ) a key or a click does what it does on the settled screen ---- */
 const QK=typeof WNQ==='number'?WNQ:2.41;   /* the first build of 2.17.0 had no such moment: the test then runs on and fails by name */
 {const K5=['Enter','e','m','Tab','Escape'],early=[],early2=[],late=[];
  for(const k of K5){WN={t:.3,d:1};keysUp();hit(k);frames(.05);early.push([k,mode,!!WN]);WN={t:1,d:1};keysUp();hit(k);frames(.05);early2.push([k,mode,!!WN]);WN={t:1.3,d:1};keysUp();hit(k);frames(.05);late.push([k,mode,!!WN])}
  rec('Enter, E, M, Tab and Esc pressed 0.3 s into it do nothing: it runs on',early.every(q=>q[1]==='win'&&q[2]),early);
  rec('nor pressed 1.0 s into it, as he lands: a player still hammering the attack key sees the leap and the landing',early2.every(q=>q[1]==='win'&&q[2]),early2);
  rec('each of them pressed 1.3 s into it ends it and leaves the Victory screen up',late.every(q=>q[1]==='win'&&!q[2]),late);
  /* a tap, on a trophy's place too */
  WN={t:.3,d:1};keysUp();mdown(0,TROX[0],TROY-40);frames(.05);mup(0,TROX[0],TROY-40);frames(.05);const c1=[mode,!!WN,TRO.open];
  WN={t:1.3,d:1};keysUp();mdown(0,TROX[0],TROY-40);frames(.05);mup(0,TROX[0],TROY-40);frames(.05);const c2=[mode,!!WN,TRO.open];
  rec('a tap during it, even on a trophy, is a tap: nothing early, later it ends the entrance and opens no plate',c1.join()==='win,true,-1'&&c2.join()==='win,false,-1',{c1,c2});
  mdown(0,TROX[0],TROY-40);frames(.05);mup(0,TROX[0],TROY-40);frames(.3);const c3=TRO.open;mdown(0,TROX[0],TROY-40);frames(.05);mup(0,TROX[0],TROY-40);frames(.3);
  rec('on the settled screen the same tap opens the trophy\'s plate again',c3===0&&mode==='win',{c3,mode});
  /* a trophy's number pressed during it is taken and does nothing, also right afterwards (the game remembers that key for 0.4 s) */
  WN={t:1.3,d:1};keysUp();hit('1');frames(.02);const d1=[mode,!!WN,TRO.open];WN=null;frames(.1);const d2=TRO.open;TRO.open=-1;keysUp();
  rec('a trophy\'s number pressed during it opens no plate, then or right after it, and does not end it',d1.join()==='win,true,-1'&&d2===-1,{d1,d2});
  /* once the ribbon of the keys is up a click on a trophy is the settled screen's: its plate opens */
  WN={t:QK+.02,d:1};keysUp();mdown(0,TROX[0],TROY-40);frames(.05);mup(0,TROX[0],TROY-40);frames(.05);const q1=[mode,TRO.open];TRO.open=-1;WN=null;
  rec('once the ribbon of the keys is up (2.41 s) a click on a trophy opens its plate',q1.join()==='win,0',{q1});
  /* E after an E that ended it: not for another 0.8 s */
  WN={t:1.3,d:1};keysUp();hit('e');frames(.3);hit('e');frames(.05);const g1=mode;frames(.6);hit('e');frames(.2);
  rec('E ends the entrance, a second E 0.3 s later does nothing yet, one 0.9 s later goes on into the endless isles',g1==='win'&&mode==='play'&&wv===NS+2,{g1,mode,wv})}
 /* the keys once the ribbon is up, in real time from a real win: they do what the ribbon says, and the moment the entrance ends by itself is no border
    (in the first build of 2.17.0 a press one frame before the end was taken and one in the end's own frame fell through to the settled screen's keys) */
 {const r=win();frames(4,()=>!WN||WN.t>=QK+.03);const at=WN?r2(WN.t):null;keysUp();hit('e');frames(.1);
  rec('once the ribbon is up E goes on into the endless isles at once',r.win&&at!==null&&mode==='play'&&wv===NS+2&&WN===null,{at,mode,wv,WN})}
 {const r=win();frames(4,()=>!WN||WN.t>=QK+.03);const at=WN?r2(WN.t):null;keysUp();hit('m');frames(.1);
  rec('and M goes to the main menu at once',r.win&&at!==null&&mode==='title'&&WN===null,{at,mode,WN})}
 {const r=win();frames(4,()=>!WN||WN.t>=WND-1/60-1e-6);const at=WN?r2(WN.t):null;keysUp();hit('m');frames(.1);
  rec('M pressed in the last frames of the entrance does the same: the end of the entrance is no border for the keys',r.win&&at!==null&&mode==='title'&&WN===null,{at,mode,WN})}
 /* ---- 5. a painter's error ends the entrance and keeps the screen ---- */
 {scenes(1);const r=win();const H0=wnHero;let fr2;wnHero=function(){throw new Error('victory-entrance: wnHero fails on purpose')};
  try{WN={t:WNL+.1,d:1};scErr='';fr2=watch(()=>frames(.2))}finally{wnHero=H0}const er=scErr;scErr='';
  rec('a painter\'s error ends the entrance: kept in scErr, the settled Victory screen is painted in the same frame and stays',r.win&&er.indexOf('fails on purpose')>=0&&WN===null&&mode==='win'&&fr2.length>=12&&fr2[0].e<90&&fr2[1].e>=90&&fr2.slice(1).every(q=>q.e>=90&&q.h),{er:er.slice(0,120),WN,mode,e:fr2.slice(0,3).map(q=>q.e)})}
 /* the hall's own painter failing inside the entrance (once): the screen borrows the game's B for that call and must give it back */
 {const r=win();const J0=jxoLive,b0=B;let once=1;jxoLive=function(){if(once){once=0;throw new Error('victory-entrance: jxoLive fails once on purpose')}return J0.apply(this,arguments)};
  try{WN={t:WNL+.1,d:1};scErr='';frames(.05)}finally{jxoLive=J0}const er=scErr;scErr='';
  rec('the hall\'s painter failing once inside the entrance: the error is kept, the settled screen stays, and the game still has the Count it lent to that painter',r.win&&er.indexOf('fails once on purpose')>=0&&!!b0&&B===b0&&WN===null&&mode==='win',{er:er.slice(0,120),hadB:!!b0,sameB:B===b0,WN,mode})}
 /* ---- 6. whatever the hero was doing at the blow: the entrance runs to its end without an error, and he is not written to ---- */
 for(const [nm,o,pre,need] of [
   ['in the air, the trident thrown (by the game\'s own throw), left of the middle',{w:[6,0]},()=>{P.x=300;B.x=380;P.y=G-130;P.on=false;P.vy=-120;trLoose()},r=>r.air&&r.thrown],
   ['with his fists',{w:[4,0]},()=>{weapon('fists')},r=>r.fists],
   ['a vampire in full plate, in his dash (C pressed three frames before)',{race:'vampire',w:[5,2],armor:['helm','chest','legs','boots']},()=>{down('c');frames(.05);up('c')}],
   ['G held and the other weapon\'s key pressed at the blow, a shield on his arm',{w:[3,4],sh:'lng'},()=>{down('g');frames(.3);hit('2');frames(.1);up('g')}]]){
  const r=win(o,pre),a=heroNow();let n=0;const f=watch(()=>frames(WND+.2,()=>{n++}));const ch=heroSame(a,heroNow()),e=errs();
  note(nm,Object.assign({},r,{frames:f.filter(q=>q.e<90).length}));
  rec('the blow struck '+nm+': the entrance begins (from his side), runs to its end without an error, and the hero is left as he was',
   r.win&&(!need||need(r))&&!!r.e&&r.e.d===r.side&&f.filter(q=>q.e<90).length>=WND*60-3&&WN===null&&mode==='win'&&!e.length&&!ch.length&&PZ===null,{r,e,ch,WN,mode});scErr=''}
 /* ---- 7. every race, plain and in full plate, every weapon in the hand (with another on the other side and one of the three shields), from both sides:
        twelve moments of the entrance painted without an error ---- */
 {scenes(1);const RK=Object.keys(RC),TS=[.05,.3,.45,.6,.75,.9,.99,1.02,1.2,1.5,1.9,2.6],bad=[];let n=0;
  for(const race of RK)for(const ar of [[],['helm','chest','legs','boots']])for(const w of [0,1,2,3,4,5,6,7]){
   fresh({d:0,race,w:[w,(w+3)%8],armor:ar,sh:['std','thr','lng'][w%3]});setupStage(NS,routeOpts(NS)[0]);cut=null;fade=0;mode='win';lastMode='win';P.w=w;
   for(const t of TS){WN={t,d:(n&1)?1:-1};scErr='';draw();n++;if(scErr||!WN){bad.push([race,ar.length,w,t,scErr.slice(0,160)]);scErr='';WN=null;break}}WN=null}
  note('painted',n);rec('every race (6), plain and in full plate, every weapon (8): twelve moments of the entrance paint without an error ('+RK.length*2*8*TS.length+' pictures)',n===RK.length*2*8*TS.length&&!bad.length,bad.slice(0,5))}
}
rec('no error',!errs().length,errs());
}catch(e){rec('THE TEST THREW',false,String(e&&e.stack||e).slice(0,900))}
{const out={steps:BH.steps,data:BH.data,errors:errs()};window.__noCamp=1;const p=document.createElement('pre');p.id='__t';p.textContent='B64['+btoa(unescape(encodeURIComponent(JSON.stringify(out))))+']';document.body.appendChild(p)}
})();
