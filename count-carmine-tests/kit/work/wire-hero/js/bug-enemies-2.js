/* bug enemies-2 (fixed in 1.3.5): upBat ignored the Swift speed factor, so a bat with the yellow "Swift" label flew no faster than a plain bat.
   upE works out sl=(chilled?.55:1)*(Swift?1.45:1) for every foe; the fix hands it to upBat (v=150*sl). */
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
 /* an empty island with the hero standing still on the ground and one foe 500 px to his right */
 const stage=()=>{fresh();keys();setupStage(7,def(7));cut=null;gs.ev=null;enemies=[];zones=[];eshots=[];chests=[];PL=[];P.bo={};stats();safe();P.hurt=0;P.x=400;P.y=G;P.on=true;P.vy=0;P.f=1};
 /* how far a foe gets towards the hero's chest in half a second. a:0 gives every bat the same wing phase, so their small bobbing is the same */
 const flown=(t,ex)=>{stage();const o=mk(t,900,t==='bat'?P.y-26:G,Object.assign({a:0,tm:99},ex||{}));enemies.push(o);
  const d0=Math.hypot(P.x-o.x,P.y-26-o.y),x0=o.x;run(.5,()=>{safe();if(o.ch>0)o.ch=3});
  return t==='bat'?d0-Math.hypot(P.x-o.x,P.y-26-o.y):x0-o.x};
 const bp=flown('bat'),bs=flown('bat',{els:['swift']}),bc=flown('bat',{ch:3}),bsc=flown('bat',{els:['swift'],ch:3});
 const zp=flown('zombie'),zs=flown('zombie',{els:['swift']});
 out.data={bp,bs,bc,bsc,zp,zs,swiftLabel:ELT.swift.n};
 rec('control: a plain bat flies at 150 px a second (75 px in half a second)',near(bp,75,1),{bp});
 rec('a Swift bat flies 45% faster than a plain bat',near(bs/bp,1.45,.01),{bp,bs,ratio:bs/bp});
 rec('frost still slows a bat to 55%, plain or Swift',near(bc/bp,.55,.01)&&near(bsc/bs,.55,.01),{bp,bc,bs,bsc});
 rec('control: a Swift zombie walks 45% faster than a plain zombie',zp>0&&near(zs/zp,1.45,.01),{zp,zs});
}catch(err){rec('harness ran without throwing',false,String(err&&err.stack||err))}
finish()})();
