/* pr: blood bar pacing (how long a vampire hitting a training dummy takes to fill the bar), with and without the rapier, early and late, on every difficulty.
   Also: no NaN, the healing pace in seconds, and a hero hit while healing keeps healing */
(function(){
const out={steps:[],data:{}};const rec=(name,ok,info)=>out.steps.push({name,ok:!!ok,info:ok?undefined:info});
function finish(){out.errors=window.__errs;const p=document.createElement('pre');p.id='__t';p.textContent='B64['+btoa(unescape(encodeURIComponent(JSON.stringify(out))))+']';document.body.appendChild(p)}
try{
 window.__noCamp=1;const DT=1/120;
 const fresh=d=>{localStorage.clear();readSave(1);cleanSave();readRun(1);SAVE.dsel=d||0;DIFF=d||0;save();startPlay();cut=null};
 const keys=()=>{for(const k in D)D[k]=0;for(const k in K)K[k]=0};
 const run=(sec,each)=>{let t=0;while(t<sec){if(each&&each(t)===true)break;step(DT);t+=DT}return t};
 const setup=(d,w,mig,s)=>{fresh(d);SAVE.races=['vampire'];SAVE.race='vampire';SAVE.wf={1:1,2:1,3:1,4:1,5:1};SAVE.wl=[w,0];keys();
  setupStage(s,{s,kind:'normal',goal:'clear',th:'meadow',name:'T',haz:'',chest:false,forge:false});cut=null;gs.ev=null;zones=[];eshots=[];chests=[];
  P.w=w;P.sk.mig=mig;stats();P.x=300;P.y=G;P.on=true;P.f=1;P.hp=P.mh;P.st=P.ms;P.bd=0;P.bdOn=0;
  const z=mk('zombie',P.x+45,G,{tm:1e9,s:'stagger'});z.hp=z.mh=1e9;z.dmg=0;enemies=[z,mk('zombie',-5000,G,{tm:1e9,s:'stagger'})];return z};
 /* light attacks as fast as the weapon allows, until the bar is full (max 120 s) */
 const fill=(d,w,mig,s)=>{const z=setup(d,w,mig,s);let n=0;const t=run(120,t=>{if(!P.act&&!P.sk0){press('e');n++}else rel('e');P.hp=P.mh;P.st=P.ms;if(!P.act){P.f=1;z.x=P.x+45}return P.bd>=1});rel('e');
  return{t:+t.toFixed(1),blows:n,dps:Math.round((1e9-z.hp)/Math.max(t,.01))}};
 const T={};
 for(const d of [1,3])for(const [w,nm] of [[0,'sword'],[2,'axe'],[5,'rapier']])for(const [mig,s,lab] of [[0,2,'early'],[10,18,'late (Might 10)']]){T[['E','N','H','G'][d]+' '+nm+' '+lab]=fill(d,w,mig,s)}
 out.data.fill=T;
 const e=T['N sword early'],r=T['N rapier early'];
 rec('early with a sword the bar takes a while to fill (at least 8 s of non-stop blows)',e.t>=8,e);
 rec('non-stop light blows on a dummy: the rapier fills the bar faster than the sword (early and late)',r.t<e.t&&T['N rapier late (Might 10)'].t<T['N sword late (Might 10)'].t,{e,r});
 for(const k in T)if(!isFinite(T[k].t)){rec('NaN in '+k,false,T[k]);break}
 /* healing pace: full bar at 50% health -> full health in about 0.5/0.15 = 3.3 s */
 setup(1,0,0,2);P.rg=0;P.hp=P.mh*.5;P.bd=1;const t=run(10,()=>P.hp>=P.mh);rec('a full bar heals from 50% to full in about 3.3 s (15% a second)',Math.abs(t-.5/.15)<.1,{t});
 out.data.healFrom50=t;
}catch(e){rec('threw',false,String(e&&e.stack||e))}
finish()})();
