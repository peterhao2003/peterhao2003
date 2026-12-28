(function(){
const out={steps:[],data:{}};const rec=(name,ok,info)=>out.steps.push({name,ok:!!ok,info:ok?undefined:info});
function finish(){out.errors=window.__errs;const p=document.createElement('pre');p.id='__t';p.textContent='B64['+btoa(unescape(encodeURIComponent(JSON.stringify(out))))+']';document.body.appendChild(p)}
try{
 if(typeof OQ_PW!=='undefined'){OQ_PW.hp=[1,1];OQ_PW.d=[1,1]}if(typeof DIFU!=='undefined')DIFU.fill(1);   /* DIFU: and without the raise of 2.9.1 for every enemy, 10 to 30 % by difficulty (enemy-health-up.js and ocean-strength.js check that one) */   /* at the strength these checks were written for: the bosses' health and damage are 5 and 3.5 times that since 2026-12-22 (God 6 and 4.5; ocean-strength.js) */
 window.__noCamp=1;const DT=1/120;
 const fresh=(d,pre)=>{localStorage.clear();readSave(1);cleanSave();readRun(1);SAVE.dsel=d||0;DIFF=d||0;if(pre)pre();cleanSave();save();startPlay();cut=null};
 const keys=()=>{for(const k in D)D[k]=0;for(const k in K)K[k]=0};
 const def=(s,goal,t,haz)=>({s,kind:'normal',goal:goal||'clear',th:t||'meadow',name:'Test',haz:haz||'',chest:false,forge:false});
 const stage=(s,goal,d,t,pre,haz)=>{fresh(d,pre);keys();setupStage(s,def(s,goal,t,haz));cut=null;gs.ev=null;enemies=[];zones=[];eshots=[];chests=[];P.x=400;P.y=G;P.on=true;P.vy=0;P.hp=P.mh;P.st=P.ms};
 /* ocean level L on difficulty d (2 Hard, 3 God); quiet:1 keeps the boss from attacking */
 const ocean=(L,d,pre,quiet)=>{fresh(d===undefined?2:d,pre);keys();setupStage(OQ_AT-1,oqDef(L));cut=null;P.x=400;P.y=G;P.on=true;P.vy=0;P.hp=P.mh;P.st=P.ms;if(quiet&&gs.oqB)gs.oqB.st.cd=1e9;return gs.oqB};
 const run=(sec,each)=>{let t=0;while(t<sec){if(each&&each(t)===true)break;step(DT);t+=DT}return t};
 const near=(a,b,e)=>Math.abs(a-b)<=(e===undefined?.011:e);
 /* the Hydra: its level, its three heads, the stages, the parts, the scheduler's three rules, the damage caps */
 window.__oqOn=1;
 const MID={sk:{mig:3,end:2,vit:2},bo:{might:1},en:1};
 const mid=(d,w)=>{const b=ocean(3,d,()=>{SAVE.wf={1:1,2:1,3:1,4:1,5:1,6:1};SAVE.wl=[w||0]});P.w=w||0;Object.assign(P.sk,MID.sk);P.bo=Object.assign({},MID.bo);P.en={[w||0]:MID.en};stats();P.crit=0;P.hp=P.mh;P.st=P.ms;return b};
 const kill=o=>{o.hp=1;hurtFoe(o,5,'X')};
 let b=ocean(3,2),st=b.st;
 rec('registered over the placeholder: name, a hall 2,000 wide, five pillars, limit 5:30',b.nm==='The Hydra'&&WW===2000&&gs.oqPil.map(p=>p.x).join()==='165,450,735,1020,1310'&&gs.oqT0===330,{nm:b.nm,WW});
 {let far=0;for(let x=10;x<=OQH.XR;x+=5)far=Math.max(far,Math.min(...gs.oqPil.map(p=>Math.abs(p.x-x))));rec('every x the hero can reach (up to the body, '+OQH.XR+') is within 170 px of a pillar',far<=170&&OQH.XR<OQH.BX,{far});
  const slow=272*.6*.85*.7,sw=Math.max(...WP.map(w=>w.H.t))/.85;out.data.reach={far,slow,sw,need:sw+(far-OQ_HIDR+4)/slow};
  rec('the slowest hero ends the longest heavy swing and reaches a pillar inside the hide warning ('+OQH.A.hide.t+' s)',sw+(far-OQ_HIDR+4)/slow<OQH.A.hide.t,{far,slow,sw})}
 rec('exactly three targets, 800 / 900 / 1,000 on Hard, heads 2 and 3 asleep (inv)',b.tg.length===3&&b.tg.map(o=>o.mh).join()==='800,900,1000'&&b.tg.map(o=>o.inv|0).join()==='0,1,1'&&b.tg.every(o=>!o.oqTch),{});
 rec('only the awake head can be hit: the sleepers are not among the foes',foes().includes(b.tg[0])&&!foes().includes(b.tg[1])&&!foes().includes(b.tg[2]),{});
 b=ocean(3,3);rec('God: 1,000 / 1,125 / 1,250',b.tg.map(o=>o.mh).join()==='1000,1125,1250',{m:b.tg.map(o=>o.mh)});
 /* quiet */
 b=ocean(3,2,null,1);run(20);rec('quiet (b.st.cd=1e9): no attack in 20 s',gs.oqW.length===0,{n:gs.oqW.length});
 /* stages and parts */
 b=ocean(3,2);st=b.st;P.x=OQH.BX-OQM.GD.bite;run(3);   /* it rears up and roars first (OQH.RR); the hero is as near as she wants them for a bite, so she stands */
 rec('heads follow oqx/oqy: head 1 rests beside the last pillar',Math.abs(b.tg[0].x-OQH.HOME[0][0])<12&&Math.abs(b.tg[0].y-(G+OQH.HOME[0][1]))<14&&b.tg[0].x-gs.oqPil[4].x<120,{x:b.tg[0].x,y:b.tg[0].y});
 st.cd=0;run(.05);const w0=gs.oqW[0];rec('stage 1: the Biter attacks first with a blue bite',st.stg===1&&w0&&w0.k==='w'&&st.hd[0].a&&st.hd[0].a.f==='bite',{});
 kill(b.tg[0]);
 rec('head 1 beaten: part 0 drops, its own warning is taken back, stage 2, head 2 awake, head 3 asleep',gs.oqDr.length===1&&gs.oqDr[0].p===0&&!gs.oqW.includes(w0)&&st.stg===2&&b.tg[1].inv===0&&b.tg[2].inv===1&&st.hd[0].m===2&&st.hd[1].m===1&&!b.dead,{dr:gs.oqDr,stg:st.stg});
 rec('the waking head waits '+OQH.WAKE+' s before it attacks',st.cd>=OQH.WAKE-.01,{cd:st.cd});
 kill(b.tg[1]);rec('head 2 beaten: part 1, stage 3, head 3 awake',gs.oqDr.some(d=>d.p===1)&&st.stg===3&&b.tg[2].inv===0&&!b.dead,{});
 run(.1);kill(b.tg[2]);run(.2);
 rec('head 3 beaten: part 2, all three parts counted, the Hydra is beaten and the level cleared',gs.oqParts===7&&cleared&&SAVE.wf[6]===1,{p:gs.oqParts,cleared});
 /* the scheduler, per stage, Hard and God: every warning's go-off time is logged */
 for(const d of [2,3])for(const sg of [1,2,3]){
  b=mid(d,0);st=b.st;for(let i=0;i<sg-1;i++)kill(b.tg[i]);gs.oqDr=[];P.x=1320;
  const L=[],seen=new Set(),hs=new Set(),starts=[];let bad='',maxPc=0,maxHide=0,hp0=P.mh;
  run(150,()=>{P.hp=P.mh;hp0=P.hp;P.x=1320+Math.sin(b.t*.3)*120;
   for(const h of st.hd)if(h.a)hs.add(h.i);
   for(const w of gs.oqW){if(!seen.has(w)){seen.add(w);starts.push({t:b.t,hide:w.hide,k:w.k,n:gs.oqW.filter(q=>!q.done&&q!==w).length});
     if(w.hide&&w.unb&&gs.oqW.some(q=>!q.done&&q!==w))bad+=' hide started with a live warning at '+b.t.toFixed(1)}
    if(w.done&&!w.oqhT){w.oqhT=b.t;const q=L.find(v=>v.k===w.k&&v.t===b.t);if(!q)L.push({t:b.t,k:w.k,hide:w.hide,unb:w.unb,m:w.m})}}});   /* a row of jets goes off as one */
  L.sort((p,q)=>p.t-q.t);let minGap=9,minBlue=9,minHide=99,lastHide=-99;
  for(let i=1;i<L.length;i++){const g0=L[i].t-L[i-1].t;if(!L[i].unb&&!L[i-1].unb)minBlue=Math.min(minBlue,g0);else minGap=Math.min(minGap,g0)}
  for(const q of L)if(q.hide){minHide=Math.min(minHide,q.t-lastHide);lastHide=q.t;
   /* nothing else goes off from its start until HAFT + the shortest warning after it */
   if(L.some(v=>v!==q&&v.t>q.t-q.m+.02&&v.t<q.t+OQH.HAFT+.9))bad+=' something went off around the hide attack of '+q.t.toFixed(1)}
  const nh=L.filter(q=>q.hide).length;
  out.data[DIFN[d]+' stage '+sg]={n:L.length,hides:nh,minGap:+minGap.toFixed(2),minBlue:+minBlue.toFixed(2),minHide:+minHide.toFixed(1),heads:[...hs].join('')};
  rec(DIFN[d]+', stage '+sg+': only the awake head attacks (the heads beaten before have dropped off); two attacks never go off within '+OQH.LAND+' s unless both are blue (then '+OQH.A.volley.gap+' s); hide attacks alone and at least '+OQH.HGAP+' s apart',
   hs.size===1&&hs.has(sg-1)&&L.length>20&&nh>=3&&minGap>=OQH.LAND-.02&&minBlue>=OQH.A.volley.gap-.02&&minHide>=OQH.HGAP&&!bad&&L.every(q=>!q.hide||q.m>=OQ_HMIN),{bad,minGap,minBlue,minHide,nh,hs:[...hs],n:L.length})}
 /* damage caps on the mid-journey hero: each attack taken in full */
 {const caps={};
  for(const k of Object.keys(OQH.A)){b=mid(2,0);st=b.st;st.cd=1e9;
   const h=st.hd[0];
   P.x=1320;P.y=G;P.hurt=0;P.hp=P.mh;oqhGo(b,h,k);const w0=gs.oqW[0],hx=k==='whirl'?w0.x:1320,hy=k==='whirl'?w0.y+26:G;let lo=0;run(OQH.A[k].t+2.4,()=>{P.x=hx;P.y=hy;P.vy=0;if(P.hp<P.mh){lo=Math.max(lo,(P.mh-P.hp)/P.mh);P.hp=P.mh;P.hurt=0}});caps[k]=+lo.toFixed(3)}
  out.data.caps=caps;
  rec('each attack takes exactly its share of max health; ordinary at most 30%, the hide attack at most 45%',Object.keys(OQH.A).every(k=>near(caps[k],OQH.A[k].pc,.004)&&caps[k]<=(k==='hide'?.45:.3)),caps)}
 /* bite and bash end where the neck ends */
 b=mid(2,0);st=b.st;st.cd=1e9;P.x=60;P.y=G;oqhGo(b,st.hd[0],'bite');{const w=gs.oqW[0];run(1.5,()=>{P.x=60;P.y=G});rec('a hero far to the left is out of the bite\'s reach ('+OQH.RCH+' px from the shoulder)',w.done&&w.res===0&&P.hp===P.mh&&w.x>OQH.NK[0][0]-OQH.RCH-1,{x:w.x,res:w.res})}
 /* a parried bite dazes the head */
 b=mid(2,0);st=b.st;st.cd=1e9;P.x=1384;P.y=G;oqhGo(b,st.hd[0],'bite');{const w=gs.oqW[0];run(2,()=>{P.x=1384;P.y=G;if(!w.done&&w.t<.1&&!K.f)press('f');return !!w.done});rel('f');
  rec('a parried bite hurts nobody and dazes the head for '+OQH.DAZE+' s (no attack from it meanwhile)',w.res===2&&P.hp===P.mh&&st.hd[0].daze>OQH.DAZE-.3,{res:w.res,daze:st.hd[0].daze});
  st.cd=0;run(1);rec('a dazed head does not attack',gs.oqW.filter(q=>!q.done).length===0,{});run(1.6);rec('and attacks again when the daze is over',gs.oqW.some(q=>!q.done),{})}
 /* an unknown sound name is silent and harmless */
 {let ok=1;try{sfx('oqh_no_such_sound',{x:1})}catch(e){ok=0}rec('sfx with an unknown oqh_ name does not throw',ok,{})}
 out.data.oqErr=oqErr||undefined;rec('no error inside an oq hook',!oqErr,oqErr);
}catch(e){rec('threw',false,String(e&&e.stack||e))}
finish()})();
