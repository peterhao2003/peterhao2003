/* p-scenes: the polish of the sword finisher and the Count's execution holds at every frame rate (60, 120, 240 ticks a second):
   the Count blinks behind the hero, stands on the floor when the scene ends (played or skipped), the body lies on the floor under it,
   and the sword never goes through the floor in the finisher's still beat */
(function(){
const out={steps:[],data:{}};const rec=(name,ok,info)=>out.steps.push({name,ok:!!ok,info:ok?undefined:info});
function finish(){out.errors=window.__errs;const p=document.createElement('pre');p.id='__t';p.textContent='B64['+btoa(unescape(encodeURIComponent(JSON.stringify(out))))+']';document.body.appendChild(p)}
try{
 window.requestAnimationFrame=()=>0;window.__noFast=1;
 const keys=()=>{for(const k in D)D[k]=0;for(const k in K)K[k]=0};
 const fresh=d=>{window.__noCamp=1;localStorage.clear();readSave(1);cleanSave();readRun(1);SAVE.dsel=d||0;DIFF=d||0;save();startPlay();cut=null};
 const castle=(hx,air)=>{fresh(1);keys();setupStage(NS,routeOpts(NS)[0]);cut=null;B.s='idle';B.t=9;B.x=hx>400?hx-200:hx+200;B.y=G-34;P.x=hx;P.y=air?G-80:G;P.on=!air;P.vy=0;P.f=1;P.hurt=0;return B};
 const run=(dt,sec,each)=>{let t=0;while(t<sec&&SCN){step(dt);t+=dt;if(each)each(t)}return t};
 /* 1. the blink behind the hero, at every frame rate */
 for(const fps of [60,120,240])for(const hx of [470,300]){castle(hx);P.hp=1;window.__noCamp=0;hurtP(30);const k=SCN&&SCN.c.t;
  const td=hx<WW/2?1:-1,bx=clamp(hx,72,WW-72)-td*24;run(1/fps,.62);
  rec(fps+' fps, hero at '+hx+': the Count\'s execution plays and he blinks behind the hero',k==='count'&&Math.abs(B.x-bx)<2&&B.f===td,{k,bx:B.x,want:bx,f:B.f,td});
  window.__noCamp=1;run(1/fps,9)}
 /* 2. where everyone ends up, played to the end or skipped by Enter: the Count stands on the floor under the hero (not floating), the body lies on
    a floor (a platform or the ground) wherever it was thrown, also when the hero died in the air or on a platform */
 const plat=()=>{const p=PL.filter(q=>!q.dead&&q.y<G-20).sort((a,b)=>a.y-b.y)[0];return p};
 for(const fps of [60,240])for(const where of ['ground','air','plat','wallL','wallR'])for(const m of ['end','enter']){
  castle(where==='wallL'?20:where==='wallR'?WW-20:470,where==='air');let y1=G;
  if(where==='plat'){const p=plat();P.x=p.x+p.w/2;P.y=p.y;P.on=true;y1=p.y}
  P.hp=1;window.__noCamp=0;hurtP(30);const st=!!SCN;let t=0;
  while(SCN&&t<9){if(m==='enter'&&t>1.2&&t<1.2+1.5/fps)press('enter');step(1/fps);t+=1/fps;if(K.enter)rel('enter')}
  window.__noCamp=1;const ko=P.scKO,fy=ko?P.y+ko.y-20:NaN;
  rec(fps+' fps '+where+' '+m+': the Count ends standing on the floor under the hero',st&&mode==='lose'&&Math.abs(B.y-(y1-34))<.01,{st,mode,by:B.y,want:y1-34});
  rec(fps+' fps '+where+' '+m+': the body lies on a floor',!!ko&&Math.abs(fy-scFloor(P.x,fy))<.01&&P.x>=0&&P.x<=WW,{fy,floor:scFloor(P.x,fy),x:P.x});
  rec(fps+' fps '+where+' '+m+': nothing left behind',!SCN&&PZ===null&&!scErr,{err:scErr})}
 /* 3. the same for the fallback execution of a mini boss (EXE.gen): the body lies on a floor, the boss stands on the floor, no afterimages left (o.px = o.x) */
 const mini=(t,hx,air)=>{fresh(0);keys();const s=+Object.keys(MINI).find(k=>MINI[k]===t);setupStage(s);cut=null;gs.ev=null;const o=enemies.find(e=>e.mini);
  o.x=hx+120;o.y=G;o.s='idle';o.tm=9;P.x=hx;P.y=air?G-80:G;P.on=!air;P.vy=0;P.f=1;P.hurt=0;return o};
 /* since 1.6.0 every mini boss has its own execution: the golem's is hidden here so that the fallback EXE.gen plays */
 const EG=EXE.golem;delete EXE.golem;
 for(const fps of [60,240])for(const where of ['ground','air','wallL'])for(const m of ['end','enter']){
  const o=mini('golem',where==='wallL'?20:470,where==='air');P.hp=1;window.__noCamp=0;hurtP(30);const st=!!SCN,k=SCN&&SCN.c.t;let t=0;
  while(SCN&&t<9){if(m==='enter'&&t>.8&&t<.8+1.5/fps)press('enter');step(1/fps);t+=1/fps;if(K.enter)rel('enter')}
  window.__noCamp=1;const ko=P.scKO,fy=ko?P.y+ko.y-20:NaN;
  rec(fps+' fps golem '+where+' '+m+': the execution plays and the body lies on a floor',st&&k==='golem'&&mode==='lose'&&!!ko&&Math.abs(fy-scFloor(P.x,fy))<.01,{st,k,mode,fy,floor:scFloor(P.x,fy)});
  rec(fps+' fps golem '+where+' '+m+': the boss stands still on the floor (no afterimages)',o.y===G&&o.px===o.x,{y:o.y,px:o.px,x:o.x})}
 EXE.golem=EG;
 /* 4. the sword finisher (FIN[0]) on a mini boss cut down in mid-leap (70 px up) or on a platform edge, played or skipped by Enter: the hero kneels
    on a floor during the still beat and ends on it, and the pieces fall to the floor under the boss (c.y), not to where its feet were */
 for(const fps of [60,240])for(const where of ['air','plat','ground'])for(const m of ['end','enter']){
  const o=mini('duelist',300,false);let bf=G;
  if(where==='air'){o.x=420;o.y=G-70;o.vy=0}
  if(where==='plat'){const q=plat();o.x=q.x+14;o.y=q.y;bf=q.y}
  P.x=o.x-80;P.y=G;P.on=true;P.f=1;SAVE.wf[0]=1;P.w=0;stats();o.hp=1;o.inv=0;window.__noCamp=0;hurtFoe(o,999,'H');const st=!!SCN,c=SCN&&SCN.c;let t=0,still=null;
  while(SCN&&t<9){if(m==='enter'&&t>.8&&t<.8+1.5/fps)press('enter');step(1/fps);t+=1/fps;if(K.enter)rel('enter');
   if(SCN&&!still&&t>1.9&&PZ){const fx=P.x+(PZ.x||0),fy=P.y+(PZ.y||0);still={fx,fy,fl:scFloor(fx,fy-2)}}}
  window.__noCamp=1;
  rec(fps+' fps sword finisher '+where+' '+m+': it plays, its floor is the one under the boss',st&&c&&c.t==='duelist'&&c.y===bf,{st,cy:c&&c.y,want:bf});
  if(m==='end')rec(fps+' fps sword finisher '+where+': the hero kneels on a floor in the still beat',!!still&&Math.abs(still.fy-still.fl)<.01,still);
  rec(fps+' fps sword finisher '+where+' '+m+': the hero ends on a floor and the boss is down',!SCN&&PZ===null&&!scErr&&Math.abs(P.y-scFloor(P.x,P.y-2))<.01&&o.dead,{y:P.y,fl:scFloor(P.x,P.y-2),dead:o.dead,err:scErr})}
 out.data.ok=1;
}catch(e){rec('threw',false,String(e&&e.stack||e))}
finish()})();
