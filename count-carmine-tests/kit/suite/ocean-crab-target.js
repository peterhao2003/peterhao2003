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
 /* ---- the crab's target under every kind of attack of the hero: mouse aim, thrown shield, bleed and burn, skills, both sides, on the pillar ---- */
 const tgt=(w,pre)=>{const b=ocean(1,2,()=>{SAVE.wf={1:1,2:1,3:1,4:1,5:1,6:1};SAVE.wl=[w];if(pre)pre()},1);P.w=w;stats();P.hp=P.mh;P.st=P.ms;run(.3);return b};
 /* mouse aim: the arrow flies to the pointer (on the crab), no lock-on */
 {const b=tgt(3),o=b.oqcO;P.x=o.x-220;P.y=G-170;P.vy=0;const a0=SG.aim;SG.aim=true;SG.pin=true;let lk=0;const hp=o.hp;
  const BQD=typeof BQ==='object'?BQ.draw:.3;   /* the reworked bow shoots when a full draw is let go; the bow before it shoots on the press */
  press('e');run(BQD+.1,()=>{P.y=G-170;P.vy=0;SG.px=o.x-cam;SG.py=o.y-camY;if(P.lock)lk++});rel('e');run(1.2,()=>{P.y=G-170;P.vy=0;SG.px=o.x-cam;SG.py=o.y-camY;if(P.lock)lk++});
  rec('mouse aim: an arrow shot from above and aside flies to the pointer and hits the crab; nothing is locked',o.hp<hp&&lk===0&&P.f===1,{hp:o.hp,lk});
  /* the same shot with the pointer away from the crab misses it */
  const hp2=o.hp;P.bqN=5;press('e');run(BQD+.1,()=>{P.y=G-170;P.vy=0;SG.px=o.x-cam-200;SG.py=40});rel('e');run(1.2,()=>{P.y=G-170;P.vy=0;SG.px=o.x-cam-200;SG.py=40});
  rec('mouse aim: pointing elsewhere misses (it really is the pointer that aims)',o.hp===hp2,{hp:o.hp,hp2});SG.aim=a0;
  /* keys mode: the bow locks onto the crab while swimming */
  keys();P.x=o.x-220;P.y=G-120;let l2=0;run(.6,()=>{P.y=G-120;P.vy=0;if(P.lock===o)l2++});rec('keys mode: the bow locks onto the crab',l2>0,{l2})}
 /* the thrown shield */
 {const b=tgt(0,()=>{SAVE.shs.thr=2;SAVE.she='thr'}),o=b.oqcO;P.x=o.x-170;P.y=G;P.f=1;P.shcd=0;const hp=o.hp;throwShield();const d=P.shOut&&P.shOut.d;run(1.5);
  rec('the thrown shield hits the crab (with the ocean\'s 0.6)',o.hp<hp&&d>0&&Math.abs((hp-o.hp)-d)<d*.6+1,{lost:hp-o.hp,d})}
 /* bleed and burn tick on it; it cannot be stunned or pushed */
 {const b=tgt(0),o=b.oqcO,st=b.st;let hp=o.hp;o.bl=2;o.bld=5;run(1);const bl=hp-o.hp;hp=o.hp;o.bl=0;o.bn=2;o.bnd=6;run(1);const bn=hp-o.hp;
  rec('bleed and burn tick on the crab',bl>3&&bl<7&&bn>3,{bl,bn});
  stun(o,2);o.x+=80;run(.05);rec('it cannot be stunned or pushed away',!(o.stun>0)&&o.x===st.x,{x:o.x,stun:o.stun})}
 /* every weapon: light, heavy and skill from the left, light from the right */
 {const res={};let ok=true;for(const w of [0,1,2,4,5,6]){const b=tgt(w),o=b.oqcO;const hit=(k,side,t)=>{keys();P.st=P.ms;P.cds[w]=0;P.act='';P.sk0='';P.acd=0;P.x=o.x+side*46;P.y=G;P.f=-side;const hp=o.hp;press(k);run(.06);rel(k);run(t||1.4);return Math.round(hp-o.hp)};
   res[WP[w].n||w]=[hit('e',-1),hit('r',-1),hit('g',-1,2.5),hit('e',1)];if(res[WP[w].n||w].some(v=>!(v>0)))ok=false}
  out.data.weapons=res;rec('sword, spear, axe, daggers, rapier and trident: light, heavy and skill hit the crab; from the right side too',ok,res)}
 /* on the pillar (pounce) it can still be hit by a hero who swims up */
 {const b=tgt(1),o=b.oqcO,st=b.st;force(b,'pnc',1);run(.05);P.x=st.x-46;P.y=st.y+26;P.vy=0;P.f=1;const hp=o.hp;press('e');run(.06);rel('e');run(.5,()=>{P.y=st.y+26;P.vy=0});
  rec('up on the pillar the crab can still be hit',o.hp<hp&&st.y<G-200,{y:st.y,lost:hp-o.hp})}
 out.data.oqErr=oqErr||undefined;rec('no error inside an oq hook',!oqErr,oqErr);
}catch(e){rec('threw',false,String(e&&e.stack||e))}
finish()})();
