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

  window.__noFast=1;let ts=1000;const fr=(n)=>{for(let i=0;i<(n||1);i++){ts+=8;frame(ts)}};
 /* A. the Count is beaten while the player keeps attacking: E is pressed every 0.1 s during his 2.4 s fall, and no more once the victory screen is up */
 castle(0,3);P.st=P.ms;B.x=P.x+60;B.hp=0;check();lastMode='play';fr(1);
 let t=0,last=-1,n=0;while(mode==='play'&&t<4){if(t-last>=.1){press('e');last=t;n++}fr(1);rel('e');t+=.008;P.st=P.ms}
 const atWin=mode;fr(8);const after=mode,wvA=wv;
 rec('A key pressed during the fight does not skip the victory screen: it is still up 64 ms after the Count falls (not straight into Endless mode)',atWin==='win'&&after==='win',{atWin,after,wv:wvA,presses:n});
 if(after==='win'){press('e');fr(1);rel('e');fr(1);rec('control: E pressed on the victory screen still starts Endless mode',mode==='play'&&wv===NS+2,{mode,wv})}
 /* B. the same for Enter and the Defeated panel: Enter (skip a cutscene) pressed a moment before a fatal blow */
 stage(7,'clear',0);lastMode='play';fr(2);press('enter');fr(1);rel('enter');zones.push({x:P.x,r:80,t:.001,m:1,d:1e6});fr(1);const l1=mode;fr(4);const l2=mode,vw=TS.view;
 rec('Enter pressed before the hero falls does not skip the Defeated panel',l1==='lose'&&l2==='lose',{l1,l2,view:vw});
}catch(err){rec('harness ran without throwing',false,String(err&&err.stack||err))}
finish()})();
