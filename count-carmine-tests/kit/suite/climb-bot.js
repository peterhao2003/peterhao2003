/* climb: a careful bot with the STARTING stamina reaches the summit on the earliest (isle 5) and the latest (isle 22) climb island of a run,
   on every difficulty, with archers, flyers, rocks and weather all live */
(function(){
const out={steps:[],data:{}};const rec=(name,ok,info)=>out.steps.push({name,ok:!!ok,info:ok?undefined:info});
function finish(){out.errors=window.__errs;const p=document.createElement('pre');p.id='__t';p.textContent='B64['+btoa(unescape(encodeURIComponent(JSON.stringify(out))))+']';document.body.appendChild(p)}
try{
 window.__noCamp=1;const DT=1/120;
 const fresh=d=>{localStorage.clear();readSave(1);cleanSave();readRun(1);SAVE.dsel=d||0;DIFF=d||0;save();startPlay();cut=null};
 const keys=()=>{for(const k in D)D[k]=0;for(const k in K)K[k]=0};
 const hold=(k,on)=>{if(on){if(!K[k])press(k)}else if(K[k])rel(k)};
 function bot(s,d,th,real){
  fresh(d);keys();setupStage(s,{s,kind:'normal',goal:'climb',th:th||'meadow',name:'Test',haz:HAZ[th]||'',tall:true,chest:true,forge:false});cut=null;
  const c0=gs.ck,ms0=P.ms;let t=0,minSt=P.ms,hits=0,hp=P.hp,et=0,wait=0,falls=0,wasFace=0,pno=0;
  /* the stamina proof (health kept up) may take 900 s: a hit costs grip, so the bot climbs down, rests and tries again, and the time has a long
     tail (isle 22, God, storm: half the runs under 2 min, 1 in 11 over 5 min, the slowest of 64 at 5.5 min; with 300 s it failed in 5 of 56 suites).
     Real health keeps 300 s, so its restarts stay few */
  const cap=real?300:900;
  while(t<cap&&!cleared&&mode==='play'){
   if(!real&&P.hp>0&&!gs.ck.dead){P.hp=P.mh;P.red=.02}   /* the stamina proof: health is kept up, so a hit costs grip and time but not the attempt.
     Full: P.red makes a hit cost 2%, but a fall's damage ignores it ((h-120)/1000 of the bar), and from the 60% kept before, a fall of 720 px killed
     (God snow and storm: about 1 run in 100, all slower than 5 min; the longest fall in 72 runs was 919 px) */
   const c=gs.ck;let w=0,a=0,dd=0,f=0,e=0,sdn=0,swat=0;
   if(P.hp<hp-.01)hits++;hp=P.hp;if(c.face)minSt=Math.min(minSt,P.st);if(c.no&&!pno)falls++;pno=c.no;wasFace=c.face;
   const danger=r=>!r.gone&&(r.s==='warn'||r.s==='fall')&&r.y<P.y+10&&Math.abs(r.x-P.x)<r.r+26;
   const rk=c.rk.filter(danger).sort((p,q)=>Math.abs(p.x-P.x)-Math.abs(q.x-P.x))[0]||zones.filter(z=>z.bolt&&!z.done&&Math.abs(z.x-P.x)<z.r+18).map(z=>({x:z.x,s:'warn'}))[0];   /* a lightning column is dodged like a rock */
   const T=PL.filter(p=>p.y<P.y).sort((p,q)=>q.y-p.y)[0];
   const near=enemies.find(o=>!o.dead&&Math.abs(o.x-P.x)<62&&Math.abs(cy(o)-(P.y-36))<58);
   if(c.lie>0||c.man>0||c.dead>0){}
   else if(P.on){
    const shot=eshots.some(q=>Math.hypot(q.x-P.x,q.y-(P.y-30))<170);
    const led=PL.find(p=>Math.abs(p.y-P.y)<3&&P.x>p.x-8&&P.x<p.x+p.w+8);
    const foe=enemies.find(o=>!o.dead&&!FLY[o.t]&&Math.abs(o.y-P.y)<6&&Math.abs(o.x-P.x)<200);
    if(rk&&rk.s!=='perch'){if(rk.x>=P.x)a=1;else dd=1}
    else if(shot)f=1;
    else if(foe&&led&&T&&foe.x>led.x-8&&foe.x<led.x+led.w+8&&(()=>{const lim=clamp(clamp(P.x,T.x+12,T.x+T.w-12),led.x+10,led.x+led.w-10);return foe.x>Math.min(P.x,lim)-70&&foe.x<Math.max(P.x,lim)+70})()){   /* 70: the reach of the keep-away rule below */
     if(near){P.f=foe.x>=P.x?1:-1;e=1}else if(foe.x>P.x)dd=1;else a=1}   /* a foe on this ledge stands on the way to the spot under the next ledge: go and strike it. Keeping away
     from it there never ended: walking to it, then back to the far end, then to it again (1 climb in 240 did that until time ran out) */
    else if(foe&&Math.abs(foe.x-P.x)<70&&led){const far=foe.x>P.x?led.x+12:led.x+led.w-12;if(Math.abs(far-P.x)>4){if(far>P.x)dd=1;else a=1}else if(near){P.f=foe.x>=P.x?1:-1;e=1}else if(P.st>=P.ms*.99&&T)w=1}   /* keep to the far end of the ledge; strike only what comes close */
    else if(P.st>=P.ms*.99&&(!c.wx||c.wx.ph==='calm'||!c.go)&&T){
     /* walk under the next ledge first (on the ground), or to the end of this ledge that is nearest to it: walking costs nothing */
     const ax=clamp(P.x,T.x+12,T.x+T.w-12),lim=led?clamp(ax,led.x+10,led.x+led.w-10):ax;if(Math.abs(lim-P.x)>3){if(lim>P.x)dd=1;else a=1}else w=1}
    wait=0}
   else if(c.face){
    let ax=T?clamp(P.x,T.x+12,T.x+T.w-12):P.x,dx=ax-P.x,back=0;
    /* careful: if the bar would not last to the ledge above (with the worst weather and a margin), go back down to the ledge or the ground below */
    {const need=((T?(P.y-T.y)/52:0)+Math.abs(dx)/100)*5*1.7+12,Bl=PL.filter(p=>p.y>P.y+.3).sort((p,q)=>p.y-q.y)[0];
     if(P.st/P.ms*100<need){back=1;if(Bl){ax=clamp(P.x,Bl.x+12,Bl.x+Bl.w-12);dx=ax-P.x}else dx=0}}
    if(rk){const dir=(rk.x>P.x?-1:rk.x<P.x?1:(dx>=0?1:-1));if(dir>0)dd=1;else a=1;if(rk.s!=='perch')w=0;else w=0}
    else{if(Math.abs(dx)>3){if(dx>0)dd=1;else a=1}
     if(back){if(Math.abs(dx)<=3)sdn=1}else if(T&&(Math.abs(dx)<=3||P.y-T.y>70))w=1}
    if(near&&!rk){P.f=near.x>=P.x?1:-1;e=1}
    /* an arrow on its way: step out of its line (down or up for a flat one, sideways for a steep one) */
    for(const q of eshots){const rx=P.x-q.x,ry=P.y-30-q.y,vx=q.vx||0,vy=q.vy||0,v2=vx*vx+vy*vy;if(!v2)continue;const tt=(rx*vx+ry*vy)/v2;if(tt<0||tt>.8)continue;
     const ex=rx-vx*tt,ey=ry-vy*tt;if(Math.hypot(ex,ey)>48)continue;
     if(tt<.3&&P.st>8){swat=1;break}
     if(Math.abs(vx)>Math.abs(vy)*1.3){w=0;a=0;dd=0;if(ey<0&&P.y>(T?T.y:-1e9)+8)w=1;else sdn=1}else{w=0;if(ex>=0){dd=1;a=0}else{a=1;dd=0}}break}}
   else w=1;   /* falling: catch the rock */
   hold('w',w);hold('s',sdn);hold('a',a);hold('d',dd);hold('f',f);
   if(swat){if(K.e)rel('e');else if(!(c.at>0))press('e')}
   else if(e){et-=DT;if(et<=0){press('e');et=.42}else rel('e')}else{rel('e');et=0}
   step(DT);t+=DT}
  keys();
  return{real:real?1:0,s,d,th:th||'meadow',lv:+c0.lv.toFixed(2),time:Math.round(t),top:cleared,restarts:gs.ck.tries,hits,falls,minSt:Math.round(minSt/ms0*100),ms:ms0,height:G-gs.top.y,ledges:PL.length-1}}
 /* every mountain is another one: about one in forty of the hardest is too much for this simple robot (on every version alike), so it may try a second one; twice in a row would be a flaw */
 const go=(...a)=>{const r=bot(...a);if(r.top)return r;const q=bot(...a);q.first=[r.height,r.falls];return q};
 const res=[];
 for(const s of [4,21])for(let d=0;d<=3;d++)res.push(go(s,d,'meadow'));
 res.push(go(21,3,'snow'));res.push(go(21,3,'storm'));res.push(go(12,2,'highsky'));
 const real=[go(4,0,'meadow',1),go(21,0,'meadow',1),go(4,1,'meadow',1)];out.data.real=real.map(r=>JSON.stringify(r));
 out.data.runs=res.map(r=>JSON.stringify(r));
 for(const r of res)rec('isle '+(r.s+1)+', difficulty '+r.d+', '+r.th+': the bot reaches the summit with the starting stamina ('+r.ms+')',r.top&&r.ms===100,r);
 rec('with health kept up no run ever restarts: every run is one climb (grip failures are reported in data)',res.every(r=>r.restarts===0),res.map(r=>[r.restarts,r.falls]));
 for(const r of real)rec('with real health (nothing kept up), isle '+(r.s+1)+' difficulty '+r.d+': the summit is reached; restarts '+r.restarts,r.top,r);
}catch(e){rec('threw',false,String(e&&e.stack||e))}
finish()})();
