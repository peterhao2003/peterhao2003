/* reviewer: camp close after a stay, mass kills (sp_gain rate), the sylph climb clear, a God-mode Count fall in one tick */
(function(){
const out={steps:[],data:{}};const rec=(name,ok,info)=>out.steps.push({name,ok:!!ok,info:ok?undefined:info});
function finish(){out.errors=window.__errs;const p=document.createElement('pre');p.id='__t';p.textContent='B64['+btoa(unescape(encodeURIComponent(JSON.stringify(out))))+']';document.body.appendChild(p)}
const D_=out.data;
try{
 window.__noCamp=1;let REC=[];window.sfx=sfx=function(n,o){REC.push(n)};const take=()=>{const r=REC.join(',');REC=[];return r};
 const keys=()=>{for(const k in D)D[k]=0;for(const k in K)K[k]=0};
 let TS0=1000;const frames=sec=>{const n=Math.round(sec*60);for(let i=0;i<n;i++){TS0+=1000/60;frame(TS0)}};
 const fresh=d=>{localStorage.clear();readSave(1);cleanSave();readRun(1);SAVE.dsel=d||0;DIFF=d||0;save();startPlay();cut=null};
 const def=(s,goal,t)=>({s,kind:'normal',goal:goal||'clear',th:t||'meadow',name:'Test',haz:'',chest:false,forge:false});
 const stage=(s,goal,d)=>{fresh(d);keys();setupStage(s,def(s,goal));cut=null;gs.ev=null;enemies=[];zones=[];eshots=[];chests=[];P.x=400;P.y=G;P.on=true;P.vy=0;P.hp=P.mh;P.st=P.ms};
 /* camp: stay 4 s, buy a skill level, close */
 stage(3,'clear');clearStage();P.sp=300;frames(3);take();openMenu('skills');frames(4);take();
 menuAct({s:SK[0].k},'');const buy=take();frames(1);take();closeMenu();const close=take();
 /* same, but only equip a perk */
 frames(3);take();openMenu('inv');frames(4);SAVE.perks=Object.keys(PK).slice(0,3);P.pk=[];menuAct({p:SAVE.perks[0]},'');const eq=take();closeMenu();const close2=take();
 D_.camp={buy,close,eq,close2};
 /* mass kills: 60 weak foes die at random over 3 s */
 stage(6,'clear');frames(.5);take();const ks=[];for(let i=0;i<60;i++){const e=mk('slime',P.x+40,G,{tm:99});enemies.push(e);ks.push([Math.random()*3,e])}
 let t=0;const per={};let REC2=[];window.sfx=sfx=function(n){REC2.push([n,Math.floor(t)])};
 while(t<4){for(const [kt,e] of ks)if(!e.dead&&kt<=t){e.hp=0;kill(e)}TS0+=1000/60;t+=1/60;P.hp=P.mh;frame(TS0)}
 REC2.forEach(([n,s])=>{const k=n+'@'+s;per[k]=(per[k]||0)+1});D_.massKill={per,sp:P.sp};
 window.sfx=sfx=function(n,o){REC.push(n)};
 /* climb island cleared: sylph unlock tick */
 stage(6,'climb');frames(3);take();SAVE.races=SAVE.races.filter(k=>k!=='sylph');clearStage();D_.climbClear=take();
}catch(e){rec('threw',false,String(e&&e.stack||e))}
finish()})();
