/* bare fists (the owner, 2026-12-25: "can you cahnge the fist animation. the fist is way to big however you can make it detailed"): the hero's own wrapped hand at the end of his own arm (bfHand), and the
   great fists of the finishers drawn as the same hand (the ghost fists of the mini bosses' finisher, the fist of water of the sea finisher: bfWater).
   Real keys and the whole frame loop; every fist the screen draws is caught on its way to the canvas (where on the screen, how large there), so its size is the size the player sees, whatever the camera does.
   The hero is about 60 px tall. The build before (live140) has no bfHand: it fails the first check and every check that a fist is drawn */
(function(){const out={steps:[],data:{}};const rec=(n,ok,info)=>out.steps.push({name:n,ok:!!ok,info:ok?undefined:info});
function finish(){window.__noCamp=1;out.errors=(window.__errs||[]).concat(typeof scErr==='string'&&scErr?['scene: '+scErr]:[]);const p=document.createElement('pre');p.id='__t';p.textContent='B64['+btoa(unescape(encodeURIComponent(JSON.stringify(out))))+']';document.body.appendChild(p)}
try{window.requestAnimationFrame=()=>0;window.__noFast=1;window.__noCamp=1;const DT=1/120,r2=v=>Math.round(v*100)/100;
 const NEW=typeof bfHand==='function'&&typeof bfAt==='function'&&typeof bfWater==='function';
 rec('this build has the new fists (bfHand, bfAt, bfWater)',NEW,'none: the build before the update');
 const keys=()=>{for(const k in D)D[k]=0;for(const k in K)K[k]=0};
 const kev=(t,k)=>document.body.dispatchEvent(new KeyboardEvent(t,{key:k,bubbles:true,cancelable:true}));
 let ts=1e6;const frames=(sec,each)=>{let t=0;while(t<sec-1e-9){if(each&&each(t)===true)break;ts+=1000/60;frame(ts);t+=1/60}};
 /* every fist on its way to the canvas: sx, sy where on the 800 x 450 screen, s its half height there, mk whose make */
 let C=[];if(NEW){const BF=bfHand;window.bfHand=function(x,y,a,s,sk,fl,o){const m=g.getTransform(),k=cv.width/W;C.push({sx:(m.a*x+m.c*y+m.e)/k,sy:(m.b*x+m.d*y+m.f)/k,s:s*Math.hypot(m.a,m.b)/k,mk:!o?'own':o.z?'water':o.nt?'ghost':'other'});return BF.apply(this,arguments)}}
 const IM=impact;let IC=[];window.impact=function(x,y){IC.push([x,y]);return IM.apply(this,arguments)};
 const shot=()=>{C=[];draw();return C.slice()};
 const field=(w,fists)=>{localStorage.clear();readSave(1);cleanSave();readRun(1);for(const k of [1,2,3,4,5,6,7])SAVE.wf[k]=1;SAVE.wl=[w,w?0:1];SAVE.dsel=0;save();keys();scErr='';startPlay();cut=null;fade=0;
  setupStage(5,{s:5,kind:'normal',goal:'clear',th:'meadow',name:'Test',haz:'',chest:false,forge:false});cut=null;fade=0;gs.ev=null;enemies=[];zones=[];eshots=[];chests=[];drops=[];PL=[];P.w=w;stats();P.dg=fists?0:2;P.x=400;P.y=G;P.on=true;P.vy=0;P.f=1;cam=0;P.hp=P.mh;
  const o=mk('skeleton',452,G,{});o.hp=o.mh=1e6;o.tm=99;enemies.push(o);return o};
 const hold=o=>{o.tm=99;o.s='idle';o.x=452;o.hp=o.mh;P.dg=0;P.dgt=0;P.st=P.ms;P.hp=P.mh;P.x=400};
 /* ---- 1. standing with bare hands ---- */
 {const o=field(4,1);frames(.3,()=>hold(o));hold(o);const c=shot(),hx=P.x-cam,hy=P.y-camY;out.data.idle=c.map(q=>[r2(q.sx-hx),r2(q.sy-hy),r2(q.s)]);
  rec('standing with both daggers thrown: his two fists are drawn, each between 2.5 and 4.5 px half height (a hand on a hero 60 px tall, not a boulder), both at his body (within 25 px of his middle, between his knees and his head)',c.length===2&&c.every(q=>q.mk==='own'&&q.s>=2.5&&q.s<=4.5&&Math.abs(q.sx-hx)<=25&&q.sy<hy-12&&q.sy>hy-60),out.data.idle);
  /* ---- 2. a light and a heavy punch, with the real keys ---- */
  for(const [key,nm,lim] of [['e','light',5],['r','heavy',6]]){frames(.5,()=>hold(o));IC=[];kev('keydown',key);const L=[];let n=0,act=0;
   frames(1.4,t=>{hold(o);if(t>.05)kev('keyup',key);if(P.act){act++;const c=shot();L.push(c)}else if(act)return true});kev('keyup',key);
   const all=L.flat(),big=Math.max(0,...all.map(q=>q.s)),small=Math.min(99,...all.map(q=>q.s)),reach=Math.max(0,...all.map(q=>q.sx-hx)),two=L.filter(c=>c.length===2).length;out.data[nm]={frames:L.length,two,big:r2(big),small:r2(small),reach:r2(reach),hits:IC.length};
   rec('a '+nm+' punch ('+L.length+' frames): his two own fists in every frame; the one that strikes grows a little (largest '+r2(big)+' px half height, at most '+lim+' and at most 1.5 times the resting one), and it stays on his arm: it reaches '+r2(reach)+' px ahead of him (between 18 and 48), never farther',L.length>=6&&two===L.length&&all.every(q=>q.mk==='own')&&big<=lim&&big<=small*1.5&&big>small&&reach>=18&&reach<=48,out.data[nm]);
   rec('the '+nm+' punch lands on the enemy 52 px away ('+IC.length+' mark), and the mark of the blow is on the side of him that is turned to the hero, at the height of the knuckles',IC.length>=1&&IC.every(p=>p[0]<452+1&&p[0]>452-20&&p[1]<P.y-20&&p[1]>P.y-56),IC.map(p=>[r2(p[0]-452),r2(p[1]-P.y)]))}
  /* the mark of a blow, 30 punches by the rules: always on his side */
  IC=[];P.act='L';P.fst=true;for(let i=0;i<30;i++)dmg(o,1,'#ffffff',false);P.act='';const mx=IC.map(p=>p[0]-452);
  rec('30 fist blows: every mark lies between the hero and the enemy\'s middle (3 to 15 px on his side)',IC.length===30&&mx.every(x=>x<=-2.9&&x>=-15.1),{min:Math.min(...mx),max:Math.max(...mx)});
  P.fst=false;IC=[];for(let i=0;i<30;i++)dmg(o,1,'#ffffff',false);const m2=IC.map(p=>p[0]-452);
  rec('a blow that is no punch keeps its mark round the enemy\'s middle (30 blows: both sides, within 6 px)',m2.every(x=>Math.abs(x)<=6.01)&&m2.some(x=>x>0)&&m2.some(x=>x<0),{min:Math.min(...m2),max:Math.max(...m2)})}
 /* ---- 3. no bare fists where a weapon is in the hand ---- */
 {const o=field(4,0);frames(.3,()=>{o.tm=99});const a=shot().length;const o2=field(0,0);frames(.3,()=>{o2.tm=99});const b=shot().length;
  rec('with the daggers in his hands, and with the sword, no bare fist is drawn',NEW&&a===0&&b===0,{daggers:a,sword:b})}
 /* ---- 4. the mini bosses' finisher with bare fists: the ghost fists are the same hand, and none fills the screen ---- */
 {localStorage.clear();readSave(1);cleanSave();readRun(1);SAVE.wf[4]=1;SAVE.wl=[4,0];SAVE.dsel=0;save();keys();startPlay();cut=null;const s=+Object.keys(MINI).find(k=>MINI[k]==='warlord');setupStage(s);cut=null;gs.ev=null;const m=enemies.find(e=>e.mini);
  m.x=500;m.y=G;m.s='idle';m.tm=9;m.inv=0;m.guard=0;eshots=[];zones=[];P.x=440;P.y=G;P.on=true;P.vy=0;P.f=1;P.w=4;stats();P.dg=0;m.hp=1;window.__noCamp=0;hurtFoe(m,999,'H');const had=!!(SCN&&SCN.k==='fin');
  const mxs={own:0,ghost:0,water:0,other:0};let n=0,t=0,fr=0;while(SCN&&t<12){step(DT);t+=DT;if(++fr%3===0){T+=DT*3;for(const q of shot()){n++;mxs[q.mk]=Math.max(mxs[q.mk],q.s)}}}window.__noCamp=1;out.data.finisher={had,t:r2(t),n,mxs};
  rec('the fist finisher on Gorrak plays ('+r2(t)+' s): its ghost fists are drawn as the same wrapped hand ('+n+' fists drawn in all), the largest '+r2(mxs.ghost)+' px half height on the screen (at most 20: none fills the screen), his own at most 9 even when the camera is close',had&&m.dead&&n>20&&mxs.ghost>4&&mxs.ghost<=20&&mxs.own>0&&mxs.own<=9&&!scErr,out.data.finisher)}
 /* ---- 5. the fist of water of the sea finisher: one hand of the size asked for, then it bursts ---- */
 if(NEW){const W5=['#0a2a3a','#1a5a7a','#2a8ab0','#6ac8e0','#d8f4ff'];let fills=0;const f0=g.fill;g.fill=function(){fills++;return f0.apply(this,arguments)};
  try{C=[];g.save();bfWater(400,200,49,W5,1,0);g.restore();const a=C.slice(),fa=fills;C=[];fills=0;g.save();bfWater(400,200,49,W5,1,.4);g.restore();const b=C.length,fb=fills;C=[];fills=0;g.save();bfWater(400,200,49,W5,1,1);g.restore();const c=C.length,fc=fills;
   rec('the fist of water: before it strikes, one hand of the water make, 49 units in half height (about the height of a hero in all; it used to come down as tall as the beast); struck, no hand but a crown of water; at the end nothing at all',a.length===1&&a[0].mk==='water'&&Math.abs(a[0].s*(cv.width/W)/Math.hypot(g.getTransform().a,g.getTransform().b)-49)<.5&&fa>3&&b===0&&fb>=3&&c===0&&fc===0,{a,fa,b,fb,c,fc})}finally{g.fill=f0}}
 rec('no error in the page or in a scene',!(window.__errs||[]).length&&!(typeof scErr==='string'&&scErr),(window.__errs||[]).slice(0,3));
}catch(e){rec('THE TEST THREW',false,String(e&&e.stack||e).slice(0,900))}
finish()})();
