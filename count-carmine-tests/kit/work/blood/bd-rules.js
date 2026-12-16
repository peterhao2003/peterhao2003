/* the vampire's blood bar: every rule (run.sh bd-rules.js <dir> page.html) */
(function(){
const out={steps:[],data:{}};const rec=(name,ok,info)=>out.steps.push({name,ok:!!ok,info:ok?undefined:info});
function finish(){out.errors=window.__errs;const p=document.createElement('pre');p.id='__t';p.textContent='B64['+btoa(unescape(encodeURIComponent(JSON.stringify(out))))+']';document.body.appendChild(p)}
try{
 window.__noCamp=1;const DT=1/120;
 const snd=[];sfx=function(n){snd.push(n)};const said=n=>snd.filter(x=>x===n).length;
 const near=(a,b,e)=>Math.abs(a-b)<=(e||1e-6);
 const fresh=(race,d)=>{localStorage.clear();readSave(1);cleanSave();readRun(1);SAVE.dsel=d||0;DIFF=d||0;SAVE.wf[5]=1;SAVE.race=race||'vampire';save();startPlay();cut=null};
 const keys=()=>{for(const k in D)D[k]=0;for(const k in K)K[k]=0};
 const def=(s,goal,t)=>({s,kind:'normal',goal:goal||'clear',th:t||'meadow',name:'Test',haz:'',chest:false,forge:false});
 const stage=(race,s)=>{fresh(race);keys();setupStage(s||5,def(s||5,'clear'));cut=null;gs.ev=null;enemies=[];zones=[];eshots=[];chests=[];P.x=400;P.y=G;P.on=true;P.vy=0;P.w=0;stats();P.hp=P.mh;P.st=P.ms;P.rg=0;
  /* a sleeping zombie far away, so the island is not cleared (clearing it heals the hero to full) */
  const s0=mk('zombie',WW-60,G,{tm:999});s0.hp=s0.mh=1e6;enemies.push(s0)};
 const foe=(t,x,ex)=>{const e=mk(t,x,FLY[t]?G-40:G,ex||{});enemies.push(e);return e};
 const run=(sec,each)=>{let t=0;while(t<sec){if(each&&each(t)===true)break;step(DT);t+=DT}return t};
 const big=()=>{const z=foe('zombie',P.x+60,{tm:99});z.hp=z.mh=1e6;return z};
 const drops=()=>fx.filter(p=>!p.nog&&p.rd&&(p.c==='#d1103a'||p.c==='#ff4d6d'));

 /* 1. the race no longer heals from damage; the bar fills instead */
 stage('vampire');rec('a new run starts with an empty bar',!(P.bd>0)&&!P.bdOn,{v:P.bd});
 rec('a vampire without the Vampiric perk has no straight lifesteal (P.ls 0)',P.ls===0,{ls:P.ls});
 P.w=5;stats();rec('... not even with the rapier in hand',P.ls===0,{ls:P.ls});P.w=0;stats();P.rg=0;
 let z=big();P.hp=50;hurtFoe(z,10,'X');const g1=P.bd;
 rec('a hit does not heal the vampire',P.hp===50,{hp:P.hp});
 rec('a hit of d damage fills d/500 of the bar',near(g1,10*P.mul/500),{g1,mul:P.mul});
 rec('bdGain: 500 damage fill the bar, 60% faster with the rapier',near(bdGain(500,false),1)&&near(bdGain(500,true),1.6)&&near(bdGain(50,0),.1),{a:bdGain(500,false),b:bdGain(500,true)});
 rec('bdGain is one small function',bdGain.length===2&&String(bdGain).length<80,{s:String(bdGain)});
 /* 2. the rapier factor, through a real hit */
 stage('vampire');P.w=5;stats();P.rg=0;z=big();hurtFoe(z,10,'X');const gR=P.bd;
 rec('with Carmine\'s rapier in hand the same hit fills 1.6 times as much',near(gR,1.6*10*P.mul/500),{gR,want:1.6*10*P.mul/500});
 stage('vampire');P.w=1;stats();P.rg=0;z=big();hurtFoe(z,10,'X');rec('another weapon (spear) fills at the plain rate',near(P.bd,10*P.mul/500),{v:P.bd});
 /* a real swing: a light attack of the sword fills the bar by exactly what it took from the foe */
 stage('vampire');z=big();const zh=z.hp;press('e');run(.5);rel('e');run(.3);rec('a real light attack fills the bar by what it dealt',P.bd>0&&near(P.bd,(zh-z.hp)/500,1e-9),{v:P.bd,dealt:zh-z.hp});
 /* 3. damage over time fills at half rate */
 stage('vampire');z=big();z.bl=5;z.bld=10;const h0=z.hp;dots(z,.5);const dd=h0-z.hp;
 rec('bleeding fills the bar at half rate',dd>0&&near(P.bd,dd*.5/500),{dd,v:P.bd});
 stage('vampire');z=big();z.bn=5;const h1=z.hp;dots(z,.5);const db=h1-z.hp;
 rec('burning fills the bar at half rate',db>0&&near(P.bd,db*.5/500),{db,v:P.bd});
 stage('vampire');P.w=5;stats();P.rg=0;z=big();z.bl=5;z.bld=10;const h2=z.hp;dots(z,.5);
 rec('bleeding with the rapier in hand: half rate times 1.6',near(P.bd,(h2-z.hp)*.5*1.6/500),{v:P.bd});
 /* 4. ward totems give nothing */
 stage('vampire');const tt=foe('totem',P.x+60,{tm:99});tt.hp=tt.mh=1e5;const th0=tt.hp;hurtFoe(tt,10,'X');tt.bl=3;tt.bld=10;dots(tt,.5);
 rec('ward totems give no blood (hits and bleeding)',tt.hp<th0&&!(P.bd>0),{hp:tt.hp,v:P.bd});
 /* 5. only the health the foe still had counts */
 stage('vampire');z=foe('zombie',P.x+60,{tm:99});z.hp=4;hurtFoe(z,40,'X');
 rec('a killing blow fills only for the health the foe had left',near(P.bd,4/500),{v:P.bd});
 stage('vampire');z=foe('zombie',P.x+60,{tm:99});z.inv=1;hurtFoe(z,40,'X');rec('a blow that does not hurt gives nothing',!(P.bd>0),{v:P.bd});
 /* 6. the bar is capped at 1 */
 stage('vampire');z=big();for(let i=0;i<40;i++)hurtFoe(z,40,'X');rec('the bar stops at full',P.bd===1,{v:P.bd});
 /* 7. healing at full bar: 15% of max health a second, draining at the same pace, until health is full */
 stage('vampire');P.bd=1;P.hp=P.mh*.5;run(1);
 rec('a full bar heals 15% of max health a second',near(P.hp,P.mh*.65,P.mh*.003)&&P.bdOn===1,{hp:P.hp/P.mh,on:P.bdOn});
 rec('... and drains at the same pace',near(P.bd,.85,.003),{v:P.bd});
 run(3);rec('it stops when health is full, and keeps the rest of the bar',P.hp===P.mh&&!P.bdOn&&near(P.bd,.5,.003),{hp:P.hp/P.mh,v:P.bd,on:P.bdOn});
 const hpF=P.hp;run(1);rec('a part-full bar does not heal a full hero',P.hp===hpF&&near(P.bd,.5,.003),{v:P.bd});
 stage('vampire');P.bd=1;P.hp=P.mh;run(1);rec('a full bar waits while health is full',P.bd===1&&!P.bdOn,{v:P.bd});
 P.hp=P.mh*.9;run(.1);rec('... and heals at once after a wound',P.bdOn===1&&P.hp>P.mh*.9,{hp:P.hp/P.mh});
 /* 8. a part-full bar does not heal above 20% */
 stage('vampire');P.bd=.5;P.hp=P.mh*.5;run(2);rec('half a bar at 50% health: no healing',P.hp===P.mh*.5&&P.bd===.5&&!P.bdOn,{hp:P.hp/P.mh,v:P.bd});
 /* 9. the 20% rule, both sides */
 stage('vampire');P.bd=.3;P.hp=P.mh*.21;run(1);rec('at 21% health a part-full bar does not heal',P.hp===P.mh*.21&&P.bd===.3,{hp:P.hp/P.mh,v:P.bd});
 stage('vampire');P.bd=.3;P.hp=P.mh*.2;run(1);rec('at exactly 20% health it does not heal yet (below 20% only)',P.hp===P.mh*.2,{hp:P.hp/P.mh,v:P.bd});
 stage('vampire');P.bd=.3;P.hp=P.mh*.19;run(.5);rec('below 20% health a part-full bar heals',P.hp>P.mh*.19&&P.bdOn===1,{hp:P.hp/P.mh,v:P.bd});
 run(1);rec('... and keeps healing above 20%',P.hp>P.mh*.25&&P.bdOn===1,{hp:P.hp/P.mh,v:P.bd});
 run(2);rec('... until the bar is empty (a full bar = 100% of max health)',P.bd===0&&!P.bdOn&&near(P.hp,P.mh*.49,P.mh*.003),{hp:P.hp/P.mh,v:P.bd});
 stage('vampire');P.bd=0;P.hp=P.mh*.1;run(1);rec('an empty bar does not heal, even below 20%',P.hp===P.mh*.1&&!P.bdOn,{hp:P.hp/P.mh});
 stage('vampire');P.bd=.3;P.hp=P.mh*.25;run(.3);hurtP(P.mh*.1);P.hurt=0;const hl=P.hp;run(.3);
 rec('a hit that drops health below 20% starts the healing',hl<P.mh*.2&&P.bdOn===1&&P.hp>hl,{hl:hl/P.mh,hp:P.hp/P.mh});
 /* 10. being hit does not stop it */
 stage('vampire');P.bd=1;P.hp=P.mh*.6;run(.3);const hpA=P.hp;hurtP(10);P.hurt=0;const hpB=P.hp;run(.5);
 rec('being hit does not stop the healing',hpB<hpA&&P.bdOn===1&&P.hp>hpB,{hpA,hpB,hp:P.hp,on:P.bdOn});
 stage('vampire');P.bd=.6;P.hp=P.mh*.5;run(.2);P.hp=P.mh+5;const bq=P.bd;run(.2);rec('health above max while healing: healing stops, the bar is not refilled',!P.bdOn&&P.bd===bq,{v:P.bd,bq,on:P.bdOn});
 /* 11. no healing while dead, during a cut scene, or for a hero who is no longer a vampire */
 stage('vampire');P.bd=1;P.hp=0;mode='lose';run(1);rec('no healing while dead',P.hp===0&&P.bd===1,{hp:P.hp,v:P.bd});
 stage('vampire');P.bd=1;P.hp=P.mh*.5;startCut('leave');const cutOn=!!cut;run(.5);rec('no healing during the cut scene',cutOn&&P.hp===P.mh*.5&&P.bd===1,{cut:cutOn,hp:P.hp/P.mh});
 stage('vampire');P.bd=1;P.hp=P.mh*.5;cut={kind:'x',pts:[],i:0,u:0};bdStep(.5);cut=null;rec('bdStep itself refuses during a cut scene',P.hp===P.mh*.5,{hp:P.hp/P.mh});
 stage('vampire');P.bd=1;P.hp=P.mh*.5;menuOpen=true;for(let i=0;i<60;i++)frame(1e6+i*16.7);menuOpen=false;rec('no healing while the camp menu is open',P.hp===P.mh*.5,{hp:P.hp/P.mh});
 stage('vampire');P.bd=1;P.hp=P.mh*.5;SAVE.race='human';stats();P.rg=0;run(1);rec('a hero who is no longer a vampire is not healed by a leftover bar',P.hp===P.mh*.5,{hp:P.hp/P.mh});
 /* 12. the Vampiric perk works as before, for any race */
 for(const race of ['human','vampire']){fresh(race);SAVE.pe=['vamp'];SAVE.perks=['vamp'];SAVE.pl={vamp:1};save();startPlay();cut=null;keys();setupStage(5,def(5,'clear'));gs.ev=null;enemies=[];P.x=400;P.w=0;stats();P.rg=0;
  z=big();P.hp=40;hurtFoe(z,10,'X');rec('the Vampiric perk still heals 25% of the damage ('+race+')',P.ls===.25&&near(P.hp,40+10*P.mul*.25),{ls:P.ls,hp:P.hp});
  P.w=5;stats();rec('... and the rapier adds nothing to it ('+race+')',P.ls===.25,{ls:P.ls})}
 /* 13. other races get no bar */
 for(const race of ['human','wolfkin','goblin','sylph']){stage(race);z=big();P.hp=50;snd.length=0;const f0=fx.length;hurtFoe(z,10,'X');z.bl=3;dots(z,.5);run(.5);
  rec(race+': no bar, no healing from hits, no blood sound',!(P.bd>0)&&P.hp===50&&P.ls===0&&said('blood_gain')===0,{v:P.bd,hp:P.hp})}
 /* 14. sounds */
 stage('vampire');snd.length=0;z=big();hurtFoe(z,10,'X');rec('blood_gain on a hit',said('blood_gain')===1,{snd});
 hurtFoe(z,10,'X');rec('blood_gain is not repeated within 0.1 s (one sound for a sweep over many foes)',said('blood_gain')===1,{snd});
 run(.15);hurtFoe(z,10,'X');rec('... and comes again after',said('blood_gain')===2,{snd});
 z.bl=3;z.bld=8;run(1);rec('bleeding makes no blood_gain sound',said('blood_gain')===2,{snd});
 P.hp=P.mh*.5;snd.length=0;for(let i=0;i<30&&P.bd<1;i++)hurtFoe(z,40,'X');step(DT);
 rec('blood_full when it fills, then blood_heal_start',said('blood_full')===1&&said('blood_heal_start')===1&&snd.indexOf('blood_full')<snd.indexOf('blood_heal_start'),{snd});
 snd.length=0;run(1.6);rec('blood_heal_tick every half second while healing',said('blood_heal_tick')===3,{n:said('blood_heal_tick')});
 stage('vampire');snd.length=0;P.bd=.2;P.hp=P.mh*.1;run(2);rec('blood_empty when the bar runs dry',said('blood_empty')===1&&P.bd===0,{snd:snd.slice(0,12),v:P.bd});
 stage('vampire');snd.length=0;P.hp=P.mh*.1;z=big();for(let i=0;i<6;i++){hurtFoe(z,5,'X');run(.1)}
 rec('at low health, sips that heal at once: blood_heal_start at most once a second, no blood_empty',said('blood_heal_start')===1&&said('blood_empty')===0&&P.hp>P.mh*.1,{snd});
 /* 15. drops fly from the foe to the hero */
 stage('vampire');fx=[];z=big();z.x=P.x+200;hurtFoe(z,5,'X');const n1=drops().length;fx=[];hurtFoe(z,40,'X');const dr=drops(),n2=dr.length;
 rec('a small hit sends 1 drop, a big one 3',n1===1&&n2===3,{n1,n2});
 /* move them as the frame loop does (gravity 600) for the time they were aimed for: they meet the hero at his chest */
 const far=dr.map(p=>{let x=p.x,y=p.y,vy=p.vy;const l=p.l/1.12;for(let t=0;t<l-1e-9;t+=1/240){vy+=600/240;x+=p.vx/240;y+=vy/240}return Math.hypot(x-P.x,y-(P.y-34))});
 rec('the drops land on the hero',far.every(d=>d<12),{far});
 stage('vampire');z=big();fx=[];for(let i=0;i<520;i++)fx.push({x:0,y:0,vx:0,vy:0,l:9,c:'#000',s:1});hurtFoe(z,40,'X');rec('no drops when there are already 500 particles',drops().length===0,{n:drops().length});
 stage('human');fx=[];z=big();hurtFoe(z,40,'X');rec('no drops for other races',drops().length===0,{n:drops().length});
 /* 16. the glow while healing */
 stage('vampire');fx=[];P.bd=1;P.hp=P.mh*.5;run(.5);const gl=fx.filter(p=>p.sf&&p.c==='#c4142e').length;
 rec('a faint red glow on the hero while healing (about 30 a second)',gl>=13&&gl<=16,{gl});
 /* 17. texts */
 const rd=RC.vampire.d,ri=WP[5].info;
 rec('the race text has the real numbers',/500 damage/.test(rd)&&/60% faster/.test(rd)&&/count half/.test(rd)&&/below 20%/.test(rd)&&/15% of your max health a second/.test(rd)&&/all of your health/.test(rd)&&!/12%/.test(rd),{rd});
 rec('the rapier text speaks of the blood bar, not of draining',!/drain more health/.test(ri)&&/blood bar 60% faster/.test(ri),{ri});
 rec('bdGain and the texts agree',near(bdGain(500,0),1)&&near(bdGain(100,1)/bdGain(100,0),1.6)&&bdRate===.15&&bdLow===.2,{});
 /* 18. the HUD draws it for vampires only */
 stage('vampire');P.bd=.6;let calls=0;const o0=bdHud;bdHud=function(){calls++;return o0()};hud(0);const cv1=calls;stage('human');hud(0);bdHud=o0;
 rec('the HUD draws the bar for a vampire, not for a human',cv1===1&&calls===1,{cv1,calls});
 /* 19. the checkpoint */
 stage('vampire');P.bd=.37;let r=runSnap('a');rec('runSnap keeps the bar',r.p.bd===.37&&r.p.bdOn===0,{p:r.p});
 RUN=clone(r);resumeRun();cut=null;rec('resumeRun brings it back',P.bd===.37&&!P.bdOn,{v:P.bd});
 P.bd=.42;P.bdOn=1;P.hp=P.mh*.6;arrived();readRun(SLOT);P.bd=0;P.bdOn=0;resumeRun();cut=null;rec('through browser storage too (arrived, readRun, resumeRun), healing included',near(P.bd,.42)&&P.bdOn===1,{v:P.bd,on:P.bdOn});
 const old=clone(r);delete old.p.bd;delete old.p.bdOn;RUN=old;resumeRun();cut=null;rec('an old run without a bar loads with an empty bar',P.bd===0&&!P.bdOn,{v:P.bd});
 const bad=clone(r);bad.p.bd='x';bad.p.bdOn=1;RUN=bad;resumeRun();cut=null;const b1=P.bd,o1=P.bdOn;bad.p.bd=7;RUN=bad;resumeRun();cut=null;
 rec('a broken value loads as 0..1',b1===0&&!o1&&P.bd===1,{b1,v:P.bd});
 P.bd=.8;P.bdOn=1;startPlay();cut=null;rec('a new run starts empty',!(P.bd>0)&&!P.bdOn,{v:P.bd});
 /* the bar is kept from island to island */
 stage('vampire');P.bd=.5;setupStage(6,def(6,'clear'));cut=null;rec('the bar is kept when the next island is set up',P.bd===.5,{v:P.bd});
 /* 20. it draws without errors in a real frame */
 stage('vampire');P.bd=1;P.hp=P.mh*.4;z=big();for(let i=0;i<30;i++){if(i%10===0)hurtFoe(z,20,'L');frame(2e6+i*16.7)}rec('frames draw with the bar healing',P.hp>P.mh*.4&&!(window.__errs||[]).length,{errs:window.__errs});
}catch(e){rec('threw',false,String(e&&e.stack||e))}
finish()})();
