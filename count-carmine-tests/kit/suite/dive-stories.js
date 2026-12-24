/* The three dives of the trident quest as small stories (div, 2026-12-25; the owner: "also the trident quest has the animation when you frist start and
   diving deaper. can you improve the animations and make it more dramatic and better looking?"). Checked with the real loop at 60 pictures a second:
   every version lasts 6 to 9 s, is drawn without an error, by the diver alone after the run on the jetty, at least 1.45 times as large until the
   view draws back to the arena; a dive that ran to its end is followed by the game at once, in the same picture (hero at 70,G, no cut, no fade);
   Enter gives the usual arrival; every sound it asks for exists; a single moment drawn by a test (a bare scene object) never touches the game */
(function(){const out={steps:[],data:{}};const rec=(n,ok,info)=>out.steps.push({name:n,ok:!!ok,info:ok?undefined:info});
function finish(){window.__noCamp=1;out.errors=window.__errs;const p=document.createElement('pre');p.id='__t';p.textContent='B64['+btoa(unescape(encodeURIComponent(JSON.stringify(out))))+']';document.body.appendChild(p)}
try{window.__noCamp=1;window.__noFast=1;window.__oqOn=1;window.requestAnimationFrame=()=>0;let ts=1e6;
 const keys=()=>{for(const k in D)D[k]=0;for(const k in K)K[k]=0},def=s=>({s,kind:'normal',goal:'clear',th:'meadow',name:'Test',haz:'',chest:false,forge:false});
 const fresh=()=>{localStorage.clear();readSave(1);cleanSave();readRun(1);for(const k of [1,2,3,4,5,6])SAVE.wf[k]=1;SAVE.oq=7;SAVE.wl=[6,0];SAVE.dsel=2;DIFF=2;save();startPlay();cut=null;keys();scErr='';oqErr=''};
 const begin=(L,inn)=>{fresh();if(inn){setupStage(OQ_AT-1,def(OQ_AT-1));cut=null;const jf=CUR,d=oqDef(L);window.__noCamp=0;setupStage(d.s,d);jnBegin(jf,'oqDive')}else{setupStage(OQ_AT-1,oqDef(L-1));cut=null;window.__noCamp=0;oqDive(L)}return cut};
 const asked=new Set(),miss=[],s0=sfx;sfx=function(n){asked.add(n);if(!SFX[n])miss.push(n);return s0.apply(this,arguments)};
 let sc=[],nJ=0,tNow=0;const dv0=oqvDiver,jh0=jnHero;
 oqvDiver=function(){const m=g.getTransform(),k=g===cv.getContext('2d')?S:Math.hypot(m.a,m.b)/Math.max(1e-9,Math.hypot(m.a,m.b))*S;sc.push([tNow,Math.hypot(m.a,m.b)/S]);return dv0.apply(this,arguments)};
 jnHero=function(){if(tNow>1.02)nJ++;return jh0.apply(this,arguments)};
 const WANT={in1:6.9,d2:6.8,d3:6.6,in3:8.5};
 for(const [nm,L,inn] of [['in1',1,1],['d2',2,0],['d3',3,0],['in3',3,1]]){
  const s=begin(L,inn),ok=!!s&&s.kind==='journey'&&s.jn==='oqDive',du=ok?s.dur:0,h0=[P.hp,P.w,P.dg,wv].join();sc=[];nJ=0;let n=0,errs=0;
  while(cut===s&&n++<700){tNow=s.t;ts+=1000/60;frame(ts)}
  const t=n/60,early=sc.filter(q=>q[0]<du-.85),mn=Math.min(...early.map(q=>q[1])),mx=Math.max(...sc.map(q=>q[1])),last=sc.length?sc[sc.length-1][1]:0;
  out.data[nm]={du,t:Math.round(t*100)/100,min:Math.round(mn*100)/100,max:Math.round(mx*100)/100,last:Math.round(last*100)/100,pics:sc.length};
  rec(nm+': lasts '+WANT[nm]+' s (6 to 9) and ends by itself',ok&&Math.abs(du-WANT[nm])<.01&&du>=6&&du<=9&&Math.abs(t-du)<.06,{du,t});
  rec(nm+': drawn without an error, by the diver alone after the run'+(inn?' on the jetty':''),!scErr&&!oqErr&&nJ===0&&sc.length>du*60-70,{scErr,oqErr,nJ,n:sc.length});
  rec(nm+': the hero is at least 1.45 times as large until the view draws back (a sixth of the picture), and ends as large as in the game',mn>=1.45&&Math.abs(last-1)<.02&&(!inn||mx>=2),out.data[nm]);
  rec(nm+': the game goes on at once in the arena: no cut, no fade, the hero at 70,G as he was',!cut&&mode==='play'&&P.x===70&&P.y===G&&P.on&&fade<=0&&cam===0&&CUR.oq===L&&gs.oqB&&gs.oqB.L===L&&[P.hp,P.w,P.dg,wv].join()===h0,{cut:cut&&cut.kind,x:P.x,y:P.y,fade,cam});
  window.__noCamp=1}
 /* Enter: the usual arrival, at any moment */
 {const bad=[];for(const [L,inn] of [[1,1],[2,0],[3,0]])for(const u of [0,.3,.6,.93]){const s=begin(L,inn);let n=0;while(cut===s&&s.t<u*s.dur&&n++<700){ts+=1000/60;frame(ts)}D.enter=.15;ts+=1000/60;frame(ts);keys();
   if(!(cut&&cut.kind==='arrive'&&!scErr))bad.push([L,u,cut&&cut.kind,scErr]);window.__noCamp=1}rec('Enter ends every dive at once and gives the usual arrival (12 moments)',!bad.length,bad)}
 /* a single moment, drawn by itself: no error, and neither the hero, the camera nor the swim state is touched */
 {fresh();setupStage(OQ_AT-1,def(OQ_AT-1));cut=null;const c=document.createElement('canvas');c.width=W;c.height=H;const x=c.getContext('2d');let e='',n=0;const pv=()=>JSON.stringify([P.x,P.y,P.f,P.on,P.mv,cam,camY,OQPV.on,OQPV.dv,OQPV.k,typeof drawP]),a=pv();
  for(const L of [1,2,3])for(const inn of [true,false])for(let t=.1;t<8.6;t+=.37){const s={t,u:t/8,dur:8,k:'oqDive',lay:{},from:CUR,to:oqDef(L)};s.oqvL=L;s.oqvIn=inn;onto(x,()=>{g.save();try{if(inn)oqvDiveIn(s);else oqvDiveDown(s)}catch(q){e=e||String(q&&q.stack||q)}g.restore()});n++;kbJn(s)}
  rec('every version drawn moment by moment by a test ('+n+' pictures): no error, the game untouched',e===''&&pv()===a,{e:e.slice(0,400),a,b:pv()})}
 oqvDiver=dv0;jnHero=jh0;sfx=s0;out.data.sounds=[...asked].filter(n=>/^oq/.test(n));
 rec('every sound the dives ask for exists ('+out.data.sounds.length+' sea sounds), the old four among them',!miss.length&&['oqv_jetty_run','oqv_dive_leap','oq_dive','oqv_dive_deep'].every(n=>asked.has(n)),{miss,a:out.data.sounds});
 rec('no bubbles: the old painter of them is gone',typeof oqvBubbles==='undefined',{});
 rec('no error',!window.__errs.length&&!scErr&&!oqErr,[window.__errs.slice(0,3),scErr,oqErr]);
}catch(e){rec('THE TEST THREW',false,String(e&&e.stack||e).slice(0,900))}
finish()})();
