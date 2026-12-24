/* The Spear, the rapier, the bow and the shield moves drawn with the whole body (the owner: "also imrpove all weapon's animations"; 2026-12-22; helper wpb).
   Only the drawing changed, so first the numbers, in real play: which row a key makes, when each blow lands or arrow leaves, what it costs, what it does to a foe
   40 ahead and to one just inside its reach, nothing to one just outside, where the arrows start and how fast they fly: all as recorded on the build before
   (BASE below). Then the motions, frame by frame at 60 a second, read off what drawP draws (the test wraps weapon2, circ and drawShield: the weapon in the hand,
   arm2's shoulders and hands, the shield; the legs from P.psm): every two of a weapon's nine attacks differ clearly, in the path of the weapon's point and in
   what the body does; the body takes part in each; nothing jumps between two frames, in single attacks and in chains; as a blow lands the point is ahead of the
   hero inside what the blow hits, and an arrow leaves from the bow; facing left is the mirror of facing right; the Trident's and Storm's Rage's rows are untouched. */
(function(){const out={steps:[],data:{}};const rec=(n,ok,info)=>out.steps.push({name:n,ok:!!ok,info:ok?undefined:info});
function finish(){out.errors=window.__errs;const p=document.createElement('pre');p.id='__t';p.textContent='B64['+btoa(unescape(encodeURIComponent(JSON.stringify(out))))+']';document.body.appendChild(p)}
try{window.__noCamp=1;window.__noFast=1;window.requestAnimationFrame=()=>0;window.__srOn=1;
 const keys=()=>{for(const k in D)D[k]=0;for(const k in K)K[k]=0};let ts=performance.now();const fr=n=>{for(let i=0;i<n;i++){ts+=1000/60;hst=0;shake=0;frame(ts)}};
 let cur='';const world=o=>{const key=JSON.stringify([o.sh||'',o.vamp||0,o.wet||0]);if(key===cur)return;cur=key;
  localStorage.clear();readSave(1);cleanSave();SAVE.wf={1:1,2:1,3:1,4:1,5:1,6:1,7:1};SAVE.wl=[1,5];SAVE.she=o.sh||'';if(o.sh)SAVE.shs={[o.sh]:1};SAVE.race=o.vamp?'vampire':'human';save();readRun(1);startPlay();cut=null;SCN=null;goalStep=()=>{};
  setupStage(5,{s:5,kind:'normal',goal:'clear',th:o.wet?'lagoon':'meadow',name:'T',haz:o.wet?'flood':'',chest:false,forge:false});cut=null;enemies=[];gs.ev=null;eshots=[];zones=[];PL=[];fade=0;flash=0;shake=0;last=ts};
 const hero=(w,f,air)=>{keys();enemies=[];bolts=[];blasts=[];zones=[];eshots=[];PL=[];knives=[];P.w=w;stats();P.hp=P.mh=5000;P.st=P.ms;P.x=400;P.y=G;P.on=true;P.vy=0;P.vx=0;P.f=f;P.act='';P.sk0='';P.blk=0;P.dash=0;P.hurt=0;P.e=0;P.cds=P.cds.map(()=>0);P.acd=0;P.bqN=5;P.bqRt=0;P.bqDr=0;P.lock=null;P.crit=0;fr(24);
  T=0;if(air){P.y=G-120;P.on=false;P.vy=-60;P.acd=9}P.lat=0;P.aid=40;delete P.psj};   /* psj: no jump left over from the play before is still melting */
 const dummy=x=>{const z=mk('zombie',x,G,{tm:99});z.hp=z.mh=99999;z.s='idle';z.tm=99;z.rev=1;z.f=x>P.x?-1:1;z.guard=0;z.esh=0;enemies.push(z);return z};
 const ds=(a,b)=>Math.hypot(a[0]-b[0],a[1]-b[1]),r1=n=>Math.round(n*10)/10;
 /* what drawP draws, read off the calls it makes: the weapon in the hand (the first full-strength weapon2 that is not the stowed one), the hands and
    shoulders (arm2's circles: 3.6 a shoulder, 2.9 a hand; the weapon hand again as 2.85), the shield */
 const CAP={on:0,w:null,c:[],sh:null},TIP=[57,107,62,0,30,66,107,62];
 {const w2=weapon2,c0=circ,d0=drawShield,p0=drawP;
  weapon2=function(x,y,ang,w,off){if(CAP.on&&!CAP.w&&g.globalAlpha>.8&&!(x===0&&y===0&&ang===0))CAP.w={m:g.getTransform(),x:x+(w===3?0:off||0),y,ang,w,off};return w2.apply(this,arguments)};
  circ=function(x,y,r){if(CAP.on&&(r===2.9||r===2.85||r===3.6||r===3.7))CAP.c.push({m:g.getTransform(),x,y,r});return c0(x,y,r)};
  drawShield=function(k,x,y,rot,s){if(CAP.on&&s>1)CAP.sh={m:g.getTransform(),x,y,rot,s};return d0.apply(this,arguments)};
  {const d0=draw;draw=function(){shake=0;return d0.apply(this,arguments)}}   /* no screen shake in the measures: a blow shakes the picture by a random step */
  drawP=function(){CAP.on=1;CAP.w=null;CAP.c=[];CAP.sh=null;try{return p0()}finally{CAP.on=0}}}
 const wp=(m,x,y)=>[((m.a*x+m.c*y+m.e)/S+cam-P.x)*P.f,(m.b*x+m.d*y+m.f)/S+camY-P.y];   /* a drawn point, round the hero: ahead is +x, the feet are 0 */
 const note=()=>{const c=CAP.c,w=CAP.w,i85=c.findIndex(q=>q.r===2.85||q.r===3.7),H=c.slice(0,i85<0?c.length:i85).filter(q=>q.r===2.9),SH=c.slice(0,i85<0?c.length:i85).filter(q=>q.r===3.6),P2=q=>q?wp(q.m,q.x,q.y):null;
  const f=i85>=0?P2(c[i85]):null,nb=H.length,b=nb>=2?P2(H[0]):null,sf=SH.length>=2?P2(SH[1]):SH.length?P2(SH[0]):null,sb=SH.length>=2?P2(SH[0]):null;
  let tip=null,grip=null,ang=0;if(w){tip=wp(w.m,w.x+Math.cos(w.ang)*TIP[w.w],w.y+Math.sin(w.ang)*TIP[w.w]);grip=wp(w.m,w.x,w.y);ang=Math.atan2(tip[1]-grip[1],tip[0]-grip[0]);if(w.w===3){const q=wp(w.m,w.x+Math.cos(w.ang),w.y+Math.sin(w.ang));ang=Math.atan2(q[1]-grip[1],q[0]-grip[0]);grip=wp(w.m,w.x+Math.cos(w.ang)*9.4,w.y+Math.sin(w.ang)*9.4)}}   /* the bow: the wood he holds lies 9.4 in front of where it is drawn from */
  const m=SH.length?SH[SH.length-1].m:null,rot=m?Math.atan2(m.b*P.f,m.a*P.f):0;
  return {e:P.e,act:P.act,did:P.did,f,b,sf,sb,tip,grip,ang,rot,off:w?w.off:0,lg:P.psm&&P.psm.lg?P.psm.lg.d.slice():null,sh:CAP.sh?wp(CAP.sh.m,CAP.sh.x,CAP.sh.y):null,dr:P.bqDr>0?1:0,px:P.x*P.f,py:P.y,kn:knives.length}};
 /* one attack in real play, from its key to the rest again. o: sv (which of its row), f, air, at (a foe this far ahead), sh, vamp, wet, hold (frames E is held: the bow) */
 const play=(w,k,o)=>{world(o);hero(w,o.f||1,o.air);const sh=!!o.sh,hv=k==='r',n=hv?(sh?3:2):(sh?4:3),f=o.f||1,z=o.at?dummy(P.x+f*o.at):null,zx=z?z.x:0,s0=P.st,bow=w===3&&!hv;
  if(bow){P.sv=(o.sv+2)%3;press('e')}else{P.cmb=(o.sv+n-1)%n;P.hv=(o.sv+n-1)%n;D[k]=.15}
  const F=[];let ended=0,cost=null,hit=null,ih=-1,v=null,kn=null,x0=P.x;
  for(let i=0;i<150;i++){if(o.air)P.vy=Math.min(P.vy,50);if(z){z.x=zx;z.vx=0}if(bow&&i===(o.hold||0))rel('e');const st0=P.st,x1=P.x;fr(1);if(P.act&&v===null){v=P.sv;cost=r1(st0-P.st)}
   if(P.act&&P.did&&hit===null){hit=+P.e.toFixed(3);ih=F.length;if(knives.length)kn=knives.map(q=>[r1((q.x-x1)*f),r1(q.y-P.y),Math.round(Math.hypot(q.vx,q.vy)),+q.d.toFixed(2)])}
   F.push(note());if(!P.act&&!(P.bqDr>0)&&i>5&&++ended>14)break}
  return {F,v,cost,hit,ih,kn,dmg:z?+(99999-z.hp).toFixed(2):null,sb:P.sb?1:0,moved:r1((P.x-x0)*f)}};
 const hs=s=>{let h=5381;for(let i=0;i<s.length;i++)h=(h*33^s.charCodeAt(i))>>>0;return h},J=o=>JSON.stringify(o);
 const LBL=[['light 1','e',0,0],['light 2','e',1,0],['light 3','e',2,0],['heavy 1','r',0,0],['heavy 2','r',1,0],['air light 1','e',0,1],['air light 2','e',1,1],['air light 3','e',2,1],['air heavy','r',0,1]];
 const WS=[[1,'spear'],[5,'rapier'],[3,'bow']],HOLD=6;
 /* ---- 1-4: the numbers, as recorded on the build before ---- */
 const BASE={"wp":"[{\"d\":5,\"t\":0.22,\"h\":0.06,\"r\":118,\"s\":4},{\"d\":16,\"t\":0.7,\"h\":0.4,\"r\":138,\"s\":16},{\"d\":6,\"t\":0.2,\"h\":0.06,\"r\":104,\"s\":4},{\"d\":19,\"t\":0.62,\"h\":0.3,\"r\":150,\"s\":15},{\"d\":7,\"t\":0.3,\"h\":0.1,\"r\":0,\"s\":5,\"sp\":820},{\"d\":24,\"t\":1.1,\"h\":0.8,\"r\":0,\"s\":18,\"sp\":1100}]","num":{"spear":{"light 1":[0,0.067,4,5,5,0,5,0.067,0],"light 2":[1,0.067,4,5,5,0,5,0.067,0],"light 3":[2,0.067,4,5,5,0,5,0.067,0],"heavy 1":[0,0.417,16,16,16,0,16,0.417,0],"heavy 2":[1,0.4,16,16,16,0,16,0.4,0],"air light 1":[0,0.067,4,0,0,0,0,0.067,0],"air light 2":[1,0.067,4,0,0,0,0,0.067,0],"air light 3":[2,0.067,4,0,0,0,0,0.067,0],"air heavy":[0,0.4,16,0,0,0,0,0.417,0]},"rapier":{"light 1":[0,0.067,4,6,6,0,6,0.067,0],"light 2":[1,0.067,4,6,6,0,6,0.067,0],"light 3":[2,0.067,4,9.6,9.6,0,9.6,0.067,0],"heavy 1":[0,0.317,15,19,19,19,19,0.317,10],"heavy 2":[1,0.317,15,19,19,0,19,0.317,0],"air light 1":[0,0.067,4,0,0,0,0,0.067,0],"air light 2":[1,0.067,4,0,0,0,0,0.067,0],"air light 3":[2,0.067,4,0,0,0,0,0.067,0],"air heavy":[0,0.3,15,0,0,0,0,0.3,40]},"bow":{"light 1":[0,0.1,5,13.26,13.26,0.1,[[31.6,-35.7,820,6.63],[31.6,-34.3,820,6.63]]],"light 2":[1,0.1,5,13.26,13.26,0.1,[[31.6,-35.7,820,6.63],[31.6,-34.3,820,6.63]]],"light 3":[2,0.1,5,13.26,13.26,0.1,[[31.6,-35.7,820,6.63],[31.6,-34.3,820,6.63]]],"heavy 1":[0,0.8,18,24,24,0.8,[[36.3,-35,1100,24]]],"heavy 2":[1,0.8,18,24,24,0.8,[[36.3,-35,1100,24]]],"air light 1":[0,0.1,5,13.26,13.26,0.1,[[24.8,-23.1,820,6.63],[23.7,-22.6,820,6.63]]],"air light 2":[1,0.1,5,13.26,13.26,0.1,[[24.8,-23.1,820,6.63],[23.7,-22.6,820,6.63]]],"air light 3":[2,0.1,5,13.26,13.26,0.1,[[24.8,-23.1,820,6.63],[23.7,-22.6,820,6.63]]],"air heavy":[0,0.8,18,24,24,0.8,[[29.7,-20.9,1100,24]]]},"shield":{"sword bash":[2,1,0.083,5,5.8,5.8,0],"sword heavy":[2,1,0.467,18,20.9,20.9,0],"spear bash":[2,1,0.067,4,5,5,0],"spear heavy":[2,1,0.4,16,18,18,0],"spear, fourth light":[3,0,0.067,4,5]}},"rows67":1213813497,"rowsA":235989950,"bow":{"light 1":[6.8,0.01],"light 2":[6.8,0.01],"light 3":[6.8,0.01],"heavy 1":[10.5,0.18],"heavy 2":[10.5,0.18],"air light 1":[10.6,0.08],"air light 2":[10.6,0.08],"air light 3":[10.6,0.08],"air heavy":[22.1,0.46]}};
 out.data.wp=J([WP[1].L,WP[1].H,WP[5].L,WP[5].H,WP[3].L,WP[3].H]);
 rec('1. the attack rows of the three weapons (WP: damage, length, the moment the blow lands, reach, stamina, arrow speed) are as before',J([WP[1].L,WP[1].H,WP[5].L,WP[5].H,WP[3].L,WP[3].H])===BASE.wp,J([WP[1].L,WP[1].H,WP[5].L,WP[5].H,WP[3].L,WP[3].H]));
 const NUM={};
 for(const [w,nm] of WS){const N=NUM[nm]={};for(const a of LBL){const A=WP[w][a[1]==='e'?'L':'H'],o={sv:a[2],air:a[3],hold:HOLD};
   if(w===3){const r=play(w,a[1],Object.assign({at:70},o)),lf=play(w,a[1],Object.assign({at:70,f:-1},o));N[a[0]]=[r.v,r.hit,r.cost,r.dmg,lf.dmg,lf.hit,r.kn]}
   else{const r=play(w,a[1],Object.assign({at:40},o)),nr=play(w,a[1],Object.assign({at:A.r+17},o)),fa=play(w,a[1],Object.assign({at:A.r+23},o)),lf=play(w,a[1],Object.assign({at:40,f:-1},o));N[a[0]]=[r.v,r.hit,r.cost,r.dmg,nr.dmg,fa.dmg,lf.dmg,lf.hit,r.moved]}}}
 {const N=NUM.shield={};for(const [w,nm] of [[0,'sword'],[1,'spear']])for(const k of ['e','r']){const r=play(w,k,{sv:2,sh:'thr',at:40}),lf=play(w,k,{sv:2,sh:'thr',at:40,f:-1}),fa=play(w,k,{sv:2,sh:'thr',at:170});N[nm+' '+(k==='e'?'bash':'heavy')]=[r.v,r.sb,r.hit,r.cost,r.dmg,lf.dmg,fa.dmg]}
  const l4=play(1,'e',{sv:3,sh:'thr',at:40});N['spear, fourth light']=[l4.v,l4.sb,l4.hit,l4.cost,l4.dmg]}
 out.data.numbers=NUM;
 for(const nm of ['spear','rapier','bow','shield']){const bad=Object.keys(NUM[nm]).filter(n=>J(NUM[nm][n])!==J((BASE.num[nm]||{})[n]));
  rec('2.'+nm+': in real play every attack is the row of its key, lands (or looses) when it did, costs what it did and does what it did'+(nm==='bow'?' to a foe 70 ahead, facing either way; its arrows start where they did, as fast and as strong':nm==='shield'?' (the bash and the heavy shield move of sword and spear, and the light after the bash)':' to a foe 40 ahead and to one just inside its reach, and nothing to one just outside, facing either way'),
   !bad.length&&Object.keys(NUM[nm]).length>=5,bad.map(n=>[n,NUM[nm][n],(BASE.num[nm]||{})[n]]))}
 /* ---- 5: the rows ---- */
 const mine=[...SWG[1].L,...SWG[1].H,...SWGA[1].L,...SWGA[1].H,...SWG[5].L,...SWG[5].H,...SWGA[5].L,...SWGA[5].H,...SWG[3].L,...SWG[3].H,...SWGA[3].L,...SWGA[3].H,SWS[0].L,SWS[0].H,SWS[1].L,SWS[1].H];
 rec('3. every row of the Spear, the rapier, the bow and the shield moves names a track or a stance of its own (zk): 27 attacks with 27 different ones, the bash shared by sword and spear',mine.length===31&&mine.every(v=>typeof v.zk==='string')&&new Set(mine.slice(0,27).map(v=>v.zk)).size===27&&SWS[0].L.zk===SWS[1].L.zk&&SWS[0].H.zk!==SWS[1].H.zk,mine.map(v=>v.zk));
 {const t=hs(J([SWG[6],SWGA[6],SWG[7],SWGA[7]]));out.data.rows67=t;rec('4. the rows of the Trident and of Storm\'s Rage are untouched (their text compared), and the Trident still shares the Spear\'s shield rows',t===BASE.rows67&&SWS[6]===SWS[1],t)}
 {const t=hs(J([SWG[0],SWGA[0],SWG[2],SWGA[2],SWG[4],SWGA[4],SWF,SWFA]));out.data.rowsA=t;rec('5. the rows of the Sword, the Axe, the Daggers and the fists are as on the build before (the other helper\'s weapons: when its work is merged this text changes; then record the new one in BASE.rowsA)',t===BASE.rowsA,t)}
 /* ---- 6-12: the motions ---- */
 const act=r=>r.F.filter(a=>a.act||a.dr),at8=r=>{const A=act(r);return [0,1,2,3,4,5,6,7].map(i=>A[Math.floor((i+.5)/8*A.length)])},OFF=[-3,-2,-1,0,1,2,4,6],nr8=r=>OFF.map(o=>r.F[Math.max(0,r.ih+o)]);
 const gp=(p,q,k)=>p.reduce((s,t,i)=>s+(t[k]&&q[i][k]?ds(t[k],q[i][k]):0),0)/p.length,lgd=(p,q)=>p.reduce((s,t,i)=>s+(t.lg&&q[i].lg?t.lg.reduce((m,v,j)=>m+Math.abs(v-q[i].lg[j]),0)/4:0),0)/p.length;
 const bodyGap=(A,B)=>gp(at8(A),at8(B),'f')+gp(at8(A),at8(B),'b')+gp(at8(A),at8(B),'sf')+10*lgd(at8(A),at8(B));
 const rl=(q,h,s)=>[q[h][0]-q[s][0],q[h][1]-q[s][1]];
 /* the largest move between two frames: the weapon hand and the other hand (each from its own shoulder), the body (the front shoulder, in the world), the weapon's turn, a leg joint; far: a hand from its shoulder */
 const jm=F=>{let jf=0,jb=0,js=0,ja=0,jl=0,far=0;for(let i=1;i<F.length;i++){const a=F[i],p=F[i-1];if(a.f&&p.f&&a.sf&&p.sf)jf=Math.max(jf,ds(rl(a,'f','sf'),rl(p,'f','sf')));if(a.b&&p.b&&a.sb&&p.sb)jb=Math.max(jb,ds(rl(a,'b','sb'),rl(p,'b','sb')));
   if(a.sf&&p.sf)js=Math.max(js,ds([a.sf[0]+a.px,a.sf[1]+a.py],[p.sf[0]+p.px,p.sf[1]+p.py]));if(a.tip&&p.tip){let d=Math.abs(a.ang-p.ang);if(d>PI)d=TAU-d;ja=Math.max(ja,d)}
   if(a.lg&&p.lg)jl=Math.max(jl,...a.lg.map((v,j)=>Math.abs(v-p.lg[j])));if(a.f&&a.sf)far=Math.max(far,ds(a.f,a.sf));if(a.b&&a.sb)far=Math.max(far,ds(a.b,a.sb))}
  return {hand:r1(jf),other:r1(jb),body:r1(js),turn:+ja.toFixed(2),leg:+jl.toFixed(2),far:r1(far)}};
 const LIM={hand:12.5,other:13.5,body:13,turn:1.35,leg:.55,far:17};
 const okJ=(j,bow)=>j.hand<=LIM.hand&&j.other<=(bow?20:LIM.other)&&j.body<=LIM.body&&j.turn<=LIM.turn&&j.leg<=LIM.leg&&j.far<=LIM.far;
 /* a chain in real play: the keys one after the other, each as soon as the last attack is over */
 const chain=(w,ks,o)=>{world(o||{});hero(w,(o&&o.f)||1,0);const F=[];let j=0,idle=0,held=-1;for(let i=0;i<420;i++){P.st=P.ms;P.bqN=5;
   if(!P.act&&j<ks.length&&held<0){if(w===3&&ks[j]==='e'){press('e');held=HOLD}else D[ks[j]]=.15}if(held>=0&&--held<0)rel('e');const i0=P.aid;fr(1);if(P.aid!==i0)j++;F.push(note());if(!P.act&&!(P.bqDr>0)&&j>=ks.length&&++idle>14)break}
  return Object.assign(jm(F),{n:j})};
 const M={};
 for(const [w,nm] of WS){const R={},L={},bow=w===3;for(const a of LBL){R[a[0]]=play(w,a[1],{sv:a[2],air:a[3],hold:HOLD});L[a[0]]=play(w,a[1],{sv:a[2],air:a[3],hold:HOLD,f:-1})}
  const G2={};let g1=1e9,g2=1e9,g3=1e9;for(let i=0;i<9;i++)for(let j=i+1;j<9;j++){const A=R[LBL[i][0]],B=R[LBL[j][0]],v=[r1(gp(at8(A),at8(B),'tip')),r1(gp(nr8(A),nr8(B),'tip')),r1(bodyGap(A,B))];G2[LBL[i][0]+' / '+LBL[j][0]]=v;g1=Math.min(g1,v[0]);g2=Math.min(g2,v[1]);g3=Math.min(g3,v[2])}
  const JJ={},AT={},BD={},MI=[];for(const a of LBL){const r=R[a[0]],l=L[a[0]];JJ[a[0]]=jm(r.F);JJ[a[0]+', left']=jm(l.F);const h=r.F[r.ih];AT[a[0]]=h?{tip:h.tip&&h.tip.map(r1),grip:h.grip&&h.grip.map(r1),ang:+h.ang.toFixed(2)}:null;
   const A=act(r),rots=A.map(q=>q.rot),sx=A.map(q=>q.sf?q.sf[0]+q.px:0),sy=A.map(q=>q.sf?q.sf[1]:0),rg=v=>Math.max(...v)-Math.min(...v);
   BD[a[0]]={lean:+rg(rots).toFixed(2),legs:+Math.max(...[0,1,2,3].map(j=>rg(A.map(q=>q.lg?q.lg[j]:0)))).toFixed(2),shift:r1(Math.hypot(rg(sx),rg(sy)))};
   if(!(r.F.length===l.F.length&&r.F.every((p,i)=>{const q=l.F[i];return ['tip','f','b','sf'].every(k=>!p[k]===!q[k]&&(!p[k]||ds(p[k],q[k])<.6))})))MI.push(a[0])}
  const CH=bow?{'e e e e':chain(3,['e','e','e','e']),'e r e':chain(3,['e','r','e']),'r r e e, left':chain(3,['r','r','e','e'],{f:-1})}:
   {'e e e e':chain(w,['e','e','e','e']),'e r e':chain(w,['e','r','e']),'r r e e, left':chain(w,['r','r','e','e'],{f:-1}),'e e r r':chain(w,['e','e','r','r'])};
  if(w===1){CH['with a shield: e e e e e']=chain(1,['e','e','e','e','e'],{sh:'thr'});CH['with a shield: r r r e']=chain(1,['r','r','r','e'],{sh:'thr'})}
  if(w===5)CH['a vampire: e e e e']=chain(5,['e','e','e','e'],{vamp:1});
  M[nm]={gaps:G2,least:[g1,g2,g3],jumps:JJ,chains:CH,atHit:AT,body:BD,mirror:MI}}
 out.data.motions=M;
 const GL={spear:[12,12,9],rapier:[12,12,9],bow:[0,0,5]};
 for(const [w,nm] of WS){const m=M[nm],gl=GL[nm];
  rec('6.'+nm+': no two of its nine attacks (five on the ground, four in the air) are alike: '+(w===3?'':'the weapon\'s point of one is on average '+gl[0]+' px or more from the point of any other at 8 moments spread evenly over the attacks and '+gl[1]+' or more at 8 moments round the blow, and ')+'what the body does differs by '+gl[2]+' or more (the two hands and the front shoulder in px plus ten times the legs in radians, at the 8 spread moments; on the build before three thrusts of one weapon differed by under 4)',
   m.least[0]>=gl[0]&&m.least[1]>=gl[1]&&m.least[2]>=gl[2],{least:m.least,closest:Object.entries(m.gaps).sort((a,b)=>a[1][2]-b[1][2]).slice(0,4)});
  const weak=Object.keys(m.body).filter(n=>!(w===3?m.body[n].legs>=.4:m.body[n].lean>=.18&&m.body[n].legs>=.6));
  rec('7.'+nm+': the body takes part in every attack: '+(w===3?'the legs take a stance (a joint turns .4 or more)':'it leans from the waist by 0.18 or more and a leg joint turns by 0.6 or more (before: 0.09 to 0.16 and 0.44 on the ground)'),!weak.length,weak.map(n=>[n,m.body[n]]));
  const jb=Object.keys(m.jumps).filter(n=>!okJ(m.jumps[n],w===3)),cb=Object.keys(m.chains).filter(n=>!okJ(m.chains[n],w===3));
  rec('8.'+nm+': nothing jumps in a single attack, facing either way: between two frames a hand moves '+LIM.hand+' px at most from its shoulder (the other hand '+(w===3?'20: the string hand flies back off the string, 18.7 before':LIM.other)+'), the body '+LIM.body+', the weapon turns '+LIM.turn+' at most, a leg joint '+LIM.leg+', and a hand is never further than '+LIM.far+' from its shoulder',Object.keys(m.jumps).length===18&&!jb.length,jb.map(n=>[n,m.jumps[n]]));
  rec('9.'+nm+': nor in a chain of attacks (light after light, a heavy out of a light, a light out of a heavy'+(w===1?', the chains with a shield':w===5?', a vampire\'s step behind the foe':'')+'): each key made its attack',!cb.length&&Object.values(m.chains).every(c=>c.n>=3),Object.entries(m.chains).map(([n,c])=>[n,c]).filter(x=>!okJ(x[1],w===3)||x[1].n<3));
  if(w===3){const b=Object.keys(m.atHit).filter(n=>{const h=m.atHit[n],B=BASE.bow[n];return !(h&&h.grip&&B&&ds(h.grip,[18,-35])<=B[0]+2&&Math.abs(h.ang)<=B[1]+.03)});
   rec('10.bow: the arrow leaves from the bow: in the frame it goes the bow\'s grip is no further from where the arrow starts (18 ahead, 35 up) than it was on the build before (2 px allowed: 7 to 11 on the ground, up to 22 in the air heavy, which leans back) and the bow points along the shot as nearly as it did (0.03 allowed)',!b.length,b.map(n=>[n,m.atHit[n],BASE.bow[n]]))}
  else{const b=Object.keys(m.atHit).filter(n=>{const h=m.atHit[n],air=/^air/.test(n),r=WP[w][/heavy/.test(n)?'H':'L'].r;return !(h&&h.tip&&h.tip[0]>=30&&h.tip[0]<=r+20&&h.tip[1]>=-81&&h.tip[1]<=(air?64:29))});
   rec('10.'+nm+': as the blow lands the weapon\'s point is ahead of the hero and inside what the blow hits (30 to reach + 20 ahead of where the hero then is; within 55 of the chest, in the air down to 90 under it)',!b.length,b.map(n=>[n,m.atHit[n]]))}
  rec('11.'+nm+': facing left every attack is the mirror of facing right (the weapon\'s point, both hands and the shoulder within 0.6 px in every frame)',!m.mirror.length,m.mirror)}
 /* ---- 12: the shield moves ---- */
 {const SH={},X={};for(const [w,nm] of [[0,'sword'],[1,'spear']])for(const k of ['e','r']){const n=nm+' '+(k==='e'?'bash':'heavy'),r=play(w,k,{sv:2,sh:'thr'}),l=play(w,k,{sv:2,sh:'thr',f:-1}),A=act(r),h=r.F[r.ih],rots=A.map(q=>q.rot),rg=v=>Math.max(...v)-Math.min(...v);
   let js=0;for(let i=1;i<r.F.length;i++){const a=r.F[i],p=r.F[i-1];if(a.sh&&p.sh)js=Math.max(js,ds([a.sh[0]+a.px,a.sh[1]],[p.sh[0]+p.px,p.sh[1]]))}
   SH[n]=Object.assign(jm(r.F),{shield:r1(js),at:h&&h.sh?h.sh.map(r1):null,lean:+rg(rots).toFixed(2),legs:+Math.max(...[0,1,2,3].map(j=>rg(A.map(q=>q.lg?q.lg[j]:0)))).toFixed(2),
    mirror:r.F.length===l.F.length&&r.F.every((p,i)=>{const q=l.F[i];return ['sh','sf'].every(k=>!p[k]===!q[k]&&(!p[k]||ds(p[k],q[k])<.6))}),mi:[r.F.length,l.F.length,r.F.findIndex((p,i)=>{const q=l.F[i];return !q||!['sh','sf'].every(k=>!p[k]===!q[k]&&(!p[k]||ds(p[k],q[k])<.6))})]});X[n]=r;const bi=SH[n].mi[2];if(bi>=0)SH[n].mi.push(r.F[bi].sh,l.F[bi]&&l.F[bi].sh,r.F[bi].sf,l.F[bi]&&l.F[bi].sf)}
  out.data.shield=SH;const NS=Object.keys(SH);
  let b=NS.filter(n=>!(SH[n].lean>=.25&&SH[n].legs>=.6));rec('12. the shield moves are made with the body behind the shield: in the bash, the slam and the braced thrust the body leans by 0.25 or more and a leg joint turns by 0.6 or more (before: 0.09 to 0.16 and 0.46)',NS.length===4&&!b.length,b.map(n=>[n,SH[n]]));
  b=NS.filter(n=>{const a=SH[n].at;return !(a&&a[0]>=18&&a[0]<=60&&(n==='sword heavy'?a[1]>=-24:a[1]<=-20))});
  rec('13. as a shield move lands the shield is where it hits: ahead of the hero (18 to 60, the middle of the shield), and the sword\'s slam down at the ground (24 at most over it; before, it was still over the head)',!b.length,b.map(n=>[n,SH[n].at]));
  b=NS.filter(n=>!(SH[n].body<=LIM.body&&SH[n].leg<=LIM.leg&&SH[n].shield<=22&&SH[n].mirror));
  rec('14. the shield moves do not jump (the body '+LIM.body+' px at most between two frames, a leg joint '+LIM.leg+', the shield 22: it is thrown out and slammed down), and facing left they are the mirror',!b.length,b.map(n=>[n,SH[n]]))}
 /* ---- 15: in the water ---- */
 {const WT={};for(const [w,nm] of WS)for(const k of ['e','r']){const r=play(w,k,{sv:0,wet:1,hold:HOLD}),A=WP[w][k==='e'?'L':'H'];WT[nm+' '+k]=Object.assign(jm(r.F),{hit:r.hit,v:r.v,want:A.h})}
  out.data.water=WT;const b=Object.keys(WT).filter(n=>{const q=WT[n];return !(q.hit>=q.want-.001&&q.hit<q.want+1/60+.002&&okJ(q,/^bow/.test(n)))});
  rec('15. swimming on a flooded island the three weapons attack as in the air: the blow lands or the arrow leaves when it should and nothing jumps',Object.keys(WT).length===6&&!b.length,b.map(n=>[n,WT[n]]))}
}catch(e){out.steps.push({name:'ran to the end',ok:false,info:String(e&&e.stack||e).slice(0,600)})}finish()})();
