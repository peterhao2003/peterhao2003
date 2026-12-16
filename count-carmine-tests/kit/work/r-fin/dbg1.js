(function(){const out={steps:[],data:{}};function finish(){out.errors=window.__errs;const p=document.createElement('pre');p.id='__t';p.textContent='B64['+btoa(unescape(encodeURIComponent(JSON.stringify(out))))+']';document.body.appendChild(p)}
try{window.requestAnimationFrame=()=>0;window.__noFast=1;
window.__noCamp=1;localStorage.clear();readSave(1);cleanSave();readRun(1);SAVE.dsel=0;DIFF=0;save();startPlay();cut=null;
setupStage(NS,routeOpts(NS)[0]);cut=null;B.s='idle';B.t=9;B.x=560;B.y=G-34;B.ph=3;B.guard=0;P.x=480;P.y=G;P.on=true;P.f=1;SAVE.wf[4]=1;P.w=4;stats();P.dg=1;B.stuck=1;
const st=[];const ft=g.fillText;g.fillText=function(t){if(SCN&&/^E  /.test(String(t))&&st.length<3)st.push(String(t)+' '+new Error().stack.split('\n').slice(1,5).join(' / '));return ft.apply(this,arguments)};
out.data.wrapped=String(prompt).slice(0,60);
B.hp=1;window.__noCamp=0;hurtFoe(B,999,'H');out.data.scn=!!SCN;let n=0;while(SCN&&n<900){step(1/120);if(n%10==0)draw();n++}
out.data.st=st;
}catch(e){out.data.err=String(e.stack)}finish()})();
