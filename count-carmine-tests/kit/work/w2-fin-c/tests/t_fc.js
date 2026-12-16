/* w2-fin-c: the rapier (5) and trident (6) finishers on the five human mini bosses, the golem and the Count. Modes: off (scenes off), end (plays to its end),
   enter (Enter at 0.6 s), nos (noScene() at 0.6 s). Runs on base.html too: cmp.py compares the digests data.D with base.html's (base plays FIN.gen).
   Also: the sounds each scene plays (each once, every name has a recipe), the boss at both world edges, the hero in the air, a thrown trident. */
(function(){
const out={steps:[],data:{}};const rec=(name,ok,info)=>out.steps.push({name,ok:!!ok,info:ok?undefined:info});
function finish(){out.errors=window.__errs;const p=document.createElement('pre');p.id='__t';p.textContent='B64['+btoa(unescape(encodeURIComponent(JSON.stringify(out))))+']';document.body.appendChild(p)}
try{
 window.requestAnimationFrame=()=>0;window.__noFast=1;
 const WS=window.__fcW||[5,6],MINE=typeof fcPic==='function',DT=1/120,sc=()=>!!SCN;
 const keys=()=>{for(const k in D)D[k]=0;for(const k in K)K[k]=0};
 const fresh=d=>{window.__noCamp=1;localStorage.clear();readSave(1);cleanSave();readRun(1);SAVE.dsel=d||0;DIFF=d||0;save();startPlay();cut=null};
 const MT=window.__fcM||['warlord','archmage','golem','necro','duelist','champion'];
 const arm=w=>{SAVE.wf[w]=1;P.w=w;stats()};
 const mini=(t,w,x)=>{fresh(0);keys();const s=+Object.keys(MINI).find(k=>MINI[k]===t);setupStage(s);cut=null;gs.ev=null;const o=enemies.find(e=>e.mini);
  o.x=x||500;o.y=G;o.s='idle';o.tm=9;o.inv=0;o.guard=0;o.esh=0;eshots=[];zones=[];P.x=o.x-60*(o.x>WW/2?1:-1);P.y=G;P.on=true;P.vy=0;P.f=P.x<o.x?1:-1;arm(w);return o};
 const castle=w=>{fresh(2);keys();setupStage(NS,routeOpts(NS)[0]);cut=null;B.s='idle';B.t=9;B.x=560;B.y=G-34;B.ph=3;B.guard=0;P.x=480;P.y=G;P.on=true;P.f=1;arm(w);return B};
 let draws=0;const sn=[];const sf0=window.sfx;window.sfx=(n,o)=>{if(SCN)sn.push(n);return sf0(n,o)};
 const tick=()=>{step(DT);if(sc()&&(++draws%4===0)){T+=DT*4;draw()}};
 const play=(m,tmax)=>{let t=0,started=sc(),ended=0,dur=0;
  while(t<tmax){if(sc()){dur+=DT;if(m==='enter'&&dur>.6&&dur<.6+DT*1.5)press('enter');if(m==='nos'&&dur>.6)window.__noCamp=1}
   tick();t+=DT;if(K.enter)rel('enter');if(started&&!sc()&&!ended)ended=t}
  window.__noCamp=1;return{started,ended,dur:+dur.toFixed(3)}};
 const left=()=>({PZ:PZ===null,SCN:SCN===null,err:scErr});
 const dg=o=>({mode,ch:chests.length,cx:chests.map(c=>Math.round(c.x)),it:chests.map(c=>typeof c.item),msg:msg.t,alive:enemies.filter(e=>!e.dead).length,es:eshots.length,zn:zones.length,tm:timers.length,kills:ST.kills,dead:!!o.dead,cleared,inv:o.inv||0,px:Math.round(P.x),tr:!!P.trO});
 const own=(names,w)=>names.filter(n=>n.startsWith(w===5?'fin_rap_':'fin_tri_')||n.startsWith('fin_count_'));
 const sounds=(w,tag)=>{const RP={fin_rap_tink:3,fin_count_bolt:3},o=own(sn,w),dup=o.filter((n,i)=>o.indexOf(n)!==i&&o.filter(m=>m===n).length>(RP[n]||1)),miss=o.filter(n=>!SFX[n]);
  if(MINE&&o.length){rec(tag+': its sounds play once each and all have recipes',!dup.length&&!miss.length,{o,dup,miss})}out.data.snd=out.data.snd||{};out.data.snd[tag]=o.join(' ')};
 const MODES=['off','end','enter','nos'],D0={};
 for(const t of MT)for(const w of WS)for(const m of MODES){
  const o=mini(t,w);o.hp=1;if(m!=='off')window.__noCamp=0;sn.length=0;scErr='';
  hurtFoe(o,999,'H');
  const st0=sc(),r=play(m,m==='off'?3:9),l=left();D0[t+'/'+w+'/'+m]=dg(o);
  if(m!=='off'){rec(t+' '+w+' '+m+': a finishing move starts at 0 health',st0,{t,w,m,dead:o.dead,hp:o.hp});
   if(m==='end'){rec(t+' '+w+': it ends by itself in 3 to 4 s',r.ended>0&&r.dur>=(MINE?3:2)&&r.dur<=4.02,r);sounds(w,t+' '+w)}
   if(m!=='end')rec(t+' '+w+' '+m+': skipped at once',r.dur<.75,r)}
  else rec(t+' '+w+': no scene when scenes are off',!st0,{});
  rec(t+' '+w+' '+m+': the mini boss is dead and its chest dropped',o.dead&&chests.length===1,dg(o));
  rec(t+' '+w+' '+m+': nothing left behind',l.PZ&&l.SCN&&!l.err,l)}
 /* Count Carmine: his death counts at once (unlocks saved), the scene plays, then his dying sequence and the win */
 for(const w of WS)for(const m of MODES){
  const b=castle(w);b.hp=1;if(m!=='off')window.__noCamp=0;sn.length=0;scErr='';hurtFoe(B,999,'H');
  const st0=sc();let t=0,dur=0,gone=null;
  while(mode!=='win'&&t<14){if(sc()){dur+=DT;if(m==='enter'&&dur>.6&&dur<.6+DT*1.5)press('enter');if(m==='nos'&&dur>.6)window.__noCamp=1}const was=sc();tick();if(was&&!sc())gone=B.scGone;t+=DT;if(K.enter)rel('enter')}
  window.__noCamp=1;const l=left();
  D0['count/'+w+'/'+m]={mode,races:SAVE.races.slice(),perks:SAVE.perks.slice(),wf5:SAVE.wf[5]|0,tier:SAVE.tier|0,nr:newRace,np:newPerk,nw:newWeap,nt:newTier,es:eshots.length,zn:zones.length,tm:timers.length,ens:enemies.length};
  if(m!=='off')rec('count '+w+' '+m+': the finisher starts',st0,{});
  if(m!=='off'&&m!=='end')rec('count '+w+' '+m+': skipped at once',dur<.75,{dur});
  if(m==='end'){rec('count '+w+': plays 4 s at most',dur<=4.02&&dur>=(MINE?3.9:2),{dur});sounds(w,'count '+w);rec('count '+w+': he is gone after a played scene',gone===1,{gone})}
  rec('count '+w+' '+m+': the win comes',mode==='win',{t,mode});
  rec('count '+w+' '+m+': nothing left behind',l.PZ&&l.SCN&&!l.err,l)}
 /* the boss at either edge of the world, and the hero in the air: the scene stays inside the world and the hero ends on the floor inside it */
 for(const w of WS)for(const [t,x] of [['duelist',40],['warlord',WW-40],['golem',45],['golem',WW-45]]){
  const o=mini(t,w,x);o.hp=1;window.__noCamp=0;scErr='';let minx=1e9,maxx=-1e9;
  hurtFoe(o,999,'H');const r=play('end',0.001);let n=0;
  while(sc()&&n<600){tick();n++;if(PZ){minx=Math.min(minx,P.x+(PZ.x||0));maxx=Math.max(maxx,P.x+(PZ.x||0))}}
  rec(w+' '+t+' at x '+x+': the hero stays inside the world',minx>=20&&maxx<=WW-20,{minx,maxx,WW});
  rec(w+' '+t+' at x '+x+': ends with no error',!scErr&&o.dead,{err:scErr});D0['edge/'+w+'/'+t+'/'+x]=dg(o)}
 for(const w of WS){const o=mini('necro',w);o.hp=1;P.y=G-120;P.on=false;P.vy=-50;window.__noCamp=0;scErr='';hurtFoe(o,999,'H');const s0=sc();play('end',9);
  rec(w+': a kill from the air plays and ends cleanly',s0&&!scErr&&o.dead&&P.on,{s0,err:scErr,on:P.on,y:P.y});D0['air/'+w]=dg(o)}
 /* a kill while the trident flies: the scene shows it in hand, and afterwards it is still flying as before */
 if(WS.includes(6))for(const m of ['end','enter','nos']){const o=mini('champion',6);o.hp=1;P.trO={x:P.x+200,y:P.y-40,vx:P.f*720,vy:0,sp:720,tr:0,t:.3,ret:0,hit:[],rh:[],d:14,hx:[]};const t0=P.trO;
  window.__noCamp=0;scErr='';hurtFoe(o,999,'H');let mid=null,n=0;while(sc()&&n<600){if(n===60)mid=!!P.trO;if(n===72&&m==='enter')press('enter');if(n===72&&m==='nos')window.__noCamp=1;tick();n++;if(K.enter)rel('enter')}window.__noCamp=1;
  rec('trident thrown ('+m+'): in hand during the scene, the same flight given back after it',(!MINE||mid===false)&&P.trO===t0&&!scErr,{mid,same:P.trO===t0,err:scErr});D0['thrown/'+m]=dg(o)}
 /* the hero faces the boss's body when the scene hands back */
 for(const w of WS){const o=mini('archmage',w);o.hp=1;P.f=-1;window.__noCamp=0;hurtFoe(o,999,'H');play('end',9);rec(w+': the hero ends facing where the boss fell',!MINE||P.f===(P.x<o.x?1:-1),{f:P.f,px:P.x,ox:o.x})}
 out.data.draws=draws;out.data.D=D0;
}catch(e){rec('threw',false,String(e&&e.stack||e))}
finish()})();
