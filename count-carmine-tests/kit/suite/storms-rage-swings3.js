/* Storm's Rage in the air: four swings of four kinds (the owner: "oh yeah add more unque light and heavy atk animations for storm's rage"; 2026-12-22, the
   second step: before it, light 1 and the heavy were one turn in the air). Only the drawing, so first the numbers of the four air attacks in real play (when
   the blow lands, its cost, damage and reach, facing either way), as recorded before. Then the motions, frame by frame (60 a second, the same P.aid and T):
   the body carries each (the knees drawn up, a roll or a turn); the path of the spike round the hero differs between any two of the four, and between each
   of them and each of the five on the ground, measured two ways (8 moments spread over the attack, 8 moments round the blow); the hands and the axe never
   jump, in single swings and in runs in one jump; as the blow lands the spike is ahead of the hero inside what a blow in the air hits; left is the mirror of
   right; the rows on the ground are as they were. */
(function(){const out={steps:[],data:{}};const rec=(n,ok,info)=>out.steps.push({name:n,ok:!!ok,info:ok?undefined:info});
function finish(){out.errors=window.__errs;const p=document.createElement('pre');p.id='__t';p.textContent='B64['+btoa(unescape(encodeURIComponent(JSON.stringify(out))))+']';document.body.appendChild(p)}
try{window.__noCamp=1;window.__noFast=1;window.requestAnimationFrame=()=>0;window.__srOn=1;
 localStorage.clear();readSave(1);cleanSave();SAVE.wf={1:1,2:1,3:1,4:1,5:1,6:1,7:1};SAVE.wl=[7,2];SAVE.she='';save();readRun(1);startPlay();cut=null;SCN=null;goalStep=()=>{};
 setupStage(5,{s:5,kind:'normal',goal:'clear',th:'meadow',name:'T',haz:'',chest:false,forge:false});cut=null;enemies=[];gs.ev=null;eshots=[];zones=[];PL=[];fade=0;flash=0;shake=0;
 const keys=()=>{for(const k in D)D[k]=0;for(const k in K)K[k]=0};let ts=performance.now();last=ts;const fr=n=>{for(let i=0;i<n;i++){ts+=1000/60;hst=0;frame(ts)}};
 /* air: how high over the floor the hero begins (0: on it); in the air the fall is held at 50 px a second, so no swing lands */
 const hero=(f,air)=>{keys();enemies=[];bolts=[];blasts=[];zones=[];eshots=[];PL=[];P.w=7;stats();P.hp=P.mh=5000;P.st=P.ms;P.x=400;P.y=G;P.on=true;P.vy=0;P.vx=0;P.f=f;P.act='';P.sk0='';P.blk=0;P.dash=0;P.hurt=0;P.flip=0;P.e=0;P.cds=P.cds.map(()=>0);P.srX=null;P.srBk=0;P.srChg=0;P.acd=0;fr(24);
  T=0;if(air){P.y=G-air;P.on=false;P.vy=-60;P.acd=9}P.lat=0;P.aid=40;delete P.psj};   /* psj: no jump left over from the play before is still melting */
 const dummy=x=>{const z=mk('zombie',x,G,{tm:99});z.hp=z.mh=99999;z.s='idle';z.tm=99;z.rev=1;z.f=x>P.x?-1:1;z.guard=0;z.esh=0;enemies.push(z);return z};
 const ds=(a,b)=>Math.hypot(a[0]-b[0],a[1]-b[1]),r1=n=>Math.round(n*10)/10;
 /* one frame's record: the hands (the hero's own space), the axe's angle, the spike round the hero (ahead is +x, the feet are 0), how the body carries it */
 const note=f=>{const h=P.srHd,t=P.srTp,o=P.act?swingPose():null;return {e:P.e,act:P.act,did:P.did,u:h?h.u:0,f:h?h.f:null,b:h?h.b:null,q:h?Math.atan2(h.b[1]-h.f[1],h.b[0]-h.f[0]):0,far:h?Math.max(ds(h.f,h.sf),ds(h.b,h.sb)):0,tip:t?[(t[0]-P.x)*f,t[1]-P.y]:null,
  tk:o&&o.tk||0,rl:o&&o.rl||0,sp:o&&o.spin||0}};
 const jumps=F=>{let j=0,t=0,fa=0,free=0,rl=0;for(let i=0;i<F.length;i++){const a=F[i];if(!a.f||a.u<.99){free++;continue}fa=Math.max(fa,a.far);const p=F[i-1];if(!p||!p.f)continue;j=Math.max(j,ds(a.f,p.f));let d=Math.abs(a.q-p.q);if(d>PI)d=TAU-d;t=Math.max(t,d);
   let d2=Math.abs(a.rl-p.rl);if(d2>PI)d2=TAU-d2;rl=Math.max(rl,d2)}return {jump:r1(j),turn:+t.toFixed(2),far:r1(fa),free,roll:+rl.toFixed(2)}};
 const play=(k,sv,f,air,at)=>{hero(f,air);const n=k==='e'?3:2;P.cmb=(sv+n-1)%n;P.hv=(sv+1)%2;const z=at?dummy(P.x+f*at):null,zx=z?z.x:0,s0=P.st;D[k]=.15;const F=[];let ended=0,cost=null,hit=null,ih=-1,v=null,wasAir=null;
  for(let i=0;i<90;i++){if(air)P.vy=Math.min(P.vy,50);if(z){z.x=zx;z.vx=0}fr(1);if(P.act&&v===null){v=P.sv;cost=r1(s0-P.st);wasAir=!!P.air}if(P.act&&P.did&&hit===null){hit=+P.e.toFixed(3);ih=F.length}F.push(note(f));if(!P.act&&i>5&&++ended>14)break}
  return {F,v,cost,hit,ih,air:wasAir,dmg:z?99999-z.hp:null}};
 const GRD=[['light 1','e',0],['light 2','e',1],['light 3','e',2],['heavy 1','r',0],['heavy 2','r',1]],AIR=[['air light 1','e',0],['air light 2','e',1],['air light 3','e',2],['air heavy','r',0]];
 const W7=WP[7],isH=n=>/heavy/.test(n);

 /* 1-3: the numbers */
 rec('1. the attack rows of the weapon are as before: light 13 damage, 0.4 s, lands at 0.15 s, reach 80, 8 stamina; heavy 44, 0.95 s, 0.58 s, 98, 26',
  JSON.stringify([W7.L,W7.H])==='[{"d":13,"t":0.4,"h":0.15,"r":80,"s":8},{"d":44,"t":0.95,"h":0.58,"r":98,"s":26}]',[W7.L,W7.H]);
 const N={};for(const a of AIR){const r=play(a[1],a[2],1,60,40),W=W7[a[1]==='e'?'L':'H'],nr=play(a[1],a[2],1,60,W.r+17),fa=play(a[1],a[2],1,60,W.r+23),lf=play(a[1],a[2],-1,60,40);
  N[a[0]]={v:r.v,air:r.air,hit:r.hit,cost:r.cost,dmg:r.dmg,near:nr.dmg,far:fa.dmg,left:lf.dmg,leftHit:lf.hit}}
 out.data.numbers=N;const NM=Object.keys(N);
 let b=NM.filter(n=>{const w=isH(n)?.58:.15,r=N[n];return !(r.air&&r.hit>=w-.001&&r.hit<w+1/60+.002&&Math.abs(r.leftHit-r.hit)<1/60+.002)});rec('2. in the air every blow lands when it did (0.15 s and 0.58 s into the attack), facing either way, and each key makes the swing of its row',NM.length===4&&!b.length&&NM.every((n,i)=>N[n].v===[0,1,2,0][i]),NM.map(n=>[n,N[n]]));
 b=NM.filter(n=>{const c=isH(n)?26:8,d=isH(n)?44:13,r=N[n];return !(Math.abs(r.cost-c)<=.6&&r.dmg===d&&r.left===d&&r.near===d&&r.far===0)});
 rec('3. each costs the stamina it did (8, 26) and does the damage it did (13, 44) to a foe 40 ahead and to one just inside its reach (reach + 17), facing either way, and nothing to one just outside (reach + 23)',!b.length,b.map(n=>[n,N[n]]));

 /* 4-10: the motions */
 const R={},L={};for(const a of GRD){R[a[0]]=play(a[1],a[2],1,0,0)}for(const a of AIR){R[a[0]]=play(a[1],a[2],1,120,0);L[a[0]]=play(a[1],a[2],-1,120,0)}   /* 120 up: none lands before it is at rest (from 60 the heavy does, a frame apart left and right) */
 const BD={};for(const a of AIR){const F=R[a[0]].F.filter(x=>x.act);BD[a[0]]={knees:r1(Math.max(...F.map(x=>x.tk))),roll:+Math.max(...F.map(x=>Math.abs(x.rl))).toFixed(2),turn:+Math.max(...F.map(x=>Math.abs(x.sp))).toFixed(2)}}
 out.data.body=BD;b=AIR.map(a=>a[0]).filter(n=>!(BD[n].knees>=.25&&(BD[n].knees>=.8||BD[n].roll>=.25||BD[n].turn>=6)));
 rec('4. in the air the body carries every swing: the knees are drawn up in each (a quarter or more), and each has the knees right up (0.8), a roll of the body (0.25 or more) or a full turn',!b.length,BD);
 rec('5. the heavy attack in the air is a full roll forward (6.2 or more at its most, level again as the blow lands), light 2 a full turn (6 or more seen), light 3 pitches forward (0.2 to 0.6)',BD['air heavy'].roll>=6.2&&Math.abs(Math.sin(R['air heavy'].F[R['air heavy'].ih].rl))<.05&&Math.cos(R['air heavy'].F[R['air heavy'].ih].rl)>0&&BD['air light 2'].turn>=6&&BD['air light 3'].roll>=.2&&BD['air light 3'].roll<=.6,BD);
 /* the spike's path, two ways (as storms-rage-swings2.js): spread evenly over the attack (path), and round the blow by frames (near) */
 const OFF=[-7,-5,-3,-1,0,2,4,6],near=r=>OFF.map(o=>r.F[r.ih+o].tip),path=r=>{const A=r.F.filter(a=>a.act);return [0,1,2,3,4,5,6,7].map(i=>A[Math.floor((i+.5)/8*A.length)].tip)},gap=(p,q)=>p.reduce((s,t,i)=>s+ds(t,q[i]),0)/p.length;
 const pair=(x,y)=>[r1(gap(path(R[x]),path(R[y]))),r1(gap(near(R[x]),near(R[y])))];
 const GA={};let la=[1e9,1e9];for(let i=0;i<4;i++)for(let j=i+1;j<4;j++){const d=pair(AIR[i][0],AIR[j][0]);GA[AIR[i][0]+' / '+AIR[j][0]]=d;la=[Math.min(la[0],d[0]),Math.min(la[1],d[1])]}
 const GG={};let lg2=[1e9,1e9];for(const a of AIR)for(const q of GRD){const d=pair(a[0],q[0]);GG[a[0]+' / '+q[0]]=d;lg2=[Math.min(lg2[0],d[0]),Math.min(lg2[1],d[1])]}
 out.data.gapsAir=GA;out.data.gapsGround=GG;
 rec('6. no two of the four in the air are alike: the spike of one is on average 40 px or more from the spike of any other at 8 moments spread evenly over each attack, and 40 or more at 8 moments round the blow',la[0]>=40&&la[1]>=40,GA);
 rec('7. none in the air is a swing from the ground replayed: against each of the five on the ground the same two gaps are 25 and 28 px or more',lg2[0]>=25&&lg2[1]>=28,GG);
 const J={};for(const a of AIR){J[a[0]]=jumps(R[a[0]].F);J[a[0]+', left']=jumps(L[a[0]].F)}
 /* runs in one jump, begun high */
 const run=(ks,f)=>{hero(f,230);const F=[];let j=0,idle=0,air=1;for(let i=0;i<260;i++){P.vy=Math.min(P.vy,50);P.st=P.ms;if(!P.act&&j<ks.length){D[ks[j]]=.15}const i0=P.aid;fr(1);if(P.aid!==i0){j++;if(!P.air)air=0}F.push(note(f));if(!P.act&&j>=ks.length&&++idle>14)break}return Object.assign(jumps(F),{n:j,air})};
 J['run e e e']=run(['e','e','e'],1);J['run e e e, left']=run(['e','e','e'],-1);J['run e r']=run(['e','r'],1);J['run r e e, left']=run(['r','e','e'],-1);
 out.data.jumps=J;const JN=Object.keys(J);
 b=JN.filter(n=>!(J[n].free===0&&J[n].far<=16.6));rec('8. in every swing in the air and every run of them in one jump both hands are on the haft from the first frame to the rest, each within reach of its shoulder (16.6)',JN.length===12&&J['run e e e'].n===3&&J['run e e e'].air===1&&J['run e r'].n===2&&J['run e r'].air===1&&J['run r e e, left'].n===3&&!b.length,b.map(n=>[n,J[n]]));
 b=JN.filter(n=>!(J[n].jump<=11&&J[n].turn<=1.35&&J[n].roll<=.75));rec('9. nothing jumps: between two frames a hand moves 11 px at most, the axe turns 1.35 at most and the body rolls 0.75 at most, in single swings, in runs, facing either way',!b.length,b.map(n=>[n,J[n]]));
 const AT={};for(const a of AIR){const r=R[a[0]];AT[a[0]]=r.F[r.ih].tip.map(r1)}out.data.atHit=AT;
 b=AIR.map(a=>a[0]).filter(n=>{const t=AT[n],w=isH(n)?98:80;return !(t[0]>=30&&t[0]<=w+20&&t[1]>=-81&&t[1]<=64)});
 rec('10. as the blow lands the spike is ahead of the hero and inside what a blow in the air hits (30 to reach + 20 ahead, from 55 over the chest to 90 under it)',!b.length,AT);
 b=AIR.map(a=>a[0]).filter(n=>{const p=R[n].F,q=L[n].F;return !(Math.abs(p.length-q.length)<=1&&p.filter((a,i)=>a.act&&q[i]&&q[i].act).length>=22&&p.every((a,i)=>!(a.act&&q[i]&&q[i].act)||(a.tip&&q[i].tip&&ds(a.tip,q[i].tip)<.6)))});
 /* while both are in the swing: the heavy's 0.95 s ends a frame apart left and right (a rounding of the clock, on the build before too), so its easing back to the rest begins a frame apart */
 out.data.mirror=Object.fromEntries(AIR.map(a=>{const p=R[a[0]].F,q=L[a[0]].F;return [a[0],{n:[p.length,q.length],off:p.map((x,i)=>q[i]&&x.tip&&q[i].tip?[i,+x.e.toFixed(3),+q[i].e.toFixed(3),r1(ds(x.tip,q[i].tip)),r1(P.y)]:[i,'x']).filter(x=>x[1]==='x'||x[3]>=.6).slice(0,5)}]}));
 rec('11. facing left every swing in the air is the mirror of facing right (the spike within 0.6 px in every frame of the swing)',!b.length,b);
 rec('12. the swings on the ground are as they were (their rows unchanged)',JSON.stringify(SWG[7])==='{"L":[{"t":"arc","s2":1,"a0":-2.3,"a1":0.03,"a2":-0.85,"lg":6,"t0":0.07,"t1":0.02,"hd":0.05,"w":"dn","b":"sL","e":"eL"},{"t":"thr","s2":1,"an":-0.04,"pull":-8,"push":14,"a0":-0.16,"a1":0.04,"a2":-0.12,"lg":9,"bk":4,"w":"rb","b":"rf","e":"re"},{"t":"spin","s2":1,"a0":-1,"a1":-0.06,"a2":-0.5,"lg":5,"t0":0.12,"t1":0.03,"w":"tc","b":"out","e":"eL"}],"H":[{"t":"arc","s2":1,"hv":1,"a0":-2.9,"a1":-0.04,"a2":-0.5,"hop":16,"lg":13,"t0":0.15,"t1":0.006,"tn":[0.38,0.56],"w":"hh","b":"sK","e":"eL"},{"t":"arc","s2":1,"hv":1,"a0":0.1,"a1":-2.55,"a2":-1.8,"hop":12,"hz":[0.56,0.9],"lg":5,"bk":-3,"t0":0.03,"t1":0.2,"hd":0.2,"wu":1.7,"gr":0.07,"dp":[-0.4,-0.06],"sm":1,"w":"pl","b":"ov","e":"eU"}]}',JSON.stringify(SWG[7]));
 rec('13. nothing of it is kept in the hero (P goes into the save)',!Object.keys(P).some(k=>/^(tk|rl)$/.test(k)),0);
}catch(e){out.steps.push({name:'ran to the end',ok:false,info:String(e&&e.stack||e).slice(0,600)})}finish()})();
