/* air: lock-on by height (bow and the aerial shield throw), throws that bounce off ledges */
/* The bow was reworked after this test was written: it has a quiver and a light shot leaves when the key is let go.
   So every shot here fills the quiver and taps the key (press, 0.03 s, let go) instead of holding it. */
(function(){
const out={steps:[],data:{}};const rec=(name,ok,info)=>out.steps.push({name,ok:!!ok,info:ok?undefined:info});
function finish(){out.errors=window.__errs;const p=document.createElement('pre');p.id='__t';p.textContent='B64['+btoa(unescape(encodeURIComponent(JSON.stringify(out))))+']';document.body.appendChild(p)}
try{
 window.__noCamp=1;const DT=window.__dt||1/120;
 const keys=()=>{for(const k in D)D[k]=0;for(const k in K)K[k]=0};
 const snd=[];const S0=sfx;window.sfx=function(n,o){snd.push(n);return S0(n,o)};
 const led=(x,y,w)=>({x,y,w,dead:0,warn:0,x0:x});
 let held=[];
 const foe=(t,x,y)=>{const e=mk(t,x,y,{tm:99});e.hp=e.mh=1e6;enemies.push(e);held.push([e,x,y]);return e};
 const lost=e=>+((1e6-e.hp)/P.mul).toFixed(2);
 function setup(w,o){o=o||{};localStorage.clear();readSave(1);cleanSave();readRun(1);SAVE.dsel=0;DIFF=0;SAVE.shs={thr:o.L||1};SAVE.she='thr';SAVE.wf={1:1,2:1,3:1,4:1,5:1,6:1};SAVE.wl=[w];save();startPlay();cut=null;
  setupStage(7,{s:7,kind:'normal',goal:'clear',th:'meadow',name:'Test',haz:'',chest:false,forge:false});cut=null;gs.ev=null;enemies=[];zones=[];eshots=[];chests=[];PL=o.PL||[];keys();held=[];
  P.w=w;P.bo={};stats();P.crit=0;P.x=400;P.y=o.gr?G:G-150;P.on=!!o.gr;P.vy=0;P.f=1;P.hp=P.mh;P.st=P.ms;P.shcd=0;P.lock=null;snd.length=0;SG.aim=false}
 /* foes stand still, the hero hangs in the air (hang=1) */
 let hang=1,hy=G-150;
 const run=(sec,each)=>{let t=0;while(t<sec){P.hp=P.mh;P.stun=0;P.hurt=1;for(const h of held){if(!h[0].dead){h[0].x=h[1];h[0].y=h[2];h[0].vy=0}}if(hang){P.y=hy;P.vy=0;P.on=false;P.x=400}if(each&&each(t)===true)break;step(DT);t+=DT}return t};

 /* ---- the order ---- */
 setup(3);hang=1;let z=foe('zombie',480,G),bat=foe('bat',640,G-60);run(.05);
 rec('bow in the air: a flying foe is locked before a nearer foe on the ground',P.lock===bat,{t:P.lock&&P.lock.t});
 setup(3,{PL:[led(560,G-110,120)]});z=foe('zombie',470,G);let zh=foe('zombie',620,G-110);run(.05);
 rec('bow in the air: of two foes on foot the higher one is locked, though it is farther',P.lock===zh,{x:P.lock&&P.lock.x});
 setup(3);z=foe('zombie',300,G);let z2=foe('zombie',560,G);run(.05);
 rec('bow in the air: on the same floor the nearer one',P.lock===z,{x:P.lock&&P.lock.x});
 setup(3);bat=foe('bat',600,G-60);let bat2=foe('bat',500,G-200);z=foe('zombie',450,G);run(.05);const first=P.lock;
 press('v');run(.02);rel('v');const second=P.lock;run(.3);const kept=P.lock;press('v');run(.02);rel('v');const third=P.lock;press('v');run(.02);rel('v');
 rec('bow: the higher of two flyers first; V goes on by hand through the list, and the hand pick is kept',first===bat2&&second===bat&&kept===bat&&third===z&&P.lock===bat2,{a:first&&first.x,b:second&&second.x,c:third&&third.x});
 setup(3,{gr:1});hang=0;z=foe('zombie',480,G);bat=foe('bat',640,G-60);run(.05);
 rec('bow on the floor: no lock (as before), arrows fly straight',P.lock===null,{t:P.lock&&P.lock.t});
 P.bqN=9;press('e');run(.03);rel('e');run(.6);rel('e');rec('bow on the floor: the arrow is not locked and flew level',lost(z)>0&&lost(bat)===0,{z:lost(z),bat:lost(bat)});
 /* dzLock: mouse aim = no lock at all */
 setup(3);hang=1;bat=foe('bat',640,G-60);SG.aim=true;const aimOn=sgAim();run(.05);
 rec('mouse aim: dzLock() is false and the bow locks nothing',aimOn&&dzLock()===false&&P.lock===null,{aimOn,l:dzLock()});SG.aim=false;
 rec('keys: dzLock() is true',dzLock()===true,{});
 {const L0=dzLock;setup(3);bat=foe('bat',640,G-60);window.dzLock=()=>false;run(.05);const a=P.lock;setup(0);bat=foe('bat',560,G-100);P.shcd=0;press('x');step(DT);rel('x');const s=P.shOut;window.dzLock=L0;
  rec('dzLock() false turns every lock off: bow and aerial shield',a===null&&s&&!s.tg&&!s.dz&&s.vy===0,{a:!!a,tg:s&&!!s.tg})}

 /* ---- locked arrows and ledges ---- */
 setup(3,{PL:[led(470,G-100,90)]});hang=1;z=foe('zombie',620,G);run(.05);let ks=new Set(),mb=0,dmgA=0;P.bqN=9;press('e');run(.03);rel('e');
 run(1.5,()=>{knives.forEach(k=>{if(k.ar){ks.add(k);mb=Math.max(mb,k.dzb|0);dmgA=k.d}});if(ks.size)rel('e');if(ks.size&&!knives.length)return true});rel('e');
 const nA=ks.size,ric=snd.filter(n=>n==='dz_arrow_ricochet').length;
 rec('a locked arrow does not pass a ledge: it bounces and still reaches the locked foe',P.lock===z&&mb>=1&&mb<=2&&lost(z)>0,{mb,lost:lost(z),nA});
 rec('the arrow\'s damage is the one written on the arrow',Math.abs(lost(z)%dmgA)<.02||Math.abs(lost(z)%dmgA-dmgA)<.02,{lost:lost(z),d:dmgA,nA});
 /* same shot on the base's rule: without a lock the arrow is not stopped by ledges */
 setup(3,{gr:1,PL:[led(470,G-45,90)]});hang=0;z=foe('zombie',620,G);run(.05);P.bqN=9;press('e');run(.03);rel('e');run(.7);rel('e');
 rec('an arrow that is not locked (shot from the floor) passes ledges as before',P.lock===null&&lost(z)>0&&!snd.includes('dz_arrow_ricochet'),{lost:lost(z)});
 /* a foe walled in: at most two bounces, the third ledge breaks the arrow */
 const box=()=>{const l=[led(540,G-92,130)];for(let i=0;i<5;i++){l.push(led(540,G-18*(i+1),14),led(656,G-18*(i+1),14))}return l};
 setup(3,{PL:box()});hang=1;z=foe('zombie',605,G);run(.05);ks=new Set();mb=0;press('r');   /* heavy: one piercing arrow... R in the air is the Sky Shot, so use E */
 rel('r');P.sk0='';P.acd=3;P.bqN=9;press('e');run(.03);rel('e');run(2,()=>{knives.forEach(k=>{if(k.ar&&!k.sky){ks.add(k);mb=Math.max(mb,k.dzb|0)}});if(ks.size)rel('e');if(ks.size&&!knives.length)return true});rel('e');
 rec('a walled-in foe: a locked arrow bounces at most twice, then breaks',ks.size>0&&mb===2&&lost(z)===0&&knives.length===0&&snd.includes('dz_arrow_break'),{n:ks.size,mb,lost:lost(z),kn:knives.length});
 /* piercing kept after a bounce: a heavy arrow made by hand as strike() makes it */
 setup(3,{PL:[led(470,G-100,90)]});hang=1;z=foe('zombie',620,G);z2=foe('zombie',634,G);run(.05);
 {const t=z,an=Math.atan2(cy(t)-(P.y-35),t.x-P.x),sp=WP[3].H.sp,k={x:P.x+18,y:P.y-35,vx:Math.cos(an)*sp,vy:Math.sin(an)*sp,a:0,d:7,ar:1,pierce:true,k:'H',hit:[],lk:t,c:'#fff',tr:0};knives.push(k);let b=0;run(1.5,()=>{b=Math.max(b,k.dzb|0);return !knives.length});
  rec('a piercing arrow still pierces after a bounce, with its own damage',b>=1&&Math.abs(lost(z)-7)<.02&&Math.abs(lost(z2)-7)<.02,{b,z:lost(z),z2:lost(z2)})}
 /* Sky Shot and deflected sniper shots are not touched */
 {const k1={ar:1,lk:{},sky:1},k2={ar:1,lk:{},dfl:{}};const src=String(step);rec('Sky Shot and deflected shots do not take the bounce rule',/k\.ar&&k\.lk&&!k\.dfl&&!k\.sky&&!dzArrow/.test(src),{})}

 /* ---- the shield ---- */
 setup(0,{gr:1});hang=0;z=foe('zombie',700,G);bat=foe('bat',560,G-90);press('x');step(DT);rel('x');let s=P.shOut;
 rec('thrown from the floor: straight, no target, no bounce rule (as before)',s&&s.vy===0&&Math.abs(s.vx-620)<1&&s.tg===null&&!s.dz&&s.rng===340,{vx:s&&s.vx,vy:s&&s.vy,rng:s&&s.rng});
 setup(0,{gr:1,PL:[led(470,G-36,60)]});z=foe('zombie',600,G);press('x');step(DT);rel('x');run(1.5,()=>!P.shOut);
 rec('thrown from the floor it passes a ledge as before',lost(z)>0&&!snd.includes('dz_shield_ricochet'),{lost:lost(z)});
 setup(0);hang=1;z=foe('zombie',480,G);bat=foe('bat',600,G-200);press('x');step(DT);rel('x');s=P.shOut;
 rec('thrown in the air: it locks the flying foe first',s&&s.tg===bat&&s.dz===1&&snd.includes('dz_shield_lock'),{t:s&&s.tg&&s.tg.t});
 run(2,()=>!P.shOut);rec('the locked foe is hit for the shield\'s damage; the shield comes back',lost(bat)>=16-.02&&!P.shOut,{bat:lost(bat),z:lost(z)});
 setup(0,{PL:[led(560,G-110,120)]});z=foe('zombie',470,G);zh=foe('zombie',620,G-110);press('x');step(DT);rel('x');s=P.shOut;
 rec('thrown in the air: of two foes on foot the higher one',s&&s.tg===zh,{x:s&&s.tg&&s.tg.x});
 setup(0);z=foe('zombie',300,G);z2=foe('zombie',560,G);press('x');step(DT);rel('x');s=P.shOut;
 rec('thrown in the air: same floor, the nearer one, and the hero turns to it',s&&s.tg===z&&P.f===-1&&s.vx<=0,{x:s&&s.tg&&s.tg.x,f:P.f});
 setup(0);z=foe('zombie',1200,G);press('x');step(DT);rel('x');s=P.shOut;
 rec('thrown in the air with nobody in reach: straight as before',s&&!s.tg&&!s.dz&&s.vy===0&&s.vx===620&&s.rng===340,{});
 /* a ledge in the way */
 setup(0,{PL:[led(450,G-100,100)]});z=foe('zombie',620,G);press('x');step(DT);rel('x');s=P.shOut;let sb=0,ins=0;
 run(3,()=>{const q=P.shOut;if(!q)return true;if(!q.ret){sb=Math.max(sb,q.dzb|0);for(const p of PL)if(q.x>p.x&&q.x<p.x+p.w&&q.y>p.y+3&&q.y<p.y+15)ins++}});
 rec('a ledge in the way: the locked shield bounces off it (never inside it) and reaches the foe',sb>=1&&sb<=3&&ins===0&&lost(z)>=16-.02&&!P.shOut,{sb,ins,lost:lost(z)});
 /* walled-in foe: three bounces, then home */
 setup(0,{PL:box()});z=foe('zombie',605,G);const z3=foe('zombie',470,G-0);press('x');step(DT);rel('x');s=P.shOut;sb=0;let ret=0;const tgt=s&&s.tg;
 /* z3 stands under the hero's side: the higher-first rule ties, the nearer is z3, so aim the throw at the walled one by hand */
 if(s){s.tg=s.dzt=z;s.hit=[]}
 const hz3=lost(z3);run(4,()=>{const q=P.shOut;if(!q)return true;sb=Math.max(sb,q.dzb|0);if(q.ret)ret=1});
 rec('a walled-in foe: three bounces at most, then the shield flies back and is caught',sb===3&&ret===1&&!P.shOut&&lost(z)===0&&snd.filter(n=>n==='dz_shield_ricochet').length===4,{sb,ret,out:!!P.shOut,lost:lost(z),n:snd.filter(n=>n==='dz_shield_ricochet').length});
 /* the way back still hurts (60%) */
 setup(0,{PL:box()});z=foe('zombie',605,G);press('x');step(DT);rel('x');let put=0,z4=null;
 run(4,()=>{const q=P.shOut;if(!q)return true;if(q.ret&&!put){put=1;z4=foe('zombie',(q.x+P.x)/2,G);held[held.length-1][2]=(q.y+P.y-28)/2+18}});
 rec('coming back it still hurts a foe in its path for 60%',put&&z4&&Math.abs(lost(z4)-16*SHRET)<.02,{put,lost:z4&&lost(z4)});
 /* mouse aim: no lock, flies where the pointer is, passes ledges */
 setup(0,{PL:[led(450,G-230,100)]});bat=foe('bat',600,G-200);SG.aim=true;SG.pin=1;SG.px=600-cam;SG.py=(G-300)-camY;press('x');step(DT);rel('x');s=P.shOut;const v0=s&&[s.vx,s.vy,s.tg,s.dz];
 let pass=0;run(.4,()=>{const q=P.shOut;if(q&&!q.ret&&q.y<G-240)pass=1});SG.aim=false;SG.pin=0;
 rec('mouse aim: the aerial throw locks nothing, flies to the pointer and passes ledges',v0&&v0[2]===null&&!v0[3]&&v0[1]<-50&&v0[0]>50&&pass===1&&!snd.includes('dz_shield_ricochet'),{v0:v0&&[v0[0],v0[1],!!v0[2],v0[3]],pass});
 /* drawing with a locked shield out throws nothing */
 setup(0);bat=foe('bat',600,G-200);press('x');step(DT);rel('x');let derr='';try{draw();run(.1,()=>{draw()})}catch(e){derr=String(e)}
 rec('drawing the lock mark of the flying shield throws nothing',!derr&&P.shOut&&P.shOut.tg===bat,{derr});
}catch(e){rec('threw',false,String(e&&e.stack||e))}
finish()})();
