(function(){
const out={steps:[],data:{}};const rec=(name,ok,info)=>out.steps.push({name,ok:!!ok,info:ok?undefined:info});
function finish(){out.errors=window.__errs;const p=document.createElement('pre');p.id='__t';p.textContent='B64['+btoa(unescape(encodeURIComponent(JSON.stringify(out))))+']';document.body.appendChild(p)}
try{
 if(typeof OQ_PW!=='undefined'){OQ_PW.hp=[1,1];OQ_PW.d=[1,1]}if(typeof DIFU!=='undefined')DIFU.fill(1);   /* DIFU: and without the raise of 2.9.1 for every enemy, 10 to 30 % by difficulty (enemy-health-up.js and ocean-strength.js check that one) */   /* at the strength these checks were written for: the bosses' health and damage are 5 and 3.5 times that since 2026-12-22 (God 6 and 4.5; ocean-strength.js) */
 window.__noCamp=1;const DT=1/120;
 const fresh=(d,pre)=>{localStorage.clear();readSave(1);cleanSave();readRun(1);SAVE.dsel=d||0;DIFF=d||0;if(pre)pre();cleanSave();save();startPlay();cut=null};
 const keys=()=>{for(const k in D)D[k]=0;for(const k in K)K[k]=0};
 const def=(s,goal,t,haz)=>({s,kind:'normal',goal:goal||'clear',th:t||'meadow',name:'Test',haz:haz||'',chest:false,forge:false});
 const stage=(s,goal,d,t,pre,haz)=>{fresh(d,pre);keys();setupStage(s,def(s,goal,t,haz));cut=null;gs.ev=null;enemies=[];zones=[];eshots=[];chests=[];P.x=400;P.y=G;P.on=true;P.vy=0;P.hp=P.mh;P.st=P.ms};
 /* ocean level L on difficulty d (2 Hard, 3 God); quiet:1 keeps the boss from attacking */
 const ocean=(L,d,pre,quiet)=>{fresh(d===undefined?2:d,pre);keys();setupStage(OQ_AT-1,oqDef(L));cut=null;P.x=400;P.y=G;P.on=true;P.vy=0;P.hp=P.mh;P.st=P.ms;if(quiet&&gs.oqB)gs.oqB.st.cd=1e9;return gs.oqB};
 const run=(sec,each)=>{let t=0;while(t<sec){if(each&&each(t)===true)break;step(DT);t+=DT}return t};
 const near=(a,b,e)=>Math.abs(a-b)<=(e===undefined?.011:e);
 /* shared by the crab's tests: the mid-journey hero, the slowest hero, forcing one attack */
 window.__oqOn=1;
 const MID={sk:{mig:3,end:2,vit:2},bo:{might:1},en:1};
 const hero=(w,d,quiet)=>{const b=ocean(1,d===undefined?2:d,()=>{SAVE.wf={1:1,2:1,3:1,4:1,5:1,6:1};SAVE.wl=[w]},quiet===undefined?1:quiet);P.w=w;Object.assign(P.sk,MID.sk);P.bo=Object.assign({},MID.bo);P.en={[w]:1};stats();P.crit=0;P.hp=P.mh;P.st=P.ms;return b};
 const slow=()=>{P.spd=97.1/wtSpd()};   /* the slowest hero of the frame's own fairness test: 97 px a second */
 const TC={snap:'w',slam:'w',nip:'w'};
 /* start attack k now, from where the crab stands (the pounce: from the top of the nearest pillar) */
 const force=(b,k,p2)=>{const st=b.st;if(p2&&st.ph<2){b.oqcO.hp=b.oqcO.mh*.5;st.ph=2;st.crk=0}st.cd=1e9;st.k=st.last=k;st.tc=TC[k]||(k==='toll'?'r':'s');st.f=P.x<st.x?-1:1;st.v2=0;st.stg=0;
  if(k==='pnc'){const p=gs.oqPil.slice().sort((m,n)=>Math.abs(m.x-st.x)-Math.abs(n.x-st.x))[0];st.x=p.x;st.y=G-OQC.pnc.up}
  oqcWind(b);return st.w};
 const KINDS=['snap','chg','bub','slam','spin','toll','pnc','nip'];const PICKED=['nip','chg','bub','slam','toll'],GONE=['snap','spin','pnc'];   /* 2.10.0: snap, spin and pounce are never picked any more, nip is the blue attack */
 /* ---- the crab's attacks: all there, all warned, how hard they hit, the quiet rule, the phases ---- */
 let b=hero(0,2,1);
 rec('registered over the placeholder: name, one target at 1,800 on Hard, limit 4:00, default pillars',b.nm==='Old Clapper, the Bell Crab'&&b.tg.length===1&&b.oqcO.mh===1800&&gs.oqT0===240&&gs.oqPil.map(p=>p.x).join()==='200,500,800',{nm:b.nm,mh:b.oqcO.mh});
 {const x0=b.st.x;let n=0;run(20,()=>{n+=gs.oqW.length});rec('st.cd=1e9 keeps it quiet: no warning, it stands still',n===0&&b.st.x===x0&&b.oqcO.x===x0&&b.st.s==='idle',{n,x:b.st.x})}
 b=hero(0,3,1);rec('God: 2,250 health (1.25 times, inside oqTgt)',b.oqcO.mh===2250,{mh:b.oqcO.mh});
 /* a live fight: the hero stands beside it and cannot die; which attacks come, and is each one warned */
 const live=(d,p2,sec,hy)=>{const b=hero(0,d,0),seen={},st=b.st;if(p2)b.oqcO.hp=b.oqcO.mh*.5;let unw=0,prev='',idleT=0,tollT=[],lastToll=-99,minAfter=99,t=0,hits={},maxW=0,first=99;
  for(const k of KINDS)hits[k]=0;
  run(sec,()=>{t+=DT;P.hp=P.mh;if(hy!==undefined){P.y=hy;P.vy=0}else{P.x=clamp(st.x-60,40,WW-40);P.y=G}
   if(st.s==='wind'&&prev!=='wind'){seen[st.k]=(seen[st.k]||0)+1;if(!gs.oqW.some(w=>!w.done))unw++;if(first>t)first=t}
   for(const w of gs.oqW)if(w.done&&!w.cnt){w.cnt=1;if(st.k==='toll'&&w.hide){tollT.push(t);lastToll=t}else minAfter=Math.min(minAfter,t-lastToll);if(w.res===1)hits[st.k]++}
   if(st.s==='idle'||st.s==='rest')idleT+=DT;maxW=Math.max(maxW,gs.oqW.filter(w=>!w.done).length);prev=st.s});
  let gap=99;for(let i=1;i<tollT.length;i++)gap=Math.min(gap,tollT[i]-tollT[i-1]);
  return{seen,unw,gap,minAfter,hits,n:Object.values(seen).reduce((a,c)=>a+c,0),ph:st.ph,first,idle:Math.round(idleT/sec*100)}};
 {const r=live(2,0,150);out.data.live1=r;
  rec('every attack starts with a live warning (oqWarn)',r.unw===0&&r.n>15,r);
  rec('one hide attack only, and never two close together: at least 15 s between two tolls, at least 1.5 s before the next attack lands after one',r.gap>=15&&r.minAfter>=1.5,{gap:r.gap,after:r.minAfter});
  rec('the first warning comes no sooner than 2 s after arrival',r.first>=2,{first:r.first})}
 {const r=live(2,1,150);out.data.live2=r;
  /* the seven kinds are counted over two fights: in one 150 s fight each kind comes about 5 times, and one of them stayed away in about 1 fight in 100 */
  const rb=live(2,1,150),seen2={};for(const k of KINDS)seen2[k]=(r.seen[k]||0)+(rb.seen[k]||0);
  rec('phase 2: the same five attacks come (nip, charge, bubbles, slam, toll; over two fights), never snap, spin or pounce',PICKED.every(k=>seen2[k]>0)&&GONE.every(k=>!seen2[k])&&r.ph===2&&rb.ph===2,seen2);
  /* attacks in 150 s: phase 1 34 or 35, phase 2 33 to 39 (36 on average: the pounce takes long), so phase 2 had one fewer in 7 fights in 100;
     at most 2 fewer fails 6 in 10,000. The smaller share of pauses is the steady part (47% against 58%) */
  rec('phase 2 is faster: it pauses for a smaller share of the time, and attacks about as often or more (at most 2 fewer in a 150 s fight)',r.idle<out.data.live1.idle-5&&r.n>=out.data.live1.n-2,{i1:out.data.live1.idle,i2:r.idle,n1:out.data.live1.n,n2:r.n});
  rec('phase 2: still warned, tolls still far apart',r.unw===0&&r.gap>=12&&r.minAfter>=1.5,{gap:r.gap,after:r.minAfter})}
 {const r=live(3,0,120);out.data.liveGod=r;rec('God: faster than Hard (shorter pauses), same rules',r.n/120>out.data.live1.n/150&&r.unw===0&&r.minAfter>=1.5,{n:r.n});
  /* phase 1's six kinds are counted over two fights, as phase 2's are: the Hard one (34 attacks) and this one (God, phase 1 too, about 31). In one fight
     a kind came only once in about 1 fight in 44 (simulated with oqcPick's own rule; it happened: the charge once); over both, about 6 in 100,000 */
  const s1=out.data.live1.seen,seen1={};for(const k of KINDS)seen1[k]=(s1[k]||0)+(r.seen[k]||0);
  rec('phase 1: five different attacks come (nip, charge, bubbles, slam, toll), each at least twice over two fights (Hard, then God), never snap, spin or pounce',PICKED.every(k=>seen1[k]>1)&&GONE.every(k=>!seen1[k]),seen1)}
 /* the upper water is a place to rest: above OQC.bub.top only the toll (phase 1) reaches */
 {const r=live(2,0,120,OQC.bub.top-2);out.data.high1=r.hits;rec('phase 1, hero resting in the upper water: only the toll and the leap-snap reach (2.10.0: the upper water is no longer a place to rest)',KINDS.every(k=>k==='toll'||k==='nip'||r.hits[k]===0)&&r.hits.toll>0&&r.hits.nip>0,r.hits)}
 {const r=live(2,1,120,OQC.bub.top-2);out.data.high2=r.hits;rec('phase 2, upper water: only the toll and the leap-snap reach',KINDS.every(k=>k==='toll'||k==='nip'||r.hits[k]===0)&&r.hits.nip>0,r.hits)}
 /* how hard each one hits a mid-journey hero who does nothing */
 for(const d of [2,3]){const loss={};let ok=true;
  for(const k of KINDS){const b=hero(0,d,1),st=b.st;P.x=st.x-50;P.y=G;const w=force(b,k,k==='pnc');if(k==='chg'||k==='spin')P.x=st.x-40;if(k==='bub')P.x=b.st.cols[Math.min(2,b.st.cols.length-1)];
   let res=-1;run(w.m+.1,()=>{if(k==='pnc'&&w.t>OQC.pnc.lock){P.x=500;P.y=G}if(w.done)res=w.res});if(w.done)res=w.res;
   loss[k]=Math.round((P.mh-P.hp)/P.mh*1000)/10;if(loss[k]>(k==='toll'?40:25)||loss[k]<10)ok=false}
  out.data['loss '+DIFN[d]]=loss;rec(DIFN[d]+': an ordinary attack takes at most 25% of a mid-journey hero\'s health, the toll at most 40%',ok,loss)}
 /* blue attacks: block and parry; a parried snap staggers it */
 for(const k of ['snap','slam','nip']){let b=hero(0,2,1),st=b.st;P.x=st.x-50;P.y=G;run(.3);let w=force(b,k);K.f=1;run(w.m+.05);const r1=w.res,hp1=P.hp;keys();
  b=hero(0,2,1);st=b.st;P.x=st.x-50;P.y=G;run(.3);w=force(b,k);run(w.m-.06);K.f=1;run(.12);const r2=w.res;keys();
  rec(k+' is blue: a block stops it (stamina only), a parry in time too',r1===3&&hp1===P.mh&&r2===2&&P.hp===P.mh,{r1,r2});
  if(k==='snap'||k==='nip'){rec('a parried '+k+': a parried snap staggers the crab: a longer opening',st.s!=='wind'&&st.stg>1,{s:st.s,stg:st.stg});let t=0;run(6,()=>{t+=DT;return st.s==='idle'});rec(k+': the opening after a parried snap lasts longer than the plain one',t>OQC.rest[0]+1,{t})}}
 /* red and purple ones cannot be blocked; the toll is the only one a pillar helps against */
 {const un={};for(const k of ['chg','bub','spin','toll','pnc']){const b=hero(0,2,1),st=b.st;P.x=st.x-45;P.y=G;run(.3);const w=force(b,k,k==='pnc');if(k==='bub')P.x=st.cols[Math.min(2,st.cols.length-1)];K.f=1;run(w.m+.05,()=>{if(k==='pnc')P.y=G});keys();un[k]=[P.hp<P.mh?1:0,w.hide?1:0,w.k]}
  rec('charge, bubbles, spin, toll and pounce cannot be blocked; only the toll is flagged hide',Object.keys(un).every(k=>un[k][0]===1&&un[k][1]===(k==='toll'?1:0)),un);
  rec('colours: red is the toll alone (the one a pillar helps against); charge, spin, pounce and bubbles are purple (swim out)',un.chg[2]==='s'&&un.spin[2]==='s'&&un.toll[2]==='r'&&un.pnc[2]==='s'&&un.bub[2]==='s',un)}
 {const b=hero(0,2,1),st=b.st;P.x=790;P.y=G;run(.3);const w=force(b,'toll');rec('the toll warns for at least OQ_HMIN and covers the whole level',w.m>=OQ_HMIN&&w.x<=0&&w.x+w.w>=WW&&w.y<=0,{m:w.m});
  press('h');run(.1);rel('h');run(w.m);rec('hidden behind a pillar the toll misses',w.res===4&&P.hp===P.mh,{res:w.res})}
 /* phase 2 */
 {const b=hero(0,2,1),st=b.st,o=b.oqcO;o.hp=o.mh*.5+1;run(.1);const p1=st.ph;hurtFoe(o,5,'L');run(.1);
  rec('phase 2 begins at half health, with a line on the banner',p1===1&&st.ph===2&&/bell cracks/.test(msg.t)&&st.crk>0,{ph:st.ph,m:msg.t});
  rec('no moment of safety for the crab at the change: it can be hit at once',hurtFoe(o,5,'L')!==false&&!o.inv,{})}
 /* the pounce: the circle follows the hero, then stands still OQC.pnc.lock before the landing */
 {const b=hero(0,2,1),st=b.st;P.x=400;P.y=G;run(.3);const w=force(b,'pnc',1);run(.4);P.x=460;run(.05);const f1=w.x;run(OQC.pnc.t-OQC.pnc.lock-.45+.05);const lx=w.x;P.x=620;run(.2);
  rec('pounce: its circle follows the hero and stops '+OQC.pnc.lock+' s before the landing',f1===460&&w.x===lx&&!w.done&&w.t<OQC.pnc.lock,{f1,lx,x:w.x,t:w.t});
  run(.9);rec('it lands where the circle stood and is dazed (a long opening); the hero who left is not hit',Math.abs(st.x-lx)<1&&st.s==='rest'&&st.rt>1.5&&P.hp===P.mh,{x:st.x,s:st.s,rt:st.rt})}
 /* the target follows the crab everywhere; its moves never leave the level */
 {const r=hero(0,2,0),st=r.st;let bad=0,lo=1e9,hi=-1e9,top=1e9;r.oqcO.hp=r.oqcO.mh*.5;run(120,()=>{P.hp=P.mh;P.x=clamp(st.x+Math.sin(T)*300,40,WW-40);if(Math.abs(r.oqcO.x-st.x)>12||Math.abs(r.oqcO.y-st.y)>12)bad++;lo=Math.min(lo,st.x);hi=Math.max(hi,st.x);top=Math.min(top,st.y)});
  rec('the target is where the crab is, always inside the level',bad<=1&&lo>=90&&hi<=WW-90&&top>=G-OQC.pnc.up-40,{bad,lo,hi,top})}
 sfx('oqc_no_such_sound');rec('an unknown oqc_ sound name is silent and harmless',true);
 out.data.oqErr=oqErr||undefined;rec('no error inside an oq hook',!oqErr,oqErr);
}catch(e){rec('threw',false,String(e&&e.stack||e))}
finish()})();
