/* The owner, 2026-12-24: "find bugs specially with anuimation or missedplased assersories".
   In the finishers of all eight weapons and the fists, and in the seven scenes in which a boss beats him, his boots stand on the floor when his pose stands:
   in the old game they were up to 14 px in the earth, because the boot could not bend at the ankle. */
(function(){const out={steps:[],data:{}};const rec=(n,ok,info)=>out.steps.push({name:n,ok:!!ok,info:ok?undefined:info});
function finish(){out.errors=window.__errs;const p=document.createElement('pre');p.id='__t';p.textContent='B64['+btoa(unescape(encodeURIComponent(JSON.stringify(out))))+']';document.body.appendChild(p)}
window.requestAnimationFrame=()=>0;
try{window.__noCamp=1;window.__noFast=1;
 /* the game by its real loop, 60 pictures a second, with real keys */
 let ts=1e6;const kev=(t,k)=>document.body.dispatchEvent(new KeyboardEvent(t,{key:k,bubbles:true,cancelable:true})),down=k=>kev('keydown',k),up=k=>kev('keyup',k);
 const frames=(sec,each)=>{for(let t=0;t<sec-1e-9;t+=1/60){if(each&&each(t)===true)break;ts+=1000/60;frame(ts)}},hit=k=>{down(k);frames(1/60);up(k)},keysUp=()=>{for(const k in D)D[k]=0;for(const k in K)K[k]=0};
 const fresh=(w,w2,o)=>{localStorage.clear();readSave(1);cleanSave();readRun(1);for(let k=1;k<8;k++)SAVE.wf[k]=1;SAVE.oq=7;SAVE.wl=[w,w2];SAVE.race=o&&o.race||'human';if(SAVE.race!=='human')SAVE.races=[SAVE.race];SAVE.dsel=0;DIFF=0;cleanSave();save();keysUp();scErr='';oqErr='';startPlay();cut=null;fade=0;lastMode=mode;P.w=w;stats();P.hp=P.mh;P.st=P.ms};
 const empty=d=>{setupStage(5,Object.assign({s:5,kind:'normal',goal:'clear',th:'meadow',name:'Test',haz:'',chest:false,forge:false},d||{}));cut=null;gs.ev=null;fade=0;enemies=[];zones=[];eshots=[];chests=[];PL=[];P.x=600;P.y=G;P.on=true;P.vy=0;P.f=1;P.hurt=0;P.dg=2;P.srX=null;P.cds=P.cds.map(()=>0);P.cdt=P.cdt.map(()=>0)};
 /* the lowest point of each boot in every picture, against what he stands on (the origin of his pose; the real floor while he is moved up or down); only while his pose stands (not in the air, not turned over) */
 let on=0,out1=[],NM='',TM=0,ly=0;const E={},hl0=hxLeg;
 hxLeg=function(hx,hy,t,k,L,fr,vp,al,ab,fx){if(on){const m=g.getTransform(),a=t+k,ax=hx-Math.sin(t)*11-Math.sin(a)*8.6,ay=hy+Math.cos(t)*11+Math.cos(a)*8.6,b=a+(fx||0),q=(x,y)=>{const u=ax+x*Math.cos(b)-y*Math.sin(b),v=ay+x*Math.sin(b)+y*Math.cos(b);return m.b*u+m.d*v+m.f};out1.push(Math.max(q(10.4,5.4),q(-4.4,5.4)))}return hl0.apply(this,arguments)};
 const cc=document.createElement('canvas');cc.width=cc.height=8;const cx=cc.getContext('2d');draw=()=>{};
 const look1=()=>{const z=PZ||(mode==='lose'&&P.scKO)||null;if(!z)return;const zy=z.y||0,mvd1=Math.abs(zy-ly)>.3;ly=zy;const e=E[NM]=E[NM]||{pictures:0,standing:0,deepest:0,at:0};e.pictures++;if(z.air||Math.abs(z.rot||0)>.05||z.sit)return;
  const nu={};for(const q in P)if(typeof P[q]==='number')nu[q]=P[q];const d0=DT,f0=FRD;out1=[];on=1;DT=0;FRD=1;try{onto(cx,()=>{PSMD=1;try{drawP()}finally{PSMD=0}})}finally{DT=d0;FRD=f0;on=0;Object.assign(P,nu)}
  if(out1.length!==2)return;const lo=Math.max(...out1)-P.y-(mvd1?Math.max(0,zy):zy);e.standing++;if(lo>e.deepest){e.deepest=+lo.toFixed(1);e.at=+TM.toFixed(2)}};
 const boss=t=>{const s=t==='count'?NS:+Object.keys(MINI).find(k=>MINI[k]===t);setupStage(s,routeOpts(s)[0]);cut=null;fade=0;P.hp=P.mh;let n=0;while(t==='count'&&B&&B.s==='intro'&&n++<600)step(1/120);P.hp=P.mh;return t==='count'?B:enemies.find(e=>e.mini)};
 for(const [w,w2] of [[0,1],[1,2],[2,3],[3,4],[4,5],[5,0],[6,7],[7,1],['fists',2]]){const f=w==='fists',v=f?4:w;fresh(v,w2);NM='finisher '+w;const o=boss('warlord');P.mh=P.hp=1e6;P.w=v;stats();const nd=()=>{if(f)P.dg=0};nd();frames(.3,nd);o.hp=1;P.x=o.x-60;P.f=1;P.on=true;P.y=G;frames(.1,nd);window.__noCamp=0;nd();hurtFoe(o,9999,'H');
  frames(9,()=>{nd();if(!SCN)return true;TM=SCN.t;look1()});window.__noCamp=1;SCN=null;PZ=null}
 for(const t of ['warlord','archmage','golem','necro','duelist','champion','count']){fresh(0,1);NM='beaten by '+t;const o=boss(t);frames(.4);if(o)o.hp=1e5;P.hp=1;window.__noCamp=0;P.hurt=0;P.dash=0;P.blk=0;let k=0;
  frames(8,()=>{if(mode==='play'&&!SCN&&!P.scKO&&k++<200){P.hurt=0;hurtP(999,1)}TM=SCN?SCN.t:9;look1()});window.__noCamp=1;SCN=null;PZ=null}
 out.data.scenes=E;const K1=Object.keys(E),bad=K1.filter(k=>E[k].deepest>3);
 rec('all 16 scenes have played, each with at least 40 pictures of him standing',K1.length===16&&K1.every(k=>E[k].standing>=40),E);
 rec('his boots are never more than 3 px in the floor while he stands',!bad.length,bad.map(k=>[k,E[k]]));
 rec('no error',!window.__errs.length&&!scErr&&!oqErr,[window.__errs.slice(0,3),scErr,oqErr]);
}catch(e){rec('THE TEST THREW',false,String(e&&e.stack||e).slice(0,900))}
finish()})();
