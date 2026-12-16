/* w2-exe-c: the Duelist's and the Champion's executions. Each one starts when the hero falls, ends by itself, is skipped by Enter and by noScene(),
   and leaves the game exactly as base.html does (the digests data.D are compared with cmp.py against a run on base.html). Natural end, Enter and
   noScene() leave the boss and the hero's final pose in the same place. Variants: the hero in the air, at each wall, the boss far and near, fists,
   the bow, the Champion with and without his shield. The screen is drawn every 4 ticks, and a few times under the Defeated panel. */
(function(){
const out={steps:[],data:{}};const rec=(name,ok,info)=>out.steps.push({name,ok:!!ok,info:ok?undefined:info});
function finish(){out.errors=window.__errs;const p=document.createElement('pre');p.id='__t';p.textContent='B64['+btoa(unescape(encodeURIComponent(JSON.stringify(out))))+']';document.body.appendChild(p)}
try{
 window.requestAnimationFrame=()=>0;window.__noFast=1;
 const MINE=typeof xcBoss==='function',DT=1/120,sc=()=>!!SCN;
 const keys=()=>{for(const k in D)D[k]=0;for(const k in K)K[k]=0};
 const fresh=d=>{window.__noCamp=1;localStorage.clear();readSave(1);cleanSave();readRun(1);SAVE.dsel=d||0;DIFF=d||0;save();startPlay();cut=null};
 const VAR={norm:{hx:440,bx:520},air:{hx:440,bx:520,air:1},wallL:{hx:50,bx:120},wallR:{hx:-50,bx:-120},far:{hx:300,bx:620},near:{hx:440,bx:462},
  left:{hx:500,bx:380},fists:{hx:440,bx:520,fists:1},bow:{hx:440,bx:520,w:3},plat:{hx:440,bx:520,plat:1},noguard:{hx:440,bx:520,ng:1},ph3:{hx:440,bx:520,ph:3}};
 const mini=(t,v)=>{fresh(0);keys();const s=+Object.keys(MINI).find(k=>MINI[k]===t);setupStage(s);cut=null;gs.ev=null;const o=enemies.find(e=>e.mini);
  if(v.w!==undefined){SAVE.wf[v.w]=1;SAVE.wl=[v.w,0];stats();P.w=v.w}
  const hx=v.hx<0?WW+v.hx:v.hx,bx=v.bx<0?WW+v.bx:v.bx;o.x=bx;o.y=G;o.s='idle';o.tm=9;o.px=bx;P.x=hx;P.y=v.air?G-90:G;P.on=!v.air;P.vy=0;P.f=bx>hx?1:-1;P.hurt=0;
  if(v.plat){const q=PL.filter(p=>!p.dead&&p.w>=90&&p.y<G-20).sort((a,b)=>Math.abs(a.x-hx)-Math.abs(b.x-hx))[0];if(q){P.x=q.x+q.w/2;P.y=q.y;P.on=true;o.x=clamp(P.x+80,40,WW-40);o.px=o.x}}if(v.fists){P.w=4;P.dg=0}if(v.ng)o.guard=0;if(v.ph){o.ph=v.ph;o.guard=0}saveRun(true);return o};
 let draws=0;const tick=()=>{step(DT);if(sc()&&(++draws%4===0)){T+=DT*4;draw()}};
 const play=(m,tmax)=>{let t=0,dur=0,ended=0;
  while(t<tmax){if(sc()){dur+=DT;if(m==='enter'&&dur>.6&&dur<.6+DT*1.5)press('enter');if(m==='nos'&&dur>.6)window.__noCamp=1}
   tick();t+=DT;if(K.enter)rel('enter');if(!sc()&&!ended&&dur>0)ended=t;if(mode!=='play'&&!sc())break}
  window.__noCamp=1;return{dur:+dur.toFixed(3),ended}};
 const dg=()=>({mode,hp:P.hp,run:RUN===null,taken:Math.round(ST.taken),kills:ST.kills,alive:enemies.filter(e=>!e.dead).length,
  ens:enemies.length,es:eshots.length,zn:zones.length,tm:timers.length,msg:msg.t,cleared,ch:chests.length,races:SAVE.races.length,wf:JSON.stringify(SAVE.wf),tier:SAVE.tier|0});
 const fin=o=>({ox:Math.round(o.x*100)/100,oy:o.y,of:o.f,os:o.s,inv:o.inv|0,af:o.af,px:Math.round(P.x*100)/100,ko:JSON.stringify(P.scKO),kd:!!(P.scKO&&P.scKO.xcKd)});
 const D0={},FS={};
 const LEN={duelist:3.9,champion:4.3};
 for(const t of ['duelist','champion'])for(const vn of Object.keys(VAR)){
  if((vn==='noguard'||vn==='ph3')&&t!=='champion')continue;
  for(const m of (vn==='norm'?['off','end','enter','nos']:['end','enter','nos'])){
   const v=VAR[vn],o=mini(t,v);P.hp=1;eshots.push({x:P.x+300,y:G-40,vx:-10,vy:0,d:5,l:9});if(m!=='off')window.__noCamp=0;
   scErr='';const ey=P.on?P.y:scFloor(P.x,P.y);hurtP(30);const st0=sc(),k=SCN?SCN.c.t:'',name=t+' '+vn+' '+m;
   rec(name+': '+(m==='off'?'no scene when scenes are off':'its execution starts when the hero falls'),m==='off'?!st0:st0&&k===t,{st0,k,mode});
   if(m!=='off')rec(name+': the run is over at once and the game shows play while it runs',RUN===null&&mode==='play',{mode});
   const r=play(m,8);D0[t+'/'+vn+'/'+m]=dg();
   if(m==='end')rec(name+': it ends by itself after its length ('+LEN[t]+' s)',!MINE||Math.abs(r.dur-LEN[t])<.03,r);
   if(m==='enter'||m==='nos')rec(name+': skipped at once',r.dur<.75,r);
   rec(name+': the hero is defeated (mode lose, 0 health)',mode==='lose'&&P.hp===0,{mode,hp:P.hp});
   rec(name+': the foe shot in flight is still there',eshots.length===1,{n:eshots.length});
   rec(name+': nothing left behind, no scene error',PZ===null&&SCN===null&&!scErr,{PZ,err:scErr});
   if(m!=='off'){FS[name]=fin(o);const p=FS[t+' '+vn+' end'];if(m!=='end'&&p&&MINE)rec(name+': the same final places as the natural end',JSON.stringify(p)===JSON.stringify(FS[name]),{end:p,now:FS[name]});
    let e0=window.__errs.length;for(let i=0;i<3;i++){T+=.1;draw()}rec(name+': drawn under the Defeated panel without error',window.__errs.length===e0&&!scErr,{errs:window.__errs.slice(e0),scErr});
    if(MINE){const ko=P.scKO;rec(name+': the hero lies at the floor rule height and the end drawing is kept',ko&&Math.abs(P.y+(ko.y||0)-ey)<.01&&(vn!=='plat'||ey<G-20)&&typeof ko.xcKd==='function',{ko:JSON.stringify(ko),py:P.y})}}}}
 /* Second Wind and the Warded Helm save the hero first: no scene; the next killing blow plays it */
 for(const t of ['duelist','champion'])for(const k of ['sw','helm']){const o=mini(t,VAR.norm);window.__noCamp=0;if(k==='sw')P.sw=.3;else P.helm=1.5;P.hp=1;hurtP(30);
  rec(t+' '+k+': the hero is saved, no scene',P.hp>0&&mode==='play'&&!sc(),{hp:P.hp,mode,sc:sc()});
  P.hurt=0;P.hp=1;hurtP(30);rec(t+' '+k+': the next killing blow plays the execution',sc(),{});play('end',8);
  rec(t+' '+k+': and then the hero is defeated',mode==='lose',{mode});D0['ls/'+t+'/'+k]=dg()}
 /* a real fight: the boss's own attacks finish a hero at 1 health, and his execution plays */
 for(const t of ['duelist','champion']){const o=mini(t,VAR.norm);o.tm=.2;window.__noCamp=0;let n=0;P.hp=1;while(mode==='play'&&!sc()&&n<120*40){step(DT);n++;if(P.hp>1)P.hp=1}
  rec(t+': his own attack ends it with his execution',sc()&&SCN.c.t===t,{n,mode,s:o.s});const r=play('end',8);rec(t+': then the defeat, no scene error',mode==='lose'&&!scErr,{mode,scErr,r});window.__noCamp=1}
 out.data.draws=draws;out.data.D=D0;out.data.FS=FS;
}catch(e){rec('threw',false,String(e&&e.stack||e))}
finish()})();
