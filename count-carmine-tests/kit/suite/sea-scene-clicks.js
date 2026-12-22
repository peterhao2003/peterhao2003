/* The click guard of scenes, in the sea. A click on the game is Enter while a scene runs, except a bound mouse button's click within 1.2 s of the
   last guarded one. A finisher's start renews that time (fin-smash-click.js); since 2026-12-22 the start of a sea scene does too: a sea boss's
   defeat, the trident joined, the hero thrown ashore. Before, a player who attacks with the mouse and lands the last blow with a key (a throw, the
   weapon skill) lost the defeat scene to the next attack click, and with the Hydra's the joining scene, which follows only a defeat seen to its end.
   Checked: one attack click early in each scene does not skip it, whatever the age of the last click; what must still skip does (Enter, a bound
   click after 1.2 s without clicks, any click when no mouse button is bound); and the level's reward is the same either way.
   Real mouse and key events, real frames; the guard's clock follows the frames. */
(function(){const out={steps:[],data:{}};const rec=(n,ok,info)=>out.steps.push({name:n,ok:!!ok,info:ok?undefined:info});
const pn=performance.now;let sim=performance.now();performance.now=()=>sim;
function finish(){window.__noCamp=1;performance.now=pn;out.errors=window.__errs;const p=document.createElement('pre');p.id='__t';p.textContent='B64['+btoa(unescape(encodeURIComponent(JSON.stringify(out))))+']';document.body.appendChild(p)}
window.__noCamp=1;window.__noFast=1;window.requestAnimationFrame=()=>0;
const keys=()=>{for(const k in D)D[k]=0;for(const k in K)K[k]=0};let clk=0;
const tick=()=>{sim+=1000/60;clk+=1/60;frame(sim)};
const hp0=hurtP,sfx0=sfx;let skips=0;
const ev=b=>{const r=cv.getBoundingClientRect();return{button:b,buttons:1,bubbles:true,cancelable:true,clientX:r.left+r.width*.6,clientY:r.top+r.height*.5}};
const down=()=>{const o=ev(0);cv.dispatchEvent(new PointerEvent('pointerdown',Object.assign({pointerType:'mouse',isPrimary:true},o)));cv.dispatchEvent(new MouseEvent('mousedown',o))};
const up=()=>window.dispatchEvent(new MouseEvent('mouseup',{button:0,buttons:0,bubbles:true,cancelable:true}));
const click=()=>{down();tick();up()},enter=()=>{window.dispatchEvent(new KeyboardEvent('keydown',{key:'Enter',bubbles:true,cancelable:true}));tick();window.dispatchEvent(new KeyboardEvent('keyup',{key:'Enter',bubbles:true,cancelable:true}))};
const calm=()=>{P.hp=P.mh;if(gs.oqB&&gs.oqB.st)gs.oqB.st.cd=1e9;if(gs.oqT!==Infinity)gs.oqT=200};
const run=sec=>{const t=clk;while(clk-t<sec){calm();tick()}};
/* a sea level with the left button bound to Attack (or not), three attack clicks, then `age` s without one */
function mk(L,age,mouse){localStorage.clear();readSave(1);cleanSave();readRun(1);SAVE.dsel=2;DIFF=2;save();startPlay();cut=null;keys();
 setupStage(OQ_AT-1,oqDef(L));cut=null;SG.fine=true;sgSet('ctl','keys');SG.b=sgDef();if(mouse)SG.b.e=['e','mouse0'];sgApply();keys();
 P.x=400;P.y=G-60;P.on=false;P.vy=0;fade=0;hst=0;last=sim;
 if(mouse){for(let i=0;i<3;i++){down();run(.07);up();run(.08)}run(Math.max(0,age-.08))}else run(.5);window.__noCamp=0;scErr='';oqErr=''}
const beat=()=>{for(const o of gs.oqB.tg.slice()){o.hp=1;o.inv=0;hurtFoe(o,5,'X')}};
/* the next scene from now (it has `wait` s to begin): `act` once, `after` s into it */
function watch(after,act,wait){let s=null,ts=0,ran=0,cl=!act;const sk0=skips,t0=clk;
 while(clk-t0<(s?14:wait||9)){if(s&&!cl&&clk-ts>=after-1e-6){cl=true;act()}
  if(s&&SCN!==s)break;tick();P.hp=P.mh;if(!s&&SCN){s=SCN;ts=clk}if(s&&SCN===s)ran=clk-ts}
 return{began:!!s,kind:s?s.k:'',d:s?+(+s.d).toFixed(2):0,ran:+ran.toFixed(2),skipped:skips>sk0}}
const whole=r=>r.began&&r.kind==='oq'&&!r.skipped&&r.ran>=r.d-.05,cut1=(r,a,b)=>r.began&&r.kind==='oq'&&r.skipped&&r.ran>=a&&r.ran<b;
const settle=()=>{for(let i=0;i<20&&!cleared;i++)tick()};
try{if(typeof OQF_ON!=='undefined')OQF_ON=0;   /* the beast's own death, without the hero's finishing move that comes before it since 2026-12-22 (ocean-finishers.js) */
 hurtP=()=>{};sfx=function(n){if(n==='scene_skip')skips++;return sfx0.apply(this,arguments)};
 const NM={1:'the Bell Crab',2:'the Sea Serpent',3:'the Hydra'};out.data={defeat:[],join:[],shore:[],skip:[]};
 /* 1. a boss falls, then one attack click */
 for(const L of [1,2,3]){const rows=[];
  for(const age of [.1,.6,1.3,2.5])for(const after of [.1,.4,.8,1.1]){mk(L,age,true);beat();const r=watch(after,click);settle();
   rows.push(Object.assign({age,after,won:(SAVE.oq>>(L-1))&1,cleared:!!cleared,err:oqErr||scErr},r))}
  out.data.defeat.push(rows);const bad=rows.filter(r=>!whole(r)||!r.won||!r.cleared||r.err);
  rec(NM[L]+': one attack click in the first 1.2 s of the defeat scene does not skip it ('+bad.length+' of '+rows.length+' went wrong)',!bad.length,bad.slice(0,6))}
 /* 2. the Hydra's defeat, seen to its end after such a click, is followed by the trident's joining, and that is not skipped either */
 {const rows=[];for(const age of [.1,1.3])for(const after of [.1,.6,1.1]){mk(3,age,true);beat();const a=watch(.8,click),b=watch(after,click,3);
   rows.push({age,after,defeat:a,join:b,err:oqErr||scErr})}
  out.data.join=rows;const bad=rows.filter(r=>!whole(r.defeat)||!whole(r.join)||r.err);
  rec('the Hydra: the trident\'s joining scene follows, and one attack click in its first 1.2 s does not skip it ('+bad.length+' of '+rows.length+' went wrong)',!bad.length,bad.slice(0,4))}
 /* 3. out of air: thrown ashore */
 {const rows=[];for(const age of [.1,1.3])for(const after of [.1,.6,1.1]){mk(1,age,true);gs.oqT=.02;const r=watch(after,click);rows.push(Object.assign({age,after,out:!!CUR.oqOut,mode,err:oqErr||scErr},r))}
  out.data.shore=rows;const bad=rows.filter(r=>!whole(r)||!r.out||r.mode!=='play'||r.err);
  rec('thrown ashore: one attack click in the first 1.2 s does not skip it ('+bad.length+' of '+rows.length+' went wrong)',!bad.length,bad.slice(0,4))}
 /* 4. what must still skip, with the same reward */
 for(const L of [1,2,3]){
  mk(L,1.3,true);beat();const a=watch(.1,enter);settle();const wa=(SAVE.oq>>(L-1))&1&&cleared;
  mk(L,1.3,true);beat();const b=watch(1.4,click);settle();const wb=(SAVE.oq>>(L-1))&1&&cleared;
  mk(L,0,false);beat();const c=watch(.1,click);settle();const wc=(SAVE.oq>>(L-1))&1&&cleared;
  out.data.skip.push({L,a,b,c});
  rec(NM[L]+': still skipped at once by Enter, and the level counts as beaten',cut1(a,.05,.3)&&wa,{a,wa});
  rec(NM[L]+': still skipped by an attack click after 1.2 s without clicks, and the level counts as beaten',cut1(b,1.35,1.7)&&wb,{b,wb});
  rec(NM[L]+': with no mouse button bound any click still skips at once, and the level counts as beaten',cut1(c,.05,.3)&&wc,{c,wc})}
}catch(e){rec('threw',false,String(e&&e.stack||e))}finally{hurtP=hp0;sfx=sfx0}finish()})();
