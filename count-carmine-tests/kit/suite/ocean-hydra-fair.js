(function(){
const out={steps:[],data:{}};const rec=(name,ok,info)=>out.steps.push({name,ok:!!ok,info:ok?undefined:info});
function finish(){out.errors=window.__errs;const p=document.createElement('pre');p.id='__t';p.textContent='B64['+btoa(unescape(encodeURIComponent(JSON.stringify(out))))+']';document.body.appendChild(p)}
try{
 window.__noCamp=1;const DT=1/120;
 const fresh=(d,pre)=>{localStorage.clear();readSave(1);cleanSave();readRun(1);SAVE.dsel=d||0;DIFF=d||0;if(pre)pre();cleanSave();save();startPlay();cut=null};
 const keys=()=>{for(const k in D)D[k]=0;for(const k in K)K[k]=0};
 const def=(s,goal,t,haz)=>({s,kind:'normal',goal:goal||'clear',th:t||'meadow',name:'Test',haz:haz||'',chest:false,forge:false});
 const stage=(s,goal,d,t,pre,haz)=>{fresh(d,pre);keys();setupStage(s,def(s,goal,t,haz));cut=null;gs.ev=null;enemies=[];zones=[];eshots=[];chests=[];P.x=400;P.y=G;P.on=true;P.vy=0;P.hp=P.mh;P.st=P.ms};
 /* ocean level L on difficulty d (2 Hard, 3 God); quiet:1 keeps the boss from attacking */
 const ocean=(L,d,pre,quiet)=>{fresh(d===undefined?2:d,pre);keys();setupStage(OQ_AT-1,oqDef(L));cut=null;P.x=400;P.y=G;P.on=true;P.vy=0;P.hp=P.mh;P.st=P.ms;if(quiet&&gs.oqB)gs.oqB.st.cd=1e9;return gs.oqB};
 const run=(sec,each)=>{let t=0;while(t<sec){if(each&&each(t)===true)break;step(DT);t+=DT}return t};
 const near=(a,b,e)=>Math.abs(a-b)<=(e===undefined?.011:e);
 /* fairness: every attack of the Hydra has an answer, also for the slowest hero (97 px a second) who is in the longest heavy swing when the warning starts */
 window.__oqOn=1;
 const slowest=(x,y,w)=>{const b=ocean(3,2,()=>{SAVE.wf={1:1,2:1,3:1,4:1,5:1,6:1};SAVE.wl=[w===undefined?2:w]},1);P.w=w===undefined?2:w;stats();P.spd=97.1/wtSpd();P.x=x;P.y=y===undefined?G:y;P.hp=P.mh;P.st=P.ms;P.hurt=0;return b};
 const swingH=()=>{press('r');run(.05);rel('r')};
 const upOut=w=>{if(P.act)return;K.w=1;if(P.y>w.y-6&&!(D.w>0)&&(P.vy>-60))D.w=.15};
 /* a warning's hit is over: it went off, and if its picture lasts (a wave, a beam, a roar), that time has passed too */
 const over=w=>!!w.done&&!(w.last>0);
 let b,st,w;
 /* the hide attack, from the worst place, out of a heavy swing */
 for(const x0 of [308,878,1165,OQH.XR,10]){b=slowest(x0);st=b.st;oqhGo(b,st.hd[0],'hide');w=gs.oqW[0];swingH();const act0=P.act;
  run(4.4,()=>{if(over(w))return true;const p=gs.oqPil.slice().sort((m,n)=>Math.abs(m.x-P.x)-Math.abs(n.x-P.x))[0];K.a=K.d=0;if(P.oqHid)return;if(Math.abs(p.x-P.x)<OQ_HIDR-6){if(!K.h)press('h');else rel('h')}else K[p.x>P.x?'d':'a']=1});keys();
  rec('hide attack: the slowest hero, in a heavy axe swing at x '+x0+' when it starts, is hidden in time',act0==='H'&&w.res===4&&P.hp===P.mh,{act0,res:w.res,x:P.x,hid:P.oqHid})}
 /* the sweep over the floor */
 b=slowest(1320);st=b.st;oqhGo(b,st.hd[0],'sweep');w=gs.oqW[0];swingH();{const a0=P.act;run(3,()=>{if(over(w))return true;upOut(w)});keys();
  rec('sweep: the slowest hero ends a heavy swing on the floor and still swims above it',a0==='H'&&w.res===0&&P.hp===P.mh,{a0,res:w.res,y:P.y,top:w.y})}
 b=slowest(1320);st=b.st;oqhGo(b,st.hd[0],'sweep');w=gs.oqW[0];run(3,()=>over(w));rec('sweep: a hero who stays on the floor is hit',w.res===1,{res:w.res});
 /* the beam */
 for(const y0 of [G,G-60,230,120]){kill0();b=slowestS(y0);st=b.st;oqhGo(b,st.hd[1],'beam');w=gs.oqW[0];swingH();const a0=P.act,up=w.y-6>=OQ_TOP;
  run(3.4,()=>{if(over(w))return true;if(P.act)return;if(up)upOut(w);else K.s=1});keys();
  rec('beam at the hero\'s height (feet at y '+y0+'): out of a heavy swing the slowest hero swims '+(up?'above':'below')+' it',a0==='H'&&w.res===0&&P.hp===P.mh,{a0,res:w.res,y:P.y,wy:w.y,up})}
 function kill0(){}
 function slowestS(y){const q=slowest(1320,y);q.tg[0].hp=1;hurtFoe(q.tg[0],5,'X');q.st.cd=1e9;gs.oqDr=[];P.vy=0;return q}
 b=slowestS(G);st=b.st;oqhGo(b,st.hd[1],'beam');w=gs.oqW[0];P.x=OQH.XR;run(3.4,()=>{P.x=OQH.XR;return over(w)});rec('beam: it reaches the hero everywhere in front of the body (the body is solid, so nobody stands beside it)',w.res===1&&w.w===OQH.BX,{res:w.res,w:w.w});
 /* the blue attacks: block, parry, swim out */
 for(const k of ['bite','bash']){
  b=slowest(1384);st=b.st;oqhGo(b,st.hd[0],k);w=gs.oqW[0];press('f');run(3,()=>!!w.done);rel('f');
  rec(k+': a block takes it (no damage, guard not broken)',w.res===3&&P.hp===P.mh&&P.blk,{res:w.res,st:P.st,blk:P.blk});keys();
  b=slowest(1384);st=b.st;oqhGo(b,st.hd[0],k);w=gs.oqW[0];run(3,()=>{if(!w.done&&w.t<.1&&!K.f)press('f');return !!w.done});rel('f');
  rec(k+': a parry takes it',w.res===2&&P.hp===P.mh,{res:w.res});keys();
  /* an ordinary hero (not slowed by armour) swims out once the shape stands still */
  b=ocean(3,2,null,1);st=b.st;P.x=1384;P.y=G;oqhGo(b,st.hd[0],k);w=gs.oqW[0];const fz=OQH.A[k].fz;run(3,()=>{if(w.done)return true;if(w.t<=fz){K.a=1;if(P.dcd<=0&&!(P.dash>0))D.c=.15}});keys();
  rec(k+': an unarmoured hero swims out of it after it stops following ('+fz+' s before it goes off)',w.res===0&&P.hp===P.mh,{res:w.res,x:P.x,wx:w.x,spd:P.spd*wtSpd()})}
 /* a volley: three bolts blocked in a row from full stamina */
 b=slowestS(G);st=b.st;P.x=1384;P.st=P.ms;oqhGo(b,st.hd[1],'volley');{const l=gs.oqW.slice();press('f');run(4,()=>l.every(q=>q.done));rel('f');
  rec('volley: all three bolts can be blocked in a row without the guard breaking',l.length===3&&l.every(q=>q.res===3)&&P.hp===P.mh&&P.st>0,{res:l.map(q=>q.res),st:P.st})}
 /* a hero in hiding is not caught by what comes after the hide attack: nothing starts until HAFT after it */
 b=slowest(1310);st=b.st;st.in=1;st.cd=0;st.hd[0].n=OQH.PAT[0].indexOf('hide');run(.05);w=gs.oqW[0];{press('h');run(.1);rel('h');let nx=null;run(8,()=>{nx=gs.oqW.find(q=>q!==w&&!q.done);return !!nx});
  rec('after the hide attack went off the next warning starts '+OQH.HAFT+' s later at the earliest, and is not one to hide from',w.hide&&w.res===4&&nx&&!nx.hide&&st.cd>0,{res:w.res,nx:nx&&nx.k});
  out.data.afterHide={next:nx&&nx.k,warn:nx&&nx.m}}
 /* blue attacks out of the longest heavy swing: the shield is still up in time */
 {const wl=WP.map((q,i)=>[q.H.t,i]).filter(q=>q[1]!==3).sort((m,n)=>n[0]-m[0])[0][1];out.data.slowW=wl;
  for(const k of ['bite','bash','volley']){b=slowest(1384,G,wl);st=b.st;const h=k==='volley'?st.hd[1]:st.hd[0];oqhGo(b,h,k);const l=gs.oqW.slice();swingH();const a0=P.act;press('f');run(5,()=>l.every(q=>q.done));rel('f');keys();
   rec(k+': started together with the longest heavy swing (weapon '+wl+'), a held block still takes every hit',a0==='H'&&l.every(q=>q.res===2||q.res===3)&&P.hp===P.mh,{a0,res:l.map(q=>q.res)})}}
 out.data.oqErr=oqErr||undefined;rec('no error inside an oq hook',!oqErr,oqErr);
}catch(e){rec('threw',false,String(e&&e.stack||e))}
finish()})();
