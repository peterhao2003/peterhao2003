/* helpers for the throw-animation contact sheets (prepended to each sheet script by shots/run.sh; sheet-lib.js comes first) */
window.A={
 setup(o){
  window.__noCamp=1;localStorage.clear();readSave(1);cleanSave();
  SAVE.wf[4]=1;SAVE.wf[5]=1;SAVE.wf[o.w]=1;SAVE.wl=[o.w,o.w===0?1:0];
  SAVE.race=o.race||'human';if(SAVE.race!=='human'&&!SAVE.races.includes(SAVE.race))SAVE.races.push(SAVE.race);
  SAVE.ar={};SAVE.aw=[];for(const k of (o.arm||[])){SAVE.ar[k]=1;SAVE.aw.push(k)}
  if(o.sh){SAVE.shs[o.sh]=SAVE.shs[o.sh]||1;SAVE.she=o.sh}else SAVE.she='';
  startPlay();cut=null;enemies=[];eshots=[];zones=[];chests=[];msg.l=0;
  P.w=o.w;stats();P.x=o.x||500;P.y=G;P.on=true;P.vy=0;P.f=o.f||1;P.dg=o.dg===undefined?2:o.dg;P.kt=0;P.ktk=0;P.st=P.ms;P.hurt=0;P.wsw=0;
  if(o.foe){const e=mk(o.foe,P.x+P.f*(o.fd||170),G,{});e.hp=e.mh=1e9;e.tm=99;e.ng=99;e.f=-P.f;enemies.push(e);A.foe=e;A.fx0=e.x}else A.foe=null;
  S=4;cv.width=W*S;cv.height=H*S;dirty=true;A.settle(30)},
 /* one simulated sixtieth of a second, with the frame-loop tail that step() alone does not do (particles, decays, fxStep) */
 tick(n){n=n||1;const dt=1/60;for(let i=0;i<n;i++){
  if(A.foe){A.foe.x=A.fx0;A.foe.s='idle';A.foe.tm=99;A.foe.cd=99;A.foe.af=0}
  step(dt);T+=dt;DT=dt;P.hurt=0;
  for(let j=fx.length-1;j>=0;j--){const p=fx[j];p.l-=dt;if(p.l<=0){fx.splice(j,1);continue}if(!p.nog)p.vy+=600*dt;p.x+=p.vx*dt;p.y+=p.vy*dt}
  ghosts=ghosts.filter(o=>(o.dl-=dt)>0);bursts=bursts.filter(b=>(b.l-=dt)>0);pops=pops.filter(p=>(p.l-=dt)>0);rings=rings.filter(r=>(r.l-=dt)>0);fxStep(dt);
  shake=0;flash=0;fade=0;hst=0;cam=clamp(P.x-W/2,0,Math.max(0,WW-W));msg.l=0}},
 settle(n){A.tick(n)},
 press(k){press(k);A.tick(1);rel(k)},
 /* crop the drawn canvas around a world point, wz world px wide, into the next sheet cell */
 grab(label,wx,wy,wz){draw();wz=wz||150;const cw=SHEET.cw,ch=Math.round(cw*9/16),c=document.createElement('canvas');c.width=cw;c.height=ch;
  const sx=(wx-cam)*S,sy=(wy-camY)*S,w=wz*S,h=w*9/16;c.getContext('2d').drawImage(cv,sx-w/2,sy-h/2,w,h,0,0,cw,ch);SHEET.cells.push({c,label:String(label)})},
 hero(label,wz){A.grab(label,P.x+P.f*10,P.y-36,wz||100)}};
