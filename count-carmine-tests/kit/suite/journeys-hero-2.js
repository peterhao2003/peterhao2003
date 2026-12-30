/* The owner, 2026-12-24: "find bugs specially with anuimation or missedplased assersories".
   The hero in the journeys between the isles (this file: ferry, rest, keep, windmill, river, lava, gate), played by the real loop at 60 pictures a second: both weapons he carries are on him in every picture, each once
   (before, the one from his hand was gone for 5 s in the windmill journey and 7 s in the river journey); neither his hands, his feet, his head, his hips nor the point of
   the weapon jump from one place to another in one picture; no arm is longer than an arm.
   2.15.0: the legs are drawn HXLK (1.25) times as wide, so a foot travels that much further in the same step: the limits for a foot (10 px) are taken times HXLK. */
(function(){const out={steps:[],data:{}};const rec=(n,ok,info)=>out.steps.push({name:n,ok:!!ok,info:ok?undefined:info});
function finish(){out.errors=window.__errs;const p=document.createElement('pre');p.id='__t';p.textContent='B64['+btoa(unescape(encodeURIComponent(JSON.stringify(out))))+']';document.body.appendChild(p)}
window.requestAnimationFrame=()=>0;
try{window.__noCamp=1;window.__noFast=1;
 /* the game by its real loop, 60 pictures a second, with real keys */
 let ts=1e6;const kev=(t,k)=>document.body.dispatchEvent(new KeyboardEvent(t,{key:k,bubbles:true,cancelable:true})),down=k=>kev('keydown',k),up=k=>kev('keyup',k);
 const frames=(sec,each)=>{for(let t=0;t<sec-1e-9;t+=1/60){if(each&&each(t)===true)break;ts+=1000/60;frame(ts)}},hit=k=>{down(k);frames(1/60);up(k)},keysUp=()=>{for(const k in D)D[k]=0;for(const k in K)K[k]=0};
 const fresh=(w,w2,o)=>{localStorage.clear();readSave(1);cleanSave();readRun(1);for(let k=1;k<8;k++)SAVE.wf[k]=1;SAVE.oq=7;SAVE.wl=[w,w2];SAVE.race=o&&o.race||'human';if(SAVE.race!=='human')SAVE.races=[SAVE.race];SAVE.dsel=0;DIFF=0;cleanSave();save();keysUp();scErr='';oqErr='';startPlay();cut=null;fade=0;lastMode=mode;P.w=w;stats();P.hp=P.mh;P.st=P.ms};
 const empty=d=>{setupStage(5,Object.assign({s:5,kind:'normal',goal:'clear',th:'meadow',name:'Test',haz:'',chest:false,forge:false},d||{}));cut=null;gs.ev=null;fade=0;enemies=[];zones=[];eshots=[];chests=[];PL=[];P.x=600;P.y=G;P.on=true;P.vy=0;P.f=1;P.hurt=0;P.dg=2;P.srX=null;P.cds=P.cds.map(()=>0);P.cdt=P.cdt.map(()=>0)};
 const JL=[['jcFerry','sunset','highsky'],['jcRest','meadow','meadow','rest'],['jdKeep','meadow','castle'],['jdMill','meadow','sunset'],['jdRiver','meadow','autumn'],['lava','meadow','volcano'],['jcGate','meadow','castle','mini',{s:4,kind:'mini',goal:'mini',mini:'warlord'}]],
  JP=[[1,0],[3,2],[5,4],[7,3],[2,6],[4,3],[0,5]];
 /* the hero as each picture shows him, measured in his own frame */
 let Q=null,LOG=[];const own=(x,y)=>{const m=g.getTransform(),o=Q.o,k=Math.hypot(o.a,o.b)||1;return[(m.a*x+m.c*y+m.e-o.e)/k,(m.b*x+m.d*y+m.f-o.f)/k]};
 {const w0=weapon2;let on=0;weapon2=function(x,y,a,w,off,cnt){if(Q&&g.globalAlpha>.75){Q.n[w]=(Q.n[w]||0)+(w===4&&cnt!==1?2:1);if(!on&&w===P.w){const L=[50,60,45,0,24,55,60,50][w];Q.tip=own(x+Math.cos(a)*L,y+Math.sin(a)*L)}}return w0.apply(this,arguments)};
  if(typeof stowPic==='function'){const p0=stowPic;stowPic=function(w,by,n){if(n<0){const q=Q;Q=null;try{return p0.apply(this,arguments)}finally{Q=q}}on++;try{return p0.apply(this,arguments)}finally{on--}}}
  const g0=hxGaunt;hxGaunt=function(ex,ey,hx,hy){if(Q){const p=own(hx,hy),L=Math.hypot(hx-ex,hy-ey)*2;Q.arm=Math.max(Q.arm||0,L);if(!Q.back)Q.back=p;else Q.front=p}return g0.apply(this,arguments)};
  const l0=hxLeg;hxLeg=function(x,y,t,k,L,fr){if(Q){Q[fr?'foot':'foot2']=own(x-Math.sin(t)*11-Math.sin(t+k)*13,y+Math.cos(t)*11+Math.cos(t+k)*13);if(fr)Q.hips=own(x,y)}return l0.apply(this,arguments)};
  const s0=hxScarf;hxScarf=function(){if(Q)Q.head=own(0,-50);return s0.apply(this,arguments)};
  const j0=jnHero;jnHero=function(x,y,o){Q={n:{},o:g.getTransform(),t:cut?cut.t:0,f:o&&o.f||1};try{return j0.apply(this,arguments)}finally{LOG.push(Q);Q=null}}}
 const LIM={tip:22,front:10,back:10,foot:10*HXLK,foot2:10*HXLK,head:7,hips:6},def=(s,t,gl)=>({s,kind:'normal',goal:gl||'clear',th:t,name:'T',haz:'',chest:false,forge:false}),RS={};window.__noCamp=0;
 JL.forEach(([k,o,t,gl,q],i)=>{const [w,w2]=JP[i];fresh(w,w2);setupStage(8,def(8,o));cut=null;enemies=[];gs.ev=null;cam=WW-W;draw();setupStage(9,Object.assign(def(9,t,gl),q||{}));cut=null;enemies=[];scErr='';jnBegin(def(8,o),k);
  const st=!!jnOn()&&cut.jn===k,D=st?cut.dur:0;LOG=[];if(st)frames(D+1,()=>!jnOn());const L=LOG,bad=[],cnt=(r,v)=>r.n[v]||0;cut=null;
  if(!st)bad.push('did not start');if(scErr)bad.push(scErr.slice(0,120));
  for(const v of [w,w2]){const want=v===4?2:1,miss=L.filter(r=>cnt(r,v)<want),two=L.filter(r=>cnt(r,v)>want&&r.t>.1);if(miss.length)bad.push('weapon '+v+' missing in '+miss.length+' pictures, '+miss[0].t.toFixed(2)+' to '+miss[miss.length-1].t.toFixed(2)+' s');if(two.length)bad.push('weapon '+v+' twice in '+two.length+', from '+two[0].t.toFixed(2)+' s')}
  const la=L.reduce((m,r)=>r.arm>m.arm?r:m,{arm:0});if(la.arm>23)bad.push('arm '+la.arm.toFixed(1)+' at '+la.t.toFixed(2));
  for(const m in LIM)for(let i=2;i<L.length-1;i++){const s=L.slice(i-2,i+2),p=s.map(r=>r[m]);if(p.some(v=>!v)||s.some(r=>r.f!==s[0].f))continue;const d=j=>Math.hypot(p[j][0]-p[j-1][0],p[j][1]-p[j-1][1]),b=d(2);if(b>LIM[m]&&b>2.4*Math.max(d(1),d(3),.6))bad.push(m+' jumps '+b.toFixed(0)+' px at '+L[i].t.toFixed(2)+' s')}
  RS[k]=[L.length,+la.arm.toFixed(1)];rec(k+', with weapons '+w+' and '+w2+': both on him once in every picture, nothing jumps, no arm over 23 px',L.length>60&&!bad.length,[L.length].concat(bad.slice(0,8)))});
 out.data.journeys=RS;window.__noCamp=1;
 rec('no error',!window.__errs.length&&!scErr&&!oqErr,[window.__errs.slice(0,3),scErr,oqErr]);
}catch(e){rec('THE TEST THREW',false,String(e&&e.stack||e).slice(0,900))}
finish()})();
