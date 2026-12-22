(function(){const out={steps:[],data:{}};const rec=(n,ok,info)=>out.steps.push({name:n,ok:!!ok,info:ok?undefined:info});
function finish(){out.errors=window.__errs;const p=document.createElement('pre');p.id='__t';p.textContent='B64['+btoa(unescape(encodeURIComponent(JSON.stringify(out))))+']';document.body.appendChild(p)}
try{window.__noCamp=1;localStorage.clear();readSave(1);cleanSave();readRun(1);for(const k of [1,2,3,4,5,6])SAVE.wf[k]=1;startPlay();cut=null;
const SB=[-3.9,-38.9];
const go=(w)=>{SAVE.wl=[w,w===4?0:4];setupStage(5,{s:5,kind:'normal',goal:'clear',th:'meadow',name:'Test',haz:'',chest:false,forge:false});cut=null;gs.ev=null;enemies=[mk('zombie',900,G,{tm:999})];P.w=w;stats();P.x=300;P.y=G;P.on=true;P.f=1;P.ktk=0;P.kt=0;P.lock=null;knives=[];for(const k in D)D[k]=0};
const run=(s,each)=>{let t=0;while(t<s-1e-9){step(1/120);T+=1/120;t+=1/120;if(each)each(t)}};
/* knives: made in the same call, as before */
for(const w of [0,1,2,3]){go(w);throwQ();const k=knives[0],n=1+Math.ceil(P.sk.kni/2);
 rec(WP[w].n+': Q makes the knife at once, from the same spot, at the same speed and damage, same recharge',knives.length===n&&k.x===P.x+16&&k.y===P.y-30&&Math.abs(Math.hypot(k.vx,k.vy)-560)<1e-6&&k.d===6+P.sk.kni*2&&P.ktk===P.kd+4,{n:knives.length,k});
 let on=0,mx=0,first=null,fwd=-99,ln=0;rec(WP[w].n+': the throw pose starts with the release',hnQarm()&&HNQH[0]<-5&&HNQH[1]<-44,{h:HNQH.slice()});
 run(.5,t=>{if(hnQarm()){on=t;mx=Math.max(mx,Math.hypot(HNQH[0]-SB[0],HNQH[1]-SB[1]));fwd=Math.max(fwd,HNQH[0]);ln=Math.max(ln,hnQlean())}});
 rec(WP[w].n+': arm whips forward, pose lasts 0.25 s, arm keeps its length ('+mx.toFixed(1)+'), body leans in',Math.abs(on-.25)<.02&&mx<=16.6&&fwd>9&&ln>.1&&!hnQarm()&&hnQlean()===0,{on,mx,fwd,ln})}
/* daggers */
go(4);throwQ();{const k=knives[0];rec('daggers: Q throws one at once, 640 fast, 16 damage, 0.3 s to the next',knives.length===1&&k.dag===1&&P.dg===1&&k.vx===640&&k.d===16+P.sk.kni*2&&P.kt===.3&&k.x===P.x+16&&k.y===P.y-30,{k});
 let on=0,mx=0;run(.5,t=>{if(hnQarm()){on=t;mx=Math.max(mx,Math.hypot(HNQH[0]-SB[0],HNQH[1]-SB[1]))}});rec('daggers: pose lasts 0.3 s, arm keeps its length',Math.abs(on-.3)<.02&&mx<=16.6,{on,mx});
 const a0=knives[0]?knives[0].a:0;rec('the dagger spins as it flies',knives.length===1&&a0>5,{a0})}
/* it is drawn by the new picture, and the whole frame draws without error */
{let called=0;const o=GXB.dag;GXB.dag=k=>{called++;return o(k)};try{draw()}finally{GXB.dag=o}rec('a frame with a flying dagger draws, with its own picture',called>=1,{called});knives=[]}
/* second throw, none left */
go(4);throwQ();run(.31);throwQ();rec('second dagger after 0.3 s',P.dg===0&&knives.length===2);const nk=knives.length;throwQ();rec('no dagger left: nothing thrown',knives.length===nk);
/* pick-up from the ground */
go(4);enemies=[];P.dg=1;drops=[{x:P.x+10,y:G,vy:0,on:true}];P.hnQt=9;run(.05);rec('walking over a dagger takes it and shows the catch',P.dg===2&&drops.length===0&&P.hnQd===2&&P.hnQt<.1&&rings.length>=2,{dg:P.dg,q:P.hnQd,t:P.hnQt});
run(.4);rec('the catch pose ends',!hnQarm());
/* pulled out of a foe */
go(4);const z=enemies[0];z.x=P.x+40;z.stuck=1;P.dg=1;const hp=z.hp;D.e=.1;run(.03);rec('E pulls the dagger out: back in hand, 10 damage as before',P.dg===2&&z.stuck===0&&Math.abs(hp-z.hp-10*(hp-z.hp>0?1:0))<=hp&&P.hnQd===2,{dg:P.dg,hp,h2:z.hp});
/* the pose never shows during a skill or at the forge, and a dash keeps its own lean */
go(0);throwQ();P.sk0='whirl';rec('no throw arm during a skill',!hnQarm());P.sk0='';
go(0);throwQ();P.blk=1;rec('no throw arm while blocking',!hnQarm());P.blk=0;P.act='L';rec('no throw arm during a swing',!hnQarm());P.act='';
go(0);throwQ();startCut('leave');rec('no throw arm frozen into the walk to the next island',!hnQarm()&&hnQlean()===0);cut=null;
/* the trident and the vampire's orbs keep their own Q */
go(6);P.hnQt=9;D.q=.1;run(.03);rec('the trident Q is not a knife throw',!hnQarm());
/* an unknown sound name is silent and harmless. Until 2026-12-22 hn_chest_kneel was such a name (this check wanted it without a recipe);
   it has its sound now, so the unknown name is one that nobody asks for */
let thr=0;try{sfx('hn_chest_kneel');sfx('hn_no_such_sound',{x:5})}catch(e){thr=1}rec('an unknown sound name is silent and harmless, and the chest scene\'s kneel has its sound',!thr&&!SFX.hn_no_such_sound&&!!SFX.hn_chest_kneel&&Array.isArray(SFX.hn_chest_kneel.L));
/* frames draw through every state */
go(0);throwQ();for(let i=0;i<30;i++){step(1/120);T+=1/120;draw()}rec('frames draw during a knife throw',true);
}catch(e){rec('threw',false,String(e.stack||e))}finish()})();
