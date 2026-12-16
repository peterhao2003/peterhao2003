/* bug forge-1 (fixed in 1.3.5): iron and wood still lying on a cleared island were thrown away when you sailed on. matStep's comment says
   "once the island is cleared, what is left slides over to you", but the slide (340 px/s, on the ground only) runs only inside step(): the
   exit menu and the 'leave' scene stop it, and setupStage -> clearAll() then empties mats. A piece 300 px behind a hero walking at 270 px/s
   never arrived, and a hero faster than 340 px/s (Swiftness 5: 351) outran it for good.
   The fix: closeMenu's sail-on branch calls matTake(), which credits what has not reached you yet (pieces already below the screen are not). */
(function(){
const out={steps:[],data:{}};const rec=(name,ok,info)=>out.steps.push({name,ok:!!ok,info:ok?undefined:info});
function finish(){__OUT=out;return;out.errors=window.__errs;const p=document.createElement('pre');p.id='__t';p.textContent='B64['+btoa(unescape(encodeURIComponent(JSON.stringify(out))))+']';document.body.appendChild(p)}
try{
 window.__noCamp=1;const DT=1/120;
 const fresh=()=>{localStorage.clear();readSave(1);cleanSave();readRun(1);SAVE.dsel=0;DIFF=0;save();startPlay();cut=null};
 const safe=()=>{P.hp=P.mh;P.st=P.ms;P.stun=0};
 const keys=()=>{for(const k in D)D[k]=0;for(const k in K)K[k]=0};
 const def=(s,goal)=>({s,kind:'normal',goal:goal||'clear',th:'meadow',name:'Test',haz:'',chest:false,forge:false});
 const run=(sec,each)=>{let t=0;while(t<sec){if(each&&each(t)===true)break;step(DT);t+=DT}return t};
 /* island 4 (flat, 1600 wide, no ledges, no event) with one last knight `back` px behind the hero, who stands 600 px before the exit line.
    The knight is killed from range (as an arrow or a thrown knife would) and drops one iron where it stood; that clears the island */
 const stage=(back,swi)=>{fresh();keys();setupStage(3,def(3));cut=null;gs.ev=null;enemies=[];zones=[];eshots=[];chests=[];PL=[];P.bo={};
  P.sk.swi=swi||0;stats();safe();P.hurt=0;P.x=WW-680;P.y=G;P.on=true;P.vy=0;P.f=1;
  const o=mk('knight',P.x-back,G,{tm:99});enemies.push(o);run(.1,safe);
  const w0=wv,iron0=SAVE.mat.iron|0,wood0=SAVE.mat.wood|0;kill(o);mats=[];dropMat('iron',o.x,cy(o),1);run(.05,safe);
  return{w0,iron0,wood0,dropped:mats.length,cleared}};
 /* walk right (D held) until the exit menu opens */
 const walk=()=>{press('d');const t=run(8,()=>{safe();return pending});rel('d');keys();return t};
 /* take the first boon on offer, then pick the first route: that is "sailing on". Run the leave scene to its end */
 const sail=()=>{if(BOFF&&!BOFF.done)pickBoon(BOFF.ids[0]);pickRoute(0);const lv=!!cut&&cut.kind==='leave';run(12,()=>!cut||cut.kind!=='leave');return lv};

 /* A. the ordinary hero (270 px/s), the iron 300 px behind */
 let s=stage(300,0);const spdA=P.spd;walk();
 const a={pending,menuOpen,leftOnGround:mats.length,gap:mats.length?Math.round(P.x-mats[0].x):null,ironAtExit:(SAVE.mat.iron|0)-s.iron0,heroSpeed:spdA,w0:s.w0};
 /* a piece that has already fallen below the screen (m.y>=H, as into a pit of a crumbling island) is not yours */
 mats.push({k:'wood',x:P.x-200,y:H+60,vy:0,on:false,a:0});
 a.leaving=sail();a.ironAfter=(SAVE.mat.iron|0)-s.iron0;a.woodAfter=(SAVE.mat.wood|0)-s.wood0;a.wv=wv;a.matsAfter=mats.length;out.data.A=a;
 rec('precondition: the last knight dropped one iron, the island is cleared, and at the exit the iron is still on the ground behind the hero',s.dropped===1&&s.cleared&&a.pending&&a.menuOpen&&a.leftOnGround===1&&a.gap>30&&a.ironAtExit===0&&a.heroSpeed===270,Object.assign({},s,a));
 rec('iron dropped on a cleared island is yours once you leave it',a.leaving&&a.wv===a.w0+1&&a.ironAfter===1&&a.matsAfter===0,a);
 rec('a piece that already fell below the screen is not credited',a.woodAfter===0,a);
 /* the save on disk has it too (matTake saves) */
 const disk=JSON.parse(localStorage.getItem(Object.keys(localStorage).find(k=>{try{const v=JSON.parse(localStorage.getItem(k));return v&&v.mat&&typeof v.mat==='object'}catch(e){return false}})||'null'));
 rec('the credited iron is in the saved game',!!disk&&(disk.mat.iron|0)===(SAVE.mat.iron|0)&&(SAVE.mat.iron|0)===s.iron0+1,{disk:disk&&disk.mat,mem:SAVE.mat});

 /* B. a fast hero (Swiftness 5: 351 px/s) outruns the 340 px/s slide: even iron 100 px behind never reaches him */
 s=stage(100,5);const spdB=P.spd;walk();
 const b={spd:spdB,pending,leftOnGround:mats.length,gap:mats.length?Math.round(P.x-mats[0].x):null,ironAtExit:(SAVE.mat.iron|0)-s.iron0,w0:s.w0};
 b.leaving=sail();b.iron=(SAVE.mat.iron|0)-s.iron0;b.wv=wv;out.data.B=b;
 rec('a fast hero also gets the iron of a cleared island once he leaves it',near0(b.spd,351)&&b.pending&&b.leftOnGround===1&&b.ironAtExit===0&&b.leaving&&b.wv===b.w0+1&&b.iron===1,b);

 /* C. control: staying on the island (closing the exit menu without a route) hands out nothing by itself; the piece then slides over and is
    picked up once, and sailing on afterwards adds nothing more */
 s=stage(300,0);walk();const c={left0:mats.length};closeMenu();
 c.afterStay=(SAVE.mat.iron|0)-s.iron0;c.left1=mats.length;c.wvStay=wv;run(3,safe);c.afterSlide=(SAVE.mat.iron|0)-s.iron0;c.left2=mats.length;
 walk();c.leaving=sail();c.afterSail=(SAVE.mat.iron|0)-s.iron0;c.wv=wv;c.w0=s.w0;out.data.C=c;
 rec('control: staying on the island credits nothing at once; the iron slides over, is picked up once, and sailing on adds no more',c.left0===1&&c.afterStay===0&&c.left1===1&&c.wvStay===c.w0&&c.afterSlide===1&&c.left2===0&&c.leaving&&c.wv===c.w0+1&&c.afterSail===1,c);
}catch(err){rec('harness ran without throwing',false,String(err&&err.stack||err))}
function near0(a,b){return Math.abs(a-b)<.01}
finish()})();
