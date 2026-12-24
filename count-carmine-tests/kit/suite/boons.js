(function(){
const out={steps:[],data:{}};const rec=(name,ok,info)=>out.steps.push({name,ok:!!ok,info:ok?undefined:info});
function finish(){out.errors=window.__errs;const p=document.createElement('pre');p.id='__t';p.textContent='B64['+btoa(unescape(encodeURIComponent(JSON.stringify(out))))+']';document.body.appendChild(p)}
const near=(a,b,e)=>Math.abs(a-b)<=(e===undefined?.001:e);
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
 /* hold n copies of boon k (and nothing else) */
 const S=(k,n)=>{P.bo={};if(n)P.bo[k]=n;stats()};
 /* spies: the raw damage that reaches dmg(), and every hurtFoe call */
 const D0=dmg;let dl=[];window.dmg=function(o,a,c,cr){dl.push(a);return D0(o,a,c,cr)};
 const H0=hurtFoe;let hl=[];window.hurtFoe=function(o,a,k){hl.push({a,k});return H0(o,a,k)};
 const M=[0,1,1.5,2];

 /* each boon: v(n) = the measured effect with n copies (0 = none), want[n-1] = the effect a copy count must give, and the numbers its card must print */
 const T={
  haste:{v:n=>{S('haste',n);return P.spd},rel:1,want:[.12,.18,.24],txt:['12%','18%','24%']},
  might:{v:n=>{S('might',n);return P.mul},rel:1,want:[.15,.225,.3],txt:['15%','22.5%','30%']},
  vigor:{v:n=>{S('vigor',n);return P.mh},want:[25,37.5,50],tol:.5,txt:['25','12.5','50']},
  leech:{v:n=>{stage(7);S('leech',n);P.hp=10;const o=foe('goblin',700);kill(o);return P.hp},want:[3,4.5,6],txt:['3','4.5','6']},
  thrift:{v:n=>{S('thrift',n);return P.cdm},less:1,want:[.2,.3,.4],txt:['20%','30%','40%']},
  skin:{v:n=>{S('skin',n);return P.red},less:1,want:[.12,.18,.24],txt:['12%','18%','24%']},
  lust:{v:n=>{stage(7);S('lust',n);P.crit=0;P.lust=4;P.cbn=0;const o=foe('skeleton',700);o.hp=o.mh=1e6;dl=[];hurtFoe(o,10,'L');return dl[0]},rel:1,want:[.25,.375,.5],txt:['25%','37.5%','50%']},
  combo:{v:n=>{stage(7);S('combo',n);P.crit=0;P.cbn=20;const o=foe('skeleton',700);o.hp=o.mh=1e6;dl=[];hurtFoe(o,10,'L');return dl[0]},rel:1,want:[.4,.6,.8],txt:['40%','60%','80%']},
  combo1:{k:'combo',v:n=>{stage(7);S('combo',n);P.crit=0;P.cbn=1;const o=foe('skeleton',700);o.hp=o.mh=1e6;dl=[];hurtFoe(o,10,'L');return dl[0]},rel:1,want:[.04,.06,.08],txt:['4%','6%','8%']},
  lungs:{v:n=>{S('lungs',n);return P.ms},want:[30,45,60],txt:['30','45','60']},
  lungs2:{k:'lungs',v:n=>{S('lungs',n);return P.sr},rel:1,want:[.25,.375,.5],txt:['25%','37.5%','50%']},
  greed:{v:n=>{S('greed',n);return P.spb},want:[.25,.375,.5],txt:['25%','37.5%','50%']},
  burn:{v:n=>{stage(7);S('burn',n);P.ember=0;const o=foe('skeleton',700);o.hp=o.mh=1e6;o.bn=0;hurtFoe(o,1,'H');return o.bn||0},want:[3,4.5,6],txt:['3 seconds','4.5 seconds','6 seconds']},
  wall:{v:n=>{S('wall',n);return pwin()},want:[.04,.06,.08],txt:['0.04 s','0.06 s','0.08 s']},
  wall2:{k:'wall',v:n=>{S('wall',n);return sm()},less:1,want:[.4,.6,.8],txt:['40%','60%','80%']},
  reach:{v:n=>{/* the farthest a sword jab still lands, found by stepping a foe away 1 px at a time */stage(7);S('reach',n);P.w=0;P.sb=0;P.air=0;let far=0;
   for(let d=60;d<200;d++){enemies=[];const o=foe('skeleton',400+d);o.hp=o.mh=1e6;o.guard=0;P.x=400;P.f=1;hl=[];strike('L');if(hl.length)far=d}return far},want:[12,18,24],tol:1,txt:['15%','22.5%','30%']},
  quick:{v:n=>{S('quick',n);return P.aspd},rel:1,want:[.12,.18,.24],txt:['12%','18%','24%']},
  shock:{v:n=>{stage(7);S('shock',n);pw=[];parryFx(P.x,P.y-30);return pw.length?pw[0].d+pw[1].d:0},want:[36,54,72],txt:['50%','twice']},
  yank:{v:n=>{stage(7);S('yank',n);const o=foe('skeleton',600);o.guard=0;o.s='idle';o.tm=0;parryFx(P.x,P.y-30);return o.s==='stagger'&&Math.abs(o.x-P.x)<60?o.tm:0},want:[.7,1.05,1.4],txt:['0.7','1.05','1.4']},
  trail:{v:n=>{stage(7);S('trail',n);P.w=0;stats();safe();P.dcd=0;P.dash=0;ground(300);P.f=1;const o=foe('skeleton',360);o.hp=o.mh=1e6;o.guard=0;hl=[];press('c');step(DT);rel('c');run(.4);return hl.filter(h=>h.k==='L').reduce((s,h)=>s+h.a,0)},want:[9,13.5,18],txt:['9','13.5','18']},
  trail2:{k:'trail',v:n=>{stage(7);S('trail',n);P.w=1;stats();safe();P.dcd=0;P.dash=0;ground(300);P.f=1;const o=foe('skeleton',360);o.hp=o.mh=1e6;o.guard=0;hl=[];press('c');step(DT);rel('c');run(.4);return hl.filter(h=>h.k==='L').reduce((s,h)=>s+h.a,0)},want:[5,7.5,10],txt:['+5','+7.5','+10']},
  /* Splitting Shots: count the extra projectiles in units of one full-damage projectile */
  split:{v:n=>{stage(7);S('split',n);P.w=0;stats();P.sk.kni=0;knives=[];throwQ();return knives.reduce((s,k)=>s+k.d,0)/6},want:[1,1.5,2],txt:['One more arrow, knife or blood orb','half damage','full damage']},
  split2:{k:'split',v:n=>{stage(7);S('split',n);P.w=3;stats();P.lock=null;knives=[];P.bqN=9;strike('L');return knives.reduce((s,k)=>s+k.d,0)/WP[3].L.d},want:[1.25/1.65*1.25,1.25/1.65*1.25,1.25/1.65*1.25]}   /* the reworked bow: a tap deals 1.25/1.65 x 1.25 (about 0.947: the tap that made a full draw 65% more, then the owner's +25% for the light shot) and a light shot lets at most 3 arrows fly, so every copy past the first adds nothing to it */,
  split3:{k:'split',v:n=>{stage(7);SAVE.race='vampire';P.w=5;S('split',n);P.sk.kni=0;knives=[];throwQ();const r=knives.reduce((s,k)=>s+k.d,0)/7;SAVE.race='human';stats();return r},want:[1,1.5,2]},
  /* Cloud Boots: the boon's air jumps, each counted as (its launch speed / a full air jump's)^2, i.e. by height */
  hop:{v:n=>{stage(7);S('hop',n);const base=2;let h=0;keys();ground(400);press('w');step(DT);rel('w');step(DT);
   for(let j=0;j<6;j++){safe();P.y=G-300;P.on=false;P.vy=0;const jc=P.jc;press('w');step(DT);rel('w');step(DT);if(P.jc===jc)break;if(P.jc>base)h+=Math.pow(-(P.vy-1800*2*DT)/520,2)}
   return h},want:[1,1.5,2],tol:.08,txt:['One more jump in the air','half as high','full height']},
  dcan:{v:n=>{stage(7);S('dcan',n);safe();P.dcd=0;P.dash=0;ground(400);P.act='H';P.e=0;P.st=50;press('c');step(DT);rel('c');return P.dash>0?50-P.st:-1},abs:1,want:[22,11,0],tol:.6,txt:['half the stamina','no stamina']}};
 /* gravity used by the jump spy above: read it from one free-fall step */
 stage(7);ground(400);P.y=G-300;P.on=false;P.vy=0;keys();step(DT);const g1=P.vy/DT;out.data.grav=g1;
 T.hop.v=n=>{stage(7);S('hop',n);let h=0;keys();ground(400);press('w');step(DT);rel('w');step(DT);
   for(let j=0;j<6;j++){safe();P.y=G-300;P.on=false;P.vy=0;const jc=P.jc;press('w');step(DT);rel('w');if(P.jc===jc)break;if(P.jc>2)h+=Math.pow(-(P.vy-g1*DT)/520,2)}
   return h};
 const res={};
 for(const id in T){const t=T[id],k=t.k||id,v=[0,1,2,3].map(n=>{const r=t.v(n);return r});
  const eff=v.slice(1).map(x=>t.abs?x:t.rel?x/v[0]-1:t.less?1-x/v[0]:x-v[0]);res[id]={v,eff};
  if(id==='dcan'){rec('Dash Cancel: no dash out of a heavy attack without it; with 1/2/3 copies it costs 22 / 11 / 0 stamina',v[0]===-1&&eff.every((x,i)=>near(x,t.want[i],t.tol)),{v})}
  else rec(id+': 1/2/3 copies give '+t.want.join(' / ')+' (1x / 1.5x / 2x)',eff.every((x,i)=>near(x,t.want[i],t.tol||.001)),{v,eff});
  if(t.txt){const d=bdesc(k).replace(/<[^>]+>/g,'');rec(id+': the card prints '+t.txt.join(', '),t.txt.every(s=>d.includes(s)),d)}}
 out.data.res=res;

 /* every boon is in this test, and every boon stacks to exactly 3 */
 const covered=new Set(Object.keys(T).map(id=>T[id].k||id));
 rec('every boon is measured (the cursed ones: cursed-boons.js)',Object.keys(BOONS).every(k=>BOONS[k].cu||covered.has(k)),Object.keys(BOONS).filter(k=>!BOONS[k].cu&&!covered.has(k)));
 rec('every boon stacks to 3 (a cursed one is taken once) and says what copies 2 and 3 add',Object.values(BOONS).every(b=>b.cu?b.max===1&&b.x.length===0:b.max===3&&b.x&&b.x.length===2),0);

 /* Hearty Meal's pickup heal: 25, then 12.5, then 12.5 (what each copy adds to max health) */
 stage(7);P.bo={};stats();const heals=[];for(let i=0;i<3;i++){P.hp=10;takeBoon('vigor');heals.push(P.hp-10)}
 rec('Hearty Meal heals 25, then 12.5, then 12.5 when taken',near(heals[0],25)&&near(heals[1],12.5)&&near(heals[2],12.5),heals);

 /* Hot Iron and the ember relic: an ember hit never shortens a longer boon fire */
 stage(7);S('burn',3);P.ember=1;{const o=foe('skeleton',700);o.hp=o.mh=1e6;hurtFoe(o,1,'H');const a=o.bn;hurtFoe(o,1,'L');const b=o.bn;S('burn',0);P.ember=1;const o2=foe('skeleton',700);o2.hp=o2.mh=1e6;hurtFoe(o2,1,'L');
  rec('ember relic: light hits still burn 3 s and never cut a 6 s Hot Iron fire short',near(a,6)&&near(b,6)&&near(o2.bn,3),{a,b,e:o2.bn})}

 /* no 4th copy: not offered, not taken, not sold */
 stage(7);P.bo={};for(const k in BOONS)P.bo[k]=3;stats();
 rec('a boon held 3 times is never offered (all at 3: no offer at all)',rollBoons(3).length===0,rollBoons(3));
 P.bo={might:3};stats();let seen=0;for(let i=0;i<400;i++)if(rollBoons(3).includes('might'))seen++;
 let twos=0;P.bo={might:2};for(let i=0;i<400;i++)if(rollBoons(3).includes('might'))twos++;
 rec('Whetstone at 3 is never in 400 offers, at 2 it still is',seen===0&&twos>0,{seen,twos});
 P.bo={might:3};stats();const m3=P.mul;rec('takeBoon refuses a 4th copy',takeBoon('might')===false&&P.bo.might===3&&P.mul===m3);
 CUR.shop=[{k:'boon',id:'might',cost:1,sold:0}];P.sp=50;buy(0);
 rec('the shop will not sell a 4th copy',P.bo.might===3&&!CUR.shop[0].sold&&P.sp===50,{bo:P.bo.might,sp:P.sp});

 /* the cards: copies held and what the next copy adds */
 stage(7);P.bo={haste:1,might:3};stats();BOFF={ids:['haste','might','vigor'],done:''};pending=true;menuOpen=true;mtab='next';render();
 const bnT=$('bnl').textContent,blT=$('bll').textContent;
 rec('offer cards show how many of 3 you have and the next copy',/Boon · 1 of 3/.test(bnT)&&/x2 \(next\): \+18% in all/.test(bnT)&&/Boon · 3 of 3/.test(bnT)&&/You have all 3/.test(bnT)&&/Boon · 0 of 3/.test(bnT),bnT.slice(0,900));
 rec('the boon list shows copies held',blT.includes('Boon · 1 of 3')&&blT.includes('Boon · 3 of 3')&&blT.includes('Not taken yet'),blT.slice(0,500));
 CUR.shop=[{k:'boon',id:'haste',cost:1,sold:0},{k:'boon',id:'might',cost:1,sold:0}];CUR.goal='rest';mode='play';mtab='shop';render();const shT=$('shl').textContent;
 rec('the shop card shows copies held, the next copy, and a full boon is at its "Highest level"',shT.includes('Boon · 1 of 3')&&shT.includes('x2 (next)')&&shT.includes('Highest level'),shT.slice(0,900));
 mtab='run';render();const rl=$('tab-run').textContent;rec('the run tab shows 1 of 3 and 3 of 3',rl.includes('Boon · 1 of 3')&&rl.includes('Boon · 3 of 3'),rl.slice(0,400));
 menuOpen=false;$('menu').hidden=true;

 /* an old run: Whetstone and Hearty Meal held 4 times, an offer that holds both */
 fresh();P.bo={might:4,vigor:4,haste:2,split:2};let r=runSnap('b');r.bf={ids:['might','vigor','haste'],done:''};RUN=JSON.parse(JSON.stringify(r));resumeRun();
 rec('an old run with 4 copies continues: clamped to 3, the other boons kept',P.bo.might===3&&P.bo.vigor===3&&P.bo.haste===2&&P.bo.split===2,P.bo);
 rec('its saved offer drops the boons that are now full',BOFF&&BOFF.ids.join()==='haste',BOFF);
 rec('its numbers are the 3-copy (2x) ones',near(P.mul/(function(){const b=P.bo;P.bo={};stats();const m=P.mul;P.bo=b;stats();return m})()-1,.3),P.mul);
 fresh();P.bo={might:4,vigor:4};r=runSnap('b');r.bf={ids:['might','vigor'],done:''};RUN=JSON.parse(JSON.stringify(r));resumeRun();
 rec('an old offer of only full boons is dropped, so the way on is not locked',BOFF===null,BOFF);
 fresh();P.bo={might:4,vigor:4,lust:2};r=runSnap('a');RUN=JSON.parse(JSON.stringify(r));resumeRun();for(const k in D)D[k]=0;
 for(let i=0;i<600;i++){P.hp=P.mh;step(DT);if(i%30===0)draw()}
 rec('an old 4-copy run plays 5 s and draws without errors',!(window.__errs||[]).length&&isFinite(P.x)&&P.bo.might===3,window.__errs);
 /* bm itself never goes past 2x, even on a raw 4 */
 P.bo.might=4;rec('a raw 4th copy still counts as 2x',bm('might')===2);
}catch(err){rec('harness ran without throwing',false,String(err&&err.stack||err))}
finish()})();
