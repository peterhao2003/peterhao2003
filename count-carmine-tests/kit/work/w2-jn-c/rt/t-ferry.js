window.JCK=['jcFerry'];
/* the journeys of w2-jn-c (jcFerry, jcGate, jcRest): each starts, ends by itself, Enter skips it, noScene() skips it, and the game ends in
   exactly the state it reaches without a journey; its sounds have recipes; it draws on every theme it can get and with every weapon and race,
   never changing the hero; it leaves the game's effect lists alone; and it plays where it should. window.JCK = ['jcRest'] tests one */
(function(){
const out={steps:[],data:{}};const rec=(name,ok,info)=>out.steps.push({name,ok:!!ok,info:ok?undefined:info});
function finish(){out.errors=window.__errs;const p=document.createElement('pre');p.id='__t';p.textContent='B64['+btoa(unescape(encodeURIComponent(JSON.stringify(out))))+']';document.body.appendChild(p)}
try{
 const DT=1/60,SND=[];sfx=function(n,o){SND.push(n)};
 const keys=()=>{for(const k in D)D[k]=0;for(const k in K)K[k]=0};
 const fresh=()=>{window.__noCamp=1;localStorage.clear();readSave(1);cleanSave();readRun(1);SAVE.dsel=0;DIFF=0;save();startPlay();cut=null;keys();window.__noCamp=0};
 const run=(sec,each)=>{let t=0;while(t<sec){if(each&&each(t)===true)break;step(DT);t+=DT}return t};
 const until=(fn,max)=>run(max||30,()=>fn());
 const def=(s,goal,t,o)=>Object.assign({s,kind:goal==='rest'?'rest':goal==='mini'?'mini':'normal',goal:goal||'clear',th:t||'meadow',name:(TNAMES[t]||TNAMES.meadow)[0],haz:'',chest:false,forge:goal==='rest'},o||{});
 const mdef=(s,m)=>def(s,'mini',MTH[m],{mini:m,name:MNM[m]});
 const leave=nx=>{cut=null;enemies=[];cleared=true;NEXT=nx;startCut('leave')};
 const jn=()=>!!cut&&cut.kind==='journey';
 const snap=()=>({wv,name:CUR.name,th:CUR.th,goal:CUR.goal,x:P.x,y:P.y,hp:P.hp,w:P.w,mode,ne:enemies.length,foes:enemies.filter(o=>o.mini).map(o=>[o.t,o.hp,Math.round(o.x),o.s]),run:RUN&&RUN.st+'/'+RUN.s,pz:PZ,on:P.on,act:P.act,vy:P.vy,dash:P.dash,hurt:P.hurt,cut:cut&&cut.kind,
  fx:[fx.length,rings.length,bursts.length,streaks.length,pops.length]});
 const same=(a,b)=>JSON.stringify(a)===JSON.stringify(b);
 const ALL=[['jcRest',()=>def(9,'rest','meadow'),6.4,/^jn_rest_/],['jcGate',()=>mdef(9,'warlord'),6.0,/^jn_gate_/],['jcFerry',()=>def(9,'clear','highsky'),6.2,/^jn_ferry_/]];
 const KS=ALL.filter(k=>JN[k[0]]&&(!window.JCK||window.JCK.includes(k[0])));
 const jp0=jnPick;
 for(const [k,dest,dur,rx] of KS){
  /* a. played out */
  fresh();jnPick=()=>k;SND.length=0;leave(dest());until(()=>jn(),10);
  rec(k+': starts after the hop off the old island',jn()&&cut.jn===k,{cut:cut&&cut.kind,jn:cut&&cut.jn});
  rec(k+': its length is '+dur+' s',jn()&&Math.abs(cut.dur-dur)<1e-9,{dur:cut&&cut.dur});
  const fx0=[fx.length,rings.length,bursts.length,streaks.length];
  let fr=0,err='',maxPt=0,fxCh=false;const t0=until(()=>{if(jn()){if(fr++%2===0){try{draw()}catch(e){err=err||String(e.stack||e)}}maxPt=Math.max(maxPt,(cut.pt||[]).length);if(fx.length>fx0[0]||rings.length>fx0[1]||bursts.length>fx0[2]||streaks.length>fx0[3])fxCh=true}return!jn()},12);
  rec(k+': ends by itself after its length, then the usual hop-in',cut&&cut.kind==='arrive'&&t0>dur-.1&&t0<dur+.1,{k:cut&&cut.kind,t0});
  rec(k+': drew every other frame without an error',!err&&fr>150,{err,fr});
  rec(k+': its own particles stay at 80 or fewer',maxPt<=80,{maxPt});
  rec(k+': adds nothing to the game\'s effect lists (fx, rings, bursts, streaks)',!fxCh,{});
  until(()=>!cut,6);const A=snap();jnPick=jp0;
  const mine=[...new Set(SND)].filter(n=>rx.test(n));
  rec(k+': plays its sounds, each with a recipe',mine.length>=7&&mine.every(n=>SFX[n]&&Array.isArray(SFX[n].L)),{mine,miss:mine.filter(n=>!SFX[n])});
  const cnt={};SND.forEach(n=>cnt[n]=(cnt[n]||0)+1);
  rec(k+': no sound repeats every frame (each fires once per event)',Object.entries(cnt).every(([n,c])=>c<=14),{cnt});
  /* b. Enter skips (at several moments) */
  let Bs=null;
  for(const at of [.2,1.3,3.2,dur-.3]){fresh();jnPick=()=>k;leave(dest());until(()=>jn(),10);run(at);press('enter');step(DT);rel('enter');
   const ok=cut&&cut.kind==='arrive';until(()=>!cut,6);const b=snap();if(!ok||(Bs&&!same(Bs,b)))rec(k+': Enter skips it at '+at+' s',false,{k:cut&&cut.kind,b,Bs});Bs=Bs||b}
  rec(k+': Enter skips it to the hop-in at any moment',true);
  jnPick=jp0;
  /* c. noScene(): no journey */
  fresh();window.__noCamp=1;jnPick=()=>k;leave(dest());let seen=false;until(()=>{if(jn())seen=true;return!cut},12);const C=snap();jnPick=jp0;window.__noCamp=0;
  rec(k+': noScene() never starts it',!seen,{});
  rec(k+': the game ends in the same state played out, skipped or with noScene()',same(A,C)&&same(Bs,C),{A,Bs,C});
  rec(k+': the hero is left as drawn before (PZ null)',PZ===null&&A.pz===null&&Number.isFinite(P.ln),{ln:P.ln});
 }
 /* d. every theme it can get, every weapon and race, at many moments: no error, P is never changed */
 const races=Object.keys(RC);let bad=[],n=0;
 const cases=[];
 for(const [k] of KS){
  if(k==='jcRest')FREE_TH.forEach(t=>cases.push([k,def(9,'rest',t)]));
  if(k==='jcGate')MINIS.forEach(m=>cases.push([k,mdef(9,m)]));
  if(k==='jcFerry')['highsky','meadow','sunset','autumn','moon'].forEach(t=>cases.push([k,t==='moon'?mdef(9,'duelist'):def(9,'clear',t)]));}
 cases.forEach(([k,d],i)=>{
  fresh();const from=CUR;P.w=i%7;SAVE.race=races[i%races.length];stats();setupStage(9,d);jnBegin(from,k);
  if(!jn()){bad.push(k+' '+d.th+' did not start');return}
  const pp=()=>JSON.stringify([P.x,P.y,P.f,P.ln,P.jt,P.dk,P.wtSw,P.vy,P.hp,P.w,P.mv,P.on,P.dash,P.flip,P.wsw,PZ,enemies.map(o=>[o.x,o.y,o.s,o.f,o.hp])]);
  try{until(()=>{if(!jn())return true;if(n++%3===0){const p0=pp();draw();const p1=pp();if(p0!==p1&&bad.length<6)bad.push(k+' '+d.th+' changed P '+p0+' '+p1)}return false},12)}catch(e){bad.push(k+' '+d.th+': '+String(e.stack||e).slice(0,300))}});
 rec('every journey draws on every theme it gets, with every weapon and race, leaving the hero and the foes untouched ('+cases.length+' trips)',!bad.length&&!(window.__errs||[]).length,{bad:bad.slice(0,4),errs:(window.__errs||[]).slice(0,3)});
 out.data.frames=n;
 /* e. which journey plays where */
 const cntPick=(to,N)=>{const c={};for(let i=0;i<N;i++){jnLast='';const k=jnPick(def(5,'clear','meadow'),to);c[k]=(c[k]||0)+1}return c};
 const has=k=>!!JN[k];
 if(has('jcRest')){const pr=cntPick(def(9,'rest','meadow'),400),pr2=cntPick(def(9,'rest','storm'),400);rec('rest stops nearly always get the walk down to the fire',pr.jcRest>=360&&pr2.jcRest>=360,{pr,pr2});
  const po=[cntPick(def(9,'clear','meadow'),200),cntPick(mdef(9,'golem'),200)];rec('no other island gets the walk down to the fire',po.every(c=>!c.jcRest),po)}
 if(has('jcGate')){const pm=MINIS.map(m=>cntPick(mdef(9,m),300));rec('mini boss islands often get the gate',pm.every(c=>(c.jcGate||0)>=90),pm);
  const po=[cntPick(def(9,'clear','meadow'),200),cntPick(def(9,'rest','night'),200)];rec('no other island gets the gate',po.every(c=>!c.jcGate),po)}
 if(has('jcFerry')){const ph=cntPick(def(9,'clear','highsky'),300),pm=cntPick(def(9,'clear','meadow'),300),pn=cntPick(def(9,'clear','night'),200),pr=cntPick(def(9,'rest','highsky'),200);
  rec('high sky and meadow islands often get the sky ferry, night islands and rest stops never',(ph.jcFerry||0)>=120&&(pm.jcFerry||0)>=60&&!pn.jcFerry&&!pr.jcFerry,{ph,pm,pn,pr})}
 const bk=KS.some(([k])=>jnPick(def(5,'clear','meadow'),routeOpts(NS)[0])===k);rec('the castle never gets these journeys',!bk);
}catch(e){rec('threw',false,String(e&&e.stack||e))}
finish()})();
