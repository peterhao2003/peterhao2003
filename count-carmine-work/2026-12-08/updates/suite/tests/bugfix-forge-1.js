(function(){
const out={steps:[],data:{}};const rec=(name,ok,info)=>out.steps.push({name,ok:!!ok,info:ok?undefined:info});
function finish(){out.errors=window.__errs;const p=document.createElement('pre');p.id='__t';p.textContent='B64['+btoa(unescape(encodeURIComponent(JSON.stringify(out))))+']';document.body.appendChild(p)}
const near=(a,b,e)=>Math.abs(a-b)<=(e===undefined?.01:e);
try{
 window.__noCamp=1;const DT=1/120;
 const fresh=()=>{localStorage.clear();readSave(1);cleanSave();readRun(1);SAVE.dsel=0;DIFF=0;save();startPlay();cut=null};
 const ground=x=>{P.x=x;P.y=G;P.on=true;P.vy=0;P.jc=0;P.ivx=0};
 const safe=()=>{P.hp=P.mh;P.st=P.ms;P.stun=0};
 const keys=()=>{for(const k in D)D[k]=0;for(const k in K)K[k]=0};
 const def=(s,goal)=>({s,kind:'normal',goal:goal||'clear',th:'meadow',name:'Test',haz:'',chest:false,forge:false});
 const keep=()=>{const o=mk('totem',WW-40,G,{tm:99});o.hp=o.mh=1e9;enemies.push(o);return o};
 const stage=(s,goal,d)=>{fresh();keys();DIFF=d||0;SAVE.dsel=DIFF;setupStage(s,def(s,goal));cut=null;gs.ev=null;enemies=[];zones=[];eshots=[];chests=[];P.bo={};stats();safe();P.hurt=0;P.tgh=0;ground(400);P.f=1;keep()};
 const foe=(t,x,y,ex)=>{const e=mk(t,x,y===undefined?(FLY[t]?G-40:G):y,ex||{});e.tm=99;e.ng=0;enemies.push(e);return e};
 const run=(sec,each)=>{let t=0;while(t<sec){if(each)each(t);step(DT);t+=DT}};
 const castle=(d,ph)=>{fresh();keys();DIFF=d||0;SAVE.dsel=DIFF;setupStage(NS,routeOpts(NS)[0]);cut=null;enemies=[];zones=[];eshots=[];P.bo={};stats();safe();P.hurt=0;P.tgh=0;ground(300);P.f=1;B.s='idle';B.t=99;B.ph=ph||1;B.guard=0;B.x=650;B.y=G-34;B.base=G-34};
 const miniIsle=(s,d)=>{fresh();keys();DIFF=d||0;SAVE.dsel=DIFF;setupStage(s,routeOpts(s)[0]);cut=null;zones=[];eshots=[];P.bo={};stats();safe();P.hurt=0;P.tgh=0;ground(300);P.f=1;const m=enemies.find(e=>e.mini);m.s='idle';m.tm=99;m.ng=0;return m};
 /* a spy on every hit the hero takes: d = scaled damage, pc = share of health */
 const H0=hurtP;let log=[];window.hurtP=function(d,pc,iv){log.push({d,pc,iv,hp0:P.hp});return H0(d,pc,iv)};
 const touches=()=>log.filter(h=>h.d===0&&h.pc);

  /* bug 1: iron and wood still on the ground when you reach the exit of a cleared island are lost,
    though the comment in matStep says that once the island is cleared what is left slides over to you */
 stage(3,'clear',0);SAVE.mat={iron:0,wood:0};enemies=[];
 const w0=wv;
 /* a knight shot down 300 to the left drops 1 iron; the island is now cleared; the hero walks to the exit as the game tells him */
 dropMat('iron',300,G-18,1);ground(600);clearStage();BOFF=null;
 press('d');let t=0;while(t<10&&!pending){step(DT);t+=DT}rel('d');
 const left=mats.length,atExit=SAVE.mat.iron;
 /* choose the next island and sail on */
 NEXT=routeOpts(wv)[0];closeMenu();t=0;while(t<20&&(cut||wv===w0)){step(DT);t+=DT}
 out.data.r={pending:true,leftOnGround:left,ironAtExit:atExit,ironAfter:SAVE.mat.iron,wv,w0,heroSpeed:P.spd};
 rec('iron dropped on a cleared island is yours once you leave it',SAVE.mat.iron===1&&wv===w0+1,out.data.r);
}catch(err){rec('harness ran without throwing',false,String(err&&err.stack||err))}
finish()})();
