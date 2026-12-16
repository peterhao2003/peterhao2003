/* r-fin: when a finisher ends by itself, the hero stays where the scene last drew him (no jump between the last scene pose and the real hero) */
(function(){
const out={steps:[],data:{}};const rec=(name,ok,info)=>out.steps.push({name,ok:!!ok,info:ok?undefined:info});
function finish(){out.errors=window.__errs;const p=document.createElement('pre');p.id='__t';p.textContent='B64['+btoa(unescape(encodeURIComponent(JSON.stringify(out))))+']';document.body.appendChild(p)}
try{window.requestAnimationFrame=()=>0;window.__noFast=1;const DT=1/120;
 const keys=()=>{for(const k in D)D[k]=0;for(const k in K)K[k]=0};
 const fresh=d=>{window.__noCamp=1;localStorage.clear();readSave(1);cleanSave();readRun(1);SAVE.dsel=d;DIFF=d;save();startPlay();cut=null};
 const arm=(w,o)=>{if(w==='fists'){SAVE.wf[4]=1;P.w=4;stats();P.dg=0;if(o===B){B.stuck=1;knives.push({x:B.x+300,y:G-40,vx:900,vy:0,a:0,tr:0,d:16,k:'D',dag:1,hit:[]})}else{o.stuck=1;drops.push({x:o.x-150,y:G-2,vy:0,on:true})}}else{SAVE.wf[w]=1;P.w=w;stats();if(w===4)P.dg=2}};
 out.data.j={};
 for(const w of (window.__jW||[0,1,2,3,4,5,6,'fists']))for(const b of ['warlord','archmage','golem','necro','duelist','champion','count'])for(const side of [1,-1]){
  let o;if(b==='count'){fresh(2);keys();setupStage(NS,routeOpts(NS)[0]);cut=null;B.s='idle';B.t=9;B.x=560;B.y=G-34;B.ph=3;B.guard=0;o=B}
  else{fresh(0);keys();setupStage(+Object.keys(MINI).find(k=>MINI[k]===b));cut=null;gs.ev=null;o=enemies.find(e=>e.mini);o.x=500;o.y=G;o.s='idle';o.tm=9;o.inv=0;o.guard=0;o.esh=0;eshots=[];zones=[]}
  P.x=o.x-side*80;P.y=G;P.on=true;P.vy=0;P.f=side;arm(w,o);o.hp=1;window.__noCamp=0;hurtFoe(o,999,'H');
  let last=null,n=0;while(SCN&&n<1200){step(DT);n++;if(SCN&&PZ)last=P.x+(PZ.x||0)}
  window.__noCamp=1;const jump=last===null?0:Math.abs(P.x-last);const tag=w+' '+b+' side '+side;out.data.j[tag]=Math.round(jump);
  rec(tag+': no jump at the end (<=2 px)',jump<=2,{jump,last,px:P.x})}
}catch(e){rec('threw',false,String(e&&e.stack||e))}
finish()})();
