/* scenes meet the trident and the thrown shield: whatever of them is flying, up or running when a finisher, an execution or the walk to the
   next island starts must not be drawn frozen over it. Draw spies: the flying trident's halo, the flying shield, the bubble's fill, the tide's curl */
(function(){
const out={steps:[],data:{}};const rec=(name,ok,info)=>out.steps.push({name,ok:!!ok,info:ok?undefined:info});
function finish(){out.errors=window.__errs;const p=document.createElement('pre');p.id='__t';p.textContent='B64['+btoa(unescape(encodeURIComponent(JSON.stringify(out))))+']';document.body.appendChild(p)}
try{
 const DT=1/120;
 const fresh=d=>{window.__noCamp=1;localStorage.clear();readSave(1);cleanSave();readRun(1);SAVE.dsel=d||0;DIFF=d||0;SAVE.wf[6]=1;SAVE.wl=[6,0];SAVE.shs.thr=3;SAVE.she='thr';save();startPlay();cut=null};
 const keys=()=>{for(const k in D)D[k]=0;for(const k in K)K[k]=0};
 const run=(sec,each)=>{let t=0;while(t<sec){if(each&&each(t)===true)break;step(DT);t+=DT}return t};
 const mini=(t,d)=>{fresh(d);keys();const s=+Object.keys(MINI).find(k=>MINI[k]===t);setupStage(s);cut=null;P.w=6;stats();const o=enemies.find(e=>e.mini);o.tm=99;o.s='idle';return o};
 /* the spies */
 const cnt={tr:0,sh:0,bub:0,tide:0},h0=window.halo,d0=window.drawShield,r0=window.radg,c0=window.trCurl;
 window.halo=function(x,y,r,c,a){if(r===32&&c==='#4fe0c8'&&a===.55)cnt.tr++;return h0.apply(this,arguments)};
 window.drawShield=function(k,x,y,rot,s,glw){if(s===1.1&&glw===true)cnt.sh++;return d0.apply(this,arguments)};
 window.radg=function(){if(arguments[4]==='rgba(79,224,200,0)')cnt.bub++;return r0.apply(this,arguments)};
 window.trCurl=function(){cnt.tide++;return c0.apply(this,arguments)};
 const look=()=>{for(const k in cnt)cnt[k]=0;draw();return Object.assign({},cnt)};
 const st=()=>({trO:!!P.trO,trA:+(P.trA||0).toFixed(2),td:(P.trTd||[]).length,sh:!!P.shOut,SCN:SCN?SCN.k:null,cut:cut?cut.kind:null,w:P.w});
 for(const d of [0,1,2,3]){let o,fin;
  /* 6: the thrown trident's own blow fells the mini boss: its finisher, then the trident is back in hand */
  window.__noCamp=1;o=mini('warlord',d);P.x=300;P.f=1;o.x=470;o.ph=3;run(.1);o.hp=1;window.__noCamp=0;press('q');run(.06);rel('q');fin=0;run(1.5,()=>{draw();if(SCN){fin=1;return true}});
  run(12,(t)=>{if(SCN)draw();return !SCN});const sc6=!!SCN;run(4.5,()=>!trGone());rec('d'+d+' trident-throw kill: finisher runs and ends, trident back in hand',fin&&!sc6&&!trGone()&&mode==='play',{fin,sc6,tr:trGone(),mode});
  /* 7: the held Tidal Burst fells the mini boss: no hero stuck in the skill afterwards */
  window.__noCamp=1;o=mini('golem',d);P.x=400;P.f=1;o.x=470;o.ph=3;run(.1);o.hp=1;window.__noCamp=0;press('g');fin=0;run(1.6,()=>{draw();if(SCN){fin=1;return true}});rel('g');
  run(12,(t)=>{if(SCN)draw();return !SCN});run(.5);rec('d'+d+' held burst kill: the scene ends and the hero is free (no skill stuck)',fin&&!SCN&&!P.sk0&&!P.hk&&mode==='play',{fin,SCN:!!SCN,sk0:P.sk0,hk:P.hk,ohp:o.hp});
  window.__noCamp=1;
 }
 window.halo=h0;window.drawShield=d0;window.radg=r0;window.trCurl=c0;
}catch(e){rec('threw',false,String(e&&e.stack||e))}
finish()})();
