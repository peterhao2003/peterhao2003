window.__SEC=1;
/* review of wire-attack: random fighting with a sound recorder; rates, silent events, doubles */
(function(){
const out={steps:[],data:{}};const rec=(name,ok,info)=>out.steps.push({name,ok:!!ok,info:ok?undefined:info});
function finish(){out.errors=window.__errs;const p=document.createElement('pre');p.id='__t';p.textContent='B64['+btoa(unescape(encodeURIComponent(JSON.stringify(out))))+']';document.body.appendChild(p)}
try{
 window.__noCamp=1;const DT=1/120;let CLK=0,TICK=0;const REC=[];let SC='';
 sfx=function(n,o){REC.push({n,t:CLK,k:TICK,x:o&&o.x,v:o&&o.v,p:o&&o.p,sc:SC})};
 const ALLOWED=new Set(('hero_step hero_jump hero_jump_air hero_land hero_dash hero_dash_bat hero_hurt hero_death hero_heal hero_low_health hero_no_stamina hero_switch_weapon hero_block hero_parry hero_parry_miss hero_second_wind swing_sword swing_sword_heavy swing_spear swing_spear_heavy swing_axe swing_axe_heavy bow_draw bow_shot bow_shot_heavy swing_dagger swing_dagger_heavy swing_rapier swing_rapier_heavy punch hit_light hit_heavy hit_crit hit_guard guard_break hit_elite_shield knife_throw dagger_throw dagger_stick dagger_pull orb_cast shield_bash shield_throw shield_bounce shield_catch arrow_hit skill_whirl skill_lunge skill_quake skill_arrow_rain skill_shadow_step skill_crescents skill_bat_swarm skill_ready air_smash sky_shot ui_deny ui_pick shield_return_hit sw2_zap sw2_parry_wave sw2_dagger_recall sw2_bat_burst sw2_sky_burst sw2_axe_ground').split(' '));
 /* wrap the section's functions to count events and see which sounds each call made */
 const EV=[];const wrap=(nm)=>{const f=window[nm];window[nm]=function(...a){const r0=REC.length,ctx={sb:P.sb,w:P.w,fst:P.fst,dg:P.dg,act:P.act,sk0:P.sk0,shOut:!!P.shOut,shcd:P.shcd,shk:shK()};const r=f.apply(this,a);ctx.sbA=P.sb;
   EV.push({f:nm,k:TICK,t:CLK,a:nm==='hurtFoe'?[a[0].t||'B',a[1],a[2]]:a.slice(0,1),r,ctx,snd:REC.slice(r0).map(e=>e.n),sc:SC,o:nm==='hurtFoe'?a[0]:null});return r}};
 ['hurtFoe','swingStart','strike','throwQ','throwShield','crescents','vortexBurst','smashLand','plungeLand','skyShot','skyBurst','quake','zap','pull','recall','blink'].forEach(wrap);
 const keys=()=>{for(const k in D)D[k]=0;for(const k in K)K[k]=0};
 const FOES=['zombie','goblin','slime','wolf','rogue','archer','skeleton','knight','soldier','wraith','brute','bat','harpy','spitter','shaman','bomber','totem','sniper'];
 let seed=12345;const R=()=>{seed=(seed*1103515245+12345)&0x7fffffff;return seed/0x7fffffff};
 const setup=(o)=>{localStorage.clear();readSave(1);cleanSave();readRun(1);SAVE.dsel=o.d;DIFF=o.d;SAVE.shs=o.sh?{[o.sh]:o.shl||3}:{};SAVE.she=o.sh||'';SAVE.race=o.race||'human';
  SAVE.wf=[1,1,1,1,1,1];save();startPlay();cut=null;
  if(o.mini){const s=+Object.keys(MINI).find(k=>MINI[k]===o.mini);setupStage(s)}else if(o.castle){setupStage(NS,routeOpts(NS)[0])}
  else setupStage(5,{s:5,kind:'normal',goal:'clear',th:'meadow',name:'Test',haz:'',chest:false,forge:false});
  cut=null;gs.ev=null;if(!o.mini&&!o.castle){enemies=[]}zones=[];eshots=[];chests=[];knives=[];keys();
  P.x=400;P.y=G;P.on=true;P.vy=0;P.f=1;P.w=o.w;stats();P.bo=Object.assign({},P.bo||{},o.bo||{});if(o.stm)P.stm=o.stm;if(o.crit)P.crit=o.crit;if(o.sheath)P.sheath=1;if(o.vamp!==undefined)P.vamp=o.vamp;
  P.hp=P.mh;P.st=P.ms;P.dg=o.dg===undefined?2:o.dg;P.cds=P.cds.map(()=>0)};
 const ACT=['e','e','e','r','r','q','g','g','x','w','c','v','f','a','d','e','r'];
 /* plays sec seconds of random fighting */
 const play=(o,sec)=>{SC=o.name;setup(o);let held={},next=0,t=0;
  while(t<sec){
   if(mode!=='play'){mode='play'}
   P.hp=P.mh;if(B&&B.hp<B.mh*.2)B.hp=B.mh*.9;
   if(!o.mini&&!o.castle&&enemies.filter(e=>!e.dead).length<(o.n||4)){const ty=o.foes?o.foes[Math.floor(R()*o.foes.length)]:FOES[Math.floor(R()*FOES.length)];
    const e=mk(ty,clamp(P.x+(R()<.5?-1:1)*(80+R()*260),40,WW-40),FLY[ty]?G-40:G,{});if(R()<.35)elite(e,1);enemies.push(e)}
   if(t>=next){const k=ACT[Math.floor(R()*ACT.length)];if(!K[k]){press(k);held[k]=t+(k==='g'&&R()<.5?1+R()*3:k==='a'||k==='d'?R()*1.2:.02+R()*.25)}next=t+.05+R()*.3}
   for(const k in held)if(t>=held[k]){rel(k);delete held[k]}
   step(DT);t+=DT;CLK+=DT;TICK++}
  for(const k in held)rel(k);keys()};
 const SCN=[];
 for(const d of [0,1,2,3]){
  SCN.push({name:'sword std d'+d,w:0,sh:'std',d,foes:null});
  SCN.push({name:'spear thr d'+d,w:1,sh:'thr',shl:5,d,stm:2,bo:{shock:1}});
  SCN.push({name:'axe d'+d,w:2,d,crit:.3});
  SCN.push({name:'bow d'+d,w:3,d,race:'sylph'});
  SCN.push({name:'daggers d'+d,w:4,d,sheath:d%2,race:'goblin'});
  SCN.push({name:'rapier vamp d'+d,w:5,d,race:'vampire',vamp:1});
  SCN.push({name:'rapier human d'+d,w:5,d,race:'wolfkin',vamp:0});
  SCN.push({name:'fists thr d'+d,w:4,dg:0,sh:'thr',d});
 }
 SCN.push({name:'mini warlord',w:0,d:1,mini:'warlord'},{name:'mini champion',w:2,d:2,mini:'champion'},{name:'mini golem',w:3,d:0,mini:'golem'},{name:'castle sword',w:0,d:1,castle:1},{name:'castle rapier vamp',w:5,d:2,castle:1,race:'vampire',vamp:1});
 SCN.push({name:'totems + daggers',w:4,d:1,foes:['totem','zombie','goblin','knight'],n:5},{name:'totems + spear',w:1,d:1,foes:['totem','zombie','soldier'],n:5});
 const SEC=+(window.__SEC||12);
 for(const o of SCN)play(o,SEC);
 out.data.simSeconds=Math.round(CLK);out.data.sounds=REC.length;
 /* totals and max per 1 s window */
 const tot={},win={};REC.forEach(e=>tot[e.n]=(tot[e.n]||0)+1);
 for(const n in tot){const ts=REC.filter(e=>e.n===n).map(e=>e.t);let j=0,m=0;for(let i=0;i<ts.length;i++){while(ts[i]-ts[j]>=1)j++;m=Math.max(m,i-j+1)}win[n]=m}
 out.data.total=tot;out.data.maxPerSec=win;
 rec('no name fires more than 8 times in any 1 s window',Object.values(win).every(v=>v<=8),Object.fromEntries(Object.entries(win).filter(([n,v])=>v>8)));
 rec('every name played is in the list or a reported sw2_ name',Object.keys(tot).every(n=>ALLOWED.has(n)),Object.keys(tot).filter(n=>!ALLOWED.has(n)));
 /* same name more than once in one tick */
 const byTick={};REC.forEach(e=>{const key=e.k+'|'+e.n;byTick[key]=(byTick[key]||0)+1});
 const dup={};for(const key in byTick)if(byTick[key]>1){const n=key.split('|')[1];dup[n]=(dup[n]||0)+1}
 out.data.sameNameSameTick=dup;
 /* hit names together in one tick */
 const HN=['hit_light','hit_heavy','hit_crit','arrow_hit','hit_guard','guard_break','hit_elite_shield','dagger_stick'];const combo={};
 const tk={};REC.forEach(e=>{if(HN.includes(e.n))(tk[e.k]=tk[e.k]||new Set()).add(e.n)});for(const k in tk)if(tk[k].size>1){const c=[...tk[k]].sort().join('+');combo[c]=(combo[c]||0)+1}
 out.data.hitCombosSameTick=combo;
 /* landed blows with no hit sound in the same tick */
 const HS=new Set(['hit_light','hit_heavy','hit_crit','arrow_hit','dagger_stick','guard_break','c_shield_break']);
 const sndTick={};REC.forEach(e=>{(sndTick[e.k]=sndTick[e.k]||[]).push(e.n)});
 const silentHits={};EV.filter(e=>e.f==='hurtFoe'&&e.r&&e.a[2]!=='X'&&e.a[2]!=='T').forEach(e=>{const s=sndTick[e.k]||[];if(!s.some(n=>HS.has(n))){const key=e.a[0]+'/'+e.a[2];silentHits[key]=(silentHits[key]||0)+1}});
 out.data.silentLandedHits=silentHits;
 const blocked={};EV.filter(e=>e.f==='hurtFoe'&&!e.r&&e.a[2]!=='X').forEach(e=>{const s=e.snd;const key=e.a[0]+'/'+e.a[2]+':'+(s.join(',')||'silent');blocked[key]=(blocked[key]||0)+1});
 out.data.refusedHits=blocked;
 /* per wrapped function: calls and calls that made no sound of their own */
 const fn={};EV.filter(e=>e.f!=='hurtFoe').forEach(e=>{const r=fn[e.f]=fn[e.f]||{calls:0,silent:0,ex:[]};r.calls++;if(!e.snd.length){r.silent++;if(r.ex.length<4)r.ex.push(Object.assign({sc:e.sc},e.ctx))}});
 out.data.fnCalls=fn;
 /* swings: one swing sound per swingStart */
 const SWN=n=>/^swing_|^bow_draw$|^punch$/.test(n);const sw=EV.filter(e=>e.f==='swingStart');const swBad=sw.filter(e=>e.snd.filter(SWN).length!==(e.ctx.sbA?0:1)&&!(P.sb&&0));
 out.data.swingStarts=sw.length;rec('one swing sound per swing start (none for a shield bash)',swBad.filter(e=>!(e.snd.filter(SWN).length===0&&e.ctx.w===6)).length===0,{n:swBad.length,ex:swBad.slice(0,4).map(e=>({snd:e.snd,ctx:e.ctx,sc:e.sc}))});
 /* skill_ready per scenario vs times G could be used */
 out.data.skillReady=REC.filter(e=>e.n==='skill_ready').length;out.data.gPresses=EV.length;
}catch(e){rec('threw',false,String(e&&e.stack||e))}
finish()})();
