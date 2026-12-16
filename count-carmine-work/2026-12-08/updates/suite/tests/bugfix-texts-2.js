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
 /* the camp's Race tab says "Kept forever, switch any time", but while the island still has foes the race cannot be changed */
 stage(7,'clear',0);SAVE.races=['vampire'];SAVE.race='human';stats();
 openMenu('race');const hd=$('tab-race').querySelector('h3').textContent,btn=$('rcl').querySelector('button[data-race="vampire"]');
 const dis=!!(btn&&btn.disabled);menuAct({race:'vampire'},'');const after=SAVE.race;closeMenu();
 out.data={header:hd,buttonDisabled:dis,raceAfterClick:after,lockNote:$('lockn').textContent};
 rec('the race cannot be switched on an island that still has foes (the camp locks it)',dis&&after==='human',out.data);
 rec('so the Race tab does not promise "switch any time"',!/any time/i.test(hd),out.data);
}catch(err){rec('harness ran without throwing',false,String(err&&err.stack||err))}
finish()})();
