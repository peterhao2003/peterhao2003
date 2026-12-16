(function(){
const out={steps:[],data:{}};const rec=(name,ok,info)=>out.steps.push({name,ok:!!ok,info:ok?undefined:info});
function finish(){out.errors=window.__errs;const p=document.createElement('pre');p.id='__t';p.textContent='B64['+btoa(unescape(encodeURIComponent(JSON.stringify(out))))+']';document.body.appendChild(p)}
try{
 window.__noCamp=1;const DT=1/120;
 const fresh=d=>{localStorage.clear();readSave(1);cleanSave();readRun(1);SAVE.dsel=d||0;DIFF=d||0;save();startPlay();cut=null};
 const run=(sec,each)=>{let t=0;while(t<sec){if(each&&each(t)===true)break;step(DT);t+=DT}return t};
 const FL=location.search;
 for(const fl of [false,true]){
 fresh(0);setupStage(8,{s:8,kind:'normal',goal:'clear',th:fl?'lagoon':'meadow',name:fl?'Tidewater Ruins':'Sunlit Meadow',haz:fl?'flood':'',chest:false,forge:false});cut=null;P.fish=true;
 const a=[mode,cut,cleared,SLOT,typeof SLEEP!=='undefined'&&SLEEP];enemies.forEach(e=>{e.hp=0;kill(e)});run(.5);const b=[mode,cut,cleared,menuOpen,!!RUN];readRun(1);
 out.data['clr'+fl]={a,b,run:RUN&&RUN.st};
 fresh(0);setupStage(8,{s:8,kind:'normal',goal:'goblin',th:fl?'lagoon':'meadow',name:fl?'Tidewater Ruins':'Sunlit Meadow',haz:fl?'flood':'',chest:false,forge:false});cut=null;gs.ev=null;P.fish=true;step(DT);
 const gb=enemies.find(e=>e.t==='tgob');gb.hp=0;kill(gb);enemies.forEach(e=>{if(!e.dead){e.hp=0;kill(e)}});run(.5);
 out.data['gob'+fl]={cleared,left:enemies.filter(e=>!e.dead).map(e=>e.t+':'+e.hp),all:enemies.map(e=>e.t+':'+e.dead)};}
}catch(e){rec('threw',false,String(e&&e.stack||e))}
finish()})();
