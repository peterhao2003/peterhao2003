/* regression test of bug playtest-2 (fixed in 1.3.5). Written again from the bug hunt's report and fix: the first repro file was lost. Run: KIT/run.sh <this file> <an absolute work folder> KIT/live140.html */
(function(){
const out={steps:[],data:{}};const rec=(name,ok,info)=>out.steps.push({name,ok:!!ok,info:ok?undefined:info});
function finish(){__OUT=out;return;out.errors=window.__errs;const p=document.createElement('pre');p.id='__t';p.textContent='B64['+btoa(unescape(encodeURIComponent(JSON.stringify(out))))+']';document.body.appendChild(p)}
const near=(a,b,e)=>Math.abs(a-b)<=(e===undefined?.01:e);
try{
 window.__noCamp=1;const DT=1/120;
 const fresh=d=>{localStorage.clear();readSave(1);cleanSave();readRun(1);SAVE.dsel=d||0;DIFF=d||0;save();startPlay();cut=null};
 const keys=()=>{for(const k in D)D[k]=0;for(const k in K)K[k]=0};
 const run=(sec,each)=>{let t=0;while(t<sec){if(each&&each(t)===true)break;step(DT);t+=DT}return t};
 const clearIsle=()=>{enemies.forEach(e=>{e.dead=1});run(.1)};
 const def=(s,goal,t,ex)=>Object.assign({s,kind:'normal',goal:goal||'clear',th:t||'meadow',name:'Test',haz:'',chest:false,forge:false},ex||{});
 /* an island with no foes, no event and no chest; the hero stands in the middle at full health */
 const stage=(s,goal,t,ex)=>{fresh(0);keys();setupStage(s,def(s,goal,t,ex));cut=null;gs.ev=null;enemies=[];zones=[];eshots=[];chests=[];P.x=400;P.y=G;P.on=true;P.vy=0;P.hp=P.mh;P.st=P.ms};
 const foe=(t,x,ex)=>{const e=mk(t,x,FLY[t]?G-40:G,ex||{});enemies.push(e);return e};
 const mini=t=>{fresh(0);keys();const s=+Object.keys(MINI).find(k=>MINI[k]===t);setupStage(s);cut=null;return enemies.find(e=>e.mini)};
 const castle=()=>{fresh(0);keys();setupStage(NS,routeOpts(NS)[0]);cut=null;return B};

 /* bug playtest-2: Quake Slam (the axe's skill) hits with hurtFoe(o,..,'Q') first. On a guarded Count or mini boss that hit breaks the
    guard and dazes him (the Count 2.4 s, a mini boss 2 s), and quake() then overwrote that daze with its own shorter one (1.2 s / 1 s).
    It also cut short a daze he was already in (2.2 s after a parried final thrust). A slam must keep the longer daze, as stun() does */
 const r2=x=>Math.round(x*100)/100;
 const count=(guard,s,t)=>{castle();B.s=s||'idle';B.t=t===undefined?1:t;B.guard=guard;B.hp=B.mh;P.x=B.x-60;P.y=G;P.on=true;P.f=1;P.hp=P.mh;return B};
 const champ=(guard,s,tm)=>{const o=mini('champion');o.s=s||'idle';o.tm=tm===undefined?1:tm;o.guard=guard;o.inv=0;o.hp=o.mh;P.x=o.x-60;P.y=G;P.on=true;P.f=1;P.hp=P.mh;return o};
 const st=o=>o.s==='stagger'?r2(o===B?o.t:o.tm):o.s;
 let o;
 o=count(1);hurtFoe(B,30,'H');const heavy=st(B),gH=B.guard;                 /* Blood Shield broken by a heavy hit */
 o=count(1);quake(1);const slam=st(B),gS=B.guard;                           /* Blood Shield broken by Quake Slam */
 o=count(0,'stagger',2.2);quake(1);const parried=st(B);                     /* already dazed 2.2 s (a parried final thrust), then slammed */
 o=champ(1);hurtFoe(o,30,'H');const mHeavy=st(o),mgH=o.guard;
 o=champ(1);quake(1);const mSlam=st(o),mgS=o.guard;
 o=champ(0,'stagger',2);quake(1);const mDazed=st(o);
 /* unchanged: a plain slam on an unguarded boss, and a short daze is raised to the slam's own */
 o=count(0);quake(1);const plain=st(B);
 o=count(0,'stagger',.3);quake(1);const short=st(B);
 o=champ(0);quake(1);const mPlain=st(o);
 o=champ(0,'stagger',.3);quake(1);const mShort=st(o);
 out.data={heavy,slam,parried,mHeavy,mSlam,mDazed,plain,short,mPlain,mShort,guards:[gH,gS,mgH,mgS]};
 rec('both ways of breaking the guard were really tried: a heavy hit and Quake Slam each break the Blood Shield and the Champion\'s guard',gH===0&&gS===0&&mgH===0&&mgS===0&&heavy===2.4&&mHeavy===2,out.data);
 rec('Quake Slam that breaks the Count\'s Blood Shield dazes him as long as a heavy hit does (2.4 s)',slam===heavy&&slam===2.4,out.data);
 rec('Quake Slam does not cut short a longer daze the Count is already in',parried===2.2,out.data);
 rec('Quake Slam that breaks the Champion\'s guard dazes him as long as a heavy hit does (2 s)',mSlam===mHeavy&&mSlam===2&&mDazed===2,out.data);
 rec('a plain Quake Slam still dazes the Count 1.2 s and a mini boss 1 s, and raises a shorter daze to that',plain===1.2&&short===1.2&&mPlain===1&&mShort===1,out.data);
}catch(err){rec('harness ran without throwing',false,String(err&&err.stack||err))}
finish()})();
