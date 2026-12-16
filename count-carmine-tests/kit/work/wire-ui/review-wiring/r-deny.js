/* reviewer: which camp refusals can a real click reach (disabled buttons send no click); shop-bought perk; a second Count win */
(function(){
const out={steps:[],data:{}};const rec=(name,ok,info)=>out.steps.push({name,ok:!!ok,info:ok?undefined:info});
function finish(){out.errors=window.__errs;const p=document.createElement('pre');p.id='__t';p.textContent='B64['+btoa(unescape(encodeURIComponent(JSON.stringify(out))))+']';document.body.appendChild(p)}
const D_=out.data;
try{
 window.__noCamp=1;let REC=[];window.sfx=sfx=function(n,o){REC.push(n)};const take=()=>{const r=REC.join(',');REC=[];return r};
 const keys=()=>{for(const k in D)D[k]=0;for(const k in K)K[k]=0};
 let TS0=1000;const frames=sec=>{const n=Math.round(sec*60);for(let i=0;i<n;i++){TS0+=1000/60;P.hp=P.mh;frame(TS0)}};
 const fresh=d=>{localStorage.clear();readSave(1);cleanSave();readRun(1);SAVE.dsel=d||0;DIFF=d||0;save();startPlay();cut=null};
 const def=(s,goal,t)=>({s,kind:'normal',goal:goal||'clear',th:t||'meadow',name:'Test',haz:'',chest:false,forge:false});
 const stage=(s,goal,d)=>{fresh(d);keys();setupStage(s,def(s,goal));cut=null;gs.ev=null;enemies=[];zones=[];eshots=[];chests=[];P.x=400;P.y=G;P.on=true;P.vy=0;P.hp=P.mh;P.st=P.ms};
 /* click a camp button the way a player does: returns the sound names, or DISABLED / NOBUTTON */
 const clickM=(tab,sel)=>{mtab=tab;render();const b=$('menu').querySelector(sel);if(!b)return 'NOBUTTON';REC=[];b.click();const r=take();return (b.disabled?'DISABLED:':'')+(r||'(silent)')};
 const R={};
 stage(3,'clear');clearStage();frames(.1);openMenu('skills');frames(.1);take();
 P.sp=0;R.skillNoPoints=clickM('skills','#sl [data-s]');
 SAVE.perks=Object.keys(PK).slice(0,3);Object.keys(PK).forEach(k=>SAVE.pl[k]=1);P.pk=SAVE.perks.slice(0,2);SAVE.pe=P.pk.slice();
 R.perkLevelNoPoints=clickM('inv','[data-pu]');
 R.thirdPerk=clickM('inv','[data-p="'+SAVE.perks[2]+'"]');
 SAVE.relics=Object.keys(RL).slice(0,4);P.eq=SAVE.relics.slice(0,relCap());SAVE.eq=P.eq.slice();
 R.relicFull=clickM('inv','[data-r="'+SAVE.relics[3]+'"]');
 const sk=Object.keys(SH)[0];SAVE.shs[sk]=1;R.shieldLevelNoPoints=clickM('inv','[data-shu="'+sk+'"]');
 const ak=Object.keys(AR)[0];SAVE.ar[ak]=1;SAVE.mat.iron=0;R.armourNoIron=clickM('inv','[data-aru="'+ak+'"]');
 SAVE.wf={1:1,2:1,3:1};SAVE.wl=[0,1];stats();R.thirdWeapon=clickM('inv','[data-wc="2"]');
 SAVE.wl=[0];P.w=0;stats();R.putAwayLast=clickM('inv','[data-wc="0"]');
 SAVE.races=['human'];R.lockedRace=clickM('race','[data-race="wolfkin"]');
 closeMenu();
 /* mid-island: gear locked */
 stage(3,'clear');frames(.1);SAVE.perks=Object.keys(PK).slice(0,3);P.pk=[];openMenu('inv');frames(.1);take();
 R.gearMidIsland=clickM('inv','[data-p]');closeMenu();
 D_.refusals=R;
 /* shop: buy a new perk (a permanent unlock) */
 stage(3,'clear');clearStage();frames(3);take();P.sp=999;const pk=Object.keys(PK).find(k=>!SAVE.perks.includes(k));
 CUR.shop=[{k:'gear',id:pk,cost:5}];REC=[];buy(0);D_.shopPerk={pk,names:take(),owned:SAVE.perks.includes(pk)};
 /* Count falls twice on Hard, hero kept alive */
 fresh(2);keys();setupStage(NS,routeOpts(NS)[0]);cut=null;frames(.5);take();B.hp=0;check();frames(4);const w1=take(),m1=mode;
 mode='play';lastMode='play';setupStage(NS,routeOpts(NS)[0]);cut=null;frames(.5);take();B.hp=0;check();frames(4);D_.win={w1,m1,w2:take(),m2:mode};
}catch(e){rec('threw',false,String(e&&e.stack||e))}
finish()})();
