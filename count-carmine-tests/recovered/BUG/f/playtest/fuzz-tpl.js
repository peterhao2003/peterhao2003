(function(){
const out={steps:[],data:{}};const rec=(name,ok,info)=>out.steps.push({name,ok:!!ok,info:ok?undefined:info});
function finish(){out.errors=window.__errs;const p=document.createElement('pre');p.id='__t';p.textContent='B64['+btoa(unescape(encodeURIComponent(JSON.stringify(out))))+']';document.body.appendChild(p)}
const CFG=/*CFG*/{seed:1,runs:[]}/*END*/;
try{
 window.__noCamp=1;const DT=1/120;
 const R=RNG(CFG.seed);
 const probs=[];const seen={};
 const prob=(k,info)=>{if(seen[k])return;seen[k]=1;probs.push({k,info})};
 const fin=v=>typeof v!=='number'||isFinite(v);
 const PF=['x','y','vy','hp','mh','st','ms','dash','dcd','kt','hurt','ivx','e','spd','sp','spf','dg','stun','bt','lh','jt'];
 const EF=['x','y','vy','hp','mh','tm','cd','f','ng'];
 const BF=['x','y','hp','mh','t','base','f','ph'];
 const LIM={eshots:300,zones:200,knives:200,timers:200,later:200,enemies:60,drops:40,chests:20,mats:300,blasts:400,streaks:300,pw:60,fx:3000,pops:400,ghosts:200,bursts:400,rings:200,bolts:100};
 let ctxt='';
 const checkAll=(t)=>{
  for(const k of PF)if(!fin(P[k]))prob('P.'+k+' not finite',{ctx:ctxt,t,v:P[k]});
  if(P.x<-5||P.x>WW+5)if(!cut)prob('hero out of world x',{ctx:ctxt,t,x:P.x,WW});
  if(P.y>H+260&&!cut)prob('hero fell below world',{ctx:ctxt,t,y:P.y});
  if(CUR&&!CUR.tall&&P.y<-600&&!cut)prob('hero far above world',{ctx:ctxt,t,y:P.y});
  for(const o of enemies){if(o.dead)continue;for(const k of EF)if(!fin(o[k]))prob('enemy '+o.t+'.'+k+' not finite',{ctx:ctxt,t,v:o[k],s:o.s});
   if(o.x<-120||o.x>WW+120)prob('enemy out of world x '+o.t,{ctx:ctxt,t,x:o.x,s:o.s,WW});
   if(o.y>H+300)prob('enemy below world '+o.t,{ctx:ctxt,t,y:o.y,s:o.s});
   if(o.y<(CUR.tall?-1600:-400))prob('enemy far above '+o.t,{ctx:ctxt,t,y:o.y,s:o.s})}
  if(B)for(const k of BF)if(!fin(B[k]))prob('B.'+k+' not finite',{ctx:ctxt,t,v:B[k],s:B.s});
  if(B&&(B.x<-60||B.x>WW+60))prob('boss out of world',{ctx:ctxt,t,x:B.x,s:B.s});
  for(const k in LIM){const a=window[k]||eval(k);if(a&&a.length>LIM[k])prob('array '+k+' large',{ctx:ctxt,t,n:a.length})}
  for(const a of eshots)if(!fin(a.x)||!fin(a.y)||!fin(a.vx)||!fin(a.vy))prob('eshot not finite '+a.kind,{ctx:ctxt,t});
  for(const z of zones)if(!fin(z.x)||!fin(z.t))prob('zone not finite',{ctx:ctxt,t});
  for(const k of knives)if(!fin(k.x)||!fin(k.y))prob('knife not finite',{ctx:ctxt,t});
  if(gs&&gs.tw!==undefined&&!fin(gs.tw))prob('gs.tw not finite',{ctx:ctxt,t});
  if(gs&&!fin(gs.t))prob('gs.t not finite',{ctx:ctxt,t});
  for(const m of mats)if(!fin(m.x)||!fin(m.y))prob('mat not finite',{ctx:ctxt,t});
  if(!fin(SAVE.mat.iron)||!fin(SAVE.mat.wood))prob('SAVE.mat not finite',{ctx:ctxt,t});
 };
 const keyset=['a','d','w','s','c','f','e','r','q','g','x','1','2','v'];
 const held={};
 const setK=(k,v)=>{if(v){if(!K[k])press(k)}else rel(k)};
 const bot=(mode2)=>{
  /* choose a target */
  let tg=null,bd=1e9;for(const o of foes()){const d=Math.abs(o.x-P.x)+Math.abs(cy(o)-P.y)*.5;if(d<bd){bd=d;tg=o}}
  for(const k of keyset)if(R()<.02)setK(k,0);
  if(R()<.04)for(const k of ['a','d'])rel(k);
  if(mode2==='random'){for(const k of keyset)if(R()<.03)setK(k,!K[k]);return}
  let gx=null;
  if(CUR.goal==='chase')gx=WW;
  else if(CUR.goal==='climb'&&gs.top){const ps=PL.filter(p=>!p.dead&&p.y<P.y-20).sort((a,b)=>b.y-a.y);const p=ps[0];if(p){gx=p.x+p.w/2;if(Math.abs(P.x-gx)<p.w/2+20&&P.on&&R()<.3)press('w')}else gx=gs.top.x}
  else if(exit)gx=WW;
  else if(tg)gx=tg.x+(P.x<tg.x?-55:55);
  else if(chests.some(c=>!c.open))gx=chests.find(c=>!c.open).x;
  if(gx!==null){if(gx>P.x+15){setK('d',1);rel('a')}else if(gx<P.x-15){setK('a',1);rel('d')}else{rel('a');rel('d')}}
  if(tg&&cy(tg)<P.y-90&&P.on&&R()<.05)press('w');
  if(!P.on&&K.w===0&&R()<.02)press('w');
  if(R()<.015)rel('w');
  if(tg&&Math.abs(tg.x-P.x)<160){const r=R();if(r<.06)press('e');else if(r<.08)press('r');else if(r<.085)press('g');else if(r<.09)press('c');else if(r<.11)setK('f',!K.f)}
  if(R()<.01)press('q');if(R()<.005)press('x');if(R()<.003)press(R()<.5?'1':'2');if(R()<.004)press('s');if(R()<.003)press('v');
  if(R()<.01)rel('e'),rel('r'),rel('q'),rel('g'),rel('c'),rel('x'),rel('1'),rel('2'),rel('s'),rel('v');
  if(K.g&&R()<.03)rel('g');
 };
 const tick=()=>{
  if(menuOpen){
   if(pending){if(BOFF&&!BOFF.done)pickBoon(BOFF.ids[Math.floor(R()*BOFF.ids.length)]);pickRoute(Math.floor(R()*2))}
   else closeMenu();
   if(menuOpen)closeMenu();
   return}
  if(hst>0)hst-=DT;else step(DT);
  msg.l-=DT;
  if(mode!==lastMode){lastMode=mode}
  for(let i=fx.length-1;i>=0;i--){const p=fx[i];p.l-=DT;if(p.l<=0){fx.splice(i,1);continue}}
  ghosts=ghosts.filter(o=>(o.dl-=DT)>0);bursts=bursts.filter(b=>(b.l-=DT)>0);pops=pops.filter(p=>(p.l-=DT)>0);cracks=cracks.filter(k=>(k.l-=DT)>0);rings=rings.filter(r=>(r.l-=DT)>0);bolts=bolts.filter(b=>(b.l-=DT)>0);fxStep(DT);
  for(const k in D)if(D[k]>0)D[k]-=DT};
 const results=[];
 for(const rc of CFG.runs){
  localStorage.clear();readSave(1);cleanSave();readRun(1);
  SAVE.races=['human','vampire','wolfkin','goblin','sylph'];SAVE.race=rc.race;SAVE.wf={1:1,2:1,3:1,4:1,5:1};SAVE.wl=[rc.w,rc.w2];
  if(rc.perks){SAVE.perks=rc.perks.slice();SAVE.pe=rc.perks.slice();rc.perks.forEach(k=>SAVE.pl[k]=1)}
  if(rc.relics){SAVE.relics=rc.relics.slice();SAVE.eq=rc.relics.slice()}
  if(rc.shield){SAVE.shs[rc.shield]=rc.shl||1;SAVE.she=rc.shield}
  SAVE.dsel=rc.d;DIFF=rc.d;save();
  startPlay();
  for(const k in K)K[k]=0;for(const k in D)D[k]=0;
  if(rc.s0!==undefined){DIFF=rc.d;setupStage(rc.s0,rc.def||routeOpts(rc.s0)[Math.floor(R()*routeOpts(rc.s0).length)]);}
  P.w=rc.w;stats();P.hp=P.mh;
  let islands=0,t=0,isT=0,lastWv=wv,lastIsl=CUR,info=[];
  const maxT=rc.maxT||600,isMax=rc.isMax||200;
  while(t<maxT&&mode==='play'){
   ctxt=rc.name+' wv'+wv+' '+CUR.goal+'/'+CUR.kind+'/'+CUR.th+(CUR.haz?'/'+CUR.haz:'')+(gs.ev?'/ev:'+gs.ev.k:'');
   if(!cut&&!menuOpen)bot(rc.bot||'bot');
   tick();
   if(rc.god&&mode==='play'){if(P.hp<P.mh*.3)P.hp=P.mh*.6}
   t+=DT;isT+=DT;
   if(Math.round(t*120)%6===0)checkAll(t);
   if(CUR!==lastIsl){info.push({wv:lastWv,g:lastIsl.goal,k:lastIsl.kind,t:+isT.toFixed(1)});islands++;isT=0;lastWv=wv;lastIsl=CUR}
   if(isT>isMax){const al=enemies.filter(e=>!e.dead);prob('island not finished in '+isMax+'s',{ctx:ctxt,cleared,exit,pending,P:{x:P.x,y:P.y,on:P.on},WW,gs:JSON.stringify(gs).slice(0,300),B:B&&{s:B.s,hp:B.hp,x:B.x,y:B.y},en:al.slice(0,8).map(e=>({t:e.t,x:Math.round(e.x),y:Math.round(e.y),hp:Math.round(e.hp),s:e.s,inv:e.inv,mini:e.mini}))});
    /* move on: clear by force */
    if(B){B.hp=0;check()}else{enemies.forEach(e=>{if(!e.dead)e.dead=1});if(!cleared&&CUR.goal!=='climb'&&CUR.goal!=='chase'&&CUR.goal!=='survive')goalStep(0);if(!cleared)clearStage()}
    isT=0}
  }
  info.push({wv,g:CUR.goal,t:+isT.toFixed(1)});
  results.push({name:rc.name,mode,islands,t:+t.toFixed(1),last:info.slice(-3),hp:Math.round(P.hp)});
 }
 out.data.results=results;
 rec('no problems found',probs.length===0,probs.slice(0,25));
}catch(err){rec('harness ran without throwing',false,String(err&&err.stack||err)+' ctx '+ctxt)}
finish()})();
