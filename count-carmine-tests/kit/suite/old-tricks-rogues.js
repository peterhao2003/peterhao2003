/* the older enemies' own tricks, key "rogues" (the owner, 2026-12-27: "some move reowrks for old enimies"; docs/game-notes.md, block om):
   the rogue's smoke, the bomber who kicks his pot, the archer's somersault shot. For each, on Normal, Hard and God: it comes (never on Easy, on the first
   island, on a mountain); the warning lasts as long as promised; who stands still is hurt once, for at most .8 of the plain blow; the right answer saves him;
   a guard holds and a parry turns it; stunned, killed or frozen in any part, everything is put back; painting throws no dice; four at once for 40 s. */
(function(){const out={steps:[],data:{}};const rec=(n,ok,info)=>out.steps.push({name:n,ok:!!ok,info:ok?undefined:info});
function finish(){out.errors=window.__errs;const p=document.createElement('pre');p.id='__t';p.textContent='B64['+btoa(unescape(encodeURIComponent(JSON.stringify(out))))+']';document.body.appendChild(p)}
try{window.__noCamp=1;const DT=1/120,r2=x=>Math.round(x*100)/100,N=['Easy','Normal','Hard','God'];
 const keys=()=>{for(const k in D)D[k]=0;for(const k in K)K[k]=0};
 const hero=x=>{P.bo={};stats();P.mh=P.hp=9000;P.st=P.ms=9000;P.stun=0;P.hurt=0;P.dash=0;P.x=x;P.y=G;P.on=true;P.vy=0;P.ivx=0;P.f=1;P.act=null;P.blk=0;KLV=0;KLJ=0;hst=0};
 const land=(d,th,x)=>{localStorage.clear();readSave(1);cleanSave();readRun(1);SAVE.dsel=d;DIFF=d;save();startPlay();cut=null;keys();setupStage(5,{s:5,kind:'normal',goal:'clear',th:th||'meadow',name:'Test',haz:'',chest:false,forge:false});
  cut=null;gs.ev=null;enemies=[];zones=[];eshots=[];chests=[];PL=[];hero(x||400);hits=[]};
 let hits=[];const HP0=hurtP;window.hurtP=function(a){if(a>0&&!(P.hurt>0))hits.push([r2(T),r2(a)]);return HP0.apply(this,arguments)};
 const run=(sec,each)=>{let t=0;while(t<sec-1e-9){P.hp=P.mh=9000;P.st=P.ms=9000;if(each&&each(t)===true)return t;step(DT);T+=DT;t+=DT}return -1};
 const foe=(t,x,ex)=>{const o=mk(t,x,G,ex||{});o.hp=o.mh=1e5;o.tm=.05;enemies.push(o);return o},other=x=>{const q=mk('goblin',x||1560,G,{s:'stagger',tm:999});q.hp=q.mh=1e5;enemies.push(q);return q};
 const swing=x=>{P.f=x>P.x?1:-1;P.act='L';P.did=1;P.aid=(P.aid||0)+1};
 const pot=()=>eshots.find(a=>a.kind==='ompot'),arrows=()=>eshots.filter(a=>a.kind==='arrow');
 const KIND={
  rogue:{hx:400,mk:()=>foe('rogue',230),parts:[1,2,3,4],dmg:EN.rogue.dmg*.8,clean:o=>!o.inv&&!o.omk&&!o.omp&&!o.oms,warn:d=>[.4,d>2?.32:.4]},
  bomber:{hx:700,mk:()=>{const o=foe('bomber',380,{on:true});o.omfa=2;return o},parts:[1,2,3,4,5],dmg:EN.bomber.dmg*.8,clean:o=>!o.inv&&!o.omk,warn:d=>[.6]},
  archer:{hx:400,mk:()=>foe('archer',490,{on:true}),parts:[1,2,3,4],dmg:8*.8,clean:o=>!o.inv&&!o.omk&&!o.oma,warn:d=>[.7]}};
 const begin=(k,d,th,pre)=>{land(d,th,KIND[k].hx);if(pre)pre();const o=KIND[k].mk();o.omc=0;const t=run(4,()=>o.omk===1);return [o,t]};
 const toPart=(o,p)=>run(7,()=>o.omk===p)>=0;

 for(const k of ['rogue','bomber','archer']){const Q=KIND[k],R={};let bad=[];const no=(d,w,x)=>{bad.push(N[d]+': '+w+(x===undefined?'':' '+JSON.stringify(x)))};
  /* 1. it comes; never on Easy, on the first island, on a mountain */
  for(const d of [1,2,3]){const [o,t]=begin(k,d);if(t<0)no(d,'it does not come',[o.s,o.omk])}
  {const [a,ta]=begin(k,0);const [b,tb]=begin(k,2,null,()=>{wv=1});const [c,tc]=begin(k,2,null,()=>{CUR.tall=true});if(ta>=0||tb>=0||tc>=0)no(0,'it comes on Easy / the first island / a mountain',[ta,tb,tc])}
  rec(k+': the trick comes from Normal on, and never on Easy, on the first island or on a mountain',!bad.length,bad);
  /* 2, 3. the warning, and a hero who stands still */
  bad=[];for(const d of [1,2,3]){const [o]=begin(k,d),t0=T;let tA=-1,tB=-1,shot=0;
   run(8,()=>{if(k==='rogue'){if(o.omk===2&&tA<0)tA=T;if(o.omk===3&&tB<0)tB=T}else{const a=k==='bomber'?pot():arrows()[0];if(a&&tA<0)tA=T;if(a)shot=1}
    return k==='rogue'?!o.omk:shot===1&&!pot()&&!arrows().length});run(.3);
   const W=Q.warn(d),w1=r2(tA-t0),w2=k==='rogue'&&hits.length?r2(hits[0][0]-tB):null;R[N[d]]={warn:[w1,w2],hits:hits.slice()};
   if(!(w1>=W[0]-.011))no(d,'the warning is too short',[w1,W[0]]);if(k==='rogue'&&!(w2>=W[1]-.011))no(d,'the second warning is too short',[w2,W[1]]);
   if(hits.length!==1||hits[0][1]>Q.dmg+.001)no(d,'who stands still is not hurt exactly once for at most '+r2(Q.dmg),hits)}
  rec(k+': the warning lasts as long as promised, and who stands still is hurt once, for at most '+r2(Q.dmg)+' (.8 of the plain blow)',!bad.length,bad);out.data[k]=R;
  /* 4. the right answer */
  bad=[];for(const d of [1,2,3]){
   if(k==='rogue'){let [o]=begin(k,d);run(5,()=>{if(o.s==='stagger')return true;if(o.omk===2&&Math.abs(o.x-P.x)<34)swing(o.x)});P.act=null;
     if(!(o.s==='stagger'&&o.tm>=1.4&&!o.inv&&!hits.length))no(d,'a blow at his footprints does not throw him out dizzy',[o.s,r2(o.tm),o.inv,hits]);
     [o]=begin(k,d);run(6,()=>{if(o.omk===3)P.x+=(P.x>o.x?1:-1)*(o.omt-o.tm<.16?700:270)*DT;return !o.omk});if(hits.length)no(d,'who dashes away from the stab is hurt',hits)}   /* he follows whoever only walks on */
   if(k==='bomber'){const [o]=begin(k,d),q=other(520);let back=0,seen=0;run(6,()=>{const a=pot();if(a){seen=1;if(a.back)back=1;else if(Math.abs(a.x-P.x)<46)swing(a.x)}return seen&&!a});P.act=null;
     if(!(back&&!hits.length&&q.mh-q.hp>=30&&q.s==='stagger'))no(d,'struck, the pot does not fly back and burst among them',[back,hits,Math.round(q.mh-q.hp),q.s])}
   if(k==='archer'){let [o]=begin(k,d);run(3,()=>{if(o.omk===2&&o.tm<.3){hurtFoe(o,5,'K');return true}});run(1.2);
     if(!(o.s==='stagger'||o.s==='idle')||hits.length||o.oma)no(d,'struck in the air he does not drop dizzy',[o.s,hits,o.oma]);
     [o]=begin(k,d);let sh=0;run(5,()=>{if(arrows().length)sh=1;if(sh)P.x=Math.max(40,P.x-270*DT);return sh&&!arrows().length});if(hits.length)no(d,'who steps on is hurt',hits)}}
  rec(k+': the right answer saves him ('+(k==='rogue'?'a blow at the footprints throws him out dizzy; a dash away from the stab':k==='bomber'?'the pot is struck back and bursts among them: 30 and dizzy':'struck in the air he drops dizzy; a step on and the arrows miss')+')',!bad.length,bad);
  /* 5. the guard holds, a parry turns it */
  bad=[];for(const d of [1,2,3]){let [o]=begin(k,d),seen=0,st='';
   run(8,()=>{K.f=1;P.f=o.x>P.x?1:-1;if(pot()||arrows().length)seen=1;if(o.omk===4&&k==='rogue')st='held';return k==='rogue'?!o.omk||o.s==='stagger':seen&&!pot()&&!arrows().length});keys();run(.2);
   if(hits.length||(k==='rogue'&&st!=='held'))no(d,'a guard that faces it does not hold',[hits,st,o.s]);
   [o]=begin(k,d);seen=0;let back=0;
   run(8,()=>{const a=k==='bomber'?pot():arrows()[0];if(a)seen=1;if(a&&a.back)back=1;P.f=o.x>P.x?1:-1;
    K.f=(k==='rogue'?o.omk===3&&o.tm<.1||o.omk===6:!!a&&!a.back&&Math.abs(a.x-P.x)<(k==='bomber'?30:60))?1:0;return k==='rogue'?!o.omk||o.s==='stagger':seen&&!pot()&&!arrows().length});keys();
   if(hits.length)no(d,'a parry does not save him',hits);
   if(k==='rogue'&&!(o.s==='stagger'&&o.tm>=1.5))no(d,'parried, he is not dizzy for 1.5 s',[o.s,r2(o.tm)]);if(k==='bomber'&&!back)no(d,'parried, the pot is not kicked back',back)}
  rec(k+': a guard that faces it holds; a parry '+(k==='rogue'?'leaves him dizzy for 1.5 s or more':k==='bomber'?'kicks the pot back':'breaks the arrow (an arrow has nobody to make dizzy)'),!bad.length,bad);
  /* 6. stunned, killed or frozen in every part: everything is put back */
  bad=[];for(const d of [1,2,3])for(const p of Q.parts)for(const m of ['stun','kill','ice']){const [o]=begin(k,d);if(!toPart(o,p)){no(d,'part '+p+' never comes');continue}run(.04);const pt=!!pot();
   if(m==='stun'){stun(o,.6);run(.03);if(o.s!=='stagger'||!Q.clean(o)||o.dead)no(d,'stunned in part '+p+': not put back',[o.s,o.omk,o.inv,o.oma]);
    if(k==='bomber'){if(p<3&&(o.omnb||pot()))no(d,'stunned before the kick: the pot is not back in his hands',[o.omnb,!!pot()]);
     if(p>=3&&p<5){let five=0,emp=0;run(9,()=>{if(o.omk===5)five=1;if(o.s==='wind'&&o.omnb)emp=1;return o.s==='wind'||o.dead});if(!five||emp||o.omnb)no(d,'stunned empty-handed in part '+p+': his old run begins without a new pot',[five,emp,o.omnb,o.s])}}}
   else if(m==='kill'){kill(o);run(.03);if(!o.dead||o.inv||(k==='bomber'&&p<3&&pot()))no(d,'killed in part '+p+': something is left',[o.dead,o.inv,!!pot()])}
   else{o.ch=3;const t=run(9,()=>!o.omk||o.dead);if(t<0||!(o.dead||Q.clean(o)))no(d,'frozen in part '+p+': it does not end cleanly',[o.s,o.omk,o.inv])}}
  rec(k+': stunned, killed or frozen (o.ch=3) in every part of it, everything is put back (no hidden body, no pot on the floor without him, no turned picture)',!bad.length,bad.slice(0,8));
  /* 7. painting throws no dice and raises no error */
  {const r0=Math.random;let dice=0,n=0;const e0=window.__errs.length,[o]=begin(k,2);
   for(const p of Q.parts){if(o.omk!==p&&!toPart(o,p))break;for(let i=0;i<16;i++){step(DT);step(DT);T+=1/60;Math.random=function(){dice++;return r0()};try{draw()}finally{Math.random=r0}n++}}
   const src=[OMV,OMB,OMF].map(t=>t[k]?String(t[k]):'').slice(1).join('')+String(GXF[k])+(k==='rogue'?String(omRgSmoke)+String(gxRogFlask)+String(gxRogGlint):k==='bomber'?String(omBmPot)+String(MSK.ompot.dr):'');
   rec(k+': painting it '+n+' times throws no dice and raises no error',n>=60&&dice===0&&!/\b(rnd|Math\.random)\(/.test(src)&&window.__errs.length===e0,{n,dice,src:/\b(rnd|Math\.random)\(/.test(src),errs:window.__errs.slice(e0,e0+3)})}
  /* 8. four of the kind for 40 s, the hero walking up and down among them */
  bad=[];for(const d of [1,2,3]){land(d,null,650);const L=(k==='bomber'?[170,260,1040,1130]:[380,470,820,930]).map(x=>{const o=foe(k,x,{on:true});o.omc=0;o.oz=0;return o});let tricks=0,mx=0;const e0=window.__errs.length;
   run(40,t=>{P.x=650+330*Math.sin(t*.5);   /* the hero walks up and down: a bomber only kicks at somebody who keeps away, an archer only jumps when somebody comes */
    for(const o of L){if(o.dead)continue;if(OMS[o.s]){if(!o.oz)tricks++;o.oz+=DT;mx=Math.max(mx,o.oz)}else o.oz=0}});
   const left=L.filter(o=>!o.dead&&!OMS[o.s]&&(o.inv||o.oma));R[N[d]].four=[tricks,r2(mx),left.length];
   if(window.__errs.length>e0||mx>8.6||left.length||!tricks)no(d,'four at once',[tricks,r2(mx),left.length,window.__errs.slice(e0,e0+2)])}
  rec(k+': four of them for 40 s: no error, nobody stuck in a state, nobody left hidden or turned',!bad.length,bad)}
 rec('no page errors',!window.__errs.length,window.__errs.slice(0,3));
}catch(e){rec('test crashed',false,String(e&&e.stack||e).slice(0,500))}
finish()})();
