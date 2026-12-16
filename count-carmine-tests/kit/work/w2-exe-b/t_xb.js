/* w2-exe-b: the executions of the Archmage and the Necromancer. Each starts when the hero falls, ends by itself (4 to 5 s), is skipped at once by Enter and by
   noScene(), and leaves the game exactly as base.html does (mode 'lose', 0 health, the run over, the shot in flight back): the digests data.D are compared
   with the same test run on base.html. Also: no scene error, the boss drawn again by drawE afterwards and standing where last() puts him whether played
   or skipped, the hero's end pose, Second Wind and the Warded Helm still save the hero first, a hero killed in mid-air, blink placement near a wall.
   The screen is drawn every 4 ticks while a scene runs. */
(function(){
const out={steps:[],data:{}};const rec=(name,ok,info)=>out.steps.push({name,ok:!!ok,info:ok?undefined:info});
function finish(){out.errors=window.__errs;const p=document.createElement('pre');p.id='__t';p.textContent='B64['+btoa(unescape(encodeURIComponent(JSON.stringify(out))))+']';document.body.appendChild(p)}
try{
 window.requestAnimationFrame=()=>0;window.__noFast=1;
 const MINE=typeof EXE!=='undefined'&&!!EXE.archmage,DT=1/120,sc=()=>typeof SCN!=='undefined'&&!!SCN;
 const keys=()=>{for(const k in D)D[k]=0;for(const k in K)K[k]=0};
 const fresh=d=>{window.__noCamp=1;localStorage.clear();readSave(1);cleanSave();readRun(1);SAVE.dsel=d||0;DIFF=d||0;save();startPlay();cut=null};
 const MT=(window.__MT||'archmage,necro').split(',');
 const mini=(t,bx,px)=>{fresh(0);keys();const s=+Object.keys(MINI).find(k=>MINI[k]===t);setupStage(s);cut=null;gs.ev=null;const o=enemies.find(e=>e.mini);
  o.x=bx||640;o.y=G;o.s='idle';o.tm=9;P.x=px||400;P.y=G;P.on=true;P.vy=0;P.f=1;P.hurt=0;saveRun(true);return o};
 let draws=0;const tick=()=>{step(DT);if(sc()&&(++draws%4===0)){T+=DT*4;draw()}};
 const play=(m,tmax)=>{let t=0,dur=0,ended=0,rn=0;
  while(t<tmax){if(sc()){dur+=DT;if(RUN===null)rn=1;if(m==='enter'&&dur>.6&&dur<.6+DT*1.5)press('enter');if(m==='nos'&&dur>.6)window.__noCamp=1}
   tick();t+=DT;if(K.enter)rel('enter');if(!sc()&&!ended&&dur>0)ended=t;if(mode!=='play'&&!sc())break}
  window.__noCamp=1;return{dur,ended,rn}};
 const err=()=>typeof scErr==='undefined'?'':scErr;
 const dg=()=>({mode,hp:P.hp,run:RUN===null,taken:Math.round(ST.taken),kills:ST.kills,alive:enemies.filter(e=>!e.dead).length,
  ens:enemies.length,es:eshots.length,zn:zones.length,tm:timers.length,msg:msg.t,cleared,ch:chests.length,races:SAVE.races.length,wf:JSON.stringify(SAVE.wf),tier:SAVE.tier|0});
 const MODES=['off','end','enter','nos'],D0={},END={};
 for(const t of MT)for(const m of MODES){
  const o=mini(t);P.hp=1;eshots.push({x:P.x+300,y:G-40,vx:-10,vy:0,d:5,l:9});if(m!=='off')window.__noCamp=0;
  hurtP(30);const st0=sc(),k=sc()?SCN.c.t:'',runIn=RUN===null;
  rec(t+' '+m+': '+(m==='off'?'no scene when scenes are off':'an execution starts when the hero falls'),m==='off'?!st0:st0,{st0,mode});
  if(MINE&&m!=='off'){rec(t+' '+m+': it is the right execution, its own (not the fallback)',k===t&&SCN.d>4,{k,d:SCN&&SCN.d});rec(t+' '+m+': the run is over at once',runIn,{});
   rec(t+' '+m+': the boss is hidden from drawE while it runs (drawn by the scene)',o.inv===1,{inv:o.inv})}
  const r=play(m,8);D0[t+'/'+m]=dg();
  if(MINE&&m==='end')rec(t+': it ends by itself in 4.2 to 4.4 s',r.dur>=4.2&&r.dur<=4.4,r);
  if(m==='enter'||m==='nos')rec(t+' '+m+': skipped at once',r.dur<.75,r);
  rec(t+' '+m+': the hero is defeated (mode lose, 0 health)',mode==='lose'&&P.hp===0,{mode,hp:P.hp});
  rec(t+' '+m+': the foe shot in flight is still there',eshots.length===1,{n:eshots.length});
  rec(t+' '+m+': nothing left behind, no scene error',(typeof PZ==='undefined'||PZ===null)&&!sc()&&!err(),{err:err()});
  if(MINE&&m!=='off'){END[t+m]={x:o.x,f:o.f,s:o.s,inv:o.inv,kx:P.x,ko:JSON.stringify(P.scKO)};
   rec(t+' '+m+': the boss is drawn by drawE again, idle, not winding up',!o.inv&&o.s==='idle'&&!(o.af>0)&&o.px===o.x,{inv:o.inv,s:o.s,af:o.af});
   rec(t+' '+m+': the hero lies in the scene\'s end pose',!!P.scKO,{})}
 }
 if(MINE)for(const t of MT){const a=END[t+'end'],b=END[t+'enter'],c=END[t+'nos'];
  rec(t+': played out or skipped by Enter or noScene(), boss and hero end in the same place',a&&b&&c&&a.x===b.x&&a.x===c.x&&a.f===b.f&&a.f===c.f&&a.kx===b.kx&&a.kx===c.kx&&a.ko===b.ko&&a.ko===c.ko,{a,b,c})}
 /* placement: Velisca 180..320 from the hero stays put, too close or too far she blinks to 240 (round the hero when a wall is behind); Mortis 140..300 / 200 */
 if(MINE){const pl=(t,bx,px)=>{const o=mini(t,bx,px);window.__noCamp=0;P.hp=1;hurtP(30);play('end',8);return{bx:o.x,px:P.x,f:o.f,dd:Math.abs(o.x-px),side:Math.sign(o.x-px)}};
  let r=pl('archmage',640,400);rec('archmage 240 away: she does not move',r.bx===640,r);
  r=pl('archmage',470,400);rec('archmage 70 away: she blinks to 240 on her side',r.dd===240&&r.side===1,r);
  r=pl('archmage',100,200);rec('archmage near the left wall, hero to her left: she blinks round the hero',r.dd===240&&r.side===1&&r.f===-1,r);
  r=pl('necro',600,400);rec('necro 200 away: he does not blink; walks 45 away at the end',r.bx===645,r);
  r=pl('necro',1200,400);rec('necro 800 away: he blinks to 200, then walks 45 off',r.dd===245&&r.side===1,r);
  r=pl('necro',150,90);rec('necro too near the wall: blinks round the hero, keeps room for his walk',r.side===1&&r.bx>=40&&r.bx<=WW-40,r)}
 /* a hero killed in mid-air: the end pose is on the floor (floor rule) */
 for(const t of MT){const o=mini(t);P.y=G-90;P.on=false;window.__noCamp=0;P.hp=1;hurtP(30);const st0=sc();play('end',8);
  const ko=P.scKO;rec(t+': killed in mid-air, the scene still plays and the body ends on the floor',st0&&mode==='lose'&&!err()&&ko&&(t==='necro'?Math.abs(P.y+ko.y-G)<.01:Math.abs(P.y+ko.y-(G+20))<.01),{ko,py:P.y,err:err()});D0['air/'+t]=dg()}
 /* Second Wind and the Warded Helm save the hero first: no scene; the next killing blow plays it */
 for(const t of MT)for(const k of ['sw','helm']){const o=mini(t);window.__noCamp=0;if(k==='sw')P.sw=.3;else P.helm=1.5;P.hp=1;hurtP(30);
  rec(t+' '+k+': the hero is saved, no scene',P.hp>0&&mode==='play'&&!sc(),{hp:P.hp,mode,sc:sc()});
  P.hurt=0;P.hp=1;hurtP(30);rec(t+' '+k+': the next killing blow plays the execution',sc(),{});play('end',8);
  rec(t+' '+k+': and then the hero is defeated',mode==='lose',{mode});D0['ls/'+t+k]=dg()}
 /* real fights: the boss's own moves (wind-ups, the well, the cage, summoned dead, shots in flight) finish a hero pinned at 1 health */
 for(const t of MT)for(let n=0;n<3;n++){const o=mini(t,[640,300,900][n],[400,520,700][n]);window.__noCamp=0;P.hurt=0;let k=0;P.hp=1;
  while(mode==='play'&&!sc()&&k<120*40){step(DT);k++;if(P.hp>1)P.hp=1;if(n===2&&k%60===0){press('right');}}keys();
  const st0=sc(),ms=st0?SCN.c.t:'',os=o.s;play('end',8);
  rec(t+' real fight '+n+': the boss\'s own attack ends it with this execution, then the defeat, boss idle and drawn',st0&&ms===t&&mode==='lose'&&!err()&&!o.inv&&o.s==='idle',{st0,ms,mode,k,os,err:err(),inv:o.inv,s:o.s});window.__noCamp=1}
 /* the boss dies while the scene runs (it cannot in play; forced here): the scene ends at once, the defeat follows */
 {const o=mini(MT[0]);window.__noCamp=0;P.hp=1;hurtP(30);play('x',.5);o.dead=1;play('end',2);rec('the boss gone mid-scene: it ends at once, defeat follows',mode==='lose'&&!sc()&&!err(),{mode,err:err()})}
 out.data.draws=draws;out.data.D=D0;
}catch(e){rec('threw',false,String(e&&e.stack||e))}
finish()})();
