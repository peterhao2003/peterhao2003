/* leather armor, rules 10 of 11 (release 2.18.0): the Grasshopper Boots measured in play. A jump is pushed 12% harder (about a quarter higher), a dash and the vampire's blink are 15% faster and so longer; swimming strokes and the climb are not changed; nothing leaves the island and every jump lands. */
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
const NEW=typeof LTH==='object'&&typeof ltNum==='function'&&typeof AR==='object'&&!!AR.lhelm&&typeof arPut==='function';
rec('this build has the leather armor (AR.lhelm, LTH, ltNum, arPut)',NEW,'none: the build before 2.18.0');
if(NEW){
 const PL4=['helm','chest','legs','boots'],LT4=['lhelm','lchest','llegs','lboots'],ALL8=PL4.concat(LT4),near=(a,b,e)=>Math.abs(a-b)<=(e||1e-9);
 const stored=()=>{try{return JSON.parse(localStorage.getItem('cc_save3'))}catch(e){return null}};
 /* rule c: at most one piece for each place, every worn piece owned, none twice */
 const ruleC=aw=>{aw=aw||SAVE.aw;for(let i=0;i<4;i++)if(aw.includes(PL4[i])&&aw.includes(LT4[i]))return 'both '+PL4[i]+' and '+LT4[i];if(new Set(aw).size!==aw.length)return 'twice '+aw.join();for(const k of aw)if(!SAVE.ar[k])return 'worn, not owned: '+k;return ''};
 /* rule f: perks 2 (3 with the jerkin), relics 2 (+1 plate leggings, +1 jerkin); the hero and the save agree */
 const capP=aw=>2+(aw.includes('lchest')?1:0),capR=aw=>2+(aw.includes('legs')?1:0)+(aw.includes('lchest')?1:0);
 const ruleF=()=>{const aw=SAVE.aw,b=[];if(P.pk.length>capP(aw))b.push('P.pk '+P.pk.length+'>'+capP(aw));if(P.eq.length>capR(aw))b.push('P.eq '+P.eq.length+'>'+capR(aw));
  if(SAVE.pe.length>capP(aw))b.push('SAVE.pe '+SAVE.pe.length+'>'+capP(aw));if(SAVE.eq.length>capR(aw))b.push('SAVE.eq '+SAVE.eq.length+'>'+capR(aw));
  if(P.pk.join()!==SAVE.pe.join())b.push('P.pk '+P.pk.join()+' != SAVE.pe '+SAVE.pe.join());if(P.eq.join()!==SAVE.eq.join())b.push('P.eq '+P.eq.join()+' != SAVE.eq '+SAVE.eq.join());return b.join('; ')};
 /* the same of the save as it is written in the browser's store */
 const ruleS=()=>{const s=stored();if(!s)return 'no stored save';const aw=(s.aw||[]).filter(k=>s.ar&&s.ar[k]),b=[];for(let i=0;i<4;i++)if(aw.includes(PL4[i])&&aw.includes(LT4[i]))b.push('stored both '+PL4[i]+'+'+LT4[i]);
  if((s.pe||[]).length>capP(aw))b.push('stored pe '+s.pe.length+'>'+capP(aw));if((s.eq||[]).length>capR(aw))b.push('stored eq '+s.eq.length+'>'+capR(aw));return b.join('; ')};
 const LTF=['ltn','ltc','ltj','ltd','ltg'],ltFields=()=>LTF.filter(k=>k in P);
 /* the camp on a rest island with a forge and a merchant; a click on a button of a camp page (false: no such button, or it is greyed) */
 const unfold=()=>{if(typeof cfFold==='function'){cfFold('blh');for(const q in CFT)CFO[q]=false}};
 const camp=()=>{unfold();isle(5,{kind:'rest',goal:'rest',th:'dusk',name:'Rest',forge:true});for(const o of enemies)o.dead=1;cleared=true;FG=null;return CUR};
 const clk=(tab,sel)=>{if(menuOpen)closeMenu();openMenu(tab);showMenu();const b=document.querySelector('#tab-'+tab+' '+sel);if(!b||b.disabled){closeMenu();return false}b.click();if(menuOpen)closeMenu();return true};
 /* own every piece in the list and wear those of the second */
 const wear=(own,on)=>{for(const k of own)SAVE.ar[k]=1;SAVE.aw=(on||own).slice();stats()};
 /* the forge's work by the rules, scenes off: startForge, then the taps until it has paid (false: it did not begin) */
 const forgeDo=(k,enh)=>{FG=null;if(menuOpen)closeMenu();startForge(P.w,enh?1:0,k);if(!FG)return false;const d=draw;noDraw(1);let n=0;while(FG&&!(FG.done>0)&&n++<200){hit('e');frames(.03)}const paid=!!(FG&&FG.done>0);FG=null;keysUp();draw=d;return paid};
 /* ===== e. the Grasshopper Boots, measured in play (keys pressed, the game stepped) ===== */
 const e2=x=>Math.round(x*100)/100;
 const mk0=(boots,o,def)=>{fresh(Object.assign({d:0,armor:boots?['lboots']:[]},o||{}));if(def)isle(5,Object.assign({goal:'clear'},def));else empty();if(!def){PL=[]}else{cut=null;gs.ev=null;enemies=[];const z=foe('zombie',WW-30);z.hp=z.mh=1e9;z.__far=1}noDraw(1);P.x=400;P.y=G;P.on=true;P.vy=0;P.f=1;P.hurt=0;return P};
 const keep=()=>{P.hp=P.mh;P.st=P.ms;for(const o of enemies)if(o.__far){o.x=WW-30;o.s='idle';o.tm=9}};
 /* a jump from the ground (W tapped for hold seconds), then a second W at the top: [height of the first, height gained by the second, seconds until he stands again, landed] */
 const jump=(boots,o,def,hold,pre)=>{mk0(boots,o,def);if(pre)pre();frames(.3,keep);const y0=P.y;let top=y0;down('w');frames(hold||1/60,()=>{keep();top=Math.min(top,P.y)});up('w');frames(2,()=>{keep();top=Math.min(top,P.y);return P.vy>=0&&!P.on});const h1=y0-top;const y1=P.y;
  hit('w');let top2=P.y,t=0,land=-1;frames(4,()=>{keep();t+=1/60;top2=Math.min(top2,P.y);if(P.on&&land<0)land=t;return P.on});noDraw(0);keysUp();return{h1:e2(h1),h2:e2(y1-top2),total:e2(y0-top2),land:e2(land),on:!!P.on,x:e2(P.x),y:e2(P.y),ok:Number.isFinite(P.x)&&Number.isFinite(P.y)&&P.x>=0&&P.x<=WW&&P.y<=G+1}};
 /* a dash (C) to the right from a stand: how far, how long */
 const dash=(boots,o,def,pre)=>{mk0(boots,o,def);if(pre)pre();frames(.3,keep);const x0=P.x;hit('c');let t=0,te=0,far=P.x;frames(1.5,()=>{keep();t+=1/60;if(P.dash>0)te=t;far=Math.max(far,P.x)});const r={dx:e2(P.x-x0),t:e2(te),ok:Number.isFinite(P.x)&&P.x>=30-1e-6&&P.x<=WW-30+1e-6,dsp:e2(P.dsp||0)};noDraw(0);keysUp();return r};
 const R={};
 R.ground={tap:[jump(0),jump(1)],held:[jump(0,null,null,.5),jump(1,null,null,.5)]};
 note('e. dry land, the jump: without boots, with boots (W tapped), then W held 0.5 s',R.ground);
 {const a=R.ground.tap[0],b=R.ground.tap[1];
  rec('e. the jump from the ground: the push is 560 without and 627.2 with the boots (x1.12); the height measured in play rises by the square of that, x1.25 (within 3%)',a.h1>60&&near(b.h1/a.h1,1.2544,.04),{without:a.h1,with:b.h1,ratio:e2(b.h1/a.h1)});
  rec('e. the jump in the air: its height gained rises by x1.25 too (within 5%)',a.h2>30&&near(b.h2/a.h2,1.2544,.07),{without:a.h2,with:b.h2,ratio:e2(b.h2/a.h2)});
  rec('e. he lands again after both jumps, with and without, inside the island',a.on&&b.on&&a.ok&&b.ok&&a.land>0&&b.land>0,{a,b})}
 R.dash=[dash(0),dash(1)];note('e. dry land, the dash: without, with [distance, seconds, in bounds, speed]',R.dash);
 rec('e. the dash on dry land: 15% longer with the boots (speed 700 -> 805, the same time), within 2%',R.dash[0].dx>80&&near(R.dash[1].dx/R.dash[0].dx,1.15,.025)&&near(R.dash[0].t,R.dash[1].t,.02),R.dash);
 R.blink=[dash(0,{race:'vampire',w:[5,0]}),dash(1,{race:'vampire',w:[5,0]})];note('e. the vampire\'s blink: without, with',R.blink);
 rec('e. the vampire\'s blink (a vampire with the rapier: his dash): 190 without, 218.5 with the boots (x1.15)',near(R.blink[0].dx,190,1.5)&&near(R.blink[1].dx,218.5,1.5),R.blink);
 {/* the blink near the right edge of the island: it stops at the edge */
  const a=dash(1,{race:'vampire',w:[5,0]},null,()=>{P.x=WW-100}),b=dash(1,null,null,()=>{P.x=WW-60});
  rec('e. a blink and a dash with the boots begun 100 and 60 from the right edge stop inside the island (x at most WW-30)',a.ok&&b.ok,{blink:a,dash:b,WW})}
 {/* Swift skill and the boots: both count */
  const a=dash(0,{save(){}} ,null,()=>{P.sk.swi=10;stats()}),b=dash(1,null,null,()=>{P.sk.swi=10;stats()});note('e. the dash with Swiftness 10: without, with',[a,b]);
  rec('e. with the Swiftness skill at 10 the boots still add 15%',near(b.dx/a.dx,1.15,.025),{a,b})}
 /* in water */
 R.water={jump:[jump(0,null,{haz:'flood'}),jump(1,null,{haz:'flood'})],dash:[dash(0,null,{haz:'flood'}),dash(1,null,{haz:'flood'})]};note('e. a flooded island (under water W is a swim stroke): strokes without, with; dash without, with',R.water);
 {const j=R.water.jump,d=R.water.dash;
  rec('e. under water: nothing breaks (numbers finite, inside the island) with or without the boots',j[0].ok&&j[1].ok&&d[0].ok&&d[1].ok,R.water);
  rec('e. under water the swim stroke is NOT changed by the boots (the same rise), and the dash is 15% longer',near(j[0].h1,j[1].h1,.5)&&near(d[1].dx/d[0].dx,1.15,.03),{stroke:[j[0].h1,j[1].h1],dash:[d[0].dx,d[1].dx]})}
 /* a fish (swims at will) and a sylph (three jumps, glides) with the boots */
 {const s=[jump(0,{race:'sylph'}),jump(1,{race:'sylph'})],f=[jump(0,{race:'fish'},{haz:'flood'}),jump(1,{race:'fish'},{haz:'flood'})];note('e. a sylph on land and a fish under water: without, with',{sylph:s,fish:f});
  rec('e. a sylph and a fish with the boots: land again or swim on, nothing out of bounds',s.every(q=>q.ok&&q.on)&&f.every(q=>q.ok),{s,f})}
 /* the mountain climb */
 {const led=()=>{mk0(0,null,{goal:'climb',tall:true});const l=PL.map(p=>[Math.round(p.x),Math.round(G-p.y),Math.round(p.w)]).sort((a,b)=>a[1]-b[1]);noDraw(0);return l};
  const L=led();note('e. the climb: its ledges [x, height above the ground, width], lowest first (the island is rolled anew each time: only an example)',L.slice(0,8));
  const cj=[jump(0,null,{goal:'climb',tall:true}),jump(1,null,{goal:'climb',tall:true})],cd=[dash(0,null,{goal:'climb',tall:true}),dash(1,null,{goal:'climb',tall:true})];
  note('e. the climb, from its ground: jump without, with; dash without, with',{jump:cj,dash:cd});
  rec('e. on the climb\'s ground a jump and a dash with the boots break nothing: he is inside the island and the game goes on',cj.every(q=>q.ok)&&cd.every(q=>q.ok)&&mode==='play',{cj,cd})}

 {/* from a ledge of the climb: W there takes hold of the rock, it is no jump */
  const pre=()=>{const p=PL.slice().sort((a,b)=>b.y-a.y)[0];P.x=p.x+p.w/2;P.y=p.y;P.on=true;P.vy=0};const a=jump(0,null,{goal:'climb',tall:true},0,pre),b=jump(1,null,{goal:'climb',tall:true},0,pre);
  note('e. the climb, W pressed on its lowest ledge: without, with the boots',[a,b]);
  rec('e. on the climb W is a hold on the rock, not a jump: the boots change nothing there (the same rise with and without, within 1)',near(a.h1,b.h1,1)&&near(a.h2,b.h2,1)&&a.ok&&b.ok,[a,b])}
 {/* as many jumps as a hero can have: a sylph with the Feather relic and two Cloud Boots boons, with the boots: how high, and does he come down */
  const many=boots=>{mk0(boots,{race:'sylph',relics:['feather']});P.bo={hop:2};stats();const mj=P.maxj;frames(.3,keep);const y0=P.y;let top=y0,n=0,t=0,land=-1;hit('w');n++;frames(12,()=>{keep();t+=1/60;top=Math.min(top,P.y);if(!P.on&&P.vy>=0&&n<mj+3){down('w');n++}else up('w');if(P.on&&t>.3&&land<0)land=t;return land>0});noDraw(0);keysUp();return{maxj:mj,top:e2(y0-top),land:e2(land),on:!!P.on,x:e2(P.x),y:e2(P.y),camY:e2(camY)}};
  const a=many(0),b=many(1);note('e. the most jumps a hero can have (sylph, Feather, two Cloud Boots boons): height reached and seconds until he stands again, without and with the boots',[a,b]);
  rec('e. even then he comes down and stands on the ground again (with the boots higher than without)',a.on&&b.on&&a.land>0&&b.land>0&&b.top>a.top&&b.y===G&&a.y===G,[a,b])}
 {/* a bounce pad is not changed by the boots: 860 */
  const pad=boots=>{mk0(boots);PL=[mkPlat({x:340,y:G-40,w:120})];PL[0].bo=1;P.x=400;P.y=G-40;P.on=true;P.vy=0;let top=P.y;frames(2.5,()=>{keep();top=Math.min(top,P.y)});noDraw(0);return e2(G-40-top)};const a=pad(0),b=pad(1);
  note('e. a bounce pad: height without, with the boots',[a,b]);rec('e. a bounce pad throws him as high with the boots as without',a>100&&near(a,b,.5),[a,b])}

}
rec('no error',!errs().length,errs());
}catch(e){rec('THE TEST THREW',false,String(e&&e.stack||e).slice(0,900))}
{const out={steps:BH.steps,data:BH.data,errors:errs()};window.__noCamp=1;const p=document.createElement('pre');p.id='__t';p.textContent='B64['+btoa(unescape(encodeURIComponent(JSON.stringify(out))))+']';document.body.appendChild(p)}
})();
