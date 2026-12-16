(function(){
/* Can a hero who answers the three new moves the way the hints say come away without a hit? Each move is started on its own in the castle,
   from many places in the hall, in every phase it exists in. The Count is frozen (dazed, so he cannot touch) once the move is over. */
const out={steps:[],data:{}};const rec=(name,ok,info)=>out.steps.push({name,ok:!!ok,info:ok?undefined:info});
function finish(){out.errors=window.__errs;const p=document.createElement('pre');p.id='__t';p.textContent='B64['+btoa(unescape(encodeURIComponent(JSON.stringify(out))))+']';document.body.appendChild(p)}
try{
 window.__noCamp=1;const DT=1/120;
 const fresh=()=>{localStorage.clear();readSave(1);cleanSave();readRun(1);SAVE.dsel=0;DIFF=0;save();startPlay();cut=null};
 const keys=()=>{for(const k in D)D[k]=0;for(const k in K)K[k]=0};
 const castle=(d,ph,x,race)=>{fresh();keys();DIFF=d||0;SAVE.dsel=DIFF;SAVE.race=race||'human';setupStage(NS,routeOpts(NS)[0]);cut=null;enemies=[];zones=[];eshots=[];timers=[];P.bo={};stats();P.mh=1000;P.hp=P.mh;P.st=P.ms;P.stun=0;P.hurt=0;P.tgh=0;P.x=x;P.y=G;P.on=true;P.vy=0;P.jc=0;P.f=1;B.s='idle';B.t=99;B.ph=ph;B.guard=0;B.x=x<400?700:100;B.y=G-34;B.base=G-34;B.cg=null};
 const H0=hurtP;let log=[];window.hurtP=function(d,pc,iv){if(P.hurt<=0&&!cut&&mode==='play')log.push({d:+d.toFixed(2),pc,s:B.s,x:+P.x.toFixed(0),y:+P.y.toFixed(0)});return H0(d,pc,iv)};
 const freeze=()=>{if(B.s==='recover'||B.s==='idle'){B.s='stagger';B.t=99}};
 const XS=[40,120,250,399,401,550,680,760];
 const res={};

 /* ===== Blood Brand: a planner that steps out of every mark that holds still, choosing the side that is safe ===== */
 const brandRun=(ph,x,spd,race)=>{castle(0,ph,x,race);if(spd)P.spd=spd;log=[];bossStart('brand',P.x-B.x);let t=0,n0=eshots.length;
  while(t<3.5){keys();P.hp=P.mh;
   const held=eshots.filter(a=>a.kind==='brand'&&a.fol<=0),v=P.spd;
   const safe=dir=>held.every(a=>{const tt=Math.max(0,a.fix);const px=clamp(P.x+dir*v*tt,30,WW-30);
     /* at the moment it erupts, where will the hero be: moving dir until it leaves every mark, then stopping. Simple check: the end point and the point at eruption */
     return Math.abs(px-a.x)>=a.r+2});
   const cover=held.filter(a=>Math.abs(P.x-a.x)<a.r+4);
   if(cover.length){let dir=0;const c=cover.sort((p,q)=>p.fix-q.fix)[0],pref=P.x>=c.x?1:-1;
    /* go the way out of the soonest mark, unless that runs into the wall or into another held mark */
    const room=d=>d>0?WW-30-P.x:P.x-30;
    const need=d=>{let worst=0;for(const a of held){const e=d>0?a.x+a.r+3-P.x:P.x-(a.x-a.r-3);if(Math.abs(P.x-a.x)<a.r+4)worst=Math.max(worst,e)}return worst};
    const ok=d=>need(d)<=room(d)&&held.every(a=>{const tt=Math.max(0,a.fix),px=P.x+d*Math.min(v*tt,need(d));return Math.abs(px-a.x)>=a.r||Math.abs(P.x-a.x)<a.r+4});
    dir=ok(pref)?pref:ok(-pref)?-pref:pref;if(dir>0)K.d=1;else K.a=1}
   step(DT);t+=DT;freeze()}
  return{hits:log.filter(h=>h.d>0),left:eshots.filter(a=>a.kind==='brand').length}};
 const br={};
 for(const ph of [1,2,3])for(const x of XS){const r=brandRun(ph,x);br[ph+'@'+x]=r.hits.length;if(r.hits.length)br[ph+'@'+x+'!']=r.hits}
 res.brandPlanner=br;
 rec('Blood Brand: a hero who steps out of each mark once it holds still is never hit (phases 1-3, 8 places)',Object.keys(br).filter(k=>!k.endsWith('!')).every(k=>br[k]===0),br);
 /* the slowest hero: all four armor pieces (speed x0.3) */
 const brs={};
 for(const ph of [1,2,3])for(const x of XS){const r=brandRun(ph,x,270*.3);brs[ph+'@'+x]=r.hits.length}
 res.brandSlow=brs;
 /* standing still is hit */
 const st={};for(const ph of [1,2,3]){castle(0,ph,300);log=[];bossStart('brand',P.x-B.x);let t=0;while(t<3.5){P.hp=P.mh;step(DT);t+=DT;freeze()}st[ph]=log.filter(h=>h.d>0).length}
 res.brandStill=st;

 /* ===== Flèche: block / parry / jump over him ===== */
 const fl=(ph,x,how,lead,race)=>{castle(0,ph,x,race);log=[];bossStart('fleche',P.x-B.x);let t=0,par=0,blk=0,pressed=0,jumps=0,inAir=[];
  const B0=foeHit;window.foeHit=function(o,dm,c,r,op){const v=B0(o,dm,c,r,op);if(v===2)par++;if(v===3)blk++;return v};
  while(t<5){keys();P.hp=P.mh;P.st=P.ms;
   const app=B.s==='fl2'&&(P.x-B.x)*B.vx>0,dist=Math.abs(P.x-B.x);
   if(B.s==='fl1'&&B.t<.47&&B.t>.44)inAir.push(!P.on);
   if(how==='block'){P.f=B.x>P.x?1:-1;K.f=1}
   if(how==='parry'){if(app&&dist<lead){if(!pressed){pressed=1;P.f=B.x>P.x?1:-1;press('f')}else K.f=1}else if(B.s!=='fl2')pressed=0}
   if(how==='jump'){if(app&&dist<lead&&P.on&&!pressed){pressed=1;jumps++;press('w')}if(B.s!=='fl2')pressed=0}
   if(how==='jumpEarly'){if(B.s==='fl1'&&B.t<.6&&B.t>.55&&P.on)press('w')}   /* jumps just before the line holds still, then lands */
   step(DT);t+=DT;freeze();if(how==='parry'&&!(app&&dist<lead))rel('f')}
  window.foeHit=B0;
  return{hits:log.filter(h=>h.d>0).length,touch:log.filter(h=>h.d===0).length,par,blk,jumps,log:log.slice(0,3),inAir}};
 const flr={};
 for(const ph of [2,3])for(const x of XS){
  const b=fl(ph,x,'block');flr['block '+ph+'@'+x]=b.hits+'/'+b.touch;
  let bestP=null;for(const L of [40,60,80,100,130,160,200]){const p=fl(ph,x,'parry',L);if(!p.hits&&!p.touch&&p.par===ph-1+(ph>2?0:0)+1-(ph>2?0:0)){bestP=L;break}if(!p.hits&&!p.touch&&!bestP)bestP='noParry:'+L}
  flr['parry '+ph+'@'+x]=bestP;
  const jl=[];for(const L of [40,60,80,100,130,160,200,260]){const j=fl(ph,x,'jump',L);if(!j.hits&&!j.touch)jl.push(L)}
  flr['jump '+ph+'@'+x]=jl.join(',')||'NONE';
  const je=fl(ph,x,'jumpEarly');flr['jumpEarly '+ph+'@'+x]=je.hits+'/'+je.touch}
 res.fleche=flr;
 rec('Flèche: holding block toward him takes no hit or touch (phases 2-3, 8 places)',Object.keys(flr).filter(k=>k.startsWith('block')).every(k=>flr[k]==='0/0'),flr);
 rec('Flèche: some jump timing clears every lunge (phases 2-3, 8 places)',Object.keys(flr).filter(k=>k.startsWith('jump ')).every(k=>flr[k]!=='NONE'),flr);

 /* ===== Circle of Blood: stay inside, hold block toward him, parry the golden finisher ===== */
 const cg=(x,how,lead,race)=>{castle(0,3,x,race);log=[];bossStart('duel',P.x-B.x);const c0=B.cg&&{l:B.cg.l,r:B.cg.r};let t=0,par=0,pressed=0,minWall=1e9;
  const B0=foeHit;window.foeHit=function(o,dm,c,r,op){const v=B0(o,dm,c,r,op);if(v===2)par++;return v};
  while(t<4.5){keys();P.hp=P.mh;P.st=P.ms;
   if(how==='block'||how==='parry'){P.f=B.x>P.x?1:-1;K.f=1}
   if(how==='parry'&&B.s==='wind'&&B.kind==='final'){K.f=0;if(B.t<lead&&!pressed){pressed=1;press('f')}else if(pressed)K.f=1}
   if(B.cg&&B.cg.w<=0)for(const wx of [B.cg.l,B.cg.r])minWall=Math.min(minWall,Math.abs(P.x-wx));
   step(DT);t+=DT;freeze()}
  window.foeHit=B0;
  return{walls:c0,wallHits:log.filter(h=>h.d===bd(20)).length,hits:log.filter(h=>h.d>0).map(h=>h.d+'@'+h.s),touch:log.filter(h=>h.d===0).length,par,minWall:+minWall.toFixed(0),endX:+P.x.toFixed(0)}};
 const cr={};
 for(const x of XS){cr['block@'+x]=cg(x,'block');let pp=null;for(const L of [.05,.1,.15,.2]){const r=cg(x,'parry',L);if(!r.hits.length&&!r.touch&&r.par){pp=L;break}if(!pp)pp=r}cr['parry@'+x]=pp}
 res.circle=cr;
 rec('Circle of Blood: holding block toward him inside the circle takes no wall hit',Object.keys(cr).filter(k=>k.startsWith('block')).every(k=>cr[k].wallHits===0),cr);
 rec('Circle of Blood: block the flurry and parry the finisher: no hit, no touch',Object.keys(cr).filter(k=>k.startsWith('parry')).every(k=>typeof cr[k]==='number'),cr);
 out.data=res;
}catch(err){rec('harness ran without throwing',false,String(err&&err.stack||err))}
finish()})();
