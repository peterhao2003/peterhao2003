/* ocean-remains: a beaten sea boss crumbles away as the Count and the mini bosses do (oqvRmTake, oqvRmStep; OCEAN-TODO "beaten look").
   After a defeat scene its picture is cut into grains at the win, drawn in place of the boss, and gone before the dive; without scenes
   nothing changes. Drawing only: the win, the dive and the reward come when they did before. */
(function(){
const out={steps:[],data:{}};const rec=(name,ok,info)=>out.steps.push({name,ok:!!ok,info:ok?undefined:info});
function finish(){out.errors=window.__errs;const p=document.createElement('pre');p.id='__t';p.textContent='B64['+btoa(unescape(encodeURIComponent(JSON.stringify(out))))+']';document.body.appendChild(p)}
try{
 if(typeof OQF_ON!=='undefined')OQF_ON=0;   /* the beast's own death, without the hero's finishing move that comes before it since 2026-12-22 (ocean-finishers.js) */
 window.__oqOn=1;window.__noCamp=1;const DT=1/120;
 const fresh=(d,pre)=>{localStorage.clear();readSave(1);cleanSave();readRun(1);SAVE.dsel=d||0;DIFF=d||0;if(pre)pre();cleanSave();save();startPlay();cut=null};
 const keys=()=>{for(const k in D)D[k]=0;for(const k in K)K[k]=0};
 const ocean=(L,pre)=>{window.__noCamp=1;fresh(2,pre);keys();setupStage(OQ_AT-1,oqDef(L));cut=null;P.x=120;P.y=G;P.on=true;P.vy=0;P.hp=P.mh;P.st=P.ms;if(gs.oqB)gs.oqB.st.cd=1e9;return gs.oqB};
 const run=(sec,each)=>{let t=0;while(t<sec){if(each&&each(t)===true)break;step(DT);t+=DT}return t};
 const kill=o=>{o.hp=1;hurtFoe(o,5,'X')};
 const beat=b=>{for(const o of b.tg){if(!o.dead)kill(o);run(.05)}};
 /* what the frame draws for the boss: its own draw calls, and the drawings of its remains */
 const drawn=b=>{let own=0,rm=0;const d0=b.def.draw,r0=rmDraw;b.def.draw=function(q,k){own++;return d0.call(this,q,k)};rmDraw=function(r){if(b.oqvRm&&(r===b.oqvRm.bk||r===b.oqvRm.fr))rm++;return r0(r)};
  try{draw();draw()}finally{b.def.draw=d0;rmDraw=r0}return{own,rm}};
 /* the screen inside a world box (the box of the remains), as numbers */
 const px=bx=>{const q=cv.width/W,x=Math.max(0,Math.round((bx[0]-cam)*q)),y=Math.max(0,Math.round(bx[1]*q)),w=Math.min(cv.width-x,Math.round(bx[2]*q)),h=Math.min(cv.height-y,Math.round(bx[3]*q));return w>0&&h>0?g.getImageData(x,y,w,h).data:null};
 const dif=(a,b)=>{if(!a||!b||a.length!==b.length)return 999;let s=0;for(let i=0;i<a.length;i+=4)s+=Math.abs(a[i]-b[i])+Math.abs(a[i+1]-b[i+1])+Math.abs(a[i+2]-b[i+2]);return s/(a.length/4*3)};
 const grains=r=>(r&&r.bk?r.bk.gr.length:0)+(r&&r.fr?r.fr.gr.length:0);
 const where={1:b=>[b.st.x,G-40],2:b=>[OQS_SX[4],OQS_SY[4]],3:b=>[b.st.hd[1].x,b.st.hd[1].y]};
 /* ---- 1. level 1 and 2: taken at the win, drawn in place of the boss, gone before the dive ---- */
 for(const L of [1,2]){const b=ocean(L);run(1.5);window.__noCamp=0;beat(b);const on=!!SCN;run(8,()=>!SCN);
  const full=b.oqvFull,d0=drawn(b);draw();
  /* the win is the next step: the remains are cut in it */
  step(DT);const r=b.oqvRm,k=r&&r.bk,bx=k?[k.x,k.y,k.w,k.h]:null,at=where[L](b);
  rec('level '+L+': at the win the beaten boss becomes remains ('+grains(r)+' grains, '+(k?k.d.toFixed(1):'?')+' s), marked as lying under water',on&&cleared&&!!k&&grains(r)>300&&k.sea===1&&full===1&&Math.abs(k.d-(OQ_NEXT-.4))<1e-9&&!oqErr&&!scErr,{on,cleared,n:grains(r),full,oqErr,scErr});
  rec('level '+L+': the picture is only as large as the boss lies (its box '+(bx?bx.map(v=>Math.round(v)).join(','):'-')+') and holds the boss',!!bx&&bx[2]*bx[3]<.5*WW*H&&at[0]>bx[0]&&at[0]<bx[0]+bx[2]&&at[1]>bx[1]&&at[1]<bx[1]+bx[3],{bx,at,WW});
  /* the picture does not jump: the frame before the win and the frame after show the same boss */
  P.x=120;cam=clamp(at[0]-W/2,0,WW-W);const c0=cam,f0=fade;fade=0;   /* the screen's fade-in would hide the picture */
  b.oqvRm=undefined;draw();const a0=px(bx);b.oqvRm=r;cam=c0;draw();const a1=px(bx);b.oqvRm=0;cam=c0;draw();const a2=px(bx);b.oqvRm=r;fade=f0;
  rec('level '+L+': the remains look as the boss lay (a mean difference of '+dif(a0,a1).toFixed(2)+' of 255; without them '+dif(a0,a2).toFixed(1)+')',dif(a0,a1)<3&&dif(a0,a2)>dif(a0,a1)*3&&dif(a0,a2)>4,{same:dif(a0,a1),gone:dif(a0,a2)});
  const d1=drawn(b);rec('level '+L+': the frame draws the remains ('+d1.rm+' times in 2 frames) in place of the boss (its own draw: '+d1.own+', before the win '+d0.own+')',d1.rm>=2&&d1.own===0&&d0.own>=2&&d0.rm===0,{d0,d1});
  /* it crumbles: grains go from the top, every one before the dive, and then nothing is drawn */
  const i0=k.i;run(1.2);const i1=k.i;let tG=null,tD=null,hp=P.hp;const t=run(6,tt=>{if(tG===null&&k.i>=k.gr.length)tG=1.2+tt;if(gs.oqB!==b){tD=1.2+tt;return true}});
  rec('level '+L+': it lies still, then crumbles (grains gone: '+i0+', '+i1+' after 1.2 s, all '+k.gr.length+' at '+(tG===null?'never':tG.toFixed(2))+' s)',i0===0&&i1>0&&i1<k.gr.length&&tG!==null&&tG<OQ_NEXT-.3,{i0,i1,tG});
  rec('level '+L+': the dive comes when it did before ('+(tD===null?'never':tD.toFixed(2))+' s after the win, '+OQ_NEXT+' s) and takes the hero to level '+(L+1),tD!==null&&Math.abs(tD-OQ_NEXT)<.05&&gs.oqB&&gs.oqB.L===L+1&&gs.oqB.oqvRm===undefined&&P.hp>=hp&&!oqErr&&!scErr,{tD,L:gs.oqB&&gs.oqB.L,oqErr,scErr});
  window.__noCamp=1;cut=null}
 /* ---- 2. the Hydra: taken at the win, waits through the joining scene, then crumbles to nothing ---- */
 {const b=ocean(3);run(1.5);window.__noCamp=0;P.x=120;kill(b.tg[0]);run(.2);P.x=120;kill(b.tg[1]);run(.2);P.x=120;P.y=G;kill(b.tg[2]);const on=!!SCN;run(8,()=>!SCN);
  step(DT);step(DT);const r=b.oqvRm,k=r&&r.bk,join=!!SCN&&SCN.k==='oq',at=where[3](b),tk=k?k.t:-1;
  rec('the Hydra: at the win it becomes remains ('+grains(r)+' grains, '+(k?k.d:'?')+' s); the reward is given and the joining scene plays',on&&cleared&&!!k&&grains(r)>3000&&k.sea===1&&k.d===RM.t&&join&&SAVE.wf[6]===1&&!oqErr&&!scErr,{on,cleared,n:grains(r),join,wf:SAVE.wf[6],oqErr,scErr});
  rec('the Hydra: its picture holds the fallen heads and the body, and is smaller than the level',!!k&&k.w*k.h<.75*WW*H&&at[0]>k.x&&at[0]<k.x+k.w&&k.x+k.w>WW-120,{x:k&&k.x,w:k&&k.w,h:k&&k.h,at});
  const d1=drawn(b);const t3=run(8,()=>!SCN);
  rec('the Hydra: during the joining scene the remains are drawn ('+d1.rm+' times in 2 frames) and wait (no grain gone, its clock stands at '+(k?k.t.toFixed(3):'?')+' s)',d1.rm>=2&&d1.own===0&&k.t===tk&&tk<=DT+1e-9&&k.i===0&&t3>1,{d1,t:k&&k.t,tk,i:k&&k.i,t3});
  let tG=null,tE=null;run(7,tt=>{if(tG===null&&k.i>=k.gr.length)tG=tt;if(b.oqvRm===0){tE=tt;return true}});const d2=drawn(b);
  rec('the Hydra: after the scene it crumbles (all grains at '+(tG===null?'never':tG.toFixed(2))+' s, the last ash at '+(tE===null?'never':tE.toFixed(2))+' s) and then nothing of it is drawn',tG!==null&&tG<RM.t&&tE!==null&&tE<RM.t+1.7&&b.oqvRm===0&&d2.rm===0&&d2.own===0&&cleared&&exit===true&&!oqErr&&!scErr,{tG,tE,d2,cleared,exit,oqErr,scErr});
  window.__noCamp=1}
 /* ---- 3. scenes off, and a skipped scene ---- */
 {const b=ocean(1);run(1.5);beat(b);run(.05);const d=drawn(b);
  rec('scenes off: no remains; the boss is gone at once, as before',cleared&&b.gone===1&&b.oqvRm===undefined&&!b.oqvStay&&d.own===0&&d.rm===0,{rm:b.oqvRm,d});}
 {const b=ocean(1);run(1.5);window.__noCamp=0;beat(b);run(.6);const on=!!SCN;D.enter=.15;run(.2);keys();const r=b.oqvRm,k=r&&r.bk;
  rec('a skipped defeat scene: the crab in its last pose becomes remains that crumble faster ('+(k?k.d:'?')+' s)',on&&!SCN&&cleared&&!!k&&k.d===2.4&&b.oqvFull===0&&grains(r)>300&&!oqErr&&!scErr,{on,cleared,d:k&&k.d,oqErr,scErr});
  let tD=null;run(6,tt=>{if(gs.oqB!==b){tD=tt;return true}});rec('a skipped defeat scene: the dive follows',tD!==null&&gs.oqB&&gs.oqB.L===2,{tD});window.__noCamp=1;cut=null}
 /* ---- 4. a boss whose picture cannot be cut keeps the old ending ---- */
 {const b=ocean(1);run(1.5);window.__noCamp=0;const m0=rmMake;rmMake=()=>null;beat(b);run(8,()=>!SCN);step(DT);rmMake=m0;const d=drawn(b);
  rec('no picture to cut: the boss stays as it lay until the dive (its own draw '+d.own+' times, no remains)',cleared&&b.oqvRm===undefined&&b.oqvStay===1&&d.own>=2&&d.rm===0&&!oqErr,{rm:b.oqvRm,d,oqErr});window.__noCamp=1;cut=null}
 /* ---- 5. on land nothing changed: the remains of a land boss are not marked ---- */
 {const c={x:400,y:G,h:60,top:G-60};const r=rmMake(c,()=>{g.fillStyle='#884422';g.fillRect(380,G-60,40,60)},RM.t);
  rec('land remains: cut round the body as before (480 wide, from 170 above its top), not marked as under water',!!r&&r.w===480&&r.x===160&&r.y===G-60-170&&r.sea===undefined&&r.gr.length>50,{w:r&&r.w,x:r&&r.x,y:r&&r.y,n:r&&r.gr.length})}
 out.data.oqErr=oqErr||undefined;out.data.scErr=scErr||undefined;rec('no error inside an oq hook or a scene',!oqErr&&!scErr,oqErr+scErr);
}catch(e){rec('threw',false,String(e&&e.stack||e))}
finish()})();
