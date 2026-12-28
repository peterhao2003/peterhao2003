/* A step of no length never breaks a rule: the Hydra kept her awake head (2.7.3) */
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
/* A step of no length. The owner, 2026-12-28, with a picture of the Hydra standing there without its awake head: "The hyrdra will bug and the animations are gone. fix it".
   Running flat out, the loop makes a step right before every picture; when it has just made one, the clock often still shows the same moment, and the step has the length 0
   (measured in a real browser: every two to three seconds). The Hydra's walk divided a way by that length: 0 by 0 is "not a number", and from her walk it went into the place
   where the awake head rests, and the head never came back: not drawn, not to be struck, the fight not to be won. */
size(400,2);
const fin=v=>typeof v==='number'&&v===v&&Math.abs(v)<1e7;
const hyd=()=>{fresh({d:2,w:[7,6]});const b=sea(3);P.x=1000;frames(.2);b.st.in=1;const h=b.st.hd[0];h.rr=0;h.wk=0;h.a=null;b.st.cd=1e7;gs.oqT=1e6;return{b,h}};
const safe=()=>{gs.oqT=1e6;P.hp=P.mh};
const state=(b,h)=>({hx:h.x,hy:h.y,ang:h.ang,jaw:h.jaw,tx:h.o.x,ty:h.o.y,v:OQM.v,x:OQM.x,home:OQH.HOME[0][0],feet:b.st.wa.ft.map(f=>f.x)});
const okS=s=>[s.hx,s.hy,s.ang,s.jaw,s.tx,s.ty,s.v,s.x,s.home,...s.feet].every(fin);
/* 1. the very case: she stomps, or is thrown back, and one frame has the time stamp of the one before */
for(const what of ['stomp','thrown back']){const{b,h}=hyd();
 if(what==='stomp'){oqmPut(b,-100,0,0);oqhGo(b,h,'stomp');frames(.6,safe)}else{oqmPut(b,-250,0,0);oqmRecoil(b);frames(.3,safe)}
 frame(BH.ts);const s1=state(b,h);frames(2,safe);const s2=state(b,h);
 rec(what+': a frame of no length leaves every place of hers a number',okS(s1)&&okS(s2),{s1,s2});
 snap(what+', two seconds after a frame of no length');
 /* the head is there to be struck */
 const hp=h.o.hp;hurtFoe(h.o,10,'L');rec(what+': the awake head can be struck afterwards',h.o.hp<hp&&!errs().length,{hp,now:h.o.hp,errs:errs()})}
/* 2. the rule itself, without the loop's guard: a step of length 0 handed straight to the rules */
for(const what of ['stomp','thrown back']){const{b,h}=hyd();
 if(what==='stomp'){oqmPut(b,-100,0,0);oqhGo(b,h,'stomp');frames(.6,safe)}else{oqmPut(b,-250,0,0);oqmRecoil(b);frames(.3,safe)}
 step(0);step(0);const s1=state(b,h);frames(1,safe);
 rec(what+': her walk does not divide by a step of length 0',okS(s1)&&okS(state(b,h)),{s1,s2:state(b,h)})}
/* 3. whatever makes a head "not a number": it is put back */
{const{b,h}=hyd();frames(.3,safe);h.x=NaN;h.ang=NaN;frames(.2,safe);const s=state(b,h);rec('a head that is nowhere is put back',okS(s)&&Math.abs(s.hx-OQH.HOME[0][0])<60,s);
 b.st.wa.v=NaN;frames(.2,safe);rec('and so is her speed',okS(state(b,h)),state(b,h))}
/* 4. the loop makes no step of length 0 */
{fresh(2);isle(5);const s0=step;let zero=0,all=0;step=function(dt){all++;if(!(dt>0))zero++;return s0.apply(this,arguments)};
 try{for(let i=0;i<120;i++){BH.ts+=1000/120;frame(BH.ts);if(i%3===0)frame(BH.ts);if(i%7===0)frame(BH.ts-2)}}finally{step=s0}
 note('steps made',{all,zero});rec('a frame with the time stamp of the one before (or an older one) makes no step',zero===0&&all===120,{all,zero})}
/* 5. everywhere else: fights with every third frame doubled leave no "not a number" behind that is not there without them */
const nan=(o,path,d,out)=>{if(d>4||!o||typeof o!=='object'||o.getContext||(typeof Node!=='undefined'&&o instanceof Node)||out.length>11)return;for(const k in o){const v=o[k];if(typeof v==='number'){if(v!==v)out.push(path+'.'+k)}else if(v&&typeof v==='object')nan(v,path+'.'+k,d+1,out)}};
const scan=()=>{const out=[];nan(P,'P',0,out);enemies.forEach((e,i)=>nan(e,'e'+i,1,out));if(B)nan(B,'B',1,out);if(gs.oqB){nan(gs.oqB.st,'sea',0,out);gs.oqB.tg.forEach((o,i)=>nan(o,'tg'+i,2,out))}if(cam!==cam||camY!==camY)out.push('cam');return out};
const SC={'three enemies on land':()=>{fresh({d:2,w:[0,3]});isle(5);enemies=[];foe('brute',P.x+120);foe('archer',P.x+260);foe('bat',P.x+180)},
 'the Bell Crab':()=>{fresh({d:2,w:[6,7]});sea(1);P.x=700},'the Sea Serpent':()=>{fresh({d:2,w:[6,7]});sea(2);P.x=700},
 'the Hydra':()=>{fresh({d:2,w:[6,7]});sea(3);P.x=1000},'the Golem':()=>{fresh({d:2,w:[2,4]});mini('golem')},'the Count':()=>{fresh({d:2,w:[5,0]});castle()}};
const bad={},base={};
for(const k in SC){for(const dbl of [0,1]){SC[k]();let i=0;const K0=['e','q','g','c','d','a','w'];
  frames(5,()=>{P.hp=P.mh;if(gs.oqB)gs.oqT=1e6;i++;if(i%40===1){keysUp();down(K0[(i/40|0)%K0.length])}if(i%40===9)keysUp();if(dbl&&i%3===0)frame(BH.ts)});keysUp();
  const l=scan();if(dbl)bad[k]=l;else base[k]=l}
 if(k==='the Hydra'||k==='the Count')snap(k+', after 5 s with doubled frames')}
note('"not a number" without doubled frames',base);note('"not a number" with doubled frames',bad);
rec('doubled frames leave nothing "not a number" behind, in six kinds of fight',Object.keys(SC).every(k=>!bad[k].length),bad);
/* a key pressed in a frame that makes no step is not lost: the step after it finds it. Light attack, heavy attack, jump, and the held skill */
{const lost=[],act=()=>P.act||P.sk0||(P.dash>0?'dash':'')||(!P.on?'air':'');
 for(const k of ['e','r','w','g']){fresh({d:1,w:[0,1]});isle(6,{goal:'clear',th:'meadow',name:'T'});enemies=[];cleared=false;frames(.3);foe('brute',P.x+300).cd=99;frames(.1);keysUp();const a0=act();
  down(k);frame(BH.ts);frame(BH.ts);up(k);   /* pressed and let go within two frames of the same moment */
  let got='';frames(.5,()=>{got=got||act()});if(a0||!got)lost.push([k,a0,got])}
 rec('a key pressed and let go in a frame without a step still acts (E, R, W, G)',!lost.length,lost)}
rec('no error',!errs().length,errs());
}catch(e){rec('THE TEST THREW',false,String(e&&e.stack||e).slice(0,900))}
{const out={steps:BH.steps,data:BH.data,errors:errs()};window.__noCamp=1;const p=document.createElement('pre');p.id='__t';p.textContent='B64['+btoa(unescape(encodeURIComponent(JSON.stringify(out))))+']';document.body.appendChild(p)}
})();
