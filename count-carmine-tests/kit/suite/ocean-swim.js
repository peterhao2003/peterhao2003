/* the swim drawing: where it acts and where it stands back, the blends, every weapon's pose, the boost, hiding; and that drawing changes nothing of P */
(function(){const out={steps:[],data:{}};const rec=(n,ok,info)=>out.steps.push({name:n,ok:!!ok,info:ok?undefined:info});
function finish(){out.errors=window.__errs;const p=document.createElement('pre');p.id='__t';p.textContent='B64['+btoa(unescape(encodeURIComponent(JSON.stringify(out))))+']';document.body.appendChild(p)}
try{window.__oqOn=1;window.__noCamp=1;const dt=1/120;
 const keys=()=>{for(const k in D)D[k]=0;for(const k in K)K[k]=0};const dn=k=>{if(!K[k])D[k]=1;K[k]=1},up=k=>{K[k]=0};
 const fresh=pre=>{localStorage.clear();readSave(1);cleanSave();readRun(1);SAVE.dsel=2;DIFF=2;for(let i=0;i<7;i++)SAVE.wf[i]=1;if(pre)pre();cleanSave();save();startPlay();cut=null;keys()};
 const ocean=(L,pre)=>{fresh(pre);setupStage(OQ_AT-1,oqDef(L||1));cut=null;P.x=400;P.y=G-100;P.on=false;P.vy=0;P.hp=P.mh;P.st=P.ms;gs.oqB.st.cd=1e9;OQPV.T=-1;return gs.oqB};
 const land=(haz)=>{fresh();setupStage(5,{s:5,kind:'normal',goal:'clear',th:haz?'lagoon':'meadow',name:'T',haz:haz||'',chest:false,forge:false});cut=null;gs.ev=null;enemies=[];P.x=400;P.y=G;P.on=true;P.vy=0};
 /* one frame: a step of play, then the hero drawn. hold: keep the height (a swimmer sinks) */
 let dmax=0,rprev=0;const fr=(hold)=>{if(gs.oqB)gs.oqB.st.cd=1e9;step(dt);if(hold!==undefined){P.y=hold;P.vy=0;P.on=false}T+=dt;DT=dt;drawP();dmax=Math.max(dmax,Math.abs(OQPV.r-rprev));rprev=OQPV.r};
 const play=(sec,hold,each)=>{for(let t=0;t<sec-1e-9;t+=dt){if(each)each(t);fr(hold)}};
 const live=()=>OQPB.filter(b=>b.l>0).length,streak=()=>fx.filter(q=>q.sf&&q.hh===46).length;

 /* 1. outside the quest nothing of mine acts */
 land();dn('d');play(.4);rec('land: the swim drawing is off',!oqpGate()&&!oqpOn()&&OQPV.T===-1&&oqpCs(7)===7&&!oqpNoFx(),{g:oqpGate()});
 P.dcd=0;dn('c');play(.05);up('c');rec('land: the dash still makes its blue streak',streak()>0,streak());up('d');
 rec('land: a swing keeps the land pose (no oqp mark)',(()=>{P.w=0;P.act='L';P.e=.1;P.sv=0;const s=swingPose();P.act='';return !s.oqp})());
 land('flood');P.y=G;dn('d');play(.4);rec('flooded lagoon: the swim drawing is off',wtY()!==null&&!oqpGate()&&OQPV.T===-1&&live()===0,{wt:wtY()});
 P.dcd=0;dn('c');play(.05);up('c');up('d');rec('flooded lagoon: the dash keeps its streak',streak()>0,streak());

 /* 2. the swim pose and its blends */
 ocean(1);dmax=0;rprev=0;play(.6,G-100);
 rec('still, off the floor: upright and a swimmer (treading)',Math.abs(OQPV.r)<.03&&OQPV.k>.95,{r:OQPV.r,k:OQPV.k});
 dn('d');play(.9,G-100);const rR=OQPV.r;rec('full speed to the right: nearly level, head to the right',rR>1&&rR<=OQP.R+.01,{r:rR});
 up('d');dn('a');let mid=0;play(.9,G-100,()=>{if(Math.abs(OQPV.r)<.15)mid=1});
 rec('turning: the body passes through upright and ends nearly level to the left',mid&&OQPV.r<-1&&P.f===-1,{r:OQPV.r,mid});
 up('a');play(.7,G-100);rec('stopping: back to upright',Math.abs(OQPV.r)<.05,{r:OQPV.r});
 rec('nothing snaps: the turn never moves more than 0.1 rad in a frame of 1/120 s',dmax<.1,{dmax});
 dn('w');play(.6);const rU=OQPV.r;up('w');rec('rising straight up: upright',Math.abs(rU)<.05,{rU});
 P.y=G-100;dn('s');play(.5);up('s');rec('diving straight down: upright',Math.abs(OQPV.r)<.05,{r:OQPV.r});
 P.y=G;P.on=true;P.vy=0;play(1);rec('standing still on the sea floor: not a swimmer (the land stance)',OQPV.k<.05&&Math.abs(OQPV.r)<.03,{k:OQPV.k,on:P.on});
 dn('d');play(.6);up('d');rec('moving along the sea floor: a swimmer again',OQPV.k>.9&&OQPV.r>.5,{k:OQPV.k,r:OQPV.r});
 {OQPV.on=1;OQPV.k=1;OQPV.s=1;const L=oqpLegs(9,9,9,9,null,'whirl').slice(),M=oqpLegs(9,9,9,9,null,'').slice();OQPV.on=0;
  rec('legs: a skill keeps the land legs, a swimmer gets the kick',L.join()==='9,9,9,9'&&M.every(x=>Math.abs(x)<1.3),{L,M})}

 /* 3. it stands back for a scene pose, a cutscene and a skill keeps the body upright */
 ocean(1);dn('d');play(.6,G-100);PZ={lean:0};T+=dt;drawP();const offPZ=!oqpOn()&&OQPV.T===-1;PZ=null;rec('a scene pose (PZ): mine stands back',offPZ);
 cut={t:0,d:1};const offC=!oqpGate();cut=null;rec('a cutscene: mine stands back',offC);
 mode='lose';const offL=!oqpGate();mode='play';rec('the Defeated panel: mine stands back',offL);up('d');

 /* 4. every weapon, light and heavy: the pose reaches the drawing, uses the ground's move, and drawing leaves P as it was */
 const seen={};const sp0=oqSP0;let lastT='',lastAir=-1;
 for(let w=0;w<7;w++)for(const k of ['L','H']){ocean(1);P.w=w;P.dg=2;play(.2,G-100);
  P.act=k;P.e=WP[w][k].h*.5;P.sv=0;P.air=1;P.did=0;P.aid=7;
  const before=JSON.stringify([P.x,P.y,P.vy,P.e,P.air,P.f,P.act,P.did,P.hp,P.st,P.sv,P.ln!==undefined]);
  let got=null;const f0=OQPOSE[w+k];OQPOSE[w+k]=s=>{const r=f0(s);got={t:r.t,oqp:r.oqp,on:OQPV.on,air:P.air,tr:r.tr,lean:r.lean};return r};
  T+=dt;DT=dt;drawP();OQPOSE[w+k]=f0;
  const after=JSON.stringify([P.x,P.y,P.vy,P.e,P.air,P.f,P.act,P.did,P.hp,P.st,P.sv,P.ln!==undefined]);
  const gnd=(w===6?SWG[6]:SWG[w])[k][0].t;
  rec('weapon '+w+' '+k+': my pose is drawn, from the ground move "'+gnd+'", and P is untouched',f0===oqpSw&&got&&got.oqp===1&&got.on===1&&got.t===gnd&&before===after&&(w!==6||got.tr===1),{got,gnd,same:before===after});
  /* after the hit moment the blade is still on its way (the water's drag): half way through what is left, a land swing is already recovering */
  if(w!==3){P.did=1;const a=WP[w][k],hp=a.h/a.t;P.e=(hp+(1-hp)*.3)*a.t;P.air=0;let q=-1;OQPOSE[w+k]=s=>{const r=f0(s);q=r.q;return r};T+=dt;drawP();OQPOSE[w+k]=f0;const ql=sp0().q;
   rec('weapon '+w+' '+k+': the sweep lasts longer than on land (30% after the hit: land done '+ql.toFixed(2)+', sea '+q.toFixed(2)+')',q<1&&q>0&&ql>=q,{q,ql})}
  P.act=''}
 {ocean(1);P.w=4;P.dg=0;P.fst=true;play(.1,G-100);P.dg=0;P.fst=true;P.act='L';P.e=.05;P.sv=0;let got=null;const f0=OQPOSE['4L'];OQPOSE['4L']=s=>{got=f0(s);return got};T+=dt;drawP();OQPOSE['4L']=f0;P.act='';
  rec('bare fists: my pose too (a jab)',got&&got.oqp===1&&got.t==='thr',got&&got.t)}
 {ocean(1);P.w=0;P.act='L';P.e=.1;P.sv=0;P.air=1;const s=swingPose();P.act='';rec('asked outside a drawing (as the suite does), swingPose gives the frame\'s pose unchanged',!s.oqp)}
 /* the bow keeps its aim in the world while the body turns */
 {OQPV.on=1;OQPV.rl=1;const a=oqpAng(.2,3,null,'');OQPV.rl=0;OQPV.on=0;rec('the bow\'s angle is turned back by the body\'s turn',Math.abs(a-(-.8))<1e-9,a)}

 /* 5. the swim boost: a pose, bubbles, no blue streak; a vampire keeps the bat dash */
 ocean(1);dn('d');play(.5,G-100);fx.length=0;const n0=live();P.dcd=0;P.st=P.ms;dn('c');fr(G-100);up('c');let rd=0,sk=0;play(.15,G-100,()=>{rd=Math.max(rd,OQPV.r);sk+=streak()});
 rec('boost: body straight and level, a ring and bubbles of mine, no blue streak',P.dash>0&&rd>1.0&&OQPV.bt>0&&live()>n0+8&&sk===0,{dash:P.dash,rd,bt:OQPV.bt,live:live(),sk});
 rec('boost: the weapon points straight ahead and the legs are together',(()=>{OQPV.on=1;const a=oqpAng(0,0,null,''),L=oqpLegs(0,0,0,0,null,'');OQPV.on=0;return a<-1.3&&Math.abs(L[0]-L[2])<.25&&L[1]<.1})());
 up('d');play(.6,G-100);
 ocean(1);P.vamp=true;dn('d');play(.3,G-100);P.dcd=0;P.st=P.ms;dn('c');fr(G-100);up('c');fr(G-100);fr(G-100);fr(G-100);const vg=oqpGate(),vs=streak();up('d');
 rec('a vampire\'s boost keeps its bat form and its streak',P.dash>0&&!vg&&vs>0,{vg,vs,d:P.dash});

 /* 6. hiding: the picture moves out to the side of the boss, P.x and P.f do not */
 {const b=ocean(1),p=gs.oqPil[1],tg=b.tg.find(o=>!o.dead),side=sgn(tg.x-p.x);P.x=p.x-side*20;P.f=-side;play(.2,G-100);dn('h');fr(G-100);up('h');play(1,G-100);
  const f1=P.f;rec('hidden: slid to the pillar\'s middle (the frame\'s rule), drawn '+OQP.HX+' px out towards the boss, facing kept for play',oqHid()&&Math.abs(P.x-p.x)<.5&&OQPV.h>.98&&Math.abs(OQPV.hd-side*OQP.HX)<=OQP.HPK+.3&&f1===-side&&OQPV.hs===side,{x:P.x,px:p.x,h:OQPV.h,hd:OQPV.hd,f1,side});
  const x0=P.x;dn(side>0?'a':'d');fr(G-100);const lv=OQPV.lv;play(.5,G-100);up('a');up('d');
  rec('leaving: a push-off ('+OQP.LV+' s), then the picture is back on the hero',!oqHid()&&lv>0&&OQPV.lv<=0&&Math.abs(OQPV.hd)<.5,{lv,hd:OQPV.hd})}

 /* 7. a hit shows: the recoil starts, and the blink of the hurt time is the game's (drawP returns early on every other twentieth of a second) */
 ocean(1);play(.3,G-100);const hp0=P.hp;hurtP(5);fr(G-100);rec('hurt: a recoil of '+OQP.HIT+' s starts and the hurt time is the game\'s',P.hp<hp0&&OQPV.hit>0&&P.hurt>0,{hit:OQPV.hit,hurt:P.hurt});
 {let drawn=0,skipped=0;const g0=g.save;for(let i=0;i<24;i++){T+=1/120;let n=0;const tr=g.translate;g.translate=function(){n++;return tr.apply(g,arguments)};drawP();g.translate=tr;if(n>3)drawn++;else skipped++}
  rec('hurt: the hero still blinks (drawn in some frames, left out in others)',drawn>3&&skipped>3,{drawn,skipped})}
 P.hurt=0;dn('f');play(.3,G-100);dn('d');play(.5,G-100);rec('blocking while moving: the body stays nearly upright so the guard faces the foe',P.blk&&Math.abs(OQPV.r)<.45,{blk:P.blk,r:OQPV.r});up('f');up('d');
 rec('no error in the ocean frame',!oqErr,oqErr);
 out.data={dmax:+dmax.toFixed(3)}
}catch(e){rec('threw',false,String(e&&e.stack||e))}finish()})();
