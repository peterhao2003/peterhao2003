/* gameplay must not change: the same scripted throws on v141.html and anim.html must give the same numbers.
   Records, step by step: every projectile (x, y, vx, vy, damage, kind), the recharge timers, daggers in hand, the foe's health and stuck daggers */
(function(){const out={steps:[],data:{}};const rec=(n,ok,info)=>out.steps.push({name:n,ok:!!ok,info:ok?undefined:info});
function finish(){out.errors=window.__errs;const p=document.createElement('pre');p.id='__t';p.textContent='B64['+btoa(unescape(encodeURIComponent(JSON.stringify(out))))+']';document.body.appendChild(p)}
const r2=v=>v===undefined?null:Math.round(v*100)/100;
let foe=null,fx0=0;const log=[];
function setup(w,race,f){window.__noCamp=1;localStorage.clear();readSave(1);cleanSave();SAVE.wf[4]=1;SAVE.wf[5]=1;SAVE.wl=[w,w===0?1:0];SAVE.race=race||'human';if(race&&!SAVE.races.includes(race))SAVE.races.push(race);
 startPlay();cut=null;enemies=[];eshots=[];zones=[];chests=[];P.w=w;stats();P.x=600;P.y=G;P.on=true;P.vy=0;P.f=f||1;P.dg=2;P.kt=0;P.ktk=0;P.st=P.ms;
 foe=mk('golem',P.x+P.f*230,G,{});foe.hp=foe.mh=1e9;foe.tm=99;foe.ng=99;enemies.push(foe);fx0=foe.x;tick(20)}
function tick(n){for(let i=0;i<n;i++){foe.x=fx0;foe.s='idle';foe.tm=99;foe.cd=99;P.hurt=0;step(1/60);T+=1/60;DT=1/60;draw();fxStep(1/60)}}
function snap(tag,n){for(let i=0;i<n;i++){tick(1);log.push([tag,i,P.kt,r2(P.ktk),P.ktM,P.ktkM,P.dg,P.act,r2(P.x),r2(foe.hp),foe.stuck|0,knives.map(k=>[r2(k.x),r2(k.y),r2(k.vx),r2(k.vy),r2(k.d),k.k,k.dag|0,k.orb|0,r2(k.tr)])].map(v=>JSON.stringify(v)).join(' '))}}
function q(){press('q');tick(1);rel('q')}
try{
 setup(0);q();snap('knife',40);
 setup(0,'human',-1);q();snap('knifeL',40);
 setup(4);q();snap('dag1',30);tick(10);q();snap('dag2',40);
 setup(5,'vampire');q();snap('orb',90);
 setup(0);press('q');tick(1);rel('q');press('e');tick(1);rel('e');snap('q-then-e',3);
 setup(4);press('q');tick(1);rel('q');press('e');tick(1);rel('e');snap('dag-q-then-e',3);
 setup(2);P.y=G-120;P.on=false;P.vy=-50;q();snap('air-knife',40);
 rec('ran',true);out.data.log=log;
}catch(e){rec('threw',false,String(e.stack||e))}finish()})();
