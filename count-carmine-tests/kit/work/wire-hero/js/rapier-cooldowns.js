(function(){const out={steps:[],data:{}};const rec=(n,ok,info)=>out.steps.push({name:n,ok:!!ok,info:ok?undefined:info});
function finish(){__OUT=out;return;out.errors=window.__errs;const p=document.createElement('pre');p.id='__t';p.textContent='B64['+btoa(unescape(encodeURIComponent(JSON.stringify(out))))+']';document.body.appendChild(p)}
try{window.__noCamp=1;const DT=1/120;localStorage.clear();readSave(1);cleanSave();SAVE.wf[5]=1;SAVE.race='vampire';save();startPlay();cut=null;enemies=[];
 const keys=()=>{for(const k in D)D[k]=0;for(const k in K)K[k]=0};const run=s=>{let t=0;while(t<s){step(DT);t+=DT}};
 P.w=5;stats();rec('vampire with rapier',P.vamp&&P.w===5,{v:P.vamp,w:P.w});
 keys();P.kt=0;press('q');step(DT);rel('q');out.data.orbT=P.kt;out.data.knifeT=P.kd+4;
 rec('blood orbs wait as long as throwing knives',Math.abs(P.kt-(P.kd+4))<.05,{kt:P.kt,want:P.kd+4});
 keys();P.y=G-150;P.on=false;P.vy=0;P.st=P.ms;P.acd=0;press('r');step(DT);rel('r');
 rec('jump smash starts and sets the 4 s recharge',P.sk0==='smash'&&Math.abs(P.acd-4)<.05,{sk0:P.sk0,acd:P.acd});
 run(1.5);keys();P.y=G-150;P.on=false;P.vy=0;P.st=P.ms;P.sk0='';press('r');step(DT);rel('r');
 rec('a second jump smash within 4 s does not start',P.sk0!=='smash',{sk0:P.sk0,acd:P.acd});
 run(3);keys();P.y=G-150;P.on=false;P.vy=0;P.st=P.ms;P.act=null;P.sk0='';press('r');step(DT);rel('r');
 rec('after the 4 s it works again',P.sk0==='smash',{sk0:P.sk0,acd:P.acd});
}catch(e){rec('threw',false,String(e.stack||e))}finish()})();
