/* enhance-wakes: making a weapon stronger at the forge, as of 2.16.0.
   The owner, 2026-12-30, on a sheet of the sword's scene: "ALSO MAKE BETTER ENCHANCE ANimation for current weapons. don't make it sloppy".
   Until then the weapon's new glow faded in during the first 0.7 s of the ending, while the knight was small and busy with his trick; the same clip played
   at every stage; the axe and the bow showed the next glow during the work and went dark again when the ending began; the banner read a long sentence.
   Now each of the eight scenes has one more beat, "the weapon wakes": he holds the weapon up, the view goes close, a light runs from the grip to the
   tip and leaves the new stage behind it, and at the tip the weapon lets go of something of its own kind (each job's REL). It is the last beat of seven
   scenes; the rapier's comes in its salute, after the nine thrusts that draw the rose and before the last lunge through it.
   The test plays 43 scenes with real taps that come unevenly (the eight weapons from each of the stages 0 to 4, and three from above 5), paints every
   picture, and listens to what the forge's view asks its painters for:
   - every scene is painted to its end without an error in the scene (the game swallows a painter's error in this view: the test reads scErr and the
     job's "bad" mark in every picture), and the weapon is one stage stronger afterwards;
   - the tapping charges the weapon: at the end of the work its next glow lies over the old one, about half strong (FSCH), and the ending begins with the
     same picture. Above stage 5 there is no next glow (the picture has five stages), so nothing is laid over the weapon there: the first build of 2.16.0
     laid the same glow on twice, which made the weapon brighter before the light than after it;
   - until the wake the new stage is never painted fully; then a light runs from the grip to the tip and never back, with five layers of light on the
     weapon in every picture; after it only the new stage is painted, and it is seen for 0.85 s or more;
   - in no picture, from the first tap to the last one, is the weapon painted at a stage above the one it gets, and once the light has passed the old
     stage is not painted again;
   - the view goes close for the wake;
   - the banner says in one short line what the stage gives and sets one more of its five diamonds when the light has reached the tip
     (above stage 5 all five stay set);
   - the ending holds its breath for a moment when the trick lands (not the rapier's, which has no blow);
   - at the tip each weapon lets go of its own thing and not before the light gets there: ice streaks along the sword's edge, sun rays round the spear's
     head, a flame behind the axe's, leaves round the bow, a strike mark on each dagger's point, a small rose on the rapier's, a water twister round the
     trident's tines, bolts off the last one's head; and on all eight there is more of it at stage 5 than at stage 1;
   - tidier tapping: far fewer sparks in the air at the sword's stone and the daggers' steel than before;
   - eight more scenes are left early with Enter. Pressed 0.6 s in, it must do nothing (the game allows it from 0.8 s on, after 0.45 s without a tap) and
     the scene plays on to its end; pressed while the scene holds its breath, or while the light runs, it ends the scene in that same tick, the weapon
     exactly one stage stronger. These two points are pins: 2.15.0 passes them as well;
   - nothing a weapon lets go of is painted behind the banner. Nine more scenes (all eight at stage 5, where what it lets go of is largest, and the axe
     at stage 3, because its view rises with the stage) are stepped without painting; about 25 moments of each ending are then painted four times in
     one and the same tick (with the banner, without it, without it once more, and without the banner and the release) and compared dot by dot: a dot
     is hidden when the banner changes it and the release changes it. The second build of 2.16.0 ran the spear's top ray behind the banner for about
     a third of its length and hid the top of the rapier's small rose and of the axe's flame, the trident's upper rings and the ends of the last
     one's bolts there. 2.15.0 passes this point too: it lets go of nothing.
   It fails on 2.15.0 in 12 of its 18 points. Five other builds were run against it to see that it notices: the first build of 2.16.0 (it charged
   above stage 5) fails in 3 points; the second (things ran behind the banner) in 1; one whose twister call is misspelt (a painter that throws) in 8,
   the first of them; one that shows the new stage as soon as the ending begins (as 2.15.0 did) in 3; one whose upward sun ray is not kept short
   in 1. */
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
const WN=['Sword','Spear','Axe','Bow','Daggers','Rapier','Trident',"Storm's Rage"];
const W0=weapon2,D0=fsDraw,R0=fsRush,L0=akLens,F0=izFire,M0=fsMark,T0=fsTwist,B0=fsBolt,U0=uiTx,P0=fsPanel,RL=[];
let IN=0,INR=0,SEE=null,noP=0,noR=0;
fsPanel=function(){if(noP)return;return P0.apply(this,arguments)};
/* what the forge's close view asks its painters for, picture by picture: the weapon in work (which stage, how strongly, added as light or painted), the banner's line, and what each job's REL paints (what the weapon lets go of at its tip) */
weapon2=function(x,y,a,w,off,cnt,en){if(IN&&SEE&&w===SEE.w)SEE.calls.push([en|0,+g.globalAlpha.toFixed(3),g.globalCompositeOperation==='lighter'?1:0]);return W0.apply(this,arguments)};
fsDraw=function(){IN=1;try{return D0.apply(this,arguments)}finally{IN=0}};
uiTx=function(t){if(IN&&SEE&&/damage until this run ends/.test(String(t)))SEE.tx=String(t);return U0.apply(this,arguments)};
const cnt=(q,v)=>{if(INR&&SEE){const r=SEE.r;r[q]=(r[q]||0)+1;if(v!==undefined)r[q+'Max']=Math.max(r[q+'Max']||0,v)}};
fsRush=function(x,y,an,L){cnt('rush',L);return R0.apply(this,arguments)};
akLens=function(){cnt('lens');return L0.apply(this,arguments)};
izFire=function(x,y,w,h){cnt('fire',h);return F0.apply(this,arguments)};
fsMark=function(x,y,t,C,s){cnt('mark',s);return M0.apply(this,arguments)};
fsTwist=function(x,y,h){cnt('twist',h);return T0.apply(this,arguments)};
fsBolt=function(){cnt('bolt');return B0.apply(this,arguments)};
for(let w=0;w<8;w++){const J=FSJ['e'+w],r=J&&J.REL;RL.push(r);if(typeof r==='function')J.REL=function(){if(noR)return;INR++;try{return r.apply(this,arguments)}finally{INR--}}}
const CHG=typeof FSCH==='number'?FSCH:.55,SWT=typeof FSWT==='number'?FSWT:.5;
/* how strongly stage en was painted in one picture (its plain painting, not the light added on top) */
const al=(cs,en)=>cs.filter(c=>c[0]===en&&!c[2]).reduce((m,c)=>Math.max(m,c[1]),0);
/* one weapon made stronger from EN to EN+1: the taps come unevenly (fast runs with gaps); every picture of the work and of the ending is painted */
const run=(w,EN)=>{const o={w,EN,ok:0,err:''};
 try{fresh({w:[w,w===0?1:0],all:1});isle(5,{forge:true});gs.ev=null;enemies=[];cleared=true;P.sp=99;P.en=P.en||{};P.en[w]=EN;stats();P.x=gs.fx-50;P.y=G;P.on=true;scenes(1);frames(.3);scErr='';startForge(w,1);
  if(!FG){o.err='did not start';return o}
  const f=FG,N=EN+1;let n=0,last=[],peak=0,above=0,tailOld=0;SEE={w,calls:[],r:{},tx:''};
  frames(60,()=>{if(!FG||FG!==f||f.done>0)return true;n++;const ph=n%50;if(ph<30?n%5===0:ph>44&&n%3===0)D.w=.1;if(f.bad)o.bad=1;peak=Math.max(peak,f.pt.length);if(SEE.calls.some(c=>c[0]>N))above++;if(SEE.calls.length)last=SEE.calls;SEE.calls=[];SEE.r={}});
  if(!(FG===f&&f.done>0)){o.err='not finished';return o}
  const first=SEE.calls;SEE.calls=[];SEE.r={};if(first.some(c=>c[0]>N))above++;
  const dn=f.j.dn,wk=f.j.wk===undefined?dn-1.4:f.j.wk,t1=wk+SWT,S=typeof fsWkS==='function',PN=typeof fsPipN==='function';
  Object.assign(o,{N,dn,wk,taps:f.n,peak,workNew:al(last,N),workOld:al(last,N-1),endNew:al(first,N),endOld:al(first,N-1)});
  let real=0,early=0,oldGone=0,lateOld=0,lateNew=1,lit=99,zm=0,pb=-1,pa=-1,nb=0,na=0,relEarly=0;const sw=[],rel={};
  frames(dn+2,()=>{if(!FG||FG!==f)return true;real+=1/60;if(f.bad)o.bad=1;const e=f.e,cs=SEE.calls,k=SEE.r;SEE.calls=[];SEE.r={};if(cs.some(c=>c[0]>N))above++;if(e>t1+.08&&cs.some(c=>c[0]===N-1))tailOld++;
   if(e>.8&&e<wk-.03){nb++;if(al(cs,N)>CHG+.2)early++;if(al(cs,N-1)<.95)oldGone++;if(PN)pb=fsPipN(f)}
   if(e>wk+.04&&e<t1-.04){lit=Math.min(lit,cs.filter(c=>c[2]).length);sw.push(S?fsWkS(f)[1]:-1)}
   if(e>t1+.08&&e<dn-.4){na++;if(cs.some(c=>c[0]===N-1))lateOld++;lateNew=Math.min(lateNew,al(cs,N));if(PN)pa=fsPipN(f)}
   if(e>wk-.3&&e<t1+.5&&f.cm)zm=Math.max(zm,f.cm[2]);
   if(e<t1-.3){for(const q in k)relEarly++}else for(const q in k)rel[q]=Math.max(rel[q]||0,k[q])});
  if(SEE.calls.some(c=>c[0]>N))above++;
  for(const q in rel)rel[q]=+rel[q].toFixed(2);
  Object.assign(o,{real:+real.toFixed(2),nb,na,early,oldGone,lateOld,lateNew,lit:lit===99?-1:lit,sw0:sw.length?+sw[0].toFixed(2):-1,sw1:sw.length?+sw[sw.length-1].toFixed(2):-1,swUp:sw.every((v,i)=>!i||v>=sw[i-1]-1e-9),
   zoom:+zm.toFixed(2),above,tailOld,pipsBefore:pb,pipsAfter:pa,tx:SEE.tx,rel,relEarly,ended:!FG,scErr:String(scErr||'').slice(0,160),en:P.en[w]});
  o.ok=1}catch(e){o.err=String(e&&e.message||e).slice(0,200)}
 scenes(0);FG=null;SCN=null;PZ=null;SEE=null;keysUp();return o};
/* the ending left early with Enter. how 'early': pressed 0.6 s in, when it must not work yet; 'hold': pressed while the scene holds its breath at the trick's impact (a game without held breaths: at 1.2 s);
   'late': pressed while the light runs. Every picture up to then is looked at */
const HB=typeof fsHold==='function';
const skip=(w,EN,how)=>{const o={w,EN,how,ok:0,err:''};
 try{fresh({w:[w,w===0?1:0],all:1});isle(5,{forge:true});gs.ev=null;enemies=[];cleared=true;P.sp=99;P.en=P.en||{};P.en[w]=EN;stats();P.x=gs.fx-50;P.y=G;P.on=true;scenes(1);frames(.3);scErr='';startForge(w,1);
  if(!FG){o.err='did not start';return o}
  const f=FG,N=EN+1;let n=0,above=0;SEE={w,calls:[],r:{},tx:''};
  const look=()=>{if(SEE.calls.some(c=>c[0]>N))above++;if(f.bad)o.bad=1;SEE.calls=[];SEE.r={}};
  frames(60,()=>{if(!FG||FG!==f||f.done>0)return true;n++;const ph=n%50;if(ph<30?n%5===0:ph>44&&n%3===0)D.w=.1;look()});
  if(!(FG===f&&f.done>0)){o.err='not finished';return o}
  const wk=f.j.wk===undefined?f.j.dn-1.4:f.j.wk,held=()=>Object.keys(f.one||{}).some(k=>/^h[0-9.]+$/.test(k)&&f.one[k]>0),
   to=cond=>{for(let i=0;i<900&&FG===f&&!cond();i++){frames(1/60);look()}return FG===f&&cond()};
  if(!to(how==='early'?()=>f.e>=.6:how==='hold'?(HB?()=>f.e>.8&&held():()=>f.e>=1.2):()=>f.e>=wk+.2)){o.err='the moment to press never came';return o}
  o.at=+f.e.toFixed(2);o.held=HB&&held()?1:0;D.enter=.1;frames(1/60);look();o.gone=FG===f?0:1;o.en=P.en[w];
  if(how==='early'){let real=0;for(let i=0;i<900&&FG===f;i++){frames(1/60);look();real+=1/60}o.later=FG===f?0:1;o.left=+real.toFixed(2);o.en=P.en[w]}
  frames(.4);o.above=above;o.scErr=String(scErr||'').slice(0,160);o.ok=1}catch(e){o.err=String(e&&e.message||e).slice(0,200)}
 scenes(0);FG=null;SCN=null;PZ=null;SEE=null;keysUp();return o};
/* is anything a weapon lets go of painted behind the banner? The scene is stepped without painting; from just before the light reaches the tip, every third tick the view is painted four times in that same tick:
   with the banner, without it, without it once more (dots that flicker between two equal paintings are not counted), and without the banner and without what the weapon lets go of.
   A dot is hidden when the banner changes it and the release changes it. Counted in dots of the 800 x 450 picture; rel: the most dots of the release seen in one picture (in the upper 250 rows) */
const under=(w,EN)=>{const o={w,EN,ok:0,err:'',hid:0,rel:0,shots:0,at:0};
 try{fresh({w:[w,w===0?1:0],all:1});isle(5,{forge:true});gs.ev=null;enemies=[];cleared=true;P.sp=99;P.en=P.en||{};P.en[w]=EN;stats();P.x=gs.fx-50;P.y=G;P.on=true;scenes(1);frames(.3);scErr='';startForge(w,1);
  if(!FG){o.err='did not start';return o}
  const f=FG;let n=0,k=0;noDraw(1);frames(60,()=>{if(!FG||FG!==f||f.done>0)return true;n++;if(n%5===0)D.w=.1});
  if(!(FG===f&&f.done>0)){o.err='not finished';return o}
  const wk=f.j.wk===undefined?f.j.dn-1.4:f.j.wk,t1=wk+SWT,kS=cv.width/W,Wd=cv.width,H1=Math.ceil(250*kS),H0=Math.ceil(80*kS),cx=cv.getContext('2d'),
   df=(a,b,i)=>Math.abs(a[i]-b[i])+Math.abs(a[i+1]-b[i+1])+Math.abs(a[i+2]-b[i+2])>30,
   shot=(p,r)=>{noP=p;noR=r;const g0=g;g=cx;g.save();g.setTransform(kS,0,0,kS,0,0);g.clearRect(0,0,W,H);try{fsDraw()}finally{g.restore();g=g0;noP=0;noR=0}return cx.getImageData(0,0,Wd,H1).data};
  frames(f.j.dn+2,()=>{if(!FG||FG!==f)return true;const e=f.e;if(e<t1-.3||e>t1+.95||(k++%3))return;
   const A=shot(0,0),B=shot(1,0),B2=shot(1,0),C=shot(1,1);let hid=0,rel=0;
   for(let y=0;y<H1;y++)for(let x=0;x<Wd;x++){const i=(y*Wd+x)*4;if(df(B,C,i)&&!df(B,B2,i)){rel++;if(y<H0&&df(A,B,i))hid++}}
   hid=Math.round(hid/kS/kS);rel=Math.round(rel/kS/kS);o.shots++;o.rel=Math.max(o.rel,rel);if(hid>o.hid){o.hid=hid;o.at=+(e-wk).toFixed(2)}});
  o.scErr=String(scErr||'').slice(0,160);o.ok=1}catch(e){o.err=String(e&&e.message||e).slice(0,200)}
 noDraw(0);noP=0;noR=0;scenes(0);FG=null;SCN=null;PZ=null;keysUp();return o};
const T0w=performance.now(),R=[],X=[],K=[],U=[];
try{for(let w=0;w<8;w++)for(let EN=0;EN<5;EN++)R.push(run(w,EN));
 X.push(run(0,6),run(3,5),run(7,9));
 K.push(skip(0,2,'early'),skip(7,4,'early'),skip(0,2,'hold'),skip(4,4,'hold'),skip(6,5,'hold'),skip(7,4,'hold'),skip(1,3,'late'),skip(3,5,'late'));
 for(let w=0;w<8;w++)U.push(under(w,4));U.push(under(2,2))}
finally{noDraw(0);fsPanel=P0;weapon2=W0;fsDraw=D0;fsRush=R0;akLens=L0;izFire=F0;fsMark=M0;fsTwist=T0;fsBolt=B0;uiTx=U0;for(let w=0;w<8;w++)if(typeof RL[w]==='function')FSJ['e'+w].REL=RL[w]}
const all=R.concat(X),nm=o=>WN[o.w]+' '+o.EN+'>'+(o.EN+1),at=(w,EN)=>R[w*5+EN],top=o=>o.EN>=5,
 fails=(fn,show)=>all.filter(o=>!(o.ok&&fn(o))).map(o=>nm(o)+': '+(o.ok?JSON.stringify(show(o)):o.err)),
 chk=(name,fn,show)=>{const b=fails(fn,show);return rec(name,b.length===0,{failing:b.length,of:all.length,first:b.slice(0,6)})};
note('scenes',all.length+', '+K.length+' left early and '+U.length+' looked at behind the banner');note('seconds the test took',+((performance.now()-T0w)/1000).toFixed(1));
note('work: next glow over the old one',R.filter(o=>o.EN===0||o.EN===4).map(o=>nm(o)+' '+o.workNew+' then '+o.endNew).join(' | '));
note('zoom at the wake',WN.map((n,w)=>n+' '+at(w,2).zoom).join(' | '));
note('the ending took (s of dn), the wake at',WN.map((n,w)=>n+' '+at(w,2).real+' of '+at(w,2).dn+', '+at(w,2).wk).join(' | '));
note('most sparks alive while tapping',WN.map((n,w)=>n+' '+at(w,0).peak).join(' | '));
note('let go at the tip (most a picture), stage 1 and 5',WN.map((n,w)=>n+' '+JSON.stringify(at(w,0).rel)+' '+JSON.stringify(at(w,4).rel)).join(' | '));
note('left early with Enter',K.map(o=>nm(o)+' '+o.how+(o.ok?' at '+o.at+' s'+(o.held?' (held breath)':'')+': '+(o.gone?'ended at once':'played on'+(o.later?' for '+o.left+' s':'')):' '+o.err)).join(' | '));
chk('all '+all.length+' scenes (8 weapons from stage 0 to 5, three above 5) are painted to their end without an error in the scene, and the weapon is one stage stronger',
 o=>!o.err&&o.scErr===''&&!o.bad&&o.ended&&o.en===o.EN+1&&o.taps>=17,o=>[o.scErr,o.bad,o.ended,o.en,o.taps]);
chk('the tapping charges the weapon: in the last picture of the work its next glow lies over the old one, about half strong (up to stage 5)',
 o=>top(o)||(o.workOld>=.95&&o.workNew>=.3&&o.workNew<=CHG+.05),o=>[o.workOld,o.workNew]);
chk('no dip when the ending begins: its first picture shows the same charge (the old axe went dark again there)',
 o=>o.endOld>=.95&&(top(o)?o.endNew===0:Math.abs(o.endNew-CHG)<.02&&o.endNew>=o.workNew-.02),o=>[o.workNew,o.endOld,o.endNew]);
chk('above stage 5 there is no next glow to take on (the picture has five stages): nothing is laid over the weapon while you tap or before the light, so it is not brighter before the wake than after it',
 o=>!top(o)||(o.workOld>=.95&&o.workNew===0&&o.endNew===0),o=>[o.workOld,o.workNew,o.endNew]);
chk('until the wake the new stage is never painted fully (it used to fade in during the first 0.7 s, while he was small and moving)',
 o=>o.nb>20&&o.early===0&&o.oldGone===0,o=>[o.nb,o.early,o.oldGone]);
chk('the wake: a light runs from the grip to the tip, never back, and in every picture of it five layers of light lie on the weapon (ten on the two daggers)',
 o=>o.sw0>=0&&o.sw0<=.2&&o.sw1>=.8&&o.swUp&&o.lit>=(o.w===4?10:5),o=>[o.sw0,o.sw1,o.swUp,o.lit]);
chk('after it only the new stage is painted, fully, and it is seen for 0.85 s or more before the scene ends',o=>o.na>10&&o.lateOld===0&&o.lateNew>=.99&&o.dn-(o.wk+SWT)>=.85,o=>[o.na,o.lateOld,o.lateNew,o.dn,o.wk]);
chk('in no picture of any scene, from the first tap to the last picture, is the weapon painted at a stage above the one it gets; and once the light has passed, the old stage is not painted again, to the very end',
 o=>o.above===0&&o.tailOld===0,o=>[o.above,o.tailOld]);
chk('the view goes close for the wake (1.45 or closer; the closest of the old endings was 1.42)',o=>o.zoom>=1.45,o=>[o.zoom]);
chk('the banner says what it gives in one short line and sets one more of its five diamonds when the light has reached the tip',
 o=>o.tx==='+'+o.N*10+'% damage until this run ends'&&o.pipsBefore===Math.min(5,o.N-1)&&o.pipsAfter===Math.min(5,o.N),o=>[o.tx,o.pipsBefore,o.pipsAfter]);
chk('a held breath as the trick lands: seven endings take 0.07 s or more longer than their own clock (the rapier has none), and none drags on',
 o=>(o.w===5||o.real>=o.dn+.07)&&o.real<=o.dn+.25,o=>[o.real,o.dn]);
{const OWN=[r=>r.rush>=1,r=>r.lens>=21,r=>r.fire>=2,r=>r.lens>=10,r=>r.mark>=1,r=>r.lens>=15,r=>r.twist>=2,r=>r.bolt>=3];
 chk('each weapon lets go of something of its own kind at the tip, and not before the light gets there: ice streaks, sun rays, a flame, leaves, two strike marks, a small rose, a water twister, bolts',o=>OWN[o.w](o.rel)&&o.relEarly===0,o=>[o.rel,o.relEarly])}
{const KEY=['rushMax','lens','fireMax','lens','markMax','lens','twistMax','bolt'],L=WN.map((n,w)=>[n,KEY[w],at(w,0).ok?at(w,0).rel[KEY[w]]||0:-1,at(w,4).ok?at(w,4).rel[KEY[w]]||0:-1]),b=L.filter(v=>!(v[2]>0&&v[3]>v[2]*1.15));
 rec('it grows with the stage, on all eight: at stage 5 the streak is longer, the rays, leaves, petals and bolts are more, the flame and the twister higher, the marks larger than at stage 1',b.length===0,L)}
{const a=at(0,0),d=at(4,0);rec('tidier tapping: under the same fast taps the sword has at most 70 sparks in the air and the daggers at most 45 (they had 151 and 130)',a.ok&&d.ok&&a.peak<=70&&d.peak<=45&&a.peak>3&&d.peak>3,[a.peak,d.peak])}
{const E=K.filter(o=>o.how==='early'),L=K.filter(o=>o.how!=='early'),sh=a=>a.map(o=>[nm(o),o.how,o.ok?[o.at,o.held,o.gone,o.later,o.en,o.above,o.scErr,o.bad]:o.err]);
 rec('Enter cannot end a scene in its first 0.8 s: pressed 0.6 s in, nothing happens and the scene plays on to its end',E.length===2&&E.every(o=>o.ok&&o.gone===0&&o.later===1&&o.left>1&&o.en===o.EN+1&&o.scErr===''&&!o.bad&&o.above===0),sh(E));
 rec('Enter while the scene holds its breath, or while the light runs, ends it in that same tick: the weapon is exactly one stage stronger, nothing was painted above its stage, no error',
  L.length===6&&L.every(o=>o.ok&&o.gone===1&&o.en===o.EN+1&&o.scErr===''&&!o.bad&&o.above===0&&(o.how!=='hold'||!HB||o.held===1)),sh(L))}
note('behind the banner (dots hidden / most dots of the release in a picture / pictures looked at)',U.map(o=>WN[o.w]+' '+(o.EN+1)+': '+(o.ok?o.hid+' / '+o.rel+' / '+o.shots+(o.hid?' at wake +'+o.at:''):o.err)).join(' | '));
{const NEW=typeof FSWT==='number';
 rec('nothing a weapon lets go of is painted behind the banner: all eight at stage 5, where it is largest, and the axe at stage 3 (its view rises with the stage); about 25 pictures of each, compared dot by dot with and without the banner',
  U.length===9&&U.every(o=>o.ok&&o.scErr===''&&o.shots>=15&&o.hid<=40&&(!NEW||o.rel>200)),U.map(o=>[WN[o.w],o.EN+1,o.ok?[o.hid,o.rel,o.shots,o.at,o.scErr]:o.err]))}
rec('no error',!errs().length,errs());
}catch(e){rec('THE TEST THREW',false,String(e&&e.stack||e).slice(0,900))}
{const out={steps:BH.steps,data:BH.data,errors:errs()};window.__noCamp=1;const p=document.createElement('pre');p.id='__t';p.textContent='B64['+btoa(unescape(encodeURIComponent(JSON.stringify(out))))+']';document.body.appendChild(p)}
})();
