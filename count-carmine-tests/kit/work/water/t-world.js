/* water: routes, foes, shots, goals, chests, forge, exit, events, saves */
(function(){
const out={steps:[],data:{}};const rec=(name,ok,info)=>out.steps.push({name,ok:!!ok,info:ok?undefined:info});
function finish(){out.errors=window.__errs;const p=document.createElement('pre');p.id='__t';p.textContent='B64['+btoa(unescape(encodeURIComponent(JSON.stringify(out))))+']';document.body.appendChild(p)}
try{
 window.__noCamp=1;const DT=1/120;
 const fresh=d=>{localStorage.clear();readSave(1);cleanSave();readRun(1);SAVE.dsel=d||0;DIFF=d||0;save();startPlay();cut=null};
 const keys=()=>{for(const k in D)D[k]=0;for(const k in K)K[k]=0};
 const def=(s,goal,fl,ex)=>Object.assign({s,kind:'normal',goal:goal||'clear',th:fl?'lagoon':'meadow',name:fl?'Sunken Lagoon':'Test',haz:fl?'flood':'',chest:false,forge:false},ex||{});
 const bare=(s,goal,fl,x)=>{fresh(0);keys();setupStage(s,def(s,goal,fl));cut=null;gs.ev=null;enemies=[];zones=[];eshots=[];chests=[];const dm=mk('zombie',WW-40,G,{tm:1e9,s:'stagger'});enemies.push(dm);P.x=x||400;P.y=G;P.on=true;P.vy=0;P.hp=P.mh;P.st=P.ms;P.fish=true;step(DT)};
 const run=(sec,each)=>{let t=0;while(t<sec){if(each&&each(t)===true)break;step(DT);t+=DT}return t};
 /* beat every foe, again if an elite split or a reinforcement came, until the island is cleared */
 const wipe=()=>{for(let i=0;i<40&&!cleared;i++){enemies.forEach(e=>{if(!e.dead){e.hp=0;kill(e)}});run(.1)}};
 const near=(a,b,e)=>Math.abs(a-b)<=e;

 /* routes: how often, which goals, which slot */
 let opts=0,fl=0,bad=[],slot0=0,early=0,pairs=0;
 for(let n=0;n<400;n++){fresh(0);for(let s=1;s<NS+12;s++){const o=routeOpts(s);if(s===NS)continue;
  o.forEach((d,i)=>{if(s>=3)opts++;if(d.haz!=='flood')return;fl++;if(s<3)early++;if(i===0&&s<NS)slot0++;
   if(d.kind==='mini'||d.kind==='boss'||d.kind==='rest'||d.tall||!['clear','survive','totems','goblin'].includes(d.goal)||d.th!=='lagoon'||!TNAMES.lagoon.includes(d.name))bad.push(d)});
  if(o.filter(d=>d.haz==='flood').length>1)pairs++}}
 out.data.share=fl/opts;
 rec('flooded islands come up as about one route option in six from isle 4 on',fl/opts>.14&&fl/opts<.2,{share:fl/opts,fl,opts});
 rec('never before isle 4, never on a mini boss, castle, climb, chase or rest stop, always a lagoon with a lagoon name',early===0&&bad.length===0,{early,bad:bad.slice(0,3)});
 rec('never the story slot (the first option) before the castle, never both options',slot0===0&&pairs===0,{slot0,pairs});
 rec('the lagoon is not a random free theme',!FREE_TH.includes('lagoon')&&TH.lagoon&&HAZ.lagoon==='flood'&&!!HZN.flood,{});
 rec('the island card names the hazard',isleDesc(def(6,'clear',true)).includes('Hazard: the ground lies under water'),{t:isleDesc(def(6,'clear',true))});

 /* foes */
 const zwalk=fl=>{bare(7,'clear',fl,200);const z=mk('zombie',900,G,{tm:99});enemies.push(z);run(.05);const x0=z.x;run(1);return x0-z.x};
 const zl=zwalk(false),zw=zwalk(true);rec('a walker on the sea floor moves 20% slower',near(zw/zl,.8,.03),{zl,zw});
 const wwalk=fl=>{bare(7,'clear',fl,200);const z=mk('wolf',700,G,{tm:99});enemies.push(z);run(.05);const x0=z.x;run(.6);return x0-z.x};
 const wl=wwalk(false),ww=wwalk(true);rec('a wolf on the sea floor moves 20% slower',near(ww/wl,.8,.03),{wl,ww});
 bare(7,'clear',true,200);{const z=mk('zombie',900,G,{tm:99});enemies.push(z);const h=z.hp;run(30);rec('nothing drowns: a foe under water for 30 s keeps its health',z.hp===h&&!z.dead,{h,hp:z.hp})}
 /* flyers: above the surface unless attacking, and each lands a hit on a hero standing on the sea floor */
 for(const t of ['bat','harpy','wraith']){bare(9,'clear',true,300);const o=mk(t,900,120,{tm:.5});enemies.push(o);let maxY=-1e9,hitT=-1;const h0=P.hp;
  run(10,tt=>{P.x=300;P.y=G;P.on=true;P.vy=0;if(Math.abs(P.x-o.x)>=150)maxY=Math.max(maxY,o.y);if(P.hp<h0){hitT=tt;return true}});
  rec(t+': while far from the hero it stays above the surface',maxY<=wtLv,{maxY});
  rec(t+': it dips in to attack and can hit a hero on the sea floor',hitT>=0,{hitT,y:o.y,s:o.s});
  bare(9,'clear',true,300);const q=mk(t,900,G-30,{tm:99});enemies.push(q);run(1.5);rec(t+': one that finds itself under water, far from the hero, rises out',q.y<=wtLv,{y:q.y})}
 /* arrows and bolts */
 bare(7,'clear',true,200);P.hurt=99;
 eshots.push({kind:'arrow',x:600,y:340,vx:-430,vy:0,d:8,rot:0},{kind:'arrow',x:600,y:200,vx:-430,vy:0,d:8,rot:0},{kind:'bolt',x:600,y:330,vx:-300,vy:0,d:10,rot:0,c:'#ff7a3a'});
 run(.02);const sp=a=>Math.hypot(a.vx,a.vy);
 rec('an arrow under water flies 30% slower, one in the air does not',near(sp(eshots[0]),301,1)&&near(sp(eshots[1]),430,1)&&near(sp(eshots[2]),210,1),{s:eshots.map(sp)});
 eshots=[{kind:'arrow',x:600,y:250,vx:0,vy:300,d:8,rot:0}];run(.3);const s1=sp(eshots[0]);eshots[0].vy=-eshots[0].vy;run(.4);
 rec('an arrow slows as it enters the water and speeds up again as it leaves',near(s1,210,1)&&eshots[0]&&near(sp(eshots[0]),300,1),{s1,s2:eshots[0]&&sp(eshots[0])});
 /* a real archer on the floor */
 bare(7,'clear',true,200);P.hurt=99;{const a=mk('archer',520,G,{tm:.05});enemies.push(a);let v=0;run(3,()=>{const e=eshots.find(q=>q.kind==='arrow');if(e){run(.02);v=sp(e);return true}});rec('an archer standing in the water shoots slow arrows',near(v,301,2),{v})}

 /* goals, chests, forge, exit on a flooded island */
 const isle=(goal,ex)=>{fresh(0);keys();setupStage(8,def(8,goal,true,ex));cut=null;gs.ev=null;P.hp=P.mh;P.fish=true;step(DT)};
 isle('clear');rec('clear: foes spawn on a flooded island (walkers on the sea floor)',enemies.length>=3&&enemies.filter(e=>!FLY[e.t]&&e.t!=='sniper').every(e=>e.y===G),{n:enemies.length});
 wipe();rec('clear: beating every foe clears it',cleared&&exit,{cleared});
 P.x=WW-200;P.y=G;P.on=true;press('d');let t=run(4,()=>pending);rel('d');rec('the exit at the right edge works from the sea floor',pending,{t,x:P.x});
 isle('survive');rec('survive: walkers come from both edges onto the sea floor',WW===1000&&enemies.length>0,{n:enemies.length});gs.t=6;gs.wave=0;run(.1);
 const nw=enemies.filter(e=>!e.dead).length;run(6.5,()=>{P.hp=P.mh});rec('survive: the waves come and it ends when the time is up',cleared&&nw>0,{cleared,nw});
 isle('totems');const tt=enemies.filter(e=>e.t==='totem');rec('totems: three totems stand (on the floor and a ledge)',tt.length===3,{n:tt.length});
 tt.forEach(e=>{e.hp=0;kill(e)});run(.2);rec('totems: breaking them drops the ward',NTOT===0,{NTOT});
 wipe();rec('totems: then the island clears',cleared,{});
 isle('goblin');const gb=enemies.find(e=>e.t==='tgob');rec('goblin: the treasure goblin is there',!!gb,{});
 gb.hp=0;kill(gb);wipe();rec('goblin: catching it and the rest clears the island',cleared,{});
 isle('clear',{chest:true,forge:true});const ch=chests[0];rec('a chest stands on a flooded island',!!ch,{});
 if(ch){P.x=ch.x;P.y=ch.y;P.on=true;P.vy=0;D.e=.15;run(.1);rec('and it opens',ch.open>0,{y:ch.y})}
 wipe();P.x=gs.fx;P.y=G;P.on=true;P.vy=0;keys();D.e=.15;step(DT);rec('the forge works under water once the island is cleared',menuOpen&&typeof mtab!=='undefined'&&mtab==='forge',{menuOpen,fx:gs.fx});closeMenu();
 /* events may come on a flooded island, and work */
 let evs={};for(let n=0;n<200;n++){fresh(0);setupStage(8,def(8,'clear',true));if(gs.ev)evs[gs.ev.k]=1}
 rec('timed events also come on flooded islands',Object.keys(evs).length===3,{evs});
 fresh(0);setupStage(8,def(8,'clear',true));cut=null;P.fish=true;gs.ev={k:'ledges',t:.1,ph:0,on:0,dir:1,w:0,list:null};run(2);rec('the crumbling-ledges event works there',PL.some(p=>p.dead>0),{});

 /* saves: a flooded island survives save and continue; an old run without water loads unchanged */
 fresh(0);setupStage(8,def(8,'survive',true,{name:'Coral Steps'}));cut=null;arrived();writeRun();readRun(1);
 rec('the run checkpoint keeps the flooded island',RUN&&RUN.cur.haz==='flood'&&RUN.cur.th==='lagoon',{cur:RUN&&RUN.cur});
 resumeRun();cut=null;rec('continue: the island is flooded again, same name and goal',CUR.haz==='flood'&&CUR.th==='lagoon'&&CUR.name==='Coral Steps'&&CUR.goal==='survive'&&wtY()===wtLv,{CUR});
 fresh(0);setupStage(8,def(8,'clear',true,{name:'Tidewater Ruins'}));cut=null;wipe();readRun(1);
 rec('a cleared flooded island is saved',RUN&&RUN.st==='b'&&RUN.cur.haz==='flood',{st:RUN&&RUN.st});
 resumeRun();cut=null;run(1);rec('and continues as a cleared flooded island, the hero on the sea floor',cleared&&CUR.haz==='flood'&&wtIn(P)&&mode==='play',{cleared,y:P.y});
 const old={v:1,t:1,s:6,st:'a',tier:0,cur:{s:6,kind:'normal',goal:'clear',th:'storm',name:'Rainy Reach',haz:'lightning',chest:true,forge:false},p:{hp:80,sp:3,spf:0,w:0,sk:{vit:0,end:0,mig:0,swi:0,reg:0,kni:0},bo:{},en:{}},ST:{},co:0,fu:0};
 fresh(0);localStorage.setItem(rKey(1),JSON.stringify({rt:5,run:old}));readRun(1);resumeRun();cut=null;
 rec('an old run with no water loads unchanged',CUR.th==='storm'&&CUR.haz==='lightning'&&CUR.name==='Rainy Reach'&&wtY()===null,{CUR});
 out.data.speeds={zl,zw,wl,ww};
}catch(e){rec('threw',false,String(e&&e.stack||e))}
finish()})();
