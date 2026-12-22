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
 /* shared by the crab's tests: the mid-journey hero, the slowest hero, forcing one attack */
 window.__oqOn=1;
 const MID={sk:{mig:3,end:2,vit:2},bo:{might:1},en:1};
 const hero=(w,d,quiet)=>{const b=ocean(1,d===undefined?2:d,()=>{SAVE.wf={1:1,2:1,3:1,4:1,5:1,6:1};SAVE.wl=[w]},quiet===undefined?1:quiet);P.w=w;Object.assign(P.sk,MID.sk);P.bo=Object.assign({},MID.bo);P.en={[w]:1};stats();P.crit=0;P.hp=P.mh;P.st=P.ms;return b};
 const slow=()=>{P.spd=97.1/wtSpd()};   /* the slowest hero of the frame's own fairness test: 97 px a second */
 const TC={snap:'w',slam:'w'};
 /* start attack k now, from where the crab stands (the pounce: from the top of the nearest pillar) */
 const force=(b,k,p2)=>{const st=b.st;if(p2&&st.ph<2){b.oqcO.hp=b.oqcO.mh*.5;st.ph=2;st.crk=0}st.cd=1e9;st.k=st.last=k;st.tc=TC[k]||(k==='toll'?'r':'s');st.f=P.x<st.x?-1:1;st.v2=0;st.stg=0;
  if(k==='pnc'){const p=gs.oqPil.slice().sort((m,n)=>Math.abs(m.x-st.x)-Math.abs(n.x-st.x))[0];st.x=p.x;st.y=G-OQC.pnc.up}
  oqcWind(b);return st.w};
 const KINDS=['snap','chg','bub','slam','spin','toll','pnc'];
 /* ---- the defeat scene: 2 to 4 s, ends by itself, Enter skips it, never with scenes off, the clock stands still, nothing is given inside it ---- */
 const kill=o=>{o.hp=1;o.inv=0;hurtFoe(o,5,'X')};
 let b=hero(0,2,1),st=b.st;
 rec('a defeat scene is registered for the crab',typeof OQSC.crab==='function',{});
 kill(b.oqcO);rec('scenes off (tests): the win comes at once, no scene',!SCN&&(run(.05),cleared)&&st.dth===0,{scn:!!SCN,cleared});
 window.__noCamp=0;b=hero(0,2,1);st=b.st;cut=null;run(.2);const sp0=P.sp,t0=gs.oqT;kill(b.oqcO);
 rec('scenes on: the last blow starts the scene',!!SCN&&SCN.k==='oq'&&b.dead===1&&!cleared&&SCN.d>=2&&SCN.d<=4,{scn:!!SCN,d:SCN&&SCN.d});
 run(1);const d1=st.dth;draw();run(1);const d2=st.dth;draw();
 rec('the scene moves the crab\'s own drawing state (st.dth), and drawing it throws nothing',d1>.2&&d1<.45&&d2>d1&&d2<.8&&!oqErr&&!scErr,{d1,d2,oqErr,scErr});
 rec('inside the scene: no reward yet, the clock stands still, no warning is live',!cleared&&P.sp===sp0&&Math.abs(gs.oqT-t0)<.05&&gs.oqW.length===0,{t:gs.oqT,t0});
 let t=2;run(3,()=>{t+=DT;draw();return !SCN});rec('it ends by itself after about 3.2 s, then the level is cleared',!SCN&&t>2.9&&t<3.6&&(run(.05),cleared)&&(SAVE.oq&1)===1,{t,cleared});
 b=hero(0,2,1);st=b.st;cut=null;run(.2);kill(b.oqcO);run(.5);press('enter');run(.1);rel('enter');rec('Enter skips it; the outcome is the same',!SCN&&(run(.05),cleared)&&(SAVE.oq&1)===1,{scn:!!SCN,cleared});
 /* killed in the middle of an attack, and up on the pillar */
 for(const k of ['spin','toll','pnc','chg']){b=hero(0,2,1);st=b.st;cut=null;run(.2);force(b,k,k==='pnc');run(.5);kill(b.oqcO);const w0=gs.oqW.length;let n=0;run(4,()=>{if(n++%6===0)draw();return !SCN&&cleared});
  rec('killed during '+k+': its warning is gone, the scene plays through, the crab ends on the floor',w0===0&&cleared&&!oqErr&&!scErr&&st.y===G-OQC.hy,{w0,cleared,y:st.y,oqErr,scErr})}
 window.__noCamp=1;
 out.data.oqErr=oqErr||undefined;rec('no error inside an oq hook',!oqErr,oqErr);
}catch(e){rec('threw',false,String(e&&e.stack||e))}
finish()})();
