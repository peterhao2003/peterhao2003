(function(){
/* His clothes cover the Count (since 2.6.1; the owner, 2026-12-28: "make count's clothes cover more of his body"). Before, a short open tailcoat showed his legs from the hip down, the cloak hung behind him only, his hands and his neck were bare.
   Measured on pictures of him alone (drawB on an empty canvas, 3 px to a unit, without his rapier, T fixed). To see how much of a leg or an arm is covered, its painter is asked for one loud colour (its tint C) and the picture is
   counted twice: with his coat and cloak, and without them. */
const out={steps:[],data:{}};const rec=(name,ok,info)=>out.steps.push({name,ok:!!ok,info:ok?undefined:info});
function finish(){out.errors=window.__errs;const p=document.createElement('pre');p.id='__t';p.textContent='B64['+btoa(unescape(encodeURIComponent(JSON.stringify(out))))+']';document.body.appendChild(p)}
try{window.__noCamp=1;window.requestAnimationFrame=()=>0;const DT=1/120,Q=3,OX=-70,OY=-60,BW2=140,BH=110;
 if(typeof CNSH==='object')CNSH.on=0;   /* since 2.7.0 he is a shadow in the first phase: this is about the man in it (count-shadow.js is about the shadow) */
 localStorage.clear();readSave(1);cleanSave();readRun(1);SAVE.dsel=0;DIFF=0;save();startPlay();cut=null;setupStage(NS,routeOpts(NS)[0]);cut=null;enemies=[];zones=[];eshots=[];
 for(let i=0;i<20;i++){B.s='idle';B.t=99;step(DT)}
 const POSE={idle:{t:99},recover:{t:.2},wind:{},strike:{t:.1},cast:{t:.3},blades:{t:.03},grab1:{t:.3},stagger:{t:1},sm1:{},sm2:{svy:420,svx:60},fl2:{t:.1},cah2:{cahx:0},scx:{}};
 const pic=(s,ph,o)=>{const c=document.createElement('canvas');c.width=BW2*Q;c.height=BH*Q;const x=c.getContext('2d',{willReadFrequently:true}),g0=g,k=Object.assign({},B),T0=T;
  g=x;try{x.setTransform(Q,0,0,Q,-OX*Q,-OY*Q);Object.assign(B,{s,t:.3,ph,hf:0,guard:0,x:0,y:0,base:0,f:1,stuck:0,svx:0,svy:0,cg:null},POSE[s]||{},o||{});T=1;drawB.gh=1;drawB.nw=1;drawB.nb=1;CBG=null;CNW=null;drawB()}
  finally{g=g0;drawB.gh=0;drawB.nw=0;drawB.nb=0;for(const q in B)if(!(q in k))delete B[q];Object.assign(B,k);T=T0}return x.getImageData(0,0,c.width,c.height).data};
 const at=i=>[((i/4)%(BW2*Q))/Q+OX,Math.floor(i/4/(BW2*Q))/Q+OY];
 /* swap some painters for the time of f */
 const swap=(M,f)=>{const K={};for(const n in M)if(typeof window[n]==='function'){K[n]=window[n];window[n]=M[n](K[n])}try{return f()}finally{for(const n in K)window[n]=K[n]}};
 const none=()=>function(){},loud=k=>function(p,...a){return k.call(this,Object.assign({},p,{C:()=>'#00ff00'}),...a)};
 const green=d=>{let n=0;for(let i=0;i<d.length;i+=4)if(d[i+3]>200&&d[i+1]>200&&d[i]<70&&d[i+2]<70)n++;return n};
 const BARE={cnCoat:none,cnCloak:none,cnDrape:none,cnFlap:none,cnLin:none,cnArm:none,cnHand:none,cnGrip:none};
 /* 1. skin: pale and warm (his face is '#f4e4de'), anywhere below his chin */
 {const bad=[],o={};for(const ph of [1,2,3])for(const s of Object.keys(POSE)){const d=pic(s,ph);let n=0,face=0;for(let i=0;i<d.length;i+=4){if(d[i+3]<=200)continue;const r=d[i],q=d[i+1],b=d[i+2];if(!(r>190&&q>160&&r-b>10&&r-b<50&&r-q<50))continue;const y=at(i)[1];
    const lean=s==='sm1'?12:s==='strike'||s==='grab1'||s==='grab2'?5:0,x=at(i)[0];if(y>-13+lean||Math.abs(x)>16)n++;else face++}o[s+ph]=[n,face];if(n>6||face<150)bad.push([s+ph,n,face])}
  out.data.skin=o;rec('below his chin no skin shows: gloves on both hands, a cloth round his neck (13 poses of each phase; his face is still there)',!bad.length,bad.slice(0,8))}
 /* 2. his legs: how much of them the clothes hide */
 {const L={cnLeg:loud,cnLegH:loud},o={},bad=[];for(const ph of [1,2,3])for(const s of Object.keys(POSE)){const all=green(swap(Object.assign({},BARE,L),()=>pic(s,ph))),seen=green(swap(L,()=>pic(s,ph)));o[s+ph]=[all,seen,+(1-seen/Math.max(1,all)).toFixed(2)];if(all<400||seen>all*.42)bad.push([s+ph].concat(o[s+ph]))}
  out.data.legs=o;rec('the coat falls over his knees: six tenths of his legs or more are covered in every pose',!bad.length,bad.slice(0,8))}
 /* 3. the cloak closes round him while he waits and opens when he strikes: the arm he does not fight with */
 {const A={cnHand:loud},o={},bad=[];for(const ph of [1,2,3])for(const s of ['idle','recover','wind','strike','cast','stagger']){const a=green(swap(Object.assign({},BARE,A,{cnHand:loud}),()=>pic(s,ph))),n=green(swap(A,()=>pic(s,ph)));o[s+ph]=[a,n];const shut=s==='idle'||s==='recover';if(shut?n>8:s==='cast'?0:n<a*.5)bad.push([s+ph,a,n])}
  out.data.hand=o;rec('closed round him while he waits the cloak hides his other hand, in a move the hand is free',!bad.length,bad)}
 /* 4. it opens and closes in many small steps, no jump: the clothes' picture between two frames of the running game */
 {const k=Object.assign({},B),T0=T,F0=FRD,seen=[];try{FRD=1;CBG=null;CNW=null;Object.assign(B,{ph:1,hf:0,guard:0,cg:null,f:1});const K=typeof cnDrape==='function'?cnDrape:null;if(K)cnDrape=function(p,q){if(!drawB.nw)seen.push(q.wr);return K.apply(this,arguments)};
   try{const run=(s,n)=>{for(let i=0;i<n;i++){T+=1/60;B.s=s;B.t=.3;const c=document.createElement('canvas');c.width=c.height=8;const g0=g;g=c.getContext('2d');drawB.gh=1;try{drawB()}finally{g=g0;drawB.gh=0}}};run('idle',40);run('wind',30);run('strike',12);run('recover',40)}finally{if(K)cnDrape=K}}
  finally{for(const q in B)if(!(q in k))delete B[q];Object.assign(B,k);T=T0;FRD=F0;CBG=null}
  let jump=0;for(let i=1;i<seen.length;i++)jump=Math.max(jump,Math.abs(seen[i]-seen[i-1]));out.data.wrap={n:seen.length,jump:+jump.toFixed(2),from:seen[39],open:seen[69],end:seen[seen.length-1]};
  rec('the cloak opens and closes in steps, not in one jump: closed while he waits, open in the wind-up, closed again afterwards',seen.length===122&&seen[39]===1&&seen[69]===0&&seen[seen.length-1]===1&&jump<.35,out.data.wrap)}
 /* 5. sitting in his throne the coat lies over his thighs */
 {const L={cnLeg:loud},sit=()=>{drawB.ci=1;try{return pic('intro',1,{t:2.5})}finally{drawB.ci=0}},all=green(swap(Object.assign({},BARE,L),sit)),seen=green(swap(L,sit));out.data.sit=[all,seen];rec('in his throne the coat lies over his thighs (a third of his legs or more), his boots look out',all>300&&seen<all*.67&&seen>all*.1,[all,seen])}
}catch(e){rec('threw',false,String(e.stack||e))}finish()})();
