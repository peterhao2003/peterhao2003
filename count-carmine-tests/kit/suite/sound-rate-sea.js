/* How often the sea asks for its sounds. The ocean quest's sfx calls were written while their names had no recipe, so nobody had heard
   what a call made every tick would do. Here each sea level is played for 40 game seconds with the boss attacking and a hero who is kept
   alive, chases the boss, strikes, dashes, hides and leaves hiding; then the drowning clock runs through its warnings and its last seconds.
   sfx is wrapped (it returns early without a sound card, so the count is taken in the wrapper). */
(function(){const out={steps:[],data:{}};const rec=(n,ok,info)=>out.steps.push({name:n,ok:!!ok,info:ok?undefined:info});
function finish(){out.errors=window.__errs;const p=document.createElement('pre');p.id='__t';p.textContent='B64['+btoa(unescape(encodeURIComponent(JSON.stringify(out))))+']';document.body.appendChild(p)}
try{
 window.__noCamp=1;const DT=1/120,keys=()=>{for(const k in D)D[k]=0;for(const k in K)K[k]=0};
 const fresh=()=>{localStorage.clear();readSave(1);cleanSave();readRun(1);SAVE.dsel=2;DIFF=2;save();startPlay();cut=null};
 let clock=0,cur='';const C={};const s0=sfx;
 sfx=function(n,o){const q=C[n]||(C[n]={n,ts:[],lv:{},bad:0});q.ts.push(clock);q.lv[cur]=1;
  const v=o&&o.v!==undefined?+o.v:1,p=o&&o.p!==undefined?+o.p:1;if(!isFinite(v)||v<=.001||!isFinite(p)||p<=0)q.bad++;return s0.apply(this,arguments)};
 const SEA=['oq','oqv','oqc','oqs','oqh'],isSea=n=>SEA.includes(n.split('_')[0]);
 for(const L of [1,2,3]){cur='L'+L;fresh();keys();setupStage(OQ_AT-1,oqDef(L));cut=null;P.x=400;P.y=G-60;P.on=false;P.vy=0;let hid=0;
  for(let i=0;i<120*40;i++){const t=i/120;P.hp=P.mh;P.st=P.ms;keys();
   const b=gs.oqB,o=b&&b.tg&&b.tg.find(q=>q.hp>0&&!(q.d>0)),ph=t%14;   /* 9 s of fighting, then 2.5 s behind a pillar */
   if(o&&!cleared){if(ph<9||ph>11.6){const dx=o.x-P.x,dy=(o.y+10)-P.y;if(Math.abs(dx)>70)K[dx>0?'d':'a']=1;if(dy<-30)K.w=1;else if(dy>40)K.s=1;
      if(i%60===0)D.e=.15;if(i%240===120)D.r=.15;if(i%600===300)D.c=.15;hid=0}
     else if(!hid){const pl=(gs.oqPil||[]).slice().sort((a,c)=>Math.abs(a.x-P.x)-Math.abs(c.x-P.x))[0];if(pl){P.x=pl.x+30;K.h=1;D.h=.15;hid=1}}}
   step(DT);clock+=DT}}
 cur='clock';fresh();keys();setupStage(OQ_AT-1,oqDef(1));cut=null;P.x=400;P.y=G-60;if(gs.oqB)gs.oqB.st.cd=1e9;
 for(const [at,sec] of [[61,2],[31,2],[11.5,13]]){gs.oqT=at;for(let i=0;i<120*sec;i++){P.hp=P.mh;step(DT);clock+=DT}}
 /* the numbers per name */
 const rows=[];for(const n in C){const ts=C[n].ts;let run=0,consec=0,mx=0;for(let i=1;i<ts.length;i++){run=ts[i]-ts[i-1]<=DT*1.5?run+1:0;consec=Math.max(consec,run)}
  for(let i=0,j=0;i<ts.length;i++){while(ts[i]-ts[j]>1)j++;mx=Math.max(mx,i-j+1)}
  rows.push({n,sea:isSea(n),has:!!(SFX[n]&&Array.isArray(SFX[n].L)),tot:ts.length,mx,consec,bad:C[n].bad,lv:Object.keys(C[n].lv)})}
 const sea=rows.filter(r=>r.sea),per=L=>sea.filter(r=>r.lv.includes(L)).length;
 out.data.asked=rows.length;out.data.sea=sea.length;out.data.per=[per('L1'),per('L2'),per('L3'),per('clock')];
 out.data.most=sea.slice().sort((a,b)=>b.mx-a.mx).slice(0,6).map(r=>r.n+' '+r.mx+' in a second, '+r.tot+' in all');
 rec('the fights were fought: every level asked for 8 or more of the sea\'s sounds, the clock for its 3',per('L1')>=8&&per('L2')>=8&&per('L3')>=8&&per('clock')>=3,out.data.per);
 rec('every sound asked for in the sea has a recipe',rows.length>20&&rows.every(r=>r.has),rows.filter(r=>!r.has).map(r=>r.n).slice(0,12));
 rec('none of the sea\'s sounds is asked for on two ticks in a row',sea.every(r=>r.consec===0),sea.filter(r=>r.consec).map(r=>r.n+' '+r.consec));
 rec('none of them more than 6 times in any one second',sea.every(r=>r.mx<=6),sea.filter(r=>r.mx>6).map(r=>r.n+' '+r.mx));
 rec('every volume and pitch passed can be heard (finite, above .001)',rows.every(r=>!r.bad),rows.filter(r=>r.bad).map(r=>r.n+' '+r.bad));
}catch(e){rec('threw',false,String(e&&e.stack||e))}finish()})();
