(function(){
const out={steps:[],data:{}};const rec=(name,ok,info)=>out.steps.push({name,ok:!!ok,info:ok?undefined:info});
function finish(){out.errors=window.__errs;const p=document.createElement('pre');p.id='__t';p.textContent='B64['+btoa(unescape(encodeURIComponent(JSON.stringify(out))))+']';document.body.appendChild(p)}
try{
 if(typeof OQ_PW!=='undefined'){OQ_PW.hp=[1,1];OQ_PW.d=[1,1]}if(typeof DIFU!=='undefined')DIFU.fill(1);   /* DIFU: and without the raise of 2.9.1 for every enemy, 10 to 30 % by difficulty (enemy-health-up.js and ocean-strength.js check that one) */   /* at the strength these checks were written for: the bosses' health and damage are 5 and 3.5 times that since 2026-12-22 (God 6 and 4.5; ocean-strength.js) */
 window.__noCamp=1;window.__oqOn=1;const DT=1/120;
 const fresh=(d,pre)=>{localStorage.clear();readSave(1);cleanSave();readRun(1);SAVE.dsel=d||0;DIFF=d||0;if(pre)pre();cleanSave();save();startPlay();cut=null};
 const keys=()=>{for(const k in D)D[k]=0;for(const k in K)K[k]=0};
 const def=(s,goal,t,haz)=>({s,kind:'normal',goal:goal||'clear',th:t||'meadow',name:'Test',haz:haz||'',chest:false,forge:false});
 const stage=(s,goal,d,t,pre,haz)=>{fresh(d,pre);keys();setupStage(s,def(s,goal,t,haz));cut=null;gs.ev=null;enemies=[];zones=[];eshots=[];chests=[];P.x=400;P.y=G;P.on=true;P.vy=0;P.hp=P.mh;P.st=P.ms};
 /* ocean level L on difficulty d (2 Hard, 3 God); quiet:1 keeps the boss from attacking */
 const ocean=(L,d,pre,quiet)=>{fresh(d===undefined?2:d,pre);keys();setupStage(OQ_AT-1,oqDef(L));cut=null;P.x=400;P.y=G;P.on=true;P.vy=0;P.hp=P.mh;P.st=P.ms;if(quiet&&gs.oqB)gs.oqB.st.cd=1e9;return gs.oqB};
 const run=(sec,each)=>{let t=0;while(t<sec){if(each&&each(t)===true)break;step(DT);t+=DT}return t};
 const near=(a,b,e)=>Math.abs(a-b)<=(e===undefined?.011:e);
 /* the serpent's own rules. Every attack is forced with st.nx and met by a hero who does one thing */
 const K0=OQS_K,MIDP=w=>{Object.assign(P.sk,{mig:3,end:2,vit:2});P.bo={might:1};P.en={[w||0]:1};stats();P.crit=0;P.hp=P.mh;P.st=P.ms};
 const slow=()=>{P.spd=97/wtSpd()};   /* the slowest hero of the quest: 97 px a second */
 const at=(x,y)=>{P.x=x;P.y=y;P.on=y>=G;P.vy=0};
 const force=(b,k)=>{const st=b.st;if(k==='st'&&st.ph<2){st.ph=2}st.s='cr';st.nx=k;st.cd=0};
 /* play attack k with the hero acting through each(t,w) from the moment the warning shows; returns what happened */
 const play=(k,d,each,o)=>{o=o||{};const b=ocean(2,d);MIDP();if(o.slow)slow();at(o.x||500,o.y===undefined?G:o.y);force(b,k);const st=b.st,hp0=P.hp,ws=[];let res=[],tW=-1,tO=-1,tE=-1,dO=0,vO=0,maxLoss=0,lh=P.hp,minSt=P.st;
  const t=run(16,t=>{for(const w of gs.oqW)if(!w.oqsSeen){w.oqsSeen=1;ws.push(w);const f=w.on;w.on=(q,r)=>{res.push(r);if(f)f(q,r)};if(tW<0)tW=t}
   if(tW<0){at(o.x||500,o.y===undefined?G:o.y)}else if(each&&tO<0)each(t-tW,ws[0],st);
   minSt=Math.min(minSt,P.st);if(P.hp<lh){maxLoss=Math.max(maxLoss,(lh-P.hp)/P.mh)}lh=P.hp;
   if(st.s==='ti'){if(tO<0){tO=t;keys()}if(st.t>2){dO=Math.hypot(st.hx-P.x,st.hy-(P.y-26));vO=Math.max(vO,st.v)}}
   if(tO>=0&&st.s!=='ti'){tE=t;return true}});
  keys();return{b,ws,res,tW,open:tE-tO,dO,vO,loss:(hp0-P.hp)/P.mh,maxLoss,st0:minSt}};
 /* ---- registration ---- */
 {const b=ocean(2,2);rec('the serpent is registered: its name, one target (the head), 2,100 health, 4:30, three pillars',b.nm==='The Sea Serpent'&&b.tg.length===1&&b.tg[0]===b.oqsHd&&b.oqsHd.mh===2100&&gs.oqT0===270&&gs.oqPil.length===3&&WW===1000&&enemies.filter(e=>e.oq).length===1,{nm:b.nm,n:b.tg.length});
  rec('the head is a big target that does not hurt by touch',b.oqsHd.oqr===26&&b.oqsHd.oqTch===0&&!b.oqsHd.inv,{});
  const g=ocean(2,3);rec('God: 2,625 health',g.oqsHd.mh===2625,{mh:g.oqsHd.mh});
  rec('an unknown sound name is silent and harmless',(()=>{try{sfx('oqs_no_such_sound',{x:1});return true}catch(e){return false}})(),{})}
 /* ---- quiet cruise: fast, the whole level, both layers, and the body never hurts ---- */
 {const b=ocean(2,2,null,1),st=b.st;MIDP();let minx=1e9,maxx=-1e9,miny=1e9,maxy=-1e9,lay=[0,0],vs=0,n=0,warn=0,loops=0;const hp0=P.hp;
  run(20,t=>{at(OQS_SX[10]||500,clamp(OQS_SY[10]+26,110,G));if(t>2){minx=Math.min(minx,st.hx);maxx=Math.max(maxx,st.hx);miny=Math.min(miny,st.hy);maxy=Math.max(maxy,st.hy);lay[st.lay]++;vs+=st.v;n++}if(st.lp>0)loops++;warn+=gs.oqW.length});
  rec('cruising it crosses the whole level, high and low, at about 340 px a second, with loops',minx<220&&maxx>780&&maxy-miny>120&&Math.abs(vs/n-K0.v[0])<25&&loops>0,{minx,maxx,miny,maxy,v:vs/n,loops});
  rec('it swims in front of the pillars and behind them',lay[0]>100&&lay[1]>100,lay);
  rec('with st.cd at 1e9 it never attacks; a hero who sits on its body for 20 s loses nothing',warn===0&&P.hp===hp0,{warn,hp:P.hp});
  at(st.hx,st.hy+26);run(.3,()=>{at(st.hx,clamp(st.hy+26,110,G))});rec('touching the head does not hurt either',P.hp===hp0,{})}
 /* ---- the body is as long at 60 steps a second as at 250 ---- */
 {const len=dt=>{const b=ocean(2,2,null,1),st=b.st;let t=0;while(t<6){step(dt);t+=dt}let L=Math.hypot(OQS_SX[0]-st.hx,OQS_SY[0]-st.hy);for(let i=1;i<OQS_N;i++)L+=Math.hypot(OQS_SX[i]-OQS_SX[i-1],OQS_SY[i]-OQS_SY[i-1]);return L};
  const a=len(1/60),c=len(1/250);rec('the body is as long at 60 steps a second as at 250 (about 39 x 12 px)',Math.abs(a-c)<14&&a>440&&a<490,{a,c})}
 /* ---- lunge ---- */
 for(const d of [2,3]){const N=DIFN[d];
  let r=play('lu',d);const w=r.ws[0];
  rec(N+' lunge: one purple lane, 76 high, through the hero, cannot be blocked, no hiding needed, '+K0.lu.t[0]+' s of warning',r.ws.length===1&&w.k==='s'&&w.unb&&!w.hide&&w.h===76&&!w.r&&near(w.m,K0.lu.t[0])&&w.x<500&&w.x+w.w>500,{k:w.k,m:w.m,x:w.x,w:w.w});
  rec(N+' lunge: a hero who stands in the lane loses at most 25%',r.res[0]===1&&r.loss>.1&&r.loss<=.25,{loss:r.loss,res:r.res});
  rec(N+' lunge: afterwards the head is winded for '+K0.open[0]+' s, at rest, in reach of the hero',near(r.open,K0.open[0],.05)&&r.dO<140&&r.vO<12,{open:r.open,dO:r.dO,vO:r.vO});
  r=play('lu',d,(t)=>{if(t>.5)press('w')},{slow:1});
  rec(N+' lunge: the slowest hero, on the sea floor, who starts to swim up half a second after the warning, is missed',r.res[0]===0&&r.loss===0,{res:r.res,loss:r.loss});
  r=play('lu',d,(t)=>{if(t>.5)press('s')},{slow:1,y:OQ_TOP+4});
  rec(N+' lunge: the slowest hero at the very top, who dives half a second after the warning, is missed',r.res[0]===0&&r.loss===0,{res:r.res,loss:r.loss});
  r=play('lu',d,(t)=>{press('f')});
  rec(N+' lunge: blocking does not help',r.res[0]===1,{res:r.res})}
 {const b=ocean(2,2);MIDP();b.st.hx=100;at(440,G);force(b,'lu');let bit=0;run(8,()=>{if(b.st.s!=='ti')at(440,G);if(b.st.s==='ti'){bit=b.st.bite;return true}});
  rec('lunge: with a pillar just behind the hero it bites into the pillar and stops there',bit===1&&Math.abs(Math.abs(b.st.hx-gs.oqPil.find(p=>Math.abs(p.x-b.st.hx)<60).x)-34)<2,{bit,hx:b.st.hx})}
 /* ---- coil ---- */
 for(const d of [2,3]){const N=DIFN[d];
  let r=play('co',d,null,{y:G-80});const w=r.ws[0];
  rec(N+' coil: one purple circle of 88 around the hero, cannot be blocked, no hiding needed, '+K0.co.t[0]+' s of warning',r.ws.length===1&&w.k==='s'&&w.unb&&!w.hide&&w.r===88&&near(w.m,K0.co.t[0])&&Math.abs(w.x-500)<2,{k:w.k,m:w.m,x:w.x});
  rec(N+' coil: a hero who stays inside loses at most 28%',r.res[0]===1&&r.loss>.1&&r.loss<=.28,{loss:r.loss});
  rec(N+' coil: then the opening, in reach',near(r.open,K0.open[0],.05)&&r.dO<150&&r.vO<12,{open:r.open,dO:r.dO});
  r=play('co',d,(t)=>{if(t>.6)press('d')},{slow:1});
  rec(N+' coil: the slowest hero who swims sideways from its very middle, 0.6 s after the warning, gets out; the body he swims through does not hurt',r.res[0]===0&&r.loss===0,{res:r.res,x:P.x})}
 /* ---- whip ---- */
 for(const d of [2,3]){const N=DIFN[d];
  let r=play('wh',d);const w=r.ws[0];
  rec(N+' whip: one blue circle of 70 at the hero, can be blocked, '+K0.wh.t[0]+' s of warning',r.ws.length===1&&w.k==='w'&&!w.unb&&!w.hide&&w.r===70&&near(w.m,K0.wh.t[0]),{k:w.k,m:w.m});
  rec(N+' whip: unblocked it takes at most 25%',r.res[0]===1&&r.loss>.05&&r.loss<=.25,{loss:r.loss});
  r=play('wh',d,(t)=>{press('f')});const stB=r.st0;
  rec(N+' whip: a block stops it (stamina only)',r.res[0]===3&&r.loss===0&&stB<P.ms,{res:r.res,loss:r.loss,st:stB});
  r=play('wh',d,(t,w)=>{if(w.t<.1)press('f')});
  rec(N+' whip: a parry stops it and staggers the serpent: the opening is '+K0.wh.stag+' s longer',r.res[0]===2&&r.loss===0&&near(r.open,K0.open[0]+K0.wh.stag,.05),{res:r.res,open:r.open});
  r=play('wh',d,(t)=>{if(t>.1)press('a')});
  rec(N+' whip: swimming out of the circle works too',r.res[0]===0&&r.loss===0,{res:r.res})}
 /* ---- spit ---- */
 for(const d of [2,3]){const N=DIFN[d];
  let r=play('sp',d);
  rec(N+' spit: three blue bolts, each with '+K0.sp.t+' s of warning at the place the hero is in, '+K0.sp.gap+' s apart',r.ws.length===3&&r.ws.every(w=>w.k==='w'&&!w.unb&&w.r===28&&near(w.m,K0.sp.t)&&Math.abs(w.x-500)<2),{n:r.ws.length});
  rec(N+' spit: no bolt takes more than 25%, and all three together at most 25% (the second after a hit protects)',r.maxLoss>.03&&r.maxLoss<=.25&&r.loss<=.25,{max:r.maxLoss,loss:r.loss});
  r=play('sp',d,()=>{press('f')});
  rec(N+' spit: blocking stops every bolt',r.res.length===3&&r.res.every(q=>q===3||q===2)&&r.loss===0,{res:r.res});
  r=play('sp',d,(t)=>{press('d')},{slow:1,x:300});out.data['spitSwim'+d]={x:P.x,hx:r.b.st.hx,hy:r.b.st.hy,rx:r.b.st.rx};
  rec(N+' spit: the slowest hero who keeps swimming is hit by at most one bolt',r.res.filter(q=>q===1).length<=1,{res:r.res});
  rec(N+' spit: then the opening, in reach',near(r.open,K0.open[0],.05)&&r.dO<160,{open:r.open,dO:r.dO})}
 /* ---- roar: the hide attack ---- */
 for(const d of [2,3]){const N=DIFN[d];
  let r=play('ro',d);const w=r.ws[0];
  rec(N+' roar: one red warning over the whole level, flagged hide, at least '+OQ_HMIN+' s ('+K0.ro.t+')',r.ws.length===1&&w.k==='r'&&w.unb&&w.hide&&w.w===WW&&w.m>=OQ_HMIN&&near(w.m,K0.ro.t),{m:w.m});
  rec(N+' roar: not dodged it takes at most 45%',r.res[0]===1&&r.loss>.25&&r.loss<=.45,{loss:r.loss});
  r=play('ro',d,()=>{press('f')});rec(N+' roar: blocking does not help',r.res[0]===1,{res:r.res});
  r=play('ro',d,(t)=>{if(P.oqHid)return;if(t<1.3)return;const p=gs.oqPil.slice().sort((m,n)=>Math.abs(m.x-P.x)-Math.abs(n.x-P.x))[0];keys();if(Math.abs(p.x-P.x)<OQ_HIDR-6)press('h');else press(p.x>P.x?'d':'a')},{slow:1,x:350});
  rec(N+' roar: the slowest hero, from the point farthest from every pillar, who waits 1.3 s (a heavy swing) and then swims to a pillar and hides, is missed',r.res[0]===4&&r.loss===0,{res:r.res,x:P.x,hid:P.oqHid});
  rec(N+' roar: then a shorter opening ('+(K0.open[0]*K0.ro.open).toFixed(2)+' s), the head comes to the hero',near(r.open,K0.open[0]*K0.ro.open,.05)&&r.dO<140,{open:r.open,dO:r.dO})}
 /* ---- storm (second phase) ---- */
 for(const d of [2,3]){const N=DIFN[d];
  let r=play('st',d);
  rec(N+' storm: nine purple circles of 38 along the body, none on the head, '+K0.st.t+' s of warning, no hiding needed',r.ws.length===9&&r.ws.every(w=>w.k==='s'&&w.unb&&!w.hide&&w.r===38&&near(w.m,K0.st.t))&&r.ws.every(w=>Math.hypot(w.x-r.b.st.hx,w.y-r.b.st.hy)>38),{n:r.ws.length});
  rec(N+' storm: a hero on the body loses at most 25%, once',r.res.filter(q=>q===1).length>=1&&r.loss>.1&&r.loss<=.25&&r.maxLoss<=.25,{loss:r.loss,res:r.res});
  r=play('st',d,(t)=>{if(t>.5)press('w')},{slow:1});
  rec(N+' storm: the slowest hero who swims up from the body half a second after the warning is missed',r.res.every(q=>q===0)&&r.loss===0,{res:r.res});
  rec(N+' storm: then the opening',near(r.open,K0.open[1],.05),{open:r.open})}
 /* ---- the order of attacks, the phases, and never two roars close together ---- */
 {const b=ocean(2,2),st=b.st;MIDP();const seq=[],ros=[];let last='',ph2=0,v2=0,n2=0,bolts=0;
  run(150,t=>{P.hp=P.mh;at(500,G);if(st.s==='at'&&st.atk!==last){last=st.atk;seq.push(st.atk);if(st.atk==='ro')ros.push(b.t)}if(st.s!=='at')last='';
   if(t>70&&!ph2){b.oqsHd.hp=b.oqsHd.mh*.5;ph2=seq.length}if(ph2&&st.s==='cr'&&st.t>.5&&st.lp<=0){v2+=st.v;n2++}});
  out.data.seq=seq.join(' ');
  rec('first phase: lunge, whip, spit, coil, roar, in that order, again and again',seq.slice(0,5).join()==='lu,wh,sp,co,ro'&&seq[5]==='lu',seq);
  rec('at half health the second phase begins: the storm joins the order',st.ph===2&&seq.slice(ph2).includes('st')&&!seq.slice(0,ph2).includes('st'),{ph2,seq});
  rec('second phase: it cruises faster (about 440 px a second)',n2>20&&Math.abs(v2/n2-K0.v[1])<40,{v:v2/n2,n2});
  rec('never two roars within '+K0.ro.gap+' s of each other',ros.length>=2&&ros.every((t,i)=>!i||t-ros[i-1]>=K0.ro.gap),ros);
  const b2=ocean(2,2);MIDP();b2.oqsHd.hp=b2.oqsHd.mh*.4;run(.1);force(b2,'sp');let n=0;run(8,()=>{P.hp=P.mh;for(const w of gs.oqW)if(!w.oqsSeen){w.oqsSeen=1;n++}return b2.st.s==='ti'});
  rec('second phase: four bolts, shorter warnings for lunge, coil and whip, none under what the tests above need',n===4&&K0.lu.t[1]<K0.lu.t[0]&&K0.lu.t[1]>=1.2&&K0.co.t[1]>=1.5&&K0.wh.t[1]>=OQ_WMIN,{n})}
 /* second phase, slowest hero, the two attacks that must be swum out of */
 {const ph2=(k,each,o)=>{const b=ocean(2,3);MIDP();slow();at(500,o&&o.y||G);b.oqsHd.hp=b.oqsHd.mh*.4;run(.05);force(b,k);let res=[],tW=-1;run(10,t=>{for(const w of gs.oqW)if(!w.oqsSeen){w.oqsSeen=1;const f=w.on;w.on=(q,r)=>{res.push(r);if(f)f(q,r)};if(tW<0)tW=t}if(tW<0)at(500,o&&o.y||G);else each(t-tW);return b.st.s==='ti'});keys();return res};
  let r=ph2('lu',t=>{if(t>.5)press('w')});rec('second phase, God: the slowest hero still swims up out of the lunge',r[0]===0,r);
  r=ph2('co',t=>{if(t>.5)press('d')});rec('second phase, God: the slowest hero still swims out of the coil',r[0]===0,r)}
 /* the worst case: the hero starts the longest heavy swing of the game on the very step the warning appears, and holds the way out all the time */
 {const hv=WP.map((w,i)=>[w.H.t,i]).filter(q=>q[1]<5&&q[1]!==3).sort((a,c)=>c[0]-a[0])[0],wi=hv[1];out.data.heaviest={w:wi,t:hv[0]};
  const sw=(k,key,p2,d)=>{const b=ocean(2,d,()=>{SAVE.wf[wi]=1;SAVE.wl=[wi]});MIDP(wi);P.w=wi;stats();slow();at(500,G);if(p2){b.oqsHd.hp=b.oqsHd.mh*.4;run(.05)}force(b,k);let res=[],tW=-1,act=0,tA=0;
   run(12,t=>{for(const w of gs.oqW)if(!w.oqsSeen){w.oqsSeen=1;const f=w.on;w.on=(q,r)=>{res.push(r);if(f)f(q,r)};if(tW<0){tW=t;P.st=P.ms;press('r')}}
    if(tW<0){at(500,G);P.st=P.ms}else{if(t-tW>.1)rel('r');press(key);if(P.act){act=1;tA=t-tW}}return b.st.s==='ti'});keys();return{res,act,tA}};
  for(const d of [2,3])for(const p2 of [0,1])for(const q of [['lu','w','lunge'],['co','d','coil'],['st','w','storm']]){if(q[0]==='st'&&!p2)continue;const r=sw(q[0],q[1],p2,d);
   rec(DIFN[d]+', phase '+(p2+1)+', '+q[2]+': the slowest hero who begins the longest heavy swing as the warning appears and holds the way out is missed (swing over after '+r.tA.toFixed(2)+' s)',r.act===1&&r.res.length>0&&r.res.every(x=>x===0),r)}}
 {const b=ocean(2,2);MIDP();at(500,G);force(b,'lu');let res=-1,hid=0;run(8,t=>{const w=gs.oqW[0];if(w&&!w.oqsSeen){w.oqsSeen=1;const f=w.on;w.on=(q,r)=>{res=r;hid=P.oqHid;if(f)f(q,r)}}if(!w&&res<0)at(500,G);else if(!P.oqHid&&res<0){keys();press('h')}return b.st.s==='ti'});keys();
  rec('lunge: it is purple, not red, because hiding does not save from it: a hero hidden in the lane is hurt',res===1&&hid===1,{res,hid})}
 /* ---- the hero's tools on the head ---- */
 const still=(d,pre)=>{const b=ocean(2,d||2,pre,1),st=b.st;MIDP();st.s='ti';st.op=1e9;st.hx=600;st.hy=G-60;st.rx=600;st.ry=G-60;st.v=0;run(.3);return b};
 {let b=still();at(555,G-34);P.f=1;let h=b.oqsHd.hp;press('e');run(.5);rel('e');rec('the sword hurts the head',b.oqsHd.hp<h,{});
  h=b.oqsHd.hp;P.cds[0]=0;P.st=P.ms;press('g');run(1.2);rel('g');rec('the sword\'s skill hurts the head',b.oqsHd.hp<h,{h,hp:b.oqsHd.hp});
  b=still();at(OQS_SX[12]-40,OQS_SY[12]+26);P.f=1;h=b.oqsHd.hp;press('e');run(.5);rel('e');rec('a swing at the body does nothing: only the head can be hurt',b.oqsHd.hp===h&&Math.abs(OQS_SX[12]-b.oqsHd.x)>100,{dx:OQS_SX[12]-b.oqsHd.x});
  b=still();b.oqsHd.bn=2;h=b.oqsHd.hp;run(1);rec('burn ticks on the head',b.oqsHd.hp<h,{});
  b=still();b.oqsHd.bl=3;b.oqsHd.bls=2;h=b.oqsHd.hp;run(1.5);out.data.bleed=h-b.oqsHd.hp;
  b=still(2,()=>{SAVE.shs.thr=2;SAVE.she='thr'});at(450,G-34);P.f=1;P.w=0;P.shcd=0;h=b.oqsHd.hp;throwShield();run(1.5);rec('the thrown shield hurts the head',b.oqsHd.hp<h,{h,hp:b.oqsHd.hp});
  b=still(2,()=>{SAVE.wf[3]=1;SAVE.wl=[3]});stats();P.w=3;at(300,G);P.f=-1;SG.aim=true;SG.pin=1;SG.px=b.oqsHd.x-cam;SG.py=b.oqsHd.y-camY;run(.1);SG.px=b.oqsHd.x-cam;SG.py=b.oqsHd.y-camY;h=b.oqsHd.hp;const f0=P.f,lk=P.lock;press('e');run(.6);rel('e');run(1.2);SG.aim=false;
  rec('mouse aim: the hero faces the pointer, nothing is locked, and an arrow shot at the pointer hurts the head',f0===1&&!lk&&b.oqsHd.hp<h,{f0,lk:!!lk,h,hp:b.oqsHd.hp})}
 /* ---- the sea race: no clock, the fight is the same ---- */
 {const b=ocean(2,2,()=>{SAVE.races=['fish'];SAVE.race='fish'});force(b,'ro');let w=null;run(6,()=>{w=w||gs.oqW[0];return !!w});rec('the sea race has no clock; the serpent attacks it all the same (the roar still warns '+K0.ro.t+' s)',gs.oqT===Infinity&&!!w&&w.hide&&near(w.m,K0.ro.t),{})}
 /* ---- the end ---- */
 {const b=ocean(2,2);MIDP();force(b,'ro');run(3,()=>gs.oqW.length>0);b.oqsHd.hp=1;hurtFoe(b.oqsHd,5,'X');run(.2);rec('when the head falls the fight is over at once: no warning is left, the level is cleared',b.oqsHd.dead&&gs.oqW.length===0&&cleared,{});
  const hp=P.hp;run(4);rec('nothing of the serpent hurts afterwards',P.hp===hp&&!oqErr,{})}
 out.data.oqErr=oqErr||undefined;rec('no error inside an oq hook',!oqErr,oqErr);
}catch(e){rec('threw',false,String(e&&e.stack||e))}
finish()})();
