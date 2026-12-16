/* w2-fin-a: the spear's and the axe's finishing moves (FIN[1], FIN[2]) on every mini boss and on the Count. Runs on base.html too (then FIN.gen plays):
   cmp.py compares this page's digests (data.D) with base.html's, so the game must end in exactly the same state. Modes: off (scenes off), end (plays to its
   end), enter (skipped by Enter at 0.6 s), nos (noScene() turned on at 0.6 s). The screen is drawn every 4 ticks while a scene runs (a drawing error ends a
   scene early and shows in scErr). Also: odd positions (boss in the air, next to a wall, facing away) and every sound the scenes play has a recipe. */
(function(){
const out={steps:[],data:{}};const rec=(name,ok,info)=>out.steps.push({name,ok:!!ok,info:ok?undefined:info});
function finish(){out.errors=window.__errs;const p=document.createElement('pre');p.id='__t';p.textContent='B64['+btoa(unescape(encodeURIComponent(JSON.stringify(out))))+']';document.body.appendChild(p)}
try{
 window.requestAnimationFrame=()=>0;window.__noFast=1;
 const HAS=typeof scFin==='function',MINE=typeof faPic==='function',DT=1/120,sc=()=>HAS&&!!SCN;
 const heard={};const sf0=sfx;sfx=function(n,o){heard[n]=(heard[n]||0)+1;return sf0(n,o)};
 const keys=()=>{for(const k in D)D[k]=0;for(const k in K)K[k]=0};
 const fresh=d=>{window.__noCamp=1;localStorage.clear();readSave(1);cleanSave();readRun(1);SAVE.dsel=d||0;DIFF=d||0;save();startPlay();cut=null};
 const MT=['warlord','archmage','golem','necro','duelist','champion'];
 const arm=w=>{SAVE.wf[w]=1;P.w=w;stats()};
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
 const dg=o=>({mode,ch:chests.length,cx:chests.map(c=>Math.round(c.x)),it:chests.map(c=>typeof c.item),msg:msg.t,alive:enemies.filter(e=>!e.dead).length,es:eshots.length,zn:zones.length,tm:timers.length,kills:ST.kills,dead:!!o.dead,cleared,inv:o.inv||0,ox:Math.round(o.x),oy:Math.round(o.y),hp:o.hp});
 const W=[1,2],MODES=['off','end','enter','nos'],D0={},DM={1:3.4,2:4.2},DC={1:4,2:4.9};   /* axe-fin: the axe's new lengths (were 3.4 and 4.0; the win then within 7 s) */
 for(const t of MT)for(const w of W)for(const m of MODES){
  const o=mini(t,w);o.hp=1;if(m!=='off')window.__noCamp=0;hurtFoe(o,999,'H');
  const st0=sc(),r=play(m,m==='off'?3:9),l=left();D0[t+'/'+w+'/'+m]=dg(o);
  if(HAS&&m!=='off'){rec(t+' '+w+' '+m+': a finishing move starts at 0 health',st0,{t,w,m,dead:o.dead,hp:o.hp});
   if(m==='end')rec(t+' '+w+': it ends by itself '+(MINE?'in '+DM[w]+' s':'in 2 to 4 s'),r.ended>0&&(MINE?Math.abs(r.dur-DM[w])<.05:r.dur>=2&&r.dur<=4),r);
   if(m!=='end')rec(t+' '+w+' '+m+': skipped at once',r.dur<.75,r);
   if(MINE&&m!=='off'){rec(t+' '+w+' '+m+': the hero is left on the end mark, on the floor, inside the hall',P.x>=30&&P.x<=WW-30&&Math.abs(Math.abs(P.x-o.x)-(w===1?(t==="golem"?140:130):scCtx(o).hw+48))<1.5&&P.y===G,{x:P.x,ox:o.x,y:P.y})}}
  if(HAS&&m==='off')rec(t+' '+w+': no scene when scenes are off',!st0,{});
  rec(t+' '+w+' '+m+': the mini boss is dead and its chest dropped',o.dead&&chests.length===1,dg(o));
  rec(t+' '+w+' '+m+': nothing left behind, no scene error',l.PZ&&l.SCN&&!l.err,l)}
 /* Count Carmine: his death counts at once (unlocks saved), the scene plays, then his dying sequence and the win */
 for(const w of W)for(const m of MODES){
  const b=castle(w);b.hp=1;if(m!=='off')window.__noCamp=0;hurtFoe(B,999,'H');
  const unl=SAVE.races.includes('vampire')&&SAVE.perks.includes('vamp')&&SAVE.wf[5]===1&&(SAVE.tier|0)>=1;
  const st0=sc();let t=0,dur=0,bx=B.x,by=B.y,moved=0;
  while(mode!=='win'&&t<14){if(sc()){dur+=DT;if(B.x!==bx||B.y!==by)moved=1;if(m==='enter'&&dur>.6&&dur<.6+DT*1.5)press('enter');if(m==='nos'&&dur>.6)window.__noCamp=1}tick();t+=DT;if(K.enter)rel('enter')}
  window.__noCamp=1;const l=left();
  D0['count/'+w+'/'+m]={mode,races:SAVE.races.slice(),perks:SAVE.perks.slice(),wf5:SAVE.wf[5]|0,tier:SAVE.tier|0,nr:newRace,np:newPerk,nw:newWeap,nt:newTier,es:eshots.length,zn:zones.length,tm:timers.length,ens:enemies.length};
  rec('count '+w+' '+m+': unlocks saved at the moment he falls',unl,{});
  if(HAS&&m!=='off')rec('count '+w+' '+m+': the finisher starts',st0,{});
  if(HAS&&m!=='off'&&m!=='end')rec('count '+w+' '+m+': skipped at once',dur<.75,{dur});
  if(MINE&&m==='end')rec('count '+w+': the scene lasts '+DC[w]+' s',Math.abs(dur-DC[w])<.05,{dur});
  if(MINE&&m!=='off')rec('count '+w+' '+m+': the scene never moves the Count himself',!moved,{});
  rec('count '+w+' '+m+': the win comes',mode==='win',{t,mode});
  if(HAS&&m==='end')rec('count '+w+': the win comes within '+(DC[w]+3)+' s',t<DC[w]+3,{t});
  rec('count '+w+' '+m+': nothing left behind, no scene error',l.PZ&&l.SCN&&!l.err,l)}
 /* odd places: a boss killed in the air, one next to the left and the right wall (the scene plays on its other side), one facing away, the Count high up */
 if(MINE){const odd=[['golem',o=>{o.y=G-90}],['duelist',o=>{o.x=60;P.x=150}],['champion',o=>{o.x=WW-60;P.x=WW-150}],['warlord',o=>{o.f=-1;P.x=o.x-70}],['necro',o=>{o.x=40;P.x=20}]];
  for(const w of W)for(const [t,fn] of odd){const o=mini(t,w);fn(o);o.hp=1;window.__noCamp=0;hurtFoe(o,999,'H');const st0=sc(),r=play('end',9),l=left();
   rec('odd '+t+' '+w+': plays to its end, hero inside the hall, chest dropped, no error',st0&&r.ended>0&&P.x>=30&&P.x<=WW-30&&o.dead&&chests.length===1&&l.PZ&&l.SCN&&!l.err,{st0,r,x:P.x,ox:o.x,dead:o.dead,ch:chests.length,l})}
  for(const w of W){const b=castle(w);B.y=G-160;B.x=WW-50;b.hp=1;window.__noCamp=0;hurtFoe(B,999,'H');const st0=sc();let t=0;while(mode!=='win'&&t<14){tick();t+=DT}window.__noCamp=1;const l=left();
   rec('odd count '+w+' high up by the wall: plays, the win comes, no error',st0&&mode==='win'&&l.PZ&&l.SCN&&!l.err,{st0,mode,l})}}
 /* every sound of these scenes has a recipe */
 if(MINE){const mine=Object.keys(heard).filter(n=>/^fin_(spear|axe|count|boss)/.test(n)),bad=mine.filter(n=>!(SFX[n]&&Array.isArray(SFX[n].L)&&SFX[n].L.length));
  rec('every fin_spear/fin_axe/fin_count/fin_boss sound played has a recipe ('+mine.length+' names)',mine.length>=12&&!bad.length,{bad,mine})}
 out.data.draws=draws;out.data.D=D0;out.data.heard=heard;
}catch(e){rec('threw',false,String(e&&e.stack||e))}
finish()})();
