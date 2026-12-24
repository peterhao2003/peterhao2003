/* Storm's Rage: five swings of five kinds (the owner: "oh yeah add more unque light and heavy atk animations for storm's rage"; 2026-12-22).
   Only the drawing changed, so first the numbers: WP[7]'s rows, and in real play when each blow lands, what it costs, what it does to a foe and how far it
   reaches, are those recorded on the build before. Then the motions, from real play frame by frame (60 a second, the same P.aid each time, as every swing
   takes a small twist from it): the path of the axe's spike round the hero differs between any two of the three light steps and the two heavy attacks; the
   hands and the axe never jump, in single swings and in runs of them; as the blow lands the spike is ahead of the hero inside what the blow hits (the heavy
   ones low, where the bolt strikes); facing left is the mirror of facing right; the air rows are as they were. */
(function(){const out={steps:[],data:{}};const rec=(n,ok,info)=>out.steps.push({name:n,ok:!!ok,info:ok?undefined:info});
function finish(){out.errors=window.__errs;const p=document.createElement('pre');p.id='__t';p.textContent='B64['+btoa(unescape(encodeURIComponent(JSON.stringify(out))))+']';document.body.appendChild(p)}
try{window.__noCamp=1;window.__noFast=1;window.requestAnimationFrame=()=>0;window.__srOn=1;
 localStorage.clear();readSave(1);cleanSave();SAVE.wf={1:1,2:1,3:1,4:1,5:1,6:1,7:1};SAVE.wl=[7,2];SAVE.she='';save();readRun(1);startPlay();cut=null;SCN=null;goalStep=()=>{};
 setupStage(5,{s:5,kind:'normal',goal:'clear',th:'meadow',name:'T',haz:'',chest:false,forge:false});cut=null;enemies=[];gs.ev=null;eshots=[];zones=[];PL=[];fade=0;flash=0;shake=0;
 const keys=()=>{for(const k in D)D[k]=0;for(const k in K)K[k]=0};let ts=performance.now();last=ts;const fr=n=>{for(let i=0;i<n;i++){ts+=1000/60;hst=0;frame(ts)}};
 const hero=(f,air)=>{keys();enemies=[];bolts=[];blasts=[];zones=[];eshots=[];PL=[];P.w=7;stats();P.hp=P.mh=5000;P.st=P.ms;P.x=400;P.y=G;P.on=true;P.vy=0;P.vx=0;P.f=f;P.act='';P.sk0='';P.blk=0;P.dash=0;P.hurt=0;P.e=0;P.cds=P.cds.map(()=>0);P.srX=null;P.srBk=0;P.srChg=0;P.acd=0;fr(24);
  T=0;if(air){P.y=G-60;P.on=false;P.vy=-60;P.acd=9}P.lat=0;P.aid=40;delete P.psj};   /* psj: no jump left over from the play before is still melting */
 const dummy=x=>{const z=mk('zombie',x,G,{tm:99});z.hp=z.mh=99999;z.s='idle';z.tm=99;z.rev=1;z.f=x>P.x?-1:1;z.guard=0;z.esh=0;enemies.push(z);return z};
 const ds=(a,b)=>Math.hypot(a[0]-b[0],a[1]-b[1]),r1=n=>Math.round(n*10)/10;
 /* one frame's record: the hands (the hero's own space), the axe's angle, the spike round the hero (ahead is +x, the feet are 0) */
 const note=f=>{const h=P.srHd,t=P.srTp;return {e:P.e,act:P.act,did:P.did,u:h?h.u:0,f:h?h.f:null,b:h?h.b:null,q:h?Math.atan2(h.b[1]-h.f[1],h.b[0]-h.f[0]):0,far:h?Math.max(ds(h.f,h.sf),ds(h.b,h.sb)):0,tip:t?[(t[0]-P.x)*f,t[1]-P.y]:null}};
 /* how far the hands and the axe moved between two frames in a row */
 const jumps=F=>{let j=0,t=0,fa=0,free=0;for(let i=0;i<F.length;i++){const a=F[i];if(!a.f||a.u<.99){free++;continue}fa=Math.max(fa,a.far);const p=F[i-1];if(!p||!p.f)continue;j=Math.max(j,ds(a.f,p.f));let d=Math.abs(a.q-p.q);if(d>PI)d=TAU-d;t=Math.max(t,d)}return {jump:r1(j),turn:+t.toFixed(2),far:r1(fa),free}};
 /* one attack in real play, from its key to the rest again. sv: which of its row; at: a foe this far ahead */
 const play=(k,sv,f,air,at)=>{hero(f,air);const n=k==='e'?3:2;P.cmb=(sv+n-1)%n;P.hv=(sv+1)%2;const z=at?dummy(P.x+f*at):null,zx=z?z.x:0,s0=P.st;D[k]=.15;const F=[];let ended=0,cost=null,hit=null,ih=-1,v=null;
  for(let i=0;i<90;i++){if(air)P.vy=Math.min(P.vy,50);if(z){z.x=zx;z.vx=0}fr(1);if(P.act&&v===null){v=P.sv;cost=r1(s0-P.st)}if(P.act&&P.did&&hit===null){hit=+P.e.toFixed(3);ih=F.length}F.push(note(f));if(!P.act&&i>5&&++ended>14)break}
  return {F,v,cost,hit,ih,dmg:z?99999-z.hp:null}};
 const ATK=[['light 1','e',0],['light 2','e',1],['light 3','e',2],['heavy 1','r',0],['heavy 2','r',1]],AIR=[['air light 1','e',0],['air light 2','e',1],['air light 3','e',2],['air heavy','r',0]];

 /* 1-4: the numbers, as recorded on the build before */
 const W7=WP[7];rec('1. the attack rows of the weapon are as before: light 13 damage, 0.4 s, lands at 0.15 s, reach 80, 8 stamina; heavy 44, 0.95 s, 0.58 s, 98, 26',
  JSON.stringify([W7.L,W7.H])==='[{"d":13,"t":0.4,"h":0.15,"r":80,"s":8},{"d":44,"t":0.95,"h":0.58,"r":98,"s":26}]',[W7.L,W7.H]);
 rec('2. three light steps and two heavy attacks on the ground, three and one in the air, all two-handed',SWG[7].L.length===3&&SWG[7].H.length===2&&SWGA[7].L.length===3&&SWGA[7].H.length===1&&[...SWG[7].L,...SWG[7].H,...SWGA[7].L,...SWGA[7].H].every(v=>v.s2===1),[SWG[7],SWGA[7]]);
 const N={};for(const a of [...ATK,...AIR]){const air=/^air/.test(a[0]),r=play(a[1],a[2],1,air,40),W=W7[a[1]==='e'?'L':'H'],nr=play(a[1],a[2],1,air,W.r+17),fa=play(a[1],a[2],1,air,W.r+23),lf=play(a[1],a[2],-1,air,40);
  N[a[0]]={v:r.v,hit:r.hit,cost:r.cost,dmg:r.dmg,near:nr.dmg,far:fa.dmg,left:lf.dmg,leftHit:lf.hit}}
 out.data.numbers=N;const NM=Object.keys(N),isH=n=>/heavy/.test(n);
 let b=NM.filter(n=>{const w=isH(n)?.58:.15;return !(N[n].hit>=w-.001&&N[n].hit<w+1/60+.002&&Math.abs(N[n].leftHit-N[n].hit)<1/60+.002)});rec('3. every blow lands when it did (0.15 s and 0.58 s into the attack, the first frame at or after), facing either way',NM.length===9&&!b.length,b.map(n=>[n,N[n]]));
 const BASE={L:{cost:8,dmg:13},H:{cost:26,dmg:44}};
 b=NM.filter(n=>{const B0=BASE[isH(n)?'H':'L'],r=N[n];return !(Math.abs(r.cost-B0.cost)<=.6&&r.dmg===B0.dmg&&r.left===B0.dmg&&r.near===B0.dmg&&r.far===0)});
 rec('4. each costs the stamina it did and does the damage it did to a foe 40 ahead and to one just inside its reach (reach + 17), facing either way, and nothing to one just outside (reach + 23)',!b.length,b.map(n=>[n,N[n]]));
 rec('5. each key makes the swing of its row: light 1, 2, 3, heavy 1, 2',NM.every((n,i)=>N[n].v===[0,1,2,0,1,0,1,2,0][i]),NM.map(n=>N[n].v));

 /* 6-9: the motions */
 const R={},L={};for(const a of ATK){R[a[0]]=play(a[1],a[2],1,0,0);L[a[0]]=play(a[1],a[2],-1,0,0)}
 /* the spike's path, two ways: 8 moments spread evenly over the attack, as a row of a picture sheet shows it (path), and 8 moments round the blow, by frames
    before and after the one it lands in (near): the second tells two blows of one kind apart when one is light and one heavy */
 const OFF=[-7,-5,-3,-1,0,2,4,6],near=r=>OFF.map(o=>r.F[r.ih+o].tip),path=r=>{const A=r.F.filter(a=>a.act);return [0,1,2,3,4,5,6,7].map(i=>A[Math.floor((i+.5)/8*A.length)].tip)},gap=(p,q)=>p.reduce((s,t,i)=>s+ds(t,q[i]),0)/p.length;
 const G2={};let least=1e9,least2=1e9;for(let i=0;i<ATK.length;i++)for(let j=i+1;j<ATK.length;j++){const A=R[ATK[i][0]],B=R[ATK[j][0]],d=r1(gap(path(A),path(B))),d2=r1(gap(near(A),near(B)));G2[ATK[i][0]+' / '+ATK[j][0]]=[d,d2];least=Math.min(least,d);least2=Math.min(least2,d2)}
 out.data.gaps=G2;out.data.paths=Object.fromEntries(ATK.map(a=>[a[0],path(R[a[0]]).map(t=>t.map(Math.round))]));
 rec('6. no two of the five are alike: at 8 moments spread evenly over each attack the spike of one is on average 25 px or more from the spike of any other and so it is at 8 moments round the blow itself, frames before and after the one it lands in (on the build before the first and the third light step were 10.9 and 14.8 apart, the first light step and the first heavy attack 24.9 round the blow)',least>=25&&least2>=28,G2);
 const J={};for(const a of ATK){J[a[0]]=jumps(R[a[0]].F);J[a[0]+', left']=jumps(L[a[0]].F)}
 /* runs: light after light, a heavy out of a light, a light out of a heavy, heavy after heavy */
 const run=(ks,f)=>{hero(f,0);T=0;const F=[];let j=0,idle=0;for(let i=0;i<260;i++){P.st=P.ms;if(!P.act&&j<ks.length){D[ks[j]]=.15}const a0=P.act,i0=P.aid;fr(1);if(P.aid!==i0)j++;F.push(note(f));if(!P.act&&j>=ks.length&&++idle>14)break}return Object.assign(jumps(F),{n:j})};
 J['run e e e e']=run(['e','e','e','e'],1);J['run e r e']=run(['e','r','e'],1);J['run r r e e, left']=run(['r','r','e','e'],-1);J['run e e r r']=run(['e','e','r','r'],1);
 out.data.jumps=J;const JN=Object.keys(J);
 b=JN.filter(n=>!(J[n].free===0&&J[n].far<=16.6));rec('7. in every swing and run of swings both hands are on the haft from the first frame to the rest, each within reach of its shoulder (16.6)',JN.length===14&&J['run e e e e'].n===4&&J['run e e r r'].n===4&&!b.length,b.map(n=>[n,J[n]]));
 b=JN.filter(n=>!(J[n].jump<=11&&J[n].turn<=1.35));rec('8. nothing jumps: between two frames a hand moves 11 px at most and the axe turns 1.35 at most, in single swings, in runs, facing either way',!b.length,b.map(n=>[n,J[n]]));
 /* as the blow lands */
 const AT={};for(const a of ATK){const r=R[a[0]];AT[a[0]]=r.F[r.ih].tip.map(r1)}out.data.atHit=AT;
 b=ATK.map(a=>a[0]).filter(n=>{const t=AT[n],w=isH(n)?98:80;return !(t[0]>=30&&t[0]<=w+20&&t[1]>=-81&&t[1]<=29&&(!isH(n)||t[1]>=-40))});
 rec('9. as the blow lands the spike is ahead of the hero and inside what the blow hits (30 to reach + 20 ahead, within 55 of the chest), for the heavy attacks low (40 at most over the floor), where the bolt strikes',!b.length,AT);
 b=ATK.map(a=>a[0]).filter(n=>{const p=R[n].F,q=L[n].F;return !(p.length===q.length&&p.every((a,i)=>!a.tip===!q[i].tip&&(!a.tip||ds(a.tip,q[i].tip)<.6)))});
 rec('10. facing left every swing is the mirror of facing right (the spike within 0.6 px, every frame)',!b.length,b);
 /* 11 was: the rows in the air unchanged (their text compared). They were changed on purpose in the next step (each a motion of its own too), and
    storms-rage-swings3.js checks them; here only that they are still rows of their own, not the ground's */
 rec('11. the swings in the air are rows of their own (storms-rage-swings3.js checks them)',SWGA[7]!==SWG[7]&&![...SWGA[7].L,...SWGA[7].H].some(v=>SWG[7].L.includes(v)||SWG[7].H.includes(v)),0);
}catch(e){out.steps.push({name:'ran to the end',ok:false,info:String(e&&e.stack||e).slice(0,600)})}finish()})();
