(function(){
const out={steps:[],data:{}};const rec=(name,ok,info)=>out.steps.push({name,ok:!!ok,info:ok?undefined:info});
function finish(){out.errors=window.__errs;const p=document.createElement('pre');p.id='__t';p.textContent='B64['+btoa(unescape(encodeURIComponent(JSON.stringify(out))))+']';document.body.appendChild(p)}
try{
 window.__noCamp=1;const DT=1/120;
 const fresh=()=>{localStorage.clear();readSave(1);cleanSave();readRun(1);SAVE.dsel=0;DIFF=0;save();startPlay();cut=null};
 const ground=x=>{P.x=x;P.y=G;P.on=true;P.vy=0;P.jc=0;P.ivx=0};
 const safe=()=>{P.mh=1e7;P.hp=P.mh;P.st=P.ms;P.stun=0};
 const keys=()=>{for(const k in D)D[k]=0;for(const k in K)K[k]=0};
 const run=(sec,each)=>{let t=0;while(t<sec){safe();if(each)each(t);step(DT);t+=DT}};
 const miniIsle=(s,d)=>{fresh();keys();DIFF=d||0;SAVE.dsel=DIFF;setupStage(s,routeOpts(s)[0]);cut=null;zones=[];eshots=[];P.bo={};stats();safe();P.hurt=0;P.tgh=0;ground(300);P.f=1;const m=enemies.find(e=>e.mini);m.s='idle';m.tm=99;m.ng=0;return m};
 const S={4:'warlord',8:'archmage',12:'golem',15:'necro',18:'duelist',21:'champion'};
 const R={};
 const check=(key,m)=>{let t=0,idle=-1;while(t<5){safe();step(DT);t+=DT;if(m.s==='idle'&&idle<0)idle=t}
  R[key]={idle:+idle.toFixed(2),s:m.s,roll:m.roll,inv:m.inv,run:!!m.run,x:Math.round(m.x),y:Math.round(m.y),fin:[m.x,m.y,m.hp,m.tm].every(Number.isFinite)}};
 /* interrupt every run move with: roar, guard break, quake stagger, parry */
 const moves={4:['charge','leap','cleave'],12:['roll'],18:['dash','combo','vanish'],21:['bash','combo','leap']};
 for(const s in moves)for(const mv of moves[s])for(const how of ['roar','quake','dots']){
  const m=miniIsle(+s,0);m.x=P.x+(mv==='roll'||mv==='charge'||mv==='bash'||mv==='dash'?300:60);m.f=-1;m.guard=0;if(m.t==='champion'&&how==='roar'){m.ph=2;m.noG=1}
  m.s='wind';MV[mv].go(m);run(.2);
  if(how==='roar'){m.hp=m.mh*(1-m.ph/MB[m.t].ph)-1;m.inv=0;hurtFoe(m,1,'X')}
  else if(how==='quake'){m.inv=0;if(!m.dead&&m.s!=='roar'){m.s='stagger';m.tm=1;m.run=null;m.inv=0}}
  else{m.bl=3;m.bld=1}
  check(s+mv+how,m)}
 /* vanish plus bleed killing it while invisible */
 {const m=miniIsle(18,0);m.x=P.x+100;MV.vanish.go(m);m.hp=1;m.bl=3;m.bld=50;run(.2);const inv=m.inv,dead=m.dead;run(1);R.vanishKill={inv,dead,cleared,ch:chests.length,left:enemies.filter(e=>!e.dead).length}}
 /* death with minions */
 {const m=miniIsle(15,0);m.ph=2;MV.summon.go(m);MV.wraiths.go(m);const z=mk('zombie',500,G,{boss:1,sm:m});enemies.push(z);z.hp=0;kill(z);run(.1);const zs=z.s;
  enemies.filter(e=>e.sm===m)[0].stuck=1;const dg0=P.dg;P.dg=1;m.hp=1;hurtFoe(m,50,'H');step(DT);const c1=cleared;run(2);R.necro={zs,c1,cleared,left:enemies.filter(e=>!e.dead).length,dg:P.dg,drops:drops.length,es:eshots.length,zn:zones.length,tm:timers.length}}
 /* death during wind-up */
 for(const mv of ['floor','slam','upcut','beam','circles','stars','spikes','rain','bolts','boulder']){const m=miniIsle(mv==='beam'?21:mv==='spikes'?15:mv==='rain'?8:mv==='boulder'?12:4,0);m.ph=2;m.x=P.x+80;m.f=-1;m.s='wind';m.tm=.7;if(MV[mv].pre)MV[mv].pre(m);if(mv==='beam'||mv==='rain'||mv==='bolts'||mv==='boulder'||mv==='spikes')MV[mv].go(m);const hp0=P.hp;m.hp=1;hurtFoe(m,50,'X');let hits=0;const H0=P.hp;run(2);R['die_'+mv]={z:zones.length,e:eshots.length,t:timers.length,lost:H0-P.hp}}
 out.data.R=R;
 const bad=Object.entries(R).filter(([k,v])=>(v.fin===false)||(v.idle!==undefined&&(v.idle<0||v.roll||v.inv||v.run))||(v.lost>0));
 rec('all fine',!bad.length,bad);
}catch(err){rec('harness ran without throwing',false,String(err&&err.stack||err))}
finish()})();
