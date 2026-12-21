(function(){
/* Storm's Rage (the owner's secret thunder axe, weapon 7, switched on for this test) at the forge. Enhancing a weapon draws the hero honing it on
   the whetstone, and that drawing reads two lists by weapon (where the hand holds it, and the bright line along its edge): with a weapon missing
   from them the screen threw an error on the first frame of the job, which anim-forge.js cannot see, as it never draws. Checked: every weapon,
   Storm's Rage too, is enhanced at the forge with scenes on and the screen drawn every tick, with no error, to the same result as before; Storm's
   Rage can be enhanced once it is owned, and can never be made at the forge (it is won from the storm). */
const out={steps:[],data:{}};const rec=(name,ok,info)=>out.steps.push({name,ok:!!ok,info:ok?undefined:info});
function finish(){window.__noCamp=1;out.errors=window.__errs;const p=document.createElement('pre');p.id='__t';p.textContent='B64['+btoa(unescape(encodeURIComponent(JSON.stringify(out))))+']';document.body.appendChild(p)}
window.__noCamp=1;window.__noFast=1;window.requestAnimationFrame=()=>0;window.__srOn=1;const DT=1/120;
const keys=()=>{for(const k in D)D[k]=0;for(const k in K)K[k]=0};
const WN={0:'sword',1:'spear',2:'axe',3:'bow',4:'daggers',5:'rapier',6:'trident',7:"Storm's Rage"};
/* the camp's forge island with every weapon owned, the hero beside the forge holding weapon w */
function camp(w){window.__noCamp=1;localStorage.clear();readSave(1);cleanSave();SAVE.oq|=4;readRun(1);for(const k of [1,2,3,4,5,6,7])SAVE.wf[k]=1;SAVE.wl=[w,w===0?1:0];SAVE.mat.iron=99;SAVE.mat.wood=99;save();startPlay();cut=null;keys();
 setupStage(5,{s:5,kind:'normal',goal:'clear',th:'meadow',name:'Test',haz:'',chest:false,forge:true});cut=null;gs.ev=null;enemies=[];cleared=true;P.w=w;P.en={};P.x=gs.fx-50;P.y=G;P.on=true;P.vy=0;stats()}
try{
 const R={};
 for(const w of [0,1,2,3,4,5,6,7]){camp(w);const ok=canEnh(w);window.__noCamp=0;startForge(w,1);const r={canEnh:ok,job:FG?FG.kind:null,err:'',taps:0,frames:0,done:false};
  let i=0;while(FG&&i<3000){i++;if(!(FG.done>0)&&i%12===0){D.w=.1;r.taps++}step(DT);T+=DT;try{draw();r.frames++}catch(e){r.err=String(e&&e.stack||e);break}}
  for(let j=0;j<90&&!r.err;j++){step(DT);T+=DT;try{draw()}catch(e){r.err=String(e&&e.stack||e)}}   /* the fade after the job */
  r.en=(P.en&&P.en[w])|0;r.fu=gs.fu|0;r.iron=SAVE.mat.iron;window.__noCamp=1;R[WN[w]]=r;
  rec('enhancing the '+WN[w]+' at the forge (scenes on, the screen drawn every tick): '+(w===3?'the string is waxed':'the edge is honed on the whetstone')+' with no error, and it is enhanced as before',
   r.canEnh&&r.job===(w===3?'string':'temper')&&r.err===''&&r.frames>100&&r.en===1&&r.fu===1,r)}
 out.data.jobs=R;
 camp(0);rec("Storm's Rage can never be made at the forge (it is won from the storm): not even with every material at hand",!canForge(7),{});
 rec('no error',!(window.__errs&&window.__errs.length),window.__errs);
}catch(err){rec('harness ran without throwing',false,String(err&&err.stack||err))}
finish()})();
