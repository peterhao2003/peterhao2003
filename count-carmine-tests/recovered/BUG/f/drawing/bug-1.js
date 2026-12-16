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
 fresh();keys();SAVE.wf[4]=1;SAVE.wl=[4,0];setupStage(7,def(7));cut=null;gs.ev=null;enemies=[];zones=[];eshots=[];chests=[];P.bo={};P.w=4;stats();safe();P.hurt=0;ground(400);P.f=1;
 const o=mk('golem',470,G,{});o.hp=o.mh=1e9;o.tm=99;o.ng=99;o.s='idle';enemies.push(o);
 /* throw both daggers into it (Q twice), then press 2 to take out the sword */
 for(let i=0;i<2;i++){press('q');step(DT);rel('q');run(.45,()=>{safe();o.s='idle';o.tm=99;o.x=470})}
 press('2');step(DT);rel('2');run(.1,()=>{safe();o.s='idle';o.tm=99;o.x=470});
 rec('precondition: both daggers are stuck in the foe and the sword is in hand',o.stuck===2&&P.dg===0&&P.w===0,{stuck:o.stuck,dg:P.dg,w:P.w});
 P.hurt=0;P.wsw=0;log=[];drawP();
 const st=log.filter(c=>c.w===4);out.data.stowed=st;
 rec('no dagger is drawn in the hip sheaths while both are stuck in the foe',st.every(c=>c.cnt===0),st);
 /* pull one back (E by the foe pulls out every dagger stuck in it), throw one again: one is in hand */
 press('2');step(DT);rel('2');run(.05);
 rec('control: the daggers count still reads 0 after switching back (fists)',P.w===4&&P.dg===0,{w:P.w,dg:P.dg});
}catch(err){rec('harness ran without throwing',false,String(err&&err.stack||err))}
finish()})();
