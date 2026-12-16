/* rs: records every sfx call while a simple bot plays islands and boss fights with weapon 4 (6 = trident).
   sfx is replaced by a recorder (sim time, name, the recipe it resolves to, volume). Game events are watched each tick
   (hero hurt, foe hurt or killed, a foe winds up, shots launched, warned zones fire, shake / flash jumps, chests, text pops)
   so the analysis can find events with no sound near them. Output: pre __tab = JSON {log, ev, runs}. */
(function(){const out={steps:[],data:{}};const rec=(n,ok,info)=>out.steps.push({name:n,ok:!!ok,info:ok?undefined:info});
function finish(){out.errors=window.__errs;const p=document.createElement('pre');p.id='__t';p.textContent='B64['+btoa(unescape(encodeURIComponent(JSON.stringify(out))))+']';document.body.appendChild(p)}
try{
 window.__noCamp=1;const DT=1/120,WPN=4,LIST=[[0,0,25],[2,0,30],[2,1,30],[3,1,30],[5,0,30],[6,1,30],[7,0,30],[9,0,30],[10,1,30],[11,0,30],[13,0,30],[14,1,30],[16,0,30],[17,1,30],[19,0,30],[20,1,30],[4,0,60,1.5],[8,0,60,1.5],[12,0,60,1.5],[15,0,60,1.5],[18,0,60,1.5],[21,0,60,1.5],[22,0,90,1.5]];
 let bs=31;const br=()=>{bs=(bs*16807)%2147483647;return bs/2147483647};
 let TT=0,RUN='';const LOG=[],EV=[],RUNS=[];
 const rs=(n,o)=>{o=o||{};const vk=o.k?n+'_'+o.k:'',key=vk&&SFX[vk]?vk:n;
  LOG.push([+TT.toFixed(3),RUN,n,key===n?'':key,SFX[key]?'':'NO_RECIPE',o.v===undefined?1:+(+o.v).toFixed(2),typeof o.x==="number"?Math.round(o.x-P.x):null,mode,!!SCN,!!cut])};
 sfx=rs;
 const ev=(k,d)=>EV.push([+TT.toFixed(3),RUN,k,d||'']);
 const keys=()=>{for(const k in D)D[k]=0;for(const k in K)K[k]=0};
 const fresh=d=>{localStorage.clear();readSave(1);cleanSave();readRun(1);SAVE.dsel=d||0;DIFF=d||0;for(let i=0;i<7;i++)SAVE.wf[i]=1;SAVE.wl=[WPN,WPN===0?1:0];save();startPlay();cut=null};
 /* the bot: walks to the nearest foe, strikes, sometimes heavy / skill / throw / dash / shield / jump, blocks or parries what winds up near it */
 let gHold=0,fHold=0;
 function bot(){for(const k of ['a','d','w','e','r','q','c','x','f','s'])K[k]=0;if(gHold<=0)K.g=0;
  const tg=[...enemies.filter(o=>!o.dead&&o.hp>0),...(B&&B.hp>0&&B.s!=='dying'?[B]:[])];let t=null,bd=1e9;
  for(const o of tg){const dd=Math.abs(o.x-P.x)+Math.abs((o.y||G)-P.y)*.5;if(dd<bd){bd=dd;t=o}}
  const bow=P.w===3,reach=bow?240:55;
  if(!t){if(P.x<WW-40)press('d');return}
  const dx=t.x-P.x,ad=Math.abs(dx);
  if(bow&&ad<140)press(dx>0?'a':'d');else if(ad>reach)press(dx>0?'d':'a');else P.f=dx>0?1:-1;
  if((t.y<P.y-70&&br()<DT*3)||br()<DT*.5)press('w');
  if(ad<reach+30){if(br()<DT*5)press('e');if(br()<DT*.7)press('r');if(br()<DT*.25)press('q');if(br()<DT*.15)press('x')}
  if(gHold<=0&&br()<DT*.2){gHold=br()<.3?1.2:.1;press('g')}if(gHold>0){gHold-=DT;K.g=1}
  if(br()<DT*.2)press('c');
  const thr=enemies.some(o=>!o.dead&&o.s==='wind'&&Math.abs(o.x-P.x)<140)||(B&&B.s==='wind'&&Math.abs(B.x-P.x)<160)||eshots.some(a=>Math.abs(a.x-P.x)<90&&Math.abs((a.y||G)-P.y)<90);
  if(thr&&br()<DT*8){press('f');fHold=br()<.5?.4:.05}if(fHold>0){fHold-=DT;K.f=1}}
 /* one tick with the event watch */
 const seen=new WeakSet();
 function tick(){
  const hp=P.hp,fs=new Map();for(const o of enemies)fs.set(o,{hp:o.hp,dead:o.dead,s:o.s});const bh=B?B.hp:0,bs0=B?B.s:'';
  const ne=eshots.length,nz=zones.map(z=>z.done),np=pops.length,nc=chests.map(c=>c.open);shake=0;flash=0;
  bot();step(DT);TT+=DT;
  if(P.hp<hp-.01)ev('hero_hurt',(hp-P.hp).toFixed(1));
  for(const [o,s] of fs){if(!s.dead&&o.dead)ev('foe_dead',o.t);else if(o.hp<s.hp-.01)ev('foe_hurt',o.t);if(s.s!=='wind'&&o.s==='wind'&&!o.dead)ev('foe_wind',o.t+(o.mv?'.'+(o.last||''):''))}
  for(const o of enemies)if(!seen.has(o)){seen.add(o);if(TT>.05)ev('foe_new',o.t)}
  if(B){if(B.hp<bh-.01)ev('count_hurt','');if(B.s!==bs0)ev('count_state',bs0+'>'+B.s+(B.kind?':'+B.kind:''))}
  for(const a of eshots)if(!seen.has(a)){seen.add(a);ev('shot_new',a.kind||'?')}
  zones.forEach((z,i)=>{if(!seen.has(z)){seen.add(z);ev('zone_new',(z.bolt?'bolt':z.tide?'tide':z.air?'air':'g')+(z.t<=0?'0':''))}});
  for(const z of zones)if(z.done&&!z.rsd){z.rsd=1;ev('zone_fire',z.bolt?'bolt':z.tide?'tide':z.air?'air':'g')}
  if(shake>=6)ev('shake',Math.round(shake));if(flash>.2)ev('flash',flash.toFixed(2));
  for(let i=np;i<pops.length;i++)ev('pop',String(pops[i].t).slice(0,24));
  chests.forEach((c,i)=>{if(!seen.has(c)){seen.add(c);ev('chest_new','')}if(c.open&&!c.rso){c.rso=1;ev('chest_open','')}});
  if(P.hp<P.mh*.45)P.hp=P.mh;if(mode==='lose'){ev('LOSE','');mode='play';P.hp=P.mh}
 }
 function island(s,opt,sec,boost){RUN='s'+s+'.'+opt;fresh(0);keys();const ro=routeOpts(s),def=ro[Math.min(opt,ro.length-1)];setupStage(s,def);cut=null;P.w=WPN;stats();if(boost)P.mul*=boost;
  RUN+=':'+def.goal+(def.kind==='elite'?'E':'')+(def.haz?'/'+def.haz:'')+(def.mini?'/'+def.mini:'');
  const t0=TT;ev('run_start','');let clr=-1;while(TT-t0<sec){tick();if(mode!=='play'&&mode!=='lose')break;if(SCN)break;if((cleared||(B&&B.s==='dying'))&&clr<0)clr=TT;if(clr>0&&TT-clr>1.5)break}
  RUNS.push({run:RUN,secs:+(TT-t0).toFixed(1),cleared:cleared,left:enemies.filter(o=>!o.dead).length,boss:B?Math.round(B.hp)+'/'+B.ph:''});
  TT+=5}   /* a gap between runs so windows never join */
 for(const [s,opt,sec,boost] of LIST)island(s,opt,sec,boost);
 out.data.n=LOG.length;out.data.runs=RUNS;
 rec('recorded',LOG.length>0,{});
 const tb=document.createElement('pre');tb.id='__tab';tb.textContent=JSON.stringify({log:LOG,ev:EV,runs:RUNS});document.body.appendChild(tb);
}catch(e){rec('threw',false,String(e&&e.stack||e))}
finish()})();
