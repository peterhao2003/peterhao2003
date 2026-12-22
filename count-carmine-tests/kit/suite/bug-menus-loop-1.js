/* regression test of bug menus-loop-1 (fixed in 1.3.5). Written again from the bug hunt's report and fix: the first repro file was lost. Run: KIT/run.sh <this file> <an absolute work folder> KIT/live140.html */
(function(){
const out={steps:[],data:{}};const rec=(name,ok,info)=>out.steps.push({name,ok:!!ok,info:ok?undefined:info});
function finish(){out.errors=window.__errs;const p=document.createElement('pre');p.id='__t';p.textContent='B64['+btoa(unescape(encodeURIComponent(JSON.stringify(out))))+']';document.body.appendChild(p)}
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

 /* bug menus-loop-1: a key tapped during the fight stays in the tap buffer (D) for 0.15 s. When the fight ended inside step()
    (the Count's fall ends: mode 'win'; a fatal blow: mode 'lose'), the end screen read that stale tap on its very first frame:
    a stale E started Endless mode and hid the victory screen, a stale Enter jumped from 'Defeated' to the title's difficulty panel.
    This test drives the real frame() loop, as the browser does, 60 frames a second */
 window.requestAnimationFrame=()=>0;window.__noFast=1;   /* the test calls frame() itself */
 let ts=1e6;const tick=()=>{ts+=1000/60;frame(ts)};
 /* --- victory: the player keeps hammering attack (E) while Count Carmine falls --- */
 castle();for(let i=0;i<4;i++)tick();
 B.s='idle';B.t=1;B.guard=0;B.hp=1;P.x=B.x-60;P.y=G;P.on=true;P.hp=P.mh;P.st=P.ms;P.hurt=0;
 hurtFoe(B,60,'H');const falling=B.s==='dying';
 let presses=0,frames=0,buffered=0;
 while(mode==='play'&&frames<400){press('e');presses++;tick();rel('e');frames++;if(mode==='win')buffered=D.e>0?1:0}
 const atWin=mode;for(let i=0;i<4;i++)tick();   /* 4 more frames = 64 ms, no key touched */
 const win={falling,atWin,after:mode,wv,presses,frames,staleE:buffered};
 rec('the Count falls and the victory screen comes up while E is being hammered',falling&&atWin==='win'&&presses>100,win);
 rec('A key pressed during the fight does not skip the victory screen: it is still up 64 ms after the Count falls (not straight into Endless mode)',win.after==='win',win);
 /* control: after a fall with no key touched, E pressed on the victory screen itself still starts Endless mode */
 castle();for(let i=0;i<4;i++)tick();B.s='idle';B.t=1;B.guard=0;B.hp=1;P.x=B.x-60;P.y=G;P.on=true;P.hp=P.mh;hurtFoe(B,60,'H');
 let n0=0;while(mode==='play'&&n0++<400)tick();for(let i=0;i<60;i++)tick();   /* 60 pictures: since 2026-12-22 E does nothing in the screen's first 0.8 s (a player still hammering E never saw it) */
 const ctlE={shown:mode};press('e');tick();rel('e');ctlE.mode=mode;ctlE.wv=wv;ctlE.endless=wv===NS+2;
 rec('E pressed on the victory screen still starts Endless mode',ctlE.shown==='win'&&ctlE.mode==='play'&&ctlE.endless,{win,ctlE});
 /* --- defeat: Enter is pressed a moment before the fatal blow lands (a lightning strike, as hazStep makes them) --- */
 const fall=enterFirst=>{stage(5,'clear');foe('zombie',WW-60,{tm:99});for(let i=0;i<4;i++)tick();
  P.hp=1;P.hurt=0;P.x=400;P.y=G;zones.push({bolt:1,x:P.x,r:44,t:.03,m:1.05,d:9999});
  if(enterFirst){press('enter');rel('enter')}
  let n=0;while(mode==='play'&&n++<30)tick();const l1=mode;tick();tick();return{l1,l2:mode,view:TS.view,frames:n}};
 const lose=fall(true);
 rec('Enter pressed before the hero falls does not skip the Defeated panel',lose.l1==='lose'&&lose.l2==='lose',lose);
 /* control: Enter pressed on the Defeated panel still goes to the title's difficulty panel */
 const c2=fall(false);let ctlEnter=null;if(mode==='lose'){press('enter');tick();rel('enter');ctlEnter={mode,view:TS.view}}
 rec('Enter pressed on the Defeated panel still opens the title and its difficulty panel',c2.l2==='lose'&&!!ctlEnter&&ctlEnter.mode==='title'&&ctlEnter.view==='diff',{c2,ctlEnter});
 out.data={win,ctlE,lose,c2,ctlEnter};
}catch(err){rec('harness ran without throwing',false,String(err&&err.stack||err))}
finish()})();
