/* shared helpers for the mini-ai tests (concatenated in front of each test body by mk.sh) */
const out={steps:[],data:{}};const rec=(name,ok,info)=>out.steps.push({name,ok:!!ok,info:ok?undefined:info});
function finish(){out.errors=window.__errs;const p=document.createElement('pre');p.id='__t';p.textContent='B64['+btoa(unescape(encodeURIComponent(JSON.stringify(out))))+']';document.body.appendChild(p)}
window.__noCamp=1;const DT=1/120;const MINE=typeof maSee==='function';
const fresh=d=>{localStorage.clear();readSave(1);cleanSave();readRun(1);SAVE.dsel=d||0;DIFF=d||0;save();startPlay();cut=null};
const ground=x=>{P.x=x;P.y=G;P.on=true;P.vy=0;P.jc=0;P.ivx=0};
const keys=()=>{for(const k in D)D[k]=0;for(const k in K)K[k]=0};
const ISLE={warlord:4,archmage:8,golem:12,necro:15,duelist:18,champion:21};
const miniIsle=(s,d)=>{fresh(d);keys();DIFF=d||0;SAVE.dsel=DIFF;setupStage(s,routeOpts(s)[0]);cut=null;zones=[];eshots=[];P.bo={};stats();P.hp=P.mh;P.st=P.ms;P.stun=0;P.hurt=0;P.tgh=0;ground(400);P.f=1;const m=enemies.find(e=>e.mini);m.s='idle';m.tm=99;m.ng=0;return m};
/* a spy on every hit the hero takes that lands (touches by foes are kept apart): the hero never dies, his health is put back after each hit */
const H0=hurtP;let LOG=[],SPY=1,CURM=null;
window.hurtP=function(d,pc,iv){const h=P.hp,u=P.hurt,md=mode;const r=H0(d,pc,iv);
 if(u<=0&&P.hp<h){const tch=d===0&&!!pc;LOG.push({lost:h-P.hp,tch,mv:CURM?(CURM.s==='wind'||CURM.s==='run'||CURM.s==='rec'?CURM.last:'-'):'',y:Math.round(G-P.y)})}
 if(SPY){P.hp=P.mh;if(mode==='lose')mode=md}return r};
/* tap a key for a moment */
const HOLD={};const tapK=(k,t)=>{if(!K[k])press(k);HOLD[k]=t||.06};const tickK=()=>{for(const k in HOLD){HOLD[k]-=DT;if(HOLD[k]<=0){rel(k);delete HOLD[k]}}};
/* every move a boss carries out (its go), counted */
let CNT=null;for(const k in MV){const g0=MV[k].go;MV[k].go=function(o){if(CNT&&o===CURM)CNT[k]=(CNT[k]||0)+1;return g0.apply(this,arguments)}}
