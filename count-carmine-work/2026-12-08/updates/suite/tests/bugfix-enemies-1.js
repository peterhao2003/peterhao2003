(function(){
const out={steps:[],data:{}};const rec=(name,ok,info)=>out.steps.push({name,ok:!!ok,info:ok?undefined:info});
function finish(){out.errors=window.__errs;const p=document.createElement('pre');p.id='__t';p.textContent='B64['+btoa(unescape(encodeURIComponent(JSON.stringify(out))))+']';document.body.appendChild(p)}
const near=(a,b,e)=>Math.abs(a-b)<=(e===undefined?.01:e);
try{
 window.__noCamp=1;const DT=1/120;
 const fresh=()=>{localStorage.clear();readSave(1);cleanSave();readRun(1);SAVE.dsel=0;DIFF=0;save();startPlay();cut=null};
 const ground=x=>{P.x=x;P.y=G;P.on=true;P.vy=0;P.jc=0;P.ivx=0};
 const safe=()=>{P.hp=P.mh;P.st=P.ms;P.stun=0};
 const keys=()=>{for(const k in D)D[k]=0;for(const k in K)K[k]=0};
 const def=(s,goal)=>({s,kind:'normal',goal:goal||'clear',th:'meadow',name:'Test',haz:'',chest:false,forge:false});
 const keep=()=>{const o=mk('totem',WW-40,G,{tm:99});o.hp=o.mh=1e9;enemies.push(o);return o};
 const stage=(s,goal,d)=>{fresh();keys();DIFF=d||0;SAVE.dsel=DIFF;setupStage(s,def(s,goal));cut=null;gs.ev=null;enemies=[];zones=[];eshots=[];chests=[];P.bo={};stats();safe();P.hurt=0;P.tgh=0;ground(400);P.f=1;keep()};
 const foe=(t,x,y,ex)=>{const e=mk(t,x,y===undefined?(FLY[t]?G-40:G):y,ex||{});e.tm=99;e.ng=0;enemies.push(e);return e};
 const run=(sec,each)=>{let t=0;while(t<sec){if(each)each(t);step(DT);t+=DT}};
 const castle=(d,ph)=>{fresh();keys();DIFF=d||0;SAVE.dsel=DIFF;setupStage(NS,routeOpts(NS)[0]);cut=null;enemies=[];zones=[];eshots=[];P.bo={};stats();safe();P.hurt=0;P.tgh=0;ground(300);P.f=1;B.s='idle';B.t=99;B.ph=ph||1;B.guard=0;B.x=650;B.y=G-34;B.base=G-34};
 const miniIsle=(s,d)=>{fresh();keys();DIFF=d||0;SAVE.dsel=DIFF;setupStage(s,routeOpts(s)[0]);cut=null;zones=[];eshots=[];P.bo={};stats();safe();P.hurt=0;P.tgh=0;ground(300);P.f=1;const m=enemies.find(e=>e.mini);m.s='idle';m.tm=99;m.ng=0;return m};
 /* a spy on every hit the hero takes: d = scaled damage, pc = share of health */
 const H0=hurtP;let log=[];window.hurtP=function(d,pc,iv){log.push({d,pc,iv,hp0:P.hp});return H0(d,pc,iv)};
 const touches=()=>log.filter(h=>h.d===0&&h.pc);

  /* Ember Stone: "Your hits set foes on fire for 3 seconds"; daggers: "sticks in a foe and makes it bleed". A ward totem is a foe you must smash */
 stage(6,'totems',0);const tt=foe('totem',P.x+40);tt.hp=tt.mh=200;P.ember=1;
 hurtFoe(tt,5,'L');const h0=tt.hp,bn0=tt.bn;run(1.5);const burnLoss=h0-tt.hp,bn1=tt.bn;
 rec('a burning totem loses health and the burn runs out (Ember Stone)',burnLoss>3&&bn1<bn0,{h0,after:tt.hp,burnLoss,bn0,bn1});
 stage(6,'totems',0);const t2=foe('totem',P.x+60);t2.hp=t2.mh=200;P.ember=0;P.w=4;stats();P.dg=2;P.f=1;P.kt=0;
 knives.push({x:P.x+16,y:cy(t2),vx:640,vy:0,a:0,d:16,k:'D',dag:1,hit:[],tr:0});run(.1);const s=t2.stuck,b0=t2.bl,hb=t2.hp;run(2);
 rec('a dagger stuck in a totem makes it bleed',s===1&&hb-t2.hp>5&&t2.bl<b0,{stuck:s,bl0:b0,bl1:t2.bl,hb,after:t2.hp});
 /* the same hits on a zombie, for comparison */
 stage(6,'clear',0);const z=foe('zombie',P.x+40);P.ember=1;hurtFoe(z,5,'L');const zh=z.hp;run(1.5);
 rec('control: a burning zombie loses health',zh-z.hp>3,{zh,after:z.hp});
}catch(err){rec('harness ran without throwing',false,String(err&&err.stack||err))}
finish()})();
