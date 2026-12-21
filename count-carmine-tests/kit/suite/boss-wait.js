/* the wait between attacks, and the Count's Jump Smash in a row more often (the owner: "make the final boss use the mutiple ariel smash i mentioned more often
   and make it so that on eassy mode bosses at mini bosses have a 4 second wait period before atking. normal 3 sec. hard 2 and god 1.5 sec. if parried the
   timer starts when their unstunned").
   Whole fights as boss-all-moves.js plays them (the boss's health falls on a schedule, the hero has 5000 health and plays like a person). The attacks are read
   from the boss's states, never from the game's own clock of the wait: for the Count an attack is a run of steps in a state other than idle, recover, intro,
   trans, stagger; for a mini boss a run of steps in wind or run (a sidestep left out). A gap runs from the end of an attack, or from the end of the stun
   a parry gave him after it, to the start of the next. Only a parry's stun starts the wait again (the test knows a parry by foeHit returning 2);
   any other stagger (the axe's pull, Quake Slam's daze) leaves the clock running. rnd is not seeded; the thresholds of the smash checks were found over many fights (see the helper's report).
   main (before the wait) fails the gap checks, the parry checks and the smash check */
(function(){const out={steps:[],data:{}};const rec=(n,ok,info)=>out.steps.push({name:n,ok:!!ok,info:ok?undefined:info});
function finish(){out.errors=window.__errs;const p=document.createElement('pre');p.id='__t';p.textContent='B64['+btoa(unescape(encodeURIComponent(JSON.stringify(out))))+']';document.body.appendChild(p)}
try{window.__noCamp=1;window.__srOn=1;const DT=1/120,WAIT=[4,3,2,1.5],DN=['Easy','Normal','Hard','God'],EPS=.011;
 const fresh=()=>{localStorage.clear();readSave(1);cleanSave();readRun(1);SAVE.dsel=0;DIFF=0;save();startPlay();cut=null};
 const keys=()=>{for(const k in D)D[k]=0;for(const k in K)K[k]=0};
 const castle=d=>{fresh();keys();DIFF=d;SAVE.dsel=DIFF;setupStage(NS,routeOpts(NS)[0]);cut=null;enemies=[];zones=[];eshots=[];P.bo={};stats();P.mh=P.hp=5000;P.st=P.ms;P.stun=0;P.hurt=0;P.tgh=0;P.x=300;P.y=G;P.on=true;P.vy=0;P.f=1;B.s='idle';B.t=1;B.ph=1;B.guard=0;B.x=650;B.y=G-34;B.base=G-34};
 const REST={idle:1,recover:1,intro:1,trans:1,stagger:1,dying:1};
 const FH=foeHit;window.foeHit=function(o){const r=FH.apply(this,arguments);if(r===2)o.__pp=3;return r};   /* a parry: the stagger that begins within 3 steps is its stun */
 const pst=(o,was)=>{if(o.s==='stagger'&&was!=='stagger')o.__ps=o.__pp>0;if(o.__pp>0)o.__pp--;return o.s==='stagger'&&o.__ps};
 const BS=bossStart;let nm='';window.bossStart=function(a,dx){nm=a;return BS(a,dx)};
 /* one fight with the Count: the hero jumps never ('ground'), now and then ('mixed') or nearly all the time ('jumpy') */
 const fight=(style,FT,d)=>{castle(d);let t=0,next=0,act='stand',hold=0,cur=null,prev='idle',lost=0;const at=[];
  while(t<FT){
   if(t>=next){next=t+.3+Math.random()*.7;const r=Math.random(),ad=Math.abs(B.x-P.x);
    act=r<.4?(ad>110?'in':'stand'):r<.6?'out':r<.8?'stand':'block';
    const pj=style==='ground'?0:style==='mixed'?.4:.85;if(P.on&&Math.random()<pj){press('w');hold=2}}
   K.a=K.d=0;K.f=0;const dir=B.x>P.x?1:-1;
   if(act==='in')(dir>0?K.d=1:K.a=1);else if(act==='out')(dir>0?K.a=1:K.d=1);else if(act==='block'){P.f=dir;K.f=1}
   if(hold>0&&--hold===0)rel('w');
   if(style!=='ground'&&!P.on&&hold<=0&&Math.random()<(style==='jumpy'?.02:.004)){press('w');hold=2}
   P.mh=5000;P.hp=P.mh;P.st=P.ms;const tg=B.mh*(1-.97*t/FT);if(B.hp>tg){B.hp=tg;if(B.s!=='trans')check()}
   nm='';step(DT);T+=DT;t+=DT;
   if(mode!=='play'){lost++;mode='play'}
   const s=B.s,ps=pst(B,prev);
   if(!REST[s]){if(!cur||nm){cur={a:nm||(s==='wind'?'thrust':s),ph:B.ph,t0:t,t1:t,st:0};at.push(cur)}else cur.t1=t}
   else{if(ps&&at.length)at[at.length-1].st=t;cur=null}
   prev=s}
  keys();return{at,lost}};
 /* the gaps of a fight: from the end of an attack (or of the stun after it) to the start of the next */
 const gaps=at=>{const g=[];for(let i=1;i<at.length;i++){const p=at[i-1];g.push({g:+(at[i].t0-Math.max(p.t1,p.st||0)).toFixed(3),st:p.st?1:0,a:at[i].a,p:p.a})}return g};
 const med=l=>{const a=l.slice().sort((x,y)=>x-y);return a.length?a[Math.floor(a.length/2)]:0},mn=l=>l.length?Math.min(...l):0;
 /* ===== 1. the Count: no attack sooner than the wait after the one before, on each difficulty ===== */
 const firsts=[];
 for(let d=0;d<4;d++){const g=[];let n=0,lost=0;
  for(const st of ['mixed','mixed','jumpy']){const f=fight(st,60,d);n+=f.at.length;lost+=f.lost;if(f.at.length)firsts.push(f.at[0].t0);for(const x of gaps(f.at))g.push(x)}
  const l=g.map(x=>x.g),lo=mn(l),m=med(l),bad=g.filter(x=>x.g<WAIT[d]-EPS).slice(0,4),sg=g.filter(x=>x.st).map(x=>x.g);
  out.data['count'+d]={attacks:n,gaps:l.length,shortest:lo,median:m,afterStun:sg};
  rec(DN[d]+': the Count starts no attack sooner than '+WAIT[d]+' s after the one before, against a hero who jumps now and then and one who jumps nearly all the time ('+n+' attacks in 3 fights of 60 s, shortest gap '+lo.toFixed(2)+' s)',l.length>=12&&lo>=WAIT[d]-EPS&&!lost,{bad,n,lost});
  rec(DN[d]+': and he waits no longer than that when the hero is there: the median gap is '+m.toFixed(2)+' s, at most '+(WAIT[d]+.5)+' s',l.length>=12&&m<=WAIT[d]+.5,{m})}
 rec('the first attack of a fight does not wait: it starts within 2.5 s on every difficulty (latest '+Math.max(...firsts).toFixed(2)+' s)',firsts.length===12&&Math.max(...firsts)<2.5,{firsts});
 /* ===== 2. the mini bosses ===== */
 const ground=x=>{P.x=x;P.y=G;P.on=true;P.vy=0;P.jc=0;P.ivx=0};
 const miniIsle=(s,d)=>{fresh();keys();DIFF=d;SAVE.dsel=d;setupStage(s,routeOpts(s)[0]);cut=null;zones=[];eshots=[];P.bo={};stats();P.mh=5000;P.hp=P.mh;P.st=P.ms;P.stun=0;P.hurt=0;P.tgh=0;ground(400);P.f=1;const m=enemies.find(e=>e.mini);m.s='idle';m.tm=99;m.ng=0;return m};
 const MD=maDodge;window.maDodge=function(o){const r=MD(o);o.__hop=1;return r};
 const idOf=m=>{for(const k in MV)if(MV[k]===m.mv)return k;return''};
 /* one fight with a mini boss: hop = the hero's hops a second (0: he stays on the floor); he taps his guard as a blow is about to land, so some are parried */
 const mfight=(s,d,hop,FT)=>{const m=miniIsle(s,d);m.tm=1.2;let ft=0,pl='close',pt=0,tx=P.x,jt=0,lost=0,cur=null,prev='idle';P.mul*=.1;const at=[];
  while(ft<FT){P.mh=5000;P.hp=P.mh;P.st=P.ms;pt-=DT;
   if(pt<=0){const r=rnd();pl=r<.4?'close':r<.4+.6*.6?'away':'wander';pt=1.2+rnd()*1.6;
    if(pl==='away'){const sd=P.x<m.x?-1:1;tx=clamp(m.x+sd*(300+rnd()*220),40,WW-40)}else if(pl==='wander')tx=60+rnd()*(WW-120)}
   if(pl==='close')tx=m.x-(m.x>P.x?1:-1)*50;
   rel('a');rel('d');if(Math.abs(tx-P.x)>16)press(tx>P.x?'d':'a');
   if(pl==='close'&&Math.abs(m.x-P.x)<90){P.f=m.x>P.x?1:-1;if(rnd()<DT*3)press('e');else rel('e')}else rel('e');
   if(m.s==='wind'&&m.tm<.1&&Math.abs(m.x-P.x)<200){P.f=m.x>P.x?1:-1;press('f')}else rel('f');
   if(jt>0){jt-=DT;if(jt<=0)rel('w')}else if(hop&&P.on&&rnd()<DT*hop){press('w');jt=.1}else if(hop&&!P.on&&rnd()<DT*hop/2){press('w');jt=.1}
   const tgt=m.mh*(1-.97*ft/FT);if(m.hp>tgt)m.hp=tgt;m.hp=Math.max(m.hp,m.mh*.02);miniPhase(m);
   for(const e of enemies)if(e.sm===m&&!e.dead){e.age=(e.age||0)+DT;if(e.age>8){e.rev=1;e.hp=0;kill(e)}}
   step(DT);ft+=DT;
   if(mode!=='play'||m.dead){lost=1;break}
   const st=m.s,ps=pst(m,prev);if(st!=='run')m.__hop=0;const inA=st==='wind'||(st==='run'&&!m.__hop);
   if(inA){if(!cur||(prev==='rec'&&st==='wind')){cur={a:idOf(m),ph:m.ph,t0:ft,t1:ft,st:0};at.push(cur)}else cur.t1=ft}
   else{if(ps&&at.length)at[at.length-1].st=ft;if(st!=='rec'||!cur)cur=null;else cur=cur}
   if(!inA&&st==='rec')cur=null;
   prev=st}
  keys();return{t:m.t,at,lost}};
 for(let d=0;d<4;d++){const per={},bad=[];let lo=99,few=0,lost=0,stn=0;
  for(const s of [4,8,12,15,18,21]){let t='',g=[],n=0;
   for(const hop of [0,3]){const f=mfight(s,d,hop,30);t=f.t;n+=f.at.length;lost+=f.lost;for(const x of gaps(f.at)){g.push(x.g);if(x.st)stn++;if(x.g<WAIT[d]-EPS&&bad.length<4)bad.push([t,x])}}
   per[t]={attacks:n,shortest:mn(g),median:med(g)};lo=Math.min(lo,mn(g));if(g.length<5)few++}
  out.data['minis'+d]=per;
  rec(DN[d]+': none of the six mini bosses starts an attack sooner than '+WAIT[d]+' s after the one before, against a hero on the floor and one who hops (2 fights of 30 s each, shortest gap '+lo.toFixed(2)+' s, '+stn+' of the gaps after the stun of a parry)',!few&&lo>=WAIT[d]-EPS&&!lost,{bad,per,lost})}
 /* ===== 3. parried: the wait counts from the end of the stun ===== */
 for(const d of [0,2]){castle(d);B.x=400;P.x=310;P.f=1;B.combo=0;B.last='thrust';wind();
  let t=0,tS=-1,tE=-1,tA=-1,was='';
  while(t<14&&tA<0){P.mh=5000;P.hp=P.mh;P.st=P.ms;if(tS<0&&B.s==='wind'&&B.t<=.05)press('f');else rel('f');
   step(DT);T+=DT;t+=DT;const s=B.s;
   if(s==='stagger'&&tS<0)tS=t;if(tS>=0&&tE<0&&s!=='stagger')tE=t;if(tE>=0&&!REST[s])tA=t;was=s}
  keys();out.data['parryCount'+d]={stunFrom:tS,stunTo:tE,next:tA};
  rec(DN[d]+': the Count\'s thrust is parried and he is stunned for '+(tE-tS).toFixed(2)+' s; his next attack starts '+(tA-tE).toFixed(2)+' s after the stun ends: the wait of '+WAIT[d]+' s counts from there',tS>0&&tE-tS>1&&tA>0&&tA-tE>=WAIT[d]-EPS&&tA-tE<=WAIT[d]+1,{tS,tE,tA})}
 for(const d of [1,3]){const m=miniIsle(4,d);ground(400);m.x=470;m.f=-1;P.f=1;maStart(m,'cleave');
  let t=0,tS=-1,tE=-1,tA=-1;
  while(t<14&&tA<0){P.mh=5000;P.hp=P.mh;P.st=P.ms;if(tS<0&&m.s==='wind'&&m.tm<=.05)press('f');else rel('f');
   step(DT);t+=DT;const s=m.s;if(s!=='run')m.__hop=0;
   if(s==='stagger'&&tS<0)tS=t;if(tS>=0&&tE<0&&s!=='stagger')tE=t;if(tE>=0&&(s==='wind'||s==='run'&&!m.__hop))tA=t}
  keys();out.data['parryMini'+d]={stunFrom:tS,stunTo:tE,next:tA};
  rec(DN[d]+': the Warlord\'s cleave is parried and he is stunned for '+(tE-tS).toFixed(2)+' s; his next attack starts '+(tA-tE).toFixed(2)+' s after the stun ends: the wait of '+WAIT[d]+' s counts from there',tS>0&&tE-tS>1&&tA>0&&tA-tE>=WAIT[d]-EPS&&tA-tE<=WAIT[d]+1.5,{tS,tE,tA})}
 /* ===== 3b. the other ways an attack starts obey the wait, and any stun restarts it ===== */
 /* the Count's quick thrust for a heavy blow that missed him (caIdleAct): on Easy, from the end of a thrust on, the hero is said to have just missed (wh) on every step */
 {castle(0);B.x=400;P.x=310;P.f=1;B.combo=0;B.last='thrust';wind();let t=0,tE=-1,tA=-1;
  while(t<12&&tA<0){P.mh=5000;P.hp=P.mh;P.st=P.ms;if(tE>=0&&B.s==='idle'){const c=caTr();c.wh=.45;c.wcd=0;B.hf=0}
   step(DT);T+=DT;t+=DT;if(tE<0&&REST[B.s])tE=t;else if(tE>=0&&!REST[B.s])tA=t}
  out.data.quickThrust={end:tE,next:tA};
  rec('Easy: his quick thrust for a heavy blow that missed him waits too: asked for on every step, it starts '+(tA-tE).toFixed(2)+' s after his last attack ended (the wait is 4 s; before it came at once)',tE>0&&tA>0&&tA-tE>=4-EPS&&tA-tE<=4.5,{tE,tA})}
 /* a daze that is no parry (Quake Slam's) in the middle of a wait, on the Count and on a mini boss: the wait is not started again and not made longer */
 {castle(1);B.x=400;P.x=310;P.f=1;B.combo=0;B.last='thrust';wind();let t=0,tE=-1,tQ=-1,tS=-1,tA=-1;
  while(t<14&&tA<0){P.mh=5000;P.hp=P.mh;P.st=P.ms;if(tE>=0&&tQ<0&&t>tE+.5&&(B.s==='idle'||B.s==='recover')){tQ=t;quakeDaze(B,1)}
   step(DT);T+=DT;t+=DT;if(tE<0&&REST[B.s])tE=t;if(tQ>=0&&tS<0&&B.s!=='stagger')tS=t;if(tS>=0&&!REST[B.s])tA=t}
  out.data.dazeCount={end:tE,dazed:tQ,dazeEnd:tS,next:tA};
  rec('Normal: the Count is dazed 0.5 s after an attack (not by a parry) for '+(tS-tQ).toFixed(2)+' s; his next attack still starts '+(tA-tE).toFixed(2)+' s after the attack before ended: the daze does not make the wait of 3 s longer',tQ>0&&tS-tQ>1&&tA>0&&tA-tE>=3-EPS&&tA-tE<=3.3,{tE,tQ,tS,tA})}
 const inMove=m=>{if(m.s!=='run')m.__hop=0;return m.s==='wind'||m.s==='run'&&!m.__hop};
 {const m=miniIsle(4,2);ground(330);m.x=420;m.f=-1;maStart(m,'cleave');let t=0,tE=-1,tQ=-1,tS=-1,tA=-1,go=0;
  while(t<14&&tA<0){P.mh=5000;P.hp=P.mh;P.st=P.ms;if(tE>=0&&tQ<0&&t>tE+.3&&(m.s==='idle'||m.s==='rec')){tQ=t;quakeDaze(m,1)}
   step(DT);t+=DT;const a=inMove(m);if(a&&tE<0)go=1;if(go&&tE<0&&!a)tE=t;if(tQ>=0&&tS<0&&m.s!=='stagger')tS=t;if(tS>=0&&a)tA=t}
  out.data.dazeMini={end:tE,dazed:tQ,dazeEnd:tS,next:tA};
  rec('Hard: the Warlord is dazed 0.3 s after an attack (not by a parry) for '+(tS-tQ).toFixed(2)+' s; his next attack still starts '+(tA-tE).toFixed(2)+' s after the attack before ended: the daze does not make the wait of 2 s longer',tQ>0&&tS-tQ>.9&&tA>0&&tA-tE>=2-EPS&&tA-tE<=2.6,{tE,tQ,tS,tA})}
 /* a stun the hero can repeat: Storm's Rage thrown into a slight mini boss and called back every time it has recharged (the pull staggers him).
    He must go on attacking, about as often as against the same hero who does not throw */
 {const axe=(s,d,thr)=>{localStorage.clear();readSave(1);cleanSave();SAVE.wf={1:1,2:1,3:1,4:1,5:1,6:1,7:1};SAVE.wl=[7,2];SAVE.she='';save();readRun(1);startPlay();cut=null;SCN=null;keys();
    DIFF=d;SAVE.dsel=d;setupStage(s,routeOpts(s)[0]);cut=null;zones=[];eshots=[];P.bo={};P.w=7;stats();P.srX=null;P.srW=0;P.srQ=0;P.srGs=gs;ground(300);P.f=1;
    const m=enemies.find(e=>e.mini);enemies=[m];m.s='idle';m.tm=1.2;m.ng=0;m.hp=m.mh=99999;
    let t=0,n=0,was=false,stg=0,pulls=0,prev='';
    while(t<40){P.mh=5000;P.hp=P.mh;P.st=P.ms;P.hurt=0;P.stun=0;m.hp=m.mh;
     const ad=Math.abs(m.x-P.x),dir=m.x>P.x?1:-1;rel('a');rel('d');if(ad>300)press(dir>0?'d':'a');else if(ad<180&&P.x>60&&P.x<WW-60)press(dir>0?'a':'d');else P.f=dir;
     if(thr){const x=P.srX;if(!x){if(srQok()&&ad<380){P.f=dir;D.q=.15}}else if(x.s==='stuck'&&x.o===m){D.q=.15;pulls++}else if(x.s==='floor'||x.s==='stuck')D.q=.15}
     step(DT);t+=DT;if(mode!=='play')break;
     const a=inMove(m);if(a&&!was)n++;was=a;if(m.s==='stagger')stg+=DT;prev=m.s}
    keys();return{n,stg:+stg.toFixed(1),pulls,t:+t.toFixed(1)}};
  for(const d of [0,1])for(const s of [8,18]){const a=axe(s,d,0),b=axe(s,d,1),nm=s===8?'the Archmage':'the Duelist',need=Math.max(3,Math.floor(a.n*(40-b.stg)/40*.7));
   out.data['pull'+s+'_'+d]={plain:a,throwing:b,need};
   rec(DN[d]+', '+nm+', 40 s: against a hero who throws Storm\'s Rage into him and calls it back whenever it has recharged ('+b.pulls+' pulls, '+b.stg+' s staggered) he still starts '+b.n+' attacks; against the same hero who does not throw '+a.n+' (asked: at least '+need+')',a.t>=39.9&&b.t>=39.9&&b.pulls>=3&&b.n>=need,{a,b,need})}}
 /* a mini boss's sidestep in his wait: it is no attack, it does not restart the wait, and the blow that used to follow it at once waits */
 {const m=miniIsle(4,0);ground(330);m.x=420;m.f=-1;maStart(m,'cleave');let t=0,tE=-1,tD=-1,tA=-1,go=0,hop=0;
  while(t<14&&tA<0){P.mh=5000;P.hp=P.mh;P.st=P.ms;if(tE>=0&&tD<0&&t>tE+1.5&&m.s==='idle'&&m.maK){tD=t;maDodge(m)}
   step(DT);t+=DT;if(tD>=0&&m.s==='run'&&m.__hop)hop=1;const a=inMove(m);if(a&&tE<0)go=1;if(go&&tE<0&&!a)tE=t;if(tD>=0&&a)tA=t}
  out.data.sidestep={end:tE,hop:tD,next:tA};
  rec('Easy: the Warlord sidesteps 1.5 s after an attack; his next attack starts '+(tA-tE).toFixed(2)+' s after the attack before ended: the sidestep neither breaks the wait of 4 s nor starts it again',tD>0&&hop&&tA>0&&tA-tE>=4-EPS&&tA-tE<=5.2,{tE,tD,tA,hop})}
 /* ===== 4. the parts of one move are not delayed (on Easy, where the wait is 4 s) ===== */
 {castle(0);B.ph=3;B.x=600;P.x=300;bossStart('smash',P.x-B.x);let t=0,sn=B.sn;const land=[];
  while(t<8&&B.s!=='recover'&&B.s!=='idle'){P.mh=5000;P.hp=P.mh;step(DT);T+=DT;t+=DT;if(B.sn<sn){sn=B.sn;land.push(+t.toFixed(2))}}
  const iv=land.slice(1).map((x,i)=>x-land[i]);out.data.smashLandings=land;
  rec('Easy, the Eclipse: the five leaps of his Jump Smash in a row follow each other at once ('+land.join(', ')+' s): no leap more than 1 s after the one before',land.length===5&&Math.max(...iv)<1,{land})}
 {castle(0);B.ph=2;B.guard=1;B.x=600;P.x=300;bossStart('waltz',P.x-B.x);let t=0,pv=B.s;const st=[];
  while(t<8&&B.s!=='recover'&&B.s!=='idle'&&B.s!=='stagger'){P.mh=5000;P.hp=P.mh;step(DT);T+=DT;t+=DT;if(B.s==='strike'&&pv!=='strike')st.push(+t.toFixed(2));pv=B.s}
  const iv=st.slice(1).map((x,i)=>x-st[i]);out.data.waltzThrusts=st;
  rec('Easy, the Blood Shield: the three thrusts of his Velvet Waltz follow each other at once ('+st.join(', ')+' s): none more than 1.2 s after the one before',st.length===3&&Math.max(...iv)<1.2,{st})}
 {const m=miniIsle(18,0);ground(400);m.x=520;m.f=-1;let tl=-1,t=0;const g0=MV.lunge.go;MV.lunge.go=function(o){if(o===m&&tl<0)tl=t;return g0.apply(this,arguments)};
  maStart(m,'feint');while(t<6&&tl<0){P.mh=5000;P.hp=P.mh;step(DT);t+=DT}MV.lunge.go=g0;out.data.feintLunge=tl;
  rec('Easy: the Duelist\'s lunge follows her feint at once ('+tl.toFixed(2)+' s after the feint began, the wait is 4 s)',tl>0&&tl<2,{tl})}
 /* ===== 5. the Jump Smash in a row comes more often, and his other moves are still shown ===== */
 {const GRD=[...new Set([].concat(Object.keys(BW[1]),Object.keys(BW[2]),Object.keys(BW[3])))];let multi=0,twice=0,lost=0;const per=[],sh=[],inF={};
  const tw=f=>{for(let j=1;j<f.at.length;j++)if(f.at[j].a==='smash'&&f.at[j-1].a==='smash')twice++};
  /* fights of 90 s, the length boss-all-moves.js takes for a fight. main: he uses the smash up in the Duel, where it is one leap, so the smash in a row
     came in about 1 fight of 10 (0 to 3 times in 12 fights); with its share outside the rounds about 17 times in 12 fights (10 to 25) */
  for(let i=0;i<12;i++){const f=fight('mixed',90,1);lost+=f.lost;const k=f.at.filter(a=>a.a==='smash'&&a.ph>1).length;multi+=k;per.push(k);tw(f)}
  rec('Normal, 12 fights of 90 s: his Jump Smash in a row (three leaps behind the Blood Shield, five in the Eclipse) comes at least 6 times ('+per.join(', ')+'; before 0 to 3 in all)',multi>=6&&!lost,{per,multi,lost});
  /* longer fights, which the wait asks for: all his moves get their turn */
  for(let i=0;i<6;i++){const f=fight('mixed',200,1);lost+=f.lost;tw(f);const u=new Set(f.at.map(a=>a.a));sh.push(GRD.filter(x=>u.has(x)).length);for(const x of GRD)if(u.has(x))inF[x]=(inF[x]|0)+1}
  const never=GRD.filter(x=>!inF[x]);out.data.smash={perFight90:per,shown200:sh,never};
  rec('it never comes twice running',twice===0,{twice});
  rec('his other moves are still shown: in 6 fights of 200 s on Normal each of his '+GRD.length+' moves comes in at least one, and at least 23 of them in at least 4 of the 6 ('+sh.join(', ')+')',!never.length&&sh.filter(x=>x>=23).length>=4&&!lost,{never,sh,lost})}
 window.bossStart=BS;window.maDodge=MD;window.foeHit=FH;
 rec('no error',!(window.__errs||[]).length,(window.__errs||[]).slice(0,3));
}catch(e){rec('threw',false,String(e&&e.stack||e))}finish()})();
