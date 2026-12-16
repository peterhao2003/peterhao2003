/* bug enemies-1 (fixed in 1.3.5): upE returned early for ward totems, before dots(), so a totem set on fire (Ember Stone, Hot Iron) or
   with a dagger stuck in it never lost health to the burn or the bleed, and its burn and bleed timers never ran out.
   The fix: if(o.t==='totem'){land(o,dt);dots(o,dt);return}   "totems still burn and bleed". */
(function(){
const out={steps:[],data:{}};const rec=(name,ok,info)=>out.steps.push({name,ok:!!ok,info:ok?undefined:info});
function finish(){__OUT=out;return;out.errors=window.__errs;const p=document.createElement('pre');p.id='__t';p.textContent='B64['+btoa(unescape(encodeURIComponent(JSON.stringify(out))))+']';document.body.appendChild(p)}
const near=(a,b,e)=>Math.abs(a-b)<=(e===undefined?.01:e);
try{
 window.__noCamp=1;const DT=1/120;
 const fresh=()=>{localStorage.clear();readSave(1);cleanSave();readRun(1);SAVE.dsel=0;DIFF=0;save();startPlay();cut=null};
 const safe=()=>{P.hp=P.mh;P.st=P.ms;P.stun=0};
 const keys=()=>{for(const k in D)D[k]=0;for(const k in K)K[k]=0};
 const def=(s,goal)=>({s,kind:'normal',goal:goal||'clear',th:'meadow',name:'Test',haz:'',chest:false,forge:false});
 const run=(sec,each)=>{let t=0;while(t<sec){if(each)each(t);step(DT);t+=DT}};
 /* a real ward totem island (goal 'totems'): only its totems are kept, the first one stands on the ground with 200 health; the hero is 70 px to its left */
 const stage=w=>{fresh();keys();SAVE.wf[4]=1;SAVE.wl=[w,w?0:4];setupStage(7,def(7,'totems'));cut=null;gs.ev=null;
  enemies=enemies.filter(e=>e.t==='totem');zones=[];eshots=[];chests=[];PL=[];P.bo={};P.w=w;stats();safe();P.hurt=0;
  const o=enemies[0];o.y=G;o.hp=o.mh=200;P.x=o.x-70;P.y=G;P.on=true;P.vy=0;P.f=1;return o};
 /* 1. Ember Stone: "Your hits set foes on fire for 3 seconds." The burn does 4 a second (dots) */
 let o=stage(0);P.eq=['ember'];stats();safe();
 const tot0=enemies.length,hit=hurtFoe(o,5,'L'),bn0=o.bn,h0=o.hp;run(3.5,safe);
 const burnLoss=h0-o.hp,bn1=o.bn;
 out.data.burn={totems:tot0,hit,h0,after:o.hp,burnLoss,bn0,bn1,mul:P.mul};
 rec('precondition: the island has its three ward totems, and a hit with the Ember Stone sets one on fire for 3 s',tot0===3&&hit===true&&bn0===3,{tot0,hit,bn0});
 rec('a burning totem loses health and the burn runs out (Ember Stone)',near(burnLoss,12*P.mul,.2)&&bn1<=0,{h0,after:o.hp,burnLoss,bn0,bn1});
 /* 2. the daggers: "Q throws a dagger that sticks in a foe and makes it bleed" (6 s, 4 a second with one dagger in) */
 o=stage(4);press('q');step(DT);rel('q');run(.45,safe);
 const stuck=o.stuck,bl0=o.bl,hb=o.hp,bld=o.bld;run(6.5,safe);
 const bleedLoss=hb-o.hp,bl1=o.bl;
 out.data.bleed={stuck,bl0,bl1,bld,hb,after:o.hp,bleedLoss};
 rec('precondition: a thrown dagger sticks in the totem and starts a 6 s bleed',stuck===1&&bl0>5&&bl0<=6&&P.dg===1,{stuck,bl0,dg:P.dg});
 rec('a dagger stuck in a totem makes it bleed',bl1<=0&&bleedLoss>0&&near(bleedLoss,bld*bl0*P.mul,.3),{stuck,bl0,bl1,hb,after:o.hp,bleedLoss});
 /* 3. a totem bled to death is destroyed like any other: it is gone, one ward totem fewer is counted, and the dagger comes back to the hero */
 o=stage(4);o.hp=o.mh=30;press('q');step(DT);rel('q');run(.45,safe);
 const stuck3=o.stuck,alive3=!o.dead&&o.hp>0,n0=NTOT;run(4,()=>{safe();P.x=o.x-10});
 out.data.bledOut={stuck3,alive3,hp:o.hp,dead:o.dead,n0,NTOT,dg:P.dg};
 rec('a totem bled to death is removed, the totem count drops and the dagger comes back',stuck3===1&&alive3&&n0===3&&!!o.dead&&!enemies.includes(o)&&NTOT===2&&P.dg===2,out.data.bledOut);
}catch(err){rec('harness ran without throwing',false,String(err&&err.stack||err))}
finish()})();
