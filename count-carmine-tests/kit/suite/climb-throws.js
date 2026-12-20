/* on a climb's rock face, what the hero threw just before grabbing the rock still flies home: the throwing shield, the trident, and a dagger
   with the homing sheath. Before, upP stopped early on the rock (ckUp) and they hung in the air until the hero let go (flyStep) */
(function(){
const out={steps:[],data:{}};const rec=(name,ok,info)=>out.steps.push({name,ok:!!ok,info:ok?undefined:info});
function finish(){out.errors=window.__errs;const p=document.createElement('pre');p.id='__t';p.textContent='B64['+btoa(unescape(encodeURIComponent(JSON.stringify(out))))+']';document.body.appendChild(p)}
try{
 window.__noCamp=1;const DT=1/120;
 const keys=()=>{for(const k in D)D[k]=0;for(const k in K)K[k]=0};
 const run=(sec,each)=>{let t=0;while(t<sec){if(each&&each(t)===true)break;step(DT);t+=DT}return t};
 /* a quiet climb island (no foes, rocks or weather), the hero on the ground holding weapon w */
 const stage=(w,prep)=>{localStorage.clear();readSave(1);cleanSave();for(const q of [0,1,2,3,4,5,6])SAVE.wf[q]=1;SAVE.wl=[w,w?0:1];if(prep)prep();readRun(1);save();startPlay();cut=null;keys();
  setupStage(6,{s:6,kind:'normal',goal:'climb',th:'meadow',name:'Test',haz:'',tall:true,chest:false,forge:false});cut=null;
  enemies=[];eshots=[];zones=[];gs.ck.rk=[];gs.ck.rt=1e9;gs.ck.wx=null;gs.ck.tip=1;P.w=w;stats();P.x=400;P.y=G;P.on=true;P.vy=0;P.f=1;P.hp=P.mh;P.st=P.ms;run(.2)};
 const c=()=>gs.ck;
 /* grab the rock (W from the ground climbs), climb a little, then hang */
 const grab=()=>{press('w');run(.25);rel('w')};

 /* 1. the throwing shield */
 stage(0,()=>{SAVE.she='thr';SAVE.shs={thr:3}});
 press('x');step(DT);rel('x');run(.05);const thrown=!!P.shOut;grab();
 const s0=P.shOut,x0=s0?s0.x:0,y0=s0?s0.y:0;run(.1);const moved=s0&&P.shOut===s0?Math.hypot(s0.x-x0,s0.y-y0):-1;
 rec('the shield is out when the hero is on the rock',thrown&&!!s0&&c().face===1,{thrown,out:!!s0,face:c().face});
 rec('and it flies on while the hero hangs there',s0&&(moved>20||!P.shOut),{moved});
 let face=true;const ts=run(3,()=>{if(c().face!==1)face=false;return !P.shOut});
 rec('it comes home to the hand on the rock',!P.shOut&&face&&ts<2.5,{out:!!P.shOut,face,t:+ts.toFixed(2)});
 rec('and its recharge counts on the rock as before',!(P.shcd>0)||P.shcd<3-ts,{shcd:P.shcd});

 /* 2. the trident */
 stage(6);press('q');step(DT);rel('q');const tw=run(.8,()=>!!P.trO);const tt=!!P.trO;grab();   /* the throw leaves the hand after its wind-up */
 const o0=P.trO,ox=o0?o0.x:0;run(.1);
 rec('the trident is out when the hero is on the rock',tt&&!!o0&&c().face===1,{thrown:tt,wind:+tw.toFixed(2),out:!!o0,face:c().face});
 rec('and it flies on while the hero hangs there',o0&&(P.trO!==o0||Math.abs(o0.x-ox)>20),{dx:o0?o0.x-ox:null});
 face=true;const tr=run(4,()=>{if(c().face!==1)face=false;return !P.trO});
 rec('it comes home to the hand on the rock',!P.trO&&face&&tr<3,{out:!!P.trO,face,t:+tr.toFixed(2)});

 /* 3. a dagger, with the homing sheath: called back after 3.5 s, also on the rock */
 stage(4);P.sheath=1;P.dg=2;press('q');step(DT);rel('q');run(.05);const dg1=P.dg;grab();
 face=true;const td=run(5,()=>{if(c().face!==1)face=false;return P.dg===2});
 rec('a dagger thrown just before the climb is called back by the homing sheath on the rock',dg1===1&&P.dg===2&&face&&td>2.5&&td<4.5,{dg1,dg:P.dg,face,t:+td.toFixed(2)});

 /* 4. on the ground everything is as before: the shield goes out and comes back */
 stage(0,()=>{SAVE.she='thr';SAVE.shs={thr:3}});press('x');step(DT);rel('x');const g1=!!P.shOut;const tg=run(3,()=>!P.shOut);
 rec('on the ground the shield still goes out and comes back',g1&&!P.shOut&&tg>.3&&tg<2.5,{g1,t:+tg.toFixed(2)});
 rec('no error',!(window.__errs||[]).length,(window.__errs||[]).slice(0,3));
}catch(e){rec('threw',false,String(e&&e.stack||e))}
finish()})();
