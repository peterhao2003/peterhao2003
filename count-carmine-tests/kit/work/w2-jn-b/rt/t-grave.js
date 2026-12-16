window.JBK=['grave'];
/* the cave, graveyard and lava journeys (prefix jb): each starts, ends by itself, Enter skips it at any moment, noScene() never starts it,
   it leaves the game exactly as the rope bridge does, it draws every tick in every theme it can be picked for with every weapon,
   its picks, and a recipe for every sound it plays. window.JBK = the journeys to test (default all three) */
(function(){
const out={steps:[],data:{}};const rec=(name,ok,info)=>out.steps.push({name,ok:!!ok,info:ok?undefined:info});
function finish(){out.errors=window.__errs;const p=document.createElement('pre');p.id='__t';p.textContent='B64['+btoa(unescape(encodeURIComponent(JSON.stringify(out))))+']';document.body.appendChild(p)}
try{
 const DT=1/60,SND=[],sfx0=sfx;sfx=function(n,o){SND.push(n)};
 const keys=()=>{for(const k in D)D[k]=0;for(const k in K)K[k]=0};
 const fresh=()=>{window.__noCamp=1;localStorage.clear();readSave(1);cleanSave();readRun(1);SAVE.dsel=0;DIFF=0;save();startPlay();cut=null;keys();window.__noCamp=0};
 const run=(sec,each)=>{let t=0;while(t<sec){if(each&&each(t)===true)break;step(DT);t+=DT}return t};
 const until=(fn,max)=>run(max||30,()=>fn());
 const jn=()=>!!cut&&cut.kind==='journey';
 const def=(t,goal,o)=>{const d={s:9,kind:goal==='mini'?'mini':'normal',goal:goal||'clear',th:t,name:(TNAMES[t]||['Test isle'])[0],haz:'',chest:false,forge:false};
  if(goal==='mini'){const m=Object.keys(MTH).find(k=>MTH[k]===t);d.mini=m;d.name=MNM[m]}return Object.assign(d,o||{})};
 const THS={cave:[['quarry','mini'],['arcane','mini'],['volcano','mini']],grave:[['night'],['dusk'],['grave','mini']],lava:[['volcano','mini'],['crimson','mini'],['sunset']]};
 const KS=(window.JBK||['cave','grave','lava']).filter(k=>JN[k]);
 rec('the journeys are registered: '+KS.join(', '),KS.length===(window.JBK||['cave','grave','lava']).length,{have:Object.keys(JN)});
 /* go to destination d with journey k forced (as endCut does, then jnBegin); draw: draw() every tick; act(t) once per tick */
 const go=(k,d,o)=>{o=o||{};fresh();if(o.w!==undefined)P.w=o.w;const from=CUR;setupStage(9,d);jnBegin(from,k);const s=cut;
  let t=0,err='';try{until(()=>{if(jn()&&o.draw)draw();if(o.act&&jn()&&o.act(cut.t)===true)return true;t+=DT;return!jn()},12)}catch(e){err=String(e&&e.stack||e).slice(0,400)}
  return{s,t,err}};
 const snap=()=>({x:P.x,y:P.y,vy:P.vy,hp:P.hp,f:P.f,on:P.on,flip:P.flip||0,act:P.act||'',w:P.w,mode,wv,cur:CUR&&CUR.name,run:RUN&&RUN.st+'/'+RUN.s,en:enemies.length,
  pz:PZ===null,cut:cut&&cut.kind,fx:fx.length,rings:rings.length,eshots:eshots.length,bursts:(typeof bursts!=='undefined'?bursts.length:0)});
 const same=(a,b)=>Object.keys(a).filter(k=>k!=='fx'&&JSON.stringify(a[k])!==JSON.stringify(b[k]));
 for(const k of KS){
  const [t0,g0]=THS[k][0],d0=()=>def(t0,g0);
  /* 1. it plays and ends by itself, then the usual hop-in */
  SND.length=0;const r=go(k,d0(),{draw:1});
  rec(k+': it starts as a journey of 5.8 to 6.4 s',!!r.s&&r.s.jn===k&&r.s.dur>=5.8&&r.s.dur<=6.4,{jn:r.s&&r.s.jn,dur:r.s&&r.s.dur});
  rec(k+': it ends by itself at its length, then the hop-in',!r.err&&cut&&cut.kind==='arrive'&&Math.abs(r.t-r.s.dur)<.1,{err:r.err,k:cut&&cut.kind,t:r.t});
  const snd=[...new Set(SND)];out.data[k+'_sounds']=snd;
  rec(k+': its sounds play, each one has a recipe',snd.filter(n=>n.startsWith('jn_'+k)).length>=6&&snd.every(n=>!n.startsWith('jn_'+k)||SFX[n]),{snd});
  const twice=snd.filter(n=>n.startsWith('jn_'+k)&&!/step|drip|hop|wisp|flint|sink|torch|freeze|wind|bed/.test(n)&&SND.filter(m=>m===n).length>1);
  rec(k+': its one-off sounds fire once',!twice.length,{twice});
  until(()=>!cut,6);const A=snap();
  /* the same trip by the rope bridge */
  go('bridge',d0(),{draw:1});until(()=>!cut,6);const Bs=snap();
  rec(k+': the game ends in exactly the state the rope bridge leaves',!same(A,Bs).length&&A.pz&&A.mode==='play',{diff:same(A,Bs),A,Bs});
  /* 2. Enter skips at any moment */
  for(const at of [.3,2.6,5]){go(k,d0(),{draw:1,act:tt=>{if(tt>=at){press('enter');step(DT);rel('enter');return true}}});
   const ok=cut&&cut.kind==='arrive';until(()=>!cut,6);const S=snap();
   rec(k+': Enter at '+at+' s skips to the hop-in and the same end state',ok&&!same(S,Bs).length,{k:cut&&cut.kind,diff:same(S,Bs)})}
  /* 3. noScene(): no journey at all, the old hop-in */
  fresh();window.__noCamp=1;const from=CUR;setupStage(9,d0());jnBegin(from,k);const ns=cut&&cut.kind;until(()=>!cut,8);const N=snap();window.__noCamp=0;
  rec(k+': with noScene() it never starts, and the island is reached as before',ns==='arrive'&&N.mode==='play'&&N.x===Bs.x&&N.cur===Bs.cur,{ns,N});
  /* 4. cut=null mid-way cancels it cleanly */
  go(k,d0(),{draw:1,act:tt=>tt>=3?true:false});cut=null;let err='';try{run(.5);draw()}catch(e){err=String(e)}
  rec(k+': cut=null mid-way leaves the hero playing on the island',!err&&mode==='play'&&PZ===null&&Number.isFinite(P.x),{err});
  /* 5. every theme it can be picked for, every weapon (and bare fists), drawn every tick: no error, the hero put back */
  const errs=[];for(const [th,gl] of THS[k])for(const w of [0,1,2,3,4,5,6,'fists']){
   const rr=go(k,def(th,gl),{draw:1,w:w==='fists'?4:w,act:w==='fists'?(()=>{P.dg=0}):null});if(rr.err)errs.push(th+'/'+w+': '+rr.err);
   if(PZ!==null||P.flip>0)errs.push(th+'/'+w+': hero not put back')}
  rec(k+': drawn every tick in each of its themes with each weapon, no error',!errs.length&&!(window.__errs||[]).length,{errs:errs.slice(0,3),page:(window.__errs||[]).slice(0,3)});}
 /* 6. picks: which destinations each journey can be chosen for */
 const kinds=[...FREE_TH.map(t=>def(t)),...MINIS.map(m=>def(MTH[m],'mini')),def('meadow','rest',{kind:'rest'}),routeOpts(NS)[0]],fits={};
 for(const to of kinds)for(const from of kinds.slice(0,-1))for(let i=0;i<8;i++){const k=jnPick(from,to);jnLast=k;const key=to.goal==='rest'?'rest':to.goal==='boss'?'boss':to.th;(fits[key]=fits[key]||{})[k]=1}
 out.data.fits=fits;
 const may={cave:['quarry','arcane','volcano'],grave:['night','dusk','grave'],lava:['volcano','crimson','sunset']};
 for(const k of KS){const got=Object.keys(fits).filter(t=>fits[t][k]);rec(k+': picked for '+may[k].join(', ')+' and nothing else',JSON.stringify(got.sort())===JSON.stringify(may[k].slice().sort()),{got})}
 sfx=sfx0;
}catch(e){rec('threw',false,String(e&&e.stack||e))}
finish()})();
