/* the trident's kill scene goes in (the owner, 2026-12-24: "also fix the trident animation where if it hits small targets the kill aniamtion doesn't actually hit"): in the pictures of the blow the three points lie inside
   the body of whoever is beaten, small or large, seen on the canvas itself: where the weapon's own painter puts its middle point, and the boss's picture under it */
(function(){const out={steps:[],data:{}};const rec=(n,ok,info)=>out.steps.push({name:n,ok:!!ok,info:ok?undefined:info});
function finish(){window.__noCamp=1;out.errors=window.__errs;const p=document.createElement('pre');p.id='__t';p.textContent='B64['+btoa(unescape(encodeURIComponent(JSON.stringify(out))))+']';document.body.appendChild(p)}
try{window.__noCamp=1;window.__noFast=1;window.requestAnimationFrame=()=>0;window.__srOn=1;const D0=out.data,r2=v=>Math.round(v*10)/10;let ts=performance.now();const fr=()=>{ts+=1000/60;hst=0;frame(ts)};
 const arm=()=>{SAVE.wf[6]=1;SAVE.oq=7;P.w=6;stats()};
 const start=who=>{window.__noCamp=1;localStorage.clear();readSave(1);cleanSave();readRun(1);SAVE.dsel=0;DIFF=0;save();startPlay();cut=null;for(const k in D)D[k]=0;for(const k in K)K[k]=0;const cnt=who==='count';let o;
  if(cnt){setupStage(NS,routeOpts(NS)[0]);cut=null;enemies=[]}else{setupStage(+Object.keys(MINI).find(k=>MINI[k]===who));cut=null}
  gs.ev=null;eshots=[];zones=[];fade=0;P.x=cnt?430:440;P.y=G;P.on=true;P.vy=0;P.f=1;last=ts;arm();if(cnt){B.x=560;for(let i=0;i<20;i++){B.s='idle';B.t=99;fr()}o=B}else{o=enemies.find(e=>e.mini);enemies=[o];o.x=520;o.y=G;o.s='idle';o.tm=9;o.inv=0;o.guard=0;o.esh=0;o.f=-1}
  arm();flash=0;shake=0;hst=0;window.__noCamp=0;scErr='';if(cnt){B.hp=0;check()}else{o.hp=1;o.hf=0;hurtFoe(o,999,'H')}hst=0;return o};
 const G0=g;for(const who of ['necro','duelist','archmage','warlord','champion','golem','count']){start(who);const s=SCN,name=who==='count'?'the Count':EN[who].nm;let best=null,all=[];const w0=weapon2,f0=fcPic;let pt=null,pc=null;
  weapon2=function(x,y,a,w,off){if(g===G0&&w===6){const m=g.getTransform(),at=l=>{const X=x+Math.cos(a)*(l+(off||0)),Y=y+Math.sin(a)*(l+(off||0));return[m.a*X+m.c*Y+m.e,m.b*X+m.d*Y+m.f]};pt=[at(96.5),at(0)]}return w0.apply(this,arguments)};
  fcPic=function(c,q){if(g===G0)pc=[g.getTransform(),c,Object.assign({},q,{tint:null,ta:0,disc:null})];return f0.apply(this,arguments)};
  try{let n=0;while(SCN===s&&n++<900){pt=pc=null;fr();if(SCN!==s||s.t<1.86||s.t>2.02||!pt||!pc)continue;
    const c=document.createElement('canvas');c.width=cv.width;c.height=cv.height;const x=c.getContext('2d',{willReadFrequently:true});onto(x,()=>{g.setTransform(pc[0]);f0(pc[1],pc[2])});const q=x.getImageData(0,0,c.width,c.height).data,u=pt[0],h=pt[1],L=Math.hypot(u[0]-h[0],u[1]-h[1]),k=L/96.5;let d=0;
    for(let i=0;i<60;i++){const X=Math.round(u[0]-(u[0]-h[0])/L*i*k),Y=Math.round(u[1]-(u[1]-h[1])/L*i*k);if(X<0||Y<0||X>=c.width||Y>=c.height||q[(Y*c.width+X)*4+3]<100){if(i<3)continue;break}d=i+1}all.push(d)}}
  finally{weapon2=w0;fcPic=f0}const lo=all.length?Math.min(...all):0;D0[who]=all;rec(name+': the points of the trident are inside, not in front ('+lo+' of its length at least)',all.length>2&&lo>=(who==='golem'?2:who==='count'?3:8),all);rec(name+': the scene plays without an error',scErr==='',scErr);if(SCN)scEnd(true)}
 rec('no error',!window.__errs.length,window.__errs);
}catch(e){rec('THE TEST THREW',false,String(e&&e.stack||e).slice(0,900))}finish()})();
