/* p-texts probe: on a flooded island with an event, for every goal a flood can have, when do the Goal, Hazard and Event banners and the first event warning come */
(function(){const out={steps:[],data:{}};const rec=(n,ok,info)=>out.steps.push({name:n,ok:!!ok,info:ok?undefined:info});
function finish(){out.errors=window.__errs;const p=document.createElement('pre');p.id='__t';p.textContent='B64['+btoa(unescape(encodeURIComponent(JSON.stringify(out))))+']';document.body.appendChild(p)}
try{window.__noCamp=1;
 for(const goal of wtGoals)for(const k of ['gust','bolts']){localStorage.clear();readSave(1);cleanSave();save();startPlay();cut=null;
  for(const q in D)D[q]=0;for(const q in K)K[q]=0;
  msg={t:'',l:0,m:1};const def={s:5,kind:'normal',goal,th:'lagoon',name:'Sunken Lagoon',haz:'flood',chest:false,forge:false};
  setupStage(5,def);gs.ev={k,t:9,ph:0,on:0,dir:1,w:0,list:null};startCut('arrive');const log=[];let last='',t=0,warn=-1;
  while(t<13){P.hp=P.mh;step(1/120);t+=1/120;if(warn<0&&(gs.ev&&(gs.ev.ph>0||zones.some(z=>z.bolt))))warn=+t.toFixed(2);if(msg.t!==last){last=msg.t;log.push([+t.toFixed(2),msg.t.slice(0,40)]);if(0)log.push([])}}
  const hz=log.find(l=>/^Hazard/.test(l[1])),ev=log.find(l=>/^Event/.test(l[1])),nx=ev&&log.slice(log.indexOf(ev)+1).find(l=>!/^Touching/.test(l[1]))   /* a foe walking into the idle test hero is not part of the arrival */;
  out.data[goal+'/'+k]={log,warn,evShown:ev&&nx?+(nx[0]-ev[0]).toFixed(2):null};
  {const a=log.find(l=>/^(A gust|Lightning!)/.test(l[1])),b=log.find(l=>/^Your air is running out/.test(l[1]));
   rec(goal+'/'+k+': the event\'s hint and the low-air hint come in the same moment; both are shown, the second 1.4 s after the first',a&&b&&Math.abs(Math.abs(b[0]-a[0])-1.4)<.05,{a,b})}
  rec(goal+'/'+k+': the Hazard banner stays up 2.8 s, then the Event banner 3 s (2 s after a long goal banner) before the event\'s own hint',hz&&ev&&ev[0]-hz[0]>=2.7&&(!nx||nx[0]-ev[0]>=(goal==='clear'?2.9:1.95)),out.data[goal+'/'+k])}
/* a waiting hint whose timer is wiped (timers=[] at a new boss phase) is not lost: it shows on the next call */
 {localStorage.clear();readSave(1);cleanSave();save();startPlay();cut=null;for(const q in D)D[q]=0;for(const q in K)K[q]=0;
  setupStage(5,{s:5,kind:'normal',goal:'clear',th:'meadow',name:'T',haz:'',chest:false,forge:false});cut=null;gs.ev=null;enemies=[mk('zombie',WW-60,G,{tm:99})];zones=[];eshots=[];
  hint={};hintOnce('ptA','Hint A');const a=msg.t;hintOnce('ptB','Hint B');const b=msg.t;timers=[];for(let i=0;i<360;i++){P.hp=P.mh;step(1/120)}
  const lost=msg.t;hintOnce('ptB','Hint B');const c=msg.t;
  rec('a hint queued behind another and wiped with the timers shows on its next call',a==='Hint A'&&b==='Hint A'&&lost!=='Hint B'&&c==='Hint B'&&hint.ptB===1,{a,b,lost,c});
  hint={};msg={t:'',l:0,m:1};hintOnce('ptA','Hint A');hintOnce('ptB','Hint B');hintOnce('ptB','Hint B');const nT=timers.length;let n=0;
  for(let i=0;i<240;i++){P.hp=P.mh;step(1/120);if(msg.t==='Hint B'&&!n)n=1}
  rec('calling a waiting hint again does not queue it twice, and it shows once its turn comes',nT===1&&n===1&&hint.ptB===1,{nT,n})}
}catch(e){rec('threw',false,String(e.stack||e))}finish()})();
