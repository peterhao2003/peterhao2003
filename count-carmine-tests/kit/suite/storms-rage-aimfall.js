/* Where Thunderfall's last smash lands (Storm's Rage, G held). The owner, 2026-12-22: "also improving the G held skill of storm's rage. the final smash will
   smash where your mouse is. For non mouse mode, it will be the closest enemy." and "Also don't let the platform's storm's rage hold G's last smash."
   Checked: with keys it comes down on the closest foe, also one behind him, one below his ledge and one on a higher ledge; with the mouse at the pointer, on
   the ground under a ledge or on the ledge, wherever the pointer is; no ledge between him and the place stops him; a foe or a pointer that moves while he
   leaps is followed until he dives; a flying foe is struck in passing, once; with nobody about he comes down where he was; in water the smash strikes at
   the pointer without a leap; never outside the island; and the words tell of it. */
(function(){const out={steps:[],data:{}};const rec=(n,ok,info)=>out.steps.push({name:n,ok:!!ok,info:ok?undefined:info});
function finish(){window.__noCamp=1;out.errors=window.__errs;const p=document.createElement('pre');p.id='__t';p.textContent='B64['+btoa(unescape(encodeURIComponent(JSON.stringify(out))))+']';document.body.appendChild(p)}
try{window.__noCamp=1;window.__noFast=1;window.requestAnimationFrame=()=>0;window.__srOn=1;const DT=1/60;
 localStorage.clear();readSave(1);cleanSave();SAVE.wf={1:1,2:1,3:1,4:1,5:1,6:1,7:1};SAVE.wl=[7,0];SAVE.she='';save();readRun(1);startPlay();cut=null;SCN=null;goalStep=()=>{};
 const ledge=(x,y,w)=>({x,y,w,dead:0,warn:0,x0:x}),near=(a,b,e)=>Math.abs(a-b)<=(e||4);
 let wetNow=null;const isle=wet=>{setupStage(5,{s:5,kind:'normal',goal:'clear',th:wet?'lagoon':'meadow',name:'T',haz:wet?'flood':'',chest:false,forge:false});wetNow=wet};
 /* f: foes [type,x,y]; m: the pointer (island coordinates), or a function of the leap's step; mv(k): called each step of the leap (k: srJ) */
 const go=o=>{const wet=!!o.wet;if(wet!==wetNow)isle(wet);cut=null;SCN=null;for(const k in D)D[k]=0;for(const k in K)K[k]=0;enemies=[];gs.ev=null;bolts=[];blasts=[];zones=[];pops=[];cracks=[];timers=[];knives=[];eshots=[];drops=[];pw=[];fx=[];fade=0;PL=o.pl||[];
  P.w=7;stats();P.hp=P.mh=5000;P.st=P.ms;P.x=o.x||700;P.y=o.y||G;P.on=true;P.vy=0;P.f=1;P.act='';P.sk0='';P.hk=0;P.gh=0;P.blk=0;P.dash=0;P.hurt=0;P.stun=0;P.e=0;P.did=0;P.hn=0;P.srX=null;P.srW=0;P.srJ=0;P.cmb=0;P.lat=9;hst=0;shake=0;P.cds=P.cds.map(()=>0);P.cdt=P.cdt.map(()=>0);P.acd=0;
  const F=(o.f||[]).map(([t,x,y])=>{const e=mk(t,x,y||G,{tm:99});e.hp=e.mh=9000;e.s='idle';e.rev=1;enemies.push(e);return e}),at=F.map(e=>[e.x,e.y]),pin=()=>F.forEach((e,i)=>{e.x=at[i][0];e.y=at[i][1]});
  const aim=()=>{const q=typeof o.m==='function'?o.m(P.srJ|0):o.m;SG.aim=!!q;SG.pin=!!q;if(q){SG.px=q[0]-cam;SG.py=q[1]-camY}};
  let n=0;D.g=2;K.g=1;const st=()=>{hst=0;P.hurt=9;aim();step(DT);if(o.mv)o.mv(P.srJ|0,F,at);pin()};
  let h0=[];while(!P.srJ&&n++<300){if(P.hn>=1)K.g=0;h0=F.map(e=>e.hp);st()}   /* h0: their life just before the leap (in water the smash strikes at once) */
  const j0=P.srJ;let land=null,c=0,top=P.y,big=null;while(P.srJ&&c++<200){st();top=Math.min(top,P.y);if(P.srJ===4&&!land)land=[Math.round(P.x),Math.round(P.y),P.f];if(!big)big=blasts.find(b=>b.r>=150)||null}
  if(j0===4&&!land)land=[Math.round(P.x),Math.round(P.y),P.f];
  const h1=F.map((e,i)=>+(h0[i]-e.hp).toFixed(1));SG.aim=false;SG.pin=false;K.g=0;D.g=0;return{land,top:Math.round(top),h:h1,big:big&&[Math.round(big.x),Math.round(big.y)],sk:P.sk0,srJ:P.srJ|0,n,F}};
 const own=(n,f)=>{try{f()}catch(e){rec(n,false,String(e&&e.stack||e).slice(0,400))}};
 const blow=()=>SRK.sd*P.mul;

 own('1',()=>{const r=go({f:[['zombie',620],['zombie',900]]});rec('1. keys: he leaps and comes down on the closest foe, though it stands behind him, and faces it; the blast hurts it',r.land&&near(r.land[0],620)&&near(r.land[1],G,1)&&r.land[2]===-1&&r.top<G-80&&r.h[0]>=blow()-.2&&r.sk===''&&r.srJ===0,r)});
 own('2',()=>{const r=go({m:[980,G-20],f:[['zombie',620],['knight',985]]});rec('2. the mouse: he comes down at the pointer, though another foe is closer to him',r.land&&near(r.land[0],980)&&near(r.land[1],G,1)&&r.h[1]>0&&r.h[0]===0,r)});
 own('3',()=>{const r=go({m:[860,G-10],pl:[ledge(780,G-110,160)],f:[['zombie',860]]});rec('3. the pointer on the ground under a ledge: the ledge does not hold him, he strikes the ground',r.land&&near(r.land[0],860)&&near(r.land[1],G,1)&&r.h[0]>0,r)});
 own('4',()=>{const r=go({m:[860,G-125],pl:[ledge(780,G-110,160)],f:[['zombie',860,G-110]]});rec('4. the pointer on the ledge: he comes down on it',r.land&&near(r.land[0],860)&&near(r.land[1],G-110,1)&&r.h[0]>0,r)});
 own('5',()=>{const r=go({y:G-110,x:700,pl:[ledge(620,G-110,160)],f:[['zombie',700]]});rec('5. keys, he stands on a ledge and the closest foe on the ground under it: down through his own ledge, on to it',r.land&&near(r.land[0],700)&&near(r.land[1],G,1)&&r.h[0]>0,r);
  const q=go({y:G-230,x:700,pl:[ledge(620,G-230,160),ledge(600,G-120,220)],f:[['zombie',760]]});rec('5b. the same through two ledges',q.land&&near(q.land[0],760)&&near(q.land[1],G,1)&&q.h[0]>0,q)});
 own('6',()=>{const r=go({pl:[ledge(740,G-190,180)],f:[['archer',830,G-190],['zombie',1200]]});rec('6. keys, the closest foe on a high ledge: he leaps high enough and comes down on that ledge',r.land&&near(r.land[0],830)&&near(r.land[1],G-190,1)&&r.h[0]>0&&r.h[1]===0,r)});
 own('7',()=>{const r=go({f:[['harpy',800,G-170]]});rec('7. a flying foe: struck in passing, once, and he comes down under it',r.land&&near(r.land[0],800,6)&&near(r.land[1],G,1)&&near(r.h[0],blow(),.5),{r,want:blow()})});
 own('8',()=>{const r=go({y:G-110,x:700,pl:[ledge(620,G-110,160)]});rec('8. nobody about: he comes down where he was, on his ledge',r.land&&near(r.land[0],700)&&near(r.land[1],G-110,1)&&r.sk==='',r)});
 own('9',()=>{const r=go({f:[['zombie',820]],mv:(k,F,at)=>{if(k===1||k===2)at[0][0]+=2.5}});rec('9. a foe that runs while he leaps is followed until he dives',r.land&&r.F[0].x>860&&near(r.land[0],r.F[0].x,30)&&r.h[0]>0,{r:Object.assign({},r,{F:0}),x:r.F[0].x});
  const q=go({m:k=>k?[1040,G-20]:[600,G-20]});rec('9b. so is a pointer that is moved while he leaps',q.land&&near(q.land[0],1040,8),Object.assign({},q,{F:0}))});
 own('10',()=>{const r=go({x:120,m:[-400,G-20]}),q=go({x:WW-140,m:[WW+400,G-20]});rec('10. a pointer beyond the island\'s end: he comes down at its edge, not outside',r.land&&r.land[0]>=12&&r.land[0]<60&&q.land&&q.land[0]<=WW-12&&q.land[0]>WW-60&&near(r.land[1],G,1)&&near(q.land[1],G,1),{r:r.land,q:q.land,WW})});
 own('11',()=>{const r=go({wet:1,m:[930,G-40],f:[['zombie',930],['zombie',500]]});rec('11. in water: no leap, the smash strikes at the pointer; far off only the shock of the water',r.land&&r.top>G-30&&r.big&&near(r.big[0],930,6)&&r.h[0]>=blow()-.2&&r.h[1]<r.h[0]*.4,Object.assign({},r,{F:0}));
  const q=go({wet:1,f:[['zombie',560],['zombie',1100]]});rec('11b. in water with keys: at the closest foe',q.big&&near(q.big[0],560,6)&&q.h[0]>=blow()-.2,Object.assign({},q,{F:0}))});
 own('12',()=>{const a=WP[7].info,b=document.getElementById('helptx').textContent;rec('12. the card and How to play say where it lands',/point|mouse/i.test(a)&&/closest|nearest/i.test(a)&&/Thunderfall|Storm/.test(b)&&/where (you|your|the) (point|mouse)|pointer/i.test(b),{a:a.slice(-500)})});
 rec('no error',!(window.__errs||[]).length,window.__errs);
}catch(e){rec('the run',false,String(e&&e.stack||e).slice(0,500))}window.__srOn=0;finish()})();
