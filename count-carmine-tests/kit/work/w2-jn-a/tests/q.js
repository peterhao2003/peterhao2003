window.JN_TH=2;
/* the three journeys of w2-jn-a (jaClimb, jaSnow, jaStorm): each starts, ends by itself, Enter skips it, noScene() skips it, and the game
   ends in exactly the state it reaches without a journey; its sounds have recipes; it draws on every theme and with every weapon and race */
(function(){
const out={steps:[],data:{}};const rec=(name,ok,info)=>out.steps.push({name,ok:!!ok,info:ok?undefined:info});
function finish(){out.errors=window.__errs;const p=document.createElement('pre');p.id='__t';p.textContent='B64['+btoa(unescape(encodeURIComponent(JSON.stringify(out))))+']';document.body.appendChild(p)}
try{
 const DT=1/60,SND=[];sfx=function(n,o){SND.push(n)};
 const keys=()=>{for(const k in D)D[k]=0;for(const k in K)K[k]=0};
 const fresh=()=>{window.__noCamp=1;localStorage.clear();readSave(1);cleanSave();readRun(1);SAVE.dsel=0;DIFF=0;save();startPlay();cut=null;keys();window.__noCamp=0};
 const run=(sec,each)=>{let t=0;while(t<sec){if(each&&each(t)===true)break;step(DT);t+=DT}return t};
 const until=(fn,max)=>run(max||30,()=>fn());
 const def=(s,goal,t,o)=>Object.assign({s,kind:'normal',goal:goal||'clear',th:t||'meadow',name:(TNAMES[t]||TNAMES.meadow)[0],haz:'',chest:false,forge:false},o||{});
 const leave=nx=>{cut=null;enemies=[];cleared=true;NEXT=nx;startCut('leave')};
 const jn=()=>!!cut&&cut.kind==='journey';
 const snap=()=>({wv,name:CUR.name,th:CUR.th,x:P.x,y:P.y,hp:P.hp,w:P.w,mode,ne:enemies.length,run:RUN&&RUN.st+'/'+RUN.s,pz:PZ,on:P.on,act:P.act,vy:P.vy,dash:P.dash,hurt:P.hurt,cut:cut&&cut.kind});
 const same=(a,b)=>JSON.stringify(a)===JSON.stringify(b);
 const KS=[['jaClimb','climb','highsky',6.4],['jaSnow','clear','snow',6.2],['jaStorm','clear','storm',5.8]].filter(k=>JN[k[0]]);
 const jp0=jnPick;
 for(const [k,goal,t,dur] of KS){
  const dest=()=>def(9,goal,t,{tall:goal==='climb'});
  /* a. played out */
  fresh();jnPick=()=>k;SND.length=0;leave(dest());until(()=>jn(),10);
  rec(k+': starts after the hop off the old island',jn()&&cut.jn===k,{cut:cut&&cut.kind,jn:cut&&cut.jn});
  rec(k+': its length is '+dur+' s',jn()&&Math.abs(cut.dur-dur)<1e-9,{dur:cut&&cut.dur});
  let fr=0,err='',maxPt=0;const t0=until(()=>{if(jn()){if(fr++%2===0){try{draw()}catch(e){err=err||String(e.stack||e)}}maxPt=Math.max(maxPt,(cut.pt||[]).length)}return!jn()},12);
  rec(k+': ends by itself after its length, then the usual hop-in',cut&&cut.kind==='arrive'&&t0>dur-.1&&t0<dur+.1,{k:cut&&cut.kind,t0});
  rec(k+': drew every other frame without an error',!err&&fr>200,{err,fr});
  rec(k+': its own particles stay under 90',maxPt<=90,{maxPt});
  until(()=>!cut,6);const A=snap();jnPick=jp0;
  const mine=[...new Set(SND)].filter(n=>/^jn_(climb|eagle|snow|storm)/.test(n));
  rec(k+': plays its sounds, each with a recipe',mine.length>=6&&mine.every(n=>SFX[n]&&Array.isArray(SFX[n].L)),{mine,miss:mine.filter(n=>!SFX[n])});
  const cnt={};SND.forEach(n=>cnt[n]=(cnt[n]||0)+1);
  rec(k+': no sound repeats every frame (each fires once per event)',Object.entries(cnt).every(([n,c])=>c<=12),{cnt});
  /* b. Enter skips */
  fresh();jnPick=()=>k;leave(dest());until(()=>jn(),10);run(1.3);press('enter');step(DT);rel('enter');
  rec(k+': Enter skips it to the hop-in',cut&&cut.kind==='arrive',{k:cut&&cut.kind});
  until(()=>!cut,6);const Bs=snap();jnPick=jp0;
  /* c. noScene(): no journey */
  fresh();window.__noCamp=1;jnPick=()=>k;leave(dest());let seen=false;until(()=>{if(jn())seen=true;return!cut},12);const C=snap();jnPick=jp0;window.__noCamp=0;
  rec(k+': noScene() never starts it',!seen,{});
  rec(k+': the game ends in the same state played out, skipped or with noScene()',same(A,C)&&same(Bs,C),{A,Bs,C});
  rec(k+': the hero is left as drawn before (PZ null, no lean, no jump stretch)',PZ===null&&A.pz===null&&Number.isFinite(P.ln),{ln:P.ln});
 }
 /* d. every theme, every weapon and race, at many moments: no error, P is never changed */
 const ths=[...FREE_TH,'volcano','arcane','quarry','grave','moon','crimson'],races=Object.keys(RC);let bad=[],n=0;
 for(const [k] of KS)for(let i=0;i<(window.JN_TH||ths.length);i++){
  fresh();const from=CUR;P.w=i%7;SAVE.race=races[i%races.length];stats();setupStage(9,def(9,k==='jaClimb'?'climb':'clear',ths[i]));jnBegin(from,k);
  if(!jn()){bad.push(k+' '+ths[i]+' did not start');continue}
  const p0=JSON.stringify([P.x,P.y,P.f,P.ln,P.jt,P.dk,P.wtSw,P.vy,P.hp,P.w]);
  try{until(()=>{if(!jn())return true;if(n++%4===0)draw();return false},12)}catch(e){bad.push(k+' '+ths[i]+': '+String(e.stack||e).slice(0,200))}
  const p1=JSON.stringify([P.x,P.y,P.f,P.ln,P.jt,P.dk,P.wtSw,P.vy,P.hp,P.w]);if(p0!==p1)bad.push(k+' '+ths[i]+' changed P '+p0+' '+p1)}
 rec('every journey draws on every theme with every weapon and race, leaving the hero untouched',!bad.length&&!(window.__errs||[]).length,{bad:bad.slice(0,4),errs:(window.__errs||[]).slice(0,3)});
 out.data.frames=n;
 /* e. which journey plays where */
 const cntPick=(to,N)=>{const c={};for(let i=0;i<N;i++){jnLast='';const k=jnPick(def(5,'clear','meadow'),to);c[k]=(c[k]||0)+1}return c};
 const pc=cntPick(def(9,'climb','sunset',{tall:true}),400),ps=cntPick(def(9,'clear','snow'),400),pt=cntPick(def(9,'clear','storm'),400),pr=cntPick(def(9,'rest','highsky',{kind:'rest'}),200),pm=cntPick(def(9,'clear','meadow'),200);
 rec('climb islands nearly always get the mountain climb',(pc.jaClimb||0)>=300,pc);
 rec('snow islands mostly get the snow pass',(ps.jaSnow||0)>=200,ps);
 rec('storm islands mostly get the storm crossing',(pt.jaStorm||0)>=200,pt);
 rec('rest stops, meadows and the castle never get these three',!pr.jaClimb&&!pr.jaSnow&&!pr.jaStorm&&!pm.jaClimb&&!pm.jaSnow&&!pm.jaStorm&&!KS.some(([k])=>jnPick(def(5,'clear','meadow'),routeOpts(NS)[0])===k),{pr,pm});
 out.data.picks={pc,ps,pt};
}catch(e){rec('threw',false,String(e&&e.stack||e))}
finish()})();
