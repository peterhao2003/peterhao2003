/* integration contract checks on core.html:
   1. a scene written the way DESIGN.md / STYLE.md rule 8 say ("cache in init, rebuild when J.S!==S") never sees S change, because drawJourney sets J.S=S first
   2. a touch player (pointerdown on the canvas, the on-screen pad) cannot skip a journey
   (a third check, Enter on a focused route button, was dropped: Tab is blocked outside inputs, so a player cannot focus that button by keyboard) */
(function(){const out={steps:[],data:{}};const rec=(n,ok,info)=>out.steps.push({name:n,ok:!!ok,info:ok?undefined:info});
function finish(){out.errors=(window.__errs||[]).concat((window.__jerr||[]).map(e=>'jerr '+e));const p=document.createElement('pre');p.id='__t';p.textContent='B64['+btoa(unescape(encodeURIComponent(JSON.stringify(out))))+']';document.body.appendChild(p)}
window.requestAnimationFrame=()=>0;window.__noFast=1;
let FTS=1000;function frames(n,fn){for(let i=0;i<n;i++){FTS+=1000/60;frame(FTS);if(fn&&fn(i)===false)return i}return n}
try{
 /* 1 */
 let seen=[];JNY.sct={init(J){J.x0=0;J.x1=1200;J.y0=0;J.y1=H;J.gy=()=>G;J.segs=[{k:'walk',x0:40,x1:900,d:6}];J.dur=6;J.art=mkCv(40,40);J.artS=S},
  world(J){seen.push(J.S!==S);if(J.S!==S){J.art=mkCv(40,40);J.artS=S}blit(J.art[0],100,G-40)}};
 const J=jTest('sct');frames(20);const S0=S;S=S0+1;cv.width=W*S;cv.height=H*S;frames(20);
 rec('a scene that rebuilds its cache "when J.S!==S" (DESIGN.md, STYLE.md rule 8) sees the S change in world()',seen.some(Boolean),{S0,S,artS:J.artS,sawChange:seen.filter(Boolean).length,frames:seen.length});
 S=S0;cv.width=W*S;cv.height=H*S;dirty=true;
 /* 2 */
 jTest('',{s:5});frames(30);const t0=cut&&cut.j.t;
 cv.dispatchEvent(new PointerEvent('pointerdown',{bubbles:true}));
 const pad=[...document.querySelectorAll('#pad button')].map(b=>b.dataset.k);
 for(const b of document.querySelectorAll('#pad button')){b.dispatchEvent(new PointerEvent('pointerdown',{bubbles:true,cancelable:true}));b.dispatchEvent(new PointerEvent('pointerup',{bubbles:true}))}
 frames(3);
 rec('touch: tapping the canvas or any on-screen pad button skips the journey',!(cut&&cut.kind==='journey'),{still:cut&&cut.kind,t:cut&&cut.j&&cut.j.t,t0,pad});
}catch(e){rec('threw',false,String(e.stack||e))}
finish()})();
