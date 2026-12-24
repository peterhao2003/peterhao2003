/* a boss or mini boss whose stun ends attacks at once (the owner, 2026-12-25: "i want to change what i said. when i said after stun the boss will wait for a few sec before attking. i wan tto make it so that after a
   stun it immediatily atks"). The ordinary wait between two attacks (4 / 3 / 2 / 1.5 s by difficulty) stays.
   Measured from the bosses' states, never from the game's own clock (o.bwl): an attack of the Count is a state other than idle, recover, intro, trans, stagger; of a mini boss wind, or run that is no sidestep.
   The Count's thrust is parried with the real guard key, pressed as the blow is about to land; against the mini bosses the hero's guard is held in the state of one that has only just gone up
   (K.f, P.blk, P.bt = 0 on every step), so the game's own foeHit decides that the blow is parried (it returns 2) and the game's own code stuns him. The build before (live140) fails every "at once" check: there the wait began again when a parry's stun ended */
(function(){const out={steps:[],data:{}};const rec=(n,ok,info)=>out.steps.push({name:n,ok:!!ok,info:ok?undefined:info});
function finish(){out.errors=window.__errs;const p=document.createElement('pre');p.id='__t';p.textContent='B64['+btoa(unescape(encodeURIComponent(JSON.stringify(out))))+']';document.body.appendChild(p)}
try{window.__noCamp=1;const DT=1/120,WAIT=[4,3,2,1.5],DN=['Easy','Normal','Hard','God'],EPS=.011,SOON=.2;
 const fresh=()=>{localStorage.clear();readSave(1);cleanSave();readRun(1);SAVE.dsel=0;DIFF=0;save();startPlay();cut=null};
 const keys=()=>{for(const k in D)D[k]=0;for(const k in K)K[k]=0};
 const castle=d=>{fresh();keys();DIFF=d;SAVE.dsel=DIFF;setupStage(NS,routeOpts(NS)[0]);cut=null;enemies=[];zones=[];eshots=[];P.bo={};stats();P.mh=P.hp=5000;P.st=P.ms;P.stun=0;P.hurt=0;P.tgh=0;P.x=300;P.y=G;P.on=true;P.vy=0;P.f=1;B.s='idle';B.t=1;B.ph=1;B.guard=0;B.x=650;B.y=G-34;B.base=G-34};
 const REST={idle:1,recover:1,intro:1,trans:1,stagger:1,dying:1};
 const ground=x=>{P.x=x;P.y=G;P.on=true;P.vy=0;P.jc=0;P.ivx=0};
 const miniIsle=(s,d)=>{fresh();keys();DIFF=d;SAVE.dsel=d;setupStage(s,routeOpts(s)[0]);cut=null;zones=[];eshots=[];P.bo={};stats();P.mh=5000;P.hp=P.mh;P.st=P.ms;P.stun=0;P.hurt=0;P.tgh=0;ground(400);P.f=1;const m=enemies.find(e=>e.mini);m.s='idle';m.tm=99;m.ng=0;return m};
 const MD=maDodge;window.maDodge=function(o){const r=MD(o);o.__hop=1;return r};
 const inMove=m=>{if(m.s!=='run')m.__hop=0;return m.s==='wind'||m.s==='run'&&!m.__hop};
 const safe=()=>{P.mh=5000;P.hp=P.mh;P.st=P.ms};
 /* ===== 1. the Count's thrust is parried: when the stun ends he attacks at once, on each difficulty ===== */
 for(let d=0;d<4;d++){castle(d);B.x=400;P.x=310;P.f=1;B.combo=0;B.last='thrust';wind();
  let t=0,tS=-1,tE=-1,tA=-1;
  while(t<14&&tA<0){safe();if(tS<0&&B.s==='wind'&&B.t<=.05)press('f');else rel('f');
   step(DT);T+=DT;t+=DT;const s=B.s;
   if(s==='stagger'&&tS<0)tS=t;if(tS>=0&&tE<0&&s!=='stagger')tE=t;if(tE>=0&&!REST[s])tA=t}
  keys();out.data['parryCount'+d]={stunFrom:tS,stunTo:tE,next:tA};
  rec(DN[d]+': the Count\'s thrust is parried, he is stunned for '+(tE-tS).toFixed(2)+' s, and his next attack starts '+(tA-tE).toFixed(2)+' s after the stun ends: at once (within '+SOON+' s), not after the wait of '+WAIT[d]+' s',tS>0&&tE-tS>1&&tA>0&&tA-tE<=SOON,{tS,tE,tA})}
 /* ===== 2. the four mini bosses whose blows can be parried, the guard up at the right moment: at once ===== */
 const MOVE={};
 for(const [s,d] of [[4,0],[12,2],[18,0],[21,1]]){const m=miniIsle(s,d),nm=EN[m.t].nm;ground(400);m.x=470;m.f=-1;P.f=1;m.tm=.6;
  let t=0,tS=-1,tE=-1,tA=-1,par=0;const FH=foeHit;window.foeHit=function(o){const r=FH.apply(this,arguments);if(r===2&&o===m)par++;return r};
  while(t<40&&tA<0){safe();P.hurt=0;P.stun=0;m.hp=m.mh;const ad=Math.abs(m.x-P.x),dir=m.x>P.x?1:-1;rel('a');rel('d');if(ad>70&&tS<0)press(dir>0?'d':'a');
   /* a perfect guard on every step until the first parry lands: the guard has only just gone up (P.bt 0), toward him */
   if(tS<0){P.f=dir;K.f=1;P.blk=1;P.bt=0}else{rel('f');K.f=0}
   step(DT);t+=DT;const st=m.s;
   if(st==='stagger'&&tS<0&&par)tS=t;if(tS>=0&&tE<0&&st!=='stagger')tE=t;if(tE>=0&&inMove(m))tA=t}
  window.foeHit=FH;keys();out.data['parryMini_'+m.t]={d,stunFrom:tS,stunTo:tE,next:tA,par};
  rec(DN[d]+': '+nm+' is parried ('+par+' parry), stunned for '+(tE-tS).toFixed(2)+' s, and starts the next attack '+(tA-tE).toFixed(2)+' s after the stun ends: at once (within '+SOON+' s), not after '+WAIT[d]+' s',par>0&&tS>0&&tE-tS>.3&&tA>0&&tA-tE<=SOON,{tS,tE,tA,par})}
 /* ===== 3. a stun that is no parry (Quake Slam's daze), in the middle of a wait: he attacks at once when it ends ===== */
 {castle(0);B.x=400;P.x=310;P.f=1;B.combo=0;B.last='thrust';wind();let t=0,tE=-1,tQ=-1,tS=-1,tA=-1;
  while(t<14&&tA<0){safe();if(tE>=0&&tQ<0&&t>tE+.5&&(B.s==='idle'||B.s==='recover')){tQ=t;quakeDaze(B,1)}
   step(DT);T+=DT;t+=DT;if(tE<0&&REST[B.s])tE=t;if(tQ>=0&&tS<0&&B.s!=='stagger')tS=t;if(tS>=0&&!REST[B.s])tA=t}
  out.data.dazeCount={end:tE,dazed:tQ,dazeEnd:tS,next:tA};
  rec('Easy: the Count is dazed 0.5 s after an attack (no parry) for '+(tS-tQ).toFixed(2)+' s; his next attack starts '+(tA-tS).toFixed(2)+' s after the daze ends: at once, although only '+(tS-tE).toFixed(2)+' s of the 4 s wait had passed',tQ>0&&tS-tQ>1&&tS-tE<3.5&&tA>0&&tA-tS<=SOON,{tE,tQ,tS,tA})}
 {const m=miniIsle(4,0);ground(330);m.x=420;m.f=-1;maStart(m,'cleave');let t=0,tE=-1,tQ=-1,tS=-1,tA=-1,go=0;
  while(t<14&&tA<0){safe();if(tE>=0&&tQ<0&&t>tE+.3&&(m.s==='idle'||m.s==='rec')){tQ=t;quakeDaze(m,1)}
   step(DT);t+=DT;const a=inMove(m);if(a&&tE<0)go=1;if(go&&tE<0&&!a)tE=t;if(tQ>=0&&tS<0&&m.s!=='stagger')tS=t;if(tS>=0&&a)tA=t}
  out.data.dazeMini={end:tE,dazed:tQ,dazeEnd:tS,next:tA};
  rec('Easy: the Warlord is dazed 0.3 s after an attack (no parry) for '+(tS-tQ).toFixed(2)+' s; his next attack starts '+(tA-tS).toFixed(2)+' s after the daze ends: at once, although only '+(tS-tE).toFixed(2)+' s of the 4 s wait had passed',tQ>0&&tS-tQ>.9&&tS-tE<3.5&&tA>0&&tA-tS<=SOON,{tE,tQ,tS,tA})}
 /* ===== 4. the ordinary wait stays: nobody stunned, the second attack comes no sooner than the wait after the first ===== */
 for(let d=0;d<4;d++){castle(d);B.x=400;P.x=310;P.f=1;B.combo=0;B.last='thrust';wind();let t=0,tE=-1,tA=-1,stg=0;
  while(t<14&&tA<0){safe();P.hurt=0;P.stun=0;step(DT);T+=DT;t+=DT;if(B.s==='stagger')stg++;if(tE<0&&REST[B.s])tE=t;else if(tE>=0&&!REST[B.s])tA=t}
  out.data['plainCount'+d]={end:tE,next:tA};
  rec(DN[d]+': not stunned, the Count starts his next attack '+(tA-tE).toFixed(2)+' s after the one before: the wait of '+WAIT[d]+' s stays',!stg&&tE>0&&tA>0&&tA-tE>=WAIT[d]-EPS&&tA-tE<=WAIT[d]+1,{tE,tA,stg})}
 for(const d of [0,2]){const m=miniIsle(4,d);ground(330);m.x=420;m.f=-1;maStart(m,'cleave');let t=0,tE=-1,tA=-1,go=0,stg=0;
  while(t<14&&tA<0){safe();P.hurt=0;P.stun=0;m.hp=m.mh;step(DT);t+=DT;if(m.s==='stagger')stg++;const a=inMove(m);if(a&&tE<0)go=1;if(go&&tE<0&&!a)tE=t;else if(tE>=0&&a)tA=t}
  out.data['plainMini'+d]={end:tE,next:tA};
  rec(DN[d]+': not stunned, the Warlord starts his next attack '+(tA-tE).toFixed(2)+' s after the one before: the wait of '+WAIT[d]+' s stays',!stg&&tE>0&&tA>0&&tA-tE>=WAIT[d]-EPS&&tA-tE<=WAIT[d]+1.6,{tE,tA,stg})}
 /* ===== 5. the Archmage and the Necromancer cannot be parried (their blows are spells): stunned by Quake Slam's daze after their first attack, they too attack at once ===== */
 for(const [s,d] of [[8,1],[15,3],[18,2]]){const m=miniIsle(s,d),nm=EN[m.t].nm;ground(400);m.x=560;m.tm=.4;let t=0,tE=-1,tQ=-1,tS=-1,tA=-1,go=0;
  while(t<25&&tA<0){safe();P.hurt=0;P.stun=0;m.hp=m.mh;if(tE>=0&&tQ<0&&t>tE+.3&&(m.s==='idle'||m.s==='rec')){tQ=t;quakeDaze(m,1)}
   step(DT);t+=DT;const a=inMove(m);if(a&&tE<0)go=1;if(go&&tE<0&&!a)tE=t;if(tQ>=0&&tS<0&&m.s!=='stagger')tS=t;if(tS>=0&&a)tA=t}
  out.data['daze_'+m.t]={d,end:tE,dazed:tQ,dazeEnd:tS,next:tA};
  rec(DN[d]+': '+nm+' is dazed after an attack for '+(tS-tQ).toFixed(2)+' s and starts the next attack '+(tA-tS).toFixed(2)+' s after the daze ends: at once (within '+SOON+' s)',tQ>0&&tS-tQ>.5&&tA>0&&tA-tS<=SOON,{tE,tQ,tS,tA})}
}catch(e){rec('THE TEST THREW',false,String(e&&e.stack||e).slice(0,900))}
finish()})();
