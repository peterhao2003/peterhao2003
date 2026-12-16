/* regression test of bug texts-2 (fixed in 1.3.5). Written again from the bug hunt's report and fix: the first repro file was lost. Run: KIT/run.sh <this file> <an absolute work folder> KIT/live140.html */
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

 /* bug texts-2: in the middle of a fight the camp's Race tab said 'Kept forever, switch any time', but the race is locked
    (greyed-out buttons, menuAct ignores it) until every foe on the island is beaten. The header must not promise what the camp refuses */
 fresh();SAVE.races=['wolfkin'];SAVE.race='human';save();stats();
 if(!enemies.some(e=>!e.dead))foe('zombie',P.x+320,{tm:99});
 const hd=()=>document.querySelector('#tab-race h3').textContent.replace(/\s+/g,' ').trim(),btn=()=>document.querySelector('#rcl button[data-race="wolfkin"]');
 openMenu('race');
 const header=hd(),hasButton=!!btn(),buttonDisabled=hasButton&&btn().disabled,lockNote=!$('lockn').hidden;
 menuAct({race:'wolfkin'},'');const raceAfterClick=SAVE.race,full=campFull();closeMenu();
 const info={header,foes:enemies.filter(e=>!e.dead).length,campFull:full,hasButton,buttonDisabled,lockNote,raceAfterClick};
 rec('the race cannot be switched on an island that still has foes (the camp locks it)',info.foes>0&&!full&&hasButton&&buttonDisabled&&lockNote&&raceAfterClick==='human',info);
 rec('so the Race tab does not promise "switch any time"',!/any\s*time/i.test(header),info);
 /* and what the header says now is true: with no foes left the same button works */
 clearIsle();openMenu('race');const header2=hd(),enabled=!!btn()&&!btn().disabled;menuAct({race:'wolfkin'},'');const raceCleared=SAVE.race;closeMenu();
 /* on the title screen (no island at all) the camp is whole too */
 SAVE.race='human';save();toTitle();openMenu('race');const titleOk=!!btn()&&!btn().disabled;menuAct({race:'wolfkin'},'');const raceTitle=SAVE.race;closeMenu();
 out.data=Object.assign(info,{header2,cleared,enabled,raceCleared,titleOk,raceTitle});
 rec('once no foes are left (a cleared island, the title screen) the race can be switched, and the header is the same text',header2===header&&enabled&&raceCleared==='wolfkin'&&titleOk&&raceTitle==='wolfkin',out.data);
}catch(err){rec('harness ran without throwing',false,String(err&&err.stack||err))}
finish()})();
