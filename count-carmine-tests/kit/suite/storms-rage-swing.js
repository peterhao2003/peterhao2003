/* Storm's Rage's own two-handed swings (the owner: "make a better animation for the new weapons", chosen as heavy two-handed swings; 2026-12-21).
   Real play, frame by frame, for each light and heavy attack, on the ground, in the air, facing either way and in a run of light attacks: from the first
   frame until it is back at rest both hands are on the haft and each within reach of its shoulder (an arm is two 8.3 px segments), the far hand
   further up the haft, and neither the hands nor the axe jump. When a blow lands is as before, and a heavy chop is down in the ground as its bolt
   strikes. Raised for the heavy chop, the hands are above the face. The axe (weapon 2) keeps its own swings. Nothing of the swing is kept in P (the save). */
(function(){const out={steps:[],data:{}};const rec=(n,ok,info)=>out.steps.push({name:n,ok:!!ok,info:ok?undefined:info});
function finish(){out.errors=window.__errs;const p=document.createElement('pre');p.id='__t';p.textContent='B64['+btoa(unescape(encodeURIComponent(JSON.stringify(out))))+']';document.body.appendChild(p)}
try{window.__noCamp=1;window.__noFast=1;window.requestAnimationFrame=()=>0;window.__srOn=1;
 localStorage.clear();readSave(1);cleanSave();SAVE.wf={1:1,2:1,3:1,4:1,5:1,6:1,7:1};SAVE.wl=[7,2];SAVE.she='';save();readRun(1);startPlay();cut=null;SCN=null;goalStep=()=>{};
 setupStage(5,{s:5,kind:'normal',goal:'clear',th:'meadow',name:'T',haz:'',chest:false,forge:false});cut=null;enemies=[];gs.ev=null;eshots=[];zones=[];PL=[];fade=0;flash=0;shake=0;
 const keys=()=>{for(const k in D)D[k]=0;for(const k in K)K[k]=0};let ts=performance.now();last=ts;const fr=n=>{for(let i=0;i<n;i++){ts+=1000/60;hst=0;frame(ts)}};
 const hero=(w,f,air)=>{keys();enemies=[];bolts=[];blasts=[];zones=[];eshots=[];P.w=w;stats();P.hp=P.mh=5000;P.st=P.ms;P.x=400;P.y=G;P.on=true;P.vy=0;P.vx=0;P.f=f;P.act='';P.sk0='';P.blk=0;P.dash=0;P.hurt=0;P.e=0;P.cds=P.cds.map(()=>0);P.srX=null;P.srBk=0;P.acd=0;fr(24);
  if(air){P.y=G-150;P.on=false;P.vy=-60;P.acd=9}P.lat=0};
 const ds=(a,b)=>Math.hypot(a[0]-b[0],a[1]-b[1]);
 /* one attack from its key to the rest again; sv: which one of its row */
 const play=(k,sv,f,air,more)=>{hero(7,f,air);const n=k==='e'?3:2;P.cmb=(sv+n-1)%n;P.hv=(sv+1)%2;D[k]=.15;
  const r={free:0,far:0,over:0,jump:0,turn:0,hit:null,at:null,top:0,v:null,n:0},WQ=WP[7][k==='e'?'L':'H'];let p0=null,e0=0,ended=0;
  for(let i=0;i<(more?70:80);i++){if(air)P.vy=Math.min(P.vy,50);P.st=P.ms;if(more&&i%6===5)D.e=.15;fr(1);const h=P.srHd;if(!P.act&&!more&&i>5&&++ended>14)break;
   if(P.act&&r.v===null)r.v=P.sv;r.n++;
   if(P.act&&P.did&&r.hit===null)r.hit=+P.e.toFixed(3);
   if(!h||h.u<.99){r.free++;continue}
   const q=Math.atan2(h.b[1]-h.f[1],h.b[0]-h.f[0]);r.far=Math.max(r.far,ds(h.f,h.sf),ds(h.b,h.sb));if(ds(h.f,h.b)<4.5)r.over++;
   if(p0){r.jump=Math.max(r.jump,ds(h.f,p0.f));let t=Math.abs(q-p0.q);if(t>PI)t=TAU-t;r.turn=Math.max(r.turn,t)}p0={f:h.f,q};
   if(P.act&&!P.did)r.top=Math.min(r.top,Math.max(h.f[1],h.b[1]));
   if(P.act&&P.did&&r.at===null)r.at=+q.toFixed(2)}
  return r};
 const R={},want={L:WP[7].L.h,H:WP[7].H.h};
 for(const f of [1,-1])for(const air of [0,1]){for(let v=0;v<3;v++)R[(air?'air ':'ground ')+'light '+v+(f<0?' left':'')]=play('e',v,f,air);for(let v=0;v<2;v++)if(!air||!v)R[(air?'air ':'ground ')+'heavy '+v+(f<0?' left':'')]=play('r',v,f,air)}
 R['a run of light attacks']=play('e',0,1,0,1);out.data.swings=R;const N=Object.keys(R),bad=c=>N.filter(n=>!c(R[n])).map(n=>[n,R[n]]);
 let b=bad(r=>r.n>20&&r.free===0);rec('1. both hands are on the haft from the first frame of every swing until it is at rest again ('+N.length+' swings, both ways)',N.length===19&&!b.length,b);
 b=bad(r=>r.far<=16.6);rec('2. each hand stays within reach of its shoulder (16.6)',!b.length,b);
 b=bad(r=>r.over===0);rec('3. the hands stay apart on the haft (4.5 px or more)',!b.length,b);
 b=bad(r=>r.jump<=11&&r.turn<=1.35);rec('4. nothing jumps: a hand moves 11 px at most between two frames, the axe turns 1.35 at most (its strike)',!b.length,b);
 b=N.filter(n=>{const w=want[/heavy/.test(n)?'H':'L'];return !(R[n].hit>=w-.001&&R[n].hit<w+1/60+.002)}).map(n=>[n,R[n].hit]);rec('5. every blow lands when it did before ('+want.L+' s and '+want.H+' s into the attack)',want.L===.15&&want.H===.58&&!b.length,b);
 b=['ground heavy 0','ground heavy 0 left'].filter(n=>!(R[n].at>-.75));rec('6. the heavy chop is down as its bolt strikes',!b.length,b.map(n=>R[n]));
 b=['ground heavy 0','ground heavy 0 left'].filter(n=>!(R[n].top<=-52));rec('7. raised for the heavy chop, both hands are above the face (52 or more over the feet)',!b.length,b.map(n=>R[n]));
 /* the axe's own rows, and a held axe in one hand as before */
 rec('8. the axe keeps its own swings: no row is shared, none of its rows is two-handed',SWG[7]!==SWG[2]&&SWGA[7]!==SWGA[2]&&![SWG[2],SWGA[2]].some(s=>[...s.L,...s.H].some(v=>v.s2||SWG[7].L.includes(v)||SWG[7].H.includes(v)))&&JSON.stringify(SWG[2].L[0])==='{"t":"arc","a0":-2.3,"a1":1.05,"a2":0.6,"lg":5}',SWG[2]);
 hero(2,1);D.e=.15;let two=0;for(let i=0;i<20;i++){fr(1);if(P.srHd)two++}rec('9. the axe is still swung in one hand',two===0,two);
 rec('10. how the axe is held is not kept in the hero (P goes into the save)',!Object.keys(P).some(k=>/^s2/.test(k)),Object.keys(P).filter(k=>/^s2/.test(k)));
}catch(e){out.steps.push({name:'ran to the end',ok:false,info:String(e&&e.stack||e).slice(0,600)})}finish()})();
