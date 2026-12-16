/* wire-bosses (sw4): every sound of the mini bosses and Count Carmine fires once per event, with a world x, and never floods */
(function(){
const out={steps:[],data:{}};const rec=(name,ok,info)=>out.steps.push({name,ok:!!ok,info:ok?undefined:info});
function finish(){out.errors=window.__errs;const p=document.createElement('pre');p.id='__t';p.textContent='B64['+btoa(unescape(encodeURIComponent(JSON.stringify(out))))+']';document.body.appendChild(p)}
try{
 window.__noCamp=1;const DT=1/120;
 const fresh=d=>{localStorage.clear();readSave(1);cleanSave();readRun(1);SAVE.dsel=d||0;DIFF=d||0;save();startPlay();cut=null};
 const keys=()=>{for(const k in D)D[k]=0;for(const k in K)K[k]=0};
 const mini=(t,d)=>{fresh(d);keys();const s=+Object.keys(MINI).find(k=>MINI[k]===t);setupStage(s);cut=null;return enemies.find(e=>e.mini)};
 const castle=d=>{fresh(d);keys();setupStage(NS,routeOpts(NS)[0]);cut=null;return B};
 let SIM=0;const run=(sec,each)=>{let t=0;while(t<sec){if(each&&each(t)===true)break;step(DT);t+=DT;SIM+=DT}return t};
 /* the recorder: name, x, simulated time, options */
 let REC=[];sfx=function(n,o){REC.push([n,o&&o.x,SIM,o])};
 const cnt=n=>REC.filter(r=>r[0]===n).length,names=()=>{const m={};REC.forEach(r=>m[r[0]]=(m[r[0]]||0)+1);return m};
 const safe=()=>{P.hurt=1;P.hp=P.mh;P.st=P.ms};   /* the hero is untouchable so a move runs its whole course */
 const LIST=('hero_step hero_jump hero_jump_air hero_land hero_dash hero_dash_bat hero_hurt hero_death hero_heal hero_low_health hero_no_stamina hero_switch_weapon hero_block hero_parry hero_parry_miss hero_second_wind '+
  'boss_intro tel_blue tel_red tel_purple mini_roar mini_phase mini_down m_cleave m_slam m_charge m_leap m_floor m_upcut m_axe_throw m_hook m_bolt m_summon m_circle m_blink m_rain m_stars m_ray m_well m_smash m_boulder m_roll m_spikes m_flare m_pillar m_rockslide m_skulls m_cage m_combo m_dash m_fan m_vanish m_feint m_riposte m_bash m_beam m_whirl m_brand '+
  'c_thrust c_final_thrust c_cast c_teleport c_wave c_floor c_geyser c_bats c_dive c_grab c_blades c_waltz c_vortex c_swarm c_smash c_lance c_mirror c_stars c_chequer c_nova c_rain c_orbs c_tide c_brand c_fleche c_circle c_rise c_shield_up c_shield_break c_eclipse c_laugh c_death victory defeat').split(' ');
 const NEW=('m_wraiths m_shatter m_lunge m_ripcut m_ray_aim m_land m_crash m_axe_catch m_bone_wall c_dive_land c_smash_land c_vortex_burst c_drain c_cast_fly c_wave_slam '+
  'c_blades_throw c_swarm_sweep c_grab_lunge c_nova_ring c_rise_cut c_mirror_charge c_circle_walls c_fleche_lunge').split(' ');
 const ALL=[];const keep=()=>{ALL.push(...REC)};
 const TEL={w:'tel_blue',r:'tel_red',s:'tel_purple'};
 const MNAME={axe:'m_axe_throw',bolts:'m_bolt',circles:'m_circle',pillars:'m_pillar',rocks:'m_rockslide',ray:'m_ray_aim'};
 const noX=()=>REC.filter(r=>!/^hero_/.test(r[0])&&typeof r[1]!=='number').map(r=>r[0]);

 /* ---- 1. every move of every mini boss: one warning of its colour as the wind-up starts, one move sound as it goes off ---- */
 const bad=[];
 for(const t of Object.keys(MB)){for(const m of MB[t].mv){const id=m[0];
   const o=mini(t,0);o.ph=MB[t].ph;o.dph=o.ph;P.x=o.x-200;let used=0;pickMove=()=>used++?null:id;o.s='idle';o.tm=0;REC=[];safe();
   let left=0;run(6,()=>{safe();if(o.s!=='idle')left=1;else if(left)return true});keep();
   const n=names(),tel=TEL[MV[id].tel],nm=id==='riposte'?'':(MNAME[id]||'m_'+id);
   const expTel=id==='feint'?2:id==='ray'?2:1;
   if((n[tel]||0)!==expTel)bad.push(t+'.'+id+' '+tel+'='+(n[tel]||0));
   const expN=id==='beam'||id==='vanish'?2:1;
   if(nm&&(n[nm]||0)!==expN)bad.push(t+'.'+id+' '+nm+'='+(n[nm]||0));
   if(id==='feint'&&n.m_lunge!==1)bad.push(t+'.feint m_lunge='+n.m_lunge);
   if(id==='riposte'&&(n.m_riposte||n.m_ripcut||n.tel_blue))bad.push('riposte unanswered played '+JSON.stringify(n));
   const mv=REC.find(r=>r[0]===nm);if(nm&&mv&&!(mv[3]&&mv[3].k===t))bad.push(t+'.'+id+' no k');
   const xs=noX();if(xs.length)bad.push(t+'.'+id+' no x: '+xs);
   for(const k in n)if(n[k]>3)bad.push(t+'.'+id+' '+k+' x'+n[k])}}
 rec('each mini boss move: one warning of its colour at the wind-up, one move sound at go, all with x and the boss as k',!bad.length,bad.slice(0,20));

 /* ---- 2. the riposte answered: purple stance, m_riposte as he is struck, the blue wind-up of the answer, m_ripcut once ---- */
 {const o=mini('duelist',0);o.ph=2;o.dph=2;P.x=o.x-90;let used=0;pickMove=()=>used++?null:'riposte';o.s='idle';o.tm=0;REC=[];safe();
  let hit=0,left=0;run(5,()=>{safe();if(o.s==='wind'&&o.mv===MV.riposte&&!hit&&o.tm<.8){hit=1;o.hf=0;hurtFoe(o,4,'L')}if(o.s!=='idle')left=1;else if(left)return true});keep();
  const n=names();rec('a struck riposte stance: tel_purple, m_riposte, tel_blue, m_ripcut, once each',n.tel_purple===1&&n.m_riposte===1&&n.tel_blue===1&&n.m_ripcut===1,n)}
 /* the same move twice in a row (an interrupted wind-up started again): the warning plays again */
 {const o=mini('warlord',0);P.x=o.x-100;REC=[];safe();o.mv=MV.cleave;o.s='wind';o.tm=.7;o.tel='w';run(.2,safe);o.s='idle';o.tm=99;run(.1,safe);o.mv=MV.cleave;o.s='wind';o.tm=.7;o.tel='w';run(.2,safe);keep();
  rec('a wind-up started again with the same move: its warning again (2)',cnt('tel_blue')===2,names())}

 /* ---- 3. second moments inside moves ---- */
 const once=(t,id,setup,sec)=>{const o=mini(t,0);o.ph=MB[t].ph;o.dph=o.ph;P.x=o.x-200;if(setup)setup(o);let used=0;pickMove=()=>used++?null:id;o.s='idle';o.tm=0;REC=[];safe();run(sec||5,()=>{safe()});keep();return names()};
 let n=once('warlord','leap');rec('the leap: m_leap at the jump, m_land once at the landing',n.m_leap===1&&n.m_land===1,n);
 n=once('warlord','charge',o=>{o.x=260;P.x=60});rec('a charge into the end of the arena: m_charge, then m_crash once',n.m_charge===1&&n.m_crash===1,n);
 n=once('champion','beam');rec('the beam: two waves, m_beam twice',n.m_beam===2,n);
 n=once('duelist','vanish');rec('the vanish: m_vanish as he goes, again as he reappears behind you',n.m_vanish===2,n);
 n=once('warlord','axe',o=>{P.x=o.x-150},4);rec('the axe: thrown once, caught once',n.m_axe_throw===1&&n.m_axe_catch===1,n);
 n=once('archmage','ray',null,4);rec('the ray: red wind-up, m_ray_aim, red again when it holds still, m_ray once as it fires',n.tel_red===2&&n.m_ray_aim===1&&n.m_ray===1,n);
 n=once('golem','rocks',null,5);rec('the rockslide: m_rockslide once, no extra roll',n.m_rockslide===1&&!n.m_roll,n);
 n=once('necro','cage',null,4);rec('the bone cage: m_cage once, m_bone_wall once for the two walls',n.m_cage===1&&n.m_bone_wall===1,n);
 {const o=mini('warlord',0);const p=PL.find(p=>!p.dead&&p.w>60);
  if(p){P.x=p.x+p.w/2;P.y=p.y;P.on=true;P.vy=0;REC=[];o.ph=1;o.mv=MV.shatter;o.last='shatter';o.s='wind';o.tm=MV.shatter.wt;o.tel='r';MV.shatter.pre(o);
   run(1.2,()=>{P.hurt=1;P.hp=P.mh;if(!p.dead){P.x=p.x+p.w/2;P.y=p.y;P.on=true;P.vy=0}});keep();
   rec('the shatter: tel_red, then m_shatter once as the platform breaks',cnt('tel_red')===1&&cnt('m_shatter')===1&&!!p.dead,names())}
  else rec('the shatter: a platform to stand on',false,{pl:PL.length})}

 /* ---- 4. intro, phases and defeat of a mini boss ---- */
 {fresh(0);keys();const s=+Object.keys(MINI).find(k=>MINI[k]==='golem');setupStage(s);REC=[];endCut();keep();const r=REC.find(r=>r[0]==='mini_roar');
  rec('arriving on a mini boss island: mini_roar once, with x and k',cnt('mini_roar')===1&&typeof r[1]==='number'&&r[3].k==='golem',REC.map(r=>r[0]))}
 {const o=mini('champion',0);o.guard=0;REC=[];o.hp=o.mh*.6;hurtFoe(o,1,'X');const a=cnt('mini_phase');hurtFoe(o,1,'X');const b=cnt('mini_phase');o.s='idle';o.hp=o.mh*.3;hurtFoe(o,1,'X');keep();
  rec('mini_phase once per phase change (champion: 2), never on later hits',a===1&&b===1&&cnt('mini_phase')===2,{a,b,n:names()})}
 {const o=mini('necro',0);REC=[];o.s='idle';o.hp=1;hurtFoe(o,50,'X');run(.5);keep();rec('a mini boss defeated: mini_down once',cnt('mini_down')===1,names())}

 /* ---- 5. Count Carmine: every move from bossStart plays its c_ sound once, its warning, and its own second moments ---- */
 const CN={tp:'c_teleport',sky:'c_teleport',cheq:'c_chequer',duel:'c_circle'},
  CT={cast:'r',wave:'r',floor:'r',geyser:'r',tide:'r',smash:'r',lance:'r',mirror:'r',duel:'r',stars:'r',rise:'r',cheq:'r',nova:'r',swarm:'r',grab:'s',vortex:'s',brand:'s',blades:'w',fleche:'w'};
 const ids=new Set();for(const t of BW)if(t)Object.keys(t).forEach(k=>ids.add(k));['sky','rise','duel'].forEach(k=>ids.add(k));ids.delete('thrust');
 const cb=[],cdata={};
 for(const ph of [1,2,3])for(const id of ids){const b=castle(0);b.ph=ph;b.guard=0;b.s='idle';b.t=99;P.x=300;P.y=G;REC=[];safe();
   bossStart(id,P.x-b.x);let left=0;run(7,()=>{safe();if(B.s!=='idle')left=1;else if(left)return true});keep();
   const n=names(),nm=CN[id]||'c_'+id;cdata[ph+id]=n;
   const two=(a,w)=>{if((n[a]||0)!==w)cb.push(ph+'.'+id+' '+a+'='+(n[a]||0)+' want '+w)};
   if(id==='tp'||id==='sky'||id==='waltz'||id==='fleche'){if(!n[nm])cb.push(ph+'.'+id+' '+nm+' missing')}else two(nm,1);
   const tl=TEL[CT[id]];if(tl&&id!=='duel'&&(n[tl]||0)<1)cb.push(ph+'.'+id+' '+tl+'='+(n[tl]||0));
   if(id==='dive'){two('tel_red',1);two('c_dive_land',1)}
   if(id==='smash')two('c_smash_land',[0,1,3,5][ph]);
   if(id==='vortex')two('c_vortex_burst',1);
   if(id==='cast')two('c_cast_fly',1);
   if(id==='wave')two('c_wave_slam',1);
   if(id==='blades')two('c_blades_throw',2);
   if(id==='swarm')two('c_swarm_sweep',2);
   if(id==='grab')two('c_grab_lunge',1);
   if(id==='nova')two('c_nova_ring',2);
   if(id==='rise')two('c_rise_cut',1);
   if(id==='mirror')two('c_mirror_charge',ph>2?3:2);
   if(id==='duel'){two('c_circle_walls',1);if((n.c_thrust||0)+(n.c_final_thrust||0)!==3)cb.push(ph+'.duel thrusts '+JSON.stringify(n))}
   if(id==='fleche'){two('c_fleche',1);two('c_fleche_lunge',ph>2?2:1);two('c_teleport',ph>2?1:0);two('tel_blue',ph>2?2:1)}
   if(id==='waltz'&&!(n.c_waltz===1&&n.c_teleport===2&&(n.c_thrust||0)+(n.c_final_thrust||0)===3&&(n.tel_blue||0)+(n.tel_red||0)===3))cb.push(ph+'.waltz '+JSON.stringify(n));
   const xs=noX();if(xs.length)cb.push(ph+'.'+id+' no x: '+xs);
   for(const k in n)if(n[k]>6)cb.push(ph+'.'+id+' '+k+' x'+n[k])}
 rec('each of his moves in each phase: its c_ sound once at the start, its warning colour, its second moments counted right, all with x',!cb.length,cb.slice(0,20));
 out.data.count=Object.fromEntries(['1dive','2smash','3smash','3fleche','3waltz','3duel','2grab','1tp','3mirror'].map(k=>[k,cdata[k]]));
 /* the purple lunge that catches you drains you: c_drain once */
 {const b=castle(0);b.ph=2;b.guard=0;b.s='idle';b.t=99;P.x=b.x-60;P.y=G;P.hurt=0;P.hp=P.mh*5;P.mh*=5;REC=[];bossStart('grab',P.x-b.x);run(2,()=>{P.blk=0});keep();
  rec('the purple lunge lands: c_grab_lunge and c_drain once each',cnt('c_grab_lunge')===1&&cnt('c_drain')===1,names())}

 /* ---- 6. the thrust: a warning per wind-up and a thrust sound per strike; in the Eclipse the finisher is red and plays c_final_thrust ---- */
 for(const ph of [1,3]){const b=castle(0);b.ph=ph;b.guard=0;const bp=bossPick;bossPick=()=>'thrust';P.x=b.x-100;REC=[];safe();b.s='idle';b.t=0;
  let left=0;run(4,()=>{safe();P.x=B.x-100;if(B.s!=='idle')left=1;else if(left)return true});bossPick=bp;keep();
  const n=names(),w=(n.tel_blue||0)+(n.tel_red||0),s=(n.c_thrust||0)+(n.c_final_thrust||0);
  rec('phase '+ph+' thrusts: one warning and one thrust sound per thrust'+(ph===3?', the last one final (red)':''),w>=1&&w===s&&(ph<3||(n.c_final_thrust===1&&n.tel_red===1)),n)}

 /* ---- 7. intro, phases, the Blood Shield, laugh and death ---- */
 {fresh(0);keys();setupStage(NS,routeOpts(NS)[0]);REC=[];endCut();keep();rec('arriving at the castle: boss_intro once, with x',cnt('boss_intro')===1&&typeof REC.find(r=>r[0]==='boss_intro')[1]==='number',REC.map(r=>r[0]))}
 {const b=castle(0);REC=[];b.s='idle';b.hp=b.mh*.6;check();const up=cnt('c_shield_up');check();
  rec('phase 2: c_shield_up once',up===1&&cnt('c_shield_up')===1&&cnt('c_eclipse')===0,names());
  REC=[];B.s='idle';P.x=B.x-60;P.f=1;hurtFoe(B,30,'H');rec('a heavy blow breaks the Blood Shield: c_shield_break once',cnt('c_shield_break')===1&&B.guard===0,names());
  REC=[];B.s='idle';B.t=99;B.sb=.5;run(1,()=>{B.t=99;safe()});rec('the shield reforms: c_shield_up once more',cnt('c_shield_up')===1&&B.guard===1,names());
  const parry=fn=>{keys();P.st=P.ms;P.hurt=0;P.pcd=0;P.blk=0;P.y=G;P.on=true;P.vy=0;run(.05);fn();press('f');run(.08);rel('f');run(.02)};
  REC=[];B.guard=1;parry(()=>{B.s='wind';B.kind='thrust';B.t=.03;B.f=1;P.x=B.x+60;P.f=-1});rec('a parried thrust breaks the shield: c_shield_break once',cnt('c_shield_break')===1&&B.guard===0,names());
  REC=[];B.guard=1;parry(()=>{B.x=500;B.base=G-34;B.y=B.base;B.s='fl2';B.vx=-900;B.vy=0;B.fd=400;B.hitd=0;B.x0=B.x;B.y0=B.y;B.fn=1;P.x=B.x-70;P.f=1});
  rec('a parried Fleche breaks the shield: c_shield_break once',cnt('c_shield_break')===1&&B.guard===0,names());
  REC=[];B.s='idle';B.hp=B.mh*.3;check();check();rec('phase 3: c_eclipse once',cnt('c_eclipse')===1,names());
  REC=[];B.sw4l=0;B.s='idle';B.t=99;const hit=(d,pc,iv)=>{P.hurt=0;P.hp=P.mh;hurtP(d,pc,iv)};hit(10,.3);hit(10,.3);const l1=cnt('c_laugh');hit(0,touchPc(B),.4);hit(10);const l2=cnt('c_laugh');ST.time+=6.1;hit(10,.3);
  rec('c_laugh: once for a heavy hit, not again within 6 s, never for a touch or a light hit, again after 6 s',l1===1&&l2===1&&cnt('c_laugh')===2,{l1,l2,n:names(),mode});
  P.hp=P.mh;REC=[];B.hp=0;check();check();run(.5);keep();rec('his death: c_death once',cnt('c_death')===1,names())}
 {const o=mini('warlord',0);REC=[];P.hurt=0;P.hp=P.mh;hurtP(10,.25);rec('no laugh on a mini boss island',!cnt('c_laugh'),names())}

 /* ---- 8. 10 s of every fight with the bosses' own choices: no name more than 8 times in any second; every name is on the list or reported ---- */
 const flood=[],unk=new Set();
 const win=()=>{const by={};for(const r of REC){const k=r[0]+'@'+Math.floor(r[2]);by[k]=(by[k]||0)+1}for(const k in by)if(by[k]>8)flood.push(k+' x'+by[k])};
 for(const t of Object.keys(MB))for(const ph of [1,MB[t].ph]){const o=mini(t,1);o.ph=ph;REC=[];let i=0;run(10,s=>{safe();if(++i%240===0)P.x=clamp(o.x+(i%480?-150:150),40,WW-40)});keep();win()}
 for(const ph of [1,2,3]){const b=castle(1);b.ph=ph;b.guard=ph===2?1:0;b.s='idle';b.t=.5;REC=[];let i=0;run(10,()=>{safe();if(++i%300===0)P.x=clamp(B.x+(i%600?-120:120),40,WW-40)});keep();win()}
 ALL.forEach(r=>{if(!LIST.includes(r[0])&&!NEW.includes(r[0]))unk.add(r[0])});
 rec('10 s of each fight: no sound more than 8 times in a second',!flood.length,flood.slice(0,20));
 rec('every name played is on the list or among the reported new names',!unk.size,[...unk]);
 const used={};ALL.forEach(r=>used[r[0]]=(used[r[0]]||0)+1);out.data.used=used;
 out.data.boss_list_unused=LIST.filter(n=>/^(m_|c_|tel_|mini_|boss_)/.test(n)&&!used[n]);
 out.data.new_unused=NEW.filter(n=>!used[n]);
}catch(e){rec('threw',false,String(e&&e.stack||e))}
finish()})();
