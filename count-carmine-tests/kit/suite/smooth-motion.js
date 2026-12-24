/* smoother motion (psm): the hero's legs and the weapon at rest blend into a new state over PSMT instead of jumping in one frame, and a dash
   has a stride of its own. Every walk goes through the real game loop (frame()) and is played twice, with PSM=0 (as before) and PSM=1, (the hero's moves draw no random numbers, so both go
   the same way: checked); the drawn legs (P.psm.lg.d) and weapon angle (P.psm.an.d) are compared frame by frame.
   1. One walk at 120 frames a second: stand, run, jump while running, land, stop, a light attack, a jump in place.
   2. A walk for each of the 8 weapons at 60 a second (Storm's Rage switched on; it blends back to rest over SRBT, twice PSMT): a light attack while starting to run, heavy, skill, knife or dagger or trident throw (or Storm's Rage's axe, called back),
      shield throw, block, an air swing, an air heavy (Air Smash, downslam, Sky Shot), a double jump, a dash from standing and one while running.
   3. A hit-stop in the middle of a blend; a pose made by hand (PZ); drawing twice in a frame; drawing outside frame(); making camp (which
      frame() plays without step()); dashes in water.
   Sections 1-3 test the smoothing alone (LGA=0). 4. The ledge moves (LGA): a push-off, a step off an edge, a drop through a ledge, a soft
      landing. A trip over one ledge at 120 a second, and for each of the 7 weapons at 60 with attacks, double jumps, dashes and an air heavy
      inside the moves, played with LGA=0 and LGA=1 (PSM=1 both): the same way, the moves seen and visible, exactly as before outside them,
      no snap, their lengths, their dust; ended by a walk and by making camp; none in water. */
(function(){const out={steps:[],data:{}};const rec=(n,ok,info)=>out.steps.push({name:n,ok:!!ok,info:ok?undefined:info});
function finish(){out.errors=window.__errs;const p=document.createElement('pre');p.id='__t';p.textContent='B64['+btoa(unescape(encodeURIComponent(JSON.stringify(out))))+']';document.body.appendChild(p)}
try{window.__noCamp=1;window.__noFast=1;window.requestAnimationFrame=()=>0;
 let ts=1e6,HZ=120;const fr=()=>{ts+=1000/HZ;frame(ts)};
 const lg=()=>P.psm&&P.psm.lg?P.psm.lg.d.slice():null,an=()=>P.psm&&P.psm.an?P.psm.an.d[0]:null;
 const start=w=>{LGA=0;localStorage.clear();   /* LGA=0: sections 1-3 test the smoothing alone; section 4 turns the ledge moves on */
  readSave(1);cleanSave();window.__srOn=1;for(const q of [0,1,2,3,4,5,6,7])SAVE.wf[q]=1;SAVE.she='thr';SAVE.shs={thr:3};readRun(1);save();startPlay();cut=null;
  setupStage(3,{s:3,kind:'normal',goal:'clear',th:'meadow',name:'T',haz:'',chest:false,forge:false});cut=null;enemies=[];PL=[];fade=0;P.x=300;P.y=G;P.on=true;   /* PL=[]: flat ground, so both walks go the same way (the ledges are new each time) */
  P.vy=0;gs.ev=null;for(const k in K)K[k]=0;if(w!==undefined){P.w=w;stats();P.hp=P.mh;P.st=P.ms}
  T=100;ts=1e6;last=ts;delete P.psm};   /* the same clock in every walk (the weapon at rest sways with T; ts and last: every frame's step is the same to the last digit), and no blend left from the walk before */
 let rows=null,ii=0,hook=null,pd=null,cur='';
 /* a row per frame; dr: the hero was drawn in it (psm hands out a new array each time it runs: not while the hero blinks after a hit or a slam) */
 const run=sec=>{for(let n=0;n<Math.round(sec*HZ);n++){fr();enemies=[];const L=P.psm&&P.psm.lg,A=P.psm&&P.psm.an,dr=!!L&&L.d!==pd;pd=L?L.d:null;
   rows.push({i:ii,lg:lg(),lm:L?L.m:'',an:an(),am:A?A.m:'',x:P.x,y:P.y,c:PSC,dr,cur,act:P.act||'',e:P.e,sk0:P.sk0||'',nw:(q=>q&&q.nw?1:0)(dzPose()),   /* nw: his weapon is not in his hand (the thrown daggers of an Air Smash): it has no angle; fl: blocking 1, dashing 2, shield out 4, trident out 8, knife or dagger thrown 16, somersault 32, on the ground 64, in water 128, Storm's Rage thrown 256 */
    fl:(P.blk?1:0)|(P.dash>0?2:0)|(P.shOut?4:0)|(P.trO?8:0)|(P.kt>0||P.ktk>0?16:0)|(P.flip>0?32:0)|(P.on?64:0)|(wtSw()||oqpOn()?128:0)|(P.srX||P.srW>0?256:0),
    lgv:P.lg?P.lg.m:'',du:fx.reduce((a,f)=>a+(f.lgd?1:0),0),ct:cut?1:0});   /* lgv: the ledge move running (LGA), du: its dust in the air, ct: a walk holds the game */if(hook)hook(ii,rows);ii++}};
 const walk=(on,h)=>{HZ=120;PSM=on;start();rows=[];ii=0;pd=null;hook=h||null;
  run(.4);press('d');run(.5);press('w');run(.15);rel('w');run(.9);rel('d');run(.5);press('e');run(.08);rel('e');run(.6);press('w');run(.15);rel('w');run(1.0);
  for(const k in K)K[k]=0;PSM=1;hook=null;return rows};
 const dmax=(p,q)=>Array.isArray(p)?Math.max(...p.map((v,j)=>Math.abs(q[j]-v))):Math.abs(q-p);
 const rest=m=>m&&m!=='a'&&m!=='pz';
 /* ---- 1. the walk at 120 a second ---- */
 const off=walk(0),on=walk(1);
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
 {const nb=Math.ceil(PSMT*120)+1,na=Math.ceil((typeof THWB==='number'?THWB:PSMT)*120)+1;let last=-1e9,bad=null,n=0;   /* the sword comes home over THWB (.3 s, since 2026-12-24), the legs over PSMT */
  for(let i=0;i<on.length;i++){if(i>0&&(on[i].lm!==on[i-1].lm||on[i].am!==on[i-1].am))last=i;if(i-last<nb)continue;n++;
   if(dmax(on[i].lg,off[i].lg)>1e-9||i-last>=na&&Math.abs(on[i].an-off[i].an)>1e-9){bad={i,on:on[i],off:off[i]};break}}
  rec('0.1 s after each change of state the legs and the weapon are exactly as before (the run cycle keeps its full swing)',!bad&&n>300,bad||{n})}
 /* ---- 2. every weapon, every move ---- */
 const walkW=(on,w)=>{HZ=60;PSM=on;start(w);rows=[];ii=0;pd=null;hook=null;cur='';
  const act=(k,h,lb)=>{cur=lb||k;press(k);run(h);rel(k)},full=()=>{P.st=P.ms;P.acd=0;P.dcd=0;if(P.cds)P.cds[P.w]=0;P.kt=0;P.ktk=0};
  run(.3);press('d');run(.06);act('e',.05);run(.45);rel('d');run(.3);   /* a light attack while the legs blend into the run */
  full();act('r',.35);run(.7);full();act('g',.05);run(1);full();act('q',.05);run(.6);{let n=0;while(P.trO&&n<300){run(1/60);n++}}   /* the trident is let come back */
  if(P.srX){act('q',.05);let n=0;while(P.srX&&n<300){run(1/60);n++}}   /* Storm's Rage's axe does not come back by itself (step 4a): Q calls it back, so the rest of the walk is made with it in hand */
  full();rows.xok=shK()==='thr'&&shRdy();act('x',.05);run(.6);act('f',.4);run(.3);   /* xok: the Throwing Shield is on the arm (sword, spear, trident, bare fists) */
  full();act('w',.12,'j');run(.1);act('e',.05,'ae');run(.8);   /* an air swing */
  full();act('w',.12,'j');run(.15);full();act('r',.05,'ar');run(1.2);   /* an air heavy */
  full();act('w',.1,'j');run(.15);act('w',.08,'flip');run(1);   /* a double jump: the somersault */
  full();act('c',.05,'c1');run(.5);cur='';press('d');run(.2);full();act('c',.05,'c2');run(.4);rel('d');run(.4);   /* dashes */
  for(const k in K)K[k]=0;PSM=1;return rows};
 const MOV={},WN=['sword','spear','axe','bow','daggers','rapier','trident','storm'],seen=new Set(),seenOff=new Set(),W={};let pathBad=null,actBad=null,pzBad=null,afterBad=null,stride=0,nAct=0,nPz=0,nAfter=0,nUp=0,nBlow=0;
 const BW=PSMT+1.5/60;   /* a blend lasts PSMT on its clock (PSC, which stands still in a hit-stop), plus the frame it starts on */
 for(let w=0;w<8;w++){const a=walkW(0,w),b=walkW(1,w),d={onLg:0,offLg:0,onAn:0,offAn:0,at:''};
  a.forEach(r=>seenOff.add(r.lm));b.forEach(r=>seen.add(r.lm));
  let lc=-1e9,lf=null,lt=null,ldh=-1e9,pv=null,qv=null;   /* lc: the blend clock at the last change of state, lf and lt: the frames either side of it; ldh: the clock at the last frame of a dash; pv, qv: the last frames drawn */
  for(let i=0;i<b.length;i++){const o=a[i],n=b[i];
   if(!pathBad&&(!o||o.x!==n.x||o.y!==n.y||o.dr!==n.dr||(n.dr&&(o.am!==n.am||(n.lm!=='dh'&&o.lm!==n.lm)))))pathBad={w:WN[w],i,off:o,on:n};
   if(!n.dr||!o.dr)continue;   /* the hero is not drawn in this frame: nothing to compare */
   const p=pv,q=qv;pv=n;qv=o;
   /* Storm's Rage's own swings (2026-12-21) are raised from wherever it is held, a blend on its way included: free until the blow begins (.06 s
       before a light attack lands, .15 or more before a heavy one), exact from there on */
    const raise=w===7&&n.act&&n.act===o.act&&n.e<WP[7][n.act].h-(n.act==='L'?.06:.15);if(raise)nUp++;
    if((o.am==='a'||o.am==='pz')&&!raise){nAct++;if(w===7&&n.act)nBlow++;if(!actBad&&!n.nw&&Math.abs(o.an-n.an)>1e-9)actBad={w:WN[w],i,off:o,on:n}}
   if(o.lm==='pz'){nPz++;if(!pzBad&&dmax(o.lg,n.lg)>1e-9)pzBad={w:WN[w],i,what:'in',off:o,on:n}}
   if(p&&p.lm==='pz'&&n.lm!=='pz'&&n.lm!=='dh'&&!pzBad&&dmax(o.lg,n.lg)>1e-9)pzBad={w:WN[w],i,what:'out',off:o,on:n};
   if(p&&p.am==='pz'&&n.am!=='pz'&&!pzBad&&Math.abs(o.an-n.an)>1e-9)pzBad={w:WN[w],i,what:'weapon out',off:o,on:n};
   if(n.lm==='dh'&&dmax(n.lg,[-.75,.35,.7,.5])<1e-9)stride++;
   if(p&&(n.lm!==p.lm||n.am!==p.am)){lc=n.c;lf=p;lt=n}if(n.lm==='dh')ldh=n.c;
   const inB=n.c-lc<(w===7?SRBT+1.5/60:BW),inA=n.c-lc<(w===0&&typeof THWB==='number'?THWB+1.5/60:w===7?SRBT+1.5/60:BW);   /* Storm's Rage goes back to rest over SRBT: its rest is far from where its attacks end */
   /* how fast the pose moves at a change of state and through its blend, between two frames in a row (not into or out of a pose made by
      hand; the weapon not into an attack) */
   if(p&&p.i===n.i-1&&inB){const lgOk=lt.lm!=='pz'&&lf.lm!=='pz',anOk=rest(lt.am)&&lf.am!=='pz';
    if(lgOk){const v=dmax(p.lg,n.lg)*60;if(v>d.onLg){d.onLg=v;d.at=lf.lm+'>'+lt.lm+' @'+i}if(n===lt)d.offLg=Math.max(d.offLg,dmax(q.lg,o.lg)*60)}
    if(anOk){const v=Math.abs(n.an-p.an)*60;if(v>d.onAn){d.onAn=v;d.atA=lf.am+'>'+lt.am+' @'+i}if(n===lt)d.offAn=Math.max(d.offAn,Math.abs(o.an-q.an)*60)}}
   /* after the blend, exactly as before (not in a dash's stride, which is new, nor in the blend out of it) */
   if(!inB&&n.c-ldh>=BW&&n.lm!=='dh'){nAfter++;if(!afterBad&&(dmax(o.lg,n.lg)>1e-9||!inA&&Math.abs(o.an-n.an)>1e-9))afterBad={w:WN[w],i,off:o,on:n}}}
  for(const k of ['onLg','offLg','onAn','offAn'])d[k]=+d[k].toFixed(1);W[WN[w]]=d;
  {const M={};for(const r of b){if(!r.cur)continue;const m=M[r.cur]||(M[r.cur]={act:new Set(),sk0:new Set(),fl:0,a:0,pz:0});if(r.act)m.act.add(r.act);if(r.sk0)m.sk0.add(r.sk0);m.fl|=r.fl;if(r.am==='a')m.a=1;if(r.am==='pz')m.pz=1}
   MOV[WN[w]]=Object.fromEntries(Object.entries(M).map(([k,m])=>[k,{act:[...m.act].join(','),sk0:[...m.sk0].join(','),fl:m.fl,a:m.a,pz:m.pz}]));MOV[WN[w]].xok=!!b.xok}}
 out.data.weapons=W;out.data.wmodes=[...seen];out.data.moves=MOV;
 const need=['idle','run','air','fl','cr','st','as','sm','pl','sk','dh','pz'];
 rec('the weapon walks visit every state of the legs: standing, running, jump, somersault, landing, stance, air swing, Air Smash, downslam, Sky Shot, dash, a pose made by hand',need.every(m=>seen.has(m))&&!seenOff.has('dh'),{seen:[...seen],missing:need.filter(m=>!seen.has(m)),offDh:seenOff.has('dh')});
 rec('with every weapon the hero goes the same way with and without: only the drawing changes',!pathBad,pathBad);
 rec('every weapon: in every attack, skill, throw and block the weapon is exactly where the move puts it, from its first frame (no blend into a move; Storm\'s Rage from the start of its blow)',!actBad&&nAct>200&&nBlow>20&&nUp<nBlow*3,actBad||{nAct,nUp,nBlow});
 rec('a pose made by hand (throws, downslams, the forge, climbing, scenes) is drawn exactly as before, going in and coming out',!pzBad&&nPz>0,pzBad||{nPz});
 rec('every weapon: 0.1 s after each change of state the legs and the weapon are exactly as before',!afterBad&&nAfter>2000,afterBad||{nAfter});
 /* a blend (smoothstep over PSMT) moves at most 1.5 x the distance / PSMT: 1.5 rad back from an Air Smash is 25 a second at its fastest,
    where the same in one frame was 90 */
 {const v=Object.values(W),onL=Math.max(...v.map(d=>d.onLg)),offL=Math.max(...v.map(d=>d.offLg)),onA=Math.max(...v.map(d=>d.onAn)),offA=Math.max(...v.map(d=>d.offAn));
  rec('every weapon: at a change of state the legs move at most 30 radians a second with PSM=1 and the weapon going back to rest at most 35 (both jumped by more than 60 before)',onL<=30&&offL>60&&onA<=35&&offA>60,{onL,offL,onA,offA,W})}
 rec('a dash takes its stride: the front leg reaching, the back one trailing',stride>=7,{stride});
 /* each weapon really made each move (a move refused would have passed the checks above unseen) */
 {const AIR=['plunge','smash','skyshot'],has=(m,k)=>m[k]||{act:'',sk0:'',fl:0},miss=[];
  const fired={e:m=>has(m,'e').act.includes('L'),r:m=>has(m,'r').act.includes('H'),g:m=>has(m,'g').sk0.split(',').some(s=>s&&!AIR.includes(s)),
   q:m=>(has(m,'q').fl&(8|16|256))>0,x:m=>!m.xok||(has(m,'x').fl&4)>0,f:m=>(has(m,'f').fl&1)>0,ae:m=>has(m,'ae').act.includes('L'),
   ar:m=>has(m,'ar').sk0.split(',').some(s=>AIR.includes(s)),flip:m=>(has(m,'flip').fl&32)>0,c1:m=>(has(m,'c1').fl&2)>0,c2:m=>(has(m,'c2').fl&2)>0};
  for(const w of WN)for(const k in fired)if(!MOV[w]||!fired[k](MOV[w]))miss.push(w+':'+k);
  rec('each of the 7 weapons really made every move of its walk: light, heavy, skill, throw, shield throw (where the Throwing Shield is on the arm), block, air swing, air heavy, somersault, both dashes',!miss.length&&WN.filter(w=>MOV[w]&&MOV[w].xok).length>=3,{miss,xok:WN.filter(w=>MOV[w]&&MOV[w].xok)})}
 /* ---- 3. a hit-stop, a pose made by hand, drawing twice, drawing outside the loop ---- */
 /* a hit-stop holds the blend still, as it holds the rest of the game; it goes on after */
 {let at=-1,held=0,moved=false,L0=null;
  walk(1,(i,rs)=>{const r=rs[rs.length-1];if(at<0&&i>0&&rs[i-1].lm==='idle'&&r.lm==='run'){at=i;L0=r.lg;hst=.1}
   else if(at>=0&&i>at&&!moved){if(dmax(r.lg,L0)<1e-12)held++;else moved=true}});
  rec('a hit-stop in the middle of a blend holds the legs still for its length, and the blend goes on after it',at>0&&held>=11&&held<=13&&moved,{at,held,moved})}
 /* a pose made by hand is drawn as made, and afterwards the hero's own pose at once */
 {PSM=1;HZ=120;start();for(let n=0;n<20;n++)fr();const pz={legs:[-.9,1.4,.5,1.2],ang:1.1,nb:1};PZ=pz;fr();const inS=lg(),inA=an();PZ=null;fr();const outS=lg(),outA=an(),off1=P.psm.an.m;
  rec('a scene pose (PZ) is drawn exactly as made; the frame after it, the hero\'s own pose exactly (no blend out of it)',dmax(inS,pz.legs)<1e-9&&Math.abs(inA-1.1)<1e-9&&dmax(outS,[0,0,0,0])<1e-9&&Math.abs(outA-1.1)>.5,{inS,inA,outS,outA,off1})}
 /* the same pose when the hero is drawn twice in a frame, and journey figures leave the hero's blend alone */
 {let twice=null,jn=null,seen=0;const want=[];
  walk(1,(i,rs)=>{const r=rs[rs.length-1];if(i>0&&rs[i-1].lm!==r.lm)want.push(i);
   if(want.length&&i===want[0]+3&&seen<3){seen++;want.shift();const s0=JSON.stringify(P.psm);
    FRD=1;try{draw()}finally{FRD=0}if(JSON.stringify(P.psm)!==s0&&!twice)twice={i,lm:r.lm};
    const s1=JSON.stringify(P.psm);jnHero(200,200,{mv:true,wt:1.3,on:false,vy:-300});if(JSON.stringify(P.psm)!==s1&&!jn)jn={i}}});
  rec('drawn twice in one frame the hero is drawn the same, and a journey figure drawn between leaves the blend alone',seen===3&&!twice&&!jn,{seen,twice,jn})}
 /* a picture drawn outside the game loop (tests, film scripts) shows the exact pose, even halfway through a blend */
 {let got=null;walk(1,(i,rs)=>{const r=rs[rs.length-1];if(got===null&&i>0&&rs[i-1].lm==='idle'&&r.lm==='run'){
   const mid=P.psm.lg.f?1:0;draw();got={mid,eq:dmax(lg(),off[i].lg)<1e-9,f:P.psm.lg.f}}});
  rec('mid-blend, a draw() outside frame() shows the exact new pose and ends the blend',got&&got.mid===1&&got.eq&&got.f===null,got)}
 /* making camp, which frame() plays without step(): exactly as before in every frame of it, from a run and from a dash (it is drawn as made) */
 {const campWalk=(on,dash)=>{HZ=60;PSM=on;start(0);rows=[];ii=0;pd=null;hook=null;cur='';
   run(.3);press('d');run(.3);if(dash){P.dcd=0;P.st=P.ms;press('c');run(2/60);rel('c')}
   window.__noCamp=0;try{openMenu()}finally{window.__noCamp=1}const c0=ii,camped=campBusy();rel('d');
   run(1.3);const c1=ii,menu=menuOpen;closeMenu();run(.3);PSM=1;return{rows,c0,c1,camped,menu}};
  let bad=null,n=0,ok=true;
  for(const dash of [0,1]){const A=campWalk(0,dash),B=campWalk(1,dash);if(!A.camped||!B.camped||!A.menu)ok=false;
   for(let i=A.c0;i<A.c1;i++){const o=A.rows[i],q=B.rows[i];if(!o.dr||!q.dr)continue;n++;
    if(!bad&&(dmax(o.lg,q.lg)>1e-9||Math.abs(o.an-q.an)>1e-9))bad={dash,i,off:o,on:q}}}
  rec('making camp (played without step()), from a run or from a dash, is drawn exactly as before, and so is the hero by the open menu after it',ok&&!bad&&n>100,bad||{ok,n})}
 /* no stride in water: a dash on a flooded island and in the ocean keeps the swimmer's legs */
 try{const wet=ocean=>{HZ=60;PSM=1;window.__oqOn=ocean?1:0;start(0);
    if(ocean){setupStage(OQ_AT-1,oqDef(1));cut=null;P.x=400;P.y=G-100;P.on=false;P.vy=0;gs.oqB.st.cd=1e9;OQPV.T=-1}
    else{setupStage(5,{s:5,kind:'normal',goal:'clear',th:'lagoon',name:'T',haz:'flood',chest:false,forge:false});cut=null;gs.ev=null;enemies=[];P.x=400;P.y=G;P.on=true;P.vy=0}
    rows=[];ii=0;pd=null;cur='';hook=ocean?()=>{if(gs.oqB)gs.oqB.st.cd=1e9}:null;
    run(.3);for(let k=0;k<2;k++){P.dcd=0;P.st=P.ms;press('c');run(.05);rel('c');run(.5);press('d');run(.2);P.dcd=0;P.st=P.ms;press('c');run(.05);rel('c');run(.4);rel('d')}
    hook=null;window.__oqOn=0;const wd=rows.filter(r=>r.dr&&(r.fl&2)&&(r.fl&128));return{wd:wd.length,dh:wd.filter(r=>r.lm==='dh').length}};
  const fl=wet(0),oc=wet(1);
  rec('no stride in water: dashing on a flooded island and in the ocean keeps the swimmer\'s legs',fl.wd>5&&fl.dh===0&&oc.wd>5&&oc.dh===0,{flood:fl,ocean:oc})}
 catch(e){window.__oqOn=0;rec('no stride in water: dashing on a flooded island and in the ocean keeps the swimmer\'s legs',false,String(e&&e.stack||e))}
 /* ---- 4. ledge moves (LGA) ---- */
 const LM=['to','wo','dp','ls'],isL=m=>LM.includes(m);
 const walkL=(on,w,hz,combo)=>{HZ=hz;PSM=1;start(w);LGA=on;rows=[];ii=0;pd=null;hook=null;cur='';const L=mkPlat({x:520,y:G-92,w:170});PL=[L];
  const act=(k,h,lb)=>{if(lb)cur=lb;press(k);run(h);rel(k)},full=()=>{P.st=P.ms;P.acd=0;P.dcd=0;if(P.cds)P.cds[P.w]=0;P.kt=0;P.ktk=0},
   until=(f,mx)=>{let n=0;while(!f()&&n<(mx||Math.round(4*hz))){run(1/hz);n++}},
   place=(x,top,lb)=>{for(const k in K)K[k]=0;cur=lb;P.x=x;P.y=top?L.y:G;P.on=true;P.vy=0;full();run(.3)},onL=()=>P.on&&P.y<G-5,down=()=>P.on&&P.y>=G-1;
  place(L.x-80,0,'a');press('d');run(.1);act('w',.12);until(onL);run(.2);until(()=>!P.on);until(()=>P.on);run(.3);rel('d');run(.3);   /* onto the ledge (a soft landing), off its far edge, down to the ground */
  place(L.x+L.w+60,0,'b');press('a');until(()=>P.x<=L.x+L.w+45);act('w',.12);until(onL);run(.1);rel('a');run(.4);act('s',.05);until(down);run(.4);   /* back onto it from the right; a drop through it with S */
  place(300,0,'c');act('w',.1);until(()=>P.vy>=0);act('w',.08);until(()=>P.on);run(.3);   /* a jump in place, a double jump at its top */
  if(combo){
   place(300,0,'d');act('w',.06);act('e',.05);until(()=>P.on);run(.4);   /* a light attack inside a push-off */
   place(300,0,'e');act('w',.06);act('w',.05);until(()=>P.on);run(.4);   /* a double jump inside a push-off */
   place(L.x+30,1,'f');press('d');until(()=>P.x>L.x+L.w-12);act('e',.05);until(down);rel('d');run(.4);   /* walking off the edge in an attack */
   place(L.x+L.w-40,1,'g');press('d');run(.05);full();act('c',.05);until(down);rel('d');run(.4);   /* a dash off the edge */
   place(L.x+60,1,'h');act('s',.05);run(.05);full();act('r',.05);until(()=>down()&&!P.sk0&&!P.act);run(.5);   /* an air heavy inside a drop */
   place(L.x+60,1,'i');act('s',.05);run(.04);full();act('c',.05);until(down);run(.4);   /* an air dash inside a drop */
   place(L.x-80,0,'j');press('d');run(.1);act('w',.12);until(onL);full();act('e',.05);rel('d');run(.5);   /* an attack inside a soft landing */
   place(L.x-80,0,'k');press('d');run(.1);act('w',.12);until(onL);act('w',.1);rel('d');until(()=>P.on);run(.4)}   /* a jump inside a soft landing */
  for(const k in K)K[k]=0;LGA=1;return rows};
 /* off and on frame by frame. Tainted: a frame in a move, PSMT (+1.5 frames) after one, or in a blend begun in such a stretch (its pose was
    shaped by the move); everywhere else the legs must be exactly as before. Speed: between two drawn frames in a row in the tainted stretches */
 const cmpL=(a,b,hz)=>{const bw=PSMT+1.5/hz;let taint=-1e9,pv=null,path=null,lgOff=null,exact=null,anBad=null,nEx=0,nT=0,spd=0,spdAt='';const vis={},seenM=new Set();
  for(let i=0;i<b.length;i++){const o=a[i],n=b[i];
   if(!path&&(!o||o.x!==n.x||o.y!==n.y||o.dr!==n.dr||(o.fl&64)!==(n.fl&64)))path={i,off:o,on:n};
   if(!lgOff&&o&&(o.lgv||isL(o.lm)||o.du))lgOff={i,off:o};
   if(!o||!n.dr||!o.dr)continue;const p=pv;pv=n;seenM.add(n.lm);
   if(!anBad&&Math.abs(o.an-n.an)>1e-9)anBad={i,off:o,on:n};
   if(isL(n.lm)){taint=Math.max(taint,n.c+bw);vis[n.lm]=Math.max(vis[n.lm]||0,dmax(o.lg,n.lg))}else if(p&&n.lm!==p.lm&&n.c<taint)taint=Math.max(taint,n.c+bw);
   if(!(n.c<taint)){nEx++;if(!exact&&dmax(o.lg,n.lg)>1e-9)exact={i,off:o,on:n}}
   else{nT++;if(p&&p.i===n.i-1&&n.lm!=='pz'&&p.lm!=='pz'){const v=dmax(p.lg,n.lg)*hz;if(v>spd){spd=v;spdAt=p.lm+'>'+n.lm+' @'+n.i+' '+n.cur}}}}
  for(const k in vis)vis[k]=+vis[k].toFixed(2);return{path,lgOff,exact,anBad,nEx,nT,spd:+spd.toFixed(1),spdAt,vis,seen:[...seenM]}};
 /* how many frames in a row a move runs from its start, in one part of the walk */
 const runLen=(rows,lb,m)=>{let n=0,st=false;for(const r of rows){if(r.cur!==lb)continue;if(r.lm===m){st=true;n++}else if(st)break}return n};
 {const off=walkL(0,0,120,0),on=walkL(1,0,120,0),R=cmpL(off,on,120);out.data.ledge120={nEx:R.nEx,nT:R.nT,spd:R.spd,spdAt:R.spdAt,vis:R.vis,seen:R.seen};
  rec('ledge trip at 120 a second: with LGA=1 the hero pushes off (to), steps off the edge (wo), drops through the ledge (dp) and lands softly (ls); with LGA=0 none of it, and no move is even started',LM.every(m=>R.seen.includes(m))&&!R.lgOff,{seen:R.seen,lgOff:R.lgOff});
  rec('ledge trip at 120 a second: the hero goes the same way with and without (only the drawing changes), and the weapon is exactly as before in every frame',!R.path&&!R.anBad,{path:R.path,anBad:R.anBad});
  rec('ledge trip at 120 a second: each move changes the legs visibly (0.3 rad or more), and outside the moves and their blends the legs are exactly as before',LM.every(m=>R.vis[m]>=.3)&&!R.exact&&R.nEx>300,{vis:R.vis,exact:R.exact,nEx:R.nEx});
  rec('ledge trip at 120 a second: in and around the moves the legs never move faster than 25 radians a second',R.spd<=25&&R.nT>50,{spd:R.spd,at:R.spdAt,nT:R.nT});
  const len={to:runLen(on,'c','to'),ls:runLen(on,'a','ls'),wo:runLen(on,'a','wo'),dp:runLen(on,'b','dp')};out.data.ledgeLen=len;
  rec('each move lasts its time (LGT) when nothing cuts it short: push-off 0.16 s, soft landing 0.18 s, step off 0.2 s, drop 0.22 s',LM.every(m=>Math.abs(len[m]-LGT[m]*120)<=1),{len,want:Object.fromEntries(LM.map(m=>[m,LGT[m]*120]))});
  const fi=on.findIndex(r=>r.cur==='c'&&r.lm==='to'),li=on.findIndex(r=>r.cur==='a'&&r.lm==='ls'),dTo=fi>0?on[fi].du-on[fi-1].du:-1,dLs=li>0?on[li].du-on[li-1].du:-1;
  rec('a push-off raises 5 puffs of dust and a soft landing 4; with LGA=0 none',dTo===5&&dLs===4&&off.every(r=>!r.du),{dTo,dLs,offDust:off.some(r=>r.du)})}
 {const W={};let path=null,exact=null,anBad=null,lgOff=null,nEx=0,spd=0,spdAt='',seen=new Set();
  const miss=[];for(let w=0;w<8;w++){const a=walkL(0,w,60,1),b=walkL(1,w,60,1),R=cmpL(a,b,60);W[WN[w]]={spd:R.spd,at:R.spdAt,vis:R.vis};R.seen.forEach(m=>seen.add(m));nEx+=R.nEx;LM.forEach(m=>{if(!R.seen.includes(m))miss.push(WN[w]+':'+m)});
   {const AIR=['plunge','smash','skyshot'],seg=lb=>b.filter(r=>r.cur===lb),any=(lb,f)=>seg(lb).some(f),lmAt=(lb,m)=>seg(lb).findIndex(r=>r.lm===m);   /* each weapon really made each part of its walk */
    const did={a:any('a',r=>r.lm==='ls')&&any('a',r=>r.lm==='wo'),b:any('b',r=>r.lm==='dp'),c:any('c',r=>r.lm==='to')&&any('c',r=>r.fl&32),d:any('d',r=>r.lm==='to')&&any('d',r=>r.act==='L'),
     e:any('e',r=>r.lm==='to')&&any('e',r=>r.fl&32),f:any('f',r=>r.act==='L')&&any('f',r=>!(r.fl&64)),g:any('g',r=>r.fl&2)&&any('g',r=>!(r.fl&64)),h:any('h',r=>r.lm==='dp')&&any('h',r=>AIR.includes(r.sk0)),
     i:any('i',r=>r.lm==='dp')&&any('i',r=>r.fl&2),j:any('j',r=>r.lm==='ls')&&any('j',r=>r.act==='L'),k:lmAt('k','ls')>=0&&seg('k').some((r,x)=>x>lmAt('k','ls')&&r.lm==='to')};
    for(const k in did)if(!did[k])miss.push(WN[w]+':'+k)}
   if(R.spd>spd){spd=R.spd;spdAt=WN[w]+': '+R.spdAt}
   for(const [k,v] of [['path',R.path],['exact',R.exact],['anBad',R.anBad],['lgOff',R.lgOff]])if(v){const z={w:WN[w],at:v};if(k==='path'&&!path)path=z;if(k==='exact'&&!exact)exact=z;if(k==='anBad'&&!anBad)anBad=z;if(k==='lgOff'&&!lgOff)lgOff=z}}
  out.data.ledgeW=W;
  rec('every weapon, with attacks, double jumps, dashes and an air heavy inside the moves: all four moves seen with each weapon (LGA=1) and each part of the walk really made (the attack, the somersault, the dash, the air heavy), none started with LGA=0',!miss.length&&!lgOff,{miss,seen:[...seen],lgOff});
  rec('every weapon: the hero goes the same way with and without, and the weapon is exactly as before in every frame',!path&&!anBad,{path,anBad});
  rec('every weapon: outside the moves and their blends the legs are exactly as before',!exact&&nEx>2000,exact||{nEx});
  rec('every weapon: in and around the moves the legs never move faster than 30 radians a second (into or out of an attack, a somersault, a dash or an air heavy too)',spd<=30,{spd,at:spdAt,W})}
 /* a walk ends a move (step() clears it: upP, which counts it down, does not run in a walk), and none is started in one */
 {HZ=60;PSM=1;start(0);LGA=1;rows=[];ii=0;pd=null;hook=null;cur='walk';press('w');run(.05);rel('w');const had=P.lg?P.lg.m:'';
  startCut('leave');const c0=ii;run(.05);const gone=P.lg===null;run(1.5);const inCut=rows.slice(c0).filter(r=>r.ct);
  rec('a push-off is ended by the walk off the island, and no ledge move runs or is drawn during the walk',had==='to'&&gone&&inCut.length>30&&inCut.every(r=>!r.lgv&&!isL(r.lm)),{had,gone,n:inCut.length,bad:inCut.find(r=>r.lgv||isL(r.lm))});
  cut=null;LGA=1}
 /* a walk's hop ends in a short landing bend (P.lt=.1 in upCut, which counts it down): it used to stay bent all the way to the exit */
 {HZ=60;PSM=1;start(0);LGA=1;rows=[];ii=0;pd=null;hook=null;cur='hop';const L=mkPlat({x:520,y:G-92,w:170});PL=[L];P.x=L.x+L.w-30;P.y=L.y;P.on=true;P.vy=0;run(.3);
  startCut('leave');const c0=ii;let n=0;while(cut&&n<600){run(1/60);n++}const wk=rows.slice(c0).filter(r=>r.ct),cr=wk.filter(r=>r.lm==='cr').length,ran=wk.filter(r=>r.lm==='run').length,hop=wk.some(r=>r.lm==='air');
  rec('a walk off the island that hops down from a ledge bends the legs on landing for 0.1 s, then runs (the bend no longer stays for the rest of the walk)',hop&&cr>=3&&cr<=8&&ran>60,{hop,cr,ran,n:wk.length});cut=null;LGA=1}
 /* making camp ends a move too (camp is played without step()); camp is drawn exactly as before, and so is the hero after it */
 {const campL=(on,kind)=>{HZ=60;PSM=1;start(0);LGA=on;rows=[];ii=0;pd=null;hook=null;cur='camp';const L=mkPlat({x:520,y:G-92,w:170});PL=[L];
   P.x=L.x-80;press('d');run(.1);press('w');run(.12);rel('w');let n=0;while(!(P.on&&P.y<G-5)&&n<240){run(1/60);n++}
   const had=P.lg?P.lg.m:'';window.__noCamp=0;try{openMenu()}finally{window.__noCamp=1}const c0=ii,camped=campBusy();run(1.3);const c1=ii;closeMenu();const gone=P.lg===null;run(.6);LGA=1;return{rows,c0,c1,had,camped,gone}};
  let bad=null,n=0,ok=true;const info={};
  for(const kind of ['ls']){const A=campL(0,kind),B=campL(1,kind);info[kind]={had:B.had,camped:A.camped&&B.camped,gone:B.gone};if(B.had!==kind||!A.camped||!B.camped||!B.gone)ok=false;
   for(let i=A.c0;i<A.rows.length;i++){const o=A.rows[i],q=B.rows[i];if(!o||!q||!o.dr||!q.dr)continue;n++;if(!bad&&(dmax(o.lg,q.lg)>1e-9||Math.abs(o.an-q.an)>1e-9||isL(q.lm)))bad={kind,i,off:o,on:q}}}
  rec('making camp in a soft landing ends it: camp, the open menu and the hero after it are drawn exactly as with LGA=0',ok&&!bad&&n>100,bad||{ok,n,info})}
 /* the menu opened in the air is a plain pause (camp needs the ground): the push-off holds still while it is open, and goes on after */
 {HZ=60;PSM=1;start(0);LGA=1;rows=[];ii=0;pd=null;hook=null;cur='pause';press('w');run(2/60);rel('w');const t0=P.lg?P.lg.t:-1;
  window.__noCamp=0;try{openMenu()}finally{window.__noCamp=1}const camped=campBusy(),c0=ii;run(.5);const held=rows.slice(c0).filter(r=>r.dr),t1=P.lg?P.lg.t:-1;closeMenu();const c1=ii;run(.6);LGA=1;
  const still=held.length>20&&held.every(r=>r.lm==='to'&&dmax(r.lg,held[0].lg)<1e-12),after=rows.slice(c1),nTo=after.filter(r=>r.lm==='to').length,left=Math.round(t1*60);
  rec('a menu opened in a push-off (a plain pause: no camp in the air) holds the move still, and it ends on time after',!camped&&still&&t1===t0&&Math.abs(nTo-left)<=1&&after.some(r=>r.lm==='air'),{camped,still,n:held.length,t0,t1,nTo,left})}
 /* none in water: jumps, a walk off a ledge into a flood, strokes and dashes; and in the ocean */
 try{const wetL=ocean=>{HZ=60;PSM=1;window.__oqOn=ocean?1:0;start(0);LGA=1;
    if(ocean){setupStage(OQ_AT-1,oqDef(1));cut=null;P.x=400;P.y=G-100;P.on=false;P.vy=0;gs.oqB.st.cd=1e9;OQPV.T=-1}
    else{setupStage(5,{s:5,kind:'normal',goal:'clear',th:'lagoon',name:'T',haz:'flood',chest:false,forge:false});cut=null;gs.ev=null;enemies=[];const y=wtY();PL=[mkPlat({x:300,y:(y===null?G:y)-40,w:150})];P.x=330;P.y=PL[0].y;P.on=true;P.vy=0}
    rows=[];ii=0;pd=null;cur='wet';hook=ocean?()=>{if(gs.oqB)gs.oqB.st.cd=1e9}:null;
    run(.3);if(!ocean){press('d');run(1.2);rel('d');run(.6)}
    for(let k=0;k<3;k++){press('w');run(.1);rel('w');run(.5);P.dcd=0;P.st=P.ms;press('c');run(.05);rel('c');run(.4)}
    hook=null;window.__oqOn=0;LGA=1;const wd=rows.filter(r=>r.dr&&(r.fl&128));return{wd:wd.length,lg:wd.filter(r=>isL(r.lm)).length,dry:rows.filter(r=>!(r.fl&128)&&isL(r.lm)).length}};
  const fl=wetL(0),oc=wetL(1);out.data.wetL={flood:fl,ocean:oc};
  rec('no ledge move in water: jumping, walking off a ledge into a flood, strokes and dashes, and in the ocean',fl.wd>30&&fl.lg===0&&oc.wd>30&&oc.lg===0,{flood:fl,ocean:oc})}
 catch(e){window.__oqOn=0;LGA=1;rec('no ledge move in water: jumping, walking off a ledge into a flood, strokes and dashes, and in the ocean',false,String(e&&e.stack||e))}
 rec('LGA is on, and the moves last 0.16, 0.2, 0.22 and 0.18 s',LGA===1&&LGT.to===.16&&LGT.wo===.2&&LGT.dp===.22&&LGT.ls===.18,{LGA,LGT});
 /* the switch */
 rec('PSM, PSMT, PSMD, FRD and PSC exist; PSMT is 0.09 s; outside drawing the flags are down',typeof PSM==='number'&&PSMT===.09&&PSMD===0&&FRD===0&&typeof PSC==='number',{PSM,PSMT,PSMD,FRD,PSC:typeof PSC});
}catch(e){rec('threw',false,String(e&&e.stack||e))}
finish()})();
