/* smoother motion (psm): the hero's legs and the weapon at rest blend into a new state over PSMT instead of jumping in one frame, and a dash
   has a stride of its own. Every walk goes through the real game loop (frame()) and is played twice, with PSM=0 (as before) and PSM=1, (the hero's moves draw no random numbers, so both go
   the same way: checked); the drawn legs (P.psm.lg.d) and weapon angle (P.psm.an.d) are compared frame by frame.
   1. One walk at 120 frames a second: stand, run, jump while running, land, stop, a light attack, a jump in place.
   2. A walk for each of the 7 weapons at 60 a second: a light attack while starting to run, heavy, skill, knife or dagger or trident throw,
      shield throw, block, an air swing, an air heavy (Air Smash, downslam, Sky Shot), a double jump, a dash from standing and one while running.
   3. A hit-stop in the middle of a blend; a pose made by hand (PZ); drawing twice in a frame; drawing outside frame(); making camp (which
      frame() plays without step()); dashes in water. */
(function(){const out={steps:[],data:{}};const rec=(n,ok,info)=>out.steps.push({name:n,ok:!!ok,info:ok?undefined:info});
function finish(){out.errors=window.__errs;const p=document.createElement('pre');p.id='__t';p.textContent='B64['+btoa(unescape(encodeURIComponent(JSON.stringify(out))))+']';document.body.appendChild(p)}
try{window.__noCamp=1;window.__noFast=1;window.requestAnimationFrame=()=>0;
 let ts=1e6,HZ=120;const fr=()=>{ts+=1000/HZ;frame(ts)};
 const lg=()=>P.psm&&P.psm.lg?P.psm.lg.d.slice():null,an=()=>P.psm&&P.psm.an?P.psm.an.d[0]:null;
 const start=w=>{localStorage.clear();readSave(1);cleanSave();for(const q of [0,1,2,3,4,5,6])SAVE.wf[q]=1;SAVE.she='thr';SAVE.shs={thr:3};readRun(1);save();startPlay();cut=null;
  setupStage(3,{s:3,kind:'normal',goal:'clear',th:'meadow',name:'T',haz:'',chest:false,forge:false});cut=null;enemies=[];PL=[];fade=0;P.x=300;P.y=G;P.on=true;   /* PL=[]: flat ground, so both walks go the same way (the ledges are new each time) */
  P.vy=0;gs.ev=null;for(const k in K)K[k]=0;if(w!==undefined){P.w=w;stats();P.hp=P.mh;P.st=P.ms}
  T=100;ts=1e6;last=ts;delete P.psm};   /* the same clock in every walk (the weapon at rest sways with T; ts and last: every frame's step is the same to the last digit), and no blend left from the walk before */
 let rows=null,ii=0,hook=null,pd=null,cur='';
 /* a row per frame; dr: the hero was drawn in it (psm hands out a new array each time it runs: not while the hero blinks after a hit or a slam) */
 const run=sec=>{for(let n=0;n<Math.round(sec*HZ);n++){fr();enemies=[];const L=P.psm&&P.psm.lg,A=P.psm&&P.psm.an,dr=!!L&&L.d!==pd;pd=L?L.d:null;
   rows.push({i:ii,lg:lg(),lm:L?L.m:'',an:an(),am:A?A.m:'',x:P.x,y:P.y,c:PSC,dr,cur,act:P.act||'',sk0:P.sk0||'',   /* fl: blocking 1, dashing 2, shield out 4, trident out 8, knife or dagger thrown 16, somersault 32, on the ground 64, in water 128 */
    fl:(P.blk?1:0)|(P.dash>0?2:0)|(P.shOut?4:0)|(P.trO?8:0)|(P.kt>0||P.ktk>0?16:0)|(P.flip>0?32:0)|(P.on?64:0)|(wtSw()||oqpOn()?128:0)});if(hook)hook(ii,rows);ii++}};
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
 {const nb=Math.ceil(PSMT*120)+1;let last=-1e9,bad=null,n=0;
  for(let i=0;i<on.length;i++){if(i>0&&(on[i].lm!==on[i-1].lm||on[i].am!==on[i-1].am))last=i;if(i-last<nb)continue;n++;
   if(dmax(on[i].lg,off[i].lg)>1e-9||Math.abs(on[i].an-off[i].an)>1e-9){bad={i,on:on[i],off:off[i]};break}}
  rec('0.1 s after each change of state the legs and the weapon are exactly as before (the run cycle keeps its full swing)',!bad&&n>300,bad||{n})}
 /* ---- 2. every weapon, every move ---- */
 const walkW=(on,w)=>{HZ=60;PSM=on;start(w);rows=[];ii=0;pd=null;hook=null;cur='';
  const act=(k,h,lb)=>{cur=lb||k;press(k);run(h);rel(k)},full=()=>{P.st=P.ms;P.acd=0;P.dcd=0;if(P.cds)P.cds[P.w]=0;P.kt=0;P.ktk=0};
  run(.3);press('d');run(.06);act('e',.05);run(.45);rel('d');run(.3);   /* a light attack while the legs blend into the run */
  full();act('r',.35);run(.7);full();act('g',.05);run(1);full();act('q',.05);run(.6);{let n=0;while(P.trO&&n<300){run(1/60);n++}}   /* the trident is let come back */
  full();rows.xok=shK()==='thr'&&shRdy();act('x',.05);run(.6);act('f',.4);run(.3);   /* xok: the Throwing Shield is on the arm (sword, spear, trident, bare fists) */
  full();act('w',.12,'j');run(.1);act('e',.05,'ae');run(.8);   /* an air swing */
  full();act('w',.12,'j');run(.15);full();act('r',.05,'ar');run(1.2);   /* an air heavy */
  full();act('w',.1,'j');run(.15);act('w',.08,'flip');run(1);   /* a double jump: the somersault */
  full();act('c',.05,'c1');run(.5);cur='';press('d');run(.2);full();act('c',.05,'c2');run(.4);rel('d');run(.4);   /* dashes */
  for(const k in K)K[k]=0;PSM=1;return rows};
 const MOV={},WN=['sword','spear','axe','bow','daggers','rapier','trident'],seen=new Set(),seenOff=new Set(),W={};let pathBad=null,actBad=null,pzBad=null,afterBad=null,stride=0,nAct=0,nPz=0,nAfter=0;
 const BW=PSMT+1.5/60;   /* a blend lasts PSMT on its clock (PSC, which stands still in a hit-stop), plus the frame it starts on */
 for(let w=0;w<7;w++){const a=walkW(0,w),b=walkW(1,w),d={onLg:0,offLg:0,onAn:0,offAn:0,at:''};
  a.forEach(r=>seenOff.add(r.lm));b.forEach(r=>seen.add(r.lm));
  let lc=-1e9,lf=null,lt=null,ldh=-1e9,pv=null,qv=null;   /* lc: the blend clock at the last change of state, lf and lt: the frames either side of it; ldh: the clock at the last frame of a dash; pv, qv: the last frames drawn */
  for(let i=0;i<b.length;i++){const o=a[i],n=b[i];
   if(!pathBad&&(!o||o.x!==n.x||o.y!==n.y||o.dr!==n.dr||(n.dr&&(o.am!==n.am||(n.lm!=='dh'&&o.lm!==n.lm)))))pathBad={w:WN[w],i,off:o,on:n};
   if(!n.dr||!o.dr)continue;   /* the hero is not drawn in this frame: nothing to compare */
   const p=pv,q=qv;pv=n;qv=o;
   if(o.am==='a'||o.am==='pz'){nAct++;if(!actBad&&Math.abs(o.an-n.an)>1e-9)actBad={w:WN[w],i,off:o,on:n}}
   if(o.lm==='pz'){nPz++;if(!pzBad&&dmax(o.lg,n.lg)>1e-9)pzBad={w:WN[w],i,what:'in',off:o,on:n}}
   if(p&&p.lm==='pz'&&n.lm!=='pz'&&n.lm!=='dh'&&!pzBad&&dmax(o.lg,n.lg)>1e-9)pzBad={w:WN[w],i,what:'out',off:o,on:n};
   if(p&&p.am==='pz'&&n.am!=='pz'&&!pzBad&&Math.abs(o.an-n.an)>1e-9)pzBad={w:WN[w],i,what:'weapon out',off:o,on:n};
   if(n.lm==='dh'&&dmax(n.lg,[-.75,.35,.7,.5])<1e-9)stride++;
   if(p&&(n.lm!==p.lm||n.am!==p.am)){lc=n.c;lf=p;lt=n}if(n.lm==='dh')ldh=n.c;
   const inB=n.c-lc<BW;
   /* how fast the pose moves at a change of state and through its blend, between two frames in a row (not into or out of a pose made by
      hand; the weapon not into an attack) */
   if(p&&p.i===n.i-1&&inB){const lgOk=lt.lm!=='pz'&&lf.lm!=='pz',anOk=rest(lt.am)&&lf.am!=='pz';
    if(lgOk){const v=dmax(p.lg,n.lg)*60;if(v>d.onLg){d.onLg=v;d.at=lf.lm+'>'+lt.lm+' @'+i}if(n===lt)d.offLg=Math.max(d.offLg,dmax(q.lg,o.lg)*60)}
    if(anOk){const v=Math.abs(n.an-p.an)*60;if(v>d.onAn){d.onAn=v;d.atA=lf.am+'>'+lt.am+' @'+i}if(n===lt)d.offAn=Math.max(d.offAn,Math.abs(o.an-q.an)*60)}}
   /* after the blend, exactly as before (not in a dash's stride, which is new, nor in the blend out of it) */
   if(!inB&&n.c-ldh>=BW&&n.lm!=='dh'){nAfter++;if(!afterBad&&(dmax(o.lg,n.lg)>1e-9||Math.abs(o.an-n.an)>1e-9))afterBad={w:WN[w],i,off:o,on:n}}}
  for(const k of ['onLg','offLg','onAn','offAn'])d[k]=+d[k].toFixed(1);W[WN[w]]=d;
  {const M={};for(const r of b){if(!r.cur)continue;const m=M[r.cur]||(M[r.cur]={act:new Set(),sk0:new Set(),fl:0,a:0,pz:0});if(r.act)m.act.add(r.act);if(r.sk0)m.sk0.add(r.sk0);m.fl|=r.fl;if(r.am==='a')m.a=1;if(r.am==='pz')m.pz=1}
   MOV[WN[w]]=Object.fromEntries(Object.entries(M).map(([k,m])=>[k,{act:[...m.act].join(','),sk0:[...m.sk0].join(','),fl:m.fl,a:m.a,pz:m.pz}]));MOV[WN[w]].xok=!!b.xok}}
 out.data.weapons=W;out.data.wmodes=[...seen];out.data.moves=MOV;
 const need=['idle','run','air','fl','cr','st','as','sm','pl','sk','dh','pz'];
 rec('the weapon walks visit every state of the legs: standing, running, jump, somersault, landing, stance, air swing, Air Smash, downslam, Sky Shot, dash, a pose made by hand',need.every(m=>seen.has(m))&&!seenOff.has('dh'),{seen:[...seen],missing:need.filter(m=>!seen.has(m)),offDh:seenOff.has('dh')});
 rec('with every weapon the hero goes the same way with and without: only the drawing changes',!pathBad,pathBad);
 rec('every weapon: in every attack, skill, throw and block the weapon is exactly where the move puts it, from its first frame (no blend into a move)',!actBad&&nAct>200,actBad||{nAct});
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
   q:m=>(has(m,'q').fl&(8|16))>0,x:m=>!m.xok||(has(m,'x').fl&4)>0,f:m=>(has(m,'f').fl&1)>0,ae:m=>has(m,'ae').act.includes('L'),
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
 /* the switch */
 rec('PSM, PSMT, PSMD, FRD and PSC exist; PSMT is 0.09 s; outside drawing the flags are down',typeof PSM==='number'&&PSMT===.09&&PSMD===0&&FRD===0&&typeof PSC==='number',{PSM,PSMT,PSMD,FRD,PSC:typeof PSC});
}catch(e){rec('threw',false,String(e&&e.stack||e))}
finish()})();
