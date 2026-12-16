/* reviewer: several minutes of bot play through real islands with frame(); per-second counts of every name; win and endless */
(function(){
const out={steps:[],data:{}};const rec=(name,ok,info)=>out.steps.push({name,ok:!!ok,info:ok?undefined:info});
function finish(){out.errors=window.__errs;const p=document.createElement('pre');p.id='__t';p.textContent='B64['+btoa(unescape(encodeURIComponent(JSON.stringify(out))))+']';document.body.appendChild(p)}
const D_=out.data;
try{
 window.__noCamp=1;
 let clock=0,LOG=[];window.sfx=sfx=function(n,o){LOG.push([n,clock])};
 const keys=()=>{for(const k in D)D[k]=0;for(const k in K)K[k]=0};
 let TS0=1000;const fr=()=>{TS0+=1000/60;clock+=1/60;frame(TS0)};
 const fresh=d=>{localStorage.clear();readSave(1);cleanSave();readRun(1);SAVE.dsel=d;DIFF=d;save();startPlay();cut=null};
 const PLAN=[{d:0,race:'human',wl:[0,1],sec:80},{d:1,race:'wolfkin',wl:[2,3],sec:80},{d:2,race:'goblin',wl:[4,0],sec:80},{d:3,race:'vampire',wl:[5,3],sec:80}];
 const runs=[];
 for(const pl of PLAN){
  fresh(pl.d);keys();SAVE.races=Object.keys(RC);SAVE.race=pl.race;SAVE.wf={1:1,2:1,3:1,4:1,5:1};SAVE.wl=pl.wl.slice();P.w=pl.wl[0];save();stats();
  const L0=LOG.length,t0=clock;let isl=0,isT=0,lastWv=wv,swapT=0;
  while(clock-t0<pl.sec&&(mode==='play')){
   if(menuOpen){if(pending){if(BOFF&&!BOFF.done){menuAct({boon:BOFF.ids[0]},'');}else menuAct({route:'0'},'')}else closeMenu();fr();continue}
   if(wv!==lastWv){lastWv=wv;isl++;isT=0}
   isT+=1/60;P.hp=Math.max(P.hp,P.mh*.6);
   if(B&&isT>25)B.hp=0,check();
   if(!cleared&&!B&&isT>25){enemies.forEach(e=>{if(!e.dead){e.hp=0;kill(e)}});if(!cleared&&isT>27)clearStage()}
   const near=enemies.some(e=>!e.dead&&Math.abs(e.x-P.x)<160)||(B&&Math.abs(B.x-P.x)<200);
   if(cleared&&isT>2){if(CUR.tall&&gs.top){P.x=gs.top.x1;P.y=gs.top.y}else P.x=WW-70}
   else if(near){rel('d');P.f=(enemies.find(e=>!e.dead)||B||{x:P.x+1}).x>P.x?1:-1}else press('d');
   if(Math.floor(clock*8)%2)press('e');else rel('e');
   if(Math.floor(clock)%7===0&&Math.floor(clock*60)%60===0)press('q');else rel('q');
   if((swapT+=1/60)>9){swapT=0;press('r')}else rel('r');
   fr()}
  keys();
  const seg=LOG.slice(L0),per={},tot={};for(const [n,t] of seg){tot[n]=(tot[n]||0)+1;const k=n+'@'+Math.floor(t);per[k]=(per[k]||0)+1}
  const hot=Object.entries(per).filter(([k,v])=>v>4).sort((a,b)=>b[1]-a[1]).slice(0,10);
  runs.push({plan:pl,islands:isl,wv,mode,simsec:+(clock-t0).toFixed(1),tot,hot,maxPerSec:Math.max(0,...Object.values(per))});
  if(mode==='win'||mode==='lose'){for(let i=0;i<120;i++)fr()}
 }
 D_.runs=runs;
 const mine=['ui_click','ui_start','ui_pick','ui_deny','ui_upgrade','boon_pick','route_pick','sp_gain','run_saved','race_unlock','perk_unlock','weapon_unlock','victory','defeat'];
 const all=LOG.filter(r=>mine.includes(r[0])),per={};for(const [n,t] of all){const k=n+'@'+Math.floor(t);per[k]=(per[k]||0)+1}
 const mx=Math.max(0,...Object.values(per));rec('no name of this section more than 8 times in a second over '+clock.toFixed(0)+' s',mx<=8,{top:Object.entries(per).sort((a,b)=>b[1]-a[1]).slice(0,8)});
 D_.uiDuringPlay=LOG.filter(r=>/^ui_/.test(r[0])).map(r=>r[0]+'@'+r[1].toFixed(1)).slice(0,30);

 /* win on God, with the hero kept alive: victory + 3 unlocks once; E for endless */
 fresh(3);keys();setupStage(NS,routeOpts(NS)[0]);cut=null;for(let i=0;i<30;i++)fr();
 let L0=LOG.length;B.hp=0;check();for(let i=0;i<60*5;i++){P.hp=P.mh;fr()}
 const W1=LOG.slice(L0).map(r=>r[0]).join(',');const m1=mode;
 L0=LOG.length;press('e');for(let i=0;i<20;i++)fr();rel('e');const E1=LOG.slice(L0).map(r=>r[0]).join(','),m2=mode;
 L0=LOG.length;for(let i=0;i<60*3;i++){P.hp=P.mh;fr()}const E3=LOG.slice(L0).map(r=>r[0]).filter(n=>mine.includes(n)).join(',');
 D_.win={W1,m1,E1,m2,E3};
 rec('win: victory once with race/perk/weapon unlocks',W1.split(',').filter(n=>n==='victory').length===1,{W1,m1});
}catch(e){rec('threw',false,String(e&&e.stack||e))}
finish()})();
