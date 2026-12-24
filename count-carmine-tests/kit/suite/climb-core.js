/* climb: the rock face, stamina, ledges, summit, fall damage, restart on death */
(function(){
const out={steps:[],data:{}};const rec=(name,ok,info)=>out.steps.push({name,ok:!!ok,info:ok?undefined:info});
function finish(){out.errors=window.__errs;const p=document.createElement('pre');p.id='__t';p.textContent='B64['+btoa(unescape(encodeURIComponent(JSON.stringify(out))))+']';document.body.appendChild(p)}
const near=(a,b,e)=>Math.abs(a-b)<=e;
try{
 window.__noCamp=1;let DT=1/120;
 const fresh=d=>{localStorage.clear();readSave(1);cleanSave();readRun(1);SAVE.dsel=d||0;DIFF=d||0;save();startPlay();cut=null};
 const keys=()=>{for(const k in D)D[k]=0;for(const k in K)K[k]=0};
 const def=(s,t)=>({s,kind:'normal',goal:'climb',th:t||'meadow',name:'Test',haz:'',tall:true,chest:true,forge:false});
 const run=(sec,each)=>{let t=0;while(t<sec){if(each&&each(t)===true)break;step(DT);t+=DT}return t};
 /* a quiet climb island: no foes, no rocks, no weather */
 const quiet=()=>{enemies=[];eshots=[];zones=[];gs.ck.rk=[];gs.ck.rt=1e9;gs.ck.wx=null;gs.ck.tip=1};
 const stage=(s,d,t)=>{fresh(d);keys();setupStage(s,def(s,t));cut=null;quiet();P.x=400;P.y=G;P.on=true;P.vy=0;P.hp=P.mh;P.st=P.ms};
 const c=()=>gs.ck;

 stage(6,0);
 rec('the island has six rest ledges and the summit ledge, gs.top is the last one',PL.length===7&&gs.top&&gs.top.y===PL[6].y&&PL[6].w===240&&PL[6].x===280,{n:PL.length,top:gs.top});
 rec('the summit stays inside the bounds of a tall island',gs.top.y>-1000&&gs.top.y<-400,gs.top.y);
 /* W is a climb, never a jump */
 press('w');run(1);const y1=P.y,st1=P.st;
 rec('holding W for 1 s climbs 52 px',c().face===1&&near(G-y1,52+2,2.5),{dy:G-y1});
 rec('1 s on the rock costs 5% of the full bar',near(P.ms-st1,P.ms*.05,P.ms*.004),{lost:P.ms-st1,ms:P.ms});
 rel('w');const y2=P.y;run(1);
 rec('letting go of W hangs: no fall, and hanging drains the same 5%',c().face===1&&P.y===y2&&near(st1-P.st,P.ms*.05,P.ms*.004),{y:P.y,y2,lost:st1-P.st});
 press('d');const x0=P.x;run(.5);rel('d');rec('D moves along the rock at 100 px/s',near(P.x-x0,50,2)&&P.y===y2,{dx:P.x-x0});
 press('a');run(.5);rel('a');rec('A moves back',near(P.x,x0,2),{x:P.x});
 press('s');run(.3);rel('s');rec('S climbs down at 90 px/s',near(P.y-y2,27,2),{dy:P.y-y2});
 press('s');run(2,()=>P.on);rel('s');rec('climbing down to the ground stands the hero on it',P.on&&P.y===G&&!c().face,{y:P.y,on:P.on});
 const stg=P.st;run(1.5);rec('standing on the ground refills stamina',P.st>stg,{stg,st:P.st});
 /* frame rate: the drain is the same at 60 and 250 steps a second */
 const drain=dt=>{stage(6,0);DT=dt;press('w');run(.2);rel('w');const a=P.st;run(4);DT=1/120;return(a-P.st)/P.ms};
 const d60=drain(1/60),d250=drain(1/250);out.data.drain={d60,d250};
 rec('4 s of hanging cost 20% of the bar at 60 and at 250 steps a second',near(d60,.2,.004)&&near(d250,.2,.004),{d60,d250});
 /* a ledge: pulling up from below, resting, climbing on */
 stage(6,0);const p0=PL[0];P.x=p0.x+p0.w/2;press('w');run(6,()=>P.on&&P.y===p0.y);rel('w');
 rec('climbing up under a ledge ends standing on it',P.on&&P.y===p0.y&&!c().face,{y:P.y,py:p0.y,face:c().face});
 const sl=P.st;run(3);rec('resting on a ledge refills stamina to full',P.st>sl&&P.st===P.ms,{sl,st:P.st});
 press('s');run(.05);rel('s');run(.3);rec('S on a ledge climbs down from it onto the rock',c().face===1&&P.y>p0.y,{y:P.y,face:c().face});
 /* the grip fails at zero */
 stage(6,0);P.x=400;press('w');run(4);rel('w');const yh=P.y;P.st=P.ms*.02;run(.5);
 rec('at zero stamina the grip fails and the hero falls',!c().face&&c().no===1&&P.y>yh,{face:c().face,no:c().no});
 press('w');let caught=false;run(2,()=>{if(c().face)caught=true;return P.on});rel('w');run(2*DT);
 rec('after a failed grip the rock cannot be caught again before landing',!caught&&P.on&&P.y===G,{caught,y:P.y});
 const h=G-yh,exp=Math.round(P.mh*(h-120)/1000);
 rec('the fall costs max health x (drop - 120) / 1000',near(P.mh-P.hp,exp,1.5)&&exp>0,{h,lost:P.mh-P.hp,exp});
 rec('after the fall the hero lies for a moment and cannot be hurt',c().lie>0&&P.hurt>0,{lie:c().lie});
 run(1.2);rec('then the hero is up again',!(c().lie>0),{});
 /* fall damage by height; none for a short drop; none for a Sylph. No ledges: they stand at random, and one that reaches past x 394 catches the
    hero falling at x 400 on the way (rarely, so the check failed about once in a few hundred runs) */
 const drop=(h,race)=>{stage(6,0);PL=[];if(race){SAVE.race=race;if(!SAVE.races.includes(race))SAVE.races.push(race);stats();P.hp=P.mh}P.x=400;P.y=G-h;P.on=false;P.vy=0;gs.ck.fy=P.y;gs.ck.air=1;gs.ck.no=1;run(3,()=>P.on);run(3*DT);return{lost:P.mh-P.hp,mh:P.mh,mode,dead:gs.ck.dead,tries:gs.ck.tries}};
 const f100=drop(100),f370=drop(370),f700=drop(700),fs=drop(700,'sylph');out.data.falls={f100,f370,f700,fs};
 rec('a drop of 100 costs nothing',f100.lost===0,f100);
 rec('a drop of 370 costs a quarter of max health',near(f370.lost,f370.mh*.25,1.5),f370);
 rec('a drop of 700 costs 58%',near(f700.lost,f700.mh*.58,1.5),f700);
 rec('a Sylph takes no fall damage',fs.lost===0,fs);
 const drop2=h=>{stage(6,0);P.x=32;P.y=G-h;P.on=false;P.vy=0;gs.ck.fy=P.y;gs.ck.air=1;gs.ck.no=1;run(3,()=>P.on);run(3*DT);return{mode,tries:gs.ck.tries}};const f12=drop2(1200);rec('a drop of 1200 would kill: the climb starts again instead, at the bottom, at full health, still in play',f12.mode==='play'&&gs.ck.tries===1&&P.hp===P.mh&&P.st===P.ms&&P.y===G&&P.on,{f12,hp:P.hp,y:P.y,tries:gs.ck.tries});
 /* a catch in the air */
 stage(6,0);P.x=400;P.y=G-500;P.on=false;P.vy=0;gs.ck.fy=P.y;gs.ck.air=1;press('w');run(.3);
 rec('a falling hero who holds W catches the rock for 15% of the bar',c().face===1&&near(P.ms-P.st,P.ms*.15+P.ms*.05*.3,P.ms*.02),{face:c().face,lost:P.ms-P.st});
 /* the summit */
 P.x=gs.top.x;const sp0=P.sp;run(30,()=>cleared);rel('w');
 rec('climbing to the summit ledge wins the island',cleared&&exit&&P.on&&near(P.y,gs.top.y,3),{cleared,y:P.y,top:gs.top.y});
 rec('the summit gives its skill points and the chest stands there (a second one waits on a ledge halfway up)',P.sp>sp0&&chests.length===2&&near(chests[0].y,gs.top.y,60)&&chests[1].y>gs.top.y+150&&chests[1].y<G-150,{sp0,sp:P.sp,ch:chests.length});
 rec('the Sylph race is unlocked by the summit',SAVE.races.includes('sylph'),SAVE.races);
 P.x=gs.top.x1-20;run(.3);rec('the exit at the right end of the summit ledge opens the next-island menu',pending===true,{pending});
 /* death by a foe: the climb starts again, the run and its checkpoint stay */
 stage(8,1);arrived();const run0=JSON.stringify(RUN),sp1=P.sp,nf=gs.ck.foes.length;P.x=400;press('w');run(3);rel('w');P.hurt=0;P.hp=1;hurtP(50);run(3*DT);
 rec('a killing blow on the climb does not end the run',mode==='play'&&gs.ck.tries===1&&P.hp===P.mh&&P.st===P.ms&&P.y===G,{mode,tries:gs.ck.tries,hp:P.hp,y:P.y});
 rec('the checkpoint of the run is untouched, no skill point and no further chest came of it',JSON.stringify(RUN)===run0&&!!RUN&&P.sp===sp1&&chests.length===2,{sp1,sp:P.sp,ch:chests.length,run:!!RUN});
 rec('foes and loose rocks are set up again',enemies.length===nf&&gs.ck.rk.length>=2&&gs.ck.rk.every(r=>r.s==='perch'),{n:enemies.length,nf,rk:gs.ck.rk.length});
 run(1);P.hurt=0;P.hp=1;hurtP(50);run(3*DT);rec('it can happen again and again',mode==='play'&&gs.ck.tries===2,{mode,tries:gs.ck.tries});
 /* other islands are untouched */
 fresh(0);keys();setupStage(5,{s:5,kind:'normal',goal:'clear',th:'meadow',name:'T',haz:'',chest:false,forge:false});cut=null;enemies=[];P.x=400;P.y=G;P.on=true;
 press('w');run(.2);rel('w');rec('on another island W still jumps and nothing drains',P.y<G-40&&P.st===P.ms&&!gs.ck,{y:P.y,st:P.st});
 P.hurt=0;P.hp=1;hurtP(50);rec('and a killing blow there still ends the run',mode==='lose',{mode});
}catch(e){rec('threw',false,String(e&&e.stack||e))}
finish()})();
