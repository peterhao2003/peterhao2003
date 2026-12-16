/* REVIEW: reload the page in the middle of a journey, then Continue. Two phases (sessionStorage keeps the phase across the reload).
   Phase 1: island 4 (s=3) cleared, a boon taken, 3 iron + 2 wood still sliding over when the hero reaches the exit; leave; journey to t=3; reload.
   Phase 2: title -> Continue. Progress must be neither lost nor duplicated. */
(function(){
 const ph=sessionStorage.getItem('rv_ph');
 if(!ph){try{
   sessionStorage.setItem('rv_ph','1');
   localStorage.clear();window.__noCamp=1;readSave(1);cleanSave();readRun(1);startPlay();cut=null;for(const k in D)D[k]=0;
   const def=Object.assign({},routeOpts(3)[0],{goal:'clear',tall:false});setupStage(3,def);frames(200,()=>cut?undefined:false);
   enemies.forEach(e=>e.dead=1);enemies=[];clearStage();msg.l=0;
   P.x=WW-90;P.y=G;P.on=true;P.vy=0;
   /* loot still in the air near the far side when the exit opens */
   for(const k of ['iron','iron','iron','wood','wood'])mats.push({k,x:WW-700,y:G-200,vy:-200,on:false,a:0});
   const mat0={iron:SAVE.mat.iron|0,wood:SAVE.mat.wood|0},sp0=P.sp;
   K.d=1;frames(60,()=>menuOpen?false:undefined);K.d=0;
   let k=0;const bo0=JSON.stringify(P.bo);while(menuOpen&&k++<50){D['1']=.15;frames(1)}
   const bo1=JSON.stringify(P.bo);
   frames(800,()=>cut&&cut.kind==='leave'&&cut.i>=1?false:undefined);
   const r=JSON.parse(localStorage.getItem(rKey(SLOT))),sv=JSON.parse(localStorage.getItem(sKey(SLOT)));
   sessionStorage.setItem('rv_p1',JSON.stringify({wv,kind:cut&&cut.kind,jt:cut&&cut.i,mat0,matNow:{iron:SAVE.mat.iron|0,wood:SAVE.mat.wood|0},
    savedMat:{iron:sv.mat.iron|0,wood:sv.mat.wood|0},run:{s:r.run.s,st:r.run.st,mt:(r.run.mt||[]).length,bf:r.run.bf,bo:r.run.p.bo},bo0,bo1,sp0,sp:P.sp,matsLeft:mats.length}));
  }catch(e){sessionStorage.setItem('rv_err',String(e.stack||e))}
  setTimeout(()=>location.reload(),50);return}
 /* phase 2 */
 try{
  const p1=JSON.parse(sessionStorage.getItem('rv_p1')||'null');out.data.p1=p1;out.data.err1=sessionStorage.getItem('rv_err');
  rec('phase 1 (base) reached the middle of the leave hops',p1&&p1.kind==='leave',p1);
  rec('a run is there to Continue after the reload',!!RUN&&mode==='title',{RUN:!!RUN,mode});
  const matBefore={iron:SAVE.mat.iron|0,wood:SAVE.mat.wood|0};
  resumeRun();
  const a={wv,cleared,exit,boff:BOFF&&BOFF.done,bo:JSON.stringify(P.bo),mats:mats.length,mode,cut:cut&&cut.kind};out.data.after=a;
  rec('Continue puts the hero back on the island that was left, cleared, exit open, boon kept',a.wv===p1.wv-0&&a.cleared&&a.exit&&a.bo===p1.bo1&&!!a.boff,Object.assign({p1wv:p1.wv,p1bo:p1.bo1},a));
  /* walk around: anything lying there slides over and is picked up */
  window.__noCamp=1;frames(240);
  const matAfter={iron:SAVE.mat.iron|0,wood:SAVE.mat.wood|0};out.data.mat={before_leave:p1.mat0,after_leave:p1.matNow,after_reload:matBefore,after_pickup:matAfter};
  rec('materials are not counted twice (taken when sailing on, and again after Continue)',matAfter.iron===p1.matNow.iron&&matAfter.wood===p1.matNow.wood,out.data.mat);
 }catch(e){rec('threw',false,String(e.stack||e))}
 sessionStorage.removeItem('rv_ph');finish()})();
