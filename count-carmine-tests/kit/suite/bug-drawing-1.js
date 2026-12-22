/* bug drawing-1 (fixed in 1.3.5): stowW always drew two daggers in the hip sheaths (and the hilt glow of enhanced ones), even when one or
   both were stuck in a foe. The fix draws P.dg of them: "only the daggers you still have go back in their sheaths". */
(function(){
const out={steps:[],data:{}};const rec=(name,ok,info)=>out.steps.push({name,ok:!!ok,info:ok?undefined:info});
function finish(){out.errors=window.__errs;const p=document.createElement('pre');p.id='__t';p.textContent='B64['+btoa(unescape(encodeURIComponent(JSON.stringify(out))))+']';document.body.appendChild(p)}
try{
 window.__noCamp=1;const DT=1/120;
 const fresh=()=>{localStorage.clear();readSave(1);cleanSave();readRun(1);SAVE.dsel=0;DIFF=0;save();startPlay();cut=null};
 const ground=x=>{P.x=x;P.y=G;P.on=true;P.vy=0;P.jc=0;P.ivx=0};
 const safe=()=>{P.hp=P.mh;P.st=P.ms;P.stun=0};
 const keys=()=>{for(const k in D)D[k]=0;for(const k in K)K[k]=0};
 const def=(s,goal)=>({s,kind:'normal',goal:goal||'clear',th:'meadow',name:'Test',haz:'',chest:false,forge:false});
 const run=(sec,each)=>{let t=0;while(t<sec){if(each)each(t);step(DT);t+=DT}};
 /* a spy on weapon2: which weapon is drawn, with how many daggers */
 const W0=weapon2;let log=[];window.weapon2=function(x,y,ang,w,off,cnt,en){log.push({w,cnt});return W0.apply(this,arguments)};
 /* daggers and the sword carried, daggers in hand, a tough dummy foe in front */
 let o;const arm=()=>{fresh();keys();SAVE.wf[4]=1;SAVE.wl=[4,0];setupStage(7,def(7));cut=null;gs.ev=null;enemies=[];zones=[];eshots=[];chests=[];P.bo={};P.w=4;stats();safe();P.hurt=0;ground(400);P.f=1;
  o=mk('golem',470,G,{});o.hp=o.mh=1e9;o.tm=99;o.ng=99;o.s='idle';enemies.push(o)};
 const hold=()=>{safe();o.s='idle';o.tm=99;o.x=470};
 const throwQ=n=>{for(let i=0;i<n;i++){press('q');step(DT);rel('q');run(.45,hold)}};
 arm();
 /* throw both daggers into it (Q twice), then press 2 to take out the sword */
 throwQ(2);
 press('2');step(DT);rel('2');run(.1,hold);
 rec('precondition: both daggers are stuck in the foe and the sword is in hand',o.stuck===2&&P.dg===0&&P.w===0,{stuck:o.stuck,dg:P.dg,w:P.w});
 P.hurt=0;P.wsw=0;log=[];drawP();
 const st=log.filter(c=>c.w===4);out.data.stowed=st;
 rec('no dagger is drawn in the hip sheaths while both are stuck in the foe',st.every(c=>c.cnt===0),st);
 /* back to the daggers: they are weapon 1 of this loadout (SAVE.wl=[4,0]), so the key is 1 */
 press('1');step(DT);rel('1');run(.05);
 rec('control: the daggers count still reads 0 after switching back (fists)',P.w===4&&P.dg===0,{w:P.w,dg:P.dg});
 /* the two checks the verifier of the fix added to this repro */
 /* a. only one dagger thrown: one stays in its sheath */
 arm();throwQ(1);press('2');step(DT);rel('2');run(.1,hold);
 P.hurt=0;P.wsw=0;log=[];drawP();const st1=log.filter(c=>c.w===4);out.data.stowedOne=st1;
 rec('with one dagger stuck in the foe, one dagger is drawn in the hip sheaths',o.stuck===1&&P.dg===1&&P.w===0&&st1.length>0&&st1.every(c=>c.cnt===1),{stuck:o.stuck,dg:P.dg,w:P.w,st1});
 /* b. enhanced daggers: a sheathed blade "shows its stage at the hilt" with a glow. No glow on empty sheaths */
 const h0=halo;let halos=0;window.halo=function(){halos++;return h0.apply(this,arguments)};
 arm();P.en={4:3};stats();press('2');step(DT);rel('2');run(.1,hold);
 P.hurt=0;P.wsw=0;halos=0;drawP();const haloHome=halos;
 press('1');step(DT);rel('1');run(.1,hold);throwQ(2);press('2');step(DT);rel('2');run(.1,hold);
 P.hurt=0;P.wsw=0;halos=0;drawP();const haloGone=halos;window.halo=h0;
 out.data.halo={haloHome,haloGone,stuck:o.stuck,dg:P.dg,w:P.w};
 rec('control: enhanced daggers at home in their sheaths glow at the hilt',haloHome-haloGone===1,{haloHome,haloGone});
 rec('enhanced daggers both stuck in the foe: no hilt glow on the empty sheaths',o.stuck===2&&P.dg===0&&P.w===0&&haloGone===2   /* 2: the hero's own glowing stone and eye (hx, 2026-12-22) */,out.data.halo);
}catch(err){rec('harness ran without throwing',false,String(err&&err.stack||err))}
finish()})();
