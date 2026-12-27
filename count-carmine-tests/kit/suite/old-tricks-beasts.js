/* the older enemies' own tricks, key "beasts" (the owner, 2026-12-27: "some move reowrks for old enimies"; docs/game-notes.md, block om):
   the wolf's howl and three leaps, the bats' ring, the harpy's feathers. For each, on Normal, Hard and God: it comes (never on Easy, on the first island,
   on a mountain); the warning lasts as long as promised; who stands still is hurt once, for at most .8 of the plain blow; the right answer saves him;
   a guard holds and a parry turns it; stunned, killed or frozen in any part, everything is put back; painting throws no dice; four at once for 40 s. */
(function(){const out={steps:[],data:{}};const rec=(n,ok,info)=>out.steps.push({name:n,ok:!!ok,info:ok?undefined:info});
function finish(){out.errors=window.__errs;const p=document.createElement('pre');p.id='__t';p.textContent='B64['+btoa(unescape(encodeURIComponent(JSON.stringify(out))))+']';document.body.appendChild(p)}
try{window.__noCamp=1;const DT=1/120,r2=x=>Math.round(x*100)/100,N=['Easy','Normal','Hard','God'];
 const keys=()=>{for(const k in D)D[k]=0;for(const k in K)K[k]=0};
 const hero=x=>{P.bo={};stats();P.mh=P.hp=9000;P.st=P.ms=9000;P.stun=0;P.hurt=0;P.dash=0;P.x=x;P.y=G;P.on=true;P.vy=0;P.ivx=0;P.f=1;P.act=null;P.blk=0;KLV=0;KLJ=0;hst=0};
 const land=(d,th,x)=>{localStorage.clear();readSave(1);cleanSave();readRun(1);SAVE.dsel=d;DIFF=d;save();startPlay();cut=null;keys();setupStage(5,{s:5,kind:'normal',goal:'clear',th:th||'meadow',name:'Test',haz:'',chest:false,forge:false});
  cut=null;gs.ev=null;enemies=[];zones=[];eshots=[];chests=[];PL=[];hero(x||400);hits=[]};
 let hits=[],god=0;const HP0=hurtP;window.hurtP=function(a){if(a>0&&!(P.hurt>0))hits.push([r2(T),r2(a)]);return HP0.apply(this,arguments)};
 const run=(sec,each)=>{let t=0;while(t<sec-1e-9){P.hp=P.mh=9000;P.st=P.ms=9000;if(god)P.hurt=1;if(each&&each(t)===true)return t;step(DT);T+=DT;t+=DT}return -1};
 const fea=()=>eshots.filter(a=>a.kind==='omfea'),live=()=>fea().filter(a=>a.omst===0||a.omst===3);
 /* every enemy is made by the game's own mk(): a bat keeps the o.tm it was born with (upBat never counts it down) */
 const KIND={
  wolf:{hx:400,mk:()=>{const o=mk('wolf',250,G,{});o.hp=o.mh=1e5;o.tm=.05;enemies.push(o);return[o]},parts:[1,2,3,4],plain:EN.wolf.dmg,clean:o=>!o.inv&&!o.omk&&!o.omf&&!o.oma,W:d=>d>2?.32:.4},
  bat:{hx:400,mk:n=>{const L=[];for(let i=0;i<(n||2);i++){const o=mk('bat',[300,500,340,470][i],G-[140,150,60,70][i],{});if(god)o.hp=o.mh=1e5;o.omc=i?5:0;enemies.push(o);L.push(o)}return L},parts:[1,2,3,4],plain:7,clean:o=>!o.inv&&!o.omk&&!o.oma&&!o.omg,W:d=>d>2?.32:.4},
  harpy:{hx:440,mk:()=>{const o=mk('harpy',250,G-150,{});o.hp=o.mh=1e5;o.tm=.05;enemies.push(o);return[o]},parts:[1,2,3],plain:EN.harpy.dmg,clean:o=>!o.inv&&!o.omk&&!o.oma&&!o.omL,W:d=>.65}};
 const begin=(k,d,th,pre,n)=>{land(d,th,KIND[k].hx);if(pre)pre();const L=KIND[k].mk(n),o=L[0];o.omc=0;const t=run(4,()=>!!o.omk);return [o,t,L]};
 const toPart=(o,p)=>run(9,()=>o.omk===p||o.dead)>=0&&!o.dead;
 const busy=L=>L.some(q=>!q.dead&&q.omk);

 for(const k of ['wolf','bat','harpy']){const Q=KIND[k],R={},cap=r2(Q.plain*.8);let bad=[];const no=(d,w,x)=>{bad.push(N[d]+': '+w+(x===undefined?'':' '+JSON.stringify(x)))};
  /* 1. it comes; never on Easy, on the first island, on a mountain */
  god=0;for(const d of [1,2,3]){const [o,t]=begin(k,d);if(t<0)no(d,'it does not come',[o.s,o.omk,r2(o.tm)])}
  if(k==='bat')for(const d of [1,2,3]){const [o,t]=begin(k,d,null,null,1);if(t<0||o.omk!==2)no(d,'a bat alone does not dive by itself',[o.s,o.omk])}
  {const [a,ta]=begin(k,0);const [b,tb]=begin(k,2,null,()=>{wv=1});const [c,tc]=begin(k,2,null,()=>{CUR.tall=true});if(ta>=0||tb>=0||tc>=0)no(0,'it comes on Easy / the first island / a mountain',[ta,tb,tc])}
  rec(k+': the trick comes from Normal on, and never on Easy, on the first island or on a mountain',!bad.length,bad);
  /* 2, 3. the warning, and a hero who stands still */
  bad=[];for(const d of [1,2,3]){const [o,,L]=begin(k,d),t0=T,W=Q.W(d);let w=[],lock=-1,shot=-1,fan=null,pk=0,pt=T;
   run(9,()=>{for(const q of L){if(q.dead)continue;if(q.omk!==(q.zk||0)){if(q.zk===2&&q.omk===3&&k!=='harpy')w.push(r2(T-q.zt));if(q.zk===1&&k!=='harpy')w.push(-r2(T-q.zt));q.zk=q.omk;q.zt=T}}
    if(k==='harpy'){if(o.omL&&lock<0){lock=T;fan=o.omL.map(q=>q[0])}if(fea().length&&shot<0)shot=T}
    return !busy(L)&&!live().length});
   R[N[d]]={warn:k==='harpy'?[r2(shot-t0),r2(shot-lock)]:w,hits:hits.slice()};
   if(k==='wolf'){if(!(-w[0]>=.8-.011))no(d,'the howl is too short',w);if(w.filter(x=>x>0).some(x=>x<W-.011)||!w.some(x=>x>0))no(d,'a crouch before a leap is too short',[w,W])}
   if(k==='bat'){if(w.filter(x=>x<0).some(x=>-x<1.35-.011))no(d,'the ring is too short',w);if(w.filter(x=>x>0).some(x=>x<W-.011)||!w.some(x=>x>0))no(d,'a bat shows its line too short',[w,W])}
   if(k==='harpy'){if(!(shot-t0>=W-.011))no(d,'the warning is too short',[r2(shot-t0),W]);if(!(shot-lock>=.3-.011))no(d,'the marks stand too short',r2(shot-lock));
    if(!fan||fan.length!==(d>1?5:3))no(d,'not '+(d>1?5:3)+' feathers',fan);else for(let i=1;i<fan.length;i++)if(Math.abs(fan[i]-fan[i-1])-26<56)no(d,'a gap on the floor is narrower than 56',fan.map(Math.round))}
   if(hits.length!==1||hits[0][1]>cap+.001)no(d,'who stands still is not hurt exactly once for at most '+cap,hits)}
  rec(k+': the warning lasts as long as promised, and who stands still is hurt once, for at most '+cap+' (.8 of the plain blow)',!bad.length,bad);out.data[k]=R;
  /* 4. the right answer */
  bad=[];for(const d of [1,2,3]){
   if(k==='wolf'){let [o]=begin(k,d),lp=0;run(.4);hurtFoe(o,5,'L');const st=o.s,tm=o.tm;run(.85,()=>{if(o.omk===3)lp=1});
     if(!(st==='stagger'&&tm>=.9-.001&&!lp&&!hits.length&&Q.clean(o)))no(d,'struck in its howl it is not dizzy for .9 s without a leap',[st,r2(tm),lp,hits]);
     [o]=begin(k,d);let j=0;run(8,()=>{if(o.omk===2&&o.tm<.06&&P.on&&!j){P.vy=-560;P.on=false;j++}return j&&o.omk!==3&&o.omn>0});if(hits.length||!j)no(d,'who jumps over a leap is hurt',[hits,j])}
   if(k==='bat'){let [o,,L]=begin(k,d),v=L[1];run(.8);hurtFoe(v,99999,'L');const dd=v.dead;run(6,()=>!busy(L));
     if(!dd||hits.length!==1||!L[0].dead&&L[0].omk)no(d,'struck in the ring a bat does not die, or the other does not go on alone',[dd,hits,L[0].omk]);
     [o]=begin(k,d,null,null,1);let four=0;run(6,()=>{if(o.omk===2&&o.tm<.1||o.omk===3)P.x+=270*DT;if(o.omk===4)four=1;return !o.omk});
     if(hits.length||!four||o.dead||!Q.clean(o))no(d,'who steps out of the line is hurt, or the bat is not a plain bat again',[hits,four,o.dead,o.s])}
   if(k==='harpy'){const [o]=begin(k,d);let c=null,wd=0;run(6,()=>{if(o.omL&&c===null){const M=o.omL.map(q=>[Math.min(q[0],q[1])-13,Math.max(q[0],q[1])+13]).sort((a,b)=>a[0]-b[0]);let best=1e9;
      for(let i=1;i<M.length;i++){const m=(M[i-1][1]+M[i][0])/2;if(Math.abs(m-P.x)<best){best=Math.abs(m-P.x);c=m;wd=M[i][0]-M[i-1][1]}}}
     if(c!==null)P.x+=clamp(c-P.x,-270*DT,270*DT);return !o.omk&&!live().length});
    if(hits.length||!(wd>=40))no(d,'who steps between two marks is hurt, or the gap is too narrow for him',[hits,r2(wd),c&&r2(c)])}}
  rec(k+': the right answer saves him ('+(k==='wolf'?'a blow in the howl: dizzy .9 s and no leap; a jump over a leap':k==='bat'?'a blow into the ring kills one, the rest goes on; a step out of the line and it misses':'a step between two marks: the gap leaves him 40 or more')+')',!bad.length,bad);
  /* 5. the guard holds, a parry turns it */
  bad=[];for(const d of [1,2,3]){let [o,,L]=begin(k,d,null,null,1),blk=0;
   run(9,()=>{K.f=1;const a=live()[0];P.f=(a?a.x:o.x)>=P.x?1:-1;if(o.hitd===3)blk=1;return !busy(L)&&!live().length});keys();run(.2);
   if(hits.length||(k==='wolf'&&!blk)||(k==='bat'&&!o.dead))no(d,'a guard that faces it does not hold',[hits,blk,o.dead,o.s]);
   [o,,L]=begin(k,d,null,null,1);let dz=0;
   run(9,()=>{const a=live().find(q=>q.omst===0&&Math.abs(q.omtx-P.x)<24);P.f=(a?a.x:o.x)>=P.x?1:-1;
    K.f=(k==='harpy'?!!a&&Math.hypot(a.x-P.x,a.y-(P.y-26))<52:o.omk===3&&Math.hypot(o.x-P.x,(k==='bat'?o.y+26:o.y)-P.y)<(k==='bat'?64:70))?1:0;if(o.s==='stagger')dz=Math.max(dz,o.tm);return !busy(L)&&!live().length&&(o.s!=='idle'||dz>0||o.dead)});keys();
   if(hits.length)no(d,'a parry does not save him',hits);
   if(k!=='bat'&&!(dz>=1.5-.001))no(d,'parried, it is not dizzy for 1.5 s',r2(dz));if(k==='bat'&&!o.dead)no(d,'parried, the bat is not gone',o.s)}
  rec(k+': a guard that faces it holds; a parry '+(k==='wolf'?'leaves it dizzy for 1.5 s or more':k==='bat'?'ends the bat (as its plain bite always did: a bat that meets the shield is gone)':'sends the feather back into her: dizzy for 1.5 s or more'),!bad.length,bad);
  /* 6. stunned, killed or frozen in every part: everything is put back */
  bad=[];for(const d of [1,2,3])for(const p of Q.parts)for(const m of ['stun','kill','ice']){god=1;const [o,,L]=begin(k,d);if(!toPart(o,p)){no(d,'part '+p+' never comes',[o.s,o.omk]);continue}run(.04);
   if(m==='stun'){stun(o,.6);run(.03);if(o.s!=='stagger'||!Q.clean(o)||o.dead)no(d,'stunned in part '+p+': not put back',[o.s,o.omk,o.oma,o.omf]);run(1.2);if(k==='wolf'&&!(o.on&&Math.abs(o.y-G)<1))no(d,'stunned in part '+p+': it does not stand on the floor again',[o.on,r2(o.y)])}
   else if(m==='kill'){kill(o);run(.1);if(!o.dead||o.inv||live().length)no(d,'killed in part '+p+': something is left',[o.dead,o.inv,live().length]);run(1.6);if(fea().length)no(d,'killed in part '+p+': her feathers stay',fea().length)}
   else{o.ch=3;const t=run(9,()=>!o.omk||o.dead);if(t<0||!(o.dead||Q.clean(o)))no(d,'frozen in part '+p+': it does not end cleanly',[o.s,o.omk])}
   if(k==='bat'&&L[1]&&!L[1].dead){const t=run(9,()=>!L[1].omk||L[1].dead);if(t<0||!(L[1].dead||Q.clean(L[1])))no(d,m+' in part '+p+': the other bat of the ring is stuck',[L[1].s,L[1].omk])}}
  god=0;rec(k+': stunned, killed or frozen (o.ch=3) in every part of it, everything is put back (no turned picture, nobody in the air, no feather without her, no bat waiting for a dead one)',!bad.length,bad.slice(0,8));
  /* 7. painting throws no dice and raises no error */
  {god=1;const r0=Math.random;let dice=0,n=0;const e0=window.__errs.length,[o]=begin(k,2);
   for(const p of Q.parts){if(o.omk!==p&&!toPart(o,p))break;for(let i=0;i<16;i++){step(DT);step(DT);T+=1/60;Math.random=function(){dice++;return r0()};try{draw()}finally{Math.random=r0}n++}}
   for(let i=0;i<40;i++){step(DT);step(DT);T+=1/60;Math.random=function(){dice++;return r0()};try{draw()}finally{Math.random=r0}n++}god=0;
   const src=String(OMB[k])+(OMF[k]?String(OMF[k]):'')+String(GXF[k])+(k==='wolf'?String(omWfSick)+String(gxWolHead):k==='harpy'?String(omHpMark)+String(MSK.omfea.dr):String(gxBatN));
   rec(k+': painting it '+n+' times throws no dice and raises no error',n>=60&&dice===0&&!/\b(rnd|Math\.random)\(/.test(src)&&window.__errs.length===e0,{n,dice,src:/\b(rnd|Math\.random)\(/.test(src),errs:window.__errs.slice(e0,e0+3)})}
  /* 8. four of the kind for 40 s, the hero walking up and down among them */
  bad=[];for(const d of [1,2,3]){land(d,null,650);god=1;const L=[380,470,820,930].map((x,i)=>{const o=mk(k,x,FLY[k]?G-90-20*i:G,{});o.hp=o.mh=1e5;o.omc=0;o.oz=0;enemies.push(o);return o});let tricks=0,mx=0;const e0=window.__errs.length;
   run(40,t=>{P.x=650+330*Math.sin(t*.5);for(const o of L){if(o.dead)continue;if(OMS[o.s]){if(!o.oz)tricks++;o.oz+=DT;mx=Math.max(mx,o.oz)}else o.oz=0}});god=0;
   const left=L.filter(o=>!o.dead&&!OMS[o.s]&&(o.inv||o.oma||o.omf));R[N[d]].four=[tricks,r2(mx),left.length];
   if(window.__errs.length>e0||mx>8.6||left.length||!tricks)no(d,'four at once',[tricks,r2(mx),left.length,window.__errs.slice(e0,e0+2)])}
  rec(k+': four of them for 40 s: no error, nobody stuck in a state, nobody left turned or in the air',!bad.length,bad)}
 /* the wolves that hear a howl are wild for 4 s: half a second of rest between their plain leaps */
 {land(2,null,400);god=1;const a=mk('wolf',250,G,{}),b=mk('wolf',180,G,{});a.omc=0;a.tm=.05;b.omc=99;b.tm=3;a.hp=a.mh=b.hp=b.mh=1e5;enemies.push(a,b);run(4,()=>a.omk===2);const w0=b.omwd;run(5,()=>!(b.omwd>0));god=0;
  rec('wolf: the other wolves within 320 are wild for 4 s after the howl, and calm again afterwards',w0>3.9&&w0<=4&&!(b.omwd>0),[w0,b.omwd])}
 rec('no page errors',!window.__errs.length,window.__errs.slice(0,3));
}catch(e){rec('test crashed',false,String(e&&e.stack||e).slice(0,500))}
finish()})();
