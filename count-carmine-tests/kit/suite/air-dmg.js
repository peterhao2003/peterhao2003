/* air: the same Air Smash scenarios, run on base.html and on page.html; cmp.py compares the damage per foe (ratio 1.00 to 1.25) */
(function(){
const out={steps:[],data:{}};const rec=(name,ok,info)=>out.steps.push({name,ok:!!ok,info:ok?undefined:info});
function finish(){out.errors=window.__errs;const p=document.createElement('pre');p.id='__t';p.textContent='B64['+btoa(unescape(encodeURIComponent(JSON.stringify(out))))+']';document.body.appendChild(p)}
try{
 window.__noCamp=1;const DT=1/120;
 const fresh=()=>{localStorage.clear();readSave(1);cleanSave();readRun(1);SAVE.dsel=0;DIFF=0;save();startPlay();cut=null};
 const keys=()=>{for(const k in D)D[k]=0;for(const k in K)K[k]=0};
 const def=(s,goal,haz)=>({s,kind:'normal',goal:goal||'clear',th:'meadow',name:'Test',haz:haz||'',chest:false,forge:false});
 const R=[];
 function slam(tag,w,o){o=o||{};fresh();keys();setupStage(7,def(7,o.goal,o.haz));cut=null;gs.ev=null;enemies=[];zones=[];eshots=[];chests=[];PL=[];P.bo={};
  SAVE.wf={1:1,2:1,3:1,4:1,5:1,6:1};SAVE.wl=[w];P.w=w;if(o.vamp)SAVE.race='vampire';if(o.race)SAVE.race=o.race;stats();if(o.combo){P.bo={combo:o.combo};P.cbn=0}P.crit=0;P.hp=P.mh;P.st=P.ms;
  const mkf=(dx,ex)=>{const e=mk('zombie',400+dx,G,Object.assign({tm:99},ex||{}));e.hp=e.mh=1e6;enemies.push(e);return e};
  const fs=[mkf(10),mkf(70),mkf(230),mkf(-70),mkf(-230)];if(o.stag){fs[1].s='stagger';fs[1].tm=9}
  const far=mkf(1200);if(o.dg!==undefined){P.dg=o.dg;far.stuck=2-o.dg}
  if(o.fl&&typeof wtLv!=='undefined'){}
  P.x=400;P.y=G-230;P.on=false;P.vy=0;P.f=1;P.acd=0;P.hurt=0;const st0=P.st;
  press('r');step(DT);rel('r');const sk=P.sk0,cost=+(st0-P.st).toFixed(1),acd=+P.acd.toFixed(1);let t=0,tp=0,dgmin=9,dgmax=-9;
  while(t<3){P.hp=P.mh;P.stun=0;if(P.sk0)tp+=DT;dgmin=Math.min(dgmin,P.dg);dgmax=Math.max(dgmax,P.dg);step(DT);t+=DT}
  R.push([tag,sk,cost+'/'+acd,+tp.toFixed(2),dgmin,dgmax,wtY()===null?0:1].concat(fs.map(e=>+((1e6-e.hp)/P.mul).toFixed(2))))}
 slam('sword',0);slam('spear',1);slam('axe',2);slam('dag2',4);slam('dag1',4,{dg:1});slam('fists',4,{dg:0});slam('rapier',5);slam('trident',6);slam('bow',3);slam('vamp',5,{vamp:1});
 slam('sword-stag',0,{stag:1});slam('axe-stag',2,{stag:1});slam('spear-stag',1,{stag:1});slam('dag-stag',4,{stag:1});
 for(const [n,w] of [['sword',0],['spear',1],['axe',2],['dag',4]]){slam(n+'-sylph',w,{race:'sylph'});slam(n+'-combo',w,{combo:3})}
 slam('sword-flood',0,{haz:'flood',goal:wtGoals[0]});slam('axe-flood',2,{haz:'flood',goal:wtGoals[0]});
 rec('scenarios ran',R.length===24,{});
 const p=document.createElement('pre');p.id='__r';p.textContent='RES'+JSON.stringify(R)+'SER';document.body.appendChild(p);
}catch(e){rec('threw',false,String(e&&e.stack||e))}
finish()})();
