/* The owner, 2026-12-22: "Lock on to an enemy: light attacks go to the nearest enemy, even if the pointer is a bit off. Lock the direction: once a light
   attack starts, moving the mouse no longer turns it. do that for the rapier light atks" (rp: rpAim, rpHold, rpHit, rpAng, rpDraw).
   With real mouse events on the canvas, as a player makes them. Checked: a foe on the other side of the pointer is attacked and hit; the pointer still
   picks between foes on both sides when it is clearly on one of them, and the nearest is taken when it is not; the pointer (or a walk key) moved over
   during the attack turns nobody, and between two attacks of a chain neither; when the chain is over the hero faces the pointer again; a foe above the
   old reach is hit, and the blade leans to it; with nobody near, the attack goes to the pointer; the heavy attack and the other weapons are as they were.
   On a build without it the same steps run, so they can be compared */
(function(){const out={steps:[],data:{}};const rec=(n,ok,info)=>out.steps.push({name:n,ok:!!ok,info:ok?undefined:info});
function finish(){out.errors=window.__errs;const p=document.createElement('pre');p.id='__t';p.textContent='B64['+btoa(unescape(encodeURIComponent(JSON.stringify(out))))+']';document.body.appendChild(p)}
try{window.__noCamp=1;window.__noFast=1;window.requestAnimationFrame=()=>0;const DT=1/120;localStorage.clear();readSave(1);cleanSave();for(const w of [1,2,4,5,6])SAVE.wf[w]=1;SAVE.race='human';SAVE.she='';save();startPlay();cut=null;enemies=[];
 const keys=()=>{for(const k in D)D[k]=0;for(const k in K)K[k]=0};let F=[];
 const still=()=>{for(const q of F){q.o.x=q.x;q.o.y=q.y;q.o.vx=q.o.vy=0;q.o.s='stagger';q.o.tm=1e9;q.o.inv=0}P.st=P.ms;P.hp=P.mh;P.hurt=0;eshots=[];zones=[]};
 const mouse=on=>{sgSet('ctl',on?'mouse':'keys');SG.fine=true;sgMode()};
 const ptr=(dx,dy)=>{const r=cv.getBoundingClientRect(),x=P.x+dx-cam,y=P.y-30+(dy||0)-camY;cv.dispatchEvent(new MouseEvent('mousemove',{clientX:r.left+x*r.width/800,clientY:r.top+y*r.height/450,bubbles:true}))};
 const btn=(b,ty)=>{const r=cv.getBoundingClientRect();(ty==='mouseup'?window:cv).dispatchEvent(new MouseEvent(ty,{button:b,bubbles:true,cancelable:true,clientX:r.left+SG.px*r.width/800,clientY:r.top+SG.py*r.height/450}))};
 const tick=()=>{still();step(DT)};
 /* the hero with weapon w at 700, facing f; foes at [dx, dy above the floor] */
 const setup=(w,on,fs,f)=>{keys();setupStage(5,{s:5,kind:'normal',goal:'clear',th:'meadow',name:'T',haz:'',chest:false,forge:false});cut=null;SCN=null;gs.ev=null;PL=[];enemies=[];knives=[];timers=[];fade=0;P.w=w;stats();P.x=700;P.y=G;P.on=true;P.vy=0;P.f=f||1;
  P.act='';P.sk0='';P.dash=0;P.stun=0;P.blk=0;P.hurt=0;P.lat=9;P.cmb=0;P.rl=null;mouse(on);cam=clamp(P.x-400,0,Math.max(0,WW-800));camY=0;
  F=fs.map(([dx,up,t])=>{const o=mk(t||'zombie',P.x+dx,G-(up||0),{tm:99});o.hp=o.mh=1e9;enemies.push(o);return{o,x:o.x,y:o.y}});still()};
 /* one attack with button b (0 light, 2 heavy) or key k: the facing in every tick of it, what each foe lost, the facing right after */
 const atk=(b,during,k)=>{const h=F.map(q=>q.o.hp),fs=[];if(k){D[k]=.15}else btn(b,'mousedown');tick();if(!k)btn(b,'mouseup');const aid=P.aid,a=P.act;let t=0,ang=0;
  while(P.act===a&&a&&P.aid===aid&&t<1.5){fs.push(P.f);if(during)during(t);if(!P.did&&P.e>.03&&P.rlz)ang=P.rlz;tick();t+=DT}
  return{act:a,n:fs.length,f0:fs[0],same:fs.length>3&&fs.every(v=>v===fs[0]),dmg:F.map((q,i)=>Math.round(h[i]-q.o.hp)),after:P.f,ang:+ang.toFixed(2),fs:fs.join('')}};
 const D1=out.data,wait=s=>{for(let t=0;t<s;t+=DT)tick()};

 setup(5,true,[[-70]]);ptr(40);tick();D1.off=atk(0);rec('1. a foe 70 px to the left, the pointer a bit to the right: the light attack goes to the foe and hits it',D1.off.f0===-1&&D1.off.same&&D1.off.dmg[0]>0,D1.off);
 setup(5,true,[[-70]]);ptr(260);tick();D1.far=atk(0);rec('2. the pointer far to the right, nobody there: the attack still goes to the foe on the left',D1.far.f0===-1&&D1.far.dmg[0]>0,D1.far);
 setup(5,true,[[-60],[90]]);ptr(200);tick();D1.pick=atk(0);rec('3. foes on both sides, the pointer clearly on the right: the one there is attacked, though the other is nearer',D1.pick.f0===1&&D1.pick.dmg[1]>0&&D1.pick.dmg[0]===0,D1.pick);
 setup(5,true,[[-60],[90]]);ptr(30);tick();D1.near=atk(0);rec('4. foes on both sides, the pointer close to the hero: the nearest is attacked',D1.near.f0===-1&&D1.near.dmg[0]>0&&D1.near.dmg[1]===0,D1.near);
 setup(5,true,[[90]]);ptr(200);tick();D1.turn=atk(0,t=>{if(t<DT*1.5)ptr(-250)});rec('5. the pointer thrown over to the other side as the attack begins: it does not turn, and hits',D1.turn.f0===1&&D1.turn.same&&D1.turn.dmg[0]>0,D1.turn);
 setup(5,true,[]);ptr(200);tick();D1.empty=atk(0,t=>{if(t<DT*1.5)ptr(-250)});rec('6. the same with nobody near: the attack keeps the direction it began with',D1.empty.f0===1&&D1.empty.same,D1.empty);
 wait(.4);rec('... and when it is over the hero turns to the pointer again',P.f===-1,{f:P.f});
 /* a chain with the button pressed again and again, the pointer on the wrong side: how often the hero turns */
 {setup(5,true,[[-80]]);ptr(240);tick();const h=F[0].o.hp;let n=0,turns=0,l=0,t=0;btn(0,'mousedown');tick();btn(0,'mouseup');l=P.f;let a=P.aid;n=1;while(n<7&&t<4){if(!P.act&&P.lat>.06){btn(0,'mousedown');tick();btn(0,'mouseup')}else tick();t+=DT;if(P.aid!==a){a=P.aid;n++}if(P.f!==l){turns++;l=P.f}}
  D1.chain={n,turns,f:P.f,hits:Math.round(h-F[0].o.hp)};rec('7. six light attacks in a row, the pointer on the wrong side all the time: the hero never turns between them',n===7&&turns===0&&P.f===-1,D1.chain);
  wait(.6);rec('... and half a second later the hero faces the pointer',P.f===1,{f:P.f})}
 setup(5,true,[[60,86]]);F[0].o.t='zombie';ptr(200);tick();D1.high=atk(0);rec('8. a foe standing 86 px higher, within the blade\'s length: the thrust leans up to it and hits it',D1.high.dmg[0]>0&&D1.high.ang<-.4,D1.high);
 setup(5,true,[[60,190]]);ptr(200);tick();D1.high2=atk(0);rec('... one 190 px higher is out of reach, as before',D1.high2.dmg[0]===0,D1.high2);
 setup(5,false,[[90]]);K.a=1;P.f=1;tick();D1.keys=atk(0,()=>{K.a=1},'e');K.a=0;rec('9. without mouse aim, the walk key held away from the foe: the light attack goes to the foe, and does not turn',D1.keys.f0===1&&D1.keys.same&&D1.keys.dmg[0]>0,D1.keys);
 setup(5,true,[[-70]]);ptr(200);tick();D1.heavy=atk(2);rec('10. the heavy attack goes to the pointer, as before',D1.heavy.act==='H'&&D1.heavy.f0===1&&D1.heavy.dmg[0]===0,D1.heavy);
 for(const [w,n] of [[0,'sword'],[1,'spear'],[2,'axe'],[4,'daggers'],[6,'trident']]){setup(w,true,[[-50]]);ptr(200);tick();const r=D1[n]=atk(0,t=>{if(t<DT*1.5)ptr(-250)});rec('11. the '+n+': its light attack goes to the pointer and follows it, as before',r.f0===1&&r.after===-1,r)}
 /* the target gone in the middle of the attack, drawing on: no error; and what is drawn while a chain runs is drawn with the mark */
 {setup(5,true,[[-70]]);ptr(100);tick();let err='';try{btn(0,'mousedown');tick();btn(0,'mouseup');draw();F=[];enemies=[];for(let i=0;i<60;i++){tick();draw()}}catch(e){err=String(e&&e.stack||e)}rec('12. the target gone in the middle of the attack: no error',!err,{err})}
 rec('no error',!(window.__errs&&window.__errs.length),window.__errs);
}catch(e){rec('threw',false,String(e&&e.stack||e))}finish()})();
