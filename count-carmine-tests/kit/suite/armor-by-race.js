/* armor looks different for every race (the owner, 2026-12-24: "could you make it so that diffrent races have diffrent armor?" ... "i mean the skills are the same but they look diffrent" ... "based on their race"):
   each of the four pieces has a look of its own for each of the six races at each of the four stages, on the anvil and on the body, and nothing but the looks changes */
(function(){const out={steps:[],data:{}};const rec=(n,ok,info)=>out.steps.push({name:n,ok:!!ok,info:ok?undefined:info});
function finish(){out.errors=window.__errs;const p=document.createElement('pre');p.id='__t';p.textContent='B64['+btoa(unescape(encodeURIComponent(JSON.stringify(out))))+']';document.body.appendChild(p)}
window.requestAnimationFrame=()=>0;
try{window.__noCamp=1;window.__noFast=1;const NEW=typeof rvUse!=='undefined';rec('the build knows the armor of the races',NEW);const RCS=Object.keys(RC),PCS=(typeof ARP!=="undefined"?ARP:Object.keys(AR));
 const fresh=(race,st)=>{localStorage.clear();readSave(1);cleanSave();readRun(1);if(race!=='human')SAVE.races=[race];SAVE.race=race;SAVE.al={};if(st)for(const k of PCS){SAVE.ar[k]=1;SAVE.aw.push(k);SAVE.al[k]=st-1}SAVE.wl=[0];cleanSave();save();startPlay();cut=null;setupStage(5,{s:5,kind:'normal',goal:'clear',th:'meadow',name:'Test',haz:'',chest:false,forge:false});cut=null;gs.ev=null;fade=0;enemies=[];stats();P.x=400;P.y=G;P.on=true;P.f=1;T=.4;P.wt=0};
 const hash=c=>{const d=c.getContext('2d').getImageData(0,0,c.width,c.height).data;let h=0,n=0;for(let i=0;i<d.length;i++){h=(h*31+d[i])>>>0;if(i%4===3&&d[i]>40)n++}return[h,n]};
 const pic=fn=>{const c=document.createElement('canvas');c.width=c.height=360;const x=c.getContext('2d');x.scale(3,3);onto(x,()=>{g.translate(60,86);fn()});return hash(c)};
 let dice=0;const r0=Math.random;
 /* 1. the piece alone, as the forge shows it */
 if(NEW){fresh('human',1);const same=[],empty=[];for(const k of PCS)for(let st=1;st<=4;st++){const H=RCS.map(rc=>pic(()=>axPiece(k,st,{rc})));H.forEach((h,i)=>{if(h[1]<300)empty.push([k,st,RCS[i],h[1]]);for(let j=0;j<i;j++)if(H[j][0]===h[0])same.push([k,st,RCS[j],RCS[i]])})}
  rec('each piece at each stage looks different for each of the six races ('+PCS.length*4*RCS.length+' pictures)',!same.length&&!empty.length,{same:same.slice(0,6),empty:empty.slice(0,6)})}
 /* 2. on the body, and what the pieces do */
 {const L={},S0={};for(const rc of RCS){L[rc]=[];S0[rc]=[];for(let st=0;st<=4;st++){fresh(rc,st);L[rc].push(pic(()=>{const x=P.x,y=P.y;P.x=0;P.y=0;try{drawP()}finally{P.x=x;P.y=y}})[0]);S0[rc].push([+P.red.toFixed(4),+(P.spd/(P.vamp?1:1)).toFixed(1)])}}
  rec('on the body every stage of every race is a picture of its own',RCS.every(rc=>new Set(L[rc]).size===5)&&new Set(RCS.flatMap(rc=>L[rc])).size===RCS.length*5,L);
  const f=RCS.map(rc=>S0[rc].map(v=>+(v[0]/S0[rc][0][0]).toFixed(3)).join());out.data.less=f;rec('it stops what it always did (for a vampire less, as before)',f.every((v,i)=>v===(RCS[i]==='vampire'?'1,0.7,0.575,0.45,0.325':'1,0.55,0.35,0.25,0.25')),f)}
 /* 3. names and prices */
 rec('names and prices do not know the race',PCS.every(k=>typeof AR[k].n==='string'&&!/vampire|wolf|goblin|sylph|fish/i.test(AR[k].n)),PCS.map(k=>AR[k].n));
 /* 4. the throne */
 {const H=RCS.map(rc=>{fresh(rc,3);return pic(()=>{g.scale(.5,.5);vtHero(0,30,1)})[0]});rec('on the throne all six differ too',new Set(H).size===6,H)}
 /* 5. no dice while painting */
 if(NEW){fresh('goblin',4);Math.random=function(){dice++;return r0()};try{for(const rc of RCS)for(const k of PCS)pic(()=>axPiece(k,4,{rc}))}finally{Math.random=r0}rec('painting it throws no dice',dice===0&&!/\brnd\(/.test(rvUse.toString()),dice)}
 rec('no error',!window.__errs.length&&!scErr,[window.__errs,scErr]);
}catch(e){rec('THE TEST THREW',false,String(e&&e.stack||e).slice(0,900))}
finish()})();
