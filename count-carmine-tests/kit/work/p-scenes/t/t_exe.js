/* scenes: a boss's execution of the hero leaves the game exactly as base.html does (mode 'lose', the run over), Second Wind and the Warded Helm still
   save the hero first, and a hero killed on an island with no boss gets no scene. Runs on base.html too: cmp.py compares the digests data.D.
   Modes: off (scenes off), end (plays to its end), enter (Enter at 0.6 s), nos (noScene() turned on at 0.6 s). The screen is drawn every 4 ticks. */
(function(){
const out={steps:[],data:{}};const rec=(name,ok,info)=>out.steps.push({name,ok:!!ok,info:ok?undefined:info});
function finish(){out.errors=window.__errs;const p=document.createElement('pre');p.id='__t';p.textContent='B64['+btoa(unescape(encodeURIComponent(JSON.stringify(out))))+']';document.body.appendChild(p)}
try{
 window.requestAnimationFrame=()=>0;window.__noFast=1;
 const HAS=typeof scExe==='function',DT=1/120,sc=()=>HAS&&!!SCN;
 const keys=()=>{for(const k in D)D[k]=0;for(const k in K)K[k]=0};
 const fresh=d=>{window.__noCamp=1;localStorage.clear();readSave(1);cleanSave();readRun(1);SAVE.dsel=d||0;DIFF=d||0;save();startPlay();cut=null};
 const MT=['warlord','archmage','golem','necro','duelist','champion'];
 const mini=t=>{fresh(0);keys();const s=+Object.keys(MINI).find(k=>MINI[k]===t);setupStage(s);cut=null;gs.ev=null;const o=enemies.find(e=>e.mini);
  o.x=520;o.y=G;o.s='idle';o.tm=9;P.x=440;P.y=G;P.on=true;P.vy=0;P.f=1;P.hurt=0;saveRun(true);return o};
 const castle=()=>{fresh(1);keys();setupStage(NS,routeOpts(NS)[0]);cut=null;B.s='idle';B.t=9;B.x=560;B.y=G-34;P.x=470;P.y=G;P.on=true;P.f=1;P.hurt=0;saveRun(true);return B};
 const stage=s=>{fresh(0);keys();setupStage(s,{s,kind:'normal',goal:'clear',th:'meadow',name:'Test',haz:'',chest:false,forge:false});cut=null;gs.ev=null;enemies=[];zones=[];eshots=[];
  P.x=400;P.y=G;P.on=true;P.hurt=0};
 let draws=0;const tick=()=>{step(DT);if(sc()&&(++draws%4===0)){T+=DT*4;draw()}};
 const play=(m,tmax)=>{let t=0,dur=0,ended=0,rn=0;
  while(t<tmax){if(sc()){dur+=DT;if(RUN===null)rn=1;if(m==='enter'&&dur>.6&&dur<.6+DT*1.5)press('enter');if(m==='nos'&&dur>.6)window.__noCamp=1}
   tick();t+=DT;if(K.enter)rel('enter');if(!sc()&&!ended&&dur>0)ended=t;if(mode!=='play'&&!sc())break}
  window.__noCamp=1;return{dur,ended,rn}};
 const left=()=>({PZ:HAS?PZ===null:true,SCN:HAS?SCN===null:true,err:HAS?scErr:''});
 const dg=()=>({mode,hp:P.hp,run:RUN===null,taken:Math.round(ST.taken),kills:ST.kills,bhp:B?Math.round(B.hp):-1,bph:B?B.ph:0,alive:enemies.filter(e=>!e.dead).length,
  ens:enemies.length,es:eshots.length,zn:zones.length,tm:timers.length,msg:msg.t,cleared,ch:chests.length,races:SAVE.races.length,wf:JSON.stringify(SAVE.wf),tier:SAVE.tier|0});
 const MODES=['off','end','enter','nos'],D0={};
 /* the six mini bosses (the generic execution) and the Count: the killing blow is a plain hit at 1 health */
 for(const t of MT.concat(['count']))for(const m of MODES){
  const o=t==='count'?castle():mini(t);P.hp=1;eshots.push({x:P.x+300,y:G-40,vx:-10,vy:0,d:5,l:9});if(m!=='off')window.__noCamp=0;
  hurtP(30);const st0=sc(),k=HAS&&SCN?SCN.c.t:'',runIn=RUN===null;
  rec(t+' '+m+': '+(m==='off'?'no scene when scenes are off':'an execution starts when the hero falls'),m==='off'?!st0:(!HAS||st0),{st0,mode});
  if(HAS&&m!=='off'){rec(t+' '+m+': it is the right execution',k===t,{k});rec(t+' '+m+': the run is over at once (no autosave can bring it back)',runIn,{});
   rec(t+' '+m+': the game still shows play while it runs',mode==='play',{mode})}
  const r=play(m,8),l=left();D0[t+'/'+m]=dg();
  if(HAS&&m==='end')rec(t+': it ends by itself in '+(t==='count'?'4 to 5':'2.5 to 4.5')+' s',t==='count'?r.dur>=4&&r.dur<=5:r.dur>=2.5&&r.dur<=4.5,r);
  if(HAS&&(m==='enter'||m==='nos'))rec(t+' '+m+': skipped at once',r.dur<.75,r);
  rec(t+' '+m+': the hero is defeated (mode lose, 0 health)',mode==='lose'&&P.hp===0,{mode,hp:P.hp});
  rec(t+' '+m+': the foe shot in flight is still there',eshots.length===1,{n:eshots.length});
  rec(t+' '+m+': nothing left behind',l.PZ&&l.SCN&&!l.err,l)}
 /* Second Wind and the Warded Helm save the hero first: no scene; the next killing blow plays it */
 for(const k of ['sw','helm']){const o=mini('golem');window.__noCamp=0;if(k==='sw')P.sw=.3;else P.helm=1.5;P.hp=1;hurtP(30);
  rec(k+': the hero is saved, no scene',P.hp>0&&mode==='play'&&!sc(),{hp:P.hp,mode,sc:sc()});
  P.hurt=0;P.hp=1;hurtP(30);rec(k+': the next killing blow plays the execution',!HAS||sc(),{});play('end',8);
  rec(k+': and then the hero is defeated',mode==='lose',{mode});D0['ls/'+k]=dg()}
 /* a hero killed on an island with no boss: no scene, defeat at once */
 {stage(5);const z=mk('zombie',P.x+40,G,{tm:99});enemies.push(z);window.__noCamp=0;P.hp=1;hurtP(30);
  rec('a normal foe kills the hero: no scene, defeat at once',mode==='lose'&&!sc(),{mode});window.__noCamp=1;D0.foe=dg()}
 {stage(6);step(DT);window.__noCamp=0;P.hp=1;P.hurt=0;zones.push({x:P.x,r:60,t:.01,m:.75,d:30,c:'#ff8a3a'});let n=0;while(mode==='play'&&n<240){tick();n++}
  rec('a hazard kills the hero: no scene, defeat at once',mode==='lose'&&!sc(),{mode,n});window.__noCamp=1;D0.zone=dg()}
 /* a real fight: the Count's own attacks finish a hero at 1 health, and his execution plays */
 {const b=castle();window.__noCamp=0;B.t=.2;let n=0;P.hp=1;while(mode==='play'&&!sc()&&n<120*40){step(DT);n++;if(P.hp>1)P.hp=1}
  rec('the Count\'s own attack ends it with his execution',!HAS||sc(),{n,mode,bs:B.s});play('end',8);rec('then the defeat',mode==='lose',{mode})}
 /* the Count dying cannot be followed by an execution (hurtP is shut while he dies) */
 {const b=castle();window.__noCamp=0;B.hp=1;hurtFoe(B,999,'H');play('end',8);P.hp=1;P.hurt=0;hurtP(30);rec('no execution once the Count has fallen',!sc(),{});window.__noCamp=1}
 out.data.draws=draws;out.data.D=D0;
}catch(e){rec('threw',false,String(e&&e.stack||e))}
finish()})();
