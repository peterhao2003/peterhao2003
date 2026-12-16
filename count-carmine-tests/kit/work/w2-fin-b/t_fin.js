/* w2-fin-b: the finishers of the bow (3), the daggers (4) and bare fists ('fists') leave the game exactly as base.html does. Runs on base.html too
   (then every mode is the old path): cmp.py compares the digests (data.D) of page.html and base.html. Modes: off (scenes off), end (plays to its end),
   enter (skipped by Enter at 0.6 s), nos (noScene() turned on at 0.6 s). window.__W: the weapons to test (default all three). The screen is drawn
   every 3 ticks while a scene runs, so the drawing code runs too (a drawing error would end the scene early and show in scErr) */
(function(){
const out={steps:[],data:{}};const rec=(name,ok,info)=>out.steps.push({name,ok:!!ok,info:ok?undefined:info});
function finish(){out.errors=window.__errs;const p=document.createElement('pre');p.id='__t';p.textContent='B64['+btoa(unescape(encodeURIComponent(JSON.stringify(out))))+']';document.body.appendChild(p)}
try{
 window.requestAnimationFrame=()=>0;window.__noFast=1;
 const HAS=typeof scFin==='function'&&typeof fbPt==='function',DT=1/120,sc=()=>HAS&&!!SCN;
 const keys=()=>{for(const k in D)D[k]=0;for(const k in K)K[k]=0};
 const fresh=d=>{window.__noCamp=1;localStorage.clear();readSave(1);cleanSave();readRun(1);SAVE.dsel=d||0;DIFF=d||0;save();startPlay();cut=null};
 const MT=['warlord','archmage','golem','necro','duelist','champion'];
 const arm=w=>{if(w==='fists'){SAVE.wf[4]=1;P.w=4;P.dg=0}else{SAVE.wf[w]=1;P.w=w;if(w===4)P.dg=2}stats();if(w==='fists')P.dg=0};
 /* fists: the two daggers are somewhere: one stuck in the boss and one on the floor (minis), or one in flight (the Count) */
 const dgs=o=>{if(o===B){B.stuck=1;knives.push({x:B.x-300,y:G-40,vx:-900,vy:0,a:0,tr:0,d:16,k:"D",dag:1,hit:[],tr:0})}else{o.stuck=1;drops.push({x:o.x-150,y:G-2,vy:0,on:true})}};
 const dsum=()=>P.dg+drops.length+knives.filter(k=>k.dag).length+(SCN&&SCN.keep?SCN.keep.knives.filter(k=>k.dag).length:0)+(B?B.stuck||0:0)+enemies.reduce((n,o)=>n+(o.stuck||0)+(o.loot||0),0);
 const mini=(t,w,ox,px)=>{fresh(0);keys();const s=+Object.keys(MINI).find(k=>MINI[k]===t);setupStage(s);cut=null;gs.ev=null;const o=enemies.find(e=>e.mini);
  o.x=ox||500;o.y=G;o.s='idle';o.tm=9;o.inv=0;o.guard=0;o.esh=0;eshots=[];zones=[];P.x=px||o.x-60;P.y=G;P.on=true;P.vy=0;P.f=P.x<o.x?1:-1;arm(w);if(w==='fists')dgs(o);return o};
 const castle=(w,bx,px)=>{fresh(2);keys();setupStage(NS,routeOpts(NS)[0]);cut=null;B.s='idle';B.t=9;B.x=bx||560;B.y=G-34;B.ph=3;B.guard=0;P.x=px||B.x-80;P.y=G;P.on=true;P.f=P.x<B.x?1:-1;arm(w);if(w==='fists')dgs(B);return B};
 let draws=0;
 const tick=()=>{step(DT);if(sc()&&(++draws%3===0)){T+=DT*3;draw()}};
 const play=(m,tmax)=>{let t=0,started=sc(),ended=0,dur=0;
  while(t<tmax){if(sc()){dur+=DT;if(m==='enter'&&dur>.6&&dur<.6+DT*1.5)press('enter');if(m==='nos'&&dur>.6)window.__noCamp=1}
   tick();t+=DT;if(K.enter)rel('enter');if(started&&!sc()&&!ended)ended=t}
  window.__noCamp=1;return{started,ended,dur}};
 const left=()=>({PZ:HAS?PZ===null:true,SCN:HAS?SCN===null:true,err:HAS?scErr:''});
 const dg=o=>({mode,ch:chests.length,cx:chests.map(c=>Math.round(c.x)),it:chests.map(c=>typeof c.item),msg:msg.t,alive:enemies.filter(e=>!e.dead).length,es:eshots.length,zn:zones.length,tm:timers.length,kills:ST.kills,dead:!!o.dead,cleared,inv:o.inv||0,hp:Math.round(P.hp),sp:Math.round(P.sp||0)});
 const WS=window.__W||[3,4,'fists'],MODES=['off','end','enter','nos'],LEN={3:[3.4,4],4:[3.3,4],fists:[3.4,4]};
 const D0={};
 for(const t of MT)for(const w of WS)for(const m of MODES){
  const o=mini(t,w);o.hp=1;if(m!=='off')window.__noCamp=0;
  hurtFoe(o,999,'H');
  const st0=sc(),own=st0&&SCN.c&&SCN.c.w===w,L=st0?SCN.d:0,r=play(m,m==='off'?3:9),l=left();step(DT);D0[t+'/'+w+'/'+m]=dg(o);
  if(HAS&&m!=='off'){rec(t+' '+w+' '+m+': its own finisher starts at 0 health',st0&&own,{t,w,m,dead:o.dead,hp:o.hp});
   if(m==='end'){const want=t==='golem'&&w==='fists'?3.5:LEN[w][0];rec(t+' '+w+': it ends by itself after '+want+' s',r.ended>0&&Math.abs(L-want)<.01&&Math.abs(r.dur-want)<.03,{r,L});
    rec(t+' '+w+': the hero ends on the floor inside the island, facing a side',P.x>=30&&P.x<=WW-30&&Math.abs(P.y-G)<1&&Math.abs(P.f)===1,{x:P.x,y:P.y,f:P.f})}
   if(m!=='end')rec(t+' '+w+' '+m+': skipped at once',r.dur<.75,r)}
  if(HAS&&m==='off')rec(t+' '+w+': no scene when scenes are off',!st0,{});
  rec(t+' '+w+' '+m+': the mini boss is dead and its chest dropped',o.dead&&chests.length===1,dg(o));
  rec(t+' '+w+' '+m+': nothing left behind',l.PZ&&l.SCN&&!l.err,l);
  if(w==='fists'){const n=dsum();rec(t+' fists '+m+': still exactly two daggers',n===2,{n,dg:P.dg,dr:drops.length});if(HAS&&(m==='end'||m==='enter'))rec(t+' fists '+m+': both daggers back in hand',P.dg===2,{dg:P.dg})}}
 /* Count Carmine: his death counts at once (unlocks saved), the scene plays, then his dying sequence and the win */
 for(const w of WS)for(const m of MODES){
  const b=castle(w);b.hp=1;if(m!=='off')window.__noCamp=0;hurtFoe(B,999,'H');
  const st0=sc(),own=st0&&SCN.c&&SCN.c.w===w,L=st0?SCN.d:0;let t=0,dur=0,end=0;
  while(mode!=='win'&&t<14){if(sc()){dur+=DT;if(m==='enter'&&dur>.6&&dur<.6+DT*1.5)press('enter');if(m==='nos'&&dur>.6)window.__noCamp=1}const was=sc();tick();t+=DT;if(was&&!sc()&&!end)end=t;if(K.enter)rel('enter')}
  window.__noCamp=1;const l=left();
  D0['count/'+w+'/'+m]={mode,races:SAVE.races.slice(),perks:SAVE.perks.slice(),wf5:SAVE.wf[5]|0,tier:SAVE.tier|0,nr:newRace,np:newPerk,nw:newWeap,nt:newTier,es:eshots.length,zn:zones.length,tm:timers.length,ens:enemies.length};
  if(HAS&&m!=='off')rec('count '+w+' '+m+': its own finisher starts',st0&&own,{});
  if(HAS&&m==='end')rec('count '+w+': it ends by itself after 4 s',Math.abs(L-4)<.01&&Math.abs(dur-4)<.03,{dur,L});
  if(HAS&&m!=='off'&&m!=='end')rec('count '+w+' '+m+': skipped at once',dur<.75,{dur});
  rec('count '+w+' '+m+': the win comes',mode==='win',{t,mode});
  rec('count '+w+' '+m+': nothing left behind',l.PZ&&l.SCN&&!l.err,l);
  if(w==='fists'){const n=dsum();rec('count fists '+m+': still exactly two daggers',n===2,{n,dg:P.dg})}}
 /* the mirror rule: a boss by either wall, the hero on either side: the scene plays and the hero ends inside the island */
 if(HAS)for(const w of WS)for(const [bx,px] of [[70,150],[70,30],[730,650],[730,770]]){
  for(const t of ['duelist','golem','count']){const o=t==='count'?castle(w,bx,px):mini(t,w,bx,px);o.hp=1;window.__noCamp=0;hurtFoe(o,999,'H');const st0=sc();
   let mn=1e9,mx=-1e9;const each=()=>{if(PZ){const x=P.x+(PZ.x||0);mn=Math.min(mn,x);mx=Math.max(mx,x)}};let n=0;while(sc()&&n<600){tick();each();n++}window.__noCamp=1;
   rec('walls '+t+' '+w+' boss '+bx+' hero '+px+': plays, the hero stays on the screen and ends inside',st0&&P.x>=30&&P.x<=WW-30&&mn>=0&&mx<=WW&&!scErr,{st0,x:P.x,mn,mx,err:scErr})}}
 /* fists, real kills: the second thrown dagger lands the killing blow (inside the game's own loop), or the boss bleeds out from a stuck dagger.
    Afterwards exactly two daggers exist, both in hand once the scene has played or been skipped, none on the floor or in flight */
 if(WS.includes('fists'))for(const how of ['throw','bleed'])for(const t of ['duelist','golem','count'])for(const m of ['end','enter']){
  const o=t==='count'?castle('fists'):mini(t,'fists');if(o===B){B.stuck=0;knives=[]}else{o.stuck=0;drops=[]}
  o.hp=1;o.guard=0;window.__noCamp=0;
  if(how==='throw'){drops.push({x:o.x-150,y:G-2,vy:0,on:true});knives.push({x:o.x-36,y:cy(o),vx:640,vy:0,a:0,d:16,k:'D',dag:1,hit:[],tr:0})}
  else{o.stuck=1;o.bl=6;o.bld=60;drops.push({x:o.x>WW/2?40:WW-40,y:G-2,vy:0,on:true})}   /* the other one far away, so the hero does not pick it up first */
  let n=0;while(!sc()&&n<600&&!(o.dead||o.hp<=0&&!sc()&&o!==B&&o.dead)){step(DT);n++}
  const st0=sc(),own=st0&&SCN.c.w==='fists';const r=play(m,9);if(o===B)for(let i=0;i<1200&&mode!=='win';i++)step(DT);step(DT);
  const k=knives.filter(q=>q.dag).length;rec('fists '+how+' kill '+t+' '+m+': the scene plays, then two daggers in hand, none left on the floor or in flight',
   !HAS||(st0&&own&&P.dg===2&&drops.length===0&&k===0&&dsum()===2),{st0,own,n,dg:P.dg,dr:drops.length,k,sum:dsum(),dead:o.dead,hp:o.hp,err:scErr})}
 out.data.draws=draws;out.data.D=D0;
}catch(e){rec('threw',false,String(e&&e.stack||e))}
finish()})();
