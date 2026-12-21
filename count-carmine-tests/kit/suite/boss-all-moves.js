/* the bosses spread their turns over all their moves in a fight of a real length (the owner: "i just realized that the count has a lot of mouves, however when i play i
   only see a few. could you make it so that all bosses, mini boses use all their moves" and "it's fine if soemtimes they spam").
   Count Carmine: whole fights on Normal; his health falls on a schedule (97% over the fight), so the phases change as in play (check()). The hero has
   5000 health, refilled every step, and plays like a person: walks in and out and blocks, and jumps never ('ground'), now and then ('mixed') or nearly
   all the time ('jumpy'). A move counts when he starts it (bossStart; the thrust when he winds it up from idle).
   The mini bosses: fights of 45 s on Easy against a hero who hops three times a second; the rest as minis-usage.js (which covers the other heroes).
   rnd is not seeded, so each check asks for most of the fights, with a margin found over many runs (main fails each of the move checks) */
(function(){const out={steps:[],data:{}};const rec=(n,ok,info)=>out.steps.push({name:n,ok:!!ok,info:ok?undefined:info});
function finish(){out.errors=window.__errs;const p=document.createElement('pre');p.id='__t';p.textContent='B64['+btoa(unescape(encodeURIComponent(JSON.stringify(out))))+']';document.body.appendChild(p)}
try{window.__noCamp=1;const DT=1/120,N=8;
 const fresh=()=>{localStorage.clear();readSave(1);cleanSave();readRun(1);SAVE.dsel=0;DIFF=0;save();startPlay();cut=null};
 const keys=()=>{for(const k in D)D[k]=0;for(const k in K)K[k]=0};
 /* ===== Count Carmine ===== */
 const castle=d=>{fresh();keys();DIFF=d;SAVE.dsel=DIFF;setupStage(NS,routeOpts(NS)[0]);cut=null;enemies=[];zones=[];eshots=[];P.bo={};stats();P.mh=P.hp=5000;P.st=P.ms;P.stun=0;P.hurt=0;P.tgh=0;P.x=300;P.y=G;P.on=true;P.vy=0;P.f=1;B.s='idle';B.t=1;B.ph=1;B.guard=0;B.x=650;B.y=G-34;B.base=G-34};
 const EXP={1:[...Object.keys(BW[1]),'rise','sky'],2:[...Object.keys(BW[2]),'rise','sky'],3:[...Object.keys(BW[3]),'rise','sky']};
 const ALL=[...new Set([].concat(EXP[1],EXP[2],EXP[3]))],GRD=ALL.filter(m=>m!=='rise'&&m!=='sky');   /* Rising Crescent and Sky Blink answer a hero in the air */
 const BS=bossStart;let cur=null,ansN=0;window.bossStart=function(a,dx){if(cur)cur.push([B.ph,a]);const r=BS(a,dx);if(cur&&B.caP)ansN++;return r};   /* B.caP: a real answer to jumping (caBegin) */
 let lostAll=0;
 const fight=(style,FT)=>{castle(1);cur=[];ansN=0;let t=0,prev=B.s,next=0,act='stand',hold=0;
  while(t<FT){
   if(t>=next){next=t+.3+Math.random()*.7;const r=Math.random(),ad=Math.abs(B.x-P.x);
    act=r<.4?(ad>110?'in':'stand'):r<.6?'out':r<.8?'stand':'block';
    const pj=style==='ground'?0:style==='mixed'?.4:.85;if(P.on&&Math.random()<pj){press('w');hold=2}}
   K.a=K.d=0;K.f=0;const dir=B.x>P.x?1:-1;
   if(act==='in')(dir>0?K.d=1:K.a=1);else if(act==='out')(dir>0?K.a=1:K.d=1);else if(act==='block'){P.f=dir;K.f=1}
   if(hold>0&&--hold===0)rel('w');
   if(style!=='ground'&&!P.on&&hold<=0&&Math.random()<(style==='jumpy'?.02:.004)){press('w');hold=2}
   P.mh=5000;P.hp=P.mh;P.st=P.ms;const tg=B.mh*(1-.97*t/FT);if(B.hp>tg){B.hp=tg;if(B.s!=='trans')check()}
   step(DT);T+=DT;t+=DT;
   if(mode!=='play'){lostAll++;mode='play'}
   if(prev==='idle'&&B.s==='wind')cur.push([B.ph,'thrust']);prev=B.s}
  keys();const u=new Set(cur.map(q=>q[1]));
  return{n:ALL.filter(m=>u.has(m)).length,ng:GRD.filter(m=>u.has(m)).length,miss:ALL.filter(m=>!u.has(m)),picks:cur.length,
   thr:cur.filter(q=>q[1]==='thrust').length,ans:ansN}};
 const set=(style,FT)=>{const fs=[];for(let i=0;i<N;i++)fs.push(fight(style,FT));return fs};
 const M=set('mixed',160),Gd=set('ground',160),J=set('jumpy',260);
 const per=fs=>fs.map(f=>f.n),missed=fs=>{const c={};for(const f of fs)for(const m of f.miss)c[m]=(c[m]|0)+1;return c};
 out.data.count={mixed160:per(M),ground160:Gd.map(f=>f.ng),jumpy260:per(J),missedMixed:missed(M),missedJumpy:missed(J)};
 const most=(fs,f)=>fs.filter(f).length>=6;
 rec('the Count, hero who jumps now and then, fights of 160 s: he shows at least 21 of his '+ALL.length+' moves in at least 6 of 8 fights ('+per(M).join(', ')+')',most(M,f=>f.n>=21),out.data.count);
 rec('the Count, hero who never jumps, fights of 160 s: he shows at least 22 of the '+GRD.length+' moves he has for him in at least 6 of 8 fights ('+Gd.map(f=>f.ng).join(', ')+')',most(Gd,f=>f.ng>=22),out.data.count);
 rec('the Count, hero who jumps nearly all the time, fights of 260 s: he shows at least 21 of his '+ALL.length+' moves in at least 6 of 8 fights ('+per(J).join(', ')+')',most(J,f=>f.n>=21),out.data.count);
 {const sh=fs=>fs.reduce((a,f)=>a+f.thr,0)/Math.max(1,fs.reduce((a,f)=>a+f.picks,0));const g=sh(Gd),m=sh(M);out.data.thrust={ground:+g.toFixed(3),mixed:+m.toFixed(3)};
  rec('his thrust (the parry) stays as common as before: at least 10% of his moves against a hero on the ground ('+(100*g).toFixed(1)+'%), 3% against one who jumps now and then ('+(100*m).toFixed(1)+'%)',g>=.1&&m>=.03,out.data.thrust)}
 {const a=J.reduce((s,f)=>s+f.ans,0)/Math.max(1,J.reduce((s,f)=>s+f.picks,0));out.data.answers=+a.toFixed(3);
  rec('he still answers a hero who keeps jumping: at least 38% of his moves are answers aimed at the air ('+(100*a).toFixed(0)+'%; before the wait about 93%, with it about 50%: an answer no longer follows an answer at once)',a>=.38,{answers:a})}
 rec('the Count\'s fights stayed in play',lostAll===0,{lost:lostAll});
 window.bossStart=BS;
 /* ===== the mini bosses, against a hero who hops three times a second ===== */
 {const ground=x=>{P.x=x;P.y=G;P.on=true;P.vy=0;P.jc=0;P.ivx=0};
  const miniIsle=s=>{fresh();keys();DIFF=0;SAVE.dsel=0;setupStage(s,routeOpts(s)[0]);cut=null;zones=[];eshots=[];P.bo={};stats();P.hp=P.mh;P.st=P.ms;P.stun=0;P.hurt=0;P.tgh=0;ground(400);P.f=1;const m=enemies.find(e=>e.mini);m.s='idle';m.tm=99;m.ng=0;return m};
  let cm=null,ft=0;const FT=100;
  for(const k in MV){const g0=MV[k].go;MV[k].go=function(o){if(cm&&o===cm.m){cm.c[k]=1;if(k==='ripcut')cm.c.riposte=1}return g0.apply(this,arguments)}}
  const sim=s=>{const m=miniIsle(s);m.tm=1.2;cm={m,c:{}};ft=0;let pl='close',pt=0,tx=P.x,jt=0,lost=0;P.mul*=.1;
   while(ft<FT){P.hp=P.mh;P.st=P.ms;pt-=DT;
    if(pt<=0){const r=rnd();pl=r<.4?'close':r<.4+.6*.6?'away':'wander';pt=1.2+rnd()*1.6;
     if(pl==='away'){const sd=P.x<m.x?-1:1;tx=clamp(m.x+sd*(300+rnd()*220),40,WW-40)}else if(pl==='wander')tx=60+rnd()*(WW-120)}
    if(pl==='close')tx=m.x-(m.x>P.x?1:-1)*50;
    rel('a');rel('d');if(Math.abs(tx-P.x)>16)press(tx>P.x?'d':'a');
    if(pl==='close'&&Math.abs(m.x-P.x)<90){P.f=m.x>P.x?1:-1;if(rnd()<DT*3)press('e');else rel('e')}else rel('e');
    if(jt>0){jt-=DT;if(jt<=0)rel('w')}else if(P.on&&rnd()<DT*3){press('w');jt=.1}else if(!P.on&&rnd()<DT*1.5){press('w');jt=.1}
    const tgt=m.mh*(1-.97*ft/FT);if(m.hp>tgt)m.hp=tgt;m.hp=Math.max(m.hp,m.mh*.02);miniPhase(m);
    for(const e of enemies)if(e.sm===m&&!e.dead){e.age=(e.age||0)+DT;if(e.age>8){e.rev=1;e.hp=0;kill(e)}}
    step(DT);ft+=DT;
    if(mode!=='play'||m.dead){lost=1;break}}
   keys();return{t:m.t,c:cm.c,lost}};
  const res={},weak=[];let lostN=0,nm=0;
  for(const s of [4,8,12,15,18,21]){const fs=[];for(let i=0;i<N;i++)fs.push(sim(s));const t=fs[0].t,all=MB[t].mv.map(x=>x[0]);
   const inF={};for(const k of all)inF[k]=fs.filter(f=>f.c[k]).length;res[t]=inF;for(const k of all)if(inF[k]<5)weak.push(t+' '+k+' '+inF[k]);lostN+=fs.filter(f=>f.lost).length;nm+=all.length}
  /* the slow Golem gets few turns in 45 s, so a move may fall short in a run: over 17 runs at most one did and none came in fewer than 4 fights;
     before, 3 to 8 fell short in every run, 1 to 3 in fewer than 3 fights (the Champion's floor nearly always) */
  const lo=Math.min(...Object.values(res).map(b=>Math.min(...Object.values(b))));
  rec('the six mini bosses against a hero who hops three times a second (fights of 100 s): of their '+nm+' moves at most two are used in fewer than 5 of 8 fights, none in fewer than 3',weak.length<=2&&lo>=3&&!lostN,{weak,lo,lostN,fightsWithMove:res});
  cm=null;out.data.minis=res}
 rec('no error',!(window.__errs||[]).length,(window.__errs||[]).slice(0,3));
}catch(e){rec('threw',false,String(e&&e.stack||e))}finish()})();
