/* smoother motion (psm): the hero's legs and the weapon at rest blend into a new state over PSMT instead of jumping in one frame.
   One walk through the real game loop (frame() at 120 a second): stand, run, jump while running, land, stop, a light attack, a jump in place.
   It is played twice, with PSM=0 (as before) and PSM=1, and the drawn legs (P.psm.lg.d) and weapon angle (P.psm.an.d) are compared frame by frame. */
(function(){const out={steps:[],data:{}};const rec=(n,ok,info)=>out.steps.push({name:n,ok:!!ok,info:ok?undefined:info});
function finish(){out.errors=window.__errs;const p=document.createElement('pre');p.id='__t';p.textContent='B64['+btoa(unescape(encodeURIComponent(JSON.stringify(out))))+']';document.body.appendChild(p)}
try{window.__noCamp=1;window.__noFast=1;window.requestAnimationFrame=()=>0;
 let ts=1e6;const fr=()=>{ts+=1000/120;frame(ts)};
 const lg=()=>P.psm&&P.psm.lg?P.psm.lg.d.slice():null,an=()=>P.psm&&P.psm.an?P.psm.an.d[0]:null;
 const start=()=>{localStorage.clear();readSave(1);cleanSave();readRun(1);save();startPlay();cut=null;
  setupStage(3,{s:3,kind:'normal',goal:'clear',th:'meadow',name:'T',haz:'',chest:false,forge:false});cut=null;enemies=[];PL=[];fade=0;P.x=300;P.y=G;P.on=true;   /* PL=[]: flat ground, so both walks go the same way (the ledges are new each time) */
  P.vy=0;gs.ev=null;for(const k in K)K[k]=0;
  T=100;last=ts;delete P.psm};   /* the same clock in every walk (the weapon at rest sways with T; last: the first frame is 1/120 s too), and no blend left from the walk before */
 /* the walk; hook(i) runs after frame i */
 const walk=(on,hook)=>{PSM=on;start();const rows=[];let i=0;
  const run=(sec)=>{for(let n=0;n<Math.round(sec*120);n++){fr();enemies=[];const L=P.psm&&P.psm.lg,A=P.psm&&P.psm.an;
    rows.push({i,lg:lg(),lm:L?L.m:'',an:an(),am:A?A.m:'',x:P.x,y:P.y});if(hook)hook(i,rows);i++}};
  run(.4);press('d');run(.5);press('w');run(.15);rel('w');run(.9);rel('d');run(.5);press('e');run(.08);rel('e');run(.6);press('w');run(.15);rel('w');run(1.0);
  for(const k in K)K[k]=0;PSM=1;return rows};
 const off=walk(0),on=walk(1);
 const dmax=(p,q)=>Array.isArray(p)?Math.max(...p.map((v,j)=>Math.abs(q[j]-v))):Math.abs(q-p);
 const rest=m=>m&&m!=='a';
 /* fastest change between two frames, in radians a second; legs: all frames; weapon: frames at rest or coming back to rest (into an attack and
    during it the weapon moves as the attack says) */
 const fast=(rows,k)=>{let m=0,at='';for(let i=1;i<rows.length;i++){const a=rows[i-1],b=rows[i];if(a[k]==null||b[k]==null)continue;
   if(k==='an'&&!rest(b.am))continue;const d=dmax(a[k],b[k])*120;if(d>m){m=d;at=(k==='an'?a.am+'>'+b.am:a.lm+'>'+b.lm)+' @'+b.i}}return{m:+m.toFixed(1),at}};
 const F={offLg:fast(off,'lg'),offAn:fast(off,'an'),onLg:fast(on,'lg'),onAn:fast(on,'an')};out.data.fast=F;
 out.data.modes=[...new Set(off.map(r=>r.lm))];
 rec('the walk visits standing, running, the jump, the landing crouch and a swing\'s stance',['idle','run','air','cr','st'].every(m=>out.data.modes.includes(m)),out.data.modes);
 rec('as before (PSM=0) the legs and the weapon jump: faster than 60 radians a second between two frames',F.offLg.m>60&&F.offAn.m>60,F);
 rec('with PSM=1 the legs never move faster than 25 radians a second, and the weapon at rest neither',F.onLg.m<=25&&F.onAn.m<=25,F);
 {const k=off.findIndex((r,i)=>!on[i]||r.x!==on[i].x||r.y!==on[i].y||r.lm!==on[i].lm||r.am!==on[i].am);
  rec('the hero goes the same way with and without: only the drawing changes',off.length===on.length&&k<0,{n:[off.length,on.length],k,off:off[k],on:on[k]})}
 /* outside a blend the pose is exactly the one drawn before: PSMT after each change of state, every frame matches */
 {const nb=Math.ceil(PSMT*120)+1;let last=-1e9,bad=null,n=0;
  for(let i=0;i<on.length;i++){if(i>0&&(on[i].lm!==on[i-1].lm||on[i].am!==on[i-1].am))last=i;if(i-last<nb)continue;n++;
   if(dmax(on[i].lg,off[i].lg)>1e-9||Math.abs(on[i].an-off[i].an)>1e-9){bad={i,on:on[i],off:off[i]};break}}
  rec('0.1 s after each change of state the legs and the weapon are exactly as before (the run cycle keeps its full swing)',!bad&&n>300,bad||{n})}
 /* into an attack the weapon answers at once */
 {const k=on.findIndex((r,i)=>i>0&&r.am==='a'&&on[i-1].am!=='a');
  rec('on the first frame of a light attack the weapon is where the attack puts it (no blend into it)',k>0&&Math.abs(on[k].an-off[k].an)<1e-9,{k,on:on[k]&&on[k].an,off:off[k]&&off[k].an})}
 /* the same pose when the hero is drawn twice in a frame, and journey figures leave the hero's blend alone */
 {let twice=null,jn=null,seen=0;const want=[];
  walk(1,(i,rows)=>{const r=rows[rows.length-1];if(i>0&&rows[i-1].lm!==r.lm)want.push(i);
   if(want.length&&i===want[0]+3&&seen<3){seen++;want.shift();const s0=JSON.stringify(P.psm);
    FRD=1;try{draw()}finally{FRD=0}if(JSON.stringify(P.psm)!==s0&&!twice)twice={i,lm:r.lm};
    const s1=JSON.stringify(P.psm);jnHero(200,200,{mv:true,wt:1.3,on:false,vy:-300});if(JSON.stringify(P.psm)!==s1&&!jn)jn={i}}});
  rec('drawn twice in one frame the hero is drawn the same, and a journey figure drawn between leaves the blend alone',seen===3&&!twice&&!jn,{seen,twice,jn})}
 /* a picture drawn outside the game loop (tests, film scripts) shows the exact pose, even halfway through a blend */
 {let got=null;walk(1,(i,rows)=>{const r=rows[rows.length-1];if(got===null&&i>0&&rows[i-1].lm==='idle'&&r.lm==='run'){
   const mid=P.psm.lg.f?1:0;draw();got={mid,eq:dmax(lg(),off[i].lg)<1e-9,f:P.psm.lg.f}}});
  rec('mid-blend, a draw() outside frame() shows the exact new pose and ends the blend',got&&got.mid===1&&got.eq&&got.f===null,got)}
 /* a scene pose is drawn as made, and the hero blends out of it */
 {PSM=1;start();for(let n=0;n<20;n++)fr();const pz={legs:[-.9,1.4,.5,1.2],ang:1.1,nb:1};PZ=pz;fr();const inS=lg(),inA=an();PZ=null;fr();const outS=lg();for(let n=0;n<20;n++)fr();const later=lg();
  rec('a scene pose (PZ) is drawn exactly as made; afterwards the legs blend out of it and settle',dmax(inS,pz.legs)<1e-9&&Math.abs(inA-1.1)<1e-9&&dmax(outS,pz.legs)>0&&dmax(outS,later)>0&&dmax(later,[0,0,0,0])<1e-9,{inS,inA,outS,later})}
 /* the switch */
 rec('PSM, PSMT, PSMD and FRD exist; PSMT is 0.09 s; outside drawing the flags are down',typeof PSM==='number'&&PSMT===.09&&PSMD===0&&FRD===0,{PSM,PSMT,PSMD,FRD});
}catch(e){rec('threw',false,String(e&&e.stack||e))}
finish()})();
