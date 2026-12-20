/* climb: every weapon and a vampire on the rock, tier 4 dodge, lightning kill, mouse aim, kill farming, layouts */
(function(){
const out={steps:[],data:{}};const rec=(name,ok,info)=>out.steps.push({name,ok:!!ok,info:ok?undefined:info});
function finish(){out.errors=window.__errs;const p=document.createElement('pre');p.id='__t';p.textContent='B64['+btoa(unescape(encodeURIComponent(JSON.stringify(out))))+']';document.body.appendChild(p)}
try{
 window.__noCamp=1;const DT=1/120;
 const fresh=d=>{localStorage.clear();readSave(1);cleanSave();readRun(1);SAVE.dsel=d||0;DIFF=d||0;save();startPlay();cut=null};
 const keys=()=>{for(const k in D)D[k]=0;for(const k in K)K[k]=0};
 const def=(s,t,h)=>({s,kind:'normal',goal:'climb',th:t||'meadow',name:'Test',haz:h||'',tall:true,chest:true,forge:false});
 const run=(sec,each)=>{let t=0;while(t<sec){if(each&&each(t)===true)break;step(DT);t+=DT}return t};
 const quiet=()=>{enemies=[];eshots=[];zones=[];gs.ck.rk=[];gs.ck.rt=1e9;gs.ck.wx=null;gs.ck.tip=1};
 const stage=(s,d,t,h)=>{fresh(d);keys();setupStage(s,def(s,t,h));cut=null;quiet();P.x=400;P.y=G;P.on=true;P.vy=0;P.hp=P.mh;P.st=P.ms};
 const c=()=>gs.ck;
 const hang=(x,h)=>{P.x=x;P.y=G-h;P.on=false;P.vy=0;c().face=1;c().go=1;c().fy=P.y;P.st=P.ms;P.hp=P.mh;P.hurt=0;c().hp=P.hp;run(2*DT)};
 /* every weapon: grab, climb, strike a foe, hang, drawn without error */
 const wr={};
 for(let w=0;w<WP.length;w++){stage(6,0);for(let k=0;k<WP.length;k++)SAVE.wf[k]=1;SAVE.wl=[w];stats();P.w=w;stats();P.st=P.ms;
  press('w');run(1.2);rel('w');const z=mk('zombie',P.x+40,P.y,{tm:99});z.vy=0;enemies.push(z);const zh=z.hp;P.f=1;press('e');run(.3,()=>{z.y=P.y;z.vy=0});rel('e');run(.5,()=>{z.y=P.y;z.vy=0});
  try{draw()}catch(e){wr[w]='draw threw '+e}
  wr[w]=wr[w]||{face:c().face,hit:+(zh-z.hp).toFixed(2),exp:+(WP[w].L.d*.6).toFixed(2),knives:knives.length,act:P.act}}
 out.data.weapons=wr;
 rec('with every weapon (sword, spear, axe, bow, daggers, rapier, trident) the hero climbs and the one-handed strike does 60% of the light damage; no arrow or knife leaves the hand',Object.values(wr).every(r=>r.face===1&&Math.abs(r.hit-r.exp)<.05&&r.knives===0),wr);
 stage(6,0);SAVE.race='vampire';if(!SAVE.races.includes('vampire'))SAVE.races.push('vampire');stats();P.hp=P.mh;P.st=P.ms;press('w');run(1.5);rel('w');let ok=true;try{draw()}catch(e){ok=false}
 rec('a vampire climbs too',ok&&c().face===1&&P.y<G-60,{y:P.y});
 /* Peril tier 4, isle 22, God: level 1, the fastest rocks */
 const dodge=gust=>{fresh(3);keys();TIER=4;setupStage(21,def(21));cut=null;quiet();const lv=c().lv;hang(400,300);c().rt=0;run(2*DT);c().rt=1e9;const r=c().rk[0];r.x=P.x;if(gust)c().wx={k:'gust',ph:'on',t:99,dir:-1,n:0};const h=P.hp;press('d');run(4,()=>!!r.gone);rel('d');TIER=0;return{lv,hit:P.hp<h,face:c().face}};
 const d0=dodge(0),d1=dodge(1);rec('at the top level (1.0: isle 22, God, tier 4) a rock aimed at the hero is still dodged by moving sideways, also against a gust',d0.lv===1&&!d0.hit&&!d1.hit&&d0.face===1&&d1.face===1,{d0,d1});
 /* a rock does the same damage on every difficulty */
 const rockD=d=>{stage(6,d);hang(400,300);c().rk.push({x:400,y:P.y-100,vx:0,vy:240,r:15,s:'fall',t:0,a:0,sd:1});const h=P.hp;run(1,()=>P.hp<h);return h-P.hp};
 const rd=[rockD(0),rockD(1),rockD(2),rockD(3)];rec('a rock costs 14 health on Easy, Normal, Hard and God',rd.every(v=>Math.abs(v-14)<.01),rd);
 /* lightning on a storm climb kills -> restart */
 stage(10,0,'storm','lightning');hang(400,300);P.hp=1;zones.push({bolt:1,x:P.x,r:44,t:.2,m:1.05,d:12/DIFM[DIFF]});run(.6,()=>{hz.t=99});
 rec('a lightning strike that kills on a storm climb starts the climb again',mode==='play'&&c().tries===1&&P.y===G&&P.hp===P.mh,{mode,tries:c().tries,y:P.y,hp:P.hp});
 /* mouse aim: the hero on the rock faces the pointer; no error */
 stage(6,0);hang(400,300);let ma='';try{sgSet('ctl','aim')}catch(e){ma='sgSet '+e}
 out.data.aim={sgAim:typeof sgAim==='function'?sgAim():'?',SGaim:SG.aim,ma};SG.aim=1;SG.pin=1;SG.px=100;P.f=1;run(.1);const fl=P.f;SG.px=700;run(.1);const fr=P.f;SG.aim=0;SG.pin=0;
 rec('with mouse aim the hero on the rock faces the pointer\'s side',fl===-1&&fr===1&&c().face===1,{fl,fr});
 /* killing an archer, dying, killing it again gives no second reward */
 fresh(0);keys();setupStage(6,def(6));cut=null;c().tip=1;c().rk=[];c().rt=1e9;c().wx=null;const a0=enemies.find(e=>e.ckP);const sp0=P.sp,k0=ST.kills;
 /* an elite archer with the 'shield' power (about 1 in 30) takes the blow on its shield: cleared, so one blow kills it */
 a0.hp=1;a0.esh=0;hurtFoe(a0,50,'H');run(.2);const sp1=P.sp,m1=mats.length+drops.length;
 P.hurt=0;P.hp=1;hurtP(50);run(1);const a1=enemies.find(e=>e.ckP);const had=!!a1;a1.hp=1;a1.esh=0;hurtFoe(a1,50,'H');run(.2);
 rec('an archer killed again after a restart gives no skill points and no loot a second time',sp1>sp0&&had&&!!a1.dead&&P.sp===sp1&&mats.length+drops.length<=m1,{sp0,sp1,sp2:P.sp,dead2:!!a1.dead,m1,m2:mats.length+drops.length});
 /* the ledges: in 300 layouts per level the longest way from one rest to the next always fits the bar */
 const worst={};for(const [s,d,t] of [[4,0,0],[12,1,0],[21,3,0],[21,3,4]]){DIFF=d;TIER=t;CUR=def(s);let wt=0,gap=0;
  for(let i=0;i<300;i++){const l=ckPlats();let px0=30,px1=770,py=G;for(const p of l){const a=p.x+12,b=p.x+p.w-12,dx=Math.max(0,a-px1,px0-b),dy=py-p.y,tm=dy/52+dx/100;if(tm>wt)wt=tm;if(dy>gap)gap=dy;px0=a;px1=b;py=p.y}}
  worst[s+'/'+d+'/'+t]={sec:+wt.toFixed(2),calm:+(wt*5).toFixed(1),allIce:+(wt*5*1.7).toFixed(1),gap}}
 TIER=0;DIFF=0;out.data.worst=worst;
 rec('the longest rest-to-rest climb costs under 50% of the bar in calm weather and under 85% if every second of it were an icy squall',Object.values(worst).every(w=>w.calm<50&&w.allIce<85),worst);
}catch(e){rec('threw',false,String(e&&e.stack||e))}
finish()})();
