(function(){
const out={steps:[],data:{}};const rec=(name,ok,info)=>out.steps.push({name,ok:!!ok,info:ok?undefined:info});
function finish(){out.errors=window.__errs;const p=document.createElement('pre');p.id='__t';p.textContent='B64['+btoa(unescape(encodeURIComponent(JSON.stringify(out))))+']';document.body.appendChild(p)}
try{
 if(typeof OQ_PW!=='undefined'){OQ_PW.hp=[1,1];OQ_PW.d=[1,1]}   /* at the strength these checks were written for: the bosses' health and damage are 5 and 3.5 times that since 2026-12-22 (God 6 and 4.5; ocean-strength.js) */
 window.__noCamp=1;window.__oqOn=1;const DT=1/120;
 const fresh=(d,pre)=>{localStorage.clear();readSave(1);cleanSave();readRun(1);SAVE.dsel=d||0;DIFF=d||0;if(pre)pre();cleanSave();save();startPlay();cut=null};
 const keys=()=>{for(const k in D)D[k]=0;for(const k in K)K[k]=0};
 const def=(s,goal,t,haz)=>({s,kind:'normal',goal:goal||'clear',th:t||'meadow',name:'Test',haz:haz||'',chest:false,forge:false});
 const stage=(s,goal,d,t,pre,haz)=>{fresh(d,pre);keys();setupStage(s,def(s,goal,t,haz));cut=null;gs.ev=null;enemies=[];zones=[];eshots=[];chests=[];P.x=400;P.y=G;P.on=true;P.vy=0;P.hp=P.mh;P.st=P.ms};
 /* ocean level L on difficulty d (2 Hard, 3 God); quiet:1 keeps the boss from attacking */
 const ocean=(L,d,pre,quiet)=>{fresh(d===undefined?2:d,pre);keys();setupStage(OQ_AT-1,oqDef(L));cut=null;P.x=400;P.y=G;P.on=true;P.vy=0;P.hp=P.mh;P.st=P.ms;if(quiet&&gs.oqB)gs.oqB.st.cd=1e9;return gs.oqB};
 const run=(sec,each)=>{let t=0;while(t<sec){if(each&&each(t)===true)break;step(DT);t+=DT}return t};
 const near=(a,b,e)=>Math.abs(a-b)<=(e===undefined?.011:e);
/* the paint of the crab and the serpent and what their blows leave (be, 2026-12-23): it only reads the fight, shows blows as large as they hurt, and nothing in it is round */
 const px=()=>[...g.getImageData(0,0,g.canvas.width,g.canvas.height).data.filter((v,i)=>i%401===0)].join();
 const hold=(x,y)=>()=>{P.hp=P.mh;P.hurt=9;gs.oqT=300;P.st=P.ms;P.x=x;P.y=y;P.vy=0};
 /* 1. every part of both beasts can be painted, as it is, white from a blow and grey */
 {ocean(1,2,null,1);draw();const bad=[],seen=n=>{const c=n,d=c.getContext('2d').getImageData(0,0,c.width,c.height).data;let k=0;for(let i=3;i<d.length;i+=4)if(d[i]>200)k++;return k};
  for(const n of ['thigh','far','shin','shinf','up','upp','lo','lop','palm','palmp','armp','body','tusk','eye','eye2','bell0','bell1'])for(const q of [0,1,2]){const k=seen(becP(n,q));if(!(k>60))bad.push(n+q+':'+k)}
  for(const n of ['j1','j2','s1','s2'])for(const q of [0,1,2]){const k=seen(besP(n,q));if(!(k>60))bad.push(n+q+':'+k)}
  rec('every part of the crab and the serpent has a picture (as it is, white, grey)',!bad.length&&!oqErr,{bad,oqErr});
  const c=becP('palm',0);rec('a part is painted once and kept',c===becP('palm',0),{});
  const gr=besP('s1',2),d=gr.getContext('2d').getImageData(0,0,gr.width,gr.height).data;let m=0;for(let i=0;i<d.length;i+=4)if(d[i+3]>250)m=Math.max(m,Math.max(d[i],d[i+1],d[i+2])-Math.min(d[i],d[i+1],d[i+2]));rec('in defeat the head is really grey',m<26,{m})}
 /* 2. drawing twice gives the same picture and touches nothing the fight goes by */
 for(const L of [1,2]){const b=ocean(L,2,null,1);run(1.2,hold(330,G-60));const st=b.st;
  const snap=()=>JSON.stringify([b.t,st.x,st.y,st.hx,st.hy,st.a,st.s,st.k,P.hp,gs.oqW.map(w=>[w.t,w.done,w.x,w.y,w.r])]);
  const a=snap();draw();const p=()=>{g.setTransform(1,0,0,1,0,0);g.clearRect(0,0,g.canvas.width,g.canvas.height);g.save();g.scale(S,S);g.translate(-cam,0);b.def.draw(b,'bk');b.def.draw(b,'fr');g.restore();return px()};
  const p1=p(),p2=p();rec('level '+L+': the beast is painted the same twice, and painting changes nothing',p1===p2&&snap()===a&&!oqErr,{same:p1===p2,oqErr})}
 /* 3. the big claw comes down where the snap hurts */
 {const b=ocean(1,2,null,1),st=b.st,C=OQC;const at=[];const k0=oqcClaw;oqcClaw=function(x,y,sc,dir,rot){const m=g.getTransform(),s=sc*1.08,X=x+dir*Math.cos(rot)*38*s,Y=y+Math.sin(rot)*38*s;if(sc>=1)at.push([(m.a*X+m.c*Y+m.e)/S+cam,(m.b*X+m.d*Y+m.f)/S]);return k0.apply(this,arguments)};
  const h=hold(330,G-60);run(.6,h);for(const f of [-1,1]){st.x=500;st.y=G-C.hy;P.x=f<0?330:690;st.cd=1e9;st.k=st.last='snap';st.tc='w';st.f=f;st.v2=0;st.stg=0;oqcWind(b);const w=st.w,hh=hold(P.x,G-60);run(3,()=>{hh();return !!w.done});run(.05,hh);at.length=0;const sh=shake;shake=0;draw();shake=sh;const q=at[at.length-1];
   rec('the claw is in the circle that hurts when it snaps '+(f<0?'left':'right'),!!q&&Math.hypot(q[0]-w.x,q[1]-w.y)<w.r*.75,{q,x:w.x,y:w.y,r:w.r});run(1.5,hh)}
  oqcClaw=k0}
 /* 4. what a blow leaves is as large as what hurt, and it goes away */
 {const b=ocean(1,2,null,1),st=b.st;const J=[];const j0=hyJet;hyJet=function(x,w,top){J.push([x,w,top]);return j0.apply(this,arguments)};const h=hold(400,G-60);run(.6,h);
  st.cd=1e9;st.k=st.last='bub';st.tc='s';st.v2=1;st.f=-1;oqcWind(b);const cols=st.cols.slice(),w=st.w;run(3,()=>{h();return !!w.done});run(.03,h);draw();const got=J.map(q=>q[0]).sort((m,n)=>m-n);
  rec('each breath column leaves a jet, as wide and as high as it hurts',got.length===cols.length&&cols.every((c,i)=>near(got[i],c,.6))&&J.every(q=>q[1]===OQC.bub.w&&q[2]===OQC.bub.top),{got,cols,j:J[0]});
  run(1.6,h);draw();J.length=0;draw();rec('... and a second and a half later it is gone',!J.length&&!(b.beL||[]).length,{n:J.length,l:(b.beL||[]).length});hyJet=j0}
 /* 5. the serpent's roar: the first ring is at the hero when it hurts */
 {const b=ocean(2,2,null,1),st=b.st;const R=[];const r0=beRoar;beRoar=function(x,y,r,a){R.push([x,y,r,a]);return r0.apply(this,arguments)};const h=hold(420,G-70);run(1.5,h);st.nx='ro';st.cd=0;run(9,()=>{h();return st.s==='at'&&st.atk==='ro'&&st.w&&!st.w.done});const w=st.w;
  let e=[];run(4,()=>{h();if(!w.done&&w.t<.03){R.length=0;draw();e=R[0]||e}return !!w.done});const d=e.length?Math.hypot(P.x-e[0],P.y-26-e[1]):0;rec('the first ring of the roar reaches the hero in the moment it hurts',e.length>0&&Math.abs(e[2]-Math.max(90,d))<Math.max(90,d)*.09,{e,d});
  R.length=0;run(.1,h);draw();rec('... and runs on afterwards',R.length>0&&R[R.length-1][2]>d,{R:R[0]});beRoar=r0}
 /* 6. the serpent's body changes its side of the pillars beside a pillar, never across one */
 {const b=ocean(2,2,null,1),st=b.st;const bad=[];let n=0;const h=hold(300,G-60);run(1.5,h);for(const k of ['co','wh','co','lu']){st.nx=k;st.cd=0;st.s='cr';run(5,t=>{h();if(Math.round(t*120)%9)return;besSet(st);n++;for(const p of gs.oqPil)for(let i=1;i<OQS_N;i++)if(Math.abs(OQS_SX[i]-p.x)<=48&&Math.abs(OQS_SX[i-1]-p.x)<=48&&BES.sl[i]!==BES.sl[i-1])bad.push([k,i,Math.round(OQS_SX[i])])})}
  rec('the body never changes its side across a pillar',n>100&&!bad.length,{n,bad:bad.slice(0,4)})}
 /* 7. it fades as a whole, on a canvas that is given back */
 {const b=ocean(2,2,null,1),st=b.st;run(1.5,hold(330,G-60));draw();st.sink=.5;b.def.draw(b,'fr');const c=BEFC.cv;rec('a fading beast is painted on a canvas of its own first',!!c&&c.width===g.canvas.width,{});st.sink=0;b.def.draw(b,'fr');rec('... which is given back afterwards',!BEFC.cv&&c.width===1,{w:c&&c.width})}
 /* 8. the owner: no bubbles, no little rings. No water effect draws a circle's line, and the Hydra carries no barnacles */
 {const bad=[];for(const f of [hyBub,hyBoil,hySplat,hyWhirl,hyCloud,hyJet,oqcFx,beSand,beRoar,beRing,oqBack,oqFront,wtFront,oqpFx1,dqStk,dqWake,dqcSweep])/* the dives' bubbles are gone since 2.2.0: their streaks instead */if(/circ\(|\.arc\(/.test(String(f)))bad.push(f.name);rec('no water effect paints circles',!bad.length,{bad});const src=[hbBody,hbBody1,hbBody2,hbLimb].map(String).join();rec('the Hydra has scars instead of barnacles',!/barnacle/i.test(src)&&/scars/.test(src),{})}
 out.data.oqErr=oqErr||undefined;rec('no error inside an oq hook',!oqErr,oqErr);
}catch(e){rec('threw',false,String(e&&e.stack||e))}
finish()})();
