/* The bosses' finishing moves on the hero (EXE), the six mini bosses' and the Count's, played from many places. The owner, 2026-12-22: "can you do what your
   doing for the boss finishers as well and mini boss(when you kill you)": they got the same dark, silence, slow moments and one great picture as the hero's
   own (ep). Checked for every boss, with the hero left and right of him, near either wall, far away, in the air, on a ledge, with different weapons and in
   his second phase: the scene plays its whole length (its own clock reaches d; 7 s at most for the player) without an error, ends in the defeat, the hero
   inside the island; what the scene darkened is light again before its end; the boss is put back as he was (drawn again, on the floor, inside the island,
   health and phase unchanged; the duelist alone is gone at the end, as his scene tells it); the pose under the panel is where the scene left the hero; and Enter in the middle ends it the same way */
(function(){const out={steps:[],data:{}};const rec=(n,ok,info)=>out.steps.push({name:n,ok:!!ok,info:ok?undefined:info});
function finish(){window.__noCamp=1;out.errors=window.__errs;const p=document.createElement('pre');p.id='__t';p.textContent='B64['+btoa(unescape(encodeURIComponent(JSON.stringify(out))))+']';document.body.appendChild(p)}
try{window.__noCamp=1;window.__noFast=1;window.requestAnimationFrame=()=>0;window.__srOn=1;const DT=1/120,r2=v=>Math.round(v*100)/100;
 const keys=()=>{for(const k in D)D[k]=0;for(const k in K)K[k]=0};
 const WHO=(window.__WHO||['warlord','golem','archmage','necro','duelist','champion','count']);
 const go=(who,q)=>{window.__noCamp=1;localStorage.clear();readSave(1);cleanSave();readRun(1);SAVE.dsel=0;DIFF=0;for(const w of [1,2,3,4,5,6,7])SAVE.wf[w]=1;save();startPlay();cut=null;keys();const cnt=who==='count';let o;
  if(cnt){setupStage(NS,routeOpts(NS)[0]);cut=null;enemies=[]}else{setupStage(+Object.keys(MINI).find(k=>MINI[k]===who));cut=null}
  gs.ev=null;eshots=[];zones=[];fade=0;P.w=q.w===undefined?0:q.w;stats();if(q.fists){P.w=4;stats();P.dg=0}P.srX=null;P.srGs=gs;P.hp=P.mh;P.x=q.hx>0?q.hx:WW+q.hx;P.y=G-(q.up||0);P.on=!q.up;P.vy=0;P.f=q.f||1;
  if(q.ledge){PL=[{x:P.x-70,y:G-90,w:140,h:14}];P.y=G-90;P.on=true}
  if(cnt){B.x=q.bx>0?q.bx:WW+q.bx;for(let i=0;i<20;i++){B.s='idle';B.t=99;P.hp=P.mh;step(DT);P.x=q.hx>0?q.hx:WW+q.hx}o=B;B.ph=q.ph?3:1}else{o=enemies.find(e=>e.mini);enemies=[o];o.x=q.bx>0?q.bx:WW+q.bx;o.y=G;o.vy=0;o.on=true;o.s='idle';o.tm=9;o.a=2;o.inv=0;o.guard=0;o.esh=0;o.f=o.x>P.x?-1:1;if(q.ph)o.ph=2}
  if(q.up){P.y=G-q.up;P.on=false}eshots=[];zones=[];keys();
  const h0=o.hp,ph0=o.ph;window.__noCamp=0;scErr='';P.hp=0;P.hurt=0;scExe();const s=SCN;if(!s||s.k!=='exe'){window.__noCamp=1;return{no:1,err:scErr}}
  const d=s.d;let t=0,n=0,dk=null,x0=1e9,x1=-1e9,last=null;while(SCN===s&&t<12){if(q.skip&&s.t>=q.skip)D.enter=.15;if(PZ){last={x:P.x+(PZ.x||0),y:P.y+(PZ.y||0)};x0=Math.min(x0,last.x);x1=Math.max(x1,last.x)}if(dk===null&&s.t>=d-.3)dk=s.ep?s.ep.dk+(s.ep.rays?s.ep.rays.a:0):0;step(DT);t+=DT;if(++n%4===0){T+=DT*4;draw()}}
  const ko=P.scKO,end=ko?{x:P.x+(ko.x||0),y:P.y+(ko.y||0)}:null;let dErr='';try{for(let i=0;i<4;i++){T+=1/60;draw()}}catch(e){dErr=String(e)}window.__noCamp=1;
  return{d:r2(d),ct:r2(s.t),wall:r2(t),mode,err:scErr+dErr,ep:!!s.ep,dk:dk===null?null:r2(dk),x0:r2(x0),x1:r2(x1),ww:WW,last:last&&{x:r2(last.x),y:r2(last.y)},end:end&&{x:r2(end.x),y:r2(end.y)},
   boss:{x:r2(o.x),y:r2(o.y),inv:o.inv||0,gone:cnt?B.scGone||0:0,hp:o.hp===h0,ph:o.ph===ph0,s:o.s},alive:cnt?!!B:enemies.includes(o)}};
 const C=[['hero left',{hx:420,bx:600}],['hero right',{hx:700,bx:480}],['near the left wall',{hx:45,bx:260,w:1}],['near the right wall',{hx:-45,bx:-260,w:5}],['close together',{hx:500,bx:530,w:2}],['far away',{hx:120,bx:760,w:3}],['in the air',{hx:420,bx:640,up:130,w:4}],['on a ledge',{hx:420,bx:640,ledge:1,w:6}],['second phase, bare fists',{hx:460,bx:620,ph:1,fists:1}],["Storm's Rage in hand, facing away",{hx:420,bx:600,w:7,f:-1}]];
 const D1=out.data;for(const who of WHO){D1[who]={};for(const [n,q] of C){const r=D1[who][n]=go(who,q);
   rec(who+', '+n+': the scene plays whole and without an error, and ends in the defeat',!r.no&&r.err===''&&Math.abs(r.ct-r.d)<.03&&r.wall<7&&r.mode==='lose'&&r.x0>=8&&r.x1<=r.ww-8,r);
   rec(who+', '+n+': it is light again at its end, the boss is back as he was, and the hero lies where the scene left them',!r.no&&(r.dk||0)<.12&&(!r.boss.inv||who==='duelist')&&!r.boss.gone&&r.boss.hp&&r.boss.ph&&r.boss.x>=8&&r.boss.x<=r.ww-8&&r.alive&&!!r.end&&!!r.last&&Math.abs(r.end.x-r.last.x)<14&&Math.abs(r.end.y-r.last.y)<16,r)}
  for(const k of [.5,2.6]){const r=D1[who]['skip '+k]=go(who,{hx:420,bx:600,skip:k});rec(who+': Enter after '+k+' s ends it in the defeat, the boss back as he was',!r.no&&r.err===''&&r.ct<r.d&&r.mode==='lose'&&(!r.boss.inv||who==='duelist')&&!r.boss.gone&&r.boss.hp&&!!r.end,r)}}
 rec('no error',!(window.__errs&&window.__errs.length),window.__errs);
}catch(e){rec('threw',false,String(e&&e.stack||e))}finish()})();
