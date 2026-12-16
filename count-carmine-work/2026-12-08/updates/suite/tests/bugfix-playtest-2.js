(function(){
const out={steps:[],data:{}};const rec=(name,ok,info)=>out.steps.push({name,ok:!!ok,info:ok?undefined:info});
function finish(){out.errors=window.__errs;const p=document.createElement("pre");p.id="__t";p.textContent="B64["+btoa(unescape(encodeURIComponent(JSON.stringify(out))))+"]";document.body.appendChild(p)}
try{
 window.__noCamp=1;const DT=1/120;
 const fresh=()=>{localStorage.clear();readSave(1);cleanSave();readRun(1);SAVE.dsel=0;DIFF=0;save();startPlay();cut=null};
 const keys=()=>{for(const k in D)D[k]=0;for(const k in K)K[k]=0};
 const ground=x=>{P.x=x;P.y=G;P.on=true;P.vy=0;P.jc=0;P.ivx=0};
 const castle=ph=>{fresh();keys();setupStage(NS,routeOpts(NS)[0]);cut=null;enemies=[];zones=[];eshots=[];stats();P.hp=P.mh;P.hurt=0;ground(300);P.f=1;B.s='idle';B.t=99;B.ph=ph;B.guard=0;B.x=360;B.y=G-34;B.base=G-34;B.hp=B.mh*.6};
 const miniIsle=s=>{fresh();keys();setupStage(s,routeOpts(s)[0]);cut=null;zones=[];eshots=[];stats();P.hp=P.mh;P.hurt=0;ground(300);P.f=1;const m=enemies.find(e=>e.mini);m.s='idle';m.tm=99;m.ng=0;m.x=360;return m};
 /* the Count behind his Blood Shield: a heavy attack breaks it and dazes him 2.4 s; so should the axe's Quake Slam, a skill (the camp text: break it with a heavy attack or a skill) */
 castle(2);B.guard=1;hurtFoe(B,WP[2].H.d,'H');const heavy=B.t;
 castle(2);B.guard=1;P.w=2;quake(1);const slam=B.t;
 /* a Count dazed 2.2 s by a parried final thrust */
 castle(3);B.s='stagger';B.t=2.2;P.w=2;quake(1);const parried=B.t;
 /* the Crimson Champion's guard: broken by a heavy hit he is dazed 2 s */
 let m=miniIsle(21);hurtFoe(m,WP[2].H.d,'H');const mHeavy=m.tm;
 m=miniIsle(21);P.w=2;quake(1);const mSlam=m.tm;
 out.data={heavy,slam,parried,mHeavy,mSlam};
 rec('Quake Slam that breaks the Count\'s Blood Shield dazes him as long as a heavy hit does (2.4 s)',slam===heavy,out.data);
 rec('Quake Slam does not cut short a longer daze the Count is already in',parried>=2.2,out.data);
 rec('Quake Slam that breaks the Champion\'s guard dazes him as long as a heavy hit does (2 s)',mSlam===mHeavy,out.data);
}catch(err){rec('harness',false,String(err&&err.stack||err))}
finish()})();
