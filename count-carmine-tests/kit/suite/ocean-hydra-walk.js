/* ocean-hydra-walk: the Hydra walks (block oqm). The owner, 2026-12-23: "can you also allow the hyrdra to move? i think it makes the fight more intresting".
   She walks to the distance her next attack wants and never farther than her stage allows; chest, necks, heads, the circles a blow can touch, the hero's bound and
   the picture all move by the same amount; a planted foot does not slide; walking hurts nobody; an attack that is not one of her walking ones begins and goes on
   while she stands; pillars break, but three always stand and the slowest hero reaches one before the roar; the stomp hurts where slabs stand up and nowhere else;
   a fallen head throws her back; finishers and her death find her where she stands. */
(function(){
const out={steps:[],data:{}};const rec=(name,ok,info)=>out.steps.push({name,ok:!!ok,info:ok?undefined:info});
function finish(){window.__noCamp=1;out.errors=window.__errs;const p=document.createElement('pre');p.id='__t';p.textContent='B64['+btoa(unescape(encodeURIComponent(JSON.stringify(out))))+']';document.body.appendChild(p)}
try{
 window.__oqOn=1;window.__noCamp=1;window.requestAnimationFrame=()=>0;const DT=1/60,D1=out.data,M=OQM,BX0=M.BX,XR0=M.XR;
 const keys=()=>{for(const k in D)D[k]=0;for(const k in K)K[k]=0};
 const ocean=(d,pre)=>{localStorage.clear();readSave(1);cleanSave();readRun(1);SAVE.dsel=d;DIFF=d;if(pre)pre();cleanSave();save();startPlay();cut=null;keys();setupStage(OQ_AT-1,oqDef(3));cut=null;fade=0;P.x=900;P.y=G;P.on=true;P.vy=0;P.hp=P.mh;P.st=P.ms;gs.oqB.st.cd=1e9;gs.oqB.st.in=1;gs.oqT=1e6;return gs.oqB};
 const run=(sec,each)=>{let t=0;while(t<sec-1e-9){if(each&&each(t)===true)break;step(DT);t+=DT}return t};
 const over=w=>!!w.done&&!(w.last>0),safe=()=>{P.hp=P.mh;P.hurt=1;gs.oqT=1e6};
 /* stage i+1 (head i awake, the ones before it gone), she stands at x; the hero at hx, hy; slow: the slowest hero there is, with the slowest weapon */
 const at=(i,x,hx,hy,slow,d)=>{const b=ocean(d===undefined?2:d,()=>{SAVE.wf={1:1,2:1,3:1,4:1,5:1,6:1};SAVE.wl=[2]});for(let k=0;k<i;k++){b.tg[k].hp=1;hurtFoe(b.tg[k],5,'X')}run(.05,safe);gs.oqDr=[];b.st.cd=1e9;for(const h of b.st.hd)h.rr=h.wk=0;
  b.st.wa.rc=null;oqmPut(b,x,0,0);b.st.wa.far=x;b.st.wa.v=OQM.v=0;for(const f of b.st.wa.ft){f.x=x;f.s=f.l=f.air=0}oqmCrush(b);
  P.w=2;stats();if(slow)P.spd=97.1/wtSpd();P.x=hx;P.y=hy===undefined?G:hy;P.vy=0;P.hp=P.mh;P.st=P.ms;P.hurt=0;return b};
 const awake=b=>b.st.hd.find(h=>h.m===1),walk=(b,sec,x,y,each)=>{b.st.cd=1e5;run(sec,t=>{safe();P.x=x;P.y=y===undefined?G-90:y;P.vy=0;b.st.cd=1e5;return each&&each(t)});b.st.cd=1e9};

 /* ---- 1. quiet she stands ---- */
 {const b=ocean(2);run(3,()=>{safe();P.x=300});rec('a Hydra that is kept quiet stands where she stood',M.x===0&&M.y===0&&M.a===0&&OQH.BX===BX0&&OQH.XR===XR0,{x:M.x})}

 /* ---- 2. how far she comes ---- */
 {const L=[],XR=[],PL=[];for(let i=0;i<3;i++){const b=at(i,0,200);let lo=0,cr=0;walk(b,22,200,G-90,()=>{lo=Math.min(lo,M.x);if(Math.abs(OQH.XR-XR0-M.x)>1e-6||Math.abs(OQH.BX-BX0-M.x)>1e-6)cr++});L.push([Math.round(M.x),Math.round(lo)]);XR.push(cr);PL.push(gs.oqPil.map(p=>p.x))}
  D1.limits=L;D1.pillars=PL;
  rec('a hero far away: she comes as far as her stage lets her, and no farther',L.every((q,i)=>Math.abs(q[0]-M.LIM[i])<=3&&q[1]>=M.LIM[i]-.5),L);rec('her chest and the bound of the hero move with her in every picture',XR.every(q=>!q),XR);
  rec('at least three pillars always stand',PL.every(l=>l.length>=3)&&PL[2].length===3,PL)}
 {const bad=[];for(let i=0;i<3;i++)for(const hx of [700,900,1100]){const b=at(i,0,hx);walk(b,20,hx);const h=awake(b),k=OQH.PAT[i][h.n%OQH.PAT[i].length],want=clamp(hx+M.GD[k]-BX0,M.LIM[i],0);if(Math.abs(M.x-want)>27)bad.push([i,hx,k,Math.round(M.x),Math.round(want)])}
  rec('a hero nearer by: she stops at the distance her next attack wants',!bad.length,bad)}
 {const b=at(1,-400,1000);walk(b,20,OQH.XR);const g1=M.x;rec('she gives way when the hero stands too near for what she plans, but keeps the ground she has gained',g1>=-400&&g1<=-400+M.BACK+.5,{g1})}

 /* ---- 3. everything goes with her ---- */
 {const b=at(0,0,300),S0={nk:OQH.NK.map(q=>q.slice()),sl:OQH.SLP.map(q=>q.slice()),pz:b.pz.filter(z=>z.oqz).map(z=>[z.x,z.y])};oqmPut(b,-237,0,0);const n=(A,B)=>A.every((q,i)=>Math.abs(B[i][0]-q[0]+237)<1e-6&&Math.abs(B[i][1]-q[1])<1e-6);
  rec('necks, sleeping heads and the circles of her body move by the same amount as her chest',n(S0.nk,OQH.NK)&&n(S0.sl,OQH.SLP)&&S0.pz.length>4&&n(S0.pz,b.pz.filter(z=>z.oqz).map(z=>[z.x,z.y])),{pz:S0.pz.length});
  /* the picture: the same dots, 237 units further left */
  const pic=(x,f)=>{oqmPut(b,x,0,0);for(const q of b.st.wa.ft)q.x=x;if(f)f();const c=document.createElement('canvas');c.width=640;c.height=400;const x2=c.getContext('2d',{willReadFrequently:true}),g0=g,c0=cam;g=x2;cam=1400+x;b.fx=[];try{x2.translate(-(1400+x),0);oqmBody(b,0)}finally{g=g0;cam=c0}return x2.getImageData(0,0,640,400).data};
  const A=pic(0),B=pic(-237),C=pic(0,()=>{M.y=1e-4});let ab=0,ac=0,ink=0;for(let i=0;i<A.length;i+=4){if(A[i+3]>200)ink++;if(Math.abs(A[i]-B[i])+Math.abs(A[i+1]-B[i+1])+Math.abs(A[i+2]-B[i+2])+Math.abs(A[i+3]-B[i+3])>24)ab++;if(Math.abs(A[i]-C[i])+Math.abs(A[i+1]-C[i+1])+Math.abs(A[i+2]-C[i+2])+Math.abs(A[i+3]-C[i+3])>90)ac++}M.y=0;D1.pic={ink,ab,ac};
  rec('her picture is the same wherever she stands',ink>40000&&ab<60,{ink,ab});rec('put together from trunk and legs she looks as she does in one piece',ac<ink*.012,{ink,ac})}

 /* ---- 4. her feet ---- */
 {const b=at(2,0,300);let slide=0,far=0,steps=[0,0,0,0],air=0,n=0;const F=b.st.wa.ft;let q=F.map(f=>[f.x,f.s]);
  walk(b,26,300,G-90,t=>{if(t>14)P.x=OQH.XR;F.forEach((f,i)=>{if(!f.s&&!q[i][1]&&Math.abs(f.x-q[i][0])>(Math.abs(M.v)>4?.02:.15)&&Math.abs(q[i][0]-M.x)<57)slide++;if(f.s===2&&q[i][1]!==2)steps[i]++;far=Math.max(far,Math.abs(f.x-M.x));q[i]=[f.x,f.s]});const up=F.filter(f=>f.s===2).length;air=Math.max(air,up);n++});D1.feet={slide,far:Math.round(far),steps,air};
  rec('a foot that stands does not slide',slide===0,{slide});rec('all four feet step, no leg is stretched too far, at most two are in the air',steps.every(s=>s>=6)&&far<=58.5&&air===2,{steps,far,air});
  run(2.5,safe);rec('when she stops she puts all four feet under her again',F.every(f=>!f.s&&Math.abs(f.x-M.x)<1.6),F.map(f=>Math.round(f.x-M.x)))}

 /* ---- 5. walking hurts nobody ---- */
 {const b=at(2,0,1400);b.st.cd=1e5;const hp=P.hp;let inn=0,mv=0;run(9,()=>{P.x=Math.max(P.x,OQH.XR-1);gs.oqT=1e6;b.st.cd=1e5;if(P.x>OQH.XR+.01)inn++;mv=Math.min(mv,M.x)});
  rec('she pushes a hero who stands at her chest before her and does not hurt them',P.hp===hp&&inn===0,{hp,now:P.hp,inn});
  const b2=at(2,0,300);b2.st.cd=1e5;const h2=P.hp;run(16,()=>{gs.oqT=1e6;b2.st.cd=1e5;P.x=Math.min(OQH.XR,1100)});rec('also when she walks up to one who stands still',P.hp===h2&&M.x<-150,{x:M.x})}

 /* ---- 6. whole fights: when she walks and when she stands ---- */
 {const R=RNG(77),S=[];let mvS=0,st0=0,out1=0,nan=0,pil=9,brk=0,seen=new Set(),hid=0;const who={};
  for(let i=0;i<3;i++){const b=at(i,0,600);b.st.cd=.4;let go=0,a0=null,dir=1,x0=0;run(75,t=>{safe();if((go-=DT)<=0){go=.4+R()*1.2;dir=R()<.5?-1:1;P.y=G-R()*170}P.x=clamp(P.x+dir*200*DT,10,OQH.XR);P.vy=0;const h=awake(b);if(!h)return true;const a=h.a;
    if(a&&a!==a0){seen.add(a.f);if(!M.GO[a.f]){st0++;if(Math.abs(b.st.wa.v)>=.5&&a.f!=='stomp'&&a.f!=='ram')out1++}x0=M.x}a0=a;
    if(a&&!M.GO[a.f]&&a.f!=='stomp'&&a.f!=='ram'&&!b.st.wa.rc&&Math.abs(M.x-x0)>.75){mvS++;who[a.f]=(who[a.f]||0)+1}
    if(![M.x,M.y,M.a,OQH.XR,h.x,h.y].every(Number.isFinite))nan++;if(M.x<M.LIM[b.st.stg-1]-.5||M.x>.01)brk++;pil=Math.min(pil,gs.oqPil.length)})}
  D1.fights={attacks:[...seen],standing:st0,pil};
  rec('in three long fights every attack comes, also the stomp',[].concat(...OQH.PAT).every(k=>seen.has(k)),[...seen]);
  rec('an attack that is not a walking one begins only when she stands, and she stands until it is over',st0>12&&out1===0&&mvS===0,{st0,out1,mvS,who});
  rec('she keeps inside her bounds, all her numbers stay numbers, three pillars stand',brk===0&&nan===0&&pil>=3,{brk,nan,pil})}

 /* ---- 7. pillars ---- */
 {const b=at(0,-120,1310);press('h');run(.1);rel('h');const h0=!!P.oqHid&&P.oqPx===1310,n0=gs.oqPil.length;oqmPut(b,-139,0,0);run(.05,()=>{gs.oqT=1e6});const h1=!!P.oqHid;oqmPut(b,-146,0,0);run(.1,()=>{gs.oqT=1e6});rec('a pillar her claws reach breaks, and a hero hidden behind it stands in the open',h0&&h1&&n0===5&&gs.oqPil.length===4&&!P.oqHid&&gs.oqStp.length===1,{h0,n0,n:gs.oqPil.length,hid:P.oqHid});
  fade=0;draw();rec('the falling pillar and its stump are drawn without an error',!oqErr,oqErr)}
 {const bad=[];let n=0;D1.hide={};for(const [i,X] of [[0,[0,-60,-141,-143,-310]],[1,[-143,-300,-420]],[2,[-143,-431,-433,-590]]])for(const x of X)for(const back of [0,330]){const b=at(i,x,0,G,1);P.x=OQH.XR-back;const h=awake(b);oqhGo(b,h,'hide');const w=gs.oqW[0];press('r');run(.05);rel('r');const a0=P.act,T=w.m;
   run(8,()=>{gs.oqT=1e6;if(over(w))return true;const p=gs.oqPil.slice().sort((m,q)=>Math.abs(m.x-P.x)-Math.abs(q.x-P.x))[0];K.a=K.d=0;if(P.oqHid)return;if(Math.abs(p.x-P.x)<OQ_HIDR-6){if(!K.h)press('h');else rel('h')}else K[p.x>P.x?'d':'a']=1});keys();n++;D1.hide[x]=+T.toFixed(2);
   if(a0!=='H'||w.res!==4||P.hp!==P.mh)bad.push([i,x,back,a0,w.res,Math.round(P.x)])}
  rec('wherever she stands, a slow hero in the longest heavy swing reaches a pillar before the roar ('+n+' tries)',!bad.length,bad);
  /* the slowest of all: full armor (about 41 px a second under water), who may dash; and somebody quick is not kept waiting */
  const bad2=[];let long=0;for(const x of [0,-143,-300,-433,-590]){const b=at(x<-420?2:1,x,0,G);for(const k of ['helm','chest','legs','boots']){SAVE.ar[k]=1;if(!SAVE.aw.includes(k))SAVE.aw.push(k)}stats();P.hp=P.mh;P.x=OQH.XR;const h=awake(b),v=P.spd*wtSpd();oqhGo(b,h,'hide');const w=gs.oqW[0];press('r');run(.05);rel('r');long=Math.max(long,w.m);
   run(9,()=>{gs.oqT=1e6;if(over(w))return true;const p=gs.oqPil.slice().sort((m,q)=>Math.abs(m.x-P.x)-Math.abs(q.x-P.x))[0];K.a=K.d=0;if(P.oqHid)return;if(Math.abs(p.x-P.x)<OQ_HIDR-6){if(!K.h)press('h');else rel('h')}else{K[p.x>P.x?'d':'a']=1;if(!P.act&&P.dcd<=0&&!(P.dash>0)&&Math.abs(p.x-P.x)>90)D.c=.12}});keys();if(v>60||w.res!==4)bad2.push([x,+v.toFixed(1),+w.m.toFixed(2),w.res,Math.round(P.x)])}
  D1.hideArmor=+long.toFixed(2);rec('also in full armor, with a dash whenever there is one',!bad2.length&&long<=6.51,bad2);
  {const b=at(0,0,1310);const h=awake(b);oqhGo(b,h,'hide');rec('whoever stands beside a pillar gets the usual '+OQH.A.hide.t+' s',gs.oqW[0].m===OQH.A.hide.t,gs.oqW[0].m)}}

 /* ---- 8. the stomp ---- */
 {const A=OQH.A.stomp,go=(x,hx,hy,slow)=>{const b=at(0,x,0,G,slow);P.x=hx;P.y=hy;const h=awake(b);oqhGo(b,h,'stomp');const a=h.a;return{b,h,a,W:gs.oqW.slice(),x1:a.x1,xe:a.xe}};
  const hitAt=(d,y)=>{let r=go(-60,300,y);const hx=r.x1-d;let t0=null,t=null,hits=0,hp=P.hp;P.x=hx;run(4.2,()=>{P.x=hx;P.y=y;P.vy=0;P.hurt=0;gs.oqT=1e6;if(r.W[0].done&&t0===null)t0=r.b.t;if(P.hp<hp){hits++;hp=P.hp;if(t===null)t=r.b.t-t0}});return{d,t:t===null?null:+t.toFixed(3),hits}};
  const F=[20,60,150,300,500,690].map(d=>hitAt(d,G));D1.stomp=F;
  rec('stomp: it hits a hero on the floor under her feet at once, and one farther away when the ridge gets there',F.every(q=>q.hits>=1)&&F[0].t<.03&&F.slice(2).every(q=>q.t>=(q.d-10)/A.v-.035&&q.t<=(q.d+30)/A.v+.05),F);
  rec('each of its two hits hurts once only',F.every(q=>q.hits<=(q.d<A.nr+12?2:1)),F);
  const U=[150,300,600].map(d=>hitAt(d,G-A.h-6)),V=hitAt(40,G-A.nh-6),Z=hitAt(A.nr+A.far+40,G),N=hitAt(40,G-A.h-6);
  rec('above the ridge and above her landing nobody is hit, nor beyond its reach',U.every(q=>!q.hits)&&!V.hits&&!Z.hits&&N.hits===1,{U,V,Z,N});
  const Q=[];for(const d of [10,120,400]){const r=go(-100,300,G,1);P.x=r.x1-d;press('r');run(.05);rel('r');const a0=P.act;run(5,()=>{gs.oqT=1e6;if(r.W.every(over))return true;if(P.act)return;K.w=1;if(P.y>r.W[0].y-6&&!(D.w>0)&&P.vy>-60)D.w=.15});keys();Q.push([d,a0,r.W.map(w=>w.res),P.hp===P.mh])}
  rec('the slowest hero ends a heavy swing on the floor and still swims above it',Q.every(q=>q[1]==='H'&&q[3]),Q);
  /* where she comes down is what was marked */
  {const r=go(-60,300,G-150),lim=M.LIM[0];run(4.5,()=>{safe();P.x=300});rec('she lands where the mark said, at most '+M.LUNGE+' further on',Math.abs(BX0+M.x-r.x1)<1&&M.x<-60&&M.x>=lim-.5&&-60-M.x<=M.LUNGE+.5,{x:M.x,x1:r.x1})}
  {const r=go(M.LIM[0],300,G-150);run(4.5,()=>{safe();P.x=300});rec('at her farthest place she comes down on the spot',Math.abs(M.x-M.LIM[0])<.5,{x:M.x})}
  {const r=go(-60,300,G-150);let up=0;run(1.5,()=>{safe();P.x=300;up=Math.max(up,M.a)});const f=b=>b.st.wa.ft.map(q=>q.air);const a=f(r.b);r.b.tg[0].hp=1;hurtFoe(r.b.tg[0],5,'X');run(3.5,safe);rec('a head that falls while she stands on her hind legs brings her down on all fours',up>.25&&a[0]===1&&f(r.b).every(q=>!q)&&Math.abs(M.a)<.01&&Math.abs(M.y)<.5,{up,a,f:f(r.b),m:M.a})}}

 /* ---- 9. thrown back; what lies on the floor ---- */
 {const b=at(0,-300,500);b.tg[0].hp=1;hurtFoe(b.tg[0],5,'X');run(2.2,safe);const x1=M.x;rec('a fallen head throws her back',Math.abs(x1+300-M.RUN)<2,{x1});
  const b2=at(0,0,300);gs.oqDr=[];dropDagger(OQH.XR-40,G);const dr=drops[drops.length-1];walk(b2,16,250);rec('what lies on the floor before her she pushes along',!dr||dr.x<=OQH.XR-7.9&&M.x<-150,{x:dr&&dr.x,xr:OQH.XR})}
 {at(2,-500,300);setupStage(OQ_AT-1,oqDef(3));cut=null;rec('a new fight begins with her at the wall and five pillars',M.x===0&&OQH.XR===XR0&&OQH.BX===BX0&&gs.oqPil.length===5&&!gs.oqStp.length,{x:M.x,n:gs.oqPil.length})}

 /* ---- 10. her end where she stands: the finisher and her death ---- */
 {const bad=[];let n=0;window.__noCamp=0;for(const w of [0,1,2,3,4,5,6,7,'fists']){const b=at(2,-430,900);window.__noCamp=0;if(w!=='fists')P.w=w;P.fst=w==='fists'?.2:0;const o=b.tg[2];P.x=OQH.XR-20;o.hp=1;scErr='';oqErr='';hurtFoe(o,9,'H');const s0=!!SCN;let t=0,maxT=0,i=0;while(t<24&&!(cleared&&!SCN)){step(DT);t+=DT;gs.oqT=1e6;if(i++%6===0){fade=0;g.setTransform(1,0,0,1,0,0);draw()}}n+=s0?1:0;
   if(scErr||oqErr||!cleared||Math.abs(M.x+430)>1)bad.push([w,scErr,oqErr,cleared,Math.round(M.x),+t.toFixed(1)]);oqErr='';scErr=''}window.__noCamp=1;D1.fin=n;
  rec('with every weapon her end plays where she stands, without an error',!bad.length,bad)}

 {const b=at(2,-430,900),one=()=>{const c=document.createElement('canvas');c.width=900;c.height=400;const x2=c.getContext('2d',{willReadFrequently:true}),g0=g,c0=cam;g=x2;cam=1000;try{x2.translate(-1000,0);oqmStumps()}finally{g=g0;cam=c0}return x2.getImageData(0,0,900,400).data},
   dif=(p,q)=>{let n=0;for(let i=3;i<p.length;i+=4)if(Math.abs(p[i]-q[i])>30)n++;return n};
  gs.oqStp=[{x:1310,k:0,t:b.t-.3}];const a=one();oqmCalm(b);const a2=one();T+=.4;const m=one();T+=2;const z=one();gs.oqStp=[{x:1310,k:0,t:b.t-99}];const full=one(),r=[dif(a,a2),dif(a,m),dif(m,z),dif(z,full)];
  rec('a pillar in mid-fall goes on falling while a scene plays',r[0]<60&&r[1]>400&&r[2]>400&&!r[3],r)}

 /* ---- 11. no dice ---- */
 {const src=[oqmT,oqmPut,oqmNew,oqmCalm,oqmStands,oqmHideT,oqmWant,oqmRear,oqmStep,oqmDown4,oqmLand,oqmRecoil,oqmThud,oqmFeet,oqmCrush,oqmLunge,hbFar,hbShade,hbLimb,hbToes,hbLeg,hbLay,oqmLeg,oqmBody,oqmStumps,hyFlag,hyRidge,hyDome,hyCrown,oqmFxDraw].map(String).join('\n');rec('neither her steps nor her pictures throw dice',!/\brnd\(|Math\.random|getImageData|shadowBlur/.test(src))}
 rec('no error inside an oq hook',!oqErr,oqErr);
}catch(e){rec('threw',false,String(e&&e.stack||e))}
finish()})();
