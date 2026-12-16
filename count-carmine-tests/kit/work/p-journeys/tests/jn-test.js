/* journeys between islands: the flow, skipping, cancelling, the checkpoint, the choice of journey, sounds, a long random run */
(function(){
const out={steps:[],data:{}};const rec=(name,ok,info)=>out.steps.push({name,ok:!!ok,info:ok?undefined:info});
function finish(){out.errors=window.__errs;const p=document.createElement('pre');p.id='__t';p.textContent='B64['+btoa(unescape(encodeURIComponent(JSON.stringify(out))))+']';document.body.appendChild(p)}
try{
 const DT=1/60,SND=[];sfx=function(n){SND.push(n)};
 const keys=()=>{for(const k in D)D[k]=0;for(const k in K)K[k]=0};
 const fresh=()=>{window.__noCamp=1;localStorage.clear();readSave(1);cleanSave();readRun(1);SAVE.dsel=0;DIFF=0;save();startPlay();cut=null;keys();window.__noCamp=0};
 const run=(sec,each)=>{let t=0;while(t<sec){if(each&&each(t)===true)break;step(DT);t+=DT}return t};
 const until=(fn,max)=>run(max||30,()=>fn());
 const def=(s,goal,t,o)=>Object.assign({s,kind:'normal',goal:goal||'clear',th:t||'meadow',name:(TNAMES[t]||TNAMES.meadow)[0],haz:'',chest:false,forge:false},o||{});
 /* leave the island as the camp's "next island" button does */
 const leave=nx=>{cut=null;enemies=[];cleared=true;NEXT=nx||routeOpts(wv)[0];startCut('leave')};
 const jn=()=>!!cut&&cut.kind==='journey';

 /* 1. the flow: leave -> journey -> arrive */
 fresh();const nx=def(5,'clear','autumn');leave(nx);
 rec('the hero first hops off the old island',cut&&cut.kind==='leave',{k:cut&&cut.kind});
 until(()=>!cut||cut.kind!=='leave',10);
 rec('then a journey plays',jn(),{k:cut&&cut.kind});
 rec('the next island is already set up behind it',CUR===nx&&wv===2,{wv,cur:CUR&&CUR.name});
 const card=jn()?cut.card:[];rec('the card names the island and its goal',card[0]==='Isle 2 of 23 · Amber Woods'&&card[1]===GOALS.clear,{card});
 rec('the journey lasts 4 to 7 s (castle road 7 to 9)',jn()&&cut.dur>=4&&cut.dur<=7,{dur:cut&&cut.dur});
 const r0=RUN;rec('the checkpoint is the new island, saved as it is reached',!!r0&&r0.st==='a'&&r0.s===1&&r0.cur.name==='Amber Woods',{r:r0&&{st:r0.st,s:r0.s,n:r0.cur&&r0.cur.name}});
 let t1=until(()=>!jn(),12);
 rec('the journey ends by itself, then the usual hop-in',cut&&cut.kind==='arrive'&&t1>3.5&&t1<7.5,{k:cut&&cut.kind,t1});
 until(()=>!cut,6);rec('the hero lands on the new island',!cut&&Math.abs(P.x-70)<1&&P.y===G&&mode==='play',{x:P.x,y:P.y});
 rec('every journey sound is a jn_ sound, played once per event',SND.includes('jn_start')&&SND.includes('jn_arrive')&&SND.filter(n=>n==='jn_start').length===1,{SND:SND.slice(0,40)});

 /* 2. Enter skips */
 fresh();leave(def(5,'clear','snow'));until(()=>jn(),10);run(.5);press('enter');step(DT);rel('enter');
 rec('Enter skips the journey to the hop-in',cut&&cut.kind==='arrive',{k:cut&&cut.kind});
 until(()=>!cut,6);rec('and the hero lands',!cut&&P.y===G,{});

 /* 3. noScene(): no journey at all */
 fresh();window.__noCamp=1;leave(def(5,'clear','night'));let seen=false;until(()=>{if(jn())seen=true;return!cut},12);
 rec('with noScene() there is never a journey',!seen&&!cut&&CUR.th==='night',{seen});
 window.__noCamp=0;
 /* setupStage called directly behaves as before: the hop-in, no journey */
 fresh();setupStage(7,def(7,'clear','dusk'));rec('setupStage alone starts the usual hop-in',cut&&cut.kind==='arrive',{k:cut&&cut.kind});

 /* 4. cut=null cancels it cleanly */
 fresh();leave(def(5,'clear','sunset'));until(()=>jn(),10);run(1.2);enemies=[];const hp=P.hp;cut=null;
 let err='';try{run(1.5);draw();press('d');run(.5);rel('d')}catch(e){err=String(e)}
 rec('cut=null mid-journey leaves the hero on the new island, playing',!err&&mode==='play'&&P.x>70&&Math.abs(P.y-G)<1&&P.hp===hp,{err,x:P.x,y:P.y,hp,hp1:P.hp,mode});
 rec('the hero fields the journey changed while drawing are put back',P.on===true&&!P.act,{on:P.on});

 /* 5. the page closed in the middle of a journey: Continue lands on the new island with the usual hop-in */
 fresh();leave(def(8,'mini','arcane',{kind:'mini',mini:'archmage',name:MNM.archmage}));
 until(()=>jn(),10);run(2);const saved=localStorage.getItem(rKey(1));
 /* a new page: the saved run is read back and continued */
 init();mode='title';cut=null;RUN=null;localStorage.setItem(rKey(1),saved);readRun(1);
 rec('a run checkpoint exists for the new island',!!RUN&&RUN.st==='a'&&RUN.s===1,{st:RUN&&RUN.st,s:RUN&&RUN.s});
 resumeRun();
 rec('Continue: the new island, its mini boss and the hop-in (no journey)',mode==='play'&&wv===2&&CUR.goal==='mini'&&enemies.some(e=>e.mini)&&cut&&cut.kind==='arrive',{wv,g:CUR.goal,k:cut&&cut.kind});
 until(()=>!cut,6);rec('the continued island plays normally',!cut&&P.y===G,{});

 /* 6. the choice of journey */
 const kinds=[...FREE_TH.map(t=>def(9,'clear',t)),...MINIS.map(m=>({s:9,kind:'mini',goal:'mini',mini:m,th:MTH[m],name:MNM[m]})),def(9,'rest','meadow',{kind:'rest'}),routeOpts(NS)[0]];
 const bad=[],fits={};
 for(const to of kinds)for(const from of kinds.slice(0,-1))for(let i=0;i<6;i++){const k=jnPick(from,to);jnLast=k;
  const ok=!!JN[k]&&(to.goal==='boss'?k==='castle':k!=='castle');if(!ok)bad.push([from.th,to.th,k]);(fits[to.th]=fits[to.th]||{})[k]=1}
 rec('every kind of destination gets a valid journey (the castle only the castle road)',!bad.length&&routeOpts(NS)[0].goal==='boss',{bad:bad.slice(0,5)});
 rec('the forest trail goes to meadow, autumn, dusk, sunset and night islands only',['meadow','autumn','dusk','sunset','night'].every(t=>fits[t].forest)&&!['snow','storm','highsky','volcano','arcane','castle'].some(t=>fits[t]&&fits[t].forest),{fits});
 let rep=0;jnLast='';const mt=def(9,'clear','meadow');for(let i=0;i<40;i++){const k=jnPick(mt,mt);if(k===jnLast)rep++;jnLast=k}
 rec('never the same journey twice in a row when another fits',rep===0,{rep});
 /* (1.6.0: snow now has its own journey, so the fallback is checked on a castle-themed normal island, where only the bridge fits) */
 jnLast='';const sn=def(9,'clear','castle');let rb=0;for(let i=0;i<10;i++){const k=jnPick(sn,sn);if(k==='bridge')rb++;jnLast=k}
 rec('the rope bridge is the fallback when nothing else fits',rb===10,{rb});
 rec('the rope bridge can be picked for every island but the castle',!JN.bridge.castle&&kinds.filter(to=>to.goal!=='boss').every(to=>JN.bridge.pick(kinds[0],to)>0),{});

 /* 7. each journey plays through, with its sounds; the castle road ends inside the hall */
 const want={bridge:['jn_step_wood','jn_plank_crack','jn_bird','jn_wind'],forest:['jn_step_grass','jn_animal'],castle:['jn_step_stone','jn_torch','jn_bats','jn_doors','jn_wind']};
 for(const k of ['bridge','forest','castle']){fresh();SND.length=0;const from=CUR;
  if(k==='castle')setupStage(NS,routeOpts(NS)[0]);else setupStage(9,def(9,'clear',k==='forest'?'meadow':'highsky'));
  jnBegin(from,k);const d=cut&&cut.dur;let frames=0;until(()=>{if(jn()&&frames++%3===0)draw();return!jn()},12);
  rec(k+': plays for its whole length and then arrives',cut===null||cut.kind==='arrive',{k:cut&&cut.kind});
  rec(k+': its length',k==='castle'?d>=7&&d<=9:d>=4&&d<=7,{d});
  rec(k+': its sounds',want[k].every(n=>SND.includes(n))&&SND.includes('jn_arrive'),{SND:[...new Set(SND)]});
  if(k==='castle'){rec('castle: the road ends in the hall, the Count waiting',!cut&&!!B&&P.x===80&&P.y===G&&th.castle,{cut:cut&&cut.kind,x:P.x});
   const n0=SND.length;run(.5);rec('castle: the arrival is not played twice',!SND.slice(n0).includes('jn_arrive'),{})}}

 /* 8. no errors over 200 random transitions: skipped, cancelled, played out, continued, any destination, drawn now and then */
 fresh();let n=0,errs=[],js=0,cast=0;const ks={};
 for(let i=0;i<200;i++){
  try{
   if(mode!=='play'){fresh()}
   const ro=routeOpts(1+Math.floor(rnd()*(NS+12))),nx=rnd()<.06?routeOpts(NS)[0]:ro[Math.floor(rnd()*ro.length)];if(nx.goal==='boss')cast++;
   if(rnd()<.5)P.w=Math.floor(rnd()*6);SAVE.race=Object.keys(RC)[i%5];stats();
   leave(nx);const how=rnd();let f=0;
   until(()=>{if(jn()){ks[cut.jn]=1;if(f===0)js++;f++;if(f%7===0)draw();
     if(how<.3&&cut.t>.3+rnd()*2){press('enter');step(DT);rel('enter')}
     else if(how<.45&&cut.t>1)cut=null;
     else if(how<.55&&cut.t>1){const sv=localStorage.getItem(rKey(1));init();mode='title';cut=null;localStorage.setItem(rKey(1),sv);readRun(1);resumeRun()}}
    return!cut},20);
   if(cut){errs.push('stuck '+cut.kind);cut=null}
   if(!Number.isFinite(P.x)||!Number.isFinite(P.y))errs.push('hero lost');
   draw();n++}catch(e){errs.push(String(e&&e.stack||e).slice(0,300))}}
 rec('200 random transitions without an error',n===200&&!errs.length&&!(window.__errs||[]).length,{n,errs:errs.slice(0,3),page:(window.__errs||[]).slice(0,3)});
 rec('they included every journey',ks.bridge&&ks.forest&&ks.castle,{ks,js,cast});
 out.data.random={n,js,cast,ks:Object.keys(ks)};
}catch(e){rec('threw',false,String(e&&e.stack||e))}
finish()})();
