(function(){
const out={steps:[],data:{}};const rec=(name,ok,info)=>out.steps.push({name,ok:!!ok,info:ok?undefined:info});
function finish(){out.errors=window.__errs;const p=document.createElement('pre');p.id='__t';p.textContent='B64['+btoa(unescape(encodeURIComponent(JSON.stringify(out))))+']';document.body.appendChild(p)}
try{
 window.__noCamp=1;const DT=1/120;
 const fresh=()=>{localStorage.clear();readSave(1);cleanSave();readRun(1);SAVE.dsel=0;DIFF=0;save();startPlay();cut=null};
 const ground=x=>{P.x=x;P.y=G;P.on=true;P.vy=0;P.jc=0;P.ivx=0};
 const safe=()=>{P.hp=P.mh;P.st=P.ms;P.stun=0};
 const keys=()=>{for(const k in D)D[k]=0;for(const k in K)K[k]=0};
 const miniIsle=(s,d)=>{fresh();keys();DIFF=d||0;SAVE.dsel=DIFF;setupStage(s,routeOpts(s)[0]);cut=null;zones=[];eshots=[];P.bo={};stats();safe();P.hurt=0;P.tgh=0;ground(300);P.f=1;const m=enemies.find(e=>e.mini);m.s='idle';m.tm=99;m.ng=0;return m};
 /* beat each mini boss with a heavy hit; one step later the player should still read that it fell and that a chest dropped, and where to go next */
 const res={};
 for(const s of [4,8,12,15,18,21]){const m=miniIsle(s,0);m.guard=0;m.x=P.x+60;m.hp=1;hurtFoe(m,50,'H');const said=msg.t;step(DT);
  res[m.t]={dead:!!m.dead,cleared,chest:chests.length,said,shown:msg.t}}
 out.data.res=res;
 rec('after a mini boss falls the player reads "... is defeated! A chest drops" (not replaced within the same frame)',Object.values(res).every(r=>r.dead&&r.cleared&&r.chest===1&&/is defeated! A chest drops/.test(r.shown)),res);
 rec('and is still told to walk to the right edge',Object.values(res).every(r=>/right edge/.test(r.shown)),res);
}catch(err){rec('harness ran without throwing',false,String(err&&err.stack||err))}
finish()})();
