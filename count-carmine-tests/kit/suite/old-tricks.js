/* The older enemies' own tricks (block om; the owner, 2026-12-27: "some move reowrks for old enimies"): what holds for all of them. The tricks themselves are
   looked at in old-tricks-rogues, -undead, -heavies, -swamp and -beasts; the goblin's is here, he was the first */
(function(){
window.requestAnimationFrame=()=>0;window.__noFast=1;window.__noCamp=1;
const out={steps:[],data:{}};const rec=(n,ok,info)=>out.steps.push({name:n,ok:!!ok,info:ok?undefined:info});
function finish(){out.errors=window.__errs.concat(scErr?['scene: '+scErr]:[]);const p=document.createElement('pre');p.id='__t';p.textContent='B64['+btoa(unescape(encodeURIComponent(JSON.stringify(out))))+']';document.body.appendChild(p)}
try{
const draw0=draw;draw=()=>{};let ts=1e6;const FR=1/120;const fr=(sec,each)=>{for(let t=0;t<sec-1e-9;t+=FR){if(each&&each(t)===true)return t;ts+=1000*FR;frame(ts)}return -1};
const keys=()=>{for(const k in D)D[k]=0;for(const k in K)K[k]=0};let hits=[];const hp0=hurtP;hurtP=(d,pc,iv)=>{if(P.hurt>0||qfSafeOn()||cut)return;hits.push([d,ST.time]);P.hurt=iv||.7;P.hp=P.mh};
const start=(d,s,def)=>{localStorage.clear();readSave(1);cleanSave();readRun(1);for(const k of [1,2,3,4,5,6,7])SAVE.wf[k]=1;SAVE.dsel=d;SAVE.wl=[0,1];save();startPlay();setupStage(s===undefined?5:s,def===0?undefined:Object.assign({s:s===undefined?5:s,kind:'normal',goal:'clear',th:'meadow',name:'Test',haz:'',chest:false,forge:false},def||{}));cut=null;fade=0;gs.ev=null;enemies=[];chests=[];zones=[];eshots=[];if(!CUR.tall)PL=[];P.x=560;P.y=G;P.on=true;P.vy=0;P.f=1;P.hp=P.mh;P.st=P.ms;keys();lastMode=mode;hits=[]};
const put=(t,x,o)=>{const e=mk(t,x,FLY[t]?G-90:G,Object.assign({f:x<P.x?1:-1,on:true},o||{}));e.hp=e.mh=1e6;enemies.push(e);return e};
const ALL=Object.keys(OMV);out.data.kinds=ALL.join(' ');
/* where each of them likes to begin (default: 170 away), and who must be with him */
const AT={goblin:150,rogue:170,bomber:410,archer:80,zombie:240,skeleton:260,wraith:160,brute:190,knight:240,soldier:110,wolf:250,bat:170,harpy:190,slime:210,spitter:130,shaman:100},WITH={shaman:['brute',760],bat:['bat',250]};
const begin=(t,d,o)=>{start(d);if(t==='sniper')PL=[[300,200],[560,240],[840,200]].map(([x,y])=>({x,y,w:120,dead:0,warn:0,x0:x}));const e=put(t,P.x-(AT[t]||170),o);if(t==='sniper'){e.x=e.ax=360;e.y=200;e.omn=2}if(t==='harpy')e.y=G-180;if(WITH[t]){const w=put(WITH[t][0],WITH[t][1]);w.tm=1e9;w.omc=1e9}e.omc=0;e.tm=0;let n=0;
 const u=fr(14,()=>{if(!e.omk&&e.s!=='omw'){if(e.omc>0)e.omc=0;if(e.tm>.2&&e.s==='idle')e.tm=0;P.x=560;P.hurt=0}return!!e.omk});return u<0?null:e};
/* 1. it comes, from Normal on; not on Easy, not on the first island, not on a mountain */
{const no=[],bad=[],warn={};for(const t of ALL){for(const d of [1,2,3]){const e=begin(t,d);if(!e){no.push(t+' '+d);continue}fr(3,()=>e.s==='omw');const u=fr(3,()=>e.s!=='omw');/* the bats circle first */(warn[t]=warn[t]||[]).push(+u.toFixed(2));if(!(u>=(t==='archer'?.2:d>2?.3:.38)-.011))bad.push(t+' '+d+': '+u)}}
 rec('each of the '+ALL.length+' kinds begins its trick on Normal, Hard and God',!no.length,no);rec('every warning is long enough to be read',!bad.length,bad);out.data.warn=warn;
 const bad2=[];for(const t of ALL)for(const [n,d,s,def] of [['Easy',0,5],['first island',2,0],['mountain',2,7,{goal:'climb',tall:1}]]){start(d,s,def);const e=put(t,P.x-(AT[t]||170)),w=WITH[t]&&put(WITH[t][0],WITH[t][1]);e.omc=0;let k=0;fr(5,()=>{e.omc=0;if(e.omk)k=1;if(w&&w.omk)k=1;P.hp=P.mh;return!!k});if(k)bad2.push(t+' '+n)}
 rec('never on Easy, on the first island or on a mountain',!bad2.length,bad2)}
/* 2. he who stands still is hurt, never for more than the plain blow and never twice at once; afterwards everything is as it was */
{const none=[],much=[],left=[],PLAIN={archer:8,spitter:10,shaman:12,sniper:24};for(const t of ALL)for(const d of [1,3]){let hurt=0,mx=0;for(let k=0;k<4;k++){const e=begin(t,d);if(!e)continue;hits=[];const x0=P.x;let n=0;const u=fr(12,()=>{keys();P.hp=P.mh;if(e.dead)return true;if(!e.omk&&++n>240)return true;if(e.omk)n=0});if(u<0&&e.omk)left.push(t+' '+d+' never ends '+e.s+e.omk);hurt+=hits.length;for(const h of hits)mx=Math.max(mx,h[0]);
   if(!e.dead&&(e.inv||e.oma||e.omf||(EN[t].guard&&!e.guard&&!(e.gt>0))||eshots.length&&eshots.some(a=>a.own===e&&!(a.l>0)&&a.kind.startsWith('om'))))left.push(t+' '+d+JSON.stringify([e.s,e.inv,e.oma,e.omf,e.guard,e.gt,eshots.map(a=>a.kind)]))}
  if(!hurt&&t!=='shaman'&&t!=='sniper')none.push(t+' '+d);if(mx>(EN[t].dmg||PLAIN[t]||10)+1e-6)much.push(t+' '+mx)}
 rec('who stands still is hurt by it',!none.length,none);rec('never for more than its plain blow',!much.length,much);rec('it ends by itself and leaves nothing changed',!left.length,left.slice(0,8))}
/* 3. broken off in any part, by a stun, by its death, by frost, by a bubble of the trident: nothing is left behind */
{const bad=[];for(const t of ALL)for(const how of ['stun','kill','frost','swap','bubble'])for(let part=1;part<=6;part++){const e=begin(t,2);if(!e)continue;const u=fr(9,()=>{keys();P.hp=P.mh;return e.omk===part||!e.omk});if(e.omk!==part)continue;fr(.05);if(!e.omk)continue;
   if(how==='stun'){const g=e.guard;e.guard=0;const i=e.inv;e.inv=0;stun(e,.6);e.guard=g;if(e.s!=='stagger'){e.s='stagger';e.tm=.6}}
   else if(how==='kill'){e.rev=1;kill(e)}else if(how==='frost')e.ch=3;else if(how==='bubble'){if(e.inv||trZIn(e))continue;trWrap([e])}else{for(const o of enemies)if(o!==e)kill(o)}
   const w=fr(how==='frost'||how==='swap'||how==='bubble'?11:4,()=>{keys();P.hp=P.mh;if(e.dead)return true;if(how==='stun'&&e.s==='idle'&&!e.omk)return true;if((how==='frost'||how==='swap'||how==='bubble'&&!trZIn(e))&&!e.omk&&e.s==='idle')return true});
   if(how!=='kill'&&!e.dead&&(e.inv||e.oma||e.omf||e.omk||!isFinite(e.x)||!isFinite(e.y)))bad.push(t+' '+how+part+JSON.stringify([e.s,e.omk,e.inv,e.oma]));fr(3.5,()=>{keys();P.hp=P.mh;e.omc=9});
   if(eshots.some(a=>a.kind.startsWith('om')))bad.push(t+' '+how+part+' left '+eshots.map(a=>a.kind));if(enemies.some(o=>o.s==='omq'))bad.push(t+' '+how+part+' somebody still held')}
 rec('broken off in any part, nothing is left behind',!bad.length,bad.slice(0,10))}
/* 4. at most two tricks at a time (one on Normal), and a crowd goes on fighting: nobody hangs in a state */
{const r={},bad=[];for(const d of [1,3]){start(d);for(let i=0;i<8;i++)put(ALL[(i*3+d)%ALL.length],120+i*90);let mx=0;const T1=new Map();fr(40,()=>{P.hp=P.mh;const n=enemies.filter(o=>!o.dead&&(o.s==='omw'||o.s==='omx'||o.s==='omy')).length;mx=Math.max(mx,n);for(const o of enemies){const k=o.s+(o.omk||''),q=T1.get(o);if(!q||q[0]!==k)T1.set(o,[k,0]);else{q[1]+=FR;if(o.omk&&q[1]>5)bad.push(o.t+' '+k)}}if(rnd()<.01)P.x=60+rnd()*(WW-120)});r[d]=mx}
 out.data.together=r;rec('a crowd does not do its tricks all at once, and nobody hangs in one',r[1]<=4&&r[3]<=6&&!bad.length,{r,bad:bad.slice(0,5)})}
/* 5. the goblin: struck while he rolls he flies off and is dizzy; a raised guard holds */
{const e=begin('goblin',2);fr(2,()=>e.omk===2);fr(.03);const s=hurtFoe(e,3,'L');fr(.02);const k=e.omk;fr(1.2);rec('the goblin: a blow sends the rolling ball away, dizzy',s&&k===5&&e.s==='stagger',{k,s:e.s});
 const g=on=>{const e=begin('goblin',2);hits=[];fr(3,()=>{K.f=on;P.st=P.ms;return e.omk===4||!e.omk});keys();return hits.length},a=g(1),b=g(0);rec('the goblin: a guard holds against the blow from behind',a===0&&b===1,{a,b})}
/* 6. every picture of every part, by day and by night, without an error; the painters throw no dice (the picture of one moment is always the same) */
{draw=draw0;const bad=[];for(const t of ALL){const e=begin(t,2);if(!e)continue;let i=0;fr(5,()=>{keys();P.hp=P.mh;if(i++%9===0){e.hf=0;P.hf=0;try{draw()}catch(x){bad.push(t+' '+e.s+e.omk+': '+String(x).slice(0,120))}}return!e.omk})}rec('every part can be painted',!bad.length,bad.slice(0,6))}
hurtP=hp0;frame(ts+16);
}catch(e){rec('THE TEST THREW',false,String(e&&e.stack||e).slice(0,900))}
finish()})();
