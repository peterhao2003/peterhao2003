/* shared test helpers: rec/finish (as in kit/smoke.js), frames(n) runs the real frame loop with made-up timestamps, leaveFrom() sets up a cleared island and starts the leave walk */
const out={steps:[],data:{}};const rec=(n,ok,info)=>out.steps.push({name:n,ok:!!ok,info:ok?undefined:info});
function finish(){out.errors=(window.__errs||[]).concat((window.__jerr||[]).map(e=>'jerr '+e));const p=document.createElement('pre');p.id='__t';p.textContent='B64['+btoa(unescape(encodeURIComponent(JSON.stringify(out))))+']';document.body.appendChild(p)}
window.requestAnimationFrame=()=>0;window.__noFast=1;
let FTS=1000;function frames(n,fn){for(let i=0;i<n;i++){FTS+=1000/60;frame(FTS);if(fn&&fn(i)===false)return i}return n}
/* island s (0-based) with goal g, cleared, the hero at the exit, then the leave walk starts */
function leaveFrom(s,goal,o){o=o||{};jTest('',Object.assign({s},o));cut=null;window.__jforce=o.kind||'';
 const def=Object.assign({},routeOpts(s)[0],{goal,tall:goal==='climb'});setupStage(s,def);cut=null;enemies=[];clearStage();msg.l=0;
 if(goal==='climb'){P.x=gs.top.x1-30;P.y=gs.top.y}else{P.x=WW-75;P.y=G}P.on=true;P.vy=0;
 pending=true;NEXT=routeOpts(s+1)[0];menuOpen=false;closeMenu()}
/* REVIEW: Enter at many moments (real keydown events), holding Enter, mashing Enter, Tab/Escape/i during a journey, held movement keys,
   and the win -> endless path. Every run must end on the next island exactly once, in a sane state. */
(function(){try{
 const ERR=[];
 const kd=k=>dispatchEvent(new KeyboardEvent('keydown',{key:k,bubbles:true})),ku=k=>dispatchEvent(new KeyboardEvent('keyup',{key:k,bubbles:true}));
 function sf(n,fn){try{return frames(n,fn)}catch(e){ERR.push(String(e.stack||e));return -1}}
 /* a cleared island s with the camp already closed on a route: the leave walk has just started */
 function clr(){for(const k in D)D[k]=0;for(const k in K)K[k]=0}
 function startLeave(s,g){clr();jTest('',{s:1});cut=null;window.__jforce='';window.__noCamp=1;
  const def=Object.assign({},routeOpts(s)[0],{goal:g||'clear',tall:g==='climb'});setupStage(s,def);cut=null;enemies=[];clearStage();msg.l=0;
  if(g==='climb'){P.x=gs.top.x1-60;P.y=gs.top.y}else{P.x=WW-78;P.y=G}P.on=true;P.vy=0;K.d=1;sf(60,()=>menuOpen?false:undefined);K.d=0;
  let k=0;while(menuOpen&&k++<50){D['1']=.15;sf(1)}if(!cut||cut.kind!=='leave')ERR.push('startLeave: no leave '+(cut&&cut.kind)+' wv '+wv);return wv}
 function sane(w0){const x=P.x;return{ok:!cut&&wv===w0+1&&mode==='play'&&th===(TH[CUR.th]||TH.meadow)&&P.on&&P.y===G&&x===(th.castle?80:70)&&stones.length===0&&!menuOpen,
  cut:cut&&cut.kind,wv,w0,mode,thOk:th===(TH[CUR.th]||TH.meadow),x,y:P.y,on:P.on,menuOpen}}
 /* moments: [stage, test] -> press Enter once at the first frame where test() is true */
 const moments=[
  ['leave f1',()=>cut&&cut.kind==='leave'],
  ['leave mid fade',()=>cut&&cut.kind==='leave'&&fade>.4],
  ['leave last frame',()=>cut&&cut.kind==='leave'&&fade>.95],
  ['journey f1',()=>cut&&cut.kind==='journey'],
  ['journey t>.05',()=>cut&&cut.kind==='journey'&&cut.j.t>.05],
  ['journey t>.5',()=>cut&&cut.kind==='journey'&&cut.j.t>.5],
  ['journey t>3',()=>cut&&cut.kind==='journey'&&cut.j.t>3],
  ['journey t>dur-.1',()=>cut&&cut.kind==='journey'&&cut.j.t>cut.j.dur-.1],
  ['journey last frame',()=>cut&&cut.kind==='journey'&&cut.j.t>cut.j.dur-1/60-1e-9],
  ['arrive f1',()=>cut&&cut.kind==='arrive'],
  ['arrive mid',()=>cut&&cut.kind==='arrive'&&P.x>10],
  ['arrive last',()=>cut&&cut.kind==='arrive'&&P.x>66]];
 for(const g of ['clear','climb']){
  for(const [nm,test] of moments){const w0=startLeave(5,g),seq=[];let pressed=false,f=0;
   sf(1500,()=>{f++;if(cut&&seq[seq.length-1]!==cut.kind)seq.push(cut.kind);if(!pressed&&test()){pressed=true;kd('Enter');ku('Enter')}if(!cut&&pressed&&f>5)return false});
   sf(5);const s=sane(w0);rec(g+': Enter at '+nm+' -> lands on the next island once, sane',pressed&&s.ok,Object.assign({seq:seq.join('>'),pressed},s))}}
 /* holding Enter down from the start of the leave (keydown once, auto-repeat events marked repeat) */
 {const w0=startLeave(5,'clear'),seq=[];kd('Enter');let n=0;
  sf(1500,()=>{if(cut&&seq[seq.length-1]!==cut.kind)seq.push(cut.kind);if(++n%3===0)dispatchEvent(new KeyboardEvent('keydown',{key:'Enter',repeat:true}));if(!cut&&n>5)return false});ku('Enter');
  const s=sane(w0);rec('holding Enter: one stage skipped, then the arrival plays out, the next island once',s.ok&&/^(leave>)?arrive$/.test(seq.join('>')),Object.assign({seq:seq.join('>')},s))}
 /* mashing Enter every 4 frames from the leave start */
 {const w0=startLeave(5,'clear'),seq=[];let n=0;
  sf(1500,()=>{if(cut&&seq[seq.length-1]!==cut.kind)seq.push(cut.kind);if(++n%4===0){kd('Enter');ku('Enter')}if(!cut&&n>5)return false});
  sf(30,()=>{if(++n%4===0){kd('Enter');ku('Enter')}});const s=sane(w0);s.ok=s.ok||(!cut&&wv===w0+1&&mode==='play');
  rec('mashing Enter: exactly one island further, still playing',!cut&&wv===w0+1&&mode==='play',Object.assign({seq:seq.join('>')},s))}
 /* Tab, Escape and i during the journey: no menu, the journey carries on; and right at the end of the arrival */
 {const w0=startLeave(5,'clear');sf(200,()=>cut&&cut.kind==='journey'?false:undefined);sf(60);
  let opened=0;for(const k of ['Tab','Escape','i','Tab']){kd(k);ku(k);sf(8,()=>{if(menuOpen||CAMPA)opened++})}
  const J=cut&&cut.j;rec('Tab/Escape/i during a journey open nothing and the journey goes on',!opened&&cut&&cut.kind==='journey'&&J.t>1.5,{opened,kind:cut&&cut.kind,t:J&&J.t});
  sf(1500,()=>cut?undefined:false);sf(3);const s=sane(w0);rec('... and the arrival is normal, no menu popping up later',s.ok,s)}
 /* movement / attack keys held through the journey must not move the hero or act in the journey; the hero is free on arrival */
 {const w0=startLeave(5,'clear');sf(200,()=>cut&&cut.kind==='journey'?false:undefined);
  for(const k of ['a','e','w','c','q','g','x','f']){kd(k)}let bad=[];const J=cut.j;
  sf(1500,()=>{if(!cut)return false;if(cut.kind==='journey'){const s=J.seg;if(s&&s.k==='walk'&&Math.abs(P.y-J.gy(P.x))>1e-6)bad.push('off line');if(P.act||P.sk0||P.blk||P.dash)bad.push('act '+P.act+P.sk0+P.blk+P.dash)}});
  for(const k of ['a','e','w','c','q','g','x','f'])ku(k);
  rec('keys held through a journey do nothing to the hero there',!bad.length&&wv===w0+1,{bad:bad.slice(0,4),wv,w0})}
 /* after the castle: the victory screen, E for endless, the arrival on endless isle 1, then a journey to endless isle 2 */
 {clr();jTest('',{s:1});cut=null;window.__jforce='';window.__noCamp=1;setupStage(NS);cut=null;mode='win';lastMode='win';sf(3);kd('e');ku('e');sf(2);
  const a={mode,wv,cut:cut&&cut.kind};sf(200,()=>cut?undefined:false);
  rec('win -> E starts endless with the walk-in arrival (no stones)',a.mode==='play'&&a.wv===NS+2&&a.cut==='arrive'&&!cut&&P.x===70&&stones.length===0,Object.assign(a,{x:P.x}));
  enemies.forEach(e=>e.dead=1);enemies=[];if(!cleared)clearStage();if(CUR.tall&&gs.top){P.x=gs.top.x1-60;P.y=gs.top.y}else{P.x=WW-78;P.y=G}P.on=true;K.d=1;const eg=CUR.goal;sf(60,()=>menuOpen?false:undefined);K.d=0;let k=0;while(menuOpen&&k++<50){D['1']=.15;sf(1)}
  let lab=null;sf(1500,()=>{if(cut&&cut.kind==='journey')lab=cut.j.label;if(!cut)return false});
  rec('endless isle 1 -> journey labelled Endless isle 2 -> arrives on it',lab==='Endless isle 2'&&wv===NS+3&&!cut,{lab,wv,NS,eg})}
 rec('no exceptions out of frame()',ERR.length===0,ERR.slice(0,3));
}catch(e){rec('threw',false,String(e.stack||e))}finish()})();
