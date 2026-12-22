/* The Velvet Waltz (a vampire with Carmine's rapier steps behind the nearest foe for every third thrust) in mouse-aim mode. The pointer used to
   turn the hero back the very next tick, so with the pointer on the far side the thrust went into the air behind him. Asked for ("do what btw
   said"): the swing after the step is a step swing; while it lasts, mouse aim leaves the facing alone. The hold ends when the swing ends, or when
   the pointer comes over to the foe's side; after that the hero follows the pointer again. A walk key held away from the foe turned him the same
   way (with either aim), so it is held too; and the camera, which scrolls after the step, must not end the hold. The daggers' Shadow Step strikes in the same tick
   as its step (inside a skill the pointer does not turn the hero), so it hits with the pointer on the far side as it is.
   Since 2026-12-22 every light attack of the rapier goes to the nearest foe and keeps its direction (rapier-lock.js), so the pointer coming over in the
   middle of the swing turns nobody any more, an ordinary thrust goes to the foe too, and the hero faces the pointer again RPL.t s after the swing. */
(function(){const out={steps:[],data:{}};const rec=(n,ok,info)=>out.steps.push({name:n,ok:!!ok,info:ok?undefined:info});
function finish(){out.errors=window.__errs;const p=document.createElement('pre');p.id='__t';p.textContent='B64['+btoa(unescape(encodeURIComponent(JSON.stringify(out))))+']';document.body.appendChild(p)}
try{window.__noCamp=1;const DT=1/120;localStorage.clear();readSave(1);cleanSave();SAVE.wf[4]=1;SAVE.wf[5]=1;SAVE.race='vampire';save();startPlay();cut=null;enemies=[];
 const keys=()=>{for(const k in D)D[k]=0;for(const k in K)K[k]=0};
 let z=null,zx=0;const hold=()=>{if(z){z.x=zx;z.vx=0;z.s='stagger';z.tm=1e9}P.st=P.ms};
 const run=(s,f)=>{let t=0;while(t<s){hold();if(f)f();step(DT);t+=DT}};
 const mouseMode=on=>{sgSet('ctl',on?'mouse':'keys');SG.fine=true;sgMode()};
 /* the pointer at world x wx, at chest height (the camera only moves when a frame is drawn, so it stays put while the test steps) */
 const ptr=wx=>{const r=cv.getBoundingClientRect();cv.dispatchEvent(new MouseEvent('mousemove',{clientX:r.left+(wx-cam)*r.width/800,clientY:r.top+(P.y-30-camY)*r.height/450,bubbles:true}))};
 const click=()=>{const r=cv.getBoundingClientRect(),o={button:0,bubbles:true,cancelable:true,clientX:r.left+(SG.px)*r.width/800,clientY:r.top+SG.py*r.height/450};
  cv.dispatchEvent(new MouseEvent('mousedown',o));step(DT);window.dispatchEvent(new MouseEvent('mouseup',o))};
 /* the hero (rapier, or w) at 300 facing right, a still foe 120 px ahead that cannot die, the next light attack the third thrust */
 const setup=(w,mouse,third,hx)=>{keys();enemies=[];knives=[];P.w=w;stats();P.x=hx||300;P.y=G;P.on=true;P.vy=0;P.f=1;P.act='';P.sk0='';P.dash=0;P.stun=0;P.blk=0;
  P.cds[w]=0;P.hurt=0;P.lat=0;P.cmb=third?1:2;mouseMode(mouse);cam=clamp(P.x-400,0,Math.max(0,WW-800));camY=0;
  zx=P.x+120;z=mk('zombie',zx,G,{tm:99});z.hp=z.mh=1e9;z.inv=0;enemies.push(z);hold()};
 /* one light attack: the facing in every tick of that swing, whether it stepped, the damage, and the facing after it */
 const swing=(during,byKey)=>{const h0=z.hp,x0=P.x;if(byKey){press('e');step(DT);rel('e')}else click();const aid=P.aid,fs=[],x1=P.x;let t=0;
  while(P.act==='L'&&P.aid===aid&&t<1){hold();if(during)during(t);fs.push(P.f);step(DT);t+=DT}
  run(.3);return{stepped:x1>zx,f0:fs[0],back:fs.length>2&&fs.every(v=>v===-1),fs:fs.join(' '),dmg:Math.round(h0-z.hp),fAfter:P.f,x0,x1:Math.round(x1),t:+t.toFixed(3)}};
 P.w=5;stats();rec('a vampire with the rapier',P.vamp&&P.w===5,{v:P.vamp,w:P.w});

 /* 1. pointer on the far side: the step swing faces the foe all through and hits it; after the swing the hero turns to the pointer */
 setup(5,true,true);ptr(zx+260);step(DT);const a=swing();out.data.far=a;
 rec('mouse aim, pointer beyond the foe: the third thrust steps behind it and the hero faces it all through the swing',a.stepped&&a.back,a);
 rec('... and the thrust hits the foe it stepped behind',a.dmg>0,a);
 rec('... and once the swing is over the hero turns to the pointer again',a.fAfter===1,a);
 /* 1b. the same with the walk key held on towards the far side all through */
 setup(5,true,true);ptr(zx+260);press('d');step(DT);const a2=swing(()=>{K.d=1});rel('d');out.data.farWalk=a2;
 rec('mouse aim, pointer beyond the foe and the walk key held that way: the step swing still faces the foe and hits it',a2.stepped&&a2.back&&a2.dmg>0,a2);
 /* 1c. aiming at the foe itself while the camera scrolls after the step (in play it covers 8/60 of the way each frame): the pointer's place in
    the world moves with the camera past the hero, but the player did not move it, so the hold stays and the thrust lands */
 {const hx=Math.min(900,WW-500);setup(5,true,true,hx);ptr(zx);step(DT);const c0=cam;
  const a3=swing(t=>{if(t>DT*1.5)cam=clamp(P.x-400,0,Math.max(0,WW-800))});a3.cam=[Math.round(c0),Math.round(cam)];a3.ptrNow=Math.round(SG.px+cam);out.data.camera=a3;
  rec('mouse aim at the foe itself, the camera scrolling after the step carries the pointer past the hero: the swing still faces the foe and hits',a3.stepped&&a3.cam[1]-a3.cam[0]>100&&a3.back&&a3.dmg>0,a3)}

 /* 2. the pointer comes over to the foe's side during the swing and goes back to the far side: the swing keeps its direction all the same (before the
    rapier's lock, the hero followed the pointer back) */
 setup(5,true,true);ptr(zx+260);step(DT);let fl=null;
 const b=swing(t=>{if(t<DT*1.5)ptr(zx-120);else if(t>DT*2.5&&t<DT*3.5)ptr(zx+260);else if(t>DT*4.5&&fl===null)fl=P.f});out.data.across=Object.assign({fLater:fl},b);
 rec('pointer moved over to the foe\'s side and back during the step swing: it still faces the foe and hits it',b.stepped&&fl===-1&&b.back&&b.dmg>0,out.data.across);

 /* 3. an ordinary thrust (not a step), the pointer behind the hero, goes to the foe ahead as well; and the hold never outlives its swing by more than RPL.t */
 setup(5,true,false);ptr(P.x-200);step(DT);const c=swing();out.data.plain=c;
 rec('an ordinary thrust with the pointer behind: no step, it goes to the foe ahead and hits it; then the hero turns to the pointer',!c.stepped&&c.f0===1&&c.dmg>0&&c.fAfter===-1,c);
 setup(5,true,true);ptr(zx+260);step(DT);swing();P.lat=9;enemies=[];z=null;ptr(P.x+150);
 {const f0=P.f;click();const f1=P.f;while(P.act)step(DT);out.data.next={f0,f1};rec('the hold does not outlive its swing: with the foe gone, the next thrust goes to the pointer',f1===1,out.data.next)}

 /* 4. keyboard aim: the step swing faces the foe and hits, as before */
 setup(5,false,true);P.f=1;const e=swing(null,true);out.data.keys=e;
 setup(5,false,true);P.f=1;press('d');const e2=swing(()=>{K.d=1},true);rel('d');out.data.keysWalk=e2;
 rec('keyboard aim with the walk key held on, away from the foe after the step: the swing still faces the foe and hits it',e2.stepped&&e2.back&&e2.dmg>0,e2);
 rec('keyboard aim: the step swing faces the foe it stepped behind and hits it',e.stepped&&e.dmg>0&&e.back,e);

 /* 5. the daggers' Shadow Step with the pointer on the far side: the step and its blow come in the same tick, so it hits */
 setup(4,true,false);ptr(zx+260);step(DT);{const h0=z.hp;press('g');step(DT);rel('g');run(.6);const f={stepped:P.x>zx,dmg:Math.round(h0-z.hp)};out.data.shadow=f;
  rec('mouse aim, pointer beyond the foe: Shadow Step steps behind it and its blow lands',f.stepped&&f.dmg>0,f)}
 rec('no error',!(window.__errs||[]).length,(window.__errs||[]).slice(0,3));
}catch(e){rec('threw',false,String(e&&e.stack||e))}finish()})();
