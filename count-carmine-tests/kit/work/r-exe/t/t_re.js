/* r-exe: rules of the review fixes, for every boss's execution at 60 fps (window.__RT = 'base' runs the floor checks only, for comparison):
   - the hero, drawn alone, never shows a pixel more than 2 under the scene's floor while the execution plays and under the Defeated panel
     (spear in hand: the longest weapon), while the plain drawing (reDP) did, so the cut is real;
   - outside an execution (normal play, a finisher) drawP draws exactly what the plain drawing does;
   - the pose left under the panel lies on a floor that exists at the hero's final x (hero on the ground, in the air, on a ledge, at either wall);
   - the boss is left visible-or-gone as the natural end leaves him whether the scene plays out or is skipped (Enter) */
(function(){const out={steps:[],data:{}};const rec=(name,ok,info)=>out.steps.push({name,ok:!!ok,info:ok?undefined:info});
function finish(){out.errors=window.__errs;const p=document.createElement('pre');p.id='__t';p.textContent='B64['+btoa(unescape(encodeURIComponent(JSON.stringify(out))))+']';document.body.appendChild(p)}
try{window.requestAnimationFrame=()=>0;window.__noFast=1;
 const MINE=typeof reDP==='function',DT=1/60;
 const keys=()=>{for(const k in D)D[k]=0;for(const k in K)K[k]=0};
 const onFloor=(x,y)=>Math.abs(y-G)<1||PL.some(p=>!p.dead&&Math.abs(p.y-y)<1&&x>p.x-8&&x<p.x+p.w+8);
 const setup=(t,v)=>{window.__noCamp=1;localStorage.clear();readSave(1);cleanSave();readRun(1);if(v.w){SAVE.wf[v.w]=1;SAVE.wl=[v.w,0]}save();startPlay();cut=null;keys();let o;
  if(t==='count'){setupStage(NS,routeOpts(NS)[0]);cut=null;o=B;B.s='idle';B.t=9;B.y=G-34}
  else{const s=+Object.keys(MINI).find(k=>MINI[k]===t);setupStage(s);cut=null;gs.ev=null;o=enemies.find(e=>e.mini);o.y=G;o.s='idle';o.tm=9}
  if(v.w)P.w=v.w;const hx=v.hx<0?WW+v.hx:v.hx,bx=v.bx<0?WW+v.bx:v.bx;o.x=bx;o.px=bx;P.x=hx;P.y=G-(v.air||0);P.on=!v.air;P.vy=0;P.hurt=0;
  if(v.plat!==undefined){const q=PL.filter(p=>!p.dead&&p.y<G-20)[v.plat];P.x=q.x+q.w/2;P.y=q.y;P.on=true}
  P.f=P.x<o.x?1:-1;saveRun(true);P.hp=1;P.swUsed=1;P.hlUsed=1;window.__noCamp=0;hurtP(30);return o};
 /* the lowest opaque row of the hero drawn alone, in world units under floor fl (dr: the drawing to use) */
 const cv=document.createElement('canvas');cv.width=600;cv.height=420;const cx=cv.getContext('2d');
 const below=(fl,dr)=>{const o0=g;cx.setTransform(1,0,0,1,0,0);cx.clearRect(0,0,600,420);const hx=P.x+(PZ&&PZ.x||0);cx.setTransform(1,0,0,1,300-hx,300-fl);g=cx;try{dr()}finally{g=o0}
  const d=cx.getImageData(0,0,600,420).data;let lo=-99;for(let y=419;y>=0&&lo===-99;y--)for(let x=0;x<600;x++)if(d[(y*600+x)*4+3]>60){lo=y-300;break}return lo};
 const MT=['warlord','golem','archmage','necro','duelist','champion','count'];
 const V={ground:{hx:420,bx:600},air:{hx:420,bx:600,air:110},ledge:{plat:0,bx:640},wallL:{hx:45,bx:200},wallR:{hx:-45,bx:-200}};
 let cutOld=0,cutNew=0;
 for(const t of MT)for(const vn of Object.keys(V)){const v=Object.assign({w:1},V[vn]),o=setup(t,v),name=t+' '+vn;
  if(!SCN||SCN.k!=='exe'){rec(name+': the execution started',0,{});continue}
  let worst=-99,worstOld=-99,n=0;
  while(SCN&&n<800){step(DT);n++;if(SCN&&MINE&&n%15===0&&PZ){const s=SCN,fl=s.reFl!==undefined?s.reFl:s.ko.reFl;worst=Math.max(worst,below(fl,drawP));worstOld=Math.max(worstOld,below(fl,reDP))}}
  rec(name+': ended in lose',mode==='lose'&&!SCN,{mode});
  const ko=P.scKO;
  if(MINE){const fl=ko.reFl;rec(name+': the panel pose has its floor, and that floor exists at the hero\'s x',fl>0&&onFloor(P.x,fl),{fl,x:P.x});
   const lo=below(fl,xaDP),loAll=below(fl,drawP);worst=Math.max(worst,lo);out.data[name+' panel with floor drawings']=loAll;   /* xaDP: the hero alone, cut (the xa/xc floor drawings are on top of it) */
   rec(name+': nothing of the hero more than 2 under the floor (scene and panel)',worst<=3,{worst,lo});
   if(worstOld>3)cutOld++;if(worst>3)cutNew++}
  const kyA=P.y+(ko&&ko.y||0);rec(name+': the panel pose is at a floor height (feet on it, or 20 under it lying)',[0,20].some(k=>onFloor(P.x,kyA-k)),{ky:kyA,x:P.x});
  out.data[name]={ky:Math.round(kyA),kx:Math.round(P.x),worst,worstOld}}
 if(MINE)rec('the plain drawing did put pixels under the floor (spear), the cut drawing never: '+cutOld+' of '+MT.length*5+' runs before',cutOld>0&&cutNew===0,{cutOld,cutNew});
 /* outside an execution: identical pictures */
 if(MINE){window.__noCamp=1;localStorage.clear();readSave(1);cleanSave();readRun(1);save();startPlay();cut=null;setupStage(3);cut=null;P.x=400;P.y=G;P.on=true;
  const pic=dr=>{const o0=g;cx.setTransform(1,0,0,1,0,0);cx.clearRect(0,0,600,420);cx.setTransform(1,0,0,1,300-P.x,300-G);g=cx;try{dr()}finally{g=o0}return cx.getImageData(0,0,600,420).data.join(',')};
  let same=1;for(let i=0;i<8;i++){step(DT);T+=.05;if(pic(drawP)!==pic(reDP))same=0}
  rec('in normal play drawP draws exactly the plain drawing',same,{});
  mode='lose';P.scKO=null;rec('under a Defeated panel without an execution: the plain drawing',pic(drawP)===pic(reDP),{});mode='play'}
 /* skipped with Enter: the same final places as the natural end */
 for(const t of MT){const fin=[];for(const m of ['end','enter']){const o=setup(t,{hx:420,bx:600,w:0});let n=0;while(SCN&&n<800){if(m==='enter'&&n===40)press('enter');step(DT);if(n===41)rel('enter');n++}
   fin.push(JSON.stringify({ox:Math.round(o.x),oy:Math.round(o.y),f:o.f,inv:(o.inv|0),gone:t==='count'?(B.scGone|0):0,px:Math.round(P.x),ko:P.scKO&&P.scKO.y,fl:P.scKO&&P.scKO.reFl}))}
  rec(t+': skipped with Enter, boss and hero end where the natural end leaves them',fin[0]===fin[1],{end:fin[0],enter:fin[1]})}
 /* the frame rate does not change where the scene leaves boss and hero (30, 60 and 144 frames a second), nor does Enter on the first tick, at 3.2 s or 0.1 s before the end */
 for(const t of MT){const fin={};for(const m of ['30','60','144','e0','e32','eL']){const dt=m[0]==='e'?1/60:1/+m,o=setup(t,{hx:420,bx:600,w:0}),d=SCN&&SCN.d;let n=0,tt=0;
   const at=m==='e0'?0:m==='e32'?3.2:d-.1;
   while(SCN&&n<3000){if(m[0]==='e'&&tt>=at&&!D.enter){press('enter')}step(dt);tt+=dt;if(D.enter&&!SCN)rel('enter');n++}rel('enter');
   fin[m]=JSON.stringify({ox:Math.round(o.x),oy:Math.round(o.y),f:o.f,inv:(o.inv|0),px:Math.round(P.x),ko:P.scKO&&Math.round(P.scKO.y),fl:P.scKO&&P.scKO.reFl,mode})}
  const ok=Object.values(fin).every(v=>v===fin['60']);rec(t+': the same end at 30/60/144 fps and with Enter at 0 s, 3.2 s and just before the end',ok,fin)}
}catch(e){rec('threw '+String(e&&e.stack||e),0)}finish()})();
