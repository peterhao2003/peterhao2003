/* the trident in water (2026-12-21), the owner: "When the trident is in water the g skill and aerial smash will change. Inside the water the g not held will
   wrap all enemies in water in a bubble and slowly do damage. Atkins the bubble before it pops will do 45% more of your atk. The hold g will start by
   putting enemies in bubbles but then there will be a water tornado and blasting them up in the air and all the way to you. The aerial smash in the water
   will create a small tsunami doing 30% more damage and 70% larger wave then currently." Checked on a flooded island, beside the same on dry land: who gets a
   bubble (every foe in the water, however far; not one on a dry ledge, a flyer above, a totem); its slow hurt, without a hit-stop; a held foe neither moves
   nor strikes, and does again after; a guard is down until the pop; a blow of any kind and any weapon on a bubble deals 45% more, exactly, and only then; the
   bubble's end; G with nobody in the water is the hero's own bubble; the held move: the tornado blocks every blow, throws the foes up and sets them all
   down in front of the hero (behind him at a wall), hurt once and stunned; a mini boss is wrapped and hurt but not carried; a move cut short, a new island, a
   scene leave no bubble; the tsunami's size, damage and reach; a landing on a dry ledge; a sniper
   that was brought stays where it is set down; the words; the surface rising over the tsunami; in the sea nothing throws; every kind of enemy goes on
   after its bubble; and real keys on held enemies. */
(function(){const out={steps:[],data:{}};const rec=(n,ok,info)=>out.steps.push({name:n,ok:!!ok,info:ok?undefined:info});
function finish(){window.__noCamp=1;out.errors=window.__errs;const p=document.createElement('pre');p.id='__t';p.textContent='B64['+btoa(unescape(encodeURIComponent(JSON.stringify(out))))+']';document.body.appendChild(p)}
try{window.__noCamp=1;window.__noFast=1;window.requestAnimationFrame=()=>0;window.__srOn=1;const DT=1/60;
 const own=(n,f)=>{try{return f()}catch(e){rec(n,false,{err:String(e&&e.stack||e).slice(0,400)});return undefined}};
 const Z=typeof TRZ==='object'?TRZ:{l:3.2,d:4,i:.5,hit:.45,up:12,tf:.95,ht:130,n0:48,n1:126,z:1.7,tw:1.3};   /* its numbers (an older build has none: each check then fails on its own) */
 const isle=wet=>{setupStage(5,{s:5,kind:'normal',goal:'clear',th:wet?'lagoon':'meadow',name:'T',haz:wet?'flood':'',chest:false,forge:false});cut=null;enemies=[];gs.ev=null;eshots=[];zones=[];PL=[];fade=0};
 localStorage.clear();readSave(1);cleanSave();SAVE.wf={1:1,2:1,3:1,4:1,5:1,6:1,7:1};SAVE.wl=[6,0];SAVE.she='';save();readRun(1);startPlay();cut=null;SCN=null;goalStep=()=>{};
 const keys=()=>{for(const k in D)D[k]=0;for(const k in K)K[k]=0};
 let wetNow=null;const reset=(wet,o)=>{if(wet!==wetNow){isle(wet);wetNow=wet}keys();if(typeof trHome==='function')trHome();enemies=[];bolts=[];blasts=[];zones=[];pops=[];cracks=[];timers=[];knives=[];eshots=[];drops=[];pw=[];PL=[];fx=[];P.w=6;stats();P.hp=P.mh=5000;P.st=P.ms;P.x=700;P.y=G;P.on=true;P.vy=0;P.f=1;
  P.act='';P.sk0='';P.hk=0;P.gh=0;P.blk=0;P.dash=0;P.hurt=0;P.stun=0;P.e=0;P.did=0;P.dzk='';P.dg=2;P.cds=P.cds.map(()=>0);P.cdt=P.cdt.map(()=>0);P.acd=0;P.drop=0;P.hs=[];P.wtAir=99;P.crit=0;
  P.srX=null;P.srW=0;P.srQ=0;P.srChg=0;P.srGs=gs;P.cmb=0;P.hv=0;P.sv=0;P.lat=9;P.fst=0;hst=0;shake=0;Object.assign(P,o||{});if(wet!==(wtY()!==null))throw new Error('the flood did not take')};
 const foe=(t,x,y,o)=>{const e=mk(t,x,y===undefined?G:y,{tm:99});e.hp=e.mh=9000;e.s='idle';e.f=-1;e.rev=1;Object.assign(e,o||{});enemies.push(e);return e};
 const lost=o=>+(o.mh-o.hp).toFixed(3),near=(a,b,e)=>Math.abs(a-b)<(e||.01),mu=()=>P.mul,wet=1+TRW;
 const tk=n=>{for(let i=0;i<(n||1);i++){hst=0;step(DT)}},run=(s,f)=>{for(let t=0,i=0;t<s-1e-9;t+=DT,i++){tk(1);if(f&&f(i))return i}return -1};
 const tapG=()=>{D.g=.15;let i=0;while(!P.did&&i++<40)tk(1);return i};
 const inB=o=>!!(o.trZ);

 /* 1-4: who, the slow hurt, held, the guard */
 own('1',()=>{reset(true);PL=[mkPlat({x:900,y:G-120,w:160}),mkPlat({x:1240,y:G-30,w:140})];
  const a=foe('zombie',820),far=foe('zombie',Math.min(WW-60,2050)),left=foe('skeleton',90),low=foe('goblin',1310,G-30),led=foe('zombie',960,G-120),bat=foe('bat',700,G-170),tot=foe('totem',1000);led.on=true;low.on=true;
  tapG();const L={a,far,left,low,led,bat,tot},r={};for(const k in L)r[k]=inB(L[k]);
  rec('1. G tapped in water: every enemy in the water gets a bubble, near, far and behind (and on a ledge under water); not one on a dry ledge, a flyer above it or a totem; the hero gets none of his own',
   r.a&&r.far&&r.left&&r.low&&!r.led&&!r.bat&&!r.tot&&!(P.trA>0),{r,trA:P.trA,far:far.x})});
 own('2',()=>{reset(true);const L=[];for(let i=0;i<12;i++)L.push(foe('zombie',160+i*110));const b=foe('totem',1500);tapG();let hs=0,sk=0,n=0,l0=0;
  for(let t=0;t<Z.l+.2;t+=DT){hst=0;shake=0;const h0=lost(L[3]);step(DT);if(lost(L[3])>h0){n++;hs=Math.max(hs,hst);sk=Math.max(sk,shake)}}
  const want=Z.d*wet*mu()*n,all=L.map(lost);out.data.slow={n,each:Z.d*wet*mu(),all:all[0]};
  rec('2. it hurts each of them slowly: '+Z.d+' (25% more in water) every '+Z.i+' s, six times in its '+Z.l+' s, nothing after; no hit-stop and no shake from a dozen at once; a totem takes none',n===6&&all.every(d=>near(d,want))&&hs===0&&sk===0&&lost(b)===0,{n,want,all,hs,sk,b:lost(b)})});
 own('3',()=>{reset(true);const w=foe('goblin',748,G,{s:'wind',tm:.05}),d=foe('goblin',900,G,{duck:9}),wr=foe('wraith',820,G-34,{phz:1}),far=foe('zombie',1100,G,{tm:.1}),hp=P.hp;tapG();tk(20);
  const x0=[w.x,d.x,far.x],st=[w.s,w.trZ?1:0],y=G-w.y;hurtFoe(d,10,'L');const dk=lost(d);hurtFoe(wr,10,'L');const wk=lost(wr);run(1.5);const same=[w.x,d.x,far.x].every((x,i)=>x===x0[i]),safe=P.hp===hp;
  run(Z.l);const f0=far.x;run(1);const moved=Math.abs(far.x-f0)>10;
  rec('3. a held enemy floats a little, neither moves nor strikes (a blow it had begun is dropped), can be hit though it ducked or was see-through; and it walks again after the pop',
   same&&safe&&y>6&&y<20&&st[1]===1&&w.s!==undefined&&dk>0&&wk>0&&moved,{x0,same,safe,y,st,dk,wk,moved})});
 own('4',()=>{reset(true);const k=foe('knight',860);const g0=k.guard;tapG();const g1=k.guard;run(1.2);const d=lost(k),h=hurtFoe(k,10,'L');let back=-1;for(let t=0;t<4&&back<0;t+=DT){tk(1);if(k.guard)back=+(t).toFixed(2)}
  rec('4. a raised guard is down in the bubble (it is hurt, and a light attack lands) and up again when it pops',g0===1&&g1===0&&near(d,2*Z.d*wet*mu())&&h===true&&back>=0&&!k.trZ,{g0,g1,d,h,back})});

 /* 5-7: 45% */
 own('5',()=>{const R={};for(const w of [6,0,7])for(const k of ['L','H','A','Q','K','D','T','X']){reset(true,{w:6});const a=foe('zombie',860),b=foe('zombie',1000);tapG();P.w=w;stats();P.crit=0;b.trZ=null;const a0=lost(a),b0=lost(b);hurtFoe(a,20,k);hurtFoe(b,20,k);R[w+k]=+((lost(a)-a0)/(lost(b)-b0)).toFixed(4)}
  out.data.more=R;rec('5. any blow with any weapon on an enemy in a bubble deals exactly 45% more; indirect hurt (thorns, small shocks) does not',Object.keys(R).every(k=>near(R[k],k.endsWith('X')?1:1.45,.001)),R)});
 own('6',()=>{reset(true);const a=foe('zombie',860),b=foe('zombie',1000);tapG();const e=()=>{const x=lost(a);hurtFoe(a,10,'L');return lost(a)-x};const plain=e();stun(a,.5);const st=e();run(.6);const after=e(),held=inB(a);run(Z.l);const gone=e();
  rec('6. a stun on top still counts for its own time and no longer; after the pop the 45% is gone',near(st/plain,1.6,.001)&&near(after,plain)&&held&&near(plain/gone,1.45,.001),{plain,st,after,held,gone})});
 own('7',()=>{reset(true);const a=foe('zombie',860),b=foe('goblin',1000,G,{hp:1}),c=foe('zombie',1100,G,{hp:1,rev:0});tapG();const t0=[a,b,c].map(inB);const n0=pops.length;let popAt=-1;for(let t=0;t<4&&popAt<0;t+=DT){tk(1);if(!inB(a))popAt=t}const down=!inB(b)&&!inB(c);tk(30);
  rec('7. it pops after '+Z.l+' s and the enemy drops back to the floor; the bubble of one that falls goes with it',t0.every(Boolean)&&near(popAt,Z.l,.05)&&down&&a.y===G&&!(P.trZs||[]).length,{t0,popAt,down,y:a.y,left:(P.trZs||[]).length})});

 /* 8: nobody in the water */
 own('8',()=>{const go=(w,hold)=>{reset(w);PL=[mkPlat({x:900,y:G-120,w:160})];const led=foe('archer',960,G-120);led.on=true;foe('totem',1300);D.g=.15;if(hold){K.g=1;D.g=2}let i=0;while(!P.did&&i++<40)tk(1);const r={A:P.trA,sw:0,to:!!P.trTo};if(hold){run(.9);r.sw=+P.trSw.toFixed(2);r.to=!!P.trTo;K.g=0;run(.3);r.end=P.sk0}return r};
  const t=go(true),tl=go(false),h=go(true,1),hl=go(false,1);
  /* a bubble press in water, then a held G on land: nothing of the water's move is left */
  reset(true);foe('zombie',900);tapG();const w0=P.trWs===true;reset(false);foe('zombie',900);D.g=2;K.g=1;let i=0;while(!P.hk&&i++<60)tk(1);run(.4);const dry=P.trSw>0&&!P.trTo&&!pops.some(p=>p.t==='Water Tornado!');K.g=0;run(.4);
  rec('8. with no enemy in the water G is what it is on dry land: the bubble round the hero, and held, the burst',near(t.A,TRA,.03)&&near(tl.A,TRA,.03)&&h.sw>0&&h.sw===hl.sw&&!h.to&&h.end===''&&hl.end===''&&w0&&dry,{t,tl,h,hl,w0,dry})});

 /* 9-14: the tornado */
 const hold=(o,pre,c)=>{reset(true,o);const L=pre();D.g=2;K.g=1;let i=0;while(!P.hk&&i++<60)tk(1);if(c)run(c);return L};
 const letGo=L=>{const top=L.map(()=>1e9);K.g=0;let n=0;const l0=L.map(lost);while(P.sk0&&n++<200){tk(1);L.forEach((o,i)=>{top[i]=Math.min(top[i],o.y)})}return{n,top,l0}};
 own('9',()=>{let q=0;const L=hold({},()=>[foe('goblin',820),foe('knight',1000),foe('skeleton',420),foe('brute',1500),foe('zombie',Math.min(WW-60,2050)),foe('wolf',120)]),B0=L.every(inB),lab=pops.some(p=>p.t==='Water Tornado!');run(.6);
  const own0=!(P.trA>0)&&!(P.trSw>0),c1=P.trTo?P.trTo.c:-1,x0=L.map(o=>o.x);const hp=P.hp;hurtP(50);const blocked=P.hp===hp&&pops.some(p=>p.t==='Blocked');run(1);
  /* full by now: it let go by itself */
  const r=letGo(L),d=L.map((o,i)=>o.x-P.x),got=L.map((o,i)=>lost(o)-r.l0[i]),st=L.map(o=>o.s),want=TRBD*2*wet*mu(),up=r.top.map(y=>wtLv-y);tk(20);const d2=L.map(o=>o.x-P.x);out.data.tornado={d:d.map(Math.round),up:up.map(Math.round),got,want,c1};
  rec('9. G held: first the bubbles, then the tornado round the hero, which swells and blocks every blow (without his own bubble)',B0&&lab&&own0&&c1>.3&&c1<.8&&blocked,{B0,lab,own0,c1,blocked});
  rec('10. then it throws them high above the water and brings them all to the hero, from wherever they were, onto the floor in front of him',up.every(u=>u>80)&&d.every(x=>x>=Z.n0-1&&x<=Z.n1+1)&&L.every(o=>o.y>G-1)&&d2.every((x,i)=>near(x,d[i],1)),{up,d,d2,y:L.map(o=>o.y)});
  rec('11. there it bursts: each is hurt once ('+TRBD*2+' when full, 25% more in water, not the 45%) and stunned, the bubbles are gone and the hero can move',got.every(g=>near(g,want))&&st.every(s=>s==='stagger')&&!L.some(inB)&&P.sk0===''&&!P.trTo,{got,want,st,sk:P.sk0})});
 own('12',()=>{const L=hold({},()=>[foe('goblin',1200)]);K.g=0;tk(1);const f=P.trTo&&P.trTo.f;const l0=lost(L[0]);let n=0;while(P.sk0&&n++<200)tk(1);const got=lost(L[0])-l0;
  rec('12. let go at once it comes at once, with the least damage, '+Z.tf+' s in the air',f===0&&near(got,TRBD*wet*mu(),TRBD*.12)&&near(n*DT,Z.tf,.05),{f,got,n:n*DT,want:TRBD*wet*mu()})});
 own('13',()=>{const at=(x,f)=>{const L=hold({x,f},()=>[foe('goblin',700),foe('zombie',900),foe('skeleton',1100)]);const r=letGo(L);return L.map(o=>o.x-P.x)};const a=at(60,-1),b=at(WW-60,1);
  rec('13. with his face to a wall they come down behind him, inside the island',a.every(x=>x>=Z.n0-1&&x<=Z.n1+1)&&b.every(x=>-x>=Z.n0-1&&-x<=Z.n1+1),{a,b})});
 own('14',()=>{let m,s;hold({},()=>[m=foe('warlord',1150,G,{hp:90000,mh:90000,tm:9}),s=foe('goblin',900)]);const hv=inB(m)&&!(m.trZ&&m.trZ.h);const l0=lost(m);hurtFoe(m,20,'L');const more=lost(m)-l0;m.trZ&&(m.trZ.l=3);const x0=m.x,l1=lost(m);K.g=0;let n=0,ym=0;while(P.sk0&&n++<200){tk(1);ym=Math.max(ym,G-m.y)}const got=lost(m)-l1;
  rec('14. a mini boss gets a bubble and is hurt, 45% more too, but it is not held, thrown up or brought',hv&&near(more,20*wet*1.45*mu())&&got>=TRBD*wet*mu()&&ym<40&&Math.abs(m.x-x0)<150&&Math.abs(m.x-P.x)>200,{hv,more,got,ym,dx:m.x-x0})});
 own('15',()=>{const L=hold({},()=>[foe('goblin',1200),foe('zombie',1300)]);K.g=0;run(.45);const up=L.map(o=>G-o.y);P.sk0='';P.hk=0;tk(2);const free=!L.some(inB)&&!P.trTo;run(1.5);const y=L.map(o=>o.y);
  reset(true);const a=foe('goblin',900);tapG();const b0=inB(a);isle(true);tk(1);const b1=inB(a),n1=(P.trZs||[]).length;reset(true);const c=foe('goblin',900);tapG();cut={t:0,k:'x'};try{trDraw()}finally{cut=null}
  rec('15. a move cut short lets them fall back to the floor; a new island and a walk or scene leave no bubble',up.every(u=>u>40)&&free&&y.every(v=>v===G)&&b0&&!b1&&n1===0&&!inB(c),{up,free,y,b0,b1,n1,c:inB(c)})});
 own('16',()=>{let sn;hold({},()=>[sn=foe('sniper',1250,G,{ax:1250})]);letGo([sn]);run(2.2);const d=Math.abs(sn.x-P.x);
  reset(true,{w:7});const s2=foe('sniper',900,G,{ax:900});let d2=null;if(typeof srStick==='function'){P.srX={s:'fly',h:1,x:900,y:cy(s2),a:0,sd:1,vx:600,vy:0,on:false,t:0,dd:0,hit:[],o:null,f0:1,dx:0,dy:0,el:0};srStick(P.srX,s2);tk(5);D.q=.15;run(6);d2=Math.abs(s2.x-P.x)}   /* long enough for its stun in water (4 s) to end: it used to jump back to its old place then */
  rec('16. a sniper brought by the tornado, or pulled by Storm\'s Rage, stays where it was set down',d<=Z.n1+2&&d2!==null&&d2<150,{d,d2})});

 /* 17-19: the tsunami */
 const smash=(w,o,L)=>{reset(w,Object.assign({y:G-160,on:false},o||{}));const F=L.map(q=>foe(...q)),hold=F.map(e=>[e.x,e.y]);P.sk0='';D.r=.15;let i=0,t=null,hi=0;while(i++<240){tk(1);F.forEach((e,j)=>{e.x=hold[j][0];if(FLY[e.t])e.y=hold[j][1]});if(P.trTd&&P.trTd.length){const q=P.trTd[0];if(!t)t={z:q.z,x0:q.x0,x1:q.x1};if(typeof wtWave==='function'&&w&&!(q.f>0)&&Math.abs(q.x-q.x0)>90)hi=Math.max(hi,wtLv-wtWave(q.x))}else if(t)break}return{l:F.map(lost),t,hi}};
 own('17',()=>{const w=smash(true,{},[['zombie',960],['zombie',745],['bat',900,G-130],['zombie',1130]]),l=smash(false,{},[['zombie',960],['zombie',745],['bat',900,G-130],['zombie',1130]]),h=plungeHit();out.data.tsunami={w,l};
  rec('17. the Air Smash in water sends a tsunami: its wave is 70% larger (it reaches a flyer the wave on land passes under) and deals 30% more',w.t&&l.t&&near(w.t.z,1.7)&&near(w.l[0],TRTW*1.3*wet*mu())&&near(l.l[0],TRTW*mu())&&near(w.l[2],w.l[0])&&l.l[2]===0,{w,l});
  rec('18. it runs as far as before, and the smash\'s own landing blow is as before',near(Math.abs(w.t.x1-w.t.x0),TRTD)&&near(Math.abs(l.t.x1-l.t.x0),TRTD)&&w.l[3]===0&&l.l[3]===0&&near(l.l[1],(h.d+TRTW*1.6)*mu())&&near(w.l[1],(h.d+TRTW*1.3*1.6)*wet*mu()),{w,l,h});
  rec('19. the water\'s surface rises over it ('+(+w.hi).toFixed(0)+' px)',w.hi>18,{hi:w.hi})});
 own('20',()=>{reset(true,{y:G-280,on:false});PL=[mkPlat({x:640,y:G-120,w:260})];D.r=.15;let i=0,z=0;while(i++<240&&!z){tk(1);if(P.trTd&&P.trTd.length)z=P.trTd[0].z}rec('20. landing on a dry ledge it is the wave of dry land',z===1&&P.y<G-100,{z,y:P.y})});

 /* 21: words */
 own('21',()=>{const i=WP[6].info,n=t=>i.includes(t),h=document.getElementById('helptx').textContent;
  rec('21. the card and How to play tell of it, with the game\'s own numbers',n('bubble for '+Z.l+' seconds')&&n(Math.round(Z.hit*100)+'% more until it pops')&&n('wave '+Math.round((Z.z-1)*100)+'% larger that deals '+Math.round((Z.tw-1)*100)+'% more')&&/water tornado/.test(h)&&/45% more until it pops/.test(h)&&/tsunami/.test(h),{i:i.slice(-420)})});
 /* 22: real frames: the same moment drawn with and without the bubble, and with and without the tornado (well above the hero, where the bubble of dry land does not reach) */
 own('22',()=>{let ts=performance.now();last=ts;const fr=n=>{for(let i=0;i<(n||1);i++){ts+=1000/60;hst=0;frame(ts)}};
  reset(true);const a=foe('zombie',860);fr(5);D.g=2;K.g=1;let i=0;while(!P.trTo&&i++<90)fr();fr(40);
  const k=cv.width/W,get=(x0,y0,w,h)=>g.getImageData(Math.round((x0-cam)*k),Math.round((y0-camY)*k),Math.round(w*k),Math.round(h*k)).data;
  const B1=[a.x-40,G-80,80,80],T1=[P.x-70,G-214,140,64],F1=[P.x-300,G-214,140,64],seen=f=>{shake=0;hst=0;fx=[];rings=[];pops=[];a.hf=0;draw();const A=[B1,T1,F1].map(r=>get(...r)),back=f();draw();const C=[B1,T1,F1].map(r=>get(...r));back();return A.map((d,q)=>{let n=0;for(let z=0;z<d.length;z+=4)if(Math.abs(d[z]-C[q][z])+Math.abs(d[z+1]-C[q][z+1])+Math.abs(d[z+2]-C[q][z+2])>24)n++;return +(n*4/d.length).toFixed(3)})};
  const bub=seen(()=>{const z=a.trZ;a.trZ=null;return()=>{a.trZ=z}}),tor=seen(()=>{const q=P.trTo;P.trTo=null;return()=>{P.trTo=q}});out.data.px={bub,tor};
  rec('22. the bubble is drawn round its enemy and the tornado round the hero, high above the water, and nothing beside them',bub[0]>.3&&bub[1]<.02&&bub[2]<.02&&tor[1]>.3&&tor[2]<.02,{bub,tor})});
 /* 23: the sea */
 own('23',()=>{window.__oqOn=1;let r='';try{localStorage.clear();readSave(1);cleanSave();SAVE.wf={1:1,2:1,3:1,4:1,5:1,6:1,7:1};SAVE.wl=[6,0];save();readRun(1);startPlay();cut=null;SCN=null;setupStage(OQ_AT-1,oqDef(1));cut=null;P.w=6;stats();P.hp=P.mh=5000;let ts=performance.now();last=ts;const fr=n=>{for(let i=0;i<n;i++){ts+=1000/60;hst=0;frame(ts)}};
   const oq0=enemies.filter(o=>o.oq).length;fr(30);D.g=.15;fr(40);const w1=(P.trZs||[]).length;fr(220);P.cds=P.cds.map(()=>0);D.g=2;K.g=1;fr(100);K.g=0;fr(90);P.acd=0;P.y-=120;P.on=false;P.vy=0;D.r=.15;fr(150);r='sea foes '+oq0+', wrapped '+w1+', oqIn '+oqIn()+', left '+(P.trZs||[]).length+', sk '+P.sk0}finally{window.__oqOn=0}out.data.sea=r;
  rec('23. in the sea (the ocean quest, switched off) G tapped and held and the Air Smash throw no error and end',/sk $/.test(r)&&/oqIn true/.test(r),{r})});
 /* 24: every kind of enemy goes on after the pop: it walks, hops, flies or strikes (the harpy is caught in a dive that ends under the surface) */
 own('24',()=>{const bad=[],seen={};for(const t of Object.keys(EN)){if(t==='totem'||t==='oqt')continue;mode='play';reset(true,{hp:5e5,mh:5e5});const e=foe(t,t==='tgob'?900:t==='sniper'?1050:960,FLY[t]?G-34:G,Object.assign({hp:1e6,mh:1e6,rev:0,tm:.3},t==='harpy'?{s:'swoop',vx:-60,vy2:40,tm:.75,hitd:1}:null));cam=P.x-W/2;tapG();const got=inB(e);let n=0;while(inB(e)&&n++<400){P.hp=P.mh;tk(1)}const x0=e.x,s0=eshots.length;let far=0,act=false;for(let q=0;q<9*60&&!(act&&far>12)&&!e.dead;q++){P.hp=P.mh;P.stun=0;P.hurt=0;tk(1);far=Math.max(far,Math.abs(e.x-x0));act=act||e.s!=='idle'||eshots.length>s0}seen[t]=Math.round(far)+(act?'+':'');if(!got||!(far>12||act||e.dead))bad.push(t)}
  out.data.types=seen;rec('24. every kind of enemy goes on after its bubble: it walks, hops, flies, runs, shoots or strikes again',!bad.length&&Object.keys(seen).length>20,{bad,seen})});
 /* 25: real keys and real frames on held foes: the blow lands, and nothing shoves them late when the bubble pops */
 own('25',()=>{let ts=performance.now();last=ts;const fr=n=>{for(let i=0;i<(n||1);i++){ts+=1000/60;frame(ts)}},bad=[],all={};mode='play';for(const w of [6,0,7])for(const k of ['e','r','q']){reset(true);P.w=6;stats();const F=[foe('zombie',770),foe('goblin',800),foe('knight',835)];D.g=.15;let i=0;while(!P.did&&i++<60)fr();while(P.sk0&&i++<200)fr();P.w=w;stats();P.cds=P.cds.map(()=>0);let n=0;while(F[0].trZ&&F[0].trZ.l>1.4&&n++<400)fr();const h0=F.map(o=>o.hp);if(k==='r'){press('r');fr(3);rel('r')}else D[k]=.15;n=0;while(F.some(inB)&&n++<200)fr();const x1=F.map(o=>o.x);fr(3);const j=Math.max(...F.map((o,q)=>Math.abs(o.x-x1[q]))),d=Math.max(...F.map((o,q)=>h0[q]-o.hp));all[w+k]=[+j.toFixed(1),+d.toFixed(1)];if(!(j<14)||!(d>6))bad.push(w+k)}
  rec('25. real keys on held enemies: the blow lands and nothing shoves them late when the bubble pops',!bad.length,{bad,all})});
}catch(e){rec('the run',false,{err:String(e&&e.stack||e).slice(0,600)})}
finish()})();
