(function(){
const out={steps:[],data:{}};const rec=(name,ok,info)=>out.steps.push({name,ok:!!ok,info:ok?undefined:info});
function finish(){out.errors=window.__errs;const p=document.createElement('pre');p.id='__t';p.textContent='B64['+btoa(unescape(encodeURIComponent(JSON.stringify(out))))+']';document.body.appendChild(p)}
try{
 if(typeof OQF_ON!=='undefined')OQF_ON=0;   /* the beast's own death, without the hero's finishing move that comes before it since 2026-12-22 (ocean-finishers.js) */
 window.__noCamp=1;window.__oqOn=1;const DT=1/120;
 const fresh=(d,pre)=>{localStorage.clear();readSave(1);cleanSave();readRun(1);SAVE.dsel=d||0;DIFF=d||0;if(pre)pre();cleanSave();save();startPlay();cut=null};
 const keys=()=>{for(const k in D)D[k]=0;for(const k in K)K[k]=0};
 const def=(s,goal,t,haz)=>({s,kind:'normal',goal:goal||'clear',th:t||'meadow',name:'Test',haz:haz||'',chest:false,forge:false});
 const stage=(s,goal,d,t,pre,haz)=>{fresh(d,pre);keys();setupStage(s,def(s,goal,t,haz));cut=null;gs.ev=null;enemies=[];zones=[];eshots=[];chests=[];P.x=400;P.y=G;P.on=true;P.vy=0;P.hp=P.mh;P.st=P.ms};
 /* ocean level L on difficulty d (2 Hard, 3 God); quiet:1 keeps the boss from attacking */
 const ocean=(L,d,pre,quiet)=>{fresh(d===undefined?2:d,pre);keys();setupStage(OQ_AT-1,oqDef(L));cut=null;P.x=400;P.y=G;P.on=true;P.vy=0;P.hp=P.mh;P.st=P.ms;if(quiet&&gs.oqB)gs.oqB.st.cd=1e9;return gs.oqB};
 const run=(sec,each)=>{let t=0;while(t<sec){if(each&&each(t)===true)break;step(DT);t+=DT}return t};
 const near=(a,b,e)=>Math.abs(a-b)<=(e===undefined?.011:e);
 /* the defeat scene */
 const kill=b=>{b.oqsHd.hp=1;hurtFoe(b.oqsHd,5,'X')};
 let b=ocean(2,2);b.st.nx='ro';b.st.cd=0;run(3,()=>gs.oqW.length>0);
 window.__noCamp=0;kill(b);rec('the head falls: the serpent\'s defeat scene plays, every warning is gone',b.dead===1&&!!SCN&&SCN.k==='oq'&&!cleared&&gs.oqW.length===0&&SCN.d>=2&&SCN.d<=4,{scn:!!SCN});
 const hp=P.hp,t0=gs.oqT;run(.6);rec('it thrashes first',b.st.thr>.5&&b.st.dy===0&&!!SCN,{thr:b.st.thr});
 run(1.5);rec('then it loses its colour and sinks to the sea floor',b.st.grey>.7&&b.st.dy>100&&b.oqsHd.oqy>G-60&&!!SCN,{grey:b.st.grey,dy:b.st.dy,y:b.oqsHd.oqy});
 run(.6);rec('then it fades',b.st.sink>.3&&!!SCN,{sink:b.st.sink});
 run(.5);rec('the scene ends by itself after 3 s: the clock stood still, the hero was not hurt, the level is cleared, the serpent counts as beaten',!SCN&&cleared&&(SAVE.oq&2)===2&&Math.abs(gs.oqT-t0)<.1&&P.hp>=hp&&!scErr,{scn:!!SCN,cleared,scErr});
 run(4,()=>CUR.oq===3);rec('and the dive to the Hydra follows',CUR.oq===3,{oq:CUR.oq});cut=null;window.__noCamp=1;
 b=ocean(2,2);window.__noCamp=0;kill(b);run(.3);press('enter');run(.1);rel('enter');rec('Enter skips the scene; the outcome is the same',!SCN&&cleared&&(SAVE.oq&2)===2,{});window.__noCamp=1;
 b=ocean(2,2);kill(b);run(.05);rec('with scenes off the win comes at once',cleared&&!SCN,{});
 out.data.scErr=scErr;
 out.data.oqErr=oqErr||undefined;rec('no error inside an oq hook',!oqErr,oqErr);
}catch(e){rec('threw',false,String(e&&e.stack||e))}
finish()})();
