/* how the eight foes of 2026-12-24 are drawn (docs/game-notes.md, "The eight of December"): in every state a picture that is whole (nothing cut off at the edge of its sheet), stands on the floor, moves, uses no dice
   of the game and changes nothing; the marks that warn are there; the false chest gives itself away with its eyes */
(function(){const out={steps:[],data:{}};const rec=(n,ok,info)=>out.steps.push({name:n,ok:!!ok,info:ok?undefined:info});
function finish(){out.errors=window.__errs;const p=document.createElement('pre');p.id='__t';p.textContent='B64['+btoa(unescape(encodeURIComponent(JSON.stringify(out))))+']';document.body.appendChild(p)}
try{window.__noCamp=1;const DT=1/60;for(const k in D)D[k]=0;for(const k in K)K[k]=0;
 localStorage.clear();readSave(1);cleanSave();readRun(1);SAVE.dsel=2;DIFF=2;save();startPlay();cut=null;setupStage(9,{s:9,kind:'normal',goal:'clear',th:'night',name:'Test',haz:'',chest:false,forge:false});cut=null;gs.ev=null;enemies=[];chests=[];PL=[];P.x=400;P.y=G;
 const EXT=20,CW=EW+EXT*2,CH=EH+EXT*2,ctx=mkCv(CW,CH)[1];
 /* paints one foe alone on an empty sheet that is 20 px wider on every side than its own; returns the box of what was painted */
 const paint=o=>{ctx.setTransform(1,0,0,1,0,0);ctx.clearRect(0,0,CW,CH);ctx.save();ctx.translate(EX+EXT,EY+EXT);const F0=FRD;FRD=1;try{onto(ctx,()=>GXF[o.t](o,gxPose(o)))}finally{FRD=F0}ctx.restore();
  const D0=ctx.getImageData(0,0,CW,CH).data;let x0=1e9,x1=-1,y0=1e9,y1=-1,n=0,sum=0;for(let y=0;y<CH;y++)for(let x=0;x<CW;x++){const i=(y*CW+x)*4,a=D0[i+3];if(a>60){n++;sum=(sum*31+D0[i]+D0[i+1]*3+D0[i+2]*7+x+y*5)%1000003;if(x<x0)x0=x;if(x>x1)x1=x;if(y<y0)y0=y;if(y>y1)y1=y}}return{x0:x0-EX-EXT,x1:x1-EX-EXT,y0:y0-EY-EXT,y1:y1-EY-EXT,n,sum}};
 const ST0={boar:['idle','crouch','lunge','stagger'],turtle:['idle','wind','shell','lunge','stagger'],spider:['idle','crouch','leap','stagger','hang','hwind','climb'],garg:['idle','wind','drop','solid','wake','stagger'],salam:['idle','wind','breath','stagger'],yeti:['idle','wind','stagger'],tome:['idle','wind','open','stagger'],mimic:['wake','idle','wind','crouch','leap','stagger']};
 const R0=Math.random;let dice=0;
 const FLOOR={hang:1,hwind:1,climb:1,leap:1};   /* these are not on the floor */
 {const bad=[],off=[],still=[],feet={},chg=[];for(const t in ST0)for(const s of ST0[t])for(let k=0;k<3;k++){const o=mk(t,500,FLY[t]?G-24:G,{s,tm:.4,on:true,f:1,guard:s==='solid'||s==='shell'||s==='drop'?1:0});o.gxn=[7,214,641][k];o.gxwt=.6;if(s==='lunge')o.vx=300;if(s==='stagger'&&t==='turtle')o.nfl=k===1?0:1,o.gxdz=k===1?1:0;if(t==='yeti'&&k===1)o.nmv='roll';let last='';const sums=new Set();
   for(let i=0;i<26;i++){T+=DT;gxDt=DT;o.tm=Math.max(.02,.6-i*.022);o.wp=(o.wp||0)+DT*6;const j=JSON.stringify([o.x,o.y,o.hp,o.s,o.f,o.guard,o.vx]);const q=paint(o);if(JSON.stringify([o.x,o.y,o.hp,o.s,o.f,o.guard,o.vx])!==j)chg.push(t+' '+s);sums.add(q.sum);
    if(q.n<350)bad.push(t+' '+s+' n '+q.n);if(i>8&&(q.x0<-EX||q.x1>=EW-EX||q.y0<-EY||q.y1>=EH-EY))off.push(t+' '+s+' '+[q.x0,q.x1,q.y0,q.y1]);
    if(i===25&&!FLOOR[s]&&!(t==='tome')&&!(t==='garg'&&(s==='idle'||s==='wind'||s==='drop'))){const y=q.y1-(FLY[t]?24:0);feet[t+' '+s]=y;if(y<-3||y>6)off.push(t+' '+s+' feet '+y)}}
   if(sums.size<(s==='solid'||s==='drop'?1:5))still.push(t+' '+s+' '+sums.size)}
  out.data.feet=feet;
  rec('all eight are drawn in every state, and the picture is never empty',!bad.length,bad.slice(0,6));
  rec('no picture is cut off at the edge of its sheet, and whoever stands has his feet on the floor',!off.length,[...new Set(off)].slice(0,10));{const w={};for(const q of off){const m=q.split(' ');if(m[2]==='feet')continue;const v=m[2].split(',').map(Number),k=m[0]+' '+m[1],c=w[k]||(w[k]=[0,0,0,0]);c[0]=Math.min(c[0],v[0]);c[1]=Math.max(c[1],v[1]);c[2]=Math.min(c[2],v[2]);c[3]=Math.max(c[3],v[3])}out.data.off=w}
  rec('they breathe, glare and wriggle: no state is a still picture (but for the gargoyle of stone)',!still.length,still);
  rec('painting them changes nothing about them',!chg.length,[...new Set(chg)])}
 {let n=0;const o=[];for(const t in ST0)o.push(mk(t,500,FLY[t]?G-60:G,{s:ST0[t][1],tm:.3}));o.push(mk('salam',460,G,{s:'breath',tm:.5,gxR:150,gxbt:.4}));o.push(mk('garg',470,G-120,{s:'wind',tm:.2,gxwt:.6}));enemies=o;const src=drR.toString();
  /* the game's dice: rnd is Math.random itself, so a page with counted dice is what the seeded comparison uses; here the fights' state after a painting must be the same as before it */
  const snap=()=>JSON.stringify(enemies.map(q=>[q.x,q.y,q.hp,q.s,q.tm,q.guard,q.vy]))+eshots.length+zones.length+knives.length;const a=snap();FRD=1;for(let i=0;i<12;i++){T+=DT;draw()}FRD=0;rec('the whole picture with all of them in it leaves the fight as it was',snap()===a&&!window.__errs.length,window.__errs.slice(0,2))}
 /* the marks */
 const look=(fn,x,y,w,h)=>{const c=mkCv(w,h)[1];c.save();c.translate(-x,-y);onto(c,fn);c.restore();const d=c.getImageData(0,0,w,h).data;let n=0;for(let i=3;i<d.length;i+=4)if(d[i]>40)n++;return n};
 {enemies=[];const g1=mk('garg',500,G-150,{s:'wind',tm:.5,gxwt:.6}),g2=Object.assign({},g1,{tm:.05}),s1=mk('spider',500,280,{s:'hwind',tm:.05,gxwt:.4}),i0=mk('garg',500,G-150,{s:'idle',tm:.5});enemies=[g1];
  const a=look(()=>nfBack(g1),380,G-14,240,30),b=look(()=>nfBack(g2),380,G-14,240,30),c=look(()=>nfBack(s1),380,G-14,240,30),z=look(()=>nfBack(i0),380,G-14,240,30);
  rec('where stone or spider will come down a shadow lies on the floor',a>60&&b>60&&c>60&&z===0,{a,b,c,z});
  const f=mk('salam',500,G,{s:'breath',tm:.5,f:1,gxR:170,gxbt:.4}),n=look(()=>nfFront(f),500,G-60,240,64),beh=look(()=>nfFront(f),300,G-60,190,64),far=look(()=>nfFront(f),500+170+48,G-60,100,64);
  rec('the fire is as long as it burns: it reaches '+170+' px, not further, and there is none behind the beast',n>1500&&beh===0&&far<12,{n,beh,far});
  const hm={p:{x:440,y:206,w:120},x:500,y:276},sp=mk('spider',500,276,{s:'hang',gxhm:hm});enemies=[sp];const th0=look(()=>nfThreads(),470,206,60,60);sp.s='idle';sp.gxte=null;const th1=look(()=>nfThreads(),470,206,60,60);rec('a hanging spider hangs on something',th0>40&&th1===0,{th0,th1})}
 {const op=[],co=[];for(let i=0;i<36;i++){T=100+i*.1;const m={x:480,y:G,vy:0,open:0,item:'',mim:1},h={x:480,y:G,vy:0,open:0,item:''};op.push(look(()=>{g.save();g.translate(480,G);nfPeep(m);g.restore()},440,G-40,80,44));co.push(h.mim?1:0)}const o=op.filter(n=>n>0).length;
  rec('the lid of a false chest lifts for about half a second in every 3.6, and somebody looks out',o>=3&&o<=8,op.join(' '))}
 {const bad=[];for(const t in NFU){if(!GXD[t]||!GXD[t].c)bad.push(t+' fall');if(!GXHI[t]&&t!=='x')bad.push(t+' high');if(!ECOL[t])bad.push(t+' colour')}rec('each has its own way to fall, its place for the health bar and its colour',!bad.length,bad)}
 {const bad=[];for(const t in NFU){enemies=[];ghosts=[];const o=mk(t,500,FLY[t]?G-90:G,{boss:1});o.hp=1;enemies.push(o);hurtFoe(o,99,'H');if(!o.dead||!ghosts.some(q=>q.gxd))bad.push(t+' no fall');FRD=1;for(let i=0;i<30;i++){T+=DT;step(DT);draw()}FRD=0}rec('all of them fall in their own way, without an error',!bad.length&&!window.__errs.length,{bad,e:window.__errs.slice(0,2)})}
 rec('no page errors',!window.__errs.length,window.__errs.slice(0,3));
}catch(e){rec('test crashed',false,String(e&&e.stack||e).slice(0,500))}
finish()})();
