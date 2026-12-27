/* the older enemies' own tricks, key "swamp" (the owner, 2026-12-27: "some move reowrks for old enimies"; docs/game-notes.md, block om):
   the slime that is its own slingshot, the toad's tongue, the shaman who changes places. For each, on Normal, Hard and God: it comes (never on Easy, on the first
   island, on a mountain); the warning lasts as long as promised; who stands still is hurt once (the slime: once a pass, the passes .7 s apart or more; the shaman's trick
   strikes nobody), for at most .8 of the plain blow; the right answer saves him; a guard holds and a parry turns it; stunned, killed or frozen in any part,
   everything is put back; painting throws no dice; four at once for 40 s. */
(function(){const out={steps:[],data:{}};const rec=(n,ok,info)=>out.steps.push({name:n,ok:!!ok,info:ok?undefined:info});
function finish(){out.errors=window.__errs;const p=document.createElement('pre');p.id='__t';p.textContent='B64['+btoa(unescape(encodeURIComponent(JSON.stringify(out))))+']';document.body.appendChild(p)}
try{window.__noCamp=1;const DT=1/120,r2=x=>Math.round(x*100)/100,N=['Easy','Normal','Hard','God'];
 const keys=()=>{for(const k in D)D[k]=0;for(const k in K)K[k]=0};
 const hero=x=>{P.bo={};stats();P.mh=P.hp=9000;P.st=P.ms=9000;P.stun=0;P.hurt=0;P.dash=0;P.x=x;P.y=G;P.on=true;P.vy=0;P.ivx=0;P.f=1;P.act=null;P.blk=0;KLV=0;KLJ=0;hst=0};
 const land=(d,th,x)=>{localStorage.clear();readSave(1);cleanSave();readRun(1);SAVE.dsel=d;DIFF=d;save();startPlay();cut=null;keys();setupStage(5,{s:5,kind:'normal',goal:'clear',th:th||'meadow',name:'Test',haz:'',chest:false,forge:false});
  cut=null;gs.ev=null;enemies=[];zones=[];eshots=[];chests=[];PL=[];hero(x||400);hits=[]};
 let hits=[],refill=1;const HP0=hurtP;window.hurtP=function(a){if(a>0&&!(P.hurt>0))hits.push([r2(T),r2(a)]);return HP0.apply(this,arguments)};
 const run=(sec,each)=>{let t=0;while(t<sec-1e-9){P.hp=P.mh=9000;if(refill)P.st=P.ms=9000;if(each&&each(t)===true)return t;step(DT);T+=DT;t+=DT}return -1};
 const foe=(t,x,ex)=>{const o=mk(t,x,G,ex||{});o.hp=o.mh=1e5;o.tm=.05;enemies.push(o);return o},other=(x,t)=>{const q=mk(t||'goblin',x||1560,G,{s:'stagger',tm:999,on:true});q.hp=q.mh=1e5;enemies.push(q);return q};
 const swing=x=>{P.f=x>P.x?1:-1;P.act='L';P.did=1;P.aid=(P.aid||0)+1},jump=()=>{if(P.on)D.w=.1};
 const leaves=()=>eshots.filter(a=>a.kind==='omshl'),harm=()=>eshots.filter(a=>a.kind!=='omshl');
 let mate=null;
 const KIND={
  slime:{hx:600,mk:()=>foe('slime',400,{on:true}),parts:[1,2,3,4,5,6],dmg:EN.slime.dmg*.8,clean:o=>!o.inv&&!o.omk&&!o.omf&&!o.oma,warn:d=>[.55,d>2?.32:.4]},
  spitter:{hx:560,mk:()=>foe('spitter',420,{on:true}),parts:[1,2,3,4,5,6],dmg:8,clean:o=>!o.inv&&!o.omk&&!o.omtl,warn:d=>[.5]},
  shaman:{hx:560,mk:()=>{mate=foe('brute',800,{on:true});mate.tm=1.5;return foe('shaman',470,{on:true})},parts:[1,3],dmg:0,clean:o=>!o.inv&&!o.omk&&!o.ompq&&!o.omhq,warn:d=>[.6]}};
 const begin=(k,d,th,pre)=>{land(d,th,KIND[k].hx);if(pre)pre();const o=KIND[k].mk();o.omc=0;const t=run(4,()=>o.omk===1);return [o,t]};
 /* to part p of the trick: the slime's ball needs a blow in flight, the toad's ride a guard */
 const toPart=(k,o,p)=>{if(k==='slime'&&p===5){if(run(7,()=>o.omk===2)<0)return false;run(.1);hurtFoe(o,5,'L');return o.omk===5}
  if(k==='spitter'&&p===5){const t=run(7,()=>{K.f=1;P.f=o.x>P.x?1:-1;return o.omk===5});keys();return t>=0}
  return run(7,()=>o.omk===p)>=0};

 for(const k of ['slime','spitter','shaman']){const Q=KIND[k],R={};let bad=[];const no=(d,w,x)=>{bad.push(N[d]+': '+w+(x===undefined?'':' '+JSON.stringify(x)))};
  /* 1. it comes; never on Easy, on the first island, on a mountain */
  for(const d of [1,2,3]){const [o,t]=begin(k,d);if(t<0)no(d,'it does not come',[o.s,o.omk])}
  {const [a,ta]=begin(k,0);const [b,tb]=begin(k,2,null,()=>{wv=1});const [c,tc]=begin(k,2,null,()=>{CUR.tall=true});if(ta>=0||tb>=0||tc>=0)no(0,'it comes on Easy / the first island / a mountain',[ta,tb,tc])}
  rec(k+': the trick comes from Normal on, and never on Easy, on the first island or on a mountain',!bad.length,bad);
  /* 2, 3. the warning, and a hero who stands still */
  bad=[];for(const d of [1,2,3]){const [o]=begin(k,d),t0=T,W=Q.warn(d);let tA=-1,tB=-1,tC=-1,idle=-1,mx=0,sw=null;const ox=o.x;
   run(8,()=>{if(mate&&o.omk===1){mx=mate.x;mate.tm=Math.min(mate.tm,.2)}   /* the other one was just about to do something */
    if(o.omk!==1&&tA<0){tA=T;if(mate)sw=[o.x,mate.x]}if(o.omk===3&&tB<0)tB=T;if(o.omk===4&&tC<0)tC=T;if(k==='shaman'&&tA>=0&&idle<0&&mate.s!=='idle')idle=T-tA;return k==='shaman'?idle>=0||T-t0>4:!o.omk});
   const w1=r2(tA-t0);R[N[d]]={warn:[w1,k==='slime'?r2(tC-tB):null],hits:hits.slice()};
   if(!(w1>=W[0]-.011))no(d,'the warning is too short',[w1,W[0]]);
   if(k==='slime'){if(!(tC-tB>=W[1]-.011))no(d,'the warning before it comes back is too short',[r2(tC-tB),W[1]]);
    if(hits.length<1||hits.length>2||hits.some(h=>h[1]>Q.dmg+.001)||(hits.length===2&&hits[1][0]-hits[0][0]<.7))no(d,'who stands still is not hurt once a pass for at most '+r2(Q.dmg)+', .7 s apart',hits)}
   if(k==='spitter'&&(hits.length!==1||hits[0][1]>Q.dmg+.001))no(d,'who stands still is not hurt exactly once for at most '+Q.dmg,hits);
   if(k==='shaman'){const first=hits.length?hits[0][0]-tA:9;R[N[d]].other=[r2(idle),r2(first)];
    if(!(sw&&Math.abs(sw[1]-ox)<.01&&Math.abs(sw[0]-mx)<3))no(d,'they have not changed places',[sw,r2(ox),r2(mx)]);
    if(!(idle>=.45-.011)||first<.45)no(d,'the one who came strikes before .45 s are over',[r2(idle),r2(first)])}}
  rec(k+(k==='slime'?': the warning lasts .55 s (and .4 s, on God .32, before it comes back); who stands still is hurt once a pass, at most '+r2(Q.dmg)+' (.8 of its blow), the passes .7 s apart or more':
   k==='spitter'?': the warning lasts .5 s, and who stands still is hurt once, for at most 8 (.8 of its acid)':': the warning lasts .6 s; they change places, the trick itself hurts nobody, and the one who came waits .45 s or more'),!bad.length,bad);out.data[k]=R;
  /* 4. the right answer */
  bad=[];for(const d of [1,2,3]){
   if(k==='slime'){let [o]=begin(k,d);run(8,()=>{if((o.omk===2||o.omk===4)&&(P.x-o.x)*o.f>0&&(P.x-o.x)*o.f<120)jump();return !o.omk});if(hits.length)no(d,'who jumps is hurt',hits);
    [o]=begin(k,d);o.hp=o.mh=EN.slime.hp;const q=other(330);let five=0;run(6,()=>{if(o.omk===2&&Math.abs(o.x-P.x)<70&&!five){swing(o.x);hurtFoe(o,30,'L');five=o.omk===5?1:-1;P.act=null}return o.s==='stagger'||o.dead});
    if(!(five===1&&!o.dead&&o.s==='stagger'&&o.tm>=1.4&&!hits.length&&q.mh-q.hp>=13&&Q.clean(o)||five===1&&o.s==='stagger'&&!Q.clean(o)&&(run(.03),Q.clean(o))&&q.mh-q.hp>=13&&!hits.length))no(d,'batted with a real blow it does not fly into its friends and lie dizzy',[five,o.dead,o.s,r2(o.tm),hits,Math.round(q.mh-q.hp)])}
   if(k==='spitter'){let [o]=begin(k,d);run(5,()=>{if(o.omk===1&&o.tm<.16)jump();return !o.omk});if(hits.length)no(d,'who jumps over the line is hurt',hits);
    [o]=begin(k,d);run(5,()=>{if(o.omk===2&&P.act!=='L')swing(o.x);return o.s==='stagger'||!o.omk});P.act=null;if(!(o.s==='stagger'&&o.tm>=1.1&&!hits.length))no(d,'a blow at the tongue does not leave it dizzy',[o.s,r2(o.tm),hits])}
   if(k==='shaman'){const [o]=begin(k,d),mx=mate.x,ox=o.x;run(.3);hurtFoe(o,5,'L');const st=o.s,tm=o.tm;run(.05);const lv=leaves().length;run(1);
    if(!(st==='stagger'&&tm>=1.2&&Math.abs(mate.x-ox)>150&&Math.abs(o.x-ox)<3&&Q.clean(o)&&lv>=1&&!leaves().length))no(d,'struck while he spins, the spell does not break',[st,r2(tm),r2(mate.x-mx),r2(o.x-ox),lv,leaves().length])}}
  rec(k+': the right answer saves him ('+(k==='slime'?'a jump clears both passes; batted with a real blow it lives, flies into its friends for 14 and lies dizzy':k==='spitter'?'a jump clears the line; a blow at the tongue leaves it dizzy':'struck while he spins he is dizzy for 1.2 s, nobody has moved, the leaves fall and are gone')+')',!bad.length,bad);
  /* 5. the guard holds, a parry turns it (the shaman's trick strikes nobody: there is nothing to guard) */
  if(k!=='shaman'){bad=[];for(const d of [1,2,3]){let [o]=begin(k,d),five=0;const px=P.x;refill=0;P.st=P.ms=100;
    run(8,()=>{K.f=1;P.f=o.x>P.x?1:-1;if(o.omk===5)five=1;return !o.omk||o.s==='stagger'});keys();refill=1;
    if(hits.length||P.st<80||P.stun>0||Math.abs(P.x-px)>20)no(d,'a guard that faces it does not hold (with real stamina)',[hits,r2(P.st),r2(P.x-px)]);
    if(k==='spitter'&&!(five&&o.s==='stagger'&&o.tm>=1.3&&Math.abs(o.x-P.x)<60))no(d,'guarded, the toad is not pulled up to him and dizzy',[five,o.s,r2(o.tm),r2(o.x-P.x)]);
    [o]=begin(k,d);run(8,()=>{P.f=o.x>P.x?1:-1;K.f=(k==='slime'?o.omk===2&&Math.abs(o.x-P.x)<70:o.omk===1&&o.tm<.05||o.omk===2)?1:0;return !o.omk||o.s==='stagger'});keys();
    if(hits.length||!(o.s==='stagger'&&o.tm>=1.5))no(d,'parried, it is not dizzy for 1.5 s',[hits,o.s,r2(o.tm)])}
   rec(k+': a guard that faces it holds, with real stamina ('+(k==='slime'?'the slime flops down before the shield':'the tongue sticks, the toad is pulled up to him and is dizzy; his own feet do not move')+'); a parry leaves it dizzy for 1.5 s or more',!bad.length,bad)}
  /* 6. stunned, killed or frozen in every part: everything is put back */
  bad=[];for(const d of [1,2,3])for(const p of Q.parts)for(const m of ['stun','kill','ice']){const [o]=begin(k,d);if(!toPart(k,o,p)){no(d,'part '+p+' never comes',[o.s,o.omk]);continue}run(.04);const mx=mate?mate.x:0;
   if(m==='stun'){stun(o,.6);run(.03);if(o.s!=='stagger'||!Q.clean(o)||o.dead)no(d,'stunned in part '+p+': not put back',[o.s,o.omk,o.omf,o.oma,o.omtl])}
   else if(m==='kill'){kill(o);run(.03);if(!o.dead||o.inv||harm().length)no(d,'killed in part '+p+': something is left',[o.dead,o.inv,harm().length]);run(1);if(leaves().length)no(d,'killed in part '+p+': leaves stay',leaves().length)}
   else{o.ch=3;const t=run(9,()=>!o.omk||o.dead);run(.03);if(t<0||!(o.dead||Q.clean(o)))no(d,'frozen in part '+p+': it does not end cleanly',[o.s,o.omk,o.omf,o.omtl])}
   if(k==='slime'&&!o.dead){run(.4);if(run(2,()=>o.on&&Math.abs(o.y-G)<1)<0)no(d,m+' in part '+p+': it does not come down to the floor',[r2(o.y),o.on])}
   if(k==='shaman'&&p===1&&m!=='ice'&&Math.abs(mate.x-o.x)<150)no(d,m+' in part 1: the other one was moved all the same',r2(mate.x-o.x))}
  rec(k+': stunned, killed or frozen (o.ch=3) in every part of it, everything is put back',!bad.length,bad.slice(0,8));
  /* 7. painting throws no dice and raises no error */
  {const r0=Math.random;let dice=0,n=0;const e0=window.__errs.length,per=Math.ceil(66/Q.parts.length);
   for(const p of Q.parts){const [o]=begin(k,2);if(!toPart(k,o,p))break;for(let i=0;i<per;i++){step(DT);step(DT);T+=1/60;Math.random=function(){dice++;return r0()};try{draw()}finally{Math.random=r0}n++}}
   const src=[OMB,OMF].map(t=>t[k]?String(t[k]):'').join('')+String(GXF[k])+(k==='shaman'?String(omshLeaf)+String(omshWhirl)+String(omshCol)+String(MSK.omshl.dr):'');
   rec(k+': painting it '+n+' times throws no dice and raises no error',n>=60&&dice===0&&!/\b(rnd|Math\.random)\(/.test(src)&&window.__errs.length===e0,{n,dice,src:/\b(rnd|Math\.random)\(/.test(src),errs:window.__errs.slice(e0,e0+3)})}
  /* 8. four of the kind for 40 s, the hero walking up and down among them */
  bad=[];for(const d of [1,2,3]){land(d,null,650);const L=[380,470,820,930].map(x=>{const o=foe(k,x,{on:true});o.omc=0;o.oz=0;return o});if(k==='shaman'){other(150,'brute').s='idle';other(1150,'knight').s='idle'}let tricks=0,mx=0;const e0=window.__errs.length;
   run(40,t=>{P.x=650+330*Math.sin(t*.5);for(const o of L){if(o.dead)continue;if(OMS[o.s]){if(!o.oz)tricks++;o.oz+=DT;mx=Math.max(mx,o.oz)}else o.oz=0}});run(.05);
   const left=L.filter(o=>!o.dead&&!OMS[o.s]&&!Q.clean(o));R[N[d]].four=[tricks,r2(mx),left.length];
   if(window.__errs.length>e0||mx>8.6||left.length||!tricks)no(d,'four at once',[tricks,r2(mx),left.length,window.__errs.slice(e0,e0+2)])}
  rec(k+': four of them for 40 s: no error, nobody stuck in a state, nothing left over',!bad.length,bad)}
 rec('no page errors',!window.__errs.length,window.__errs.slice(0,3));
}catch(e){rec('test crashed',false,String(e&&e.stack||e).slice(0,500))}
finish()})();
