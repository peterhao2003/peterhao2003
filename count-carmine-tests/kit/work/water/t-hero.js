/* water: the hero's rules (surface, speed, armor, gravity, strokes, dash, air, drowning, the fish flag) */
(function(){
const out={steps:[],data:{}};const rec=(name,ok,info)=>out.steps.push({name,ok:!!ok,info:ok?undefined:info});
function finish(){out.errors=window.__errs;const p=document.createElement('pre');p.id='__t';p.textContent='B64['+btoa(unescape(encodeURIComponent(JSON.stringify(out))))+']';document.body.appendChild(p)}
try{
 window.__noCamp=1;const DT=1/120;
 const fresh=d=>{localStorage.clear();readSave(1);cleanSave();readRun(1);SAVE.dsel=d||0;DIFF=d||0;save();startPlay();cut=null};
 const keys=()=>{for(const k in D)D[k]=0;for(const k in K)K[k]=0};
 const def=(s,goal,fl)=>({s,kind:'normal',goal:goal||'clear',th:fl?'lagoon':'meadow',name:fl?'Sunken Lagoon':'Test',haz:fl?'flood':'',chest:false,forge:false});
 const stage=(s,goal,fl,x)=>{fresh(0);keys();setupStage(s,def(s,goal,fl));cut=null;gs.ev=null;enemies=[mk('zombie',-5000,G,{tm:1e9,s:'stagger'})];zones=[];eshots=[];chests=[];P.x=x||400;P.y=G;P.on=true;P.vy=0;P.hp=P.mh;P.st=P.ms;step(DT)};
 const run=(sec,each)=>{let t=0;while(t<sec){if(each&&each(t)===true)break;step(DT);t+=DT}return t};
 const near=(a,b,e)=>Math.abs(a-b)<=e;

 /* the surface */
 stage(5,'clear',false);rec('no water on a normal island: wtY() is null, wetP() false',wtY()===null&&!wetP()&&!wtIn(P),{y:wtY()});
 stage(5,'clear',true);rec('flooded island: the surface is at y 300 (70 above the ground)',wtY()===300&&wtLv===G-70,{y:wtY()});
 rec('a hero standing on the ground is fully under water (head too)',wtIn(P)&&wetP(),{y:P.y});
 const low=PL.filter(p=>p.y>=280).map(p=>p.y),high=PL.filter(p=>p.y<280).map(p=>p.y);
 rec('the low ledges (y 285-290) are dry: their tops are above the surface',low.length>0&&low.every(y=>y<wtY()-8),{low});
 P.x=PL.find(p=>p.y>=280).x+20;P.y=PL.find(p=>p.y>=280).y;P.on=true;rec('a hero standing on a low ledge is out of the water',!wtIn(P)&&!wetP(),{y:P.y});
 for(const gl of ['chase','climb','rest','mini','boss']){const c=CUR;CUR=Object.assign({},c,{goal:gl});const y=wtY();CUR=c;if(y!==null){rec('no water on a '+gl+' island even with the flood hazard',false,{gl});break}}
 rec('wtIn: a shot under the surface is in, one above is not',wtIn({x:400,y:330})&&!wtIn({x:400,y:280}),{});

 /* walking speed: 25% slower, a further 15% with any armor; the sea race 30% faster than on land */
 const walk=(fl,setup)=>{stage(5,'clear',fl,300);if(setup)setup();P.hp=P.mh;const x0=P.x;press('d');run(1);rel('d');return P.x-x0};
 const land0=walk(false),wat0=walk(true);
 rec('under water the hero walks 25% slower',near(wat0/land0,.75,.02),{land0,wat0,r:wat0/land0});
 const arm=()=>{SAVE.ar.helm=1;SAVE.aw=['helm'];stats()};
 const land1=walk(false,arm),wat1=walk(true,arm);
 rec('wearing any armor piece: 15% slower still under water (0.75 x 0.85)',near(wat1/land1,.75*.85,.02),{land1,wat1,r:wat1/land1});
 const fish=()=>{P.fish=true};
 const land2=walk(false,fish),wat2=walk(true,fish);
 rec('the sea race (P.fish) is 30% faster under water than on land',near(wat2/land2,1.3,.02),{land2,wat2,r:wat2/land2});
 const wat3=walk(true,()=>{arm();P.fish=true});
 rec('the sea race with armor: 1.3 x 0.85 of the land speed with that armor',near(wat3/land1,1.3*.85,.02),{wat3,land1});
 rec('the camp says so where it describes armor',armorDesc('helm').includes('Under water, wearing any armor piece makes you a further 15% slower.')&&armorDesc('legs').includes('15% slower'),{t:armorDesc('helm')});
 SAVE.race='vampire';stats();rec('the armor sentence is there for a vampire too',armorDesc('chest').includes('Under water, wearing any armor piece'),{t:armorDesc('chest')});SAVE.race='human';

 /* gravity, the slow fall, strokes */
 const fall=fl=>{stage(5,'clear',fl,600);P.y=wtLv+26;P.on=false;P.vy=0;let mx=0;const t=run(3,()=>{mx=Math.max(mx,P.vy);return P.on});return{t,mx}};
 const f0=fall(false),f1=fall(true);
 rec('under water a hero falls slowly (never faster than 150 a second): from the waterline (waist at the surface) to the floor takes nearly twice as long',f1.mx<=151&&f1.t>f0.t*1.8,{f0,f1});
 stage(5,'clear',true,600);P.y=wtLv+40;P.on=false;P.vy=0;step(DT);const g1=P.vy;step(DT);rec('gravity under water is weak: 420 a second squared instead of 1500',near((P.vy-g1)/DT,420,5),{a:(P.vy-g1)/DT});
 stage(5,'clear',true,600);P.y=G-6;P.on=false;P.vy=900;run(.4);rec('diving in fast, the water brakes the fall to 150 a second',P.vy<=160,{vy:P.vy});
 stage(5,'clear',true,600);let ups=0,tries=0,miny=G;for(let i=0;i<12;i++){if(!wtIn(P)||P.y<wtLv+60){P.y=G-12-i*3;P.vy=0;P.on=false}tries++;D.w=.15;step(DT);if(P.vy<-250)ups++;run(.12,()=>{miny=Math.min(miny,P.y)})}
 rec('W is a swim stroke that works again and again under water, in mid water too (12 strokes in a row)',ups===12&&tries===12,{ups});
 stage(5,'clear',true,600);miny=G;for(let i=0;i<6;i++){D.w=.15;step(DT);run(.3,()=>{miny=Math.min(miny,P.y)})}
 rec('strokes take the hero up out of the water',miny<wtLv,{miny});
 stage(5,'clear',true,600);D.w=.15;step(DT);rec('one stroke from the sea floor gives an upward push',P.vy<-250&&P.vy>-400,{vy:P.vy});
 stage(5,'clear',true,600);P.y=wtLv+40;P.on=false;P.vy=0;D.w=.15;step(DT);rec('a stroke near the surface leaps out like a jump (-560)',P.vy<-500,{vy:P.vy});
 stage(5,'clear',true,600);K.w=1;run(2.5);rec('holding W swims up and floats with the head out',!wetP()&&wtIn(P)&&Math.abs(P.y-(wtLv+40))<6,{y:P.y});
 const fy0=P.y;run(2);rec('and it keeps floating there while W is held',Math.abs(P.y-fy0)<3,{y:P.y,fy0});K.w=0;
 stage(5,'clear',true,600);P.y=wtLv+40;P.on=false;P.vy=0;K.s=1;const ts=run(2,()=>P.on);K.s=0;rec('holding S swims down quicker than sinking',ts<.6,{ts});

 /* dash */
 const dash=fl=>{stage(5,'clear',fl,300);P.f=1;const x0=P.x;D.c=.15;run(.4);return P.x-x0};
 const d0=dash(false),d1=dash(true);rec('a dash under water is 25% shorter',near(d1/d0,.75,.03),{d0,d1});

 /* air */
 stage(5,'clear',true,600);P.hp=P.mh;run(.05);rec('under water: 12 seconds of air',wtAirMax()===12&&P.wtAir>11.9,{a:P.wtAir});
 run(11.9);rec('after 11.95 s the hero is unhurt with a little air left',P.hp===P.mh&&P.wtAir>0&&P.wtAir<.1,{a:P.wtAir,hp:P.hp});
 run(.1);const h0=P.hp;run(1.0);const h1=P.hp;run(1.0);const h2=P.hp;
 rec('with no air the hero loses 8% of max health every second',near(h0-h1,P.mh*.08,.01)&&near(h1-h2,P.mh*.08,.01)&&P.hurt<=0,{h0,h1,h2,mh:P.mh,hurt:P.hurt});
 {const x0=P.x;let hv=0;run(1.05,()=>{hv=Math.max(hv,hurtV)});rec('each drowning hit shows the red screen flash',hv>0,{hv});rec('no knockback from drowning: the hero stays put',P.x===x0&&P.on,{x0,x:P.x})}
 /* swim up and float: back to full air in 2 s */
 P.y=wtLv+40;P.on=false;P.vy=0;K.w=1;run(1.5);const a15=P.wtAir;run(.55);K.w=0;
 rec('once the head is out, air refills in 2 seconds (not yet at 1.5 s, full at 2.05 s)',a15<12&&a15>8&&P.wtAir===12,{a15,a:P.wtAir});
 /* it can kill */
 stage(5,'clear',true,600);P.hp=P.mh;let t=run(40,()=>mode!=='play');rec('drowning can kill (about 12 s + 13 s at 8% a second)',mode==='lose'&&t>23&&t<27.5,{t,mode});
 /* Second Wind */
 stage(5,'clear',true,600);P.sw=.4;P.swUsed=0;let saved=0;t=run(40,()=>{if(P.swUsed&&!saved)saved=P.hp;return mode!=='play'});
 rec('Second Wind saves the hero once from drowning, then it goes on',saved>0&&mode==='lose'&&t>28,{saved,t,mode});
 /* the Warded Helm: untouchable for a moment, drowning waits */
 stage(5,'clear',true,600);SAVE.ar.helm=1;SAVE.aw=['helm'];stats();P.hp=P.mh;let ht=-1;t=run(40,()=>{if(P.hlUsed&&ht<0)ht=0;if(ht>=0)ht+=DT;return mode!=='play'});
 rec('the Warded Helm holds once and its moment is respected (death comes more than 2 s later)',P.hlUsed&&ht>2,{ht,t});
 SAVE.ar={};SAVE.aw=[];stats();
 /* after the island is cleared the air no longer runs out */
 stage(5,'clear',true,600);clearStage();P.wtAir=5;run(3);rec('on a cleared island the air refills even under water',P.wtAir===12&&P.hp===P.mh,{a:P.wtAir});

 /* the fish flag */
 stage(5,'clear',true,600);P.fish=true;run(30);rec('the sea race never runs out of air (wtAirMax is Infinity) and takes no harm',wtAirMax()===Infinity&&P.hp===P.mh&&mode==='play',{hp:P.hp,a:P.wtAir});
 const hit=(fl,fish)=>{stage(5,'clear',fl,400);if(fish)P.fish=true;P.crit=0;P.bz=0;const z=mk('zombie',460,G,{tm:99});enemies.push(z);const h=z.hp;hurtFoe(z,10,'L');return h-z.hp};
 const dl=hit(false,true),dw=hit(true,true),dn=hit(true,false);
 rec('the sea race deals 20% more damage in the water',near(dw/dl,1.2,.001)&&near(dn/dl,1,.001),{dl,dw,dn});
 out.data={land0,wat0,land1,wat1,land2,wat2,f0,f1,d0,d1};
}catch(e){rec('threw',false,String(e&&e.stack||e))}
finish()})();
