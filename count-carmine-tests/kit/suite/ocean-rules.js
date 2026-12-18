(function(){
const out={steps:[],data:{}};const rec=(name,ok,info)=>out.steps.push({name,ok:!!ok,info:ok?undefined:info});
function finish(){out.errors=window.__errs;const p=document.createElement('pre');p.id='__t';p.textContent='B64['+btoa(unescape(encodeURIComponent(JSON.stringify(out))))+']';document.body.appendChild(p)}
try{
 window.__noCamp=1;window.__oqOn=1;const DT=1/120;
 const fresh=(d,pre)=>{localStorage.clear();readSave(1);cleanSave();readRun(1);SAVE.dsel=d||0;DIFF=d||0;if(pre)pre();cleanSave();save();startPlay();cut=null};
 const keys=()=>{for(const k in D)D[k]=0;for(const k in K)K[k]=0};
 const def=(s,goal,t,haz)=>({s,kind:'normal',goal:goal||'clear',th:t||'meadow',name:'Test',haz:haz||'',chest:false,forge:false});
 const stage=(s,goal,d,t,pre,haz)=>{fresh(d,pre);keys();setupStage(s,def(s,goal,t,haz));cut=null;gs.ev=null;enemies=[];zones=[];eshots=[];chests=[];P.x=400;P.y=G;P.on=true;P.vy=0;P.hp=P.mh;P.st=P.ms};
 /* ocean level L on difficulty d (2 Hard, 3 God); quiet:1 keeps the boss from attacking */
 const ocean=(L,d,pre,quiet)=>{fresh(d===undefined?2:d,pre);keys();setupStage(OQ_AT-1,oqDef(L));cut=null;P.x=400;P.y=G;P.on=true;P.vy=0;P.hp=P.mh;P.st=P.ms;if(quiet&&gs.oqB)gs.oqB.st.cd=1e9;return gs.oqB};
 const run=(sec,each)=>{let t=0;while(t<sec){if(each&&each(t)===true)break;step(DT);t+=DT}return t};
 const near=(a,b,e)=>Math.abs(a-b)<=(e===undefined?.011:e);
 /* ---- every number of the ocean's rules, against the same hero on dry land and in a flooded lagoon ---- */
 const walk=()=>{P.x=300;const x0=P.x;press('d');run(1);rel('d');return P.x-x0};
 const dash=()=>{keys();P.x=300;P.dcd=0;P.st=P.ms;const x0=P.x;P.f=1;press('c');run(.6);rel('c');return P.x-x0};
 const swing=k=>{keys();P.st=P.ms;P.act='';press(k);let t=0,on=0;run(3,()=>{if(P.act){on=1;t+=DT}else if(on)return true});rel(k);return t};
 const land=pre=>stage(5,'clear',2,'meadow',pre),lag=pre=>{stage(5,'clear',2,'lagoon',pre,'flood');run(.3)},sea=pre=>{ocean(1,2,pre,1);run(.3)};
 const fish=()=>{SAVE.races=['fish'];SAVE.race='fish'},arm=()=>{const k=Object.keys(AR)[0];SAVE.ar[k]=1;SAVE.aw=[k]};
 land();const wl=walk(),dl=dash(),sl=swing('e'),hl=swing('r');
 lag();const wg=walk(),dg=dash(),sg=swing('e');
 sea();rec('the hero is in the ocean and in water at once',oqIn()&&wtIn(P)&&wetP(),{});
 const ws=walk(),ds=dash(),ss=swing('e'),hs=swing('r');
 out.data.walk={land:wl,lagoon:wg,sea:ws};out.data.dash={land:dl,lagoon:dg,sea:ds};out.data.swing={land:sl,lagoon:sg,sea:ss,hl,hs};
 rec('ocean: swimming is 40% slower than running',near(ws/wl,.6),{ws,wl});
 rec('lagoon: still 25% slower',near(wg/wl,.75),{wg,wl});
 rec('ocean: a light swing takes 1/0.85 as long',near(ss/sl,1/.85,.03),{ss,sl});
 rec('ocean: a heavy swing takes 1/0.85 as long',near(hs/hl,1/.85,.03),{hs,hl});
 rec('lagoon: swings as on land',near(sg/sl,1,.02),{sg,sl});
 rec('ocean: the dash is a short swim boost (0.45 speed x 1.4 time = 63% of a dash)',near(ds/dl,OQ_DASH*OQ_DASHT,.04)&&ds<dl*.7,{ds,dl});
 rec('lagoon: the dash is still 25% shorter',near(dg/dl,.75,.03),{dg,dl});
 /* armour: 15% more, as on flooded islands */
 land(arm);const wla=walk();sea(arm);const wsa=walk();lag(arm);const wga=walk();
 rec('ocean: any armour piece slows by a further 15%',near(wsa/wla,.6*.85),{wsa,wla});rec('lagoon with armour: unchanged',near(wga/wla,.75*.85),{wga,wla});
 /* the sea race: no slow-downs, +30% speed, +20% damage, no clock */
 land(fish);const wlf=walk(),slf=swing('e'),dlf=dash();sea(fish);const wsf=walk(),ssf=swing('e'),dsf=dash();
 rec('sea race: swims 30% faster than it runs',P.fish&&near(wsf/wlf,1.3),{wsf,wlf});
 rec('sea race: swings as fast as on land',near(ssf/slf,1,.02),{ssf,slf});
 rec('sea race: its swim boost is faster than the others\' but still slower than a dash',dsf<dlf&&dsf>ds&&near(dsf/dlf,OQ_DASHF*OQ_DASHT,.04),{dsf,dlf,ds});
 rec('sea race: no clock',gs.oqT===Infinity,{t:gs.oqT});
 {const o=gs.oqB.tg[0];P.crit=0;const h0=o.hp;hurtFoe(o,10,'L');const df=h0-o.hp;sea();P.crit=0;const o2=gs.oqB.tg[0],h1=o2.hp;hurtFoe(o2,10,'L');
  rec('sea race: 20% more damage in the ocean',near(df/(h1-o2.hp),1.2,.01),{df,d:h1-o2.hp})}
 rec('other races: the clock is 4:00 on level 1',gs.oqT>239&&gs.oqT<=240,{t:gs.oqT});
 /* bow and thrown shield: 40% less, only in the ocean */
 /* the four bow checks below need the reworked bow (its damage function bqD carries the ocean's 0.6); without it they are skipped */
 const BQ=typeof bqD==='function';out.data.bowRework=BQ;
 sea();if(BQ){rec('ocean: an arrow does 0.6 (bqD), a bow skill does 0.6 (bqSk), not 0.36',near(bqD(10),6,1e-9)&&near(bqSk(10),6,1e-9)&&near(oqWeak(),.6,1e-9),{a:bqD(10),b:bqSk(10)});bqNext=0}
 if(BQ){SAVE.wf[3]=1;SAVE.wl=[3];stats();P.w=3;keys();P.st=P.ms;P.x=300;P.f=1;gs.oqB.tg[0].inv=1;press('r');let k=null;run(1.2,()=>{k=k||knives.find(q=>q.ar)});rel('r');out.data.bow={w:P.w,act:P.act,n:P.bqN};rec('ocean: a heavy arrow in flight carries 0.6 of the bow\'s heavy damage',!!k&&near(k.d,WP[3].H.d*.6,.01),{d:k&&k.d,want:WP[3].H.d*.6})}
 land();if(BQ){rec('land: arrows as before',bqD(10)===10&&bqSk(10)===10,{});bqNext=0}
 lag();rec('lagoon: no ocean weakness',oqWeak()===1,{});if(BQ)rec('lagoon: arrows as before',bqD(10)===10,{});
 const thr=()=>{SAVE.shs.thr=2;SAVE.she='thr'};
 sea(thr);P.w=0;P.shcd=0;gs.oqB.tg[0].inv=1;throwShield();const sd=P.shOut&&P.shOut.d;land(thr);P.w=0;P.shcd=0;throwShield();const ld=P.shOut&&P.shOut.d;
 rec('ocean: the thrown shield does 0.6',sd>0&&near(sd/ld,.6,1e-6)&&ld===12+4*2,{sd,ld});
 lag(thr);P.w=0;P.shcd=0;throwShield();rec('lagoon: the thrown shield as before',P.shOut&&P.shOut.d===ld,{});
 /* no air attack: R while swimming is the ordinary heavy swing */
 sea();P.y=G-120;P.on=false;P.vy=0;P.acd=0;P.st=P.ms;keys();press('r');run(.05);rel('r');
 rec('ocean: R off the floor starts no air attack but the heavy swing',P.sk0===''&&P.act==='H'&&P.st<P.ms,{sk0:P.sk0,act:P.act});
 rec('ocean: dzAir() says no and takes no stamina',(()=>{P.act='';P.st=P.ms;const r=dzAir();return r===false&&P.st===P.ms&&!P.sk0})(),{});
 land();P.y=G-160;P.on=false;P.vy=0;P.acd=0;keys();press('r');run(.05);rel('r');rec('land: R in the air is still the Air Smash',P.sk0==='plunge',{sk0:P.sk0});
 lag();P.y=G-30;P.on=false;P.vy=0;P.acd=0;keys();press('r');run(.05);rel('r');rec('lagoon: R under water is still the Air Smash, as before',P.sk0==='plunge',{sk0:P.sk0});
 /* no double jump: the jump key is a swim stroke without end, up to the ceiling */
 sea();P.maxj=3;let flips=0,maxjc=0,strokes=0,miny=P.y;run(6,t=>{if(Math.floor(t/.35)!==Math.floor((t-DT)/.35)){rel('w');press('w')}if(P.flip>0)flips++;maxjc=Math.max(maxjc,P.jc);if(P.vy<-300)strokes++;miny=Math.min(miny,P.y)});rel('w');
 rec('ocean: W swims up again and again, never a double jump',flips===0&&maxjc<=1&&strokes>3,{flips,maxjc,strokes});
 rec('ocean: the hero cannot swim above the ceiling',near(miny,OQ_TOP,.5),{miny});
 keys();run(6);rec('ocean: left alone the hero sinks to the sea floor',P.on&&P.y===G,{y:P.y});
 /* nothing drowns the hero while the clock runs: no air bar, no damage */
 {const h=P.hp;gs.oqB.st.cd=1e9;run(30);rec('ocean: 30 s under water cost no health (the clock replaces air)',P.hp===h&&near(gs.oqT,240-42.3,1),{hp:P.hp,h,t:gs.oqT})}
 /* the trident's 25% in water */
 sea(()=>{SAVE.wf[6]=1;SAVE.wl=[6]});P.w=6;stats();rec('ocean: the trident gets its 25% in water',near(trMul('L'),1.25,1e-9)&&trWet(),{m:trMul('L')});
 rec('the hide key is free in the base and bound to H by default',sgKey('h')==='H'&&!!SGA.h&&alias.h==='h',{k:sgKey('h')});
 rec('an unknown sound name is silent and harmless',(()=>{try{sfx('oq_no_such_sound');return true}catch(e){return false}})(),{});
 out.data.oqErr=oqErr||undefined;rec('no error inside an oq hook',!oqErr,oqErr);
}catch(e){rec('threw',false,String(e&&e.stack||e))}
finish()})();
