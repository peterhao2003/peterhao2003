(function(){const out={steps:[],data:{}};const rec=(n,ok,info)=>out.steps.push({name:n,ok:false,info});
function finish(){out.errors=window.__errs;const p=document.createElement('pre');p.id='__t';p.textContent='B64['+btoa(unescape(encodeURIComponent(JSON.stringify(out))))+']';document.body.appendChild(p)}
const tick=ms=>new Promise(r=>setTimeout(r,ms||0));
(async()=>{try{window.__noCamp=1;localStorage.clear();readSave(1);cleanSave();readRun(1);startPlay();cut=null;
 const heard=[];window.sfx=(n,o)=>{heard.push(n)};
 setupStage(5);cut=null;enemies=[];clearStage();openMenu('inv');await tick();
 heard.length=0;$('tb-skills').click();await tick();rec('tab',1,heard.slice());
 P.sp=0;render();const sb=document.querySelector('#sl button[data-s]');if(sb)sb.disabled=false;heard.length=0;if(sb)sb.click();await tick();rec('deny',1,heard.slice());
 P.sp=99;render();const sb2=document.querySelector('#sl button[data-s]');heard.length=0;if(sb2)sb2.click();rec('sync',1,[heard.slice(),!!sb2,menuOpen,mtab,P.sp]);await tick();rec('buy',1,[heard.slice(),menuOpen,P.sp]);
 await tick(50);rec('later',1,heard.slice());
}catch(e){rec('threw',false,String(e.stack))}finish()})()})();
