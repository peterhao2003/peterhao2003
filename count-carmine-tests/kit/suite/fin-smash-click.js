/* The case: a player attacks with the mouse (the left button bound to Attack, Keys mode) and makes the Air Smash with the KEYS
   (Space, then R in the air). A key never arms the click guard (SG.mt is set by a bound mouse button only), so at an Air Smash kill the guard is
   as old as the last attack click before the jump. Then the player's next attack click comes:
     a few left clicks on the floor, a pause, Space, R at the top of the jump, the kill, and ONE left click `after` s into the finisher.
   Real events, real frames (frame(): hit-stop counts), the clock of the guard follows the game's frames.
   Control: the same boss killed by a left-click attack on the floor, and one more click `after` s into the finisher */
(function(){const CFG=window.__cfg||{who:'warlord',ws:[0,1,2,4,5,6,7],pause:[0,.2,.5],after:[.05,.15,.3,.6]};
const out={steps:[],data:{}};const rec=(n,ok,info)=>out.steps.push({name:n,ok:!!ok,info:ok?undefined:info});
const pn=performance.now;let sim=performance.now();performance.now=()=>sim;
function finish(){window.__noCamp=1;performance.now=pn;out.errors=window.__errs;const p=document.createElement('pre');p.id='__t';p.textContent='B64['+btoa(unescape(encodeURIComponent(JSON.stringify(out))))+']';document.body.appendChild(p)}
window.__noCamp=1;window.__noFast=1;window.requestAnimationFrame=()=>0;window.__srOn=1;
const keys=()=>{for(const k in D)D[k]=0;for(const k in K)K[k]=0};let clk=0,lastDown=-99;
const tick=()=>{sim+=1000/60;clk+=1/60;frame(sim)};
const hp0=hurtP,sfx0=sfx;let skips=0;
const ev=b=>{const r=cv.getBoundingClientRect();return{button:b,buttons:1,bubbles:true,cancelable:true,clientX:r.left+r.width*.6,clientY:r.top+r.height*.5}};
const down=()=>{const o=ev(0);lastDown=clk;cv.dispatchEvent(new PointerEvent('pointerdown',Object.assign({pointerType:'mouse',isPrimary:true},o)));cv.dispatchEvent(new MouseEvent('mousedown',o))};
const up=()=>window.dispatchEvent(new MouseEvent('mouseup',{button:0,buttons:0,bubbles:true,cancelable:true}));
const kd=k=>window.dispatchEvent(new KeyboardEvent('keydown',{key:k,bubbles:true,cancelable:true})),ku=k=>window.dispatchEvent(new KeyboardEvent('keyup',{key:k,bubbles:true,cancelable:true}));
const bind=()=>{SG.fine=true;sgSet('ctl','keys');SG.b.e=['e','mouse0'];sgApply();keys()};   /* as scene-clicks.js: the left button is Attack, nothing else on the mouse */
const cnt=CFG.who==='count',WN=['sword','spear','axe','bow','daggers','rapier','trident','storm'];
function mk(w){localStorage.clear();readSave(1);cleanSave();readRun(1);SAVE.dsel=0;DIFF=0;for(const q of [1,2,3,4,5,6,7])SAVE.wf[q]=1;SAVE.oq=(SAVE.oq|0)|4;save();startPlay();cut=null;
 if(cnt)setupStage(NS,routeOpts(NS)[0]);else setupStage(+Object.keys(MINI).find(k=>MINI[k]===CFG.who));cut=null;gs.ev=null;bind();P.w=w;stats();P.srX=null;P.srGs=gs;
 const hx=cnt?270:320;let o;if(cnt){enemies=[];B.ph=3;for(let i=0;i<20;i++){B.s='idle';B.t=99;B.x=hx+40;step(1/120)}o=B}else{o=enemies.find(e=>e.mini);o.x=hx+40;o.y=G;o.s='idle';o.tm=9;o.a=2;o.inv=0;o.guard=0;o.esh=0;o.ph=MB[CFG.who].ph}
 eshots=[];zones=[];P.x=hx;P.y=G;P.on=true;P.vy=0;P.f=1;P.hp=P.mh=99999;P.st=P.ms=999;P.acd=0;o.hp=o.mh=1e6;fade=0;hst=0;last=sim;lastDown=-99;return o}
const hold=o=>{if(!cnt){o.s='idle';o.tm=9}else if(B.s!=='dying'){B.s='idle';B.t=99}};
const run=(o,sec)=>{const t=clk;while(clk-t<sec){hold(o);tick()}};
const click=o=>{down();run(o,.07);up()};
/* then: one left click `after` s into the finisher; how long it ran */
function watch(o,after){let ts=null,d=0,ran=0,cl=0,since=null;const sk0=skips,t0=clk;
 while(clk-t0<9){if(!SCN&&ts===null)hold(o);if(ts!==null&&!cl&&clk-ts>=after-1e-6){cl=1;since=clk-lastDown;down();tick();up()}
  tick();if(ts===null&&SCN&&SCN.k==='fin'){ts=clk;d=SCN.d}if(ts!==null){if(SCN&&SCN.k==='fin')ran=clk-ts;else break}}
 up();window.__noCamp=1;return{began:ts!==null,since:since===null?null:+since.toFixed(2),ran:+ran.toFixed(2),d,skipped:skips>sk0}}
try{hurtP=()=>{};sfx=function(n){if(n==='scene_skip')skips++;return sfx0.apply(this,arguments)};
 const air=[],floor=[];
 for(const w of CFG.ws)for(const pause of CFG.pause)for(const after of CFG.after){
  const o=mk(w);for(let i=0;i<3;i++){click(o);run(o,.08)}const tc=lastDown;run(o,pause);
  /* Space until the hero is off the floor (a swing may still be ending), up to the top, then R */
  let n=0;kd(' ');while(P.on&&n++<60){hold(o);tick();if(n%6===0){ku(' ');kd(' ')}}n=0;while(P.vy<0&&n++<90){hold(o);tick()}ku(' ');
  if(w===3)P.lock=o;o.hp=1;window.__noCamp=0;scErr='';const tr=clk;kd('r');hold(o);tick();ku('r');
  const r=watch(o,after);air.push(Object.assign({nm:WN[w]+' pause '+pause+' click '+after,jumpToR:+(tr-tc).toFixed(2),move:P.sk0||''},r))}
 for(const w of CFG.ws)for(const after of CFG.after){
  const o=mk(w);for(let i=0;i<2;i++){click(o);run(o,.08)}o.hp=1;window.__noCamp=0;scErr='';let n=0;
  while(!SCN&&n++<8){click(o);if(!SCN)run(o,.08)}up();
  const r=watch(o,after);floor.push(Object.assign({nm:WN[w]+' floor click '+after},r))}
 out.data.air=air;out.data.floor=floor;
 const nb=air.filter(r=>!r.began).length,sa=air.filter(r=>r.skipped),sf=floor.filter(r=>r.skipped),early=sa.filter(r=>r.ran<.35);
 out.data.sum={air:air.length,airSkipped:sa.length,airSkippedInFirstThird:early.length,floor:floor.length,floorSkipped:sf.length,noScene:nb};
 rec(CFG.who+': killed by a left-click attack on the floor, one more click early in the finisher does not skip it ('+sf.length+' skipped of '+floor.length+')',!sf.length&&floor.every(r=>r.began),sf.slice(0,10));
 rec(CFG.who+': killed by an Air Smash made with the keys, the same click does not skip it either ('+sa.length+' skipped of '+air.length+')',!sa.length&&!nb,sa.slice(0,40));
}catch(e){rec('threw',false,String(e&&e.stack||e))}finally{hurtP=hp0;sfx=sfx0}finish()})();
