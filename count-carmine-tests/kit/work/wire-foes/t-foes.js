/* wire-foes: every ordinary foe event fires its sound, once per event, at the foe's x */
(function(){
const out={steps:[],data:{}};const rec=(name,ok,info)=>out.steps.push({name,ok:!!ok,info:ok?undefined:info});
function finish(){out.errors=window.__errs;const p=document.createElement('pre');p.id='__t';p.textContent='B64['+btoa(unescape(encodeURIComponent(JSON.stringify(out))))+']';document.body.appendChild(p)}
try{
 window.__noCamp=1;const DT=1/120;
 let REC=[];sfx=function(n,o){REC.push([n,o&&o.x,o&&o.v,o&&o.p,ST.time])};   /* ST.time moves in step(); T does not */
 const N=n=>REC.filter(r=>r[0]===n).length,clr=()=>{REC=[]},names=()=>{const c={};REC.forEach(r=>c[r[0]]=(c[r[0]]||0)+1);return c};
 const fresh=d=>{localStorage.clear();readSave(1);cleanSave();readRun(1);SAVE.dsel=d||0;DIFF=d||0;save();startPlay();cut=null};
 const keys=()=>{for(const k in D)D[k]=0;for(const k in K)K[k]=0};
 const def=(s,goal,t)=>({s,kind:'normal',goal:goal||'clear',th:t||'meadow',name:'Test',haz:'',chest:false,forge:false});
 const stage=(s,goal,d,t)=>{fresh(d);keys();setupStage(s,def(s,goal,t));cut=null;gs.ev=null;enemies=[];zones=[];eshots=[];chests=[];P.x=400;P.y=G;P.on=true;P.vy=0;P.hp=P.mh;P.st=P.ms;mode='play';clr()};
 const foe=(t,x,ex)=>{const e=mk(t,x,FLY[t]?G-40:G,ex||{});e.sw3n=1;enemies.push(e);return e};   /* sw3n: no first-seen sounds in the unit checks */
 const run=(sec,each)=>{let t=0;while(t<sec){if(each&&each(t)===true)break;step(DT);t+=DT}return t};
 const god=()=>{P.hp=P.mh;P.hurt=0;P.st=P.ms};   /* keep the hero alive and unhurt so foes keep attacking */
 const near=(n,x)=>REC.filter(r=>r[0]===n).every(r=>typeof r[1]==='number'&&Math.abs(r[1]-x)<220);
 const mini=t=>{fresh(0);keys();const s=+Object.keys(MINI).find(k=>MINI[k]===t);setupStage(s);cut=null;return enemies.find(e=>e.mini)};
 const T0=(name,fn)=>{try{fn()}catch(e){rec(name+' threw',false,String(e&&e.stack||e))}};

 /* 1) melee foes: one wind-up and one blow per attack */
 T0('melee',()=>{const ML={goblin:['foe_windup','goblin_attack'],zombie:['zombie_groan','knight_swing'],rogue:['foe_windup','knight_swing'],skeleton:['foe_windup','knight_swing'],knight:['foe_windup','knight_swing'],soldier:['foe_windup','knight_swing'],brute:['foe_windup','brute_swing']};
 for(const t in ML){stage(5,'clear');const o=foe(t,P.x+40,{tm:.2});let winds=0,strikes=0,ps=o.s;
  run(6,()=>{god();if(o.s==='wind'&&ps!=='wind')winds++;if(ps==='wind'&&o.s!=='wind')strikes++;ps=o.s});
  const [wn,bn]=ML[t];
  rec(t+': one '+wn+' per wind-up and one '+bn+' per blow',winds>=2&&N(wn)===winds&&N(bn)===strikes&&strikes>=2,{winds,strikes,rec:names()});
  rec(t+': its sounds carry the foe x',near(bn,o.x)&&near(wn,o.x),REC.slice(0,4))}
 {stage(5,'clear');foe('brute',P.x+40,{tm:.1});run(1.5,god);const w=REC.find(r=>r[0]==='foe_windup');stage(5,'clear');foe('goblin',P.x+40,{tm:.1});run(1,god);const g=REC.find(r=>r[0]==='foe_windup');
  rec('a brute winds up lower and louder than a goblin',w&&g&&w[3]<g[3]&&w[2]>g[2],{w,g})}});

 /* 2) parrying a knight drops its guard (guard_break), and its guard comes back up (sw3_guard_up) */
 T0('guard',()=>{stage(5,'clear');const o=foe('knight',P.x+40,{tm:.1});let pr=0,par=0;run(3,()=>{god();if(o.s==='wind'&&o.tm<.05&&!pr){pr=1;keys();press('f')}if(o.s==='stagger'){par=1;return true}});keys();
  rec('knight: a parry drops its guard with one guard_break',par&&o.guard===0&&N('guard_break')===1,{par,g:o.guard,rec:names()});
  clr();o.gt=.05;o.s='stagger';o.tm=9;run(.2);rec('knight: one sw3_guard_up when its guard comes back',o.guard===1&&N('sw3_guard_up')===1,names());
  clr();o.gt=.05;run(.2);rec('no sw3_guard_up when the guard was already up',N('sw3_guard_up')===0,names())});

 /* 3) skeleton throw */
 T0('skeleton',()=>{stage(5,'clear');const o=foe('skeleton',P.x+300,{tm:.1});let th=0,ps=o.s;run(5,()=>{god();o.x=P.x+300;if(o.s==='throw'&&ps!=='throw')th++;ps=o.s});
  rec('skeleton: one wind-up and one sw3_bone_throw per throw',th>=1&&N('sw3_bone_throw')===th&&N('foe_windup')===th,{th,rec:names()})});

 /* 4) slimes hop with a sound; a far slime is silent; a slime slamming into you squelches */
 T0('slime',()=>{stage(5,'clear');const s1=foe('slime',P.x+250),s2=foe('slime',1560);let hops=0,hf=0,v1=0,v2=0;
  run(5,()=>{god();if(s1.vy===-340&&v1!==-340)hops++;if(s2.vy===-340&&v2!==-340)hf++;v1=s1.vy;v2=s2.vy;s1.x=P.x+250;s2.x=1560});
  const nr=REC.filter(r=>r[0]==='slime_hop');
  rec('slime: one slime_hop per hop of a near slime, none from a slime 1100+ px away',hops>=2&&hf>=2&&nr.length===hops&&nr.every(r=>Math.abs(r[1]-s1.x)<300),{hops,hf,n:nr.length});
  stage(5,'clear');const s3=foe('slime',P.x+10);s3.tm=99;let hit=0;run(.5,()=>{if(P.hurt>0&&!hit)hit=1});
  rec('slime: one squelch (slime_hop, low) when it slams into you',hit&&N('slime_hop')===1&&REC[0][3]<1,{hit,rec:REC})});

 /* 5) wolf: a growl on the crouch, a leap sound on the leap */
 T0('wolf',()=>{stage(5,'clear');const o=foe('wolf',P.x+180,{tm:.1});let cr=0,lp=0,ps=o.s;run(6,()=>{god();if(o.s==='crouch'&&ps!=='crouch')cr++;if(o.s==='leap'&&ps!=='leap')lp++;ps=o.s});
  rec('wolf: one wolf_growl per crouch and one wolf_leap per leap',cr>=2&&lp>=2&&N('wolf_growl')===cr&&N('wolf_leap')===lp,{cr,lp,rec:names()})});

 /* 6) bat: one screech on its dive, a little pop when it bites */
 T0('bat',()=>{stage(5,'clear');const o=foe('bat',P.x+400);o.y=G-120;run(6,()=>{P.hurt=0;P.hp=P.mh;return o.dead});
  rec('bat: one bat_screech as it dives, one foe_die pop when it bites',o.dead&&N('bat_screech')===1&&N('foe_die')===1,names());
  stage(5,'clear');const b=foe('bat',P.x+400);b.y=G-30;let back=0;run(3,()=>{P.hurt=9;if(Math.abs(b.x-P.x)<120){b.x=P.x+420;back++}});
  rec('bat: screeches again only after it was driven far away',back>=2&&N('bat_screech')===back+1,{back,rec:names()});
  clr();b.x=P.x+150;b.y=P.y-26;let hold=0;run(2,()=>{P.hurt=9;b.x=P.x+150+30*Math.sin(hold++/20)});rec('bat: hovering near you does not repeat the screech',N('bat_screech')===1,names())});

 /* 7) archer, spitter, shaman: a wind-up and a shot */
 T0('ranged',()=>{for(const [t,wn,sn] of [['archer','bow_draw','archer_shot'],['spitter','foe_windup','spitter_spit'],['shaman','shaman_cast','bolt_fly']]){
  stage(5,'clear');const o=foe(t,P.x+260,{tm:.1});let w=0,s=0,ps=o.s,gz=0;
  run(9,()=>{god();P.y=G-120;P.vy=0;P.on=true;o.x=P.x+260;if(o.s==='wind'&&ps!=='wind'){w++;if(o.gz)gz++}if(ps==='wind'&&o.s!=='wind')s++;ps=o.s});P.y=G;
  rec(t+': one '+wn+' per wind-up and one '+sn+' per shot',w>=2&&s>=2&&N(wn)===w&&N(sn)===s-gz,{w,s,gz,rec:names()})}
 {stage(5,'clear');const o=foe('shaman',P.x+260,{tm:.1});let w=0,ps=o.s,gz=0;run(8,()=>{god();o.x=P.x+260;if(o.s==='wind'&&ps!=='wind'){w++;if(o.gz)gz++}ps=o.s});
  rec('shaman: a ground-circle cast makes shaman_cast but no bolt_fly',gz>=1&&N('shaman_cast')===w&&N('bolt_fly')===w-gz,{w,gz,rec:names()})}});

 /* 8) sniper: aim, lock, shot; the parried arrow is deflected */
 T0('sniper',()=>{stage(9,'clear');const o=foe('sniper',P.x+300);o.tm=.2;let sh=0,aims=0,ps=o.s;
  run(7,()=>{god();cam=clamp(P.x-W/2,0,WW-W);if(o.s==='wind'&&ps!=='wind')aims++;if(ps==='wind'&&o.s!=='wind')sh++;ps=o.s});
  rec('sniper: one sniper_aim, one sw3_sniper_lock and one sniper_shot per shot',sh>=2&&N('sniper_aim')===aims&&N('sw3_sniper_lock')>=sh&&N('sw3_sniper_lock')<=aims&&N('sniper_shot')===sh,{sh,aims,rec:names()});
  stage(9,'clear');const s2=foe('sniper',P.x+300);s2.tm=.1;let dfl=0,pr=0;
  run(4,()=>{P.hurt=0;P.hp=P.mh;cam=clamp(P.x-W/2,0,WW-W);const a=eshots.find(a=>a.kind==='snipe');if(a&&Math.hypot(a.x-P.x,a.y-(P.y-26))<60&&!pr){pr=1;keys();press('f')}if(knives.some(k=>k.dfl))dfl=1;return s2.dead});keys();
  rec('sniper: a parried arrow makes one arrow_deflect, and the sniper dies with foe_die',dfl&&s2.dead&&N('arrow_deflect')===1&&N('foe_die')===1,{dfl,dead:s2.dead,rec:names()})});

 /* 9) harpy: wind-up, swoop */
 T0('harpy',()=>{stage(5,'clear');const o=foe('harpy',P.x+170);o.y=G-150;o.tm=.1;let w=0,sw=0,ps=o.s;run(8,()=>{god();if(o.s==='wind'&&ps!=='wind')w++;if(o.s==='swoop'&&ps!=='swoop')sw++;ps=o.s});
  rec('harpy: one foe_windup per wind-up and one harpy_swoop per swoop',w>=2&&N('foe_windup')===w&&N('harpy_swoop')===sw&&sw===w,{w,sw,rec:names()})});

 /* 10) wraith: turns solid to strike, strikes, phases out again */
 T0('wraith',()=>{stage(5,'clear');const o=foe('wraith',P.x+50);o.y=P.y-30;o.tm=.1;let w=0,back=0,ps=o.s;run(8,()=>{god();if(o.s==='wind'&&ps!=='wind')w++;if(o.s==='idle'&&(ps==='solid'||ps==='stagger'))back++;ps=o.s});
  rec('wraith: one wraith_strike per strike, wraith_phase on every phase in and out',w>=2&&N('wraith_strike')===w&&N('wraith_phase')===w+back,{w,back,rec:names()});
  stage(5,'clear');const q=foe('wraith',P.x+200);q.y=P.y-30;q.tm=9;run(.1);stun(q,.5);const a=N('wraith_phase');run(.8);
  rec('wraith: a stun knocks it out of phase (one sound) and it phases back after (one more)',a===1&&N('wraith_phase')===2,names());
  clr();q.s='solid';q.tm=9;q.phz=0;stun(q,.5);rec('wraith: a stun while solid is not a phase change',N('wraith_phase')===0,names())});

 /* 11) bomber: fuse, bang, no extra death cry */
 T0('bomber',()=>{stage(5,'clear');const o=foe('bomber',P.x+120);run(3,()=>{god();return o.dead});
  rec('bomber: one bomber_fuse, one bomber_boom, no foe_die when it blows itself up',o.dead&&N('bomber_fuse')===1&&N('bomber_boom')===1&&!N('foe_die'),names());
  stage(5,'clear');const b=foe('bomber',P.x+300);b.hp=1;hurtFoe(b,50,'L');rec('bomber killed by the hero: foe_die, no bang',b.dead&&N('foe_die')===1&&!N('bomber_boom'),names())});

 /* 12) deaths by type */
 T0('deaths',()=>{const DN={slime:'slime_die',goblin:'goblin_die',skeleton:'foe_die',archer:'foe_die',brute:'foe_die',harpy:'foe_die',wolf:'foe_die',knight:'foe_die'};
 for(const t in DN){stage(5,'clear');const o=foe(t,P.x+200);kill(o);rec(t+' dies with '+DN[t]+' only, at its x',N(DN[t])===1&&REC.length===1&&REC[0][1]===o.x,REC)}
 {stage(5,'clear');const o=foe('totem',P.x+200,{tm:99});kill(o);rec('a totem: no death cry from kill() (lootFrom has totem_break)',!N('foe_die'),REC)}
 {stage(5,'clear');const o=foe('tgob',P.x+200,{esc:30});kill(o);rec('treasure goblin caught: goblin_die and a tgob_jingle',N('goblin_die')===1&&N('tgob_jingle')===1,REC)}
 {stage(5,'clear');const b=foe('brute',P.x+200),a=foe('archer',P.x+260);kill(b);step(DT);kill(a);const pb=REC[0][3],vb=REC[0][2],pa=REC[1][3],va=REC[1][2];
  rec('a brute dies lower and louder than an archer',pb<pa&&vb>va,REC)}
 {stage(5,'clear');const g1=foe('goblin',P.x+200),g2=foe('goblin',P.x+220),g3=foe('goblin',P.x+240);kill(g1);kill(g2);kill(g3);rec('three goblins killed in one tick: one goblin_die',N('goblin_die')===1,names())}
 {stage(5,'clear');const z=foe('zombie',P.x+200,{tm:99});kill(z);const a=N('zombie_die');run(3,god);const g=N('zombie_groan');step(DT);kill(z);
  rec('zombie: collapses (zombie_die), rises (zombie_groan), dies (zombie_die)',a===1&&g>=1&&N('zombie_die')===2,names())}
 {const w=mini('warlord');run(.1);clr();kill(w);rec('a mini boss gets no foe death cry from kill()',!N('foe_die'),names())}});

 /* 13) elites */
 T0('elites',()=>{stage(5,'clear');['goblin','zombie','archer'].forEach((t,i)=>{const o=mk(t,600+i*100,G,{});elite(o,1);enemies.push(o)});run(.05);
  rec('three elites at the start of play: one elite_spawn',N('elite_spawn')===1,names());run(.3);rec('and only once',N('elite_spawn')===1,names());
  clr();const o=foe('goblin',P.x+200);elite(o,1);o.els=['split'];o.esh=0;kill(o);rec('a splitting elite: one sw3_elite_split and two children',N('sw3_elite_split')===1&&enemies.filter(e=>e.child).length===2,names());
  const c=enemies.find(e=>e.child);step(DT);clr();kill(c);rec('a split child dies higher and softer',REC[0]&&REC[0][3]>1.2&&REC[0][2]<.6,REC);
  clr();const b=foe('goblin',P.x+300);b.els=['boom'];kill(b);const f0=N('bomber_fuse'),b0=N('bomber_boom'),zq=zones.some(z=>z.sw6q);run(1,god);
  rec('an explosive elite: bomber_fuse at death, one bomber_boom when its circle goes off',f0===1&&b0===0&&zq&&N('bomber_boom')===1,{f0,b0,zq,rec:names()});
  clr();const e=foe('goblin',P.x+300);e.els=['boom'];kill(e);run(.2);zones=[];run(1);rec('no bang if the circle was cleared',N('bomber_boom')===0,names())});
 T0('elite islands',()=>{fresh(0);keys();let worst=0,isl=0,lone=0;for(let s=3;s<16;s++)for(const d of routeOpts(s)){if(['boss','mini','rest','chase','climb'].includes(d.goal))continue;clr();setupStage(s,Object.assign({},d,{kind:'elite'}));cut=null;mode='play';const ne=enemies.filter(e=>e.els).length;run(.3,god);isl++;if(ne)worst=Math.max(worst,N('elite_spawn'));else if(N('elite_spawn'))lone++}
  rec('arriving on an island with elites makes exactly one elite_spawn (none without)',isl>0&&worst===1&&!lone,{worst,isl,lone})});

 /* 14) waves */
 T0('waves',()=>{stage(5,'survive');edgeWave(3);rec('edgeWave(3): one foe_spawn',N('foe_spawn')===1&&REC.filter(r=>r[0]==='foe_spawn').every(r=>typeof r[1]==='number'),names());
  stage(12,'survive');enemies=[];let waves=0;const e0=edgeWave;edgeWave=function(n,c){waves++;return e0(n,c)};try{run(16,()=>{god();if(enemies.length>4)enemies.splice(0,enemies.length-2)})}finally{edgeWave=e0}
  rec('survive island: one foe_spawn per wave',waves>=2&&N('foe_spawn')===waves,{waves,rec:names()})});

 /* 15) treasure goblin */
 T0('tgob',()=>{fresh(0);keys();setupStage(5,def(5,'goblin'));cut=null;mode='play';clr();run(.2,god);rec('treasure goblin island: one tgob_jingle when play starts',N('tgob_jingle')===1,names());
  stage(5,'clear');const o=foe('tgob',60,{esc:30});o.on=true;o.cd=0;P.x=200;let v=0,pv=0;run(3,()=>{god();if(o.vy===-640&&pv!==-640)v++;pv=o.vy});
  rec('treasure goblin: one tgob_jingle per vault',v>=1&&N('tgob_jingle')===v,{v,rec:names()});
  clr();o.esc=.01;run(.1);rec('treasure goblin: one tgob_escape when it gets away',N('tgob_escape')===1&&o.dead,names())});

 /* 16) the thief */
 T0('thief',()=>{stage(5,'clear');SAVE.wf[4]=1;P.w=4;P.dg=2;const o=foe('rogue',P.x+40,{tm:.1});run(3,()=>{P.hp=P.mh;P.hurt=0;P.w=4;return o.loot>0});
  rec('rogue steals a dagger: one thief_steal',o.loot>0&&N('thief_steal')===1,{loot:o.loot,rec:names()});
  clr();o.x=60;P.x=200;o.on=true;o.cd=0;let v=0,pv=0;run(2,()=>{god();if(o.vy===-640&&pv!==-640)v++;pv=o.vy;return v>0&&o.on});
  rec('the thief vaults over you: one sw3_foe_vault per vault',v>=1&&N('sw3_foe_vault')===v,{v,rec:names()})});

 /* 17) goblin ducks */
 T0('duck',()=>{stage(5,'clear');const o=foe('goblin',P.x+60,{tm:99});let d=0;for(let i=0;i<60;i++){P.act='L';P.aid=(P.aid||0)+1;o.dcd=0;o.duck=0;step(DT);if(o.duck>0)d++}P.act='';
  rec('goblin: one sw3_goblin_duck per duck',d>=10&&N('sw3_goblin_duck')===d,{d,n:N('sw3_goblin_duck')})});

 /* 18) silent off the play screen */
 T0('lose',()=>{stage(5,'clear');['goblin','wolf','archer','slime','bat'].forEach((t,i)=>foe(t,P.x+60+i*40));mode='lose';run(5);rec('no foe sounds behind the defeat screen',REC.length===0,names());mode='play'});

 /* 19) rate: 10 s of ordinary fighting, no name more than 8 times in any 1 s */
 T0('rate',()=>{const rate=(lbl,list,s)=>{stage(s||12,'clear');list.forEach((t,i)=>foe(t,P.x-260+i*48));clr();run(10,t=>{god();if(Math.floor(t*4)%3===0)press('e');else rel('e')});rel('e');
   const by={};REC.forEach(r=>(by[r[0]]=by[r[0]]||[]).push(r[4]));let worst=['',0];for(const n in by){const ts=by[n];for(let i=0;i<ts.length;i++){let j=i;while(j<ts.length&&ts[j]-ts[i]<1)j++;if(j-i>worst[1])worst=[n,j-i]}}
   rec(lbl+': no foe sound more than 8 times in any second (worst '+worst[0]+' '+worst[1]+')',worst[1]<=8&&REC.length>10,{worst,rec:names()});out.data[lbl]=names()};
  rate('mixed fight',['goblin','zombie','slime','slime','wolf','archer','skeleton','bat','harpy','wraith','knight','spitter']);
  rate('slime swarm',['slime','slime','slime','slime','slime','slime','slime','slime','slime','slime']);
  rate('bats',['bat','bat','bat','bat','bat','bat','bat','bat'])});
}catch(e){rec('threw',false,String(e&&e.stack||e))}
finish()})();
