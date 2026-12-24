/* What you see is what hits you (block tb). The owner, 2026-12-23: "can you also fix the fact that mini boss or boss's atk is dramatic which is good however
   they don't match the hitbox, so either change the effects or make them match the hitboxs".
   Every move of the six mini bosses and of Count Carmine is played for real again and again, each time with the hero at another place: near, far, behind the
   boss, on the floor and in the air. At every picture the attack alone (no boss, no hero, no scenery) is painted round the hero on a small empty canvas.
   A blow that hurts him although nothing of the attack is painted at his body or a hand's breadth from it is UNSEEN; an attack that is painted right over the
   middle of his body for two pictures and never hurts him is HARMLESS. Both may happen at one place of a hundred at most. (In the version before, about every fifth was wrong; now none is.)
   Also: a burst is as wide and as high as the rule says, a tall one is a mountain one can jump at its rim, a parry ends a burst for him, his shots, lunges and
   floor waves use one shape for picture and rule, and the painters of the block throw no dice of the fight */
(function(){const out={steps:[],data:{}};const rec=(n,ok,info)=>out.steps.push({name:n,ok:!!ok,info:ok?undefined:info});
function finish(){window.__noCamp=1;out.errors=window.__errs;const p=document.createElement('pre');p.id='__t';p.textContent='B64['+btoa(unescape(encodeURIComponent(JSON.stringify(out))))+']';document.body.appendChild(p)}
const real=draw;try{window.__noCamp=1;window.__noFast=1;window.requestAnimationFrame=()=>0;const D1=out.data,has=n=>{try{return eval('typeof '+n)!=='undefined'}catch(e){return false}},NEW=has('tbZone');
 localStorage.clear();readSave(1);cleanSave();readRun(1);SAVE.wf[1]=1;SAVE.wl=[0,1];SAVE.dsel=2;cleanSave();save();startPlay();cut=null;fade=0;
 let HIT=0,ATHIT=false,WHO=null;hurtP=function(d){if(d>0&&P.hurt<=0&&!cut&&mode==='play'){if(!HIT)ATHIT=paint(WHO)[0];HIT++}};   /* painted in the very moment of the blow, too; d 0: he only bumps into somebody */
 /* ---------- the attack alone, round the hero ---------- */
 const CW=100,cx=document.createElement('canvas');cx.width=cx.height=CW;const x2=cx.getContext('2d',{willReadFrequently:true});
 const KINDS=['burst','cut','lance','slab','mill','bcut','bow','grab'],stand=NEW?TBON:.16;
 function paint(o){const ox=P.x-CW/2,oy=P.y-CW*.72;if(o&&o!==B&&!o.dead){const g0=g;g=x2;FRD=1;x2.save();x2.translate(-900,0);try{eBody(o)}finally{x2.restore();g=g0;FRD=0}}   /* his pose as in the game: the blade's own trail follows it */
  x2.setTransform(1,0,0,1,0,0);x2.clearRect(0,0,CW,CW);const g0=g,L0=DR.L,W1=DR.W,dS=drShots;g=x2;FRD=1;drShots=()=>{};DR.W=null;
  try{x2.setTransform(1,0,0,1,-ox,-oy);DR.L=L0.filter(q=>KINDS.includes(q.k)&&!(q.k==='burst'&&q.t>stand-.005)&&!((q.k==='cut'||q.k==='mill')&&q.t>.18)&&!(q.k==='slab'&&q.t>stand));
   for(const q of DR.L)if(q.k==='slab')drSlab(q);for(const b of blasts)if(!(b.dl>0))akBlast(b,-1);if(NEW)for(const q of DR.L)if(q.k==='burst')tbBurst(q,-1);drMid();
   if(o===B&&B){if(B.s==='swarm2'){const gh=drawB.gh;drawB();drawB.gh=gh}if(NEW&&B.s==='cah2')tbSpring(B.cahx,B.y-66,1);if(NEW&&B.cg&&B.cg.w<=0)for(const x of [B.cg.l,B.cg.r])tbWallB(x,1)}
   else if(o&&!o.dead){g.save();g.translate(o.x,o.y);g.scale((o.f||1)*(o.sc||1),o.sc||1);if(o.s==='run'&&(o.t==='golem'&&o.roll||o.t==='duelist'))eBody(o);eSwing(o);g.restore()}
   zones.forEach(z=>{if(z.done&&!(z.air&&z.tb&&z.fl<.3-stand))drawZone(z)});
   eshots.forEach(a=>{if(a.kind==='bwall'||a.w>0||a.dl>0||a.kind==='maMark'||a.kind==='whirl'||a.kind==='maTall'||a.kind==='brand')return;
    if(a.kind==='drop'){const r=a.zr;a.zr=1;g.save();g.beginPath();g.rect(a.x-9,a.y-26,18,42);g.clip();drawShot(a);g.restore();a.zr=r;return}
    if(a.kind==='hook'||a.kind==='maHook'){const w=a.own;a.own={x:a.x-(a.dir||1)*24,y:a.y+30,f:a.dir||1,sc:1};drawShot(a);a.own=w;return}drawShot(a)});akRings();drawBlasts()}
  finally{g=g0;DR.L=L0;DR.W=W1;drShots=dS;FRD=0;x2.setTransform(1,0,0,1,0,0)}
  const X=CW/2,Y=CW*.72,d=x2.getImageData(X-18,Y-60,36,62).data;let near=0,core=0;for(let y=0;y<62;y++)for(let x=0;x<36;x++)if(d[(y*36+x)*4+3]>70){near++;if(x>=14&&x<22&&y>=14&&y<48)core++}
  return[near>3,core>=90]}
 /* ---------- one move, the hero held at dx before the boss and hy above the floor ---------- */
 const S0={};for(const k in MINI)S0[MINI[k]]=+k;const HX=400;
 function play(t,id,ph,dx,hy){const CN=t==='count';setupStage(CN?NS:S0[t],CN?routeOpts(NS)[0]:undefined);cut=null;fade=0;const o=CN?B:enemies.find(e=>e.mini);enemies=CN?[]:[o];gs.ev=null;PL.length=0;hst=0;DR.L.length=0;msg.t='';
  o.ph=ph;o.s='idle';o.tm=99;o.guard=0;o.noG=1;if(CN){B.t=99;B.base=G-34;B.y=G-34;B.sb=99}else{o.y=G;o.on=true}o.x=clamp(HX-dx,45,WW-45);o.f=dx>=0?1:-1;
  const hold=()=>{P.x=HX;P.y=G-hy;P.vy=0;P.on=true;P.hurt=0;P.mh=P.hp=1e7;P.st=P.ms;P.dash=0;P.stun=0;P.blk=0;P.act='';hst=0;shake=0;mode='play'};hold();for(let i=0;i<4;i++){hold();step(1/120)}o.x=clamp(HX-dx,45,WW-45);o.f=dx>=0?1:-1;hold();WHO=o;
  if(CN){if(id==='thrust'){B.last=id;caBegin(id);B.combo=0;wind()}else bossStart(id,dx>=0?1:-1)}else maStart(o,id);
  const N=[],C=[],H=[];let quiet=0;for(let i=0;i<270;i++){HIT=0;if(CN&&i>3&&B.s==='idle'){B.s='recover';B.t=9}   /* only this one move: else he calls his bats, and they bite */
   for(let k=0;k<2;k++){hold();step(1/120)}cam=clamp(HX-400,0,WW-800);hold();if(HIT)H.push(i);
   const live=DR.L.some(q=>KINDS.includes(q.k))||blasts.length||eshots.length||zones.length||rings.length||!CN&&o.s==='run'||CN&&(['strike','grab2','fl2','swarm2','cah2'].includes(B.s)||!!B.cg)||!CN&&o.gxbw>0;
   const r=live?paint(o):[false,false];N.push(r[0]||HIT>0&&ATHIT);C.push(r[1]);if(live||HIT)quiet=0;else if(++quiet>45&&(CN?B.s==='recover'||B.s==='idle':o.s==='idle'||o.s==='rec'))break;for(const b of blasts)b.l-=1/60;blasts=blasts.filter(b=>b.l>0);for(const q of rings)q.l-=1/60;rings=rings.filter(q=>q.l>0)}
  const unseen=H.some(i=>{for(let k=Math.max(0,i-4);k<=i+4;k++)if(N[k])return false;return true});
  let harmless=0;for(let i=0;i<C.length-1&&!harmless;i++)if(C[i]&&C[i+1]&&!H.some(h=>h>=i-40&&h<=i+8))harmless=1;
  if(window.__dbg===id)(D1.dbg=D1.dbg||[]).push([dx,hy,unseen?'U':'',harmless?'S':'','H',H.slice(0,8).join(' '),'N',N.map((v,i)=>v?i:-1).filter(v=>v>=0).slice(0,60).join(' '),'C',C.map((v,i)=>v?i:-1).filter(v=>v>=0).slice(0,40).join(' ')].join(' '));return{h:H.length?1:0,u:unseen?1:0,n:harmless}}
 const AT=[];for(const hy of [0,30,60,90,120])for(const dx of [-60,-30,20,45,70,95,120,158,190,240,300])AT.push([dx,hy]);
 const JOBS=Object.assign({},Object.fromEntries(Object.keys(MB).filter(t=>S0[t]!==undefined).map(t=>[t,[...new Set(MB[t].mv.map(r=>r[0]))]])));
 for(const [t,l] of [['warlord',['cleave2','downcut','maHook']],['archmage',['snap','maScythe']],['golem',['maGeyser']],['necro',['snap','maGrasp']],['duelist',['lunge','ripcut','flick','maFlurry']],['champion',['maSky']]])for(const k of l)if(MV[k]&&!JOBS[t].includes(k))JOBS[t].push(k);
 JOBS.count=['thrust','wave','floor','dive','geyser','grab','tide','blades','vortex','swarm','smash','lance','mirror','stars','rise','cheq','nova','brand','fleche','cahawk','duel','cast','orbs','rain','waltz'];
 draw=()=>{};const part=window.__part,T1=performance.now();let all=[0,0,0,0];D1.moves={};
 for(const t of Object.keys(JOBS)){if(part&&!part.includes(t))continue;const s=[0,0,0,0],bad=[];
  for(const id of JOBS[t]){const m=[0,0,0,0],w=[];for(const [dx,hy] of AT){let r;try{r=play(t,id,2,dx,hy)}catch(e){rec(t+' '+id+' throws',false,String(e&&e.stack||e).slice(0,300));break}m[0]++;m[1]+=r.h;m[2]+=r.u;m[3]+=r.n;if(r.u)w.push('U'+dx+'/'+hy);if(r.n)w.push('S'+dx+'/'+hy)}
   D1.moves[t+' '+id]=m.join(' ');for(let i=0;i<4;i++)s[i]+=m[i];if(m[2]+m[3]>2)bad.push(id+': '+w.join(' '))}
  for(let i=0;i<4;i++)all[i]+=s[i];rec(t+': '+JOBS[t].length+' moves at '+AT.length+' places each: what is seen hurts, what hurts is seen',s[1]>20&&bad.length===0&&s[2]+s[3]<=Math.ceil(s[0]*.01),{plays:s[0],hits:s[1],unseen:s[2],harmless:s[3],bad})}
 D1.all=all.join(' ');D1.sec=Math.round((performance.now()-T1)/100)/10;draw=real;
 /* ---------- one number for the picture and for the rule ---------- */
 rec('the new rules are there',NEW&&['tbFan','tbMeet','tbShot','tbWaveIn','tbTop','tbStab','tbPoke','tbHeron','tbSwarm'].every(has));
 if(NEW){WHO=null;setupStage(4);cut=null;enemies.length=0;mode='play';hst=0;
  const c3=document.createElement('canvas');c3.width=400;c3.height=300;const x3=c3.getContext('2d',{willReadFrequently:true});
  /* paints fn with the point (X,G) at 200/260 and gives, for every column, how high the topmost painted dot stands */
  const tops=(X,fn)=>{x3.setTransform(1,0,0,1,0,0);x3.clearRect(0,0,400,300);const g0=g;g=x3;FRD=1;x3.save();x3.setTransform(1,0,0,1,200-X,260-G);try{fn()}finally{x3.restore();g=g0;FRD=0}const d=x3.getImageData(0,0,400,300).data,R=[];for(let x=0;x<400;x++){let y=0;while(y<260&&d[(y*400+x)*4+3]<90)y++;R.push(260-y)}return R};
  const wrong=[];for(const t of Object.keys(TBM))for(const [r,h] of [[40,TBL],[75,TBL],[110,TBL]].concat(['warlord','champion','golem','count'].includes(t)?[[150,120]]:[]))for(const sd of [3,17,44]){const [mt,C]=TBM[t];
   const q={x:500,y:G,r,h,mt,C,m:h>TBL?.52:.42,sd},R=[];for(const tt of [.06,.09,.12,.15]){q.t=tt;tops(500,()=>{tbBurst(q,-1);tbBurst(q,0)}).forEach((v,i)=>R[i]=Math.max(R[i]||0,v))}
   const on=R.map((v,i)=>v>6?i-200:null).filter(v=>v!==null),l=on[0],e=on[on.length-1],mid=Math.max(...R.slice(200-r*.4|0,200+r*.4|0)),top=Math.max(...R);
   if(l<-r-6||e>r+6||l>-r+15||e<r-15)wrong.push(t+' r'+r+': '+l+' to '+e);if(mid<h*.7||top>h*1.3+6)wrong.push(t+' r'+r+' h'+h+' stands '+Math.round(mid)+'/'+Math.round(top))}
  D1.wrong=wrong.length;rec('a burst is painted as wide and as high as it hurts, whoever calls for it',wrong.length===0,wrong.slice(0,window.__part?90:12));
  /* the rule itself */
  const hits=z=>{z.tbn=0;HIT=0;P.hurt=0;tbZone(z);return HIT>0};const at=(x,h)=>{P.x=x;P.y=G-h;P.blk=0;P.dash=0;cut=null;mode='play'};
  const low={x:500,r:75,d:10,fl:.3},high={x:500,r:150,d:10,fl:.3,tbh:120};
  at(500,0);const a1=hits(low);at(500,30);const a2=hits(low);at(500,60);const a3=hits(low);at(500,85);const a4=hits(high);at(500,125);const a5=hits(high);at(640,85);const a6=hits(high);
  rec('a low burst is jumped, a tall one is a mountain: in the middle a hop is not enough, at its rim it is',a1&&a2&&!a3&&a4&&!a5&&!a6,[a1,a2,a3,a4,a5,a6]);
  at(570,0);const b1=hits(low);low.fl=.2;const b2=hits(low);at(560,0);const b3=hits(low);low.fl=.3;
  rec('who steps up to the very rim of a burst that already stands is spared',b1&&!b2&&b3,[b1,b2,b3]);
  at(500,0);low.tbn=0;HIT=0;P.hurt=0;tbZone(low);P.hurt=0;tbZone(low);P.hurt=0;tbZone(low);rec('one burst hurts once',HIT===1,HIT);
  {const s0=[SAVE.she,JSON.stringify(SAVE.shs||{})],pf=parryFx,H0=[];let n=0;for(const k of ['std','lng'])for(let l=5;l<=10&&!smax();l++){SAVE.she=k;(SAVE.shs=SAVE.shs||{})[k]=l}
   if(smax()){at(500,0);P.blk=1;P.bt=.03;low.tbn=0;HIT=0;P.hurt=0;P.st=P.ms;tbZone(low);const h1=HIT,d1=low.tbn;P.blk=0;tbZone(low);rec('a parried burst is over for him',h1===0&&d1===1&&HIT===0,[h1,d1,HIT])}else D1.noShield=1;SAVE.she=s0[0];SAVE.shs=JSON.parse(s0[1])}
  /* the wave along the floor: the hill one sees is the hill that hurts */
  {const bad=[];for(const t of ['golem','champion'])for(const v of [310,-380]){const a={kind:'wave',x:500,y:G-8,vx:v},o={t},R=[];for(let k=0;k<5;k++){a.x=500+k*2.3;tops(a.x,()=>tbWave(a,o)).forEach((q,i)=>R[i]=Math.max(R[i]||0,q))}a.x=500;
    const pic=Math.max(...R.slice(185,216));let rule=0;for(let h=0;h<70;h++){at(500,h);if(tbWaveIn(a))rule=h}if(Math.abs(pic-rule)>11)bad.push(t+' '+pic+'/'+rule);
    for(const dx of [-24,24]){at(500+dx,0);const w=R.slice(200+dx-9,200+dx+10);if(tbWaveIn(a)&&Math.max(...w)<4)bad.push(t+' hurts beside itself at '+dx)}at(500+34,0);if(tbWaveIn(a))bad.push('34 away')}
   rec('a wave along the floor hurts as high and as far as it stands',bad.length===0,bad)}
  /* a blade: whatever the fan's rule reaches is swept by the crescent, and nothing behind his back */
  {const o={x:500,y:G,f:1,sc:1.75,t:'warlord'},r=130;let out=0,back=0,front=0;for(let x=300;x<760;x+=6)for(let h=0;h<200;h+=8){at(x,h);const y=tbFan(o,r);if(!y)continue;const d=Math.hypot(Math.max(0,Math.abs(P.x-o.x-TBF[0])-6),Math.max(0,Math.max(P.y-46-(o.y-TBF[1]*o.sc),(o.y-TBF[1]*o.sc)-P.y+6)/TBF[2]));if(d>r+2)out++;if(x<o.x-60)back++;if(x>o.x+80&&h===0)front++}
   rec('a cut reaches as far as its crescent, not behind his back',out===0&&back===0&&front>2,[out,back,front])}
  /* the boss who runs: the Golem's whole ball, the others up to the bow wave before them */
  {const w=(t,sc,dx,h)=>{at(500+dx,h);return tbMeet({x:500,y:G,f:1,sc,t,on:true})};const l=[w('warlord',1.75,50,0),w('warlord',1.75,70,0),w('warlord',1.75,-30,0),w('warlord',1.75,40,60),w('golem',2.1,0,70),w('golem',2.1,0,96),w('duelist',1.2,78,0),w('duelist',1.2,95,0)];
   rec('a rush hits what its bow wave touches, the Golem with his whole ball',l.join()==='true,false,false,false,true,false,true,false',l)}}
 {const src=[...document.scripts].map(q=>q.textContent).join('\n'),i=src.indexOf('/* ================= tb:'),j=src.indexOf('/* ================= dr:',i+20),b=i>0&&j>i?src.slice(i,j):'';
  rec('the painters of the blows throw no dice of the fight, read no pictures and blur nothing',b.length>20000&&!/\brnd\(|Math\.random|getImageData|shadowBlur/.test(b),b.length)}
 rec('no error',!(window.__errs&&window.__errs.length),window.__errs);
}catch(e){rec('threw',false,String(e&&e.stack||e))}draw=real;finish()})();
