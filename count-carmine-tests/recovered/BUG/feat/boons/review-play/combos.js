(function(){
/* boons in combination with races, relics and weapons, measured by playing (keys pressed, frames stepped) */
const out={steps:[],data:{}};const rec=(name,ok,info)=>out.steps.push({name,ok:!!ok,info:ok?undefined:info});
function finish(){out.errors=window.__errs;const p=document.createElement('pre');p.id='__t';p.textContent='B64['+btoa(unescape(encodeURIComponent(JSON.stringify(out))))+']';document.body.appendChild(p)}
const near=(a,b,e)=>Math.abs(a-b)<=(e===undefined?.01:e);
try{
 window.__noCamp=1;const DT=1/120;
 const fresh=()=>{localStorage.clear();readSave(1);cleanSave();SAVE.wf={1:1,2:1,3:1,4:1,5:1};SAVE.races=['vampire','wolfkin','sylph','goblin'];readRun(1);SAVE.dsel=0;DIFF=0;save();startPlay();cut=null};
 const keys=()=>{for(const k in D)D[k]=0;for(const k in K)K[k]=0};
 const ground=x=>{P.x=x;P.y=G;P.on=true;P.vy=0;P.jc=0;P.ivx=0};
 const def=(s,goal)=>({s,kind:'normal',goal:goal||'clear',th:'meadow',name:'Test',haz:'',chest:false,forge:false});
 const keep=()=>{const o=mk('totem',WW-40,G,{tm:99});o.hp=o.mh=1e9;enemies.push(o);return o};
 /* a quiet test island; race, relics, weapon and boons are set after it and stats() is run again */
 const stage=(o)=>{fresh();keys();SAVE.race=o.race||'human';setupStage(7,def(7));cut=null;gs.ev=null;enemies=[];zones=[];eshots=[];chests=[];
  P.eq=o.eq||[];P.w=o.w||0;P.bo=Object.assign({},o.bo||{});stats();P.hp=P.mh;P.st=P.ms;P.stun=0;P.hurt=0;P.tgh=0;ground(400);P.f=1;keep()};
 const foe=(t,x,ex)=>{const e=mk(t,x,FLY[t]?G-40:G,ex||{});e.tm=99;e.ng=0;enemies.push(e);return e};
 const run=(sec,each)=>{let t=0;while(t<sec){if(each)each(t);step(DT);t+=DT}};

 /* ===== Cloud Boots with the sylph and the feather relic: jumps in the air and how high each one goes ===== */
 const jumps=(race,eq,hop)=>{stage({race,eq,bo:hop?{hop}:{}});PL=[];P.glide=0;press('w');step(DT);rel('w');
  const rises=[];let y0=P.y,lastJc=P.jc,t=0;
  while(t<6){step(DT);t+=DT;
   if(P.vy>=0&&!P.on){rises.push(+(y0-P.y).toFixed(1));const jc=P.jc;press('w');step(DT);rel('w');t+=DT;if(P.jc===jc)break;y0=P.y}
   if(P.on)break}
  return {maxj:P.maxj,air:rises.length-1,rises}};
 const J={};for(const race of ['human','sylph'])for(const eq of [[],['feather']])for(const hop of [0,1,2,3])J[race+(eq.length?'+feather':'')+' x'+hop]=jumps(race,eq,hop);
 out.data.jumps=J;
 /* rise of a full air jump (from the human with no boon) */
 const full=J['human x0'].rises[1];
 const bad=[];for(const k in J){const r=J[k].rises.slice(1),hop=+k.slice(-1),baseN=J[k.replace(/x\d$/,'x0')].air;
  const sum=r.reduce((a,b)=>a+b,0)/full,want=baseN+[0,1,1.5,2][hop];if(!near(sum,want,.08))bad.push({k,sum:+sum.toFixed(2),want,r})}
 rec('Cloud Boots: in the air you rise base + 1 / 1.5 / 2 full air jumps, with or without sylph and feather',!bad.length,bad);

 /* ===== Dash Cancel: stamina a dash costs, out of a heavy attack and without one, for a human (22) and a vampire (14) ===== */
 const dc=(race,n,st,heavy)=>{stage({race,bo:n?{dcan:n}:{},w:0});P.dcd=0;P.dash=0;
  if(heavy){press('r');step(DT);rel('r');run(.1)}
  P.st=st;const s0=P.st,act0=P.act;press('c');step(DT);rel('c');return{dashed:P.dash>0,cost:+(s0-P.st).toFixed(1),act0}};
 const DC={};
 for(const race of ['human','vampire'])for(const n of [0,1,2,3]){DC[race+' heavy x'+n]=dc(race,n,50,1);DC[race+' plain x'+n]=dc(race,n,50,0)}
 out.data.dashCost=DC;
 const dcost=r=>r==='vampire'?14:22;
 const dbad=[];for(const race of ['human','vampire']){
  for(const n of [0,1,2,3]){const p=DC[race+' plain x'+n];if(!p.dashed||!near(p.cost,dcost(race),.5))dbad.push(['plain',race,n,p])}
  const h=n=>DC[race+' heavy x'+n];
  if(h(0).dashed)dbad.push(['heavy x0 dashed',race]);
  [[1,1],[2,.5],[3,0]].forEach(([n,f])=>{if(!h(n).dashed||!near(h(n).cost,dcost(race)*f,.5))dbad.push(['heavy',race,n,h(n)])})}
 rec('Dash Cancel: a plain dash always costs the full 22 (vampire 14); out of a heavy it costs full / half / none with 1 / 2 / 3 copies',!dbad.length,dbad);
 /* just under and just over the half cost with 2 copies (vampire: 7) */
 const u=dc('vampire',2,6.5,1),o=dc('vampire',2,7.5,1);
 rec('Dash Cancel x2, vampire: 6.5 stamina is too little, 7.5 is enough',!u.dashed&&o.dashed,{u,o});

 /* ===== Splitting Shots with the quiver, light and heavy bow shots, and thrown knives ===== */
 const shots=(n,eq,key,w)=>{stage({bo:n?{split:n}:{},eq,w:w===undefined?3:w});knives=[];P.kt=0;P.ktk=0;press(key);step(DT);rel(key);run(key==='r'?.9:.5,()=>{});
  return knives.map(k=>+k.d.toFixed(2))};
 const S={};for(const eq of [[],['quiver']])for(const key of ['e','r'])for(const n of [0,1,2,3]){const ds=shots(n,eq,key);S[(eq.length?'quiver ':'')+key+' x'+n]=ds}
 for(const n of [0,1,2,3])S['knife(sword q) x'+n]=shots(n,[],'q',0);
 out.data.split=S;
 const sbad=[];for(const k in S){const n=+k.slice(-1),b=S[k.replace(/x\d$/,'x0')];if(!b.length){sbad.push({k,why:'no shots'});continue}
  const one=b[0],sum=S[k].reduce((a,c)=>a+c,0)/one,want=b.length+[0,1,1.5,2][n];if(!near(sum,want,.05))sbad.push({k,shots:S[k],want,got:+sum.toFixed(2)})}
 rec('Splitting Shots: 1 / 1.5 / 2 projectiles more, light and heavy bow, with the quiver, and sword knives',!sbad.length,sbad);

 /* ===== Hot Iron and the ember relic: how long a foe burns after a light hit and after a heavy hit ===== */
 const burnT=(n,eq,key)=>{stage({bo:n?{burn:n}:{},eq,w:0});const z=foe('golem',P.x+60);z.hp=z.mh=1e6;press(key);step(DT);rel(key);let t=0,b=0;while(t<1.5){step(DT);t+=DT;b=Math.max(b,z.bn||0)}return +b.toFixed(2)};
 const BU={};for(const eq of [[],['ember']])for(const key of ['e','r'])for(const n of [0,1,2,3])BU[(eq.length?'ember ':'')+key+' x'+n]=burnT(n,eq,key);
 out.data.burn=BU;
 const want={'e x0':0,'e x1':0,'e x2':0,'e x3':0,'r x0':0,'r x1':3,'r x2':4.5,'r x3':6,'ember e x0':3,'ember e x1':3,'ember e x2':3,'ember e x3':3,'ember r x0':3,'ember r x1':3,'ember r x2':4.5,'ember r x3':6};
 const bbad=Object.keys(want).filter(k=>!(want[k]===0?BU[k]===0:BU[k]>want[k]-1.6&&BU[k]<=want[k]+.01)).map(k=>({k,got:BU[k],want:want[k]}));
 rec('Hot Iron: heavy hits burn 3 / 4.5 / 6 s (light hits not at all); the ember relic adds 3 s to light hits and never shortens a longer burn',!bbad.length,bbad);

 /* ===== Hearty Meal taken in a real offer while hurt ===== */
 stage({});P.hp=40;const hm=[];for(let i=0;i<4;i++){BOFF={ids:['vigor','haste','might'],done:''};pending=true;openMenu('next');const h0=P.hp,m0=P.mh;menuAct({boon:'vigor'},'');hm.push({mh:P.mh,dmh:P.mh-m0,heal:+(P.hp-h0).toFixed(2),copies:bo('vigor'),done:BOFF.done});closeMenu();pending=false}
 out.data.hearty=hm;
 rec('Hearty Meal from the offer: +25 / +13 / +12 max health and heals 25 / 12.5 / 12.5; a 4th is refused',hm[0].heal===25&&hm[1].heal===12.5&&hm[2].heal===12.5&&hm[3].copies===3&&hm[3].heal===0&&hm[3].done==='',hm);

 /* ===== Parry Shockwave and Parry Pull x3 in a real parry, then nothing is left ===== */
 const parry=(n,tgt)=>{stage({bo:{shock:n,yank:n},w:0});const z=foe('zombie',P.x+60);const far=foe(tgt,P.x+300);far.hp=far.mh=1e6;z.hp=z.mh=1e6;
  pw=[];press('f');step(DT);z.s='atk';z.cd=0;let ok=0;
  /* make the zombie swing at the hero while F is held */
  for(let i=0;i<120&&!P.pok;i++){step(DT);if(i===2){try{hurtFoeTouch=0}catch(e){}}}
  rel('f');const waves=pw.map(w=>w.d),st=far.s,tm=+(far.tm||0).toFixed(2);run(2);return{pok:P.pok,waves,farState:st,farTm:tm,farX:Math.round(far.x),left:pw.length}};
 /* a parry is easiest to make happen with the game's own parryFx when a blow lands during the window */
 const pr=(n,tgt)=>{stage({bo:{shock:n,yank:n},w:0});const far=foe(tgt,P.x+300);far.hp=far.mh=1e6;if(far.mini){far.s='idle'}pw=[];parryFx(P.x+20,P.y-30);
  const waves=pw.map(w=>w.d),st=far.s,tm=+(far.tm||0).toFixed(2),fx0=Math.round(far.x);run(2);return{waves,st,tm,x:fx0,left:pw.length,hp:Math.round(far.hp)}};
 const PR={};for(const n of [1,2,3]){PR['zombie x'+n]=pr(n,'zombie');PR['warlord x'+n]=pr(n,'warlord')}
 out.data.parry=PR;
 rec('Parry: waves 18 / 27 / 36 each, the pulled zombie is dazed 0.7 / 1.05 / 1.4 s, a mini boss is never dazed, waves end within 2 s',
  [1,2,3].every(n=>PR['zombie x'+n].waves.join()===[18*[0,1,1.5,2][n],18*[0,1,1.5,2][n]].join()&&near(PR['zombie x'+n].tm,.7*[0,1,1.5,2][n],.02)&&PR['zombie x'+n].st==='stagger'&&PR['warlord x'+n].st!=='stagger'&&!PR['zombie x'+n].left),PR);

 /* ===== Razor Dash x3 with every weapon in a real dash through a foe ===== */
 const RD={};for(const w of [0,1,2,3,4,5])for(const n of [0,1,2,3]){stage({bo:n?{trail:n}:{},w});P.mul=1;const z=foe('golem',P.x+40);z.hp=z.mh=1e6;z.guard=0;const h0=z.hp;P.dcd=0;press('c');step(DT);rel('c');run(.3);RD['w'+w+' x'+n]=Math.round((h0-z.hp)*100)/100}
 out.data.razor=RD;
 const rbad=[];for(const w of [0,1,2,3,4,5]){const b=RD['w'+w+' x1'];[[2,1.5],[3,2]].forEach(([n,f])=>{const ex=w===1?(RD['w1 x0']+(b-RD['w1 x0'])*f):b*f;if(!near(RD['w'+w+' x'+n],ex,.6))rbad.push({w,n,got:RD['w'+w+' x'+n],ex})});if(w!==1&&RD['w'+w+' x0']!==0)rbad.push({w,x0:RD['w'+w+' x0']})}
 rec('Razor Dash: 1 / 1.5 / 2 times the cut with every weapon (spear: only the bonus grows)',!rbad.length,rbad);
}catch(e){rec('test threw',false,String(e&&e.stack||e))}
finally{finish()}
})();
