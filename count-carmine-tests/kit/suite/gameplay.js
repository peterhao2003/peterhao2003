(function(){
const out={steps:[],data:{}};const rec=(name,ok,info)=>out.steps.push({name,ok:!!ok,info:ok?undefined:info});
function finish(){out.errors=window.__errs;const p=document.createElement('pre');p.id='__t';p.textContent='B64['+btoa(unescape(encodeURIComponent(JSON.stringify(out))))+']';document.body.appendChild(p)}
const near=(a,b,e)=>Math.abs(a-b)<=(e===undefined?.01:e);
try{
 window.__noCamp=1;const DT=1/120;
 const fresh=()=>{localStorage.clear();readSave(1);cleanSave();readRun(1);SAVE.dsel=0;DIFF=0;save();startPlay();cut=null};
 const ground=x=>{P.x=x;P.y=G;P.on=true;P.vy=0;P.jc=0;P.ivx=0};
 const safe=()=>{P.hp=P.mh;P.st=P.ms;P.stun=0};
 const keys=()=>{for(const k in D)D[k]=0;for(const k in K)K[k]=0};
 const def=(s,goal)=>({s,kind:'normal',goal:goal||'clear',th:'meadow',name:'Test',haz:'',chest:false,forge:false});
 const keep=()=>{const o=mk('totem',WW-40,G,{tm:99});o.hp=o.mh=1e9;enemies.push(o);return o};
 const stage=(s,goal,d)=>{fresh();keys();DIFF=d||0;SAVE.dsel=DIFF;setupStage(s,def(s,goal));cut=null;gs.ev=null;enemies=[];zones=[];eshots=[];chests=[];P.bo={};stats();safe();P.hurt=0;P.tgh=0;ground(400);P.f=1;keep()};
 const foe=(t,x,y,ex)=>{const e=mk(t,x,y===undefined?(FLY[t]?G-40:G):y,ex||{});e.tm=99;e.ng=0;enemies.push(e);return e};
 const run=(sec,each)=>{let t=0;while(t<sec){if(each)each(t);step(DT);t+=DT}};
 const castle=(d,ph)=>{fresh();keys();DIFF=d||0;SAVE.dsel=DIFF;setupStage(NS,routeOpts(NS)[0]);cut=null;enemies=[];zones=[];eshots=[];P.bo={};stats();safe();P.hurt=0;P.tgh=0;ground(300);P.f=1;B.s='idle';B.t=99;B.ph=ph||1;B.guard=0;B.x=650;B.y=G-34;B.base=G-34};
 const miniIsle=(s,d)=>{fresh();keys();DIFF=d||0;SAVE.dsel=DIFF;setupStage(s,routeOpts(s)[0]);cut=null;zones=[];eshots=[];P.bo={};stats();safe();P.hurt=0;P.tgh=0;ground(300);P.f=1;const m=enemies.find(e=>e.mini);m.s='idle';m.tm=99;m.ng=0;return m};
 /* a spy on every hit the hero takes: d = scaled damage, pc = share of health */
 const H0=hurtP;let log=[];window.hurtP=function(d,pc,iv){log.push({d,pc,iv,hp0:P.hp});return H0(d,pc,iv)};
 const touches=()=>log.filter(h=>h.d===0&&h.pc);

 /* ===== 1. difficulty ===== */
 const vals=[0,1,2,3].map(d=>{stage(7,'clear',d);return{hp:+HPMUL.toFixed(3),dm:+DMUL.toFixed(3),zombie:mk('zombie',0,G).hp}});
 out.data.difficulty=vals;
 rec('foe health x1.1, x2.76, x7.2, x13 (since 2.9.1: 10, 15, 20, 30 % more than x1, x2.4, x6, x10) and damage x1, x4, x10, x10 on Easy, Normal, Hard, God',vals.map(v=>v.hp).join()==='1.1,2.76,7.2,13'&&vals.map(v=>v.dm).join()==='1,4,10,10',vals);
 rec('a zombie has 46, 116, 302, 546 health (until 2.9.0: 42, 101, 252, 420)',vals.map(v=>v.zombie).join()==='46,116,302,546',vals.map(v=>v.zombie));
 rec('names Easy, Normal, Hard, God; Hard and God drop 40% less iron and wood',DIFN.join()==='Easy,Normal,Hard,God'&&DROPM.join()==='1,1,0.6,0.6',{DIFN,DROPM});
 const clk=[0,1,2,3].map(d=>{stage(6,'totems',d);return gs.tw0});
 rec('totem clock 23, 43, 96, 166 s (until 2.9.0: 22, 39, 82, 130)',clk.join()==='23,43,96,166',clk);
 fresh();SAVE.dsel=3;save();readSave(1);cleanSave();const kept=SAVE.dsel;startPlay();cut=null;
 rec('a save on God stays on God (cleaning and loading)',kept===3&&DIFF===3,{kept,DIFF});
 const rap=[1,2,3].map(d=>{castle(d,3);SAVE.wf={};B.hp=0;check();return !!SAVE.wf[5]});
 rec('the rapier drops on Hard and God, not on Normal',rap.join()==='false,true,true',rap);
 fresh();mode='title';TS.view='diff';renderTitle();const th=$('title').innerHTML;const nb=(th.match(/data-dgo="/g)||[]).length;
 rec('the difficulty panel offers four choices and names God',nb===4&&th.includes('God')&&th.includes('1, 2, 3 or 4'),{nb});
 titleAct({dgo:3});cut=null;
 rec('choosing God starts the run on God',mode==='play'&&DIFF===3&&SAVE.dsel===3,{mode,DIFF,dsel:SAVE.dsel});

 /* ===== 2. hits that take a share of health ===== */
 stage(7,'clear',0);P.mh=100;P.hp=100;P.red=1;P.pcr=1;P.hurt=0;hurtP(0,.1);const s1=100-P.hp;
 P.hp=100;P.hurt=0;P.red=.25;hurtP(0,.1);const s2=100-P.hp;
 P.hp=100;P.hurt=0;P.red=1;hurtP(30,.1);const s3=100-P.hp;
 stage(7,'clear',3);P.mh=100;P.hp=100;P.red=1;P.pcr=1;P.hurt=0;hurtP(0,.1);const s4=100-P.hp;
 P.hp=100;P.hurt=0;hurtP(3,.1);const s5=100-P.hp;   /* 3 x10 on God = 30 beats 10 */
 rec('a share is that share of max health, armor and difficulty do not change it',near(s1,10)&&near(s2,10)&&near(s4,10),{s1,s2,s4});
 rec('when the plain damage is bigger the plain damage counts',near(s3,30)&&near(s5,30),{s3,s5});
 stage(7,'clear',0);P.eq=['iron'];stats();safe();P.hurt=0;const mhI=P.mh;hurtP(0,.1);const s6=mhI-P.hp;
 rec('Iron Heart: +40 health and shares a quarter smaller (10% of 140 becomes 10.5)',mhI===140&&near(s6,10.5),{mhI,s6});
 P.hurt=0;P.hp=P.mh;hurtP(0,.1,.4);const iv=P.hurt;P.hurt=0;hurtP(5);const iv2=P.hurt;
 rec('untouchable 0.4 s after a touch, 0.7 s after other hits',near(iv,.4)&&near(iv2,.7),{iv,iv2});

 /* the Count: zones of his heaviest moves carry 20/25/30% */
 const zp={};for(const ph of [1,2,3]){castle(0,ph);for(const mv of ['floor','vortex','tide','smash']){zones=[];bossStart(mv,P.x-B.x);if(mv==='smash'){B.t=0;upB(DT)}if(mv==='vortex'){B.t=0;upB(DT)}const z=zones[zones.length-1];zp[mv+ph]=z?z.pc:'none'}}
 out.data.countZonePc=zp;
 rec('the Count: floor, vortex, bat tide and jump smash take at least 30% / 35% / 40% (1.4.0)',['floor','vortex','tide','smash'].every(m=>zp[m+1]===.3&&zp[m+2]===.35&&zp[m+3]===.4),zp);
 castle(0,2);zones=[];B.x=P.x;B.s='dive3';B.y=G-60;for(let i=0;i<60&&B.s==='dive3';i++)upB(DT);const dz=zones[zones.length-1];
 rec('the Count: the dive landing takes at least 35% in phase 2 (1.4.0)',dz&&dz.pc===.35,dz);
 /* lighter moves carry no share */
 castle(0,3);zones=[];bossStart('geyser',P.x-B.x);const gz=zones.every(z=>!z.pc);eshots=[];bossStart('lance',P.x-B.x);const ls=eshots.every(s=>!s.pc);
 rec('lighter moves (geysers, lances) keep their plain damage',gz&&ls,{gz,ls});
 /* end to end: the floor on Easy against a very tough hero takes 20% of 500, on Hard against 3000 health 600 */
 castle(0,1);P.mh=500;P.hp=500;P.red=1;B.x=700;log=[];bossStart('floor',P.x-B.x);B.t=99;let t=0;while(t<1.4){B.s=B.s==='recover'?'idle':B.s;B.t=Math.min(B.t,99);step(DT);t+=DT;if(log.length)break}
 const f1=log.length?log[0].hp0-P.hp:-1;
 castle(2,1);P.mh=3000;P.hp=3000;P.red=1;B.x=700;log=[];bossStart('floor',P.x-B.x);t=0;while(t<1.4){step(DT);t+=DT;if(log.length)break}
 const f2=log.length?log[0].hp0-P.hp:-1;
 castle(2,1);P.mh=100;P.hp=100000;P.red=1;B.x=700;log=[];bossStart('floor',P.x-B.x);t=0;while(t<1.4){step(DT);t+=DT;if(log.length)break}
 const f3=log.length?log[0].hp0-P.hp:-1;
 rec('the floor eruption: 150 of 500 on Easy, 900 of 3000 on Hard, still 352 (22 x 1.6 x 10) for a hero with 100 health on Hard (1.4.0)',near(f1,150,.5)&&near(f2,900,.5)&&near(f3,352,.5),{f1,f2,f3});
 /* thrusts and the purple lunge through foeHit */
 castle(0,3);P.mh=1000;safe();B.x=P.x+110;B.combo=0;log=[];wind();t=0;while(t<.8&&!log.length){step(DT);t+=DT}
 const th3=log[0];
 castle(0,1);P.mh=1000;safe();B.x=P.x+200;B.f=-1;log=[];bossStart('grab',-200);t=0;while(t<1.5&&!log.length){step(DT);t+=DT}
 const gr=log[0];
 rec('the final thrust (Eclipse) takes at least 40%, the purple lunge 30% (1.4.0)',th3&&th3.pc===.4&&gr&&gr.pc===.3,{th3,gr});
 /* mini bosses: 15% on their heaviest moves */
 let m=miniIsle(4,0);zones=[];MV.floor.pre(m);const mf=zones[zones.length-1];eshots=[];lob(m,'boulder',dm(m,20),MPC);const mb=eshots[eshots.length-1];
 m=miniIsle(4,0);P.mh=1000;safe();m.x=P.x+60;m.f=-1;log=[];MV.cleave.go(m);const mc=log[0];
 m=miniIsle(4,0);P.mh=1000;safe();m.x=P.x+60;m.f=-1;log=[];MV.smash.go(m);const ms=log[0];
 m=miniIsle(12,0);P.mh=1000;safe();m.x=P.x+250;m.f=-1;log=[];MV.roll.go(m);t=0;while(t<1.6&&!log.length){m.f=-1;step(DT);t+=DT}const mr=log[0];
 m=miniIsle(12,0);zones=[];m.tm=.7;MV.flare.pre(m);const mfl=zones[zones.length-1];
 m=miniIsle(4,0);zones=[];MV.leap.go(m);const ml=zones[zones.length-1];
 out.data.mini={mf:mf&&mf.pc,mb:mb&&mb.pc,mc,ms,mr,mfl:mfl&&mfl.pc,ml:ml&&ml.pc};
 rec('mini bosses: floor, boulder, cleave, smash, roll, flare and leap take at least 25% (1.4.0)',mf&&mf.pc===.25&&mb&&mb.pc===.25&&mc&&mc.pc===.25&&ms&&ms.pc===.25&&mr&&mr.pc===.25&&mfl&&mfl.pc===.25&&ml&&ml.pc===.25,out.data.mini);

 /* ===== 3. touch damage ===== */
 const touchLoss=(t,dx,ex,setup)=>{stage(7,'clear',0);const o=foe(t,400+dx,undefined,ex);if(setup)setup(o);log=[];const h0=P.hp;step(DT);return{loss:+(h0-P.hp).toFixed(3),touch:touches().length,o}};
 const z=touchLoss('zombie',10);const hu1=P.hurt,po1=pops.some(p=>p.t==='Touched');let x1=P.x,mst=0;z.o.tm=99;for(let t=0;t<.32;t+=DT){const x0=P.x;step(DT);mst=Math.max(mst,Math.abs(P.x-x0))}x1=P.x;
 rec('walking into a zombie: 8.3% of your health, shoved about 36 px away in a quarter of a second, no more than 8 px in one step, untouchable 0.4 s',near(z.loss,8.333,.02)&&z.touch===1&&near(x1,364,4)&&mst<8&&near(hu1,.4-DT,.01)&&po1,{loss:z.loss,x1,mst,hurt:hu1});
 const br=touchLoss('brute',10),gb=touchLoss('goblin',10),rg=touchLoss('rogue',10);
 rec('a brute 15%, a goblin 7.5%, a rogue 6.8%',near(br.loss,15,.02)&&near(gb.loss,7.55,.05)&&near(rg.loss,6.76,.05),{br:br.loss,gb:gb.loss,rg:rg.loss});
 const none={};
 none.bat=touchLoss('bat',0,undefined,o=>{o.y=P.y-26}).touch;
 none.slime=touchLoss('slime',10).touch;
 none.totem=touchLoss('totem',10).touch;
 none.tgob=touchLoss('tgob',10,{esc:30}).touch;
 none.thief=touchLoss('rogue',10,{loot:1}).touch;
 none.wraith=touchLoss('wraith',0,undefined,o=>{o.y=P.y-26;o.phz=1}).touch;
 none.dazed=touchLoss('zombie',10,undefined,o=>{o.s='stagger';o.tm=5}).touch;
 none.fresh=touchLoss('zombie',10,undefined,o=>{o.ng=.6}).touch;
 none.atStop=touchLoss('zombie',42).touch;
 none.pulled=touchLoss('zombie',52).touch;
 none.above=touchLoss('zombie',0,undefined,()=>{P.y=G-44;P.on=false;P.vy=-300}).touch;
 rec('no touch from bats, slimes, totems, the treasure goblin, a thief with a dagger, a see-through wraith, a dazed or new foe, a zombie 42 or 52 away, or from above',Object.values(none).every(v=>v===0),none);
 const sw=touchLoss('wraith',0,undefined,o=>{o.y=P.y-26;o.phz=0;o.s='solid';o.tm=1});
 rec('a solid wraith touches like any foe',sw.touch===1,{loss:sw.loss});
 const fr=(()=>{stage(7,'clear',0);const o=mk('zombie',410,G,{});o.tm=99;enemies.push(o);log=[];let tt=0,first=-1;while(tt<1){safe();step(DT);tt+=DT;if(first<0&&touches().length)first=tt}return first})();
 rec('a foe that has just appeared touches only after 0.6 s',fr>.59&&fr<.62,{first:fr});
 /* the shield */
 const blk=(face)=>{stage(7,'clear',0);P.f=face;const o=foe('zombie',410);log=[];press('f');step(DT);run(.2);rel('f');return touches().length};
 const bF=blk(1),bB=blk(-1);
 rec('a shield raised towards the foe stops the touch, raised the other way it does not',bF===0&&bB===1,{bF,bB});
 /* dashes */
 const dashThrough=(setup,fx,t,walk)=>{stage(7,'clear',0);if(setup)setup();stats();safe();P.dcd=0;P.dash=0;P.hurt=0;P.tgh=0;ground(300);P.f=1;const o=foe(t||'zombie',fx||360);log=[];press('c');step(DT);rel('c');if(walk)press('d');run(walk?.25:.6);if(walk){rel('d');run(.4)}return{touch:touches().length,x:P.x,ox:o.x}};
 const dH=dashThrough(),dV=dashThrough(()=>{SAVE.race='vampire'}),dP=dashThrough(()=>{P.eq=['phantom']});
 rec('a plain dash through a zombie gets touched, a bat dash and a Phantom Cloak dash do not',dH.touch===1&&dV.touch===0&&dP.touch===0,{dH,dV,dP});
 const gW=dashThrough(()=>{SAVE.race='vampire'},400,'golem',true),gS=dashThrough(()=>{SAVE.race='vampire'},400,'golem',false);
 rec('a bat dash that ends inside a golem: walk out at once and nothing happens, stand there and it touches',gW.touch===0&&gS.touch===1,{gW,gS});
 /* mini bosses and the Count */
 m=miniIsle(4,0);m.x=P.x+10;log=[];step(DT);const mT=touches().length,mL=log[0];
 m=miniIsle(4,0);m.x=P.x+10;m.s='run';m.run=()=>false;log=[];touchFoes(DT);const mR=touches().length;
 rec('a mini boss touches for 15%, not while charging',mT===1&&mL.pc===.15&&mR===0,{mT,mL,mR});
 const cP=[1,2,3].map(ph=>{castle(0,ph);B.x=P.x+8;log=[];touchFoes(DT);return log[0]&&log[0].pc});
 rec('the Count touches for 20%, 25%, 30% in his three phases',cP.join()==='0.2,0.25,0.3',cP);
 const cX={};for(const s of ['sm1','sm2','sm3','dive2','dive3','grab1','grab2','swarm1','strike','vortex','stagger']){castle(0,2);B.x=P.x+8;B.s=s;log=[];touchFoes(DT);cX[s]=touches().length}
 castle(0,2);B.x=P.x+8;B.ng=.5;log=[];touchFoes(DT);cX.justLanded=touches().length;
 rec('no touch from the Count while he jumps, dives, lunges, sweeps, thrusts, drags you in or is dazed, or just after he lands',Object.values(cX).every(v=>v===0),cX);
 /* following the hints: be in the air when the jump smash lands, then move on; jump over the bat swarm there and back */
 castle(0,1);B.x=620;log=[];bossStart('smash',P.x-B.x);let jumped=0,smHit=0;t=0;
 while(t<3){if(!jumped&&B.s==='sm2'&&B.u>.78){press('w');jumped=1;press('a')}if(jumped&&t>0)P.st=P.ms;step(DT);t+=DT;if(jumped&&D.w===0)rel('w');if(B.s==='recover')B.t=Math.max(B.t,.5)}
 rel('a');const smT=touches().length;smHit=log.length;
 castle(0,1);B.x=620;B.f=-1;log=[];bossStart('swarm',-320);t=0;let sj=0;
 while(t<3.5){if(B.s==='swarm2'&&P.on&&Math.abs(B.x-P.x)<110&&(B.x-P.x)*B.sd<0){press('w');sj++}else rel('w');step(DT);t+=DT;if(B.s==='recover'){B.t=Math.max(B.t,.5)}}
 const swT=touches().length,swH=log.length;
 rec('following the hints: in the air when the jump smash lands, and over the bat swarm twice, the Count never touches you',smT===0&&swT===0&&smHit===0&&swH===0,{smT,smHit,swT,swH,sj});
 /* the rapier lunge stops short of the foe in front */
 stage(7,'clear',0);SAVE.wf[5]=1;SAVE.race='human';P.w=5;stats();safe();const zz=foe('zombie',P.x+50);log=[];press('r');step(DT);rel('r');run(.5);
 rec('the rapier heavy lunge stops short of a zombie 50 away and does not bump into it',Math.abs(zz.x-P.x)>=24&&touches().length===0,{gap:Math.abs(zz.x-P.x),t:touches().length});

 /* ===== 4. boss platforms ===== */
 const platBreak=(setup)=>{setup();const p=PL.find(q=>!q.mvx&&!q.cr&&!q.bo&&q.w>60&&!q.dead);if(!p)return{none:1};P.x=p.x+p.w/2;P.y=p.y-30;P.vy=200;P.on=false;let tt=0,landed=0;while(tt<.4){safe();step(DT);tt+=DT;if(P.on&&Math.abs(P.y-p.y)<2)landed=1;if(p.dead>0)break}return{dead:p.dead>0,landed,y:P.y,py:p.y}};
 const pC=platBreak(()=>castle(0,1)),pM=platBreak(()=>miniIsle(8,0)),pN=platBreak(()=>{stage(7,'clear',0)});
 rec('in the Count\'s hall and on a mini boss island a platform breaks the moment you land on it, elsewhere not',pC.dead&&pM.dead&&!pN.dead&&pN.landed,{pC,pM,pN});
 castle(0,1);cleared=true;const pW=platBreak(()=>{});
 rec('once the island is won the platforms hold',!pW.dead,pW);
 castle(0,1);const p0=PL.find(q=>!q.mvx&&!q.cr&&!q.bo&&q.w>60);P.x=p0.x+p0.w/2;P.y=p0.y-30;P.vy=200;P.on=false;P.jc=P.maxj;let tt=0,bounce=0,fz=-1;while(tt<.6){safe();step(DT);tt+=DT;if(p0.dead>0&&fz<0)fz=0;if(fz>=0)fz++;if(fz===4)press('w');if(fz===5)rel('w');if(fz>4&&P.vy<-400)bounce=1}
 rec('landing on it gives your jumps back: a jump pressed as it falls away still lifts you',bounce===1,{bounce,dead:p0.dead,fz});

 /* ===== 5. cooldowns ===== */
 stage(7,'clear',0);P.w=0;stats();P.kt=0;P.ktk=0;press('q');step(DT);rel('q');const kk=P.ktk,kd=P.kd;
 stage(7,'clear',0);P.w=4;stats();P.kt=0;P.dg=2;press('q');step(DT);rel('q');const kdag=P.kt;
 rec('a throwing knife now recharges 4 s longer (5.1 s), a thrown dagger still 0.3 s',near(kk,kd+4-DT,.02)&&near(kd,1.1)&&near(kdag,.3-DT,.02)&&P.ktM===.3,{kk,kd,kdag});
 stage(7,'clear',0);const dh=P.dcdM;SAVE.race='vampire';stats();const dv=P.dcdM;
 rec('the dash recharges 1.5 s longer: 2.05 s, 1.9 s for a vampire',near(dh,2.05)&&near(dv,1.9),{dh,dv});
 stage(7,'clear',0);P.dcd=0;press('c');step(DT);rel('c');run(1.5);const x0=P.x;press('c');step(DT);rel('c');const blocked=!(P.dash>0);run(.6);press('c');step(DT);rel('c');const again=P.dash>0;
 rec('a second dash is refused for 2.05 s, then works',blocked&&again,{blocked,again});

 /* ===== 6. the version, and drawing everything without errors ===== */
 {const v0=VERSION,q=v=>{setVersion(v);return[VERSION,VERSION_LABEL]},a=q('1.9.0'),b=q('1.10.0-beta.2'),c=q('1.9'),d=q('v2');if(v0)setVersion(v0);   /* the number itself lives in version.json; a page opened as a file has none */
  rec('the title shows a version of the form x.y.z or x.y.z-stage.n and takes no other',a[1]==='v1.9.0'&&b[0]==='1.10.0-beta.2'&&b[1]==='v1.10.0 Beta 2'&&c[0]===b[0]&&d[0]===b[0],{a,b,c,d})}
 fresh();preview();mode='title';drawTitle();draw();
 castle(0,3);for(let i=0;i<240;i++){P.hp=P.mh;step(DT);if(i%6===0)draw()}
 m=miniIsle(21,2);for(let i=0;i<240;i++){P.hp=P.mh;step(DT);if(i%6===0)draw()}
 rec('the title, the castle and a mini boss draw without errors',!(window.__errs||[]).length,window.__errs);
}catch(err){rec('harness ran without throwing',false,String(err&&err.stack||err))}
finish()})();
