(function(){const out={steps:[],data:{}};function finish(){out.errors=window.__errs;const p=document.createElement('pre');p.id='__t';p.textContent='B64['+btoa(unescape(encodeURIComponent(JSON.stringify(out))))+']';document.body.appendChild(p)}
try{window.requestAnimationFrame=()=>0;window.__noFast=1;
for(const b of ['count','duelist']){
window.__noCamp=1;localStorage.clear();readSave(1);cleanSave();readRun(1);SAVE.dsel=2;DIFF=2;save();startPlay();cut=null;let o;
if(b==='count'){setupStage(NS,routeOpts(NS)[0]);cut=null;B.s='idle';B.t=9;B.x=560;B.y=G-34;B.ph=3;B.guard=0;o=B}else{setupStage(+Object.keys(MINI).find(k=>MINI[k]===b));cut=null;gs.ev=null;o=enemies.find(e=>e.mini);o.x=500;o.y=G;o.s='idle';o.tm=9;o.inv=0;o.guard=0;o.esh=0;eshots=[];zones=[]}
P.x=o.x-80;P.y=G;P.on=true;P.f=1;SAVE.wf[5]=1;P.w=5;stats();
o.hp=1;window.__noCamp=0;hurtFoe(o,999,'H');const tr=[];let n=0;while(SCN&&n<1200){step(1/120);n++;if(n%12==0)tr.push([+SCN.t.toFixed(2),Math.round(P.x),PZ?Math.round(P.x+(PZ.x||0)):null])}
tr.push(['end',Math.round(P.x)]);out.data[b]=JSON.stringify(tr)}
}catch(e){out.data.err=String(e.stack)}finish()})();
