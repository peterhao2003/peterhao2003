/* The click guard of scenes, both ways. A click on the game is Enter while a scene runs, except a bound mouse button's click within 1.2 s of
   the last guarded one; since 2026-12-22 a finisher's start counts as such a moment (before, a player who attacks with the mouse and makes the Air
   Smash with the keys lost the finisher to the next attack click: fin-smash-click.js). This test holds what must STILL skip (Enter; a bound click
   after 1.2 s without clicks; a button that is not bound; a finger; any click when no mouse button is bound) and what must never skip (a game key;
   clicking on through the scene). Real events, the guard's clock follows the game's frames. */
(function(){const CFG={who:'warlord'};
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
/* the finisher begins after an Air Smash made with the keys (the guard of the last attack click is `pause`+jump old); then `act` at `after` s */
const smash=(w,pause,mouse)=>{const o=mk(w);if(!mouse){SG.b=sgDef();sgApply();keys()}
 for(let i=0;i<3;i++){if(mouse)click(o);else{kd('e');run(o,.07);ku('e')}run(o,.08)}run(o,pause);
 let n=0;kd(' ');while(P.on&&n++<60){hold(o);tick();if(n%6===0){ku(' ');kd(' ')}}n=0;while(P.vy<0&&n++<90){hold(o);tick()}ku(' ');
 o.hp=1;window.__noCamp=0;scErr='';kd('r');hold(o);tick();ku('r');return o};
function watch(o,after,act,again){let ts=null,d=0,ran=0,cl=0,nx=0;const sk0=skips,t0=clk;
 while(clk-t0<9){if(!SCN&&ts===null)hold(o);if(ts!==null&&!cl&&clk-ts>=after-1e-6){cl=1;nx=clk+(again||1e9);act()}
  if(ts!==null&&cl&&again&&clk>=nx){nx=clk+again;act()}
  tick();if(ts===null&&SCN&&SCN.k==='fin'){ts=clk;d=SCN.d}if(ts!==null){if(SCN&&SCN.k==='fin')ran=clk-ts;else break}}
 up();window.__noCamp=1;return{began:ts!==null,ran:+ran.toFixed(2),d,skipped:skips>sk0}}
const pe=(type,btn)=>{const o=ev(btn);cv.dispatchEvent(new PointerEvent('pointerdown',Object.assign({pointerType:type,isPrimary:true},o)));if(type==='mouse')cv.dispatchEvent(new MouseEvent('mousedown',o))};
const lclick=()=>{down();tick();up()},rclick=()=>{pe('mouse',2);tick();window.dispatchEvent(new MouseEvent('mouseup',{button:2,buttons:0,bubbles:true,cancelable:true}))};
const tapKey=k=>()=>{kd(k);tick();ku(k)};
try{hurtP=()=>{};sfx=function(n){if(n==='scene_skip')skips++;return sfx0.apply(this,arguments)};
 const R={};const go=(nm,pause,mouse,after,act,again)=>{const o=smash(0,pause,mouse);const r=watch(o,after,act,again);R[nm]=r;return r};
 /* what must still skip */
 const a=go('Enter at 0.1 s',.5,true,.1,tapKey('Enter'));
 const b=go('a bound click 1.4 s in, none before it',.5,true,1.4,lclick);
 const c=go('a click of a button that is not bound, 0.1 s in',.5,true,.1,rclick);
 const d=go('a finger tap 0.1 s in',.5,true,.1,()=>pe('touch',0));
 const e=go('no mouse button bound at all: a left click 0.1 s in',.5,false,.1,lclick);
 rec('still skips: Enter at once',a.began&&a.skipped&&a.ran<.3,a);
 rec('still skips: a bound button\'s click after 1.2 s without clicks',b.began&&b.skipped&&b.ran>=1.35&&b.ran<1.7,b);
 rec('still skips: a click of a mouse button that is not bound, at once',c.began&&c.skipped&&c.ran<.3,c);
 rec('still skips: a finger\'s tap, at once',d.began&&d.skipped&&d.ran<.3,d);
 rec('still skips: with no mouse button bound, any click at once',e.began&&e.skipped&&e.ran<.3,e);
 /* what must not skip */
 const bad=[];let n=0;
 for(const k of [' ','w','e','r','g','q','c','f','a','d','s'])for(const after of [.05,.3,.6,1.5]){const r=go('key '+(k===' '?'Space':k)+' at '+after,.5,true,after,tapKey(k));n++;if(!r.began||r.skipped||r.ran<r.d-.05)bad.push({k,after,r})}
 rec('a game key pressed during the finisher never skips it ('+n+' presses: Space, W, E, R, G, Q, C, F, A, D, S at four times)',!bad.length,bad.slice(0,8));
 const f=go('clicking on every 0.4 s from 0.3 s',.5,true,.3,lclick,.4);
 rec('a player who goes on clicking through the finisher (every 0.4 s) sees all of it',f.began&&!f.skipped&&f.ran>=f.d-.05,f);
 const g2=go('one bound click 0.6 s in, after a smash made 0.5 s after the last click',.5,true,.6,lclick);
 rec('one bound click in the first 1.2 s of a finisher that began after a smash made with the keys does not skip it',g2.began&&!g2.skipped&&g2.ran>=g2.d-.05,g2);
 out.data.R=R;
}catch(e){rec('threw',false,String(e&&e.stack||e))}finally{hurtP=hp0;sfx=sfx0}finish()})();
