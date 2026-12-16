/* wire-shots: every sound of shots, area attacks, chests and dropped daggers fires once per event, with the right name */
(function(){
const out={steps:[],data:{}};const rec=(name,ok,info)=>out.steps.push({name,ok:!!ok,info:ok?undefined:info});
function finish(){out.errors=window.__errs;const p=document.createElement('pre');p.id='__t';p.textContent='B64['+btoa(unescape(encodeURIComponent(JSON.stringify(out))))+']';document.body.appendChild(p)}
try{
 window.__noCamp=1;const DT=1/120;
 let REC=[];sfx=function(n,o){REC.push([n,o&&o.x,o,ST.time])};
 const cnt=n=>REC.filter(r=>r[0]===n).length,names=()=>{const m={};REC.forEach(r=>m[r[0]]=(m[r[0]]||0)+1);return m},first=n=>REC.find(r=>r[0]===n)||[];
 const fresh=d=>{localStorage.clear();readSave(1);cleanSave();readRun(1);SAVE.dsel=d||0;DIFF=d||0;save();startPlay();cut=null};
 const keys=()=>{for(const k in D)D[k]=0;for(const k in K)K[k]=0};
 const def=(s,goal,t)=>({s,kind:'normal',goal:goal||'clear',th:t||'meadow',name:'Test',haz:'',chest:false,forge:false});
 const stage=(s,goal,d,t)=>{fresh(d);keys();setupStage(s,def(s,goal,t));cut=null;gs.ev=null;enemies=[];zones=[];eshots=[];chests=[];drops=[];knives=[];P.x=400;P.y=G;P.on=true;P.vy=0;P.hp=P.mh;P.st=P.ms;P.f=1};
 const foe=(t,x,ex)=>{const e=mk(t,x,FLY[t]?G-40:G,ex||{});enemies.push(e);return e};
 const run=(sec,each)=>{let t=0;while(t<sec){if(each&&each(t)===true)break;step(DT);t+=DT}return t};
 const mini=(t,d)=>{fresh(d);keys();const s=+Object.keys(MINI).find(k=>MINI[k]===t);setupStage(s);cut=null;return enemies.find(e=>e.mini)};
 const castle=d=>{fresh(d);keys();setupStage(NS,routeOpts(NS)[0]);cut=null;return B};
 const hold=()=>{P.mh=P.hp=1e5};   /* a hero who cannot die: the fight goes on and every hit on him still happens */
 const wep=w=>{SAVE.wf[w]=1;SAVE.wl=[w,0];stats();P.w=w;stats()};


 stage(5,'clear',0);wep(4);let tk=0,nd=0,thr=0;const dd0=dropDagger;dropDagger=function(x,y){nd++;return dd0(x,y)};const log=[];REC=[];run(10,()=>{hold();tk++;if(tk%40===0&&P.dg>0){thr++;throwQ()}if(tk%240===120&&drops.length)P.x=drops[0].x;});
 out.data.d={nd,thr,REC:REC.map(r=>r[0]+'@'+r[3].toFixed(2)).join(' '),dg:P.dg};
}catch(e){rec('threw',false,String(e&&e.stack||e))}
finish()})();
