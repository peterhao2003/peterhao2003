/* The golem killed while he rolls as a ball. The owner, 2026-12-22, with a picture of his remains: "this bug where if the golem is killed in ball form it
   doens't show his body well fix it by making him revert when killed". His finisher, his remains and his ghost were pictures of the ball; now he unrolls as
   he dies (kill). Checked: with every weapon the body his finisher hands over looks as big as that of a golem killed standing (its height, its pixels; the
   two stand in different moments of their breath, and the sword's pieces fall as they like: hence the margins), the same when the scene is skipped at once, when scenes are off (the ghost), and in his second phase; no error */
(function(){const out={steps:[],data:{}};const rec=(n,ok,info)=>out.steps.push({name:n,ok:!!ok,info:ok?undefined:info});
function finish(){window.__noCamp=1;out.errors=window.__errs;const p=document.createElement('pre');p.id='__t';p.textContent='B64['+btoa(unescape(encodeURIComponent(JSON.stringify(out))))+']';document.body.appendChild(p)}
try{window.__noCamp=1;window.__noFast=1;window.requestAnimationFrame=()=>0;window.__srOn=1;const DT=1/120,WN={0:'sword',1:'spear',2:'axe',3:'bow',4:'daggers',5:'rapier',6:'trident',7:"Storm's Rage",fists:'bare fists'};
 const opq=cv=>{const d=cv.getContext('2d').getImageData(0,0,cv.width,cv.height).data,w=cv.width;let n=0,y0=1e9,y1=-1,x0=1e9,x1=-1;for(let i=3,k=0;i<d.length;i+=4,k++)if(d[i]>48){n++;const x=k%w,y=(k-x)/w;if(x<x0)x0=x;if(x>x1)x1=x;if(y<y0)y0=y;if(y>y1)y1=y}return{n,h:y1-y0+1,w:x1-x0+1}};
 const arm=w=>{if(w==='fists'){SAVE.wf[4]=1;P.w=4;P.dg=0}else{SAVE.wf[w]=1;P.w=w;if(w===4)P.dg=2}stats();if(w==='fists')P.dg=0};
 const go=(w,roll,q)=>{q=q||{};window.__noCamp=1;localStorage.clear();readSave(1);cleanSave();readRun(1);SAVE.dsel=0;DIFF=0;save();startPlay();cut=null;for(const k in D)D[k]=0;for(const k in K)K[k]=0;setupStage(+Object.keys(MINI).find(k=>MINI[k]==='golem'));cut=null;gs.ev=null;
  const o=enemies.find(e=>e.mini);enemies=[o];o.x=500;o.y=G;o.s='idle';o.tm=9;o.inv=0;o.guard=0;o.esh=0;o.f=-1;if(q.ph)o.ph=q.ph;eshots=[];zones=[];ghosts=[];P.x=440;P.y=G;P.on=true;P.vy=0;P.f=1;arm(w);
  if(roll){o.s='run';o.roll=1;o.run=()=>false;o.sv&&(o.sv.t=-9)}
  scErr='';window.__noCamp=q.off?1:0;o.hp=1;o.hf=0;hurtFoe(o,999,'H');const s=SCN;let t=0;if(q.off){window.__noCamp=1;const h=ghosts.find(z=>z.t==='golem');return{roll:h?h.roll:'no ghost',err:scErr}}
  while(SCN&&t<12){if(q.skip&&SCN.t>q.skip)D.enter=.15;step(DT);t+=DT}window.__noCamp=1;const R=rms[0];return Object.assign({scene:!!s,err:scErr,dead:!!o.dead},R?opq(R.cv):{none:1})};
 const near=(a,b,k)=>Math.abs(a-b)<=k*Math.max(a,b);
 for(const w of [0,1,2,3,4,5,6,7,'fists']){const a=go(w,0),b=go(w,1);out.data[w]={a,b};rec('killed as a ball with the '+WN[w]+': the body left is as big as that of one killed standing',a.scene&&b.scene&&b.err===''&&b.dead&&near(a.n,b.n,w===0||w===2?.32:.18)&&(w===0||w===2||near(a.h,b.h,.2)),{standing:a,ball:b})}
 {const a=go(5,0,{skip:.2}),b=go(5,1,{skip:.2});rec('the finisher skipped at once: the same',near(a.n,b.n,.18)&&near(a.h,b.h,.12),{standing:a,ball:b})}
 {const a=go(5,0,{ph:2}),b=go(5,1,{ph:2});rec('in his second phase: the same',near(a.n,b.n,.18)&&near(a.h,b.h,.2),{standing:a,ball:b})}
 {const b=go(5,1,{off:1});rec('without scenes: the ghost that rises is not the ball',!b.roll&&b.err==='',b)}
 rec('no error',!(window.__errs&&window.__errs.length),window.__errs);
}catch(e){rec('threw',false,String(e&&e.stack||e))}finish()})();
