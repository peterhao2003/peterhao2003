/* wire-world twin run: the same seeded scenarios on base.html and on page.html must leave the game in exactly the same state
   (the sound calls change nothing). Run on the *-seed.html copies made by twin.sh, then compare the printed digests. */
(function(){
const out={steps:[],data:{}};const rec=(name,ok,info)=>out.steps.push({name,ok:!!ok,info:ok?undefined:info});
function finish(){out.errors=window.__errs;const p=document.createElement('pre');p.id='__t';p.textContent='B64['+btoa(unescape(encodeURIComponent(JSON.stringify(out))))+']';document.body.appendChild(p)}
try{
 window.__noCamp=1;const DT=1/120;
 const fresh=d=>{localStorage.clear();readSave(1);cleanSave();readRun(1);SAVE.dsel=d||0;DIFF=d||0;save();startPlay();cut=null};
 const keys=()=>{for(const k in D)D[k]=0;for(const k in K)K[k]=0};
 const def=(s,goal,t,haz)=>({s,kind:'normal',goal:goal||'clear',th:t||'meadow',name:'Test',haz:haz||'',chest:false,forge:false});
 const real=(s,goal,t,haz)=>{fresh(0);keys();setupStage(s,def(s,goal,t,haz));cut=null};
 const run=(sec,each)=>{let t=0;while(t<sec){if(each&&each(t)===true)break;step(DT);t+=DT}return t};
 const r2=v=>typeof v==='number'?Math.round(v*1000)/1000:v;
 const dig=()=>JSON.stringify({P:[P.x,P.y,P.hp,P.sp,P.st,P.on,P.f].map(r2),mode,cleared,exit,GX0:r2(GX0),hz,NTOT,
  E:enemies.map(e=>[e.t,r2(e.x),r2(e.y),r2(e.hp),e.dead|0,e.s]),Z:zones.map(z=>[r2(z.x),r2(z.t),z.bolt|0]),PL:PL.map(p=>[r2(p.x),r2(p.dead),r2(p.warn),r2(p.ct||0)]),
  gs:JSON.stringify(gs,(k,v)=>k==='list'?(v&&v.length):r2(v)),mat:SAVE.mat,FG:FG&&[FG.p,FG.n,FG.hot,FG.done].map(r2),fx:fx.length,ri:rnd()});
 const D0={};
 /* hazards and events on real islands with their foes; the hero walks right and swings */
 const walk=t=>{P.hp=P.mh;if(Math.floor(t*2)%2)press('d');else rel('d');if(Math.floor(t*3)%3===0)press('e');else rel('e')};
 real(7,'clear','storm','lightning');run(12,walk);D0.lightning=dig();
 real(7,'clear','highsky','wind');run(14,walk);D0.wind=dig();
 for(const k of ['gust','bolts','ledges']){real(8,'clear','meadow');gs.ev={k,t:1,ph:0,on:0,dir:1,w:0,list:null};run(16,walk);D0[k]=dig()}
 real(9,'chase');run(11,t=>{P.hp=P.mh;press('d')});rel('d');D0.chase=dig();
 real(9,'chase');run(5,t=>{P.hp=P.mh});D0.chaseFall=dig();
 real(9,'totems');gs.tw=3;run(8,walk);for(const e of enemies.filter(e=>e.t==='totem')){e.hp=0;kill(e)}run(1);D0.totems=dig();
 real(9,'survive');run(16,walk);D0.survive=dig();
 real(9,'climb');for(const e of enemies)e.dead=1;P.x=gs.top.x;P.y=gs.top.y;P.on=true;P.vy=0;run(2);D0.climb=dig();
 real(9,'rest');run(1);P.sp=0;buy(0);P.sp=999;buy(0);buy(1);buy(0);D0.rest=dig()+JSON.stringify(CUR.shop.map(i=>i.sold|0));
 real(9,'clear');for(const e of enemies)e.dead=1;run(.2);if(BOFF)pickBoon(BOFF.ids[0]);pending=true;menuOpen=true;pickRoute(1);D0.route=dig()+JSON.stringify([NEXT&&NEXT.goal]);
 /* forge, carve, temper, string, cancel */
 const forge=(w,enh,taps)=>{real(9,'clear');CUR.forge=true;gs.fx=WW-340;SAVE.mat.iron=99;SAVE.mat.wood=99;if(enh){SAVE.wf[w]=1;SAVE.wl=[0,w]}else{delete SAVE.wf[w];SAVE.wl=[0]}save();
  startForge(w,enh);let n=0;while(FG&&FG.p<1&&n<taps){press('w');step(DT);rel('w');run(.07);n++}run(4);return dig()};
 D0.forge=forge(1,0,60);D0.carve=forge(3,0,60);D0.temper=forge(2,1,60);D0.string=forge(3,1,60);
 real(9,'clear');CUR.forge=true;gs.fx=WW-340;SAVE.mat.iron=99;SAVE.mat.wood=99;startForge(1);press('w');step(DT);rel('w');press('tab');step(DT);rel('tab');run(1);D0.cancel=dig();
 /* pickups after a clear */
 real(9,'clear');for(const e of enemies)e.dead=1;run(.2);dropMat('iron',P.x+200,G,5);dropMat('wood',P.x+260,G,7);run(4);D0.mats=dig();
 /* the camp scene through frame() */
 real(9,'clear');window.__noCamp=0;P.on=true;openMenu();{let ts=100000;last=ts;while(campBusy()){ts+=1000/60;frame(ts)}}window.__noCamp=1;D0.camp=dig()+JSON.stringify([menuOpen,mtab]);closeMenu();
 out.data.digest=D0;rec('twin scenarios ran',true);
}catch(e){rec('threw',false,String(e&&e.stack||e))}
finish()})();
