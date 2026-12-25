(function(){
const out={steps:[],data:{}};const rec=(name,ok,info)=>out.steps.push({name,ok:!!ok,info:ok?undefined:info});
function finish(){out.errors=window.__errs;const p=document.createElement('pre');p.id='__t';p.textContent='B64['+btoa(unescape(encodeURIComponent(JSON.stringify(out))))+']';document.body.appendChild(p)}
window.__noCamp=1;const DT=1/120;
const keys=()=>{for(const k in D)D[k]=0;for(const k in K)K[k]=0};
const def=(s,goal,t)=>({s,kind:'normal',goal:goal||'clear',th:t||'meadow',name:'Test',haz:'',chest:false,forge:false});
const run=(sec,each)=>{let t=0;while(t<sec-1e-9){if(each&&each(t)===true)break;step(DT);t+=DT}return t};
const fresh=(wl,sh)=>{localStorage.clear();readSave(1);cleanSave();readRun(1);SAVE.dsel=0;DIFF=0;for(const k of [1,2,3,4,5,6])SAVE.wf[k]=1;SAVE.wl=wl;SAVE.shs={std:1};SAVE.she=sh?'std':'';save();startPlay();cut=null};
const stage=(wl,sh)=>{fresh(wl||[3],sh);keys();setupStage(5,def(5));cut=null;gs.ev=null;enemies=[];zones=[];eshots=[];chests=[];PL=[];knives=[];pops=[];P.w=carried()[0];stats();P.crit=0;P.x=400;P.y=G;P.on=true;P.vy=0;P.f=1;P.hp=P.mh;P.st=P.ms;P.lock=null;run(.4);P.st=P.ms;pops=[]};
const dummy=(t,x)=>{const z=mk(t,x,G,{tm:1e9});z.hp=z.mh=1e6;z.s='idle';z.guard=0;enemies.push(z);return z};
const near=(a,b,e)=>Math.abs(a-b)<=(e||1e-6);
try{
 const HAS=typeof BQ!=='undefined';   /* false on base.html: then only the data is collected, to compare the skills' damage */
 const hold=z=>{z.s='stagger';z.tm=1e9;z.guard=0;z.inv=0;z.vy=0;z.y=G};
 const holdAll=()=>{enemies.forEach(hold);P.hp=P.mh};
 const tapE=()=>{press('e');rel('e')};
 const sum=()=>knives.reduce((s,k)=>s+k.d,0);
 if(HAS){
 /* ---- quiver ---- */
 stage();rec('quiver: 5 arrows on arrival',P.bqN===5,{n:P.bqN});
 P.bqN=1;setupStage(5,def(5));cut=null;rec('quiver: full again on arrival at the next island',P.bqN===5,{n:P.bqN});
 stage();P.quiver=1;bqFill();rec('quiver: 7 with the Deep Quiver',P.bqN===7,{n:P.bqN});
 /* ---- refill ---- */
 const refill=(setup)=>{stage();setup&&setup();enemies=[];P.bqN=0;P.bqRt=0;let t=0;while(P.bqN<1&&t<5){step(DT);t+=DT}return t};
 let t=refill();rec('refill: after 2.0 s, and the whole quiver at once (0 -> 5)',near(t,2,.02)&&P.bqN===5&&BQ.all===1,{t,n:P.bqN});
 t=refill(()=>{P.quiver=1});rec('refill: 1.6 s with the Deep Quiver, all 7 at once',near(t,1.6,.02)&&P.bqN===7,{t,n:P.bqN});
 t=refill(()=>{SAVE.race='goblin';P.bo={quick:3,thrift:3};stats();P.cdm=.3;P.aspd=2});rec('refill: still 2.0 s with Quick x3, Thrift x3, goblin, short recharges',near(t,2,.02),{t,aspd:P.aspd});SAVE.race='human';
 t=refill(()=>{P.quiver=1;P.aspd=2;P.cdm=.3});rec('refill: still 1.6 s with the Deep Quiver and attack speed x2',near(t,1.6,.02),{t});
 t=refill(()=>{SAVE.wl=[3,0];P.w=0;stats()});rec('refill: also runs with another weapon in hand',near(t,2,.02),{t,w:P.w});
 {stage();BQ.all=0;P.bqN=2;P.bqRt=0;run(2.05);const n1=P.bqN;run(2);rec('refill: with the switch BQ.all at 0 one arrow comes back every 2 s (2 -> 3 -> 4)',n1===3&&P.bqN===4,{n1,n:P.bqN});BQ.all=1}
 stage();P.bqN=3;P.bqRt=0;run(1.9);const nB=P.bqN;run(.2);rec('refill: nothing comes back before the 2 s are over (still 3 at 1.9 s), then the quiver is full, never above the maximum',nB===3&&P.bqN===5,{nB,n:P.bqN});run(3);rec('refill: stays at 5',P.bqN===5&&P.bqRt===0,{n:P.bqN});
 stage();P.bqN=3;P.bqRt=0;press('e');rel('e');run(1);const nA=P.bqN;run(1.05);rec('refill: goes on while shooting (3, shot 2 -> 1, full again at 2.0 s)',nA===1&&P.bqN===5,{nA,n:P.bqN});
 /* ---- caps: every relic and boon counted ---- */
 const bad=[];for(const q of [0,1])for(let sp=0;sp<=3;sp++)for(const k of ['L','H']){stage();P.bo={};if(sp)P.bo.split=sp;stats();P.crit=0;P.quiver=q;bqFill();knives=[];const n0=P.bqN;strike(k);
  const want0=(k==='H'?1:2)+q+splitN(),want=Math.min(want0,k==='H'?2:3);if(knives.length!==want||n0-P.bqN!==want)bad.push({q,sp,k,got:knives.length,want,paid:n0-P.bqN})}
 rec('caps: light at most 3, heavy at most 2, with Deep Quiver and Splitting Shots 0-3; each arrow costs one',!bad.length,bad);
 stage();knives=[];strike('L');rec('a plain light shot is 2 arrows, a plain heavy 1',knives.length===2,{n:knives.length});knives=[];strike('H');rec('plain heavy: 1 piercing arrow of 24',knives.length===1&&knives[0].pierce&&knives[0].d===24,{k:knives[0]});
 stage();P.quiver=1;bqFill();P.bqN=1;knives=[];strike('L');rec('a shot that wants 3 with 1 left fires 1',knives.length===1&&P.bqN===0,{n:knives.length});
 knives=[];strike('L');rec('strike with an empty quiver fires nothing',knives.length===0&&P.bqN===0,{});
 /* ---- dry ---- */
 stage();P.bqN=0;P.bqRt=0;const st0=P.st;let np=0;const cnt=()=>{for(const p of pops)if(p.t==='No arrows'&&!p._c){p._c=1;np++}};
 tapE();run(.3,cnt);rec('empty, E: no shot, no stamina spent, no swing',knives.length===0&&P.st===st0&&!P.act&&np===1,{st:P.st,st0,np,act:P.act});
 press('r');rel('r');run(.3,cnt);tapE();run(.3,cnt);rec('empty, R then E within a second: no shot, no stamina, the text only once',knives.length===0&&P.st===st0&&!P.act&&np===1,{np,st:P.st});
 run(.5,cnt);tapE();run(.2,cnt);rec('the text shows again after a second',np===2,{np});
 /* ---- draw ---- */
 const shotAt=(hd,pre)=>{stage();pre&&pre();knives=[];const s0=P.st;press('e');run(hd);rel('e');let k=null,tt=0;run(.5,()=>{tt+=DT;if(knives.length){k=knives.map(x=>({d:x.d,v:Math.hypot(x.vx,x.vy),lk:x.lk,bq:x.bq}));return true}});return {k,st:s0-P.st,tt,n:P.bqN}};
 let r=shotAt(0);rec('tap: 2 arrows of 7 / 1.65 x 1.25 x 1.25 = 6.629 (the owner\'s +25% for the light shot; a full draw is 1.782 x a tap), speed 820, 5 stamina, 2 arrows paid',r.k&&r.k.length===2&&near(r.k[0].d,6.628788,1e-4)&&near(r.k[0].v,820,.01)&&near(r.st,5,.6)&&r.n===3,r);
 out.data.tapDelay=r.tt;rec('tap: the arrow leaves about 0.1 s after the key, as before',r.tt<.14,{tt:r.tt});
 r=shotAt(.4);rec('0.4 s: between the two, rising evenly from 0.12 s on (8.76)',r.k&&near(r.k[0].d,7*(1.25/1.65*1.25+(1.25*1.35-1.25/1.65*1.25)*(.4-.12)/.68),.09),r);
 r=shotAt(.1);rec('a slow tap (0.1 s) is still exactly a tap',r.k&&near(r.k[0].d,6.628788,1e-4),r);
 r=shotAt(.46);rec('half way (0.46 s): 1.317 x 7 = 9.22 (the draw lasts whole frames, so the margin is the same 0.012 s of drawing it always was)',r.k&&near(r.k[0].d,9.2207,.09),r);
 r=shotAt(.8);rec('full draw (0.8 s): 1.25 x 1.35 x 7 = 11.81, arrows 25% faster',r.k&&near(r.k[0].d,11.8125,.02)&&near(r.k[0].v,1025,6),r);
 r=shotAt(2);rec('held 2 s: still 11.81, leaves at once on release',r.k&&near(r.k[0].d,11.8125,1e-6)&&r.tt<.03,r);
 r=shotAt(.4,()=>{P.aspd=2});rec('attack speed does not shorten the draw',r.k&&near(r.k[0].d,7*(1.25/1.65*1.25+(1.25*1.35-1.25/1.65*1.25)*(.4-.12)/.68),.09),r);
 stage();press('e');run(.5);rec('no arrow and no stamina while E is held',knives.length===0&&P.bqN===5&&P.st===P.ms&&P.bqDr>0,{dr:P.bqDr});
 const x0=P.x;K.d=1;run(.3);K.d=0;rec('walking while drawing',P.x>x0+10&&P.bqDr>0,{dx:P.x-x0});press('w');run(.1);rel('w');rec('jumping while drawing',!P.on&&P.bqDr>0,{on:P.on,dr:P.bqDr});run(1);rel('e');run(.3);rec('then the release shoots at full draw',knives.length===2&&near(knives[0].d,11.8125,1e-6),{n:knives.length});
 /* cancels */
 const cancel=(nm,f)=>{stage([3,0]);press('e');run(.4);const was=P.bqDr>0;f();run(.1);const off=!(P.bqDr>0);rel('e');run(.6,()=>{P.hp=P.mh});rec('cancel by '+nm+': the draw ends, no arrow leaves, none is paid',was&&off&&knives.length===0&&P.bqN===5,{was,off,n:knives.length,q:P.bqN})};
 cancel('a dash',()=>{press('c');rel('c')});cancel('a block',()=>{press('f')});cancel('a blow taken',()=>{hurtP(5)});cancel('a change of weapon',()=>{press('2');rel('2')});
 {stage();press('e');run(.4);const s0=P.st;press('f');run(.05);rel('f');rel('e');run(.3);rec('a cancelled draw costs no stamina of the shot',P.st>=s0-.01,{s0,st:P.st})}
 /* E held through a shot: the next draw starts by itself only if E was pressed anew */
 stage();press('e');run(.9);rel('e');run(.02);press('e');run(.5);rec('E pressed again during the loose and kept down: the next draw starts when the shot ends',P.bqDr>0&&knives.length===2,{dr:P.bqDr,act:P.act});rel('e');run(.4);rec('and it shoots on release',P.bqN===1,{n:P.bqN});
 /* ---- heavy ---- */
 stage();knives=[];press('r');rel('r');let th=0,te=0,tt2=0;run(1.6,()=>{tt2+=DT;if(!th&&knives.length)th=tt2;if(th&&!te&&!P.act){te=tt2;return true}});
 rec('heavy: the arrow leaves at 0.8 s (was 0.5), the swing ends at 1.1 s (was 0.8), damage 24, 18 stamina',near(th,.8,.03)&&near(te,1.1,.03)&&knives[0].d===24&&knives[0].pierce,{th,te});
 }
 /* ---- skills: free, same damage (data compared with base.html) ---- */
 const skill=(nm,f,sec)=>{stage();const z=dummy('zombie',P.x+170);holdAll();const n0=P.bqN;f();run(sec,holdAll);keys();out.data[nm]=Math.round((1e6-z.hp)*1000)/1000;if(HAS)rec(nm+' costs no arrows',P.bqN===n0||P.bqN===5,{n0,n:P.bqN})};
 skill('rain',()=>{press('g');rel('g')},1.5);
 skill('storm',()=>{press('g')},6);
 {stage();const z=dummy('zombie',P.x+60);holdAll();const n0=P.bqN;press('w');run(.25,holdAll);rel('w');press('r');rel('r');run(1.5,holdAll);out.data.sky=Math.round((1e6-z.hp)*1000)/1000;out.data.skyAir=P.sk0;if(HAS)rec('Sky Shot costs no arrows and hits',P.bqN===n0&&z.hp<1e6,{n:P.bqN,hp:z.hp})}
 if(HAS){
 {stage();P.bqN=0;P.bqRt=0;const z=dummy('zombie',P.x+60);press('w');run(.25,holdAll);rel('w');press('r');rel('r');run(1.2,holdAll);rec('Sky Shot works with an empty quiver',z.hp<1e6,{hp:z.hp})}
 /* ---- arrow defence ---- */
 const loss=(t,f,sec,dx)=>{stage();hint={};TIPS={};const z=dummy(t,P.x+(dx||170));holdAll();f();run(sec,holdAll);keys();return {d:1e6-z.hp,z}};
 const acts={E:[()=>tapE(),.8],Efull:[()=>{press('e');run(.85,holdAll);rel('e')},.8],R:[()=>{press('r');rel('r')},1.5],rain:[()=>{press('g');rel('g')},1.5],storm:[()=>press('g'),6],
  sky:[()=>{press('w');run(.25,holdAll);rel('w');press('r');rel('r')},1.5,60]};
 const tb={};for(const a in acts){const b=loss('zombie',...acts[a]).d;tb[a]={zombie:b};for(const f of ['golem','warlord','champion','knight']){tb[a][f]=Math.round(loss(f,...acts[a]).d/b*1000)/1000}}
 out.data.armour=tb;let okA=true;for(const a in tb){if(!(tb[a].zombie>0))okA=false;for(const f of ['golem','warlord','champion'])if(!near(tb[a][f],.7,.005))okA=false;if(!near(tb[a].knight,1,.005))okA=false}
 rec('arrow defence: Golem, Warlord, Champion take 0.7 of E, full-draw E, R, Sky Shot, Arrow Rain and Arrow Storm; a knight takes all of it',okA,tb);
 {const a=loss('zombie',()=>tapE(),.6,50);stage([0]);const z0=dummy('zombie',P.x+50);holdAll();tapE();run(.6,holdAll);const b0=1e6-z0.hp;stage([0]);const g1=dummy('golem',P.x+70);holdAll();tapE();run(.6,holdAll);const b1=1e6-g1.hp;rec('a sword hit is not reduced on the Golem',b0>0&&near(b1/b0,1,.001),{b0,b1})}
 {stage();hint={};TIPS={};msg=null;const z=dummy('golem',P.x+170);holdAll();tapE();run(.6,holdAll);const m1=msg&&msg.t,np=pops.filter(p=>p.t==='Stone').length;rec('first arrow on the Golem: the player is told (30% less), a "Stone" pop',/arrows deal 30% less/.test(m1||'')&&np>=1&&hint.bqarm,{m1,np});
  msg=null;tapE();run(.6,holdAll);rec('told only once',!msg||!/arrows deal/.test(msg.t),{m:msg&&msg.t})}
 {stage();const z=mk('golem',P.x+150,G,{tm:1e9});enemies.push(z);z.s='idle';z.inv=0;const k={x:P.x+60,y:cy(z),vx:800,vy:0,a:0,d:5,ar:1,dfl:z,k:'K',hit:[],lk:null,c:'#fff',tr:0};knives.push(k);run(.3,()=>{z.s='idle';z.inv=0;P.hp=P.mh});rec('a parried sniper arrow is not the bow\'s: it still fells the Golem in one hit',z.dead||z.hp<=0||z.s==='down'||z.s==='dying',{hp:z.hp,s:z.s,mh:z.mh})}
 /* ---- mouse aim ---- */
 {stage();const z=dummy('zombie',P.x+190);z.y=G-150;sgSet('ctl','mouse');SG.fine=true;sgMode();cam=clamp(P.x-400,0,Math.max(0,WW-800));camY=0;
  const r0=cv.getBoundingClientRect(),px=r0.left+(P.x+190-cam)*r0.width/800,py=r0.top+(G-178-camY)*r0.height/450;
  cv.dispatchEvent(new MouseEvent('mousemove',{clientX:px,clientY:py,bubbles:true}));run(.05);
  cv.dispatchEvent(new MouseEvent('mousedown',{button:0,bubbles:true,cancelable:true,clientX:px,clientY:py}));
  run(.9,()=>{z.y=G-150;z.vy=0;z.s='stagger';z.tm=1e9});const dr=P.bqDr,none=knives.length===0,ke=K.e;
  window.dispatchEvent(new MouseEvent('mouseup',{button:0,bubbles:true,cancelable:true}));let k0=null;
  run(.6,()=>{z.y=G-150;z.vy=0;z.s='stagger';z.tm=1e9;if(!k0&&knives.length)k0={d:knives[0].d,lk:knives[0].lk,an:Math.atan2(knives[0].vy,knives[0].vx)}});
  rec('mouse aim: holding the left button draws, letting go shoots a full-draw shot at the pointer, no lock',sgAim()&&ke&&dr>=.8&&none&&k0&&near(k0.d,11.8125,1e-6)&&!k0.lk&&k0.an<-.3&&z.hp<1e6&&P.lock==null,{aim:sgAim(),ke,dr,none,k0,hp:z.hp});
  sgSet('ctl','keys');sgMode();keys()}
 /* ---- taking up the bow ---- */
 {stage([0,3]);rec('starts with the sword',P.w===0,{});press('2');rel('2');run(.02);tapE();run(.2);rec('switch to the bow: a shot can be made at once',P.w===3&&knives.length===2,{n:knives.length,w:P.w})}
 {stage([0,3]);press('2');rel('2');run(.02);const g1=P.bqGr>0;let t=.02,t0=0,t1=0;while(t<1){run(1/120);t+=1/120;if(P.bqGr>0){if(!t0)t0=t;t1=t}}rec('the old weapon goes home first, within 0.18 s, then the taking-up move of the bow runs 0.25 s and ends by itself',P.w===3&&!g1&&t0>.1&&t0<.18&&near(t1-t0,.25,.03)&&!(P.bqGr>0),{g1,t0,t1})}
 /* ---- saves ---- */
 {stage();const s=JSON.stringify(SAVE)+JSON.stringify(runSnap('b'));rec('nothing of the bow is saved (no bq field in SAVE or in the run checkpoint)',!/"bq/.test(s),{})}
 rec('the info text of the bow is the new one',/You have 5 arrows\. They are full again every 2 s/.test(WP[3].info)&&WP[3].H.h===.8&&WP[3].H.t===1.1,{});
 {let ok=true;try{sfx('bq_nothing_like_this',{x:1});SN.live&&snPlay('bq_nothing',{},false)}catch(e){ok=false}rec('an unknown sound name is silent and harmless',ok,{})}
 }
}catch(e){rec('threw',false,String(e&&e.stack||e))}
finish()})();
