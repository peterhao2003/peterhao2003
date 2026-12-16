/* the six old weapons are unchanged: their tables and a scripted combo's damage, run on base.html and on page.html and compared */
(function(){
const out={steps:[],data:{}};const rec=(name,ok,info)=>out.steps.push({name,ok:!!ok,info:ok?undefined:info});
function finish(){out.errors=window.__errs;const p=document.createElement('pre');p.id='__t';p.textContent='B64['+btoa(unescape(encodeURIComponent(JSON.stringify(out))))+']';document.body.appendChild(p)}
try{
 window.__noCamp=1;const DT=1/120;
 const fresh=d=>{localStorage.clear();readSave(1);cleanSave();readRun(1);SAVE.dsel=d||0;DIFF=d||0;save();startPlay();cut=null};
 const keys=()=>{for(const k in D)D[k]=0;for(const k in K)K[k]=0};
 const def=s=>({s,kind:'normal',goal:'clear',th:'meadow',name:'Test',haz:'',chest:false,forge:false});
 const run=(sec,each)=>{let t=0;while(t<sec){if(each&&each(t)===true)break;step(DT);t+=DT}return t};
 const calm=()=>{for(const o of enemies){o.s=o.s==='stagger'?o.s:'idle';o.tm=Math.max(o.tm,9);o.cd=9}};
 const J=o=>JSON.stringify(o,(k,v)=>typeof v==='function'?'fn':v);
 const tab={WP:J(WP.slice(0,6)),HCD:J(HCD.slice(0,6)),HNM:J(HNM.slice(0,6)),SKN:J(SKN.slice(0,6)),PLG:J(PLG.slice(0,6)),STOW:J(STOW.slice(0,6)),WIC:J(WIC.slice(0,6)),
  SWG:J([0,1,2,3,4,5].map(i=>SWG[i])),SWGA:J([0,1,2,3,4,5].map(i=>SWGA[i])),SWS:J([0,1,2,3,4,5].map(i=>SWS[i])),SWF:J(SWF),SWFA:J(SWFA),FORGE:J([1,2,3,4].map(i=>FORGE[i])),
  EN:J([ENK,ENG,ENF,ENM])};
 out.data.tab=tab;
 /* each weapon: light combo x3, heavy x2, air smash, skill tap; damage dealt to a row of foes */
 const dmgs={};
 for(let w=0;w<6;w++){fresh();keys();for(const k of [1,2,3,4,5])SAVE.wf[k]=1;SAVE.wl=[w,0];P.w=w;setupStage(5,def(5));cut=null;gs.ev=null;enemies=[];zones=[];eshots=[];chests=[];
  P.w=w;stats();P.crit=0;P.x=400;P.y=G;P.on=true;P.vy=0;P.hp=P.mh;P.st=P.ms;P.f=1;
  const fs=[70,140,-60].map(dx=>{const e=mk('zombie',P.x+dx,G,{tm:99,hp:9999,mh:9999});enemies.push(e);return e});
  const seq=[];const go=(k,t)=>{press(k);step(DT);rel(k);run(t,()=>{calm();P.st=P.ms;return false});seq.push(Math.round(fs.reduce((s,o)=>s+9999-o.hp,0)*1000)/1000)};
  go('e',.5);go('e',.5);go('e',.6);go('r',1);go('r',1);
  P.y=G-120;P.on=false;P.vy=0;go('r',1.4);go('g',1.5);go('q',1.2);
  dmgs[w]=seq.join(',')}
 out.data.dmg=dmgs;
 rec('ran',true);
}catch(e){rec('threw',false,String(e&&e.stack||e))}
finish()})();
