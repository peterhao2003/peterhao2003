(function(){
const out={steps:[],data:{}};const rec=(name,ok,info)=>out.steps.push({name,ok:!!ok,info:ok?undefined:info});
function finish(){out.errors=window.__errs;const p=document.createElement('pre');p.id='__t';p.textContent='B64['+btoa(unescape(encodeURIComponent(JSON.stringify(out))))+']';document.body.appendChild(p)}
try{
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
 /* ---- fairness: the SLOWEST hero (97 px a second), caught at the very start of a heavy swing when the warning begins, still gets out of every attack
    through the real keys. Weapons: axe (0.95 s heavy), bow (1.1 s, the longest), sword. On Hard and on God ---- */
 const worst={};let all=true;
 const tryIt=(d,k,w,off,p2)=>{const b=hero(w,d,1),st=b.st;slow();st.x=560;b.oqcO.oqx=560;P.x=st.x-46+off;P.y=G;P.f=1;run(.3);P.hp=P.mh;P.st=P.ms;
  let wn=force(b,k,p2),sw=0,t=0,tmin=99,hidT=0;const swing=()=>{press('r');sw=1};
  if(k!=='pnc')swing();
  const act0=()=>P.act||P.sk0;let started=false,dir=0;
  const esc=()=>{K.a=K.d=K.w=K.s=0;const ws=gs.oqW.filter(q=>!q.done);
   if(k==='toll'){const p=gs.oqPil.slice().sort((m,n)=>Math.abs(m.x-P.x)-Math.abs(n.x-P.x))[0];if(P.oqHid)return;if(Math.abs(p.x-P.x)<OQ_HIDR-6){if(!K.h)press('h');else rel('h')}else K[p.x>P.x?'d':'a']=1;return}
   if(k==='bub'){if(!ws.length)return;let best=null;for(const q of ws){const c=q.x+q.w/2;for(const gx of [c-55,c+55]){if(gx<20||gx>WW-20)continue;if(ws.some(z=>Math.abs(z.x+z.w/2-gx)<34))continue;if(best===null||Math.abs(gx-P.x)<Math.abs(best-P.x))best=gx}}
    if(best!==null&&Math.abs(best-P.x)>3)K[best>P.x?'d':'a']=1;return}
   if(k==='pnc'){if(wn.t>OQC.pnc.lock)return;if(!sw){swing();dir=P.x>=wn.x?1:-1}K.w=1;K[dir>0?'d':'a']=1;return}
   K.w=1;if(k==='spin'||k==='snap')K[P.x>=(wn.x)?'d':'a']=1};
  let hurt=0;run(wn.m+2.6,()=>{t+=DT;if(t>.05)rel('r');if(act0())started=true;esc();if(P.hp<P.mh)hurt=1;return st.s==='rest'&&t>wn.m+.2});keys();
  return{ok:!hurt&&started,hurt,started}};
 for(const d of [2,3]){const bad=[];let n=0;
  for(const k of KINDS)for(const w of [2,3,0])for(const off of (k==='toll'?[-520,60,200]:k==='chg'?[0,-120,46]:k==='spin'?[0,46,92]:k==='snap'?[0,-16,-40]:[0,-30,40])){
   const r=tryIt(d,k,w,off,k==='pnc');n++;if(!r.ok)bad.push([k,w,off,r.hurt,r.started])}
  /* phase 2 bubbles: the second volley rises in the gaps */
  for(const w of [2,3,0])for(const off of [0,-30,40]){const r=tryIt(d,'bub',w,off,1);n++;if(!r.ok)bad.push(['bub2',w,off,r.hurt,r.started])}
  out.data['bad '+DIFN[d]]=bad;rec(DIFN[d]+': the slowest hero, at the start of a heavy swing, escapes every attack ('+n+' cases: 7 attacks, 3 weapons, 3 places, and the second bubble volley)',bad.length===0,bad)}
 /* margins: how late may the same hero start to move and still get out (seconds of slack), per attack, with the axe */
 {const sl={};for(const k of ['snap','chg','slam','spin']){let ok=0;for(let lag=0;lag<=.8;lag+=.1){const b=hero(2,2,1),st=b.st;slow();st.x=560;b.oqcO.oqx=560;P.x=st.x-46;P.y=G;run(.3);P.hp=P.mh;const wn=force(b,k);press('r');let t=0;
    run(wn.m+.1,()=>{t+=DT;if(t>.05)rel('r');if(t>=lag){K.w=1;if(k==='spin'||k==='snap')K.a=1}});keys();if(P.hp===P.mh)ok=lag;else break}sl[k]=Math.round(ok*10)/10}
  out.data.slack=sl;rec('each floor attack leaves the slowest hero at least 0.2 s to react before swimming up',Object.values(sl).every(v=>v>=.2),sl)}

 /* the pounce reaches the upper water: a hero resting at the ceiling, in the open and in a corner, dives or swims out after the circle stands still */
 {const bad=[];for(const d of [2,3])for(const w of [2,3,0])for(const hx of [30,400,WW-30,520]){const b=hero(w,d,1),st=b.st;slow();P.x=hx;P.y=OQ_TOP;P.vy=0;run(.05,()=>{P.y=OQ_TOP;P.vy=0});P.hp=P.mh;
   const wn=force(b,'pnc',1);let sw=0,dir=0,t=0;run(wn.m+.4,()=>{t+=DT;K.a=K.d=K.s=K.w=0;if(wn.t>OQC.pnc.lock){P.y=OQ_TOP;P.vy=0;P.x=hx;return}if(!sw){sw=1;press('r');dir=hx<100?1:hx>WW-100?-1:1}else rel('r');K.s=1;K[dir>0?'d':'a']=1});keys();
   if(P.hp<P.mh)bad.push([d,w,hx])}
  out.data.pncTop=bad;rec('pounce on a hero at the ceiling (open water, both corners, beside a pillar): the slowest hero in a heavy swing dives out',bad.length===0,bad)}
 /* pinned between the crab and the wall */
 {const bad=[];for(const k of ['spin','chg','snap','slam'])for(const w of [2,3,0])for(const side of [-1,1]){const b=hero(w,2,1),st=b.st;slow();st.x=side<0?90:WW-90;b.oqcO.oqx=st.x;P.x=st.x+side*46;P.y=G;run(.3);P.hp=P.mh;
   const wn=force(b,k);press('r');let t=0;run(wn.m+.2,()=>{t+=DT;if(t>.05)rel('r');K.w=1});keys();if(P.hp<P.mh)bad.push([k,w,side])}
  out.data.pinned=bad;rec('pinned between the crab and a wall: swimming up still gets the slowest hero out of spin, charge, snap and slam',bad.length===0,bad)}
 /* for the record: a hero inside a weapon skill (no swimming while it lasts) against the two shortest warnings */
 {const lock={},hit={};for(const w of [0,1,2,4,5,6]){const b=hero(w,2,1),st=b.st;st.x=560;b.oqcO.oqx=560;P.x=514;P.y=G;run(.3);P.cds[w]=0;P.st=P.ms;press('g');run(.03);rel('g');let t=0;run(3,()=>{t+=DT;return !P.sk0&&!P.act});lock[WP[w].n]=Math.round(t*100)/100;
   for(const k of ['slam','snap']){const b=hero(w,2,1),st=b.st;st.x=560;b.oqcO.oqx=560;P.x=514;P.y=G;run(.3);P.cds[w]=0;P.st=P.ms;P.hp=P.mh;const wn=force(b,k);press('g');let t=0;run(wn.m+.1,()=>{t+=DT;if(t>.05)rel('g');K.w=1;if(!P.sk0&&!P.act&&wn.t<.15)K.f=1});keys();hit[WP[w].n+' '+k]=P.hp<P.mh?1:0}}
  out.data.skillLock=lock;out.data.skillHit=hit;rec('for the record: how long each weapon skill holds the hero, and whether a skill started with the warning of slam or snap ends in a hit (see data)',true)}
 out.data.oqErr=oqErr||undefined;rec('no error inside an oq hook',!oqErr,oqErr);
}catch(e){rec('threw',false,String(e&&e.stack||e))}
finish()})();
