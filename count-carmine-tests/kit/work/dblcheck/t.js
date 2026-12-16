(function(){const out={steps:[],data:{}};const rec=(n,ok,info)=>out.steps.push({name:n,ok:!!ok,info:ok?undefined:info});
function finish(){out.errors=window.__errs;const p=document.createElement('pre');p.id='__t';p.textContent='B64['+btoa(unescape(encodeURIComponent(JSON.stringify(out))))+']';document.body.appendChild(p)}
try{window.__noCamp=1;localStorage.clear();readSave(1);cleanSave();save();startPlay();cut=null;
 const has=n=>{try{return typeof eval(n)!=='undefined'}catch(e){return false}};
 rec('version 1.6.0',VERSION==='1.6.0',VERSION);
 rec('trident is weapon 6',WP.length===7&&/trident/i.test(WP[6].n),WP.map(w=>w.n));
 rec('trident is made at the forge today',!!FORGE[6],FORGE[6]);
 rec('fish race exists',!!RC.fish,RC.fish&&RC.fish.n);
 rec('finishers for weapons 0-6 and fists',[0,1,2,3,4,5,6].every(i=>typeof FIN[i]==='function'||!!FIN[i])&&!!FIN.fists,Object.keys(FIN));
 rec('executions for the Count and six mini bosses',['warlord','archmage','golem','necro','duelist','champion'].every(k=>!!EXE[k]),Object.keys(EXE));
 rec('journeys registered',Object.keys(JN).length>=12,Object.keys(JN));
 rec('sound recipes',Object.keys(SFX).length>500,Object.keys(SFX).length);
 rec('shield wait 3 s and return damage',SHCD===3&&SHRET===.6,[SHCD,SHRET]);
 rec('blood bar function',has('bdGain'),'');rec('air under water 12 s',wtAirMax()===12,wtAirMax());
 out.data.flood=HZN.flood||null;out.data.airSmash=typeof PLG!=='undefined'?PLG.map(p=>p&&p.r):null;
 out.data.notBuilt={hydra:has('HYDRA')||Object.keys(EN).filter(k=>/hydra|crab|serpent/i.test(k)),hideKey:/\bh\b/.test(Object.keys(K).join(' ')),climbHold:/hold.*space/i.test(document.getElementById('helptx').textContent)};
}catch(e){rec('threw',false,String(e.stack||e))}finish()})();
