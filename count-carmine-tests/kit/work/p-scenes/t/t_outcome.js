/* scenes: every finishing move (sword and fallback, every boss) leaves the game exactly as base.html does. Runs on base.html too (then every
   mode is the old path): cmp.py compares this page's digests (data.D) with base.html's. Modes: off (scenes off), end (plays to its end),
   enter (skipped by Enter at 0.6 s), nos (noScene() turned on at 0.6 s). The screen is drawn every 4 ticks while a scene runs. */
(function(){
const out={steps:[],data:{}};const rec=(name,ok,info)=>out.steps.push({name,ok:!!ok,info:ok?undefined:info});
function finish(){out.errors=window.__errs;const p=document.createElement('pre');p.id='__t';p.textContent='B64['+btoa(unescape(encodeURIComponent(JSON.stringify(out))))+']';document.body.appendChild(p)}
try{
 window.requestAnimationFrame=()=>0;window.__noFast=1;
 const HAS=typeof scFin==='function',DT=1/120,sc=()=>HAS&&!!SCN;
 const keys=()=>{for(const k in D)D[k]=0;for(const k in K)K[k]=0};
 const fresh=d=>{window.__noCamp=1;localStorage.clear();readSave(1);cleanSave();readRun(1);SAVE.dsel=d||0;DIFF=d||0;save();startPlay();cut=null};
 const MT=['warlord','archmage','golem','necro','duelist','champion'];
 const arm=w=>{if(w==='fists'){SAVE.wf[4]=1;P.w=4;P.dg=0}else{SAVE.wf[w]=1;P.w=w;if(w===4)P.dg=2}stats()};
 const mini=(t,w)=>{fresh(0);keys();const s=+Object.keys(MINI).find(k=>MINI[k]===t);setupStage(s);cut=null;gs.ev=null;const o=enemies.find(e=>e.mini);
  o.x=500;o.y=G;o.s='idle';o.tm=9;o.inv=0;o.guard=0;o.esh=0;eshots=[];zones=[];P.x=440;P.y=G;P.on=true;P.vy=0;P.f=1;arm(w);return o};
 const castle=w=>{fresh(2);keys();setupStage(NS,routeOpts(NS)[0]);cut=null;B.s='idle';B.t=9;B.x=560;B.y=G-34;B.ph=3;B.guard=0;P.x=480;P.y=G;P.on=true;P.f=1;arm(w);return B};
 let draws=0;
 const tick=()=>{step(DT);if(sc()&&(++draws%4===0)){T+=DT*4;draw()}};
 const play=(m,tmax)=>{let t=0,started=sc(),ended=0,dur=0;
  while(t<tmax){if(sc()){dur+=DT;if(m==='enter'&&dur>.6&&dur<.6+DT*1.5)press('enter');if(m==='nos'&&dur>.6)window.__noCamp=1}
   tick();t+=DT;if(K.enter)rel('enter');if(started&&!sc()&&!ended)ended=t}
  window.__noCamp=1;return{started,ended,dur}};
 const left=()=>({PZ:HAS?PZ===null:true,SCN:HAS?SCN===null:true,err:HAS?scErr:''});
 const dg=o=>({mode,ch:chests.length,cx:chests.map(c=>Math.round(c.x)),it:chests.map(c=>typeof c.item),msg:msg.t,alive:enemies.filter(e=>!e.dead).length,es:eshots.length,zn:zones.length,tm:timers.length,kills:ST.kills,dead:!!o.dead,cleared,inv:o.inv||0});
 const W=[0,1,2,3,4,5,'fists'],MODES=['off','end','enter','nos'];
 const D0={};
 for(const t of MT)for(const w of W)for(const m of MODES){
  const o=mini(t,w);o.hp=1;if(m!=='off')window.__noCamp=0;
  /* the killing blow: the sword with a real swing next to it, the others by a heavy hit */
  if(w===0){P.x=o.x-50;P.f=1;press('e');let n=0;while(!o.dead&&!sc()&&n<240){step(DT);n++;if(n===10)rel('e')}rel('e')}else hurtFoe(o,999,'H');
  const st0=sc(),r=play(m,m==='off'?3:9),l=left();D0[t+'/'+w+'/'+m]=dg(o);
  if(HAS&&m!=='off'){rec(t+' '+w+' '+m+': a finishing move starts at 0 health',st0,{t,w,m,dead:o.dead,hp:o.hp});
   if(m==='end')rec(t+' '+w+': it ends by itself in 2 to 4 s',r.ended>0&&r.dur>=2&&r.dur<=4,r);
   if(m!=='end')rec(t+' '+w+' '+m+': skipped at once',r.dur<.75,r)}
  if(HAS&&m==='off')rec(t+' '+w+': no scene when scenes are off',!st0,{});
  rec(t+' '+w+' '+m+': the mini boss is dead and its chest dropped',o.dead&&chests.length===1,dg(o));
  rec(t+' '+w+' '+m+': nothing left behind',l.PZ&&l.SCN&&!l.err,l)}
 /* a mini boss bled to death (a dagger's bleed): the finisher plays too */
 {const o=mini('warlord',4);o.hp=1;o.bl=5;o.bld=60;window.__noCamp=0;let n=0;while(!sc()&&!o.dead&&n<600){step(DT);n++}
  rec('a mini boss bled to death gets its finisher',!HAS||sc(),{n,dead:o.dead,hp:o.hp});play('end',6);D0['bleed']=dg(o)}
 /* Count Carmine: his death counts at once (unlocks saved), the scene plays, then his dying sequence and the win */
 for(const w of W)for(const m of MODES){
  const b=castle(w);b.hp=1;if(m!=='off')window.__noCamp=0;hurtFoe(B,999,'H');
  const unl=SAVE.races.includes('vampire')&&SAVE.perks.includes('vamp')&&SAVE.wf[5]===1&&(SAVE.tier|0)>=1;
  const st0=sc();let t=0,dur=0;
  while(mode!=='win'&&t<14){if(sc()){dur+=DT;if(m==='enter'&&dur>.6&&dur<.6+DT*1.5)press('enter');if(m==='nos'&&dur>.6)window.__noCamp=1}tick();t+=DT;if(K.enter)rel('enter')}
  window.__noCamp=1;const l=left();
  D0['count/'+w+'/'+m]={mode,races:SAVE.races.slice(),perks:SAVE.perks.slice(),wf5:SAVE.wf[5]|0,tier:SAVE.tier|0,nr:newRace,np:newPerk,nw:newWeap,nt:newTier,es:eshots.length,zn:zones.length,tm:timers.length,ens:enemies.length};
  rec('count '+w+' '+m+': unlocks saved at the moment he falls',unl,{});
  if(HAS&&m!=='off')rec('count '+w+' '+m+': the finisher starts',st0,{});
  if(HAS&&m!=='off'&&m!=='end')rec('count '+w+' '+m+': skipped at once',dur<.75,{dur});
  rec('count '+w+' '+m+': the win comes',mode==='win',{t,mode});
  if(HAS&&m==='end')rec('count '+w+': the win comes within 7 s',t<7,{t});
  rec('count '+w+' '+m+': nothing left behind',l.PZ&&l.SCN&&!l.err,l)}
 /* a bow kill with arrows still flying: they are not doubled or left hanging */
 {const o=mini('golem',3);o.hp=1;window.__noCamp=0;for(let i=0;i<3;i++)knives.push({x:o.x-200-i*30,y:G-40,vx:900,vy:0,a:0,tr:0,d:5,arr:1});
  const n0=knives.length;hurtFoe(o,999,'K');let k1=-1;for(let i=0;i<20;i++){tick();if(sc()&&k1<0)k1=knives.length}
  rec('arrows in flight stand aside during the scene',!HAS||k1===0,{k1});play('end',6);rec('and none are doubled after it',knives.length<=n0,{n0,n:knives.length})}
 out.data.draws=draws;out.data.D=D0;
}catch(e){rec('threw',false,String(e&&e.stack||e))}
finish()})();
