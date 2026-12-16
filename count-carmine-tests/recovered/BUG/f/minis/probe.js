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
 const run=(sec,each)=>{let t=0;while(t<sec){if(each)each(t);step(DT);t+=DT}};
 const miniIsle=(s,d)=>{fresh();keys();DIFF=d||0;SAVE.dsel=DIFF;setupStage(s,routeOpts(s)[0]);cut=null;zones=[];eshots=[];P.bo={};stats();safe();P.hurt=0;P.tgh=0;ground(300);P.f=1;const m=enemies.find(e=>e.mini);m.s='idle';m.tm=99;m.ng=0;return m};
 /* 1. the defeat message */
 let m=miniIsle(4,0);m.x=P.x+60;m.hp=1;hurtFoe(m,50,'H');const m1=msg.t;step(DT);const m2=msg.t;
 out.data.msg={m1,m2,cleared};
 /* 2. champion: one heavy hit from full to 20% */
 m=miniIsle(21,0);m.guard=0;m.hp=m.mh*.2+1;hurtFoe(m,1,'L');const ph1=m.ph;
 out.data.ph={ph1};
 /* 3. leap interrupted mid air by a phase change */
 m=miniIsle(4,0);m.ph=2;m.x=800;MV.leap.go(m);zones.length;run(.3);m.hp=m.mh*.2;hurtFoe(m,1,'X');const st=m.s;run(2);out.data.leap={st,s:m.s,x:m.x,y:m.y,on:m.on};
}catch(err){rec('harness ran without throwing',false,String(err&&err.stack||err))}
finish()})();
