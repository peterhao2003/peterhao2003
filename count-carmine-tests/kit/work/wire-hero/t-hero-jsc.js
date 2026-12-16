/* wire-hero: every hero body/defence event makes its sound, once per event */
(function(){
const out={steps:[],data:{}};const rec=(name,ok,info)=>out.steps.push({name,ok:!!ok,info:ok?undefined:info});
function finish(){__OUT=out;return;out.errors=window.__errs;const p=document.createElement('pre');p.id='__t';p.textContent='B64['+btoa(unescape(encodeURIComponent(JSON.stringify(out))))+']';document.body.appendChild(p)}
try{
 window.__noCamp=1;const DT=1/120;let ST0=0;
 let REC=[];sfx=function(n,o){REC.push([n,o&&o.x,ST0,o])};
 const cnt=n=>REC.filter(r=>r[0]===n).length,clr=()=>{REC=[]},names=()=>REC.map(r=>r[0]).join(',');
 const fresh=d=>{localStorage.clear();readSave(1);cleanSave();readRun(1);SAVE.dsel=d||0;DIFF=d||0;save();startPlay();cut=null};
 const keys=()=>{for(const k in D)D[k]=0;for(const k in K)K[k]=0};
 const def=(s,goal,t)=>({s,kind:'normal',goal:goal||'clear',th:t||'meadow',name:'Test',haz:'',chest:false,forge:false});
 /* unit checks run on flat ground (no platforms to land on by chance); the 10 s of play keeps them (keepPL) */
 const stage=(s,goal,d,t,keepPL)=>{fresh(d);keys();setupStage(s,def(s,goal,t));cut=null;gs.ev=null;enemies=[];zones=[];eshots=[];chests=[];if(!keepPL)PL=[];P.x=400;P.y=G;P.on=true;P.vy=0;P.hp=P.mh;P.st=P.ms};
 const foe=(t,x,ex)=>{const e=mk(t,x,FLY[t]?G-40:G,ex||{});enemies.push(e);return e};
 const run=(sec,each)=>{let t=0;while(t<sec){if(each&&each(t)===true)break;step(DT);t+=DT;ST0+=DT}return t};
 const settle=()=>{keys();P.hurt=0;P.pcd=0;P.blk=0;P.stun=0;P.st=P.ms;P.dash=0;P.dcd=0;P.y=G;P.vy=0;P.on=true;run(.3);clr()};

 /* jump, hold, land */
 stage(5);run(.3);clr();press('w');run(.08);rec('a jump makes exactly one hero_jump',cnt('hero_jump')===1,names());
 run(1.5);rec('holding the jump key does not repeat it',cnt('hero_jump')===1,names());
 rec('the landing makes one hero_land',cnt('hero_land')===1,names());
 const lv=REC.find(r=>r[0]==='hero_land');out.data.landJump=lv&&lv[3].v;rec('a jump landing on flat ground is mid-loud (0.4..0.75)',lv&&lv[3].v>.4&&lv[3].v<.75,{v:lv&&lv[3].v});rel('w');
 /* air jump */
 settle();press('w');run(.2);rel('w');press('w');run(.05);rel('w');
 rec('an air jump makes one hero_jump_air',cnt('hero_jump_air')===1&&cnt('hero_jump')===1,names());run(2);
 /* a high fall is louder than a jump's landing */
 settle();P.y=G-300;P.on=false;P.vy=0;run(1.5);const hl=REC.find(r=>r[0]==='hero_land');
 rec('a landing from higher is louder',hl&&hl[3].v>out.data.landJump,{high:hl&&hl[3].v,jump:out.data.landJump});
 /* small step off: no landing sound under 300 speed */
 settle();P.y=G-2;P.on=false;P.vy=0;run(.3);rec('dropping 2 px makes no landing sound',cnt('hero_land')===0,names());
 /* walking */
 settle();press('d');run(2);rel('d');const st2=cnt('hero_step');out.data.steps2s=st2;
 rec('walking 2 s: about 9 footsteps (one per footfall), never more than 8 a second',st2>=7&&st2<=10,{st2});
 rec('walking makes no other sound',REC.every(r=>r[0]==='hero_step'),names());
 settle();P.y=G-200;P.on=false;press('d');run(.4);rel('d');rec('moving in the air makes no footsteps',cnt('hero_step')===0,names());run(1);
 /* dash */
 settle();press('c');run(.5);rec('a dash makes one hero_dash',cnt('hero_dash')===1&&REC.length===1,names());rel('c');
 settle();P.vamp=1;press('c');run(.5);rel('c');rec('a vampire dash makes hero_dash_bat',cnt('hero_dash_bat')===1&&cnt('hero_dash')===0,names());P.vamp=0;
 settle();P.phantom=1;press('c');run(.5);rel('c');rec('a Phantom Cloak dash makes hero_dash_phantom',cnt('hero_dash_phantom')===1&&cnt('hero_dash')===0,names());P.phantom=0;
 /* no stamina */
 settle();P.st=0;P.sr=0;press('c');run(.6);rec('a dash pressed without stamina: one hero_no_stamina, and no dash',cnt('hero_no_stamina')===1&&cnt('hero_dash')===0,names());rel('c');keys();run(.1);
 clr();P.st=0;press('e');run(.6);rec('a light attack pressed without stamina: one hero_no_stamina',cnt('hero_no_stamina')===1,names());rel('e');keys();run(.1);
 clr();P.st=0;press('r');run(.6);rec('a heavy attack pressed without stamina: one hero_no_stamina',cnt('hero_no_stamina')===1,names());rel('r');keys();
 settle();P.sr=40;press('c');run(.5);rec('a dash with stamina makes no hero_no_stamina',cnt('hero_no_stamina')===0,names());rel('c');
 settle();press('e');run(.6);rel('e');rec('a light attack with stamina makes no hero_no_stamina',cnt('hero_no_stamina')===0,names());
 settle();P.dcd=.5;P.st=P.ms;press('c');run(.2);rec('a dash pressed during its cooldown (stamina full) makes no hero_no_stamina',cnt('hero_no_stamina')===0,names());keys();
 /* guard, parry, parry miss, block, guard break */
 const o=foe('goblin',P.x+40,{tm:99});o.f=-1;
 const tryHit=c=>{P.hurt=0;o.x=P.x+40;o.f=-1;return foeHit(o,5,c||5,80)};
 settle();press('f');run(.05);const r1=tryHit();rel('f');run(.05);
 rec('raising the guard makes one hero_guard_up, a parry one hero_parry',r1===2&&cnt('hero_guard_up')===1&&cnt('hero_parry')===1&&cnt('hero_parry_miss')===0,{r1,n:names()});
 settle();press('f');run(.6);rec('holding F past the window: one hero_parry_miss',cnt('hero_parry_miss')===1&&cnt('hero_guard_up')===1,names());
 const r2=tryHit(10);rec('a blocked blow makes one hero_block, no parry',r2===3&&cnt('hero_block')===1&&cnt('hero_parry')===0,{r2,n:names()});
 run(1);rec('holding the guard does not repeat any sound',cnt('hero_guard_up')===1&&cnt('hero_parry_miss')===1,names());
 P.st=3;const r3=tryHit(40);rec('a blow that breaks the guard makes guard_break, not hero_block',r3===3&&cnt('guard_break')===1&&cnt('hero_block')===1,{r3,n:names()});rel('f');
 settle();press('f');run(.05);rel('f');run(.3);rec('a quick tap of F: one hero_guard_up, one hero_parry_miss',cnt('hero_guard_up')===1&&cnt('hero_parry_miss')===1,names());
 /* a foe shot stopped by the guard, a sniper shot */
 settle();enemies=[];press('f');run(.5);clr();eshots.push({x:P.x+6,y:P.y-26,vx:-50,vy:0,d:10,kind:'arrow'});run(.05);
 rec('a foe shot stopped by the guard makes hero_block with its x',cnt('hero_block')===1&&typeof REC.find(r=>r[0]==='hero_block')[1]==='number',names());rel('f');
 /* hurt and touch */
 settle();P.hp=P.mh;hurtP(10);hurtP(10);rec('a hit makes one hero_hurt (the second, while untouchable, none)',cnt('hero_hurt')===1,names());
 const v10=REC[0][3].v;settle();hurtP(40);const v40=REC.find(r=>r[0]==='hero_hurt')[3].v;rec('a bigger hit is louder',v40>v10,{v10,v40});
 settle();P.hp=P.mh;const z=foe('zombie',P.x+4,{tm:99});z.ng=0;z.d=0;run(.05);
 rec('touching a foe makes one hero_hurt',cnt('hero_hurt')===1,names());enemies=[];
 /* goblin duck */
 settle();P.gob=1;let dk=0;for(let i=0;i<60;i++){P.hurt=0;if(ducks())dk++}P.gob=0;
 rec('each goblin duck makes one hero_duck',dk>0&&cnt('hero_duck')===dk,{dk,n:cnt('hero_duck')});
 /* heal */
 settle();P.hp=10;heal();rec('heal() makes one hero_heal',cnt('hero_heal')===1&&REC.length===1,names());
 /* low health heartbeat */
 settle();P.rg=0;P.hp=P.mh*.25;P.sw1hb=9;run(10);const hb=REC.filter(r=>r[0]==='hero_low_health').map(r=>+r[2].toFixed(2));
 rec('under 30%: a heartbeat at once, then at most every 4 s (3 in 10 s)',hb.length===3,{hb});
 settle();P.hp=P.mh*.5;P.sw1hb=9;run(5);rec('above 30%: no heartbeat',cnt('hero_low_health')===0,names());
 hurtP(P.mh*.3/(P.red*DMUL));rec('a hit that takes you under 30% sets off the heartbeat at once',(run(.05),cnt('hero_low_health')===1),{hp:P.hp/P.mh,n:names()});
 /* second wind, warded helm, death */
 settle();P.sw=.3;P.swUsed=0;P.hp=1;hurtP(50);rec('Second Wind: hero_second_wind, no death',cnt('hero_second_wind')===1&&cnt('hero_death')===0&&mode==='play',names());
 settle();P.sw=0;P.helm=1.5;P.hlUsed=0;P.hp=1;hurtP(50);rec('Warded Helm: hero_second_wind, no death',cnt('hero_second_wind')===1&&cnt('hero_death')===0&&mode==='play',names());
 settle();P.helm=0;P.hp=1;hurtP(50);rec('a killing blow: one hero_hurt and one hero_death',cnt('hero_death')===1&&cnt('hero_hurt')===1&&mode==='lose',{n:names(),mode});
 /* weapon switch, keys 1 and 2 */
 stage(5);SAVE.wf[1]=1;SAVE.wl=[0,1];stats();P.w=0;run(.1);clr();press('2');run(.1);rel('2');press('2');run(.1);rel('2');
 rec('key 2 switches once: one hero_switch_weapon; pressing it again (same weapon) is silent',cnt('hero_switch_weapon')===1&&P.w===1,{n:names(),w:P.w,cw:carried()});
 press('1');run(.1);rel('1');rec('key 1 switches back: a second hero_switch_weapon',cnt('hero_switch_weapon')===2&&P.w===0,{n:names(),w:P.w});
 /* 10 s of ordinary play: a few foes, running, jumping, dashing, guarding, attacking */
 stage(5,0,0,0,1);P.hurt=0;foe('goblin',P.x+200);foe('zombie',P.x-220);foe('slime',P.x+320);clr();ST0=0;
 const seq='dwcfedwcrfaewdfc';let lastK='';
 run(10,t=>{const i=Math.floor(t/.3)%seq.length,k=seq[i];if(k!==lastK){if(lastK)rel(lastK);press(k);lastK=k}if(P.hp<P.mh*.5)P.hp=P.mh});if(lastK)rel(lastK);
 const per={};REC.forEach(r=>{per[r[0]]=(per[r[0]]||0)+1});let worst=0,wn='';
 for(const n in per){for(let s=0;s<10;s+=.5){const c=REC.filter(r=>r[0]===n&&r[2]>=s&&r[2]<s+1).length;if(c>worst){worst=c;wn=n}}}
 out.data.play10=per;out.data.worstPerSecond=[wn,worst];
 rec('10 s of ordinary play: no name fires more than 8 times in any second',worst<=8,{per,worst,wn});
 rec('10 s of ordinary play: hero sounds were heard',(per.hero_step||0)>0&&(per.hero_jump||0)>0,{per});
}catch(e){rec('threw',false,String(e&&e.stack||e))}
finish()})();
