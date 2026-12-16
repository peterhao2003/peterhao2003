/* rs: sounds that come from frame() and from clicks: the defeat and victory jingles around the scenes, every camp and title button
   (how many names one click plays), and the camp unrolling. sfx is replaced by a recorder. */
(function(){const out={steps:[],data:{}};const rec=(n,ok,info)=>out.steps.push({name:n,ok:!!ok,info:ok?undefined:info});
function finish(){out.errors=window.__errs;const p=document.createElement('pre');p.id='__t';p.textContent='B64['+btoa(unescape(encodeURIComponent(JSON.stringify(out))))+']';document.body.appendChild(p)}
try{
 window.requestAnimationFrame=()=>0;window.__noFast=1;
 let L=[];const S0=sfx;sfx=(n,o)=>{L.push([n,mode,!!SCN,menuOpen?mtab:''])};
 let ts=1e6;const fr=(sec,each)=>{let t=0;while(t<sec){if(each&&each(t)===true)break;ts+=1000/60;frame(ts);t+=1/60}return t};
 const keys=()=>{for(const k in D)D[k]=0;for(const k in K)K[k]=0};
 const fresh=d=>{window.__noCamp=1;localStorage.clear();readSave(1);cleanSave();readRun(1);SAVE.dsel=d||0;DIFF=d||0;save();startPlay();cut=null};
 const names=()=>L.map(x=>x[0]);
 /* 1. the hero dies to a mini boss with scenes on: the execution, then the Defeated screen */
 fresh();keys();setupStage(4);cut=null;fr(.2);const o=enemies.find(e=>e.mini);o.x=P.x+90;o.s='idle';o.tm=99;
 window.__noCamp=0;L=[];P.hurt=0;P.hp=1;hurtP(9999);const atStart=names().slice();
 fr(9,()=>mode==='lose'&&!SCN);const atEnd=L.slice();fr(1);
 const dIdx=L.map((x,i)=>x[0]==='defeat'?i:-1).filter(i=>i>=0);
 out.data.exe={atStart,defeats:dIdx.map(i=>L[i]),n:L.length};
 rec('an execution: the defeat jingle plays once, on the Defeated screen (not during the scene)',dIdx.length===1&&!L[dIdx[0]][2]&&L[dIdx[0]][1]==='lose',{atStart,defeats:dIdx.map(i=>L[i])});
 /* 2. the Count beaten with scenes on: the finisher, the dying, then the win */
 fresh();keys();setupStage(NS);cut=null;fr(.2);window.__noCamp=0;L=[];B.hp=0;check();const kill0=names().slice();
 fr(14,()=>mode==='win');fr(1);out.data.win={kill0,all:names()};
 rec('the Count beaten: victory once',names().filter(n=>n==='victory').length===1,names());
 window.__noCamp=1;
 /* 3. camp clicks: how many names one click plays */
 fresh();keys();setupStage(5);cut=null;enemies=[];clearStage();P.sp=50;fr(.1);L=[];openMenu('inv');fr(.1);out.data.open=names();
 const per={},multi=[];const tabs=['inv','sk','race','run','save','sound'];
 for(const t of tabs){L=[];const b=document.querySelector('[data-tab="'+t+'"]')||document.getElementById('tb-'+t);if(b)b.click();per['tab '+t]=names()}
 openMenu('sk');let i=0;for(const b of [...document.querySelectorAll('#menu button')].slice(0,40)){if(b.dataset.tab||b.closest('#tab-sound'))continue;L=[];try{b.click()}catch(e){}const n=names();const k=(b.textContent||'').trim().slice(0,28)+' '+JSON.stringify(b.dataset).slice(0,60);per[k]=n;if(n.length>1)multi.push([k,n]);if(++i>25)break}
 out.data.camp=per;rec('one camp click plays at most one name',!multi.length,multi.slice(0,10));
 L=[];closeMenu();fr(.1);out.data.close=names();
 sfx=S0;
}catch(e){rec('threw',false,String(e&&e.stack||e))}
finish()})();
