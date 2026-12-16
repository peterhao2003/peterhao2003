/* EVERY BOSS x EVERY WEAPON: the finisher through real frames, played or skipped at a random moment, then the outcome checked
   against the same blow with scenes off (chest, kills, SP, cleared, boons offered, unlocks, the win). */
window.__quiet=1;
const BOSSES=['warlord','archmage','golem','necro','duelist','champion','count'],WPN=[0,1,2,3,4,5,6,'fists'];
function setup(t,on,w){window.__noCamp=on?0:1;newRun(t==='count'?2:0);
 if(t==='count')setupStage(NS,routeOpts(NS)[0]);else setupStage(+Object.keys(MINI).find(k=>MINI[k]===t));arrive();arm(w);
 const o=t==='count'?B:enemies.find(e=>e.mini);
 if(o===B){B.s='idle';B.t=9;B.x=560;B.y=G-34;B.guard=0;B.ph=3}else{o.x=500;o.y=G;o.s='idle';o.tm=9;o.inv=0;o.guard=0;o.esh=0}
 P.x=440;P.y=G;P.on=true;P.vy=0;P.f=1;eshots=[];zones=[];return o}
const out1=o=>({mode,ch:chests.length,cx:chests.map(c=>Math.round(c.x)).join(),kills:ST.kills,sp:P.sp,cleared,exit,boff:BOFF?BOFF.ids.length:0,hp:Math.round(P.hp),
 un:JSON.stringify([SAVE.races,SAVE.perks,SAVE.wf[5]|0,SAVE.tier|0]),dead:o===B?B.s:!!o.dead,alive:enemies.filter(e=>!e.dead).length});
for(const t of BOSSES)for(const w of WPN){
 const res={};
 for(const m of ['off','play','skip']){LBL=t+' '+w+' '+m;
  const o=setup(t,m!=='off',w);o.hp=1;hurtFoe(o,999,'H');
  if(m!=='off'){if(!SCN){rec(LBL+' finisher starts',false,state());continue}
   const d=SCN.d;rec(LBL+' length 1.5..4.5',d>=1.5&&d<=4.5,{d});
   if(m==='skip'){play(R()*d);tapK('enter')}
   if(!until(()=>!SCN,d+1,'finisher ends'))continue;rec(LBL+' PZ cleared',!PZ,{})}
  if(o===B){until(()=>mode==='win',6,'win');rec(LBL+' Count gone, win',mode==='win',state())}
  else{until(()=>cleared,2,'cleared');play(.3);rec(LBL+' boss dead, not hidden alive',o.dead&&!enemies.includes(o),state());
   rec(LBL+' hero inside the island, on its feet',P.x>=10&&P.x<=WW-10&&P.on,state())}
  res[m]=out1(o)}
 for(const m of ['play','skip'])if(res.off&&res[m]){const df=diff(res[m],res.off);rec(t+' '+w+' '+m+' = scenes off',!Object.keys(df).length,df)}
}
