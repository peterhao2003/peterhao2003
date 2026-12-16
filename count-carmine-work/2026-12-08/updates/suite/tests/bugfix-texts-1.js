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
 /* the event text the player reads on arrival: "Event: storm gusts push you sideways every 10 seconds" etc.
    Measure the time from one gust (or crumble, or strike) to the next */
 const period=k=>{stage(7,'clear',0);gs.ev={k,t:9,ph:0,on:0,dir:1,w:0,list:null};const starts=[];let t=0,pOn=0,pPh=0,pT=gs.ev.t;
  while(t<60){safe();P.hurt=1;step(DT);t+=DT;const e=gs.ev;
   if(k==='gust'){if(e.on>0&&!pOn)starts.push(+t.toFixed(2));pOn=e.on>0}
   else if(k==='ledges'){if(pPh===1&&e.ph===0)starts.push(+t.toFixed(2));pPh=e.ph}
   else{if(e.t>pT+1)starts.push(+t.toFixed(2));pT=e.t}}
  const gaps=starts.slice(1).map((v,i)=>+(v-starts[i]).toFixed(2));return{starts,gaps,text:EVN[k]}};
 const g=period('gust'),b=period('bolts'),l=period('ledges');out.data={gust:g,bolts:b,ledges:l};
 rec('lightning strikes four spots at once every 11 seconds',b.gaps.length&&b.gaps.every(v=>near(v,11,.05)),b);
 rec('storm gusts push you sideways every 10 seconds',g.gaps.length&&g.gaps.every(v=>near(v,10,.05)),g);
 rec('the ledges crumble every 13 seconds',l.gaps.length&&l.gaps.every(v=>near(v,13,.05)),l);
}catch(err){rec('harness ran without throwing',false,String(err&&err.stack||err))}
finish()})();
