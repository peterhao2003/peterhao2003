/* wire-shots: every sound of shots, area attacks, chests and dropped daggers fires once per event, with the right name */
(function(){
const out={steps:[],data:{}};const rec=(name,ok,info)=>out.steps.push({name,ok:!!ok,info:ok?undefined:info});
function finish(){out.errors=window.__errs;const p=document.createElement('pre');p.id='__t';p.textContent='B64['+btoa(unescape(encodeURIComponent(JSON.stringify(out))))+']';document.body.appendChild(p)}
try{
 window.__noCamp=1;const DT=1/120;
 let REC=[];sfx=function(n,o){REC.push([n,o&&o.x,o,ST.time])};
 const cnt=n=>REC.filter(r=>r[0]===n).length,names=()=>{const m={};REC.forEach(r=>m[r[0]]=(m[r[0]]||0)+1);return m},first=n=>REC.find(r=>r[0]===n)||[];
 const fresh=d=>{localStorage.clear();readSave(1);cleanSave();readRun(1);SAVE.dsel=d||0;DIFF=d||0;save();startPlay();cut=null};
 const keys=()=>{for(const k in D)D[k]=0;for(const k in K)K[k]=0};
 const def=(s,goal,t)=>({s,kind:'normal',goal:goal||'clear',th:t||'meadow',name:'Test',haz:'',chest:false,forge:false});
 const stage=(s,goal,d,t)=>{fresh(d);keys();setupStage(s,def(s,goal,t));cut=null;gs.ev=null;enemies=[];zones=[];eshots=[];chests=[];drops=[];knives=[];P.x=400;P.y=G;P.on=true;P.vy=0;P.hp=P.mh;P.st=P.ms;P.f=1};
 const foe=(t,x,ex)=>{const e=mk(t,x,FLY[t]?G-40:G,ex||{});enemies.push(e);return e};
 const run=(sec,each)=>{let t=0;while(t<sec){if(each&&each(t)===true)break;step(DT);t+=DT}return t};
 const mini=(t,d)=>{fresh(d);keys();const s=+Object.keys(MINI).find(k=>MINI[k]===t);setupStage(s);cut=null;return enemies.find(e=>e.mini)};
 const castle=d=>{fresh(d);keys();setupStage(NS,routeOpts(NS)[0]);cut=null;return B};
 const hold=()=>{P.mh=P.hp=1e5};   /* a hero who cannot die: the fight goes on and every hit on him still happens */
 const wep=w=>{SAVE.wf[w]=1;SAVE.wl=[w,0];stats();P.w=w;stats()};

 /* --- the hero's arrows: a hit on a foe is hurtFoe's sound (wire-attack); the floor is ours --- */
 stage(5);knives.push({x:P.x+200,y:G-30,vx:900,vy:0,a:0,d:5,ar:1,k:'K',hit:[],c:'#fff',tr:0});foe('zombie',P.x+300,{tm:99,hp:999,mh:999});REC=[];run(.6);
 rec('an arrow into a zombie: no arrow_hit from this section (hurtFoe has it)',!cnt('arrow_hit'),names());
 stage(5);knives.push({x:P.x+50,y:G-60,vx:300,vy:500,a:0,d:5,ar:1,k:'K',hit:[],c:'#fff',tr:0});REC=[];run(.6);
 rec('an arrow into the floor: one quiet arrow_hit there',cnt('arrow_hit')===1&&first('arrow_hit')[2].v<=.35&&first('arrow_hit')[1]>P.x,names());
 stage(5);for(let i=0;i<12;i++)knives.push({x:300+i*40,y:G-60-i*7,vx:0,vy:600,a:0,d:5,ar:1,k:'K',hit:[],c:'#fff',tr:0});REC=[];run(1);
 rec('a rain of 12 arrows into the floor within a second: arrow_hit at most 8 times',cnt('arrow_hit')>=1&&cnt('arrow_hit')<=8,names());
 stage(5);wep(3);REC=[];strike('L');run(2);rec('a light bow shot (two arrows, one angled down): only the one into the floor thuds, quietly',cnt('arrow_hit')===1&&first('arrow_hit')[2].v<=.35,names());

 /* --- crescents of the rapier: caught on the way back --- */
 stage(5);knives.push({x:P.x+20,y:P.y-38,vx:520,vy:0,a:0,d:10,k:'A',pierce:1,hit:[],tr:0,cres:1,boom:.5},{x:P.x+20,y:P.y-18,vx:520,vy:0,a:0,d:10,k:'A',pierce:1,hit:[],tr:0,cres:1,boom:.5});REC=[];run(2);
 rec('two crescents caught together: one crescent_catch',cnt('crescent_catch')===1&&!knives.length,{n:names(),k:knives.length});

 /* --- thrown daggers: drop, land, pick up --- */
 stage(5);wep(4);P.dg=2;REC=[];throwQ();run(2);
 rec('a dagger that misses lands once: one dagger_drop',cnt('dagger_drop')===1&&drops.length===1,{n:names(),d:drops.length});
 run(3);rec('a dagger lying on the ground stays silent',cnt('dagger_drop')===1,names());
 P.x=drops[0].x;REC=[];run(.2);rec('walking over it picks it up: one dagger_pickup',cnt('dagger_pickup')===1&&P.dg===2&&!drops.length,{n:names(),dg:P.dg});
 stage(5);wep(4);const z3=foe('zombie',P.x+150,{tm:99});z3.stuck=2;P.dg=0;REC=[];z3.dead=1;run(1.5);
 rec('two daggers falling together from a dead foe: one dagger_drop',cnt('dagger_drop')===1&&drops.length===2,{n:names(),d:drops.length});
 stage(5);wep(4);const th1=foe('rogue',P.x+150,{tm:99});th1.loot=1;th1.y=H+50;th1.dead=1;P.dg=1;REC=[];run(.1);
 rec('a thief that fell off gives the dagger back: one dagger_pickup',cnt('dagger_pickup')===1&&P.dg===2,names());

 /* --- foe shots --- */
 const shot=o=>{eshots.push(Object.assign({vx:0,vy:0,d:6,rot:0},o));return eshots[eshots.length-1]};
 stage(5);REC=[];shot({kind:'acid',x:650,y:G-60,vy:200,gy:900});run(1);
 rec('acid landing on the floor: one acid_splash, panned there',cnt('acid_splash')===1&&first('acid_splash')[1]>600,names());
 stage(5);REC=[];shot({kind:'acid',x:P.x+120,y:P.y-26,vx:-300});run(1);
 rec('acid hitting the hero: one acid_splash',cnt('acid_splash')===1&&P.hp<P.mh,{n:names(),hp:P.hp});
 stage(5);REC=[];shot({kind:'bolt',x:P.x+150,y:P.y-26,vx:-300});P.pcd=5;K.f=1;run(1,()=>{P.pcd=5});K.f=0;
 rec('a bolt on a raised guard: one bolt_fizzle (the clank is the hero section\'s)',cnt('bolt_fizzle')===1&&!cnt('hero_block')&&P.hp===P.mh,{n:names(),hp:P.hp});
 stage(5);REC=[];shot({kind:'arrow',x:P.x+150,y:P.y-26,vx:-430});P.pcd=5;K.f=1;run(1,()=>{P.pcd=5});K.f=0;
 rec('an arrow on a raised guard: nothing from this section',!REC.length,names());
 stage(5);REC=[];shot({kind:'arrow',x:P.x+150,y:P.y-26,vx:-430});run(1);
 rec('an archer arrow hitting the hero: one arrow_hit',cnt('arrow_hit')===1&&P.hp<P.mh,names());
 stage(5);REC=[];shot({kind:'bone',x:650,y:G-40,vy:200,gy:900});run(1);
 rec('a bone on the floor: one bone_clatter',cnt('bone_clatter')===1,names());
 stage(5);REC=[];shot({kind:'boulder',x:650,y:G-80,vy:300,gy:900,d:10});run(1);
 rec('a boulder landing: one boulder_land and no generic zone_burst',cnt('boulder_land')===1&&!cnt('zone_burst'),names());
 stage(5);REC=[];shot({kind:'drop',x:650,y:-30,vy:460,d:10,c:'#c58bff'});run(1.5);
 rec('a falling drop lands as one zone_burst',cnt('zone_burst')===1&&first('zone_burst')[1]===650,names());
 stage(5);REC=[];shot({kind:'arrow',x:650,y:G-100,vy:300});run(1);
 rec('a foe arrow into the floor: one quiet arrow_hit',cnt('arrow_hit')===1&&first('arrow_hit')[2].v<=.5,names());
 stage(5);REC=[];P.hurt=5;shot({kind:'lance',x:500,y:200,dl:.2,ox:0,oy:0,aim:0});shot({kind:'lance',x:520,y:200,dl:.4,ox:0,oy:0,aim:0});run(2);
 rec('two held lances: two lance_fly and two lance_strike',cnt('lance_fly')===2&&cnt('lance_strike')===2,names());
 stage(5);REC=[];P.hurt=5;for(let i=0;i<3;i++)shot({kind:'orb',x:500,y:200,dl:.3+i*.3,an:i});run(1.4);
 rec('three held orbs: three bolt_fly',cnt('bolt_fly')===3,names());
 stage(5);REC=[];shot({kind:'brand',x:P.x,y:G,fol:.3,fix:.5,fm:.5,r:40,d:10});run(1.5);
 rec('a Blood Brand: one tel_purple when it locks, then one zone_burst when it erupts',cnt('tel_purple')===1&&cnt('zone_burst')===1&&REC.findIndex(r=>r[0]==='tel_purple')<REC.findIndex(r=>r[0]==='zone_burst'),names());

 /* --- zones --- */
 stage(5);REC=[];mkZone(600,80,.5,5);run(1);
 rec('a warned zone going off: one zone_burst at its x',cnt('zone_burst')===1&&first('zone_burst')[1]===600,names());
 stage(5);REC=[];mkZone(600,80,.5,5);run(.3);rec('no sound while the warning fills',!REC.length,names());
 stage(5);REC=[];for(let i=0;i<6;i++)mkZone(100+i*100,50,.5,5);run(1);
 rec('six zones going off together: one zone_burst',cnt('zone_burst')===1,names());
 stage(5);REC=[];mkZone(600,40,.3,5);mkZone(600,WW,.6,5);run(1);
 const zs=REC.filter(r=>r[0]==='zone_burst').map(r=>r[2]);rec('a floor-wide zone sounds lower and louder than a small one',zs.length===2&&zs[1].p<zs[0].p&&zs[1].v>zs[0].v,zs);
 stage(5);REC=[];mkAir(600,60,.5,5);run(1);rec('an air burst: one air_burst, no zone_burst',cnt('air_burst')===1&&!cnt('zone_burst'),names());
 stage(5);REC=[];zones.push({tide:1,x:WW/2,r:WW,t:.4,m:.4,d:5,c:'#ff2828'});run(1);rec('a crimson tide: one zone_burst',cnt('zone_burst')===1,names());
 stage(5);REC=[];zones.push({bolt:1,x:600,r:44,t:.5,m:.5,d:5});run(1);rec('a lightning bolt: nothing from this section (thunder is the world\'s)',!REC.length,names());
 stage(5);REC=[];zones.push({x:600,r:110,t:0,m:1,d:5,c:'#ff2d55'});run(.5);rec('a zone made already going off (the Count\'s dive): silent here',!cnt('zone_burst'),names());
 stage(5);REC=[];zones.push({x:600,r:72,t:.4,m:.4,d:5,c:'#ff8a3a',sw6q:1});run(1);rec('a zone marked sw6q: silent here',!cnt('zone_burst'),names());

 /* --- chests --- */
 stage(5);REC=[];chests.push({x:600,y:G-30,vy:-320,open:0,item:'sh:std'});run(2);
 rec('a chest thrown up by a mini boss lands once: one chest_land',cnt('chest_land')===1,names());
 stage(5);REC=[];chests.push({x:600,y:G,vy:0,open:0,item:''});run(2);rec('a chest standing on the ground is silent',!cnt('chest_land'),names());
 stage(5);const ck=Object.keys(PK).find(k=>k!=='vamp'&&!SAVE.perks.includes(k));const ch={x:P.x,y:G,vy:0,open:.01,item:ck};chests.push(ch);REC=[];openChest(ch);
 rec('opening a chest: chest_open at once, item_get not yet',cnt('chest_open')===1&&!cnt('item_get'),names());run(.5);
 rec('the item comes out: one item_get',cnt('item_get')===1&&cnt('chest_open')===1&&SAVE.perks.includes(ck),names());
 stage(5);const ch2={x:P.x,y:G,vy:0,open:.01,item:''};chests.push(ch2);REC=[];openChest(ch2);run(.5);
 rec('a chest of skill points: chest_open, no item_get',cnt('chest_open')===1&&!cnt('item_get'),names());
 stage(5);const ch3={x:P.x,y:G,vy:0,open:0,item:'sh:std'};chests.push(ch3);REC=[];press('e');run(.6);rel('e');
 rec('pressing E at a chest in play: one chest_open, one item_get',cnt('chest_open')===1&&cnt('item_get')===1,names());
 /* the real chests: a mini boss's falls and lands once; so does a treasure goblin's */
 {const m=mini('warlord',0);REC=[];m.hp=1;hurtFoe(m,999,'X');run(3);rec('a mini boss beaten for real: its chest lands with one chest_land',chests.length===1&&chests[0].on&&cnt('chest_land')===1,{n:names(),ch:chests.length})}
 {stage(5);const tg=foe('tgob',P.x+200,{tm:99});REC=[];tg.hp=1;hurtFoe(tg,999,'X');run(3);rec('a treasure goblin caught: its chest lands with one chest_land',chests.length===1&&cnt('chest_land')===1,{n:names(),ch:chests.length})}


 /* --- real play: no name of this section fires more than 8 times a second --- */
 const MINE=['arrow_hit','crescent_catch','dagger_drop','dagger_pickup','acid_splash','bolt_fizzle','bone_clatter','boulder_land','lance_fly','lance_strike','bolt_fly','tel_purple','zone_burst','air_burst','chest_land','chest_open','item_get'];
 /* the most times a name fires inside any one second */
 const peak=n=>{const ts=REC.filter(r=>r[0]===n).map(r=>r[3]);let b=0;for(let i=0,j=0;i<ts.length;i++){while(ts[i]-ts[j]>=1)j++;b=Math.max(b,i-j+1)}return b};
 const rate=(lab,sec)=>{const m=names(),bad=MINE.filter(n=>peak(n)>8);out.data[lab]=MINE.filter(n=>m[n]).map(n=>n+':'+m[n]+'(peak '+peak(n)+')').join(' ');rec(lab+': no name of this section fires over 8 times in any second',!bad.length,{bad,m})};
 for(const t of ['archmage','golem','warlord','necro','duelist','champion']){mini(t,2);REC=[];run(12,()=>{hold()});rate('mini '+t,12)}
 castle(2);REC=[];run(20,()=>{hold();if(B&&B.hp<B.mh*.2)B.hp=B.mh});rate('Count',20);
 castle(2);B.ph=3;REC=[];run(15,()=>{hold();if(B&&B.hp<B.mh*.2)B.hp=B.mh});rate('Count phase 3',15);
 stage(9,'clear',2);for(const t of ['archer','spitter','shaman','skeleton','sniper','bomber'])foe(t,200+rnd()*800);REC=[];run(10,()=>{hold()});rate('shooters',10);
 stage(5,'clear',0);wep(3);for(let i=0;i<5;i++)foe('zombie',500+i*60,{hp:999,mh:999});let tk=0;REC=[];run(10,()=>{hold();if(tk++%30===0){P.lock=null;P.act='';strike(tk%60>30?'L':'H')}});rate('bow spam',10);out.data.bowKnives=tk;
 /* daggers thrown again and again, walking over them to pick them up */
 stage(5,'clear',0);wep(4);tk=0;REC=[];run(10,()=>{hold();tk++;if(tk%40===0&&P.dg>0)throwQ();if(tk%240===120&&drops.length)P.x=drops[0].x});rate('dagger play',10);
}catch(e){rec('threw',false,String(e&&e.stack||e))}
finish()})();
