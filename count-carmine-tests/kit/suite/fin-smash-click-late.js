/* How long after the heavy-attack CLICK does the Air Smash kill? Real events: Space (keydown) jumps, the right mouse button (bound to the heavy
   attack) is pressed at the top of the jump. The click guard of scenes (sgHot) counts 1.2 s from the last bound click, so the later the kill,
   the less of the finisher is protected from the player's next click.
   Part 1 (rows): for each weapon, start (floor jump, double jump, from the top ledge) and distance to the boss: when each blow lands after the click.
   Part 2 (kills): each blow as the killing blow: gap = scene start - click.
   Part 3 (clicks): one left click (bound to Attack) `after` s into the scene: is the finisher skipped? */
(function(){const CFG=window.__cfg||{who:'warlord',ws:[1],after:[.3,.5,.6,.9]};
const out={steps:[],data:{}};const rec=(n,ok,info)=>out.steps.push({name:n,ok:!!ok,info:ok?undefined:info});
const pn=performance.now;let sim=performance.now();performance.now=()=>sim;
function finish(){window.__noCamp=1;performance.now=pn;out.errors=window.__errs;const p=document.createElement('pre');p.id='__t';p.textContent='B64['+btoa(unescape(encodeURIComponent(JSON.stringify(out))))+']';document.body.appendChild(p)}
window.__noCamp=1;window.__noFast=1;window.requestAnimationFrame=()=>0;window.__srOn=1;const DT=1/120;
const keys=()=>{for(const k in D)D[k]=0;for(const k in K)K[k]=0};let draws=0,clk=0;
const tick=()=>{sim+=DT*1000;clk+=DT;step(DT);if(++draws%4===0){T+=DT*4;draw()}};
const hp0=hurtP,sfx0=sfx;let skips=0;
const ev=b=>{const r=cv.getBoundingClientRect();return{button:b,buttons:b?2:1,bubbles:true,cancelable:true,clientX:r.left+r.width*.6,clientY:r.top+r.height*.5}};
const down=b=>{const o=ev(b);cv.dispatchEvent(new PointerEvent('pointerdown',Object.assign({pointerType:'mouse',isPrimary:true},o)));cv.dispatchEvent(new MouseEvent('mousedown',o))};
const up=b=>window.dispatchEvent(new MouseEvent('mouseup',{button:b,buttons:0,bubbles:true,cancelable:true}));
const kd=k=>window.dispatchEvent(new KeyboardEvent('keydown',{key:k,bubbles:true,cancelable:true})),ku=k=>window.dispatchEvent(new KeyboardEvent('keyup',{key:k,bubbles:true,cancelable:true}));
const bind=()=>{SG.fine=true;sgSet('ctl','keys');SG.b.e=['e','mouse0'];SG.b.r=['r','mouse2'];sgApply();keys()};
const cnt=CFG.who==='count',WN=['sword','spear','axe','bow','daggers','rapier','trident','storm'];
function mk(w,place,dx){localStorage.clear();readSave(1);cleanSave();readRun(1);SAVE.dsel=0;DIFF=0;for(const q of [1,2,3,4,5,6,7])SAVE.wf[q]=1;SAVE.oq=(SAVE.oq|0)|4;save();startPlay();cut=null;
 if(cnt)setupStage(NS,routeOpts(NS)[0]);else setupStage(+Object.keys(MINI).find(k=>MINI[k]===CFG.who));cut=null;gs.ev=null;bind();P.w=w;stats();P.srX=null;P.srGs=gs;
 let o;if(cnt){enemies=[];B.ph=3;B.s='idle';B.t=99;o=B}else{o=enemies.find(e=>e.mini);o.s='idle';o.tm=9;o.a=2;o.inv=0;o.guard=0;o.esh=0;o.ph=MB[CFG.who].ph}
 eshots=[];zones=[];
 /* the hero starts on open floor (no ledge over the head: a plunge that lands on a ledge misses a boss on the floor, 85 below), or on the right end of the top ledge */
 let hx=cnt?270:320,hy=G;if(place==='ledge'){const p=PL.slice().sort((a,b)=>a.y-b.y)[0];hx=p.x+p.w-8;hy=p.y}
 P.x=hx;P.y=hy;P.on=true;P.vy=0;P.f=1;o.x=clamp(hx+dx,40,WW-40);if(!cnt)o.y=G;P.hp=P.mh=99999;P.st=P.ms=999;P.acd=0;
 if(cnt)for(let i=0;i<20;i++){B.s='idle';B.t=99;B.x=clamp(hx+dx,40,WW-40);step(DT)}
 P.x=hx;P.y=hy;P.on=true;P.vy=0;P.f=1;return o}
const hold=o=>{if(!cnt){o.s='idle';o.tm=9}else if(B.s!=='dying'){B.s='idle';B.t=99}};
/* the real move: Space, (Space again at the top), the right button at the top. Returns the game time of the click */
function move(o,place){let n=0;kd(' ');tick();hold(o);while(P.vy<0&&n++<200){hold(o);tick()}ku(' ');
 if(place==='double'){kd(' ');tick();n=0;while(P.vy<0&&n++<200){hold(o);tick()}ku(' ')}
 if(P.w===3)P.lock=o;down(2);return clk}
try{hurtP=()=>{};sfx=function(n){if(n==='scene_skip')skips++;return sfx0.apply(this,arguments)};
 const rows={},kills=[],clicks=[];
 for(const w of CFG.ws)for(const place of ['floor','double','ledge'])for(const dx of [20,120,220,320]){const nm=WN[w]+' '+place+' '+dx;
  let o=mk(w,place,dx);o.hp=o.mh=1e6;let t0=move(o,place),n=0,h0=o.hp;const th=[];
  while(clk-t0<3.2){if(n++===8)up(2);hold(o);tick();if(o.hp<h0-1e-6){th.push([+(1e6-o.hp).toFixed(3),+(clk-t0).toFixed(2)]);h0=o.hp}}
  up(2);rows[nm]=(P.sk0||'')+' y0='+Math.round(G-P.dzy0)+' blows at '+th.map(q=>q[1]).join(',');
  for(let i=0;i<th.length;i++){const need=((i?th[i-1][0]:0)+th[i][0])/2;
   const run=after=>{o=mk(w,place,dx);o.hp=need;window.__noCamp=0;scErr='';const sk0=skips;t0=move(o,place);n=0;let ts=null,d=0,ran=0,cl=0;
    while(clk-t0<9){if(n++===8)up(2);if(!SCN&&ts===null)hold(o);
     if(after!==null&&ts!==null&&!cl&&clk-ts>=after){cl=1;down(0);tick();up(0)}
     tick();if(ts===null&&SCN&&SCN.k==='fin'){ts=clk;d=SCN.d}
     if(ts!==null){if(SCN&&SCN.k==='fin')ran=clk-ts;else break}}
    up(2);up(0);window.__noCamp=1;return{gap:ts===null?null:+(ts-t0).toFixed(2),d,ran:+ran.toFixed(2),skipped:skips>sk0}};
   const r=run(null);kills.push([nm,i+1,r.gap]);if(r.gap===null)continue;
   for(const a of CFG.after)if(r.gap>=.6||(w===CFG.ws[0]&&place==='floor'&&dx===20)){const c=run(a);clicks.push({nm,blow:i+1,gap:c.gap,after:a,since:+(c.gap+a).toFixed(2),skipped:c.skipped,ran:c.ran,d:c.d})}}}
 out.data.rows=rows;out.data.kills=kills;out.data.clicks=clicks;
 const g=kills.filter(k=>k[2]!==null).map(k=>k[2]),bad=clicks.filter(c=>c.skipped);
 out.data.maxGap=Math.max.apply(null,g);out.data.n=g.length;
 rec(CFG.who+': a click on a bound button soon after the finisher began (0.1 to 0.6 s) does not skip it ('+bad.length+' skipped of '+clicks.length+')',!bad.length,bad.slice(0,40));
}catch(e){rec('threw',false,String(e&&e.stack||e))}finally{hurtP=hp0;sfx=sfx0}finish()})();
