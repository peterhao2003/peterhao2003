(function(){
const out={steps:[],data:{}};const rec=(name,ok,info)=>out.steps.push({name,ok:!!ok,info:ok?undefined:info});
function finish(){out.errors=window.__errs;const p=document.createElement('pre');p.id='__t';p.textContent='B64['+btoa(unescape(encodeURIComponent(JSON.stringify(out))))+']';document.body.appendChild(p)}
try{
 window.__noCamp=1;const DT=1/120;
 const fresh=()=>{localStorage.clear();readSave(1);cleanSave();readRun(1);SAVE.dsel=0;DIFF=0;save();startPlay();cut=null};
 const ground=x=>{P.x=x;P.y=G;P.on=true;P.vy=0;P.jc=0;P.ivx=0};
 const safe=()=>{P.hp=P.mh;P.st=P.ms;P.stun=0};
 const keys=()=>{for(const k in D)D[k]=0;for(const k in K)K[k]=0};
 const run=(sec,each)=>{let t=0;while(t<sec){if(each)each(t);step(DT);t+=DT}};
 const miniIsle=(s,d)=>{fresh();keys();DIFF=d||0;SAVE.dsel=DIFF;setupStage(s,routeOpts(s)[0]);cut=null;zones=[];eshots=[];P.bo={};stats();safe();P.hurt=0;P.tgh=0;ground(400);P.f=1;const m=enemies.find(e=>e.mini);m.s='idle';m.tm=99;m.ng=0;return m};
 /* a spy on every hit the hero takes that lands (touches left out): d = scaled damage asked for, pc = share of health, lost = health it took */
 const H0=hurtP;let log=[];window.hurtP=function(d,pc,iv){const h=P.hp,u=P.hurt;const r=H0(d,pc,iv);if(u<=0&&P.hp<h&&!(d===0&&pc))log.push({d:+d.toFixed(2),pc,lost:+(h-P.hp).toFixed(2)});return r};
 /* start a move by hand, the way miniAI does, and play it out; act(m,t) is the hero's answer. The boss picks nothing after it */
 const force=(m,id)=>{const mv=MV[id];m.last=id;m.mv=mv;m.s='wind';m.tm=mv.wt*(m.ph>1?.82:1);m.tel=mv.tel;if(mv.pre)mv.pre(m)};
 const play=(s,ph,id,bx,act,sec,hx)=>{const m=miniIsle(s,0);ground(hx||400);if(ph>1){m.ph=ph;if(m.t==='champion')m.noG=1}m.guard=0;m.x=bx;m.f=P.x>m.x?1:-1;force(m,id);log=[];
  run(sec||3,t=>{P.hp=P.mh;P.st=P.ms;if(m.s==='idle'||m.s==='rec'&&m.tm<.05)m.tm=99;if(act)act(m,t)});keys();return{m,hits:log.length,log:log.slice()}};
 const near=(a,b,e)=>Math.abs(a-b)<=(e===undefined?.01:e);
 let jumpT=-1;const jump=()=>{press('w');jumpT=.05};const tick=()=>{if(jumpT>0){jumpT-=DT;if(jumpT<=0)rel('w')}};
 /* ===== every move of every mini boss is used in a fight =====
    Each fight is on Easy. The hero takes his health back every frame, and moves like a player: he closes in and strikes, backs off and wanders
    ('mixed': in close 40% of the time), or stays in close nearly all the time ('melee': 90%). He fights on the ground: a hop now and then (0.15 a second).
    A 'hopping' hero jumps 0.8 times a second at random (about half the time in the air): the bosses answer that with moves that reach the air,
    yet in 60 s and 120 s fights every move must still show up. A 'jumper' hops from ledge to ledge and across the floor without a pause:
    there the boss's own punisher must be his most used move and moves that reach the air (punisher and answers) most of what he does.
    The boss loses health on a schedule (97% of it over the fight, the hero's own blows only scratch him), so he goes through all his phases;
    the foes he calls up are dealt with 8 s after they appear, as a player would.
    A move counts when it is carried out (its go). The riposte counts when its stance ends, or when it is struck and answers (ripcut) */
 let FT=0,FN=0,cur=null,ft=0;
 const cnt1=(k)=>{cur.c[k]=(cur.c[k]||0)+1;if(cur.f[k]===undefined)cur.f[k]=+ft.toFixed(1)};
 for(const k in MV){const g0=MV[k].go;MV[k].go=function(o){if(cur&&o===cur.m){cnt1(k);if(k==='ripcut')cnt1('riposte')}return g0.apply(this,arguments)}}
 const P0=pickMove;window.pickMove=function(o,ad){const id=P0(o,ad);if(cur&&o===cur.m&&id)cur.p[id]=(cur.p[id]||0)+1;return id};
 let PR=.4,JR=.15,JUMPER=0;const sim=s=>{const m=miniIsle(s,0);m.tm=1.2;cur={m,c:{},f:{},p:{}};ft=0;let pl='close',pt=0,tx=P.x,jt=0,lost=0,ph=[0];P.mul*=.1;
  while(ft<FT){P.hp=P.mh;P.st=P.ms;pt-=DT;
   if(pt<=0){const r=rnd();pl=r<PR?'close':r<PR+(1-PR)*.6?'away':'wander';pt=1.2+rnd()*1.6;
    if(pl==='away'){const sd=P.x<m.x?-1:1;tx=clamp(m.x+sd*(300+rnd()*220),40,WW-40)}else if(pl==='wander')tx=60+rnd()*(WW-120)}
   if(pl==='close')tx=m.x-(m.x>P.x?1:-1)*50;
   rel('a');rel('d');if(Math.abs(tx-P.x)>16)press(tx>P.x?'d':'a');
   if(pl==='close'&&Math.abs(m.x-P.x)<90){P.f=m.x>P.x?1:-1;if(rnd()<DT*3)press('e');else rel('e')}else rel('e');
   if(JUMPER){if(jt>0){jt-=DT;if(jt<=0)rel('w')}else if(P.on||P.vy>-60&&P.jc<P.maxj&&!K.w){press('w');jt=.08}}
   else if(jt>0){jt-=DT;if(jt<=0)rel('w')}else if(P.on&&rnd()<DT*JR){press('w');jt=.1}
   const tgt=m.mh*(1-.97*ft/FT);if(m.hp>tgt)m.hp=tgt;m.hp=Math.max(m.hp,m.mh*.02);miniPhase(m);
   if(m.ph>ph.length){ph.push(+ft.toFixed(1))}
   for(const e of enemies)if(e.sm===m&&!e.dead){e.age=(e.age||0)+DT;if(e.age>8){e.rev=1;e.hp=0;kill(e)}}
   step(DT);ft+=DT;if(Math.round(ft/DT)%60===0)draw();
   if(mode!=='play'||m.dead){lost=1;break}}
  keys();const all=MB[m.t].mv.map(x=>x[0]),miss=all.filter(k=>!cur.c[k]);
  const done=Math.max(...all.map(k=>cur.f[k]===undefined?999:cur.f[k]));
  return{t:m.t,c:cur.c,p:cur.p,miss,lost,ph,done}};
 const sum={};
 /* the sets that must pass: eight fights of 45 s and six of 60 s with each hero, three of 120 s with the mixed one. A hero who never stops attacking
    kills the Warlord in about 30 s on Easy and the Golem, Necromancer and Duelist in about 40 s, so a real fight is longer than 45 s.
    Sets of 30 s are only reported (req 0) */
 for(const [ft0,fn0,pr,req] of (window.__SETS||[[45,8,'mixed',1],[45,8,'melee',1],[60,6,'mixed',1],[60,6,'melee',1],[120,3,'mixed',1],[60,6,'hopping',1],[120,3,'hopping',1],[45,8,'hopping',0],[45,3,'jumper',1],[30,8,'mixed',0],[30,8,'melee',0]])){FT=ft0;FN=fn0;PR=pr==='melee'?.9:.4;JR=pr==='hopping'?.8:.15;JUMPER=pr==='jumper'?1:0;
 for(const s of [4,8,12,15,18,21]){const fs=[];for(let i=0;i<FN;i++)fs.push(sim(s));const t=fs[0].t,all=MB[t].mv.map(x=>x[0]);
  const tot={},pk={};for(const k of all.concat(['shatter','lunge','ripcut'])){tot[k]=fs.reduce((a,f)=>a+(f.c[k]||0),0);pk[k]=fs.reduce((a,f)=>a+(f.p[k]||0),0)}
  const minc={};for(const k of all)minc[k]=Math.min(...fs.map(f=>f.c[k]||0));
  sum[t]={fights:FN+' x '+FT+' s',done:tot,picked:pk,leastInOneFight:minc,phasesAt:fs.map(f=>f.ph.join('/')).join(' '),allUsedBy:fs.map(f=>f.done).join(' ')};
  const good=fs.filter(f=>!f.miss.length&&!f.lost).length;sum[t].allUsedIn=good+' of '+FN;sum[t].missed=fs.map(f=>f.miss.join('+')).filter(x=>x).join(' ');
  if(JUMPER){const pn=MAP[t],reach=[pn].concat(MAA[t]),bad=fs.filter(f=>{const n=Object.values(f.c).reduce((a,b)=>a+b,0),r=reach.reduce((a,k)=>a+(f.c[k]||0),0);
    return Object.keys(f.c).some(k=>k!==pn&&(f.c[k]||0)>(f.c[pn]||0))||r<n*.6||f.lost});
   sum[t].reachShare=fs.map(f=>{const n=Object.values(f.c).reduce((a,b)=>a+b,0);return n?Math.round(reach.reduce((a,k)=>a+(f.c[k]||0),0)/n*100):0}).join(' ');
   if(req)rec(t+' (jumper): in each of '+FN+' fights of '+FT+' s his punisher ('+pn+') is his most used move and moves that reach the air are 60% or more of his moves',!bad.length,bad.map(f=>f.c));
   continue}
  if(req)rec(t+' ('+pr+' hero): in each of '+FN+' fights of '+FT+' s every one of his '+all.length+' moves is used (new: '+all.slice(-2).join(', ')+')',good===FN,fs.map(f=>({miss:f.miss,lost:f.lost,c:f.c})))}
 out.data['usage'+FT+pr]=JSON.parse(JSON.stringify(sum))}
 rec('nothing went wrong while drawing the fights',!(window.__errs||[]).length,window.__errs);
}catch(err){rec('harness ran without throwing',false,String(err&&err.stack||err))}
finish()})();
