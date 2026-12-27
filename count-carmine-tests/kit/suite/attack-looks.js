/* attack-looks: what the blows leave in the air, on the floor and on a foe (the ak block; the owner, 2026-12-23: "go ahead and upgrade all weapon light and
   heavy animations"). Drawing only, so: a trail reaches as far as the blow hits (and not much further), left is the mirror of right, painting the same moment
   twice gives the same picture and changes nothing of the fight, marks, rings, sparks and bursts are made without circles, glow or added light, they end by
   themselves, an arrow's tail is never longer than it has flown, and a struck foe keeps its drawing under the flash */
(function(){
const out={steps:[],data:{}};const rec=(name,ok,info)=>out.steps.push({name,ok:!!ok,info:ok?undefined:info});
function finish(){out.errors=window.__errs;const p=document.createElement('pre');p.id='__t';p.textContent='B64['+btoa(unescape(encodeURIComponent(JSON.stringify(out))))+']';document.body.appendChild(p)}
try{
 window.__noCamp=1;window.__noFast=1;window.requestAnimationFrame=()=>0;
 const NEW=typeof akCut==='function';out.data.NEW=NEW;
 let ts=1e6;const fr=()=>{ts+=1000/60;P.hp=P.mh;frame(ts)},run=sec=>{for(let t=0;t<sec-1e-9;t+=1/60)fr()};
 const fresh=()=>{localStorage.clear();readSave(1);cleanSave();readRun(1);for(let k=1;k<=7;k++)SAVE.wf[k]=1;SAVE.oq=7;SAVE.dsel=0;save();startPlay();cut=null;
  setupStage(5,{s:5,kind:'normal',goal:'clear',th:'meadow',name:'Test',haz:'',chest:false,forge:false});cut=null;fade=0;gs.ev=null;PL=[];amb=[]};
 const calm=()=>{for(const k in D)D[k]=0;for(const k in K)K[k]=0;enemies=[];zones=[];eshots=[];knives=[];rings=[];fx=[];bursts=[];blasts=[];pops=[];cracks.length=0;streaks.length=0;chests=[];drops=[];amb=[];shake=hst=flash=0;msg.l=0;
  P.act='';P.sk0='';P.did=0;P.x=800;P.y=G;P.on=true;P.vx=P.vy=0;P.st=P.ms;P.acd=0;P.dash=0;P.hurt=0;P.lat=9;P.blk=0;P.srX=null;P.cds=P.cds.map(()=>0)};
 const weapon=w=>{const k=w==='fists'?4:w;SAVE.wl=[k,k===0?1:0];P.w=k;stats();P.hp=P.mh;P.st=P.ms};
 const play=(w,k,sv,f)=>{calm();weapon(w);P.f=f||1;P.dg=2;if(w==='fists'){const z=mk('zombie',1560,G,{tm:99});z.hp=z.mh=1e6;z.s='idle';z.tm=99;z.stuck=2;enemies.push(z);P.dg=0}run(.25);P.f=f||1;
  if(k==='L'){P.cmb=sv-1;P.lat=sv?0:9}else P.hv=(sv+1)%2;P.aid=1000;akN=-1;AKG.length=0;swingStart(k);for(let i=0;i<90&&!P.did&&P.act;i++)fr();return P.did};
 const frozen=fn=>{const pn=performance.now,dn=Date.now,t0=pn.call(performance),d0=dn();performance.now=()=>t0;Date.now=()=>d0;try{return fn()}finally{performance.now=pn;Date.now=dn}};
 const px=()=>{shake=0;draw();return g.getImageData(0,0,cv.width,cv.height).data};
 /* the streaks alone: while tap is a list, every painter of streaks notes what it was asked for and where; paint() paints that again on an empty canvas */
 let tap=null;const note=(f,a)=>{if(tap)tap.push([f,[...a],g.getTransform()])};
 const taps=()=>{const T0={},tr=trTrail,wt=waTr,ag=akGround;for(const k of [0,1,2,4,5,7,'fists']){const f=T0[k]=GXT[k];GXT[k]=function(sp,q){note(f,[sp,Object.assign({},q)]);return f(sp,q)}}
  trTrail=function(){note(tr,arguments);return tr.apply(this,arguments)};waTr=function(){note(wt,arguments);return wt.apply(this,arguments)};akGround=function(){note(ag,arguments);return ag.apply(this,arguments)};
  return()=>{for(const k in T0)GXT[k]=T0[k];trTrail=tr;waTr=wt;akGround=ag}};
 const paint=L=>{const [c,x]=mkCv(W,H);onto(x,()=>{for(const [f,a,m] of L){g.save();g.setTransform(m);f(...a);g.restore()}});return[c,x.getImageData(0,0,c.width,c.height).data]};
 /* how far from the hero, along his way, 97 of 100 of the painted dots lie (the last few are the points of loose needles) */
 const span=(L,f)=>{const [c,d]=paint(L),w=c.width,h=c.height,k=w/W,Q=new Array(900).fill(0);let n=0;for(let y=0;y<h;y++)for(let x=0;x<w;x++)if(d[(y*w+x)*4+3]>110){const e=Math.round(((x/k+cam)-P.x)*f);if(e>0){Q[Math.min(899,e)]++;n++}}let s=0,hi=0;for(;hi<900&&s<n*.97;hi++)s+=Q[hi];return n>150?hi:0};
 if(!NEW){rec('the ak block is there',false);finish();return}
 fresh();
 /* 1. how far the streaks of each blow are seen */
 const T1={},bad=[],MIR=[],PIC=[];let un=taps();
 try{for(const w of [0,1,2,4,5,6,7,'fists'])for(const [k,n] of [['L',3],['H',2]])for(let sv=0;sv<n;sv++){const id=w+k+(sv+1),R=w==='fists'?44:WP[w][k].r*(1+.15*bm('reach')),q=[];
  for(const f of [1,-1]){if(!play(w,k,sv,f)){bad.push(id+' did not land');continue}
   let hi=0;for(let i=0;i<8&&P.act;i++){fr();tap=[];draw();const L=tap;tap=null;if(L.length){hi=Math.max(hi,span(L,f));if(i===1){const a=paint(L)[1],b=paint(L)[1];let d=0;for(let j=0;j<a.length;j++)if(a[j]!==b[j])d++;if(d)PIC.push(id+' '+d)}}}q.push(hi)}
  if(q.length<2)continue;T1[id]=[Math.round(R),...q];if(!(q[0]>=R*.8-4&&q[0]<=R+30))bad.push(id+' reach '+Math.round(R)+' seen to '+q[0]);if(Math.abs(q[0]-q[1])>(w===7?18:9))MIR.push(id+' '+q[0]+' / '+q[1])}}finally{un();tap=null}
 out.data.reach=T1;rec('1. every light and heavy blow leaves streaks that are seen as far as it hits: from 0.8 of its reach to 30 past it (a foe is about 12 to each side and is hit when its middle is within 20 past it, so whoever touches the streaks is hit)',!bad.length,bad);
 rec('2. facing left they are the same streaks (within 9; within 18 for Storm\'s Rage: its lightning runs along the floor another way at every place)',!MIR.length,MIR);
 /* 3. twice the same picture, and the fight is not touched */
 {const b=[],two=fn=>{const r=[];for(let i=0;i<2;i++){const [c,x]=mkCv(W,H);onto(x,()=>{g.save();fn();g.restore()});r.push(x.getImageData(0,0,c.width,c.height).data)}let d=0,n=0;for(let i=0;i<r[0].length;i+=4){if(r[0][i+3])n++;if(r[0][i]!==r[1][i]||r[0][i+1]!==r[1][i+1]||r[0][i+2]!==r[1][i+2]||r[0][i+3]!==r[1][i+3])d++}return[d,n]};
  for(const q of PIC)b.push('streaks '+q+' numbers differ');
  for(const w of [0,2,6,7]){play(w,'H',0,1);const z=mk('zombie',P.x+50,G,{tm:99});z.hf=.1;z.gxC=WP[w].hc;enemies.push(z);impact(P.x+50,P.y-30,WP[w].hc,1,0,1,w);ring(P.x+50,G-10,50,WP[w].hc);streak(P.x,G-40,P.x+80,G-20,WP[w].lc,5,.2);blast(P.x+70,60,WP[w].hc,G);spark(P.x+40,G-30,WP[w].hc,8);fr();
   const st=()=>JSON.stringify([P.x,P.y,P.hp,P.st,P.act,P.at,P.did,z.x,z.hp,z.hf,bursts.length,rings.length,streaks.length,blasts.length,fx.length]);draw();const s0=st();draw();draw();if(st()!==s0)b.push(w+' changed the fight');
   const [d,m]=two(()=>{g.translate(-cam,-camY);akRings();drawBursts();drawStreaks();drawBlasts();akGround();for(const q of blasts)akBlast(q,-1);for(const q of fx)if(q.na)naDraw(q);else if(q.rd)naMote(q);wfGather(w,P.x,P.y-60,.8,AKW[w][1],-.3,55)});if(d||m<800)b.push(w+' marks: '+d+' of '+m+' dots differ')}
  rec('3. painted twice, one moment gives one picture (no chance in it), and painting changes nothing of the fight',!b.length,b)}
 /* 4. no circles, no glow, no added light */
 {const pr=CanvasRenderingContext2D.prototype,keep={},cnt={};for(const n of ['arc','ellipse','createRadialGradient'])keep[n]=pr[n];const cd=Object.getOwnPropertyDescriptor(pr,'globalCompositeOperation');calm();
  const cols=[WP[0].lc,WP[2].hc,'#ffffff','#ff2d55','#6fb8ff'];for(const w of [0,1,2,3,4,5,6,7,'fists',undefined])for(const big of [0,1])impact(P.x+40,G-40,cols[(w|0)%5],big,.4,1,w);for(const c of cols){ring(P.x+60,G-30,60,c);blast(P.x+60,70,c,G);streak(P.x,G-60,P.x+90,G-20,c,6,.25)}
  for(const q of bursts)q.l=q.m*.6;for(const q of rings)q.l=q.m*.6;for(const q of blasts)q.l=q.m*.6;for(const k in AKGF)akPush(k,P.x+50,G,1,.5,50,AKW[2][1]);
  for(const n in keep)pr[n]=function(){cnt[n]=(cnt[n]||0)+1;return keep[n].apply(this,arguments)};Object.defineProperty(pr,'globalCompositeOperation',{configurable:true,get:cd.get,set(v){if(v==='lighter')cnt.lighter=(cnt.lighter||0)+1;cd.set.call(this,v)}});
  const T0=T;try{T+=.2;akRings();drawBursts();drawStreaks();drawBlasts();akGround();for(const b of blasts)akBlast(b,-1);for(const q of fx)if(q.na)naDraw(q);else if(q.rd)naMote(q);for(const w of [0,1,2,3,4,5,6,7,'fists'])wfGather(w,300,200,.9,AKW[w][1],-.4,55);for(let u=0;u<1;u+=.2){akCut(300,200,80,-2,1,1,.4,AKW[0][0],u);akLance(300,200,0,90,7,AKW[1][0],u)}}finally{T=T0;for(const n in keep)pr[n]=keep[n];Object.defineProperty(pr,'globalCompositeOperation',cd)}
  rec('4. marks, rings, sparks, bursts and what heavy blows do to the floor are painted without a circle, a glow or added light',!Object.keys(cnt).length,cnt)}
 /* 5. they end */
 {calm();play(2,'H',0,1);fr();const n0=AKG.length;run(1.2);const n1=AKG.length;for(let i=0;i<120;i++)akPush('ring',P.x,G,1,.4,50,AKSH);const n2=AKG.length;run(.6);rec('5. what a heavy blow does to the floor is over within 1.2 s, and never more than 40 such pictures are kept',n0>0&&!n1&&n2<=40&&!AKG.length,{n0,n1,n2,n3:AKG.length})}
 /* 6. the arrow's tail */
 {calm();weapon(3);const L=[],t0=wfArrow;try{wfArrow=(x,y,a,l,h,C,f,sd)=>{L.push(l-24-x)};knives=[{x:P.x+18,y:P.y-35,vx:700,vy:0,a:0,d:1,ar:1,k:'K',hit:[],c:WP[3].lc,tr:0}];const x0=P.x+18,b=[];for(let i=0;i<14&&knives.length;i++){L.length=0;const k=knives[0];draw();const fl=k.x-x0;for(const l of L)if(l>fl+.01||l>80)b.push(Math.round(l)+' after '+Math.round(fl));if(!L.length&&i>1)b.push('no arrow of wind');fr()}
  rec('6. the arrow of wind round a flying arrow never begins behind the place it was shot from, and never more than 80 behind the arrow',!b.length,b)}finally{wfArrow=t0}}
 /* 7. a struck foe can still be recognised */
 {const b={},look=(t,hf)=>{calm();const z=mk(t,P.x+70,FLY[t]?G-50:G,{tm:99});z.s='idle';z.tm=99;enemies.push(z);fr();z.hf=hf;z.gxC=WP[0].lc;const s=eSprite(z).c,d=s.getContext('2d').getImageData(0,0,s.width,s.height).data,c=new Set();let n=0;for(let i=0;i<d.length;i+=4)if(d[i+3]>240){n++;c.add((d[i]>>4)+','+(d[i+1]>>4)+','+(d[i+2]>>4))}return[c.size,n]};
  for(const t of ['zombie','goblin','knight','skeleton','warlord','golem']){const a=look(t,0),h=look(t,.1),l=look(t,.05);b[t]=[a[0],h[0],l[0]];if(!(h[0]>=6&&l[0]>=10&&l[0]>=h[0]))b.bad=(b.bad||'')+t+' '}
  out.data.tones=b;rec('7. the flash of a blow leaves the foe\'s drawing: 6 tones or more in its first moment, 10 or more after it',!b.bad,b)}
}catch(e){rec('the script ran',false,String(e&&e.stack||e).slice(0,600))}
finish();
})();
