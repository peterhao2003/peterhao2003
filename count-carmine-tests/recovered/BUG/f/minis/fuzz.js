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
 const miniIsle=(s,d)=>{fresh();keys();DIFF=d||0;SAVE.dsel=DIFF;setupStage(s,routeOpts(s)[0]);cut=null;zones=[];eshots=[];P.bo={};stats();safe();P.hurt=0;P.tgh=0;ground(300);P.f=1;const m=enemies.find(e=>e.mini);m.s='idle';m.tm=99;m.ng=0;return m};
 const res={};
 for(const s of [4,8,12,15,18,21])for(const d of [0,2]){
  const m=miniIsle(s,d);m.tm=.5;const ks=['a','d','w','e','r','f','c','q'];let t=0,bad=null,st={},stT=0,lastS='',maxStuck=0,moves={};let won=-1;
  while(t<90){safe();
   if(Math.random()<.05){const k=ks[Math.floor(Math.random()*ks.length)];press(k)}
   if(Math.random()<.04)keys();
   if(t>40&&!m.dead&&Math.random()<.02)hurtFoe(m,m.mh*.06,'H');
   step(DT);t+=DT;
   if(m.s===lastS)stT+=DT;else{stT=0;lastS=m.s}
   if(m.s!=='idle')maxStuck=Math.max(maxStuck,stT);
   if(m.last)moves[m.last]=1;
   if(!bad&&![m.x,m.y,m.hp,m.tm,P.x,P.y,P.hp].every(Number.isFinite))bad={t,x:m.x,y:m.y,hp:m.hp,tm:m.tm,s:m.s,last:m.last};
   if(m.dead&&won<0)won=t;
   if(won>=0&&t>won+3)break}
  res[s+'_'+d]={bad,maxStuck:+maxStuck.toFixed(2),won,cleared,moves:Object.keys(moves).join(','),en:enemies.filter(e=>!e.dead).length,mode};
 }
 out.data.res=res;
 rec('no NaN, no stuck, island clears',Object.values(res).every(r=>!r.bad&&r.maxStuck<6&&r.won>0&&r.cleared),res);
}catch(err){rec('harness ran without throwing',false,String(err&&err.stack||err))}
finish()})();
