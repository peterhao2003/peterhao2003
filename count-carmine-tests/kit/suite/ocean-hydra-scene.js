(function(){
const out={steps:[],data:{}};const rec=(name,ok,info)=>out.steps.push({name,ok:!!ok,info:ok?undefined:info});
function finish(){out.errors=window.__errs;const p=document.createElement('pre');p.id='__t';p.textContent='B64['+btoa(unescape(encodeURIComponent(JSON.stringify(out))))+']';document.body.appendChild(p)}
try{
 if(typeof OQF_ON!=='undefined')OQF_ON=0;   /* the beast's own death, without the hero's finishing move that comes before it since 2026-12-22 (ocean-finishers.js) */
 window.__noCamp=1;const DT=1/120;
 const fresh=(d,pre)=>{localStorage.clear();readSave(1);cleanSave();readRun(1);SAVE.dsel=d||0;DIFF=d||0;if(pre)pre();cleanSave();save();startPlay();cut=null};
 const keys=()=>{for(const k in D)D[k]=0;for(const k in K)K[k]=0};
 const def=(s,goal,t,haz)=>({s,kind:'normal',goal:goal||'clear',th:t||'meadow',name:'Test',haz:haz||'',chest:false,forge:false});
 const stage=(s,goal,d,t,pre,haz)=>{fresh(d,pre);keys();setupStage(s,def(s,goal,t,haz));cut=null;gs.ev=null;enemies=[];zones=[];eshots=[];chests=[];P.x=400;P.y=G;P.on=true;P.vy=0;P.hp=P.mh;P.st=P.ms};
 /* ocean level L on difficulty d (2 Hard, 3 God); quiet:1 keeps the boss from attacking */
 const ocean=(L,d,pre,quiet)=>{fresh(d===undefined?2:d,pre);keys();setupStage(OQ_AT-1,oqDef(L));cut=null;P.x=400;P.y=G;P.on=true;P.vy=0;P.hp=P.mh;P.st=P.ms;if(quiet&&gs.oqB)gs.oqB.st.cd=1e9;return gs.oqB};
 const run=(sec,each)=>{let t=0;while(t<sec){if(each&&each(t)===true)break;step(DT);t+=DT}return t};
 const near=(a,b,e)=>Math.abs(a-b)<=(e===undefined?.011:e);
 /* the defeat scene: plays with scenes on (clock stands, nobody is hurt), ends by itself with the win; Enter skips it; with scenes off the win is at once */
 window.__oqOn=1;
 const kill=o=>{o.hp=1;hurtFoe(o,5,'X')};
 const upTo3=()=>{const b=ocean(3,2);kill(b.tg[0]);kill(b.tg[1]);b.st.cd=1e9;run(.3);return b};
 let b=upTo3();kill(b.tg[2]);run(.05);rec('scenes off: the win follows the last blow at once',cleared&&!SCN&&gs.oqParts===7&&SAVE.wf[6]===1,{cleared});
 b=upTo3();window.__noCamp=0;kill(b.tg[2]);{const on=!!SCN&&SCN.k==='oq',d=SCN&&SCN.d,t0=gs.oqT,hp=P.hp;let t=0;run(.5);const mid=!!SCN&&!cleared&&gs.oqT===t0;t=.5+run(6,()=>!SCN);run(.1);
  rec('scenes on: the defeat scene plays ('+d+' s, between 2 and 4), the clock stands still, then the level is cleared and the Trident given',on&&d>=2&&d<=4&&mid&&near(t,d,.1)&&cleared&&gs.oqParts===7&&SAVE.wf[6]===1&&P.hp>=hp&&!scErr,{on,d,mid,t,cleared,scErr})}
 window.__noCamp=1;b=upTo3();window.__noCamp=0;kill(b.tg[2]);run(.6);{const on=!!SCN;D.enter=.15;run(.2);rec('Enter skips the scene with the same outcome',on&&!SCN&&cleared&&gs.oqParts===7&&SAVE.wf[6]===1&&!scErr,{on,scn:!!SCN,cleared,scErr})}
 window.__noCamp=1;
 out.data.oqErr=oqErr||undefined;rec('no error inside an oq hook',!oqErr,oqErr);
}catch(e){rec('threw',false,String(e&&e.stack||e))}
finish()})();
