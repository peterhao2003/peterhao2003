/* the Hydra's other parts (the owner, 2026-12-23: "if you hit hydras head it does current damge any other part does 25% less"): necks, sleeping heads, body and tail can be struck; such a
   blow costs the head that is awake three quarters of what it would have lost. One blow that reaches both counts once, for the head. What flies and is stopped by another part, and
   comes back, is made up for. For aiming only the head counts */
(function(){const out={steps:[],data:{}};const rec=(n,ok,info)=>out.steps.push({name:n,ok:!!ok,info:ok?undefined:info});
function finish(){out.errors=window.__errs;const p=document.createElement('pre');p.id='__t';p.textContent='B64['+btoa(unescape(encodeURIComponent(JSON.stringify(out))))+']';document.body.appendChild(p)}
window.requestAnimationFrame=()=>0;
try{window.__noCamp=1;const DT=1/60,near=(a,b,e)=>Math.abs(a-b)<=(e||1e-6),keys=()=>{for(const k in D)D[k]=0;for(const k in K)K[k]=0};
 const lair=(w,L)=>{localStorage.clear();readSave(1);cleanSave();SAVE.oq=4;readRun(1);for(const q of [1,2,3,4,5,6,7])SAVE.wf[q]=1;SAVE.wl=[w,w?0:1];SAVE.dsel=2;DIFF=2;save();startPlay();setupStage(OQ_AT-1,oqDef(L||3));cut=null;gs.ev=null;fade=0;P.w=w;P.bo={};stats();P.crit=0;P.mh=P.hp=9000;P.ms=P.st=900;keys();
  const b=gs.oqB;if(b.st)b.st.cd=1e9;if(!L||L===3)b.st.in=1;return b};
 /* the awake head is held at hd; the hero stands at x and does fn; what the head loses, blow by blow */
 const strikeAt=(w,x,hd,fn,sec)=>{const b=lair(w),h=b.st.hd[0],hold=()=>{h.x=h.tx=hd[0];h.y=h.ty=G+hd[1];h.o.oqx=h.o.x=h.x;h.o.oqy=h.o.y=h.y};P.x=x;P.y=G;P.f=1;P.on=true;hold();oqhPlace(b);const L=[];let last=h.o.hp;fn(b,h);
  for(let t=0;t<(sec||1.6);t+=DT){T+=DT;P.hp=P.mh;P.hurt=1;P.st=P.ms;hold();step(DT);keys();if(h.o.hp<last-1e-9){L.push(+(last-h.o.hp).toFixed(2));last=h.o.hp}}return{L,sum:L.reduce((a,b)=>a+b,0),b,h}};
 const NEAR=[1400,-60],FAR=[900,-300];
 {const R={},bad=[];for(let w=0;w<8;w++)for(const k of ['e','r']){const go=()=>{D[k]=.15},a=strikeAt(w,1330,NEAR,go).L,c=strikeAt(w,1455,FAR,go).L,d=strikeAt(w,1455,[1500,-60],go).L;R[w+k]=[a,c,d];if(!a.length||!c.length||!near(c[0]/a[0],OQH.PART,.03)||!near(d[0],a[0],a[0]*.03)||d.length>a.length)bad.push(w+k)}out.data.blows=R;
  rec('light and heavy, all eight weapons: another part gives exactly 75% of the head, and a blow that reaches both counts once, for the head',!bad.length&&OQH.PART===.75,{bad,R})}
 {const b=lair(0),L=foes(),Z=foes(1);rec('for aiming there is the awake head alone; for blows the other parts too',L.length===1&&L[0]===b.st.hd[0].o&&Z.length>L.length+10&&Z.filter(o=>o.oqPt).every(o=>o.oq===b),{aim:L.length,strike:Z.length});
  let oth=[];for(const l of [1,2]){const q=lair(0,l);oth.push(q.key+' '+(q.pz?q.pz.length:0)+' '+(foes(1).length-foes().length))}rec('the crab and the serpent have no such parts',oth.join()==='crab 0 0,serp 0 0',oth)}
 /* the parts lie where the beast is drawn: along the necks, on the body */
 {const b=lair(0);for(let i=0;i<30;i++){P.hp=P.mh;P.hurt=1;T+=DT;step(DT)}const bad=[];for(const z of b.pz){if(z.off)continue;if(z.oqN!==undefined&&z.oqV>=0){const h=b.st.hd[z.oqN],p=hbNeckPts(h,0)[z.oqV];if(!near(z.x,p.x,3)||!near(z.y,p.y,3))bad.push([z.oqN,z.oqV,z.x|0,p.x|0])}else if(z.oqN===undefined&&(z.x<1480||z.x>2000||z.y<G-330||z.y>G+10))bad.push([z.x|0,z.y|0])}rec('every part lies on what is drawn: on its neck, or on the body',!bad.length&&b.pz.length>12,bad)}
 /* a beaten head's neck is gone */
 {const q=strikeAt(2,1452,[1420,-230],(b,h)=>{h.o.hp=4;D.r=.15},2.4),st=q.b.st;const on=q.b.pz.filter(z=>z.oqN===0&&!z.off),nk=OQH.NK[0];rec('a blow on the body can bring the head down: it falls, the next one wakes, and of its neck only the stump can still be struck',st.hd[0].m===2&&st.hd[1].m===1&&on.length===1&&Math.hypot(on[0].x-nk[0],on[0].y-G-nk[1])<30,{m:st.hd.map(h=>h.m),on:on.length})}
 /* daggers and the axe come home */
 {const b=lair(4),h=b.st.hd[0];P.x=1440;P.y=G;P.f=1;const n0=P.dg;let mn=9;for(let t=0;t<6;t+=DT){h.x=h.tx=1420;h.y=h.ty=G-230;h.o.oqx=h.o.x=h.x;h.o.oqy=h.o.y=h.y;T+=DT;P.hp=P.mh;P.hurt=1;keys();if(t<.02||t>.5&&t<.52)D.q=1;if(t>1.2&&t<3.4)K.d=1;if(t>=3.4&&t<5.6)K.a=1;step(DT);mn=Math.min(mn,P.dg)}
  rec('daggers thrown into the body drop where the hero can fetch them',n0===2&&mn<2&&P.dg===2&&drops.every(d=>d.x<=b.def.xr),{n0,mn,dg:P.dg,drops:drops.map(d=>d.x|0)})}
 {const q=strikeAt(7,1330,[1420,-230],()=>{},.12);let st=[];const b=q.b,h=q.h;for(let t=0;t<4;t+=DT){h.x=h.tx=1420;h.y=h.ty=G-230;h.o.oqx=h.o.x=h.x;h.o.oqy=h.o.y=h.y;T+=DT;P.hp=P.mh;P.hurt=1;P.st=P.ms;keys();if(t<.02||t>2&&t<2.02)D.q=1;step(DT);const x=P.srX,s=x?x.s+(x.o&&x.o.oqPt?' part':''):'hand';if(st[st.length-1]!==s)st.push(s)}
  rec('Storm\'s Rage thrown at the foot of the Hydra sticks there and comes back to the hand when it is called',st.includes('stuck part')&&st[st.length-1]==='hand'&&h.o.hp<h.o.mh,{st})}
}catch(e){rec('THE TEST THREW',false,String(e&&e.stack||e).slice(0,900))}
finish()})();
