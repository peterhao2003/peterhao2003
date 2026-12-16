(function(){
/* w2-ai (prefix ai2): the rules of the finished boss AI, checked one by one. Run: run.sh ai2-rules.js <dir> page.html */
const out={steps:[],data:{}};const rec=(name,ok,info)=>out.steps.push({name,ok:!!ok,info:ok?undefined:info});
function finish(){out.errors=window.__errs;const p=document.createElement('pre');p.id='__t';p.textContent='B64['+btoa(unescape(encodeURIComponent(JSON.stringify(out))))+']';document.body.appendChild(p)}
try{
 window.__noCamp=1;const DT=1/120;
 const fresh=d=>{localStorage.clear();readSave(1);cleanSave();readRun(1);SAVE.dsel=d||0;DIFF=d||0;save();startPlay();cut=null};
 const keys=()=>{for(const k in D)D[k]=0;for(const k in K)K[k]=0};
 const ground=x=>{P.x=x;P.y=G;P.on=true;P.vy=0;P.jc=0;P.ivx=0};
 const miniIsle=(s,d)=>{fresh(d);keys();DIFF=d||0;SAVE.dsel=DIFF;setupStage(s,routeOpts(s)[0]);cut=null;zones=[];eshots=[];P.bo={};stats();P.hp=P.mh;P.st=P.ms;P.stun=0;P.hurt=0;ground(400);const m=enemies.find(e=>e.mini);m.s='idle';m.tm=99;m.ng=0;return m};
 const castle=(d,ph)=>{fresh(d);keys();setupStage(NS,routeOpts(NS)[0]);cut=null;enemies=[];zones=[];eshots=[];timers=[];P.bo={};stats();P.hp=P.mh;P.st=P.ms;P.hurt=0;ground(250);B.s='idle';B.t=9;B.ph=ph||1;B.guard=0;B.x=600;B.y=G-34;B.base=G-34;B.cg=null;return B};
 const near=(a,b,e)=>Math.abs(a-b)<=e;
 /* 1. the fall time (ai2Fall for the mini bosses, caFall for the Count) matches the hero's real fall when he lets go of every key */
 {miniIsle(4,1);PL.length=0;const bad=[];
  for(const [y,vy] of [[G-6,-560],[G-60,-300],[G-200,0],[G-150,250],[G-104,0],[G-30,500]]){P.x=400;P.y=y;P.vy=vy;P.on=false;P.jc=2;keys();const f1=ai2Fall(),f2=caFall();let t=0;
   while(!(P.on&&P.y>=G-2)&&t<3){step(DT);t+=DT;P.hp=P.mh}
   if(!near(f1,t,.03)||!near(f2,t,.03))bad.push({y:G-y,vy,ai2Fall:+f1.toFixed(3),caFall:+f2.toFixed(3),real:+t.toFixed(3)})}
  rec('the fall time used for the answers\' warnings (ai2Fall, caFall) matches the real fall within 0.03 s, going up or down',!bad.length,bad)}
 /* 2. the cap on answers in a row: up to 3 against a hero who camps hard, 1 against one who only jumps a lot; then a move of the round */
 {const m=miniIsle(21,1);step(DT);const k=m.maK,res={};
  for(const [name,share,nj] of [['hard',.1,6],['mild',.062,4]]){m.ai2N=0;m.last='';let run=0,maxRun=0,ans=0;const seq=[];
   for(let i=0;i<40;i++){k.b.fill(share);k.js=Array.from({length:nj},(_,j)=>k.t-j*.5);k.cw=0;k.op=0;const id=ai2Pick(m,150);const a=!!k.cw&&id!==undefined;seq.push(a?id+'*':id);
    m.last=id;if(a){ans++;run++;maxRun=Math.max(maxRun,run)}else run=0;m.ai2W=0}
   res[name]={maxRun,ans,seq:seq.join(' ')}}
  out.data.cap=res;
  rec('against a hero who camps hard he gives up to 3 answers in a row, then a move of his round (and answers most of the time)',res.hard.maxRun<=3&&res.hard.maxRun>=2&&res.hard.ans>=20,res.hard);
  rec('against a hero who only jumps a lot he gives answers and moves of his round by turns (never 2 answers in a row)',res.mild.maxRun===1&&res.mild.ans>=12,res.mild)}
 /* 3. an answer's wind-up is at least max(0.7 s, fall time + 0.2 s); a follow-up's at least max(0.45 s, fall time + 0.2 s) */
 {const bad=[];for(const t of [4,8,12,15,18,21]){const m=miniIsle(t,1);step(DT);const k=m.maK;P.on=false;P.y=G-6;P.vy=-560;P.jc=1;let fall=0;
   k.b.fill(.1);k.js=[0,.5,1,1.5,2,2.5].map(x=>k.t-x);m.ai2N=0;m.s='idle';m.tm=0;m.f=1;m.x=P.x+220;let w=-1;
   /* he answers 9 times in 10: wait for an answer (the hero hops again each time he lands, so he keeps camping) */
   for(let i=0;i<1200&&w<0;i++){if(P.on){P.on=false;P.vy=-560;P.jc=1;P.jt=0}const f=ai2Fall(),pw=m.s;step(DT);P.hp=P.mh;if(m.s==='wind'&&pw!=='wind'&&m.maK.cw){w=m.tm+DT;fall=f}}
   if(w<0||w<Math.max(MAW,fall+AI2FM)-.02)bad.push({t:m.t,move:m.last,wind:w,fall});
   m.s='rec';m.tm=.01;k.cw=1;k.ch=0;k.cj=1;P.on=false;P.y=G-6;P.vy=-560;const f2=ai2Fall();let w2=-1;
   for(let i=0;i<120&&w2<0;i++){step(DT);if(m.s==='wind'&&m.maK.ch)w2=m.tm+DT}
   if(w2>=0&&w2<Math.max(MAW2,f2+AI2FM)-.02)bad.push({t:m.t,follow:m.last,wind:w2,fall:f2})}
  rec('every mini boss\'s answer to a hero who just jumped winds up long enough for him to land and 0.2 s more (0.7 s at least; 0.45 s for a follow-up)',!bad.length,bad)}
 /* 4. a blow of an answer to camping hurts 1.25 times as much; any other blow as before */
 {const m=miniIsle(4,1);step(DT);m.maK.cw=0;const a=dm(m,10);m.maK.cw=1;const b=dm(m,10);castle(1,2);B.caP=0;const c=bd(10);B.caP=1;const d=bd(10);B.caP=0;
  rec('a blow of an answer to camping hurts AI2PD = 1.25 times as much (mini bosses and the Count), other blows are unchanged',near(b/a,1.25,1e-9)&&near(d/c,1.25,1e-9)&&AI2PD===1.25,{a,b,c,d})}
 /* 5. the Count idles 25% less while the hero camps, and the Crimson Heron's blink onto the hero does not hurt by touch */
 {castle(1,1);const c=caTr();c.a.fill(0);c.j.fill(0);step(DT);const i0=caIdle();c.a.fill(.1);c.air=1;const i1=caCamp()?caIdle():-1;
  rec('Count Carmine idles AI2CI = 0.75 times as long between moves while the hero camps',near(i1/i0,.75,1e-9),{i0,i1});
  const hits=[];const H0=hurtP;window.hurtP=function(d,pc,iv){hits.push(d);return H0(d,pc,iv)};
  for(const x of [100,250,400,700]){castle(0,1);P.x=x;B.x=x>400?150:650;B.s='idle';B.t=9;bossStart('cahawk',P.x-B.x);for(let i=0;i<24;i++){step(DT);P.hp=P.mh}}
  window.hurtP=H0;rec('the Crimson Heron blinks beneath the hero without hurting him by touch (the spring up is the only blow)',!hits.length,hits)}
 /* 6. the Count's answers are weighed towards the ones that reach a ledge hopper; the Sky Blink is rare */
 rec('the Count\'s answer table gives the Sky Blink the smallest weight in every phase',[1,2,3].every(ph=>Object.entries(CAP[ph]).every(([k,v])=>k==='sky'||v>CAP[ph].sky)),CAP);
}catch(err){rec('harness ran without throwing',false,String(err&&err.stack||err))}
finish()})();
