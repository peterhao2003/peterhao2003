/* Natural things fly when something strikes, no splinters (the owner, 2026-12-27: "also can you remove those shard particles", "replace them with more natrual particles", "i mean the atk particles", "also for storm's
   rage finisher the particles must be replaced with more nature"). Measured: a heavy blow of every weapon throws sparks, drops, leaves, earth or dust, which fall, come to rest on the floor and are gone; the fans of
   pointed blades have left the combined attacks; what warns of a boss's burst is made of what will burst; the trident's splash stands on the floor; the weather of the storm finisher comes and goes. And since the same
   wish made the Count small again and gave him his round shield back: his size beside the knight, the shield, and that the points the finishing scenes strike at lie on his body */
(function(){
const out={steps:[],data:{}};const rec=(name,ok,info)=>out.steps.push({name,ok:!!ok,info:ok?undefined:info});
function finish(){out.errors=window.__errs;const p=document.createElement('pre');p.id='__t';p.textContent='B64['+btoa(unescape(encodeURIComponent(JSON.stringify(out))))+']';document.body.appendChild(p)}
try{
 window.__noCamp=1;window.__noFast=1;window.__srOn=1;window.requestAnimationFrame=()=>0;const D1=out.data,has=n=>{try{return typeof eval(n)==='function'}catch(e){return false}};
 let ts=1e6;const fr=()=>{ts+=1000/60;P.hp=P.mh;hst=0;frame(ts)},run=(sec,f)=>{for(let t=0;t<sec-1e-9;t+=1/60){if(f&&f(t)===true)break;fr()}};
 const isle=th=>{localStorage.clear();readSave(1);cleanSave();readRun(1);for(let k=1;k<=7;k++)SAVE.wf[k]=1;SAVE.oq=7;SAVE.dsel=1;DIFF=1;save();startPlay();cut=null;setupStage(5,{s:5,kind:'normal',goal:'clear',th:th||'meadow',name:'Test',haz:'',chest:false,forge:false});cut=null;fade=0;gs.ev=null;PL=[];amb=[];S=1;cv.width=W;cv.height=H;dirty=true};
 const calm=()=>{for(const k in D)D[k]=0;for(const k in K)K[k]=0;enemies=[];zones=[];eshots=[];knives=[];rings=[];fx=[];bursts=[];blasts=[];pops=[];cracks.length=0;streaks.length=0;chests=[];drops=[];amb=[];shake=hst=flash=0;msg.l=0;
  P.act='';P.sk0='';P.did=0;P.x=800;P.y=G;P.on=true;P.vx=P.vy=0;P.st=P.ms;P.acd=0;P.dash=0;P.hurt=0;P.lat=9;P.blk=0;P.srX=null;P.cds=P.cds.map(()=>0)};
 const weapon=w=>{const k=w==='fists'?4:w;SAVE.wl=[k,k===0?1:0];P.w=k;stats();P.hp=P.mh;P.st=P.ms};
 isle();
 /* 1., 2. a heavy blow of every weapon on a foe */
 {const WANT={0:'sd',1:'sd',2:'sdc',3:'fkgd',4:'sd',5:'pd',6:'wd',7:'sd',fists:'d'},R={},bad=[],fall=[];
  for(const w of [0,1,2,3,4,5,6,7,'fists']){calm();weapon(w);P.dg=w==='fists'?0:2;const z=mk('soldier',P.x+46,G,{tm:99});z.s='idle';z.tm=99;z.hp=z.mh=1e6;enemies.push(z);fx=[];impact(z.x,G-28,WP[w==='fists'?4:w].hc,1,0,1,w);
   const Q=fx.filter(q=>q.na),kinds=[...new Set(Q.map(q=>q.na))].sort().join('');R[w]=kinds+' '+Q.length;if(!Q.length||![...kinds].every(k=>(WANT[w]+'d').includes(k))||!Q.some(q=>WANT[w][0]===q.na||WANT[w].includes(q.na)))bad.push(w+': '+(kinds||'nothing natural'));
   let deep=0,up=0,nan=0;const hv=Q.filter(q=>q.na!=='d');run(6,()=>{for(const q of Q){if(!(Math.abs(q.x)<1e5&&Math.abs(q.y)<1e5))nan++;if(q.y>G+4)deep=Math.max(deep,q.y-G)}enemies=[];return !fx.some(q=>q.na)});
   for(const q of hv)if(q.l>0||!(q.y>G-14||q.m<.6))up++;const left=fx.filter(q=>q.na).length;if(!Q.length||deep>4||nan||left)fall.push([w,{n:Q.length,deep:Math.round(deep),nan,left}])}
  D1.kinds=R;rec('1. the hit of every weapon throws what it would throw: sparks, petals, water, feathers or dust',!bad.length,bad);
  rec('2. what flies stays above the floor, and after six seconds nothing of it is left',!fall.length,fall)}
 /* 3. the floor throws what it is made of */
 {const R={},bad=[];for(const [th,k] of [['meadow','cdg'],['snow','cd'],['ruins','cd']]){if(!TH[th])continue;isle(th);calm();run(.1);fx=[];zgSmash(P.x+60,G,90,AKW[2][1],{n:8,up:1});const Q=fx.filter(q=>q.na),ks=[...new Set(Q.map(q=>q.na))].sort().join('');R[th]=ks+' '+Q.length;if(Q.filter(q=>q.na==='c').length<4||![...ks].every(c=>k.includes(c)||c==='g'))bad.push([th,ks,Q.length])}
  D1.floor=R;rec('3. a smash throws up the floor itself: lumps of it and dust, on a meadow also blades of grass',!bad.length&&(R.meadow||'').includes('g'),R);isle();calm();run(.1)}
 /* 4. the combined attacks: the old splinter is not used at any size in the eight strikes and in what they throw off */
 {const c0=Object.assign({},CBO),n0=akSh,n1=akSl;let n=0,N={};akSh=function(){n++;return n0.apply(this,arguments)};akSl=function(){n++;return n1.apply(this,arguments)};
  const [c,x]=mkCv(W,H);try{CBO.gy=G;onto(x,()=>{for(const b of [1,2,3,6,7])for(const z of [1,2.4]){n=0;for(const u of [.02,.08,.16,.26]){g.save();CBOS[b]({x:400,y:G-30,a:.3,z,k:7,t:0,pre:.1,far:200},u,AKW[b][0]);g.restore()}N[b+'/'+z]=n}
    n=0;for(const u of [.02,.1,.2])for(const w of [1,2,3,7]){g.save();g.translate(300,200);cboBurst(u,90,AKW[w][0],5,9,2.8,-PI/2);g.restore()}N.thrown=n})}finally{akSh=n0;akSl=n1;Object.assign(CBO,c0)}
  D1.splinters=N;rec('4. the strikes of the combined attacks throw no pointed blades (spear, axe, bow, trident, storm axe, small and great)',Object.values(N).every(v=>v===0),N)}
 /* 5. the trident's splash stands on the floor and rises over it */
 {let r={};if(has('cboWet')){const q=2,[c,x]=mkCv(W,H),k=c.width/W;CBO.gy=G;onto(x,()=>{cboWet(400,G-26,.13,96,7,AKW[6][0],0);cboWet(400,G-26,.13,96,7,AKW[6][0],1)});const d=x.getImageData(0,0,c.width,c.height).data;let lo=0,hi=1e9,L=1e9,Rr=0;for(let i=3;i<d.length;i+=4)if(d[i]>120){const p=(i>>2),X=(p%c.width)/k,Y=Math.floor(p/c.width)/k;lo=Math.max(lo,Y);hi=Math.min(hi,Y);L=Math.min(L,X);Rr=Math.max(Rr,X)}r={under:Math.round(lo-G),high:Math.round(G-hi),wide:Math.round(Rr-L)}}
  D1.splash=r;rec('5. the trident\'s splash stands on the floor (not below it) and is thrown up from it',r.under<=12&&r.high>60&&r.high<240&&r.wide>90,r)}
 /* 6. a boss's warning is made of what will burst */
 {const seen={},wrap=(o,n,id)=>{const f=o[n];o[n]=function(){seen[id]=(seen[id]||0)+1;return f.apply(this,arguments)};return()=>{o[n]=f}};const R={},bad=[];
  for(const [t,want] of [['warlord','fire'],['golem','crystal'],['necro','ghost'],['duelist','gust']]){localStorage.clear();readSave(1);cleanSave();readRun(1);SAVE.dsel=1;DIFF=1;save();startPlay();cut=null;const s=+Object.keys(MINI).find(k=>MINI[k]===t);setupStage(s);cut=null;gs.ev=null;fade=0;const o=enemies.find(e=>e.mini);o.s='idle';o.tm=9;o.inv=0;zones=[];
   for(const k in seen)delete seen[k];const un=[];for(const k of ['fire','ghost','crystal'])un.push(wrap(TBT,k,k));let g0=null;if(has('tbGust')){g0=tbGust;tbGust=function(){seen.gust=(seen.gust||0)+1;return g0.apply(this,arguments)}}
   const [c,x]=mkCv(W,H);try{onto(x,()=>drawZone({x:400,r:70,t:.4,m:1,d:1,c:'#ff5a3c'}))}finally{un.forEach(f=>f());if(g0)tbGust=g0}R[t]=Object.assign({},seen);if(!seen[want])bad.push(t)}
  D1.warn=R;rec('6. round the place where a boss is about to strike stands what will burst out of it: flames, boulders, wisps, a gust',!bad.length,R)}
 /* 7. the storm finisher has its weather, and it ends */
 {const n={};const un=[];for(const k of ['fwRain','fwWhirl','fwBurst','fwGust'])if(has(k)){const f=eval(k),w=function(){n[k]=(n[k]||0)+1;return f.apply(this,arguments)};eval(k+'=w');un.push(()=>eval(k+'=f'))}
  try{localStorage.clear();readSave(1);cleanSave();readRun(1);for(let k=1;k<=7;k++)SAVE.wf[k]=1;SAVE.dsel=1;DIFF=1;save();startPlay();cut=null;setupStage(4);cut=null;gs.ev=null;fade=0;const o=enemies.find(e=>e.mini);o.x=500;o.y=G;o.s='idle';o.tm=9;o.inv=0;o.guard=0;o.esh=0;P.x=440;P.y=G;P.on=true;P.f=1;SAVE.wl=[7,0];P.w=7;stats();scErr='';o.hp=1;window.__noCamp=0;hurtFoe(o,999,'H');
   let t=0;while(SCN&&t<9){fr();t+=1/60}window.__noCamp=1;n.sec=Math.round(t*10)/10;n.err=scErr;run(7,()=>!fx.some(q=>q.na));n.left=fx.filter(q=>q.na).length}finally{un.forEach(f=>f())}
  D1.weather=n;rec('7. in the finishing move of the storm axe it rains, the wind turns round him, earth is thrown up and a gust blows, and afterwards nothing of it stays',n.fwRain>20&&n.fwWhirl>20&&n.fwBurst>3&&n.fwGust>3&&!n.err&&!n.left&&n.sec<8,n)}
 /* 8. to 10. the Count */
 {localStorage.clear();readSave(1);cleanSave();readRun(1);SAVE.dsel=0;DIFF=0;save();startPlay();cut=null;setupStage(NS,routeOpts(NS)[0]);cut=null;enemies=[];zones=[];eshots=[];for(let i=0;i<20;i++){B.s='idle';B.t=99;step(1/120)}
  const Q=3,box=(s,ph,guard,nb)=>{const c=document.createElement('canvas');c.width=240*Q;c.height=200*Q;const x=c.getContext('2d'),g0=g,k=Object.assign({},B),T0=T;g=x;try{x.setTransform(Q,0,0,Q,120*Q,130*Q);Object.assign(B,{s,t:99,ph,hf:0,guard,x:0,y:0,base:0,f:1,stuck:0,svx:0,svy:0,cg:null});T=3;drawB.nb=nb;drawB.gh=guard?0:1;if(guard&&typeof BSK==='object')BSK={b:B,on:1,t:-9,h:-9,b1:0,q:T-.01};drawB()}finally{g=g0;drawB.nb=0;drawB.gh=0;for(const z in B)if(!(z in k))delete B[z];Object.assign(B,k);T=T0;BSK=null}return x.getImageData(0,0,c.width,c.height).data};
  const d=box('idle',1,0,1);let top=1e9,sole=-1e9;for(let py=0;py<200*Q;py++)for(let px=106*Q;px<134*Q;px++)if(d[(py*240*Q+px)*4+3]>200){top=Math.min(top,py/Q);sole=Math.max(sole,py/Q)}const h=Math.round((sole-top)*10)/10;D1.size=h;
  rec('8. the Count is small: 64 to 78 from sole to crown (the tall one was 98, the knight is 54 and his plume)',h>=64&&h<=78,h);
  const a=box('idle',2,1,1),b=box('idle',2,0,1);let n=0;for(let i=0;i<72;i++){const an=i*TAU/72,X=Math.round((120+Math.cos(an)*46)*Q),Y=Math.round((130-2+Math.sin(an)*46)*Q);let hit=0;for(let v=-3;v<=3&&!hit;v++){const q=((Y+v)*240*Q+X)*4;if(Y+v>=0&&Y+v<200*Q&&a[q+3]>150&&a[q]>180&&a[q+1]<150&&Math.abs(a[q]-b[q])+Math.abs(a[q+3]-b[q+3])>40)hit=1}n+=hit}D1.shield=n;
  rec('9. in his second phase the round red shield lies about him: its rim shows on 66 of 72 places round him',n>=66,n);
  const c=scCtx(B),m=fbMap(c),pic=(()=>{const cv=document.createElement('canvas');cv.width=172*Q;cv.height=112*Q;const x=cv.getContext('2d'),g0=g,k=Object.assign({},B),T0=T;g=x;try{x.setTransform(Q,0,0,Q,86*Q,72*Q);Object.assign(B,{s:'scx',hf:0,ph:1,guard:0,x:0,y:0,f:1});drawB.gh=1;drawB.nb=1;drawB()}finally{g=g0;drawB.gh=0;drawB.nb=0;Object.assign(B,k);T=T0}return x.getImageData(0,0,cv.width,cv.height).data})();
  const on=q=>{let k=0;for(let v=-1.5;v<=1.5;v+=.5)for(let u=-1.5;u<=1.5;u+=.5){const i=(Math.round((q[1]+v+72)*Q)*172*Q+Math.round((q[0]+u+86)*Q))*4;if(pic[i+3]>200)k++}return k};const L=m.spots.concat([m.heart]).map(q=>[Math.round(q[0]),Math.round(q[1]),on(q)]);D1.spots=L;
  rec('10. the weak spots and the heart the bow\'s finishing move strikes at lie on his body',L.every(q=>q[2]>=20),L)}
 /* 11. no dice of the fight in any of it */
 {const N=['naPuff','naSpark','naDrop','naBlade','naLump','naThrow','naHit','naFloor','naStep','naDraw','naKind','naMote','naFlash','naCut','naAir','naPlume','naSplat','naSplash','cboBurst','cboWet','cboPuff','tbCrest','tbSplash','tbGust','tbRk','tbAir','zoAir','zoFlr','zoAll','zoQuake','fwRain','fwTrickle','fwWhirl','fwGust','fwBurst','oqkBurst'],miss=N.filter(n=>!has(n)),dice=N.filter(n=>has(n)&&/\brnd\s*\(|Math\.random/.test(String(eval(n))));rec('11. none of it throws the dice of the fight',!miss.length&&!dice.length,{miss,dice})}
}catch(e){rec('the script ran',false,String(e&&e.stack||e).slice(0,700))}
finish();
})();
