(function(){const out={steps:[],data:{}};function finish(){out.errors=window.__errs;const p=document.createElement('pre');p.id='__t';p.textContent='B64['+btoa(unescape(encodeURIComponent(JSON.stringify(out))))+']';document.body.appendChild(p)}
try{window.__noCamp=1;localStorage.clear();readSave(1);cleanSave();readRun(1);save();startPlay();if(cut)endCut();setupStage(5);endCut();ADM=true;
out.data.wp=WP.map(w=>w.n);out.data.rc=Object.keys(RC);out.data.boons=Object.keys(BOONS).length;out.data.pk=Object.keys(PK).length;out.data.rl=Object.keys(RL).length;out.data.ar=Object.keys(AR);out.data.sh=Object.keys(SH);
const bs=(()=>{renderAdm();return Array.from($('adl').querySelectorAll('[data-adm]')).map(b=>b.dataset.adm)})();out.data.n=bs.length;out.data.tri=bs.filter(a=>/wp:6|fish|merfolk/.test(a));
admAct('own:wp:6');out.data.m1=admM;admAct('use:wp:6');out.data.m2=admM+' '+JSON.stringify(carried());admAct('lv:wp:6:1');out.data.m3=admM;
const rcs=Object.keys(RC).filter(k=>k!=='human');out.data.rcres=rcs.map(k=>{admAct('own:rc:'+k);const a=admM;admAct('use:rc:'+k);return k+': '+a+' / '+admM+' '+SAVE.race});
admAct('all');out.data.all=admM+' wf='+JSON.stringify(SAVE.wf);admAct('rc:all');out.data.races=SAVE.races;
}catch(e){out.steps.push({name:'threw',ok:false,info:String(e.stack)})}finish()})();
