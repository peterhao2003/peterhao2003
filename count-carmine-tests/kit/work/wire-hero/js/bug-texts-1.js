/* regression test of bug texts-1 (fixed in 1.3.5). Written again from the bug hunt's report and fix: the first repro file was lost. Run: KIT/run.sh <this file> <an absolute work folder> KIT/live140.html */
(function(){
const out={steps:[],data:{}};const rec=(name,ok,info)=>out.steps.push({name,ok:!!ok,info:ok?undefined:info});
function finish(){__OUT=out;return;out.errors=window.__errs;const p=document.createElement('pre');p.id='__t';p.textContent='B64['+btoa(unescape(encodeURIComponent(JSON.stringify(out))))+']';document.body.appendChild(p)}
const near=(a,b,e)=>Math.abs(a-b)<=(e===undefined?.01:e);
try{
 window.__noCamp=1;const DT=1/120;
 const fresh=d=>{localStorage.clear();readSave(1);cleanSave();readRun(1);SAVE.dsel=d||0;DIFF=d||0;save();startPlay();cut=null};
 const keys=()=>{for(const k in D)D[k]=0;for(const k in K)K[k]=0};
 const run=(sec,each)=>{let t=0;while(t<sec){if(each&&each(t)===true)break;step(DT);t+=DT}return t};
 const clearIsle=()=>{enemies.forEach(e=>{e.dead=1});run(.1)};
 const def=(s,goal,t,ex)=>Object.assign({s,kind:'normal',goal:goal||'clear',th:t||'meadow',name:'Test',haz:'',chest:false,forge:false},ex||{});
 /* an island with no foes, no event and no chest; the hero stands in the middle at full health */
 const stage=(s,goal,t,ex)=>{fresh(0);keys();setupStage(s,def(s,goal,t,ex));cut=null;gs.ev=null;enemies=[];zones=[];eshots=[];chests=[];P.x=400;P.y=G;P.on=true;P.vy=0;P.hp=P.mh;P.st=P.ms};
 const foe=(t,x,ex)=>{const e=mk(t,x,FLY[t]?G-40:G,ex||{});enemies.push(e);return e};
 const mini=t=>{fresh(0);keys();const s=+Object.keys(MINI).find(k=>MINI[k]===t);setupStage(s);cut=null;return enemies.find(e=>e.mini)};
 const castle=()=>{fresh(0);keys();setupStage(NS,routeOpts(NS)[0]);cut=null;return B};

 /* bug texts-1: the island's 'Event:' line (EVN) says gusts come every 10 seconds, lightning every 11 and the ledges crumble every 13,
    but gusts really started 12.6 s apart and crumbles 14.5 s apart (the timers were restarted after the gust / before the glow).
    'Every N seconds' is start to start, as the lightning event always was */
 const secs=k=>+(/every (\d+) seconds/.exec(EVN[k])||[])[1];
 /* the event exactly as setupStage rolls it, on island 7 with goal 'clear'; one far-off foe keeps the island from being cleared */
 const watch=k=>{stage(7,'clear');const z=foe('zombie',WW-60,{tm:99});P.x=200;gs.ev={k,t:9,ph:0,on:0,dir:1,w:0,list:null};
  const e=gs.ev,starts=[];let ph=0,nb=0;
  run(64,t=>{P.hp=P.mh;P.x=200;P.y=G;P.vy=0;P.on=true;z.hp=z.mh;z.tm=99;z.dead=0;
   const b=zones.filter(q=>q.bolt&&!q.done).length;
   if(k==='gust'&&e.ph===2&&ph!==2)starts.push(t);          /* the gust starts to push */
   if(k==='ledges'&&e.ph===0&&ph===1)starts.push(t);        /* the ledges crumble */
   if(k==='bolts'&&b>nb)starts.push(t+1.05);                /* the warning appears 1.05 s before the strike */
   ph=e.ph;nb=b});
  const r2=x=>Math.round(x*100)/100,gaps=starts.slice(1).map((x,i)=>r2(x-starts[i]));
  return{text:EVN[k],every:secs(k),starts:starts.map(r2),gaps,cleared}};
 const ok=r=>r.every>0&&!r.cleared&&r.gaps.length>=3&&r.gaps.every(x=>near(x,r.every,.05));
 const gu=watch('gust'),le=watch('ledges'),bo=watch('bolts');out.data={gust:gu,ledges:le,bolts:bo};
 rec('the texts still say every 10, 13 and 11 seconds',gu.every===10&&le.every===13&&bo.every===11,out.data);
 rec(EVN.gust,ok(gu),gu);
 rec(EVN.ledges.replace(', then come back',''),ok(le),le);
 rec(EVN.bolts,ok(bo),bo);
 rec('the first event still comes 9 s into the island (the gust; the ledges after their 1.5 s glow)',near(gu.starts[0],9,.05)&&near(le.starts[0],10.5,.05)&&near(bo.starts[0],10.05,.05),out.data);
}catch(err){rec('harness ran without throwing',false,String(err&&err.stack||err))}
finish()})();
