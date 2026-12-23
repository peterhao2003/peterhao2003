/* Storm's Rage, step 3b of its build (the owner's secret thunder axe, weapon 7, switched on for this test): its held skill, Thunderfall ("6 bolts,
   then a jump and a smash down: a giant AoE, lightning on the cracked ground, a giant lightning explosion"). G held: the tap's bolt and five more,
   its name shown once and the long recharge; then a leap and a dive on to the closest foe (since 2026-12-22, the owner: "the final smash will smash
   where your mouse is. For non mouse mode, it will be the closest enemy."; storms-rage-aimfall.js checks where), a blue blast that hurts and dazes the
   foes near and not those far, cracks, and bolts striking along them. Let go of G early and the smash comes at once. Started in the air it works too; in water there is no leap. The
   skill is over every time, the hero is never hurt by it, and none of it is a storm zone. The held bolts go first to foes not yet struck. A dive
   that ends in water bursts there; on a ledge with nobody about it lands back on the ledge and strikes only along it. A foe below a ledge is aimed at fully (step
   3a's limit on aiming down is for a foe level with the hero). The axe's Earthshaker is unchanged. */
(function(){const out={steps:[],data:{}};const rec=(n,ok,info)=>out.steps.push({name:n,ok:!!ok,info:ok?undefined:info});
function finish(){out.errors=window.__errs;const p=document.createElement('pre');p.id='__t';p.textContent='B64['+btoa(unescape(encodeURIComponent(JSON.stringify(out))))+']';document.body.appendChild(p)}
try{window.__noCamp=1;window.__noFast=1;window.requestAnimationFrame=()=>0;window.__srOn=1;const DT=1/60;
 localStorage.clear();readSave(1);cleanSave();SAVE.wf={1:1,2:1,3:1,4:1,5:1,6:1,7:1};SAVE.wl=[7,2];SAVE.she='';save();readRun(1);startPlay();cut=null;enemies=[];
 setupStage(5,{s:5,kind:'normal',goal:'clear',th:'meadow',name:'T',haz:'',chest:false,forge:false});cut=null;enemies=[];gs.ev=null;eshots=[];zones=[];PL=[];fade=0;   /* one flat island every run */
 const keys=()=>{for(const k in D)D[k]=0;for(const k in K)K[k]=0};
 const foe=(x,y)=>{const e=mk('zombie',x,y===undefined?G:y,{tm:99});e.hp=e.mh=900;enemies.push(e);return e};
 const reset=(w,o)=>{keys();enemies=[];bolts=[];blasts=[];zones=[];pops=[];cracks=[];timers=[];pw=[];PL=[];P.w=w;stats();P.hp=P.mh;P.st=P.ms;P.x=500;P.y=G;P.on=true;P.vy=0;P.f=1;P.act='';P.sk0='';P.hk=0;P.gh=0;P.blk=0;P.dash=0;P.hurt=0;P.stun=0;P.e=0;P.did=0;
  P.cds=P.cds.map(()=>0);P.cdt=P.cdt.map(()=>0);P.acd=0;Object.assign(P,o||{})};
 /* play while G is held for hold s (or until let go by stop()), then up to max s in all; every new bolt, pop, blast and the lowest point seen */
 const play=(hold,max,stop,each)=>{const r={hd:0,hdx:[],sky:[],pops:[],big:null,miny:P.y,zb:0,pw:0,hp0:P.hp,end:null,t:0,land:null};const seen=new Set();let t=0,held=true;D.g=.15;
  while(t<max){if(held&&(t>=hold||(stop&&stop(r))))held=false;K.g=held?1:0;step(DT);t+=DT;if(each)each();
   for(const b of bolts)if(b.ft&&!seen.has(b)){seen.add(b);if(b.hd){r.hd++;r.hdx.push(Math.round(b.x))}else if(b.y0<=-10)r.sky.push({t,x:b.x,y:b.y})}
   for(const p of pops)if(!seen.has(p)){seen.add(p);r.pops.push(p.t)}
   for(const q of blasts)if(!seen.has(q)){seen.add(q);if(q.r>=150&&q.c===AUC[7][0]&&!r.big){r.big={t,x:q.x,y:q.y,r:q.r};r.st=enemies.map(o=>({s:o.s,tm:o.tm}))}}
   r.miny=Math.min(r.miny,P.y);r.pw=Math.max(r.pw,pw.length);r.zb=Math.max(r.zb,zones.filter(z=>z.bolt).length);if(P.srJ===4&&r.land===null)r.land={t,x:P.x,y:P.y};
   if(!P.sk0&&r.end===null){r.end=t;r.hpE=P.hp;if(!held)break}}
  keys();r.t=t;r.hp1=P.hp;r.sk0=P.sk0;r.srJ=P.srJ|0;r.hk=P.hk;r.cdt=P.cdt[P.w];return r};
 const hn=n=>pops=>pops.filter(t=>t===n).length;

 /* 1. Thunderfall in full, with foes ahead (the bolts find them) */
 reset(7);const FX=[760,820,890],F=FX.map(x=>foe(x));const R1=play(5,6,null,()=>F.forEach((o,i)=>o.x=FX[i]));out.data.full=R1;   /* the foes held where they stand: none walks up to hurt the hero */
 rec('G held: Thunderfall, with its own name shown once and its own long recharge',HNM[7]==='Thunderfall'&&hn('Thunderfall!')(R1.pops)===1&&HCD[7]>WP[7].cd&&Math.abs(R1.cdt-HCD[7]*P.cdm)<1e-9,{pops:R1.pops,cdt:R1.cdt,HCD:HCD[7]});
 rec('six bolts from the axe in all (the tap\'s and five more)',R1.hd===6,{hd:R1.hd});
 rec('three foes in a row: the tap strikes the nearest, the next two bolts the two not yet struck (passing over the one struck)',R1.hdx.slice(0,3).join()===FX.join(),{hdx:R1.hdx,FX});
 rec('then a leap (80 px or more up) and a landing on the closest foe',G-R1.miny>=80&&!!R1.land&&Math.abs(R1.land.x-FX[0])<3,{miny:R1.miny,land:R1.land});
 rec('where it lands, a giant blue blast',!!R1.big&&!!R1.land&&Math.abs(R1.big.x-R1.land.x)<2&&R1.big.r>=150,{big:R1.big,land:R1.land});
 rec('lightning on the cracked ground: the blow cracks it and four or more bolts strike along it after the landing',!!R1.land&&R1.sky.filter(b=>b.t>R1.land.t).length>=4&&cracks.some(k=>k.r>190&&k.z),{sky:R1.sky,land:R1.land});
 rec('the skill is over, the hero unhurt, and none of it a storm zone',R1.end!==null&&R1.sk0===''&&!R1.srJ&&!R1.hk&&R1.hpE===R1.hp0&&R1.zb===0,{end:R1.end,sk0:R1.sk0,srJ:R1.srJ,hp:[R1.hp0,R1.hpE],zb:R1.zb});
 /* 2. the blast: the closest foe hurt and dazed, one far from it not (no foe ahead, so the bolts go into the ground ahead; the foes stand behind, and he lands on the closest) */
 reset(7);const N=foe(350),Fr=foe(70);const hN=N.hp,hF=Fr.hp;const R2=play(5,6,r=>{K.d=1;return false},()=>{N.x=350;Fr.x=70});   /* right held: the hero faces away from them */
 const dN=hN-N.hp,dF=hF-Fr.hp,sN=R2.st&&R2.st[0];out.data.blast={dN,dF,sN,land:R2.land};
 rec('the blast hurts the closest foe, behind him, by at least its 44 and dazes it; a foe 280 px from there takes less than the blast (only the ground wave)',!!R2.land&&Math.abs(R2.land.x-350)<3&&dN>=SRK.sd&&!!sN&&sN.s==='stagger'&&dF<SRK.sd,out.data.blast);
 /* 3. let go of G after two bolts: the smash comes at once */
 reset(7);foe(760);const R3=play(5,6,r=>r.hd>=2);out.data.early=R3;
 rec('let go of G after two bolts: the leap and the smash come at once (two or three bolts, not six), and the skill is over',R3.hd>=2&&R3.hd<=3&&!!R3.land&&!!R3.big&&R3.sk0==='',{hd:R3.hd,land:R3.land,big:R3.big,sk0:R3.sk0});
 /* 4. started in the air */
 reset(7,{on:false,y:G-150,vy:0});foe(760);const R4=play(5,7);out.data.air=R4;
 rec('started in the air: six bolts, the smash on the ground, and the skill over',R4.hd===6&&!!R4.land&&Math.abs(R4.land.y-G)<1&&R4.sk0==='',{hd:R4.hd,land:R4.land,sk0:R4.sk0});
 /* 5. in water there is no leap: the blast bursts where the hero is, without cracks */
 {reset(7);const wi=wtIn;let R5;try{wtIn=()=>true;R5=play(5,6)}finally{wtIn=wi}out.data.wet=R5;
  rec('in water there is no leap: the blast bursts where the hero is, with no cracks, and the skill is over',G-R5.miny<20&&!!R5.big&&!cracks.some(k=>k.big)&&R5.sk0==='',{miny:R5.miny,big:R5.big,sk0:R5.sk0,cr:cracks.map(k=>({x:Math.round(k.x),y:Math.round(k.y),big:k.big,l:+k.l.toFixed(2)}))})}
 /* 5b. a dive that ends in water (the hero reaches water once the dive starts): the wet smash bursts there, not on the ground under the water */
 {reset(7);const wi=wtIn;let wet=false,R;try{wtIn=o=>o===P&&(wet||(wet=P.srJ===3));R=play(5,6)}finally{wtIn=wi}out.data.dive=R;
  rec('a dive that ends in water: the smash bursts where it met the water (no crack), not on the ground, and the skill is over',wet&&!!R.big&&R.big.y<G-40&&!cracks.some(k=>k.big)&&R.sk0==='',{wet,big:R.big,sk0:R.sk0,miny:R.miny})}
 /* 5c. Thunderfall on a ledge 150 px up: it lands back on the ledge, the bolts strike only along it, no ground wave, the ledge stays */
 {reset(7);const L={x:350,y:G-150,w:300,dead:0,warn:0,x0:350};PL=[L];P.y=L.y;P.on=true;const R=play(5,7);const xs=R.land?R.sky.filter(b=>b.t>R.land.t).map(b=>b.x):[];out.data.ledge={land:R.land,xs,pw:R.pw,dead:L.dead};
  rec('on a ledge: it lands back on the ledge, the bolts strike only along the ledge, no ground wave, and the ledge is not broken',!!R.land&&Math.abs(R.land.y-L.y)<1&&xs.length>=3&&xs.every(x=>x>L.x&&x<L.x+L.w)&&R.pw===0&&!L.dead&&R.sk0==='',out.data.ledge)}
 /* 6. a foe below a ledge is aimed at fully */
 {reset(7);PL=[{x:380,y:G-120,w:200,dead:0,warn:0,x0:380}];P.x=520;P.y=G-120;P.on=true;const o=foe(620),h=o.hp;D.g=.15;for(let i=0;i<30;i++){o.x=620;step(DT)}keys();for(let i=0;i<30;i++)step(DT);
  rec('standing on a ledge, a foe on the ground below and ahead is struck (the limit on aiming down is only for a foe level with the hero)',h-o.hp>=SRK.d,{dmg:h-o.hp})}
 /* 7. the axe's Earthshaker is unchanged */
 reset(2);const R7=play(5,6);const big7=cracks.filter(k=>k.r>110).length;out.data.axe={pops:R7.pops,big7,cdt:R7.cdt,hd:R7.hd};
 rec('the axe\'s Earthshaker is unchanged: its name, three slams, its own recharge, no lightning',hn('Earthshaker!')(R7.pops)===1&&big7===3&&Math.abs(R7.cdt-HCD[2]*P.cdm)<1e-9&&R7.hd===0&&!R7.sky.length,out.data.axe);
 rec('no error',!(window.__errs||[]).length,window.__errs);
}catch(e){rec('no error',0,String(e&&e.stack||e))}window.__srOn=0;finish()})();
