/* Storm's Rage in water (2026-12-21), the owner: "when a storm's rage is in water using any skill except light atk will shock the water. The axe will have
   lighting coming out of it a small aoe wherever it strikes. When inside the water, throwing a lighting bolt will split into 3 and hit wherever you aim.
   When you throw the axe there will be a tiny lighting bolt doing a 360 small aoe where it goes. When stuck inside an enemy, it will repeatedly shock
   them, increasing the stun to 4 seconds. The g and ariel smash inside the water will be both 35% bigger and do some damage throughout the entire body of
   water." Checked on a flooded island, each beside the same on dry land: the heavy attack's shock, reaching past the blow; none from a light attack or
   the fists; Thunderbolt's three bolts, the two at the sides curving to foes near the aim, a foe struck by one of them at most, and the whole water taking a little (not a foe on a dry ledge, nor a flyer
   above); Thunderfall's smash and the Air Smash 35% wider with the same damage, then the whole water; an Air Smash landing on a dry ledge as before; the
   shock round the flying axe, once a way, out and home; the axe stuck in a foe shocking it 8 times in 4 s, the stun as long; a mini boss shocked but not
   stunned, and killed by a shock (its finisher plays, the axe home); a raised guard not broken by a small shock, no hit-stop from one, a storm's charge
   counting for it; the hero never hurt; the HUD's icon; and in the sea nothing throws. */
(function(){const out={steps:[],data:{}};const rec=(n,ok,info)=>out.steps.push({name:n,ok:!!ok,info:ok?undefined:info});
function finish(){window.__noCamp=1;out.errors=window.__errs;const p=document.createElement('pre');p.id='__t';p.textContent='B64['+btoa(unescape(encodeURIComponent(JSON.stringify(out))))+']';document.body.appendChild(p)}
try{window.__noCamp=1;window.__noFast=1;window.requestAnimationFrame=()=>0;window.__srOn=1;const DT=1/60;
 const own=(n,f)=>{try{return f()}catch(e){rec(n,false,{err:String(e&&e.stack||e).slice(0,400)});return undefined}};
 const W=typeof SRW==='object'?SRW:{r:0,d:-1,x:0,fan:.22,big:0,sb:-1,sm:-1,sa:-1,ar:0,ad:-1,zn:-1,zi:.5,zd:-1,st:-1};   /* its numbers (none on an older build: each check then fails on its own) */
 const Z=(o,d)=>typeof srZap==='function'?srZap(o,d):null;
 const isle=wet=>{setupStage(5,{s:5,kind:'normal',goal:'clear',th:wet?'lagoon':'meadow',name:'T',haz:wet?'flood':'',chest:false,forge:false});cut=null;enemies=[];gs.ev=null;eshots=[];zones=[];PL=[];fade=0};
 const fresh=()=>{localStorage.clear();readSave(1);cleanSave();SAVE.wf={1:1,2:1,3:1,4:1,5:1,6:1,7:1};SAVE.wl=[7,2];SAVE.she='';save();readRun(1);startPlay();cut=null;SCN=null;isle(false)};
 const keys=()=>{for(const k in D)D[k]=0;for(const k in K)K[k]=0};
 const foe=(x,y,t)=>{const e=mk(t||'zombie',x,y===undefined?G:y,{tm:99});e.hp=e.mh=900;e.s='idle';e.tm=99;e.rev=1;e.px0=x;e.py0=y===undefined?G:y;enemies.push(e);return e};   /* px0,py0: held there */
 const lost=o=>+(o.mh-o.hp).toFixed(3),near=(a,b)=>Math.abs(a-b)<.01;
 let wetNow=null;const reset=(wet,o)=>{if(wet!==wetNow){isle(wet);wetNow=wet}keys();enemies=[];bolts=[];blasts=[];zones=[];pops=[];cracks=[];timers=[];knives=[];eshots=[];drops=[];pw=[];PL=[];P.w=7;stats();P.hp=P.mh=5000;P.st=P.ms;P.x=300;P.y=G;P.on=true;P.vy=0;P.f=1;
  P.act='';P.sk0='';P.hk=0;P.gh=0;P.blk=0;P.dash=0;P.hurt=0;P.stun=0;P.e=0;P.did=0;P.dzk='';P.dg=2;P.cds=P.cds.map(()=>0);P.cdt=P.cdt.map(()=>0);P.acd=0;P.drop=0;P.srJ=0;P.hs=[];P.wtAir=99;
  P.srX=null;P.srW=0;P.srQ=0;P.srF=0;P.srChg=0;P.srGs=gs;P.cmb=0;P.hv=0;P.sv=0;P.lat=9;hst=0;Object.assign(P,o||{});if(wet!==(wtY()!==null))throw new Error('the flood did not take')};
 const lying=x=>({s:'floor',h:1,x:x===undefined?60:x,y:G,a:1.05,sd:1,vx:0,vy:0,on:true,t:0,dd:0,hit:[],o:null,f0:1,dx:0,dy:0,el:0});
 const tk=n=>{for(let i=0;i<(n||1);i++){step(DT);for(const e of enemies)if(e.px0!==undefined&&!e.free){e.x=e.px0;if(FLY[e.t])e.y=e.py0}}};
 const run=(s,f)=>{for(let t=0,i=0;t<s-1e-9;t+=DT,i++){if(f&&f(i))return i;tk(1)}return -1};
 const mu=()=>P.mul;   /* the hero's damage multiplier */
 /* every bolt drawn, to count Thunderbolt's own (w 1 forked in water, 1.25 with a glow on land) */
 let bl=[];const SB=srBolt;srBolt=function(x0,y0,x,y,o){bl.push(Object.assign({x0,y0,x,y},o));return SB(x0,y0,x,y,o)};
 fresh();let hero=[];const heroOk=n=>{if(P.hp<5000)hero.push({n,hp:P.hp})};

 /* 1-4: the heavy attack (its own blow reaches 118 px; the shock 90 px round a point 70 px ahead) */
 const heavy=(wet,key,o)=>{reset(wet,o);const a=foe(360),b=foe(454),c=foe(472),d=foe(454,G-100,'bat');D[key]=.15;run(.9);heroOk('heavy');return{a:lost(a),b:lost(b),c:lost(c),d:lost(d)}};
 own('1',()=>{const w=heavy(true,'r'),l=heavy(false,'r'),h=WP[7].H.d*mu();out.data.heavy={w,l};
  rec('1. the heavy attack in water: the foe it strikes takes its blow and the shock (more, as it is stunned by then), a foe just past the blade takes the shock alone, one farther none, a flyer above the water none',
   near(w.a,h+W.d*1.6*mu())&&near(w.b,W.d*mu())&&w.c===0&&w.d===0,{w,h});
  rec('2. on dry land the heavy attack is as before: its blow, and nothing past it',near(l.a,h)&&l.b===0&&l.c===0,{l,h})});
 own('3',()=>{const w=heavy(true,'e');rec('3. a light attack in water does not shock it',near(w.a,WP[7].L.d*mu())&&w.b===0,w)});
 own('4',()=>{const w=heavy(true,'r',{srX:lying()});rec('4. with the axe away, a heavy punch in water does not shock it',near(w.a,5*mu())&&w.b===0,w)});

 /* 5-8: Thunderbolt */
 own('5',()=>{const cast=wet=>{reset(wet);PL=[mkPlat({x:1180,y:G-110,w:140})];const a=foe(500),far=foe(1450),led=foe(1250,G-110),fly=foe(1350,G-160,'bat');led.on=true;bl=[];D.g=.15;run(.6);heroOk('bolt');
   return{a:lost(a),far:lost(far),led:lost(led),fly:lost(fly),n:bl.filter(b=>b.l===.3&&(b.w===1||b.w===1.25)).length,st:a.s}};
  const w=cast(true),l=cast(false);out.data.bolt={w,l};
  rec('5. Thunderbolt in water: three bolts; a foe ahead is struck once and stunned, a far foe in the water takes a little, a foe on a dry ledge and a flyer above the water nothing',
   w.n===3&&near(w.a,SRK.d*mu())&&w.st==='stagger'&&near(w.far,W.sb*mu())&&w.led===0&&w.fly===0,w);
  rec('6. on dry land it is one bolt, and a far foe takes nothing',l.n===1&&near(l.a,SRK.d*mu())&&l.far===0,l)});
 own('7',()=>{reset(true);const t=srTip(0,SRK.off),x0=P.x+t[0],y0=P.y+t[1],at=(da,r)=>foe(x0+Math.cos(da)*r,y0+Math.sin(da)*r,'bat'),L=[at(0,130),at(-W.fan,130),at(W.fan,130)];srBoltFire(0,0);const R=L.map(lost),n=(P.srHs||[]).length;
  reset(true);const one=at(0,60);srBoltFire(0,0);const r1=lost(one);out.data.three={R,n,r1};
  rec('7. a foe on each of the three lines: each is struck in full; one close by, in the way of all three, is struck once',R.every(d=>near(d,SRK.d*mu()))&&n===3&&near(r1,SRK.d*mu()),{R,n,r1})});
 own('7b',()=>{const cast=wet=>{reset(wet);const L=[460,500,540,760].map(x=>foe(x));srBoltFire(srAim(null),0);return L.map(lost)},w=cast(true),l=cast(false);out.data.row={w,l};
  rec('7b. foes in a row on the sea floor: the side bolts curve to the second and the third, each struck in full, the fourth takes the water\'s share; on land only the first is struck',
   w.slice(0,3).every(d=>near(d,SRK.d*mu()))&&near(w[3],W.sb*mu())&&near(l[0],SRK.d*mu())&&near(l[1],SRK.e*mu())&&l[2]===0&&l[3]===0,{w,l})});
 own('8',()=>{const w=W.big*SRK.er,cast=wet=>{reset(wet);const L=(wet?[460,500,540]:[460]).map(x=>foe(x)),b=foe(L[L.length-1].x+(56+75.6)/2);srBoltFire(srAim(null),0);return{a:lost(L[L.length-1]),b:lost(b)}};const A=cast(true),B=cast(false);
  rec('8. its burst is 35% wider in water ('+(+w.toFixed(1))+' px against '+SRK.er+')',near(W.big,1.35)&&near(A.a,SRK.d*mu())&&near(A.b,SRK.e*mu())&&near(B.a,SRK.d*mu())&&B.b===0,{A,B,w})});

 /* 9-10: Thunderfall's smash; the whole skill */
 own('9',()=>{const sm=wet=>{reset(wet);P.x=600;const a=foe(900),b=foe(1050),led=foe(1300,G-110);PL=[mkPlat({x:1200,y:G-110,w:200})];srSmash(wet?1:0);return{a:lost(a),b:lost(b),led:lost(led),st:a.s}},w=sm(true),l=sm(false);out.data.smash={w,l};
  rec('9. Thunderfall\'s smash in water reaches 35% farther (a foe 300 px off is struck in full and dazed; on land not), and the rest of the water takes some',
   near(w.a,SRK.sd*mu())&&w.st==='stagger'&&near(w.b,W.sm*mu())&&w.led===0&&l.a===0&&l.b===0,{w,l})});
 own('10',()=>{reset(true);foe(400);const far=foe(1450);   /* the smash comes down on the closest foe, the one at 400 */
  D.g=.15;K.g=1;let j4=0;run(4,()=>{if(P.srJ===4)j4=1;return j4&&P.sk0===''});K.g=0;heroOk('held');const d=lost(far);out.data.held={d,j4,sk0:P.sk0};
  rec('10. G held in water, played through: a far foe takes the first bolt\'s share and the smash\'s, and the skill is over',j4===1&&P.sk0===''&&near(d,(W.sb+W.sm)*mu()),{d,want:(W.sb+W.sm)*mu(),j4,sk0:P.sk0})});

 /* 11-13: the Air Smash (its own reach 150 px since live131, 115 before) */
 own('11',()=>{const air=(wet,ledge)=>{reset(wet,{y:G-190,on:false});if(ledge)PL=[mkPlat({x:180,y:G-110,w:240})];const a=foe(478),far=foe(1450);D.r=.15;let hit=0;run(2,()=>{if(P.sk0==='plunge'&&P.did)hit=1;return hit&&P.sk0===''});heroOk('air');return{a:lost(a),far:lost(far),hit,y:P.y}},
   w=air(true),l=air(false),d=air(true,1),h=WP[7].H.d*PLG[7].m*mu();out.data.air={w,l,d,h};
  rec('11. the Air Smash landing in water: 35% wider (a foe 178 px off takes its whole blow), and the rest of the water takes some',w.hit&&near(w.a,h)&&near(w.far,W.sa*mu()),{w,h});
  rec('12. on dry land it is as before: that foe and the far one take nothing',l.hit&&l.a===0&&l.far===0,l);
  rec('13. landing on a dry ledge of a flooded island it is the plain Air Smash',d.hit&&Math.abs(d.y-(G-110))<1&&d.a===0&&d.far===0,d)});

 /* 14: the small bolt round the flying axe: out past a foe 40 px below its path (too far for the blade itself), then home past another */
 own('14',()=>{const go=wet=>{reset(wet);const A=foe(560),B=foe(380);P.srX={s:'fly',h:0,x:440,y:G-58,vx:SRT.v,vy:0,a:0,t:0,dd:0,o:null,f0:1,dx:0,dy:0,sd:1,el:0,hit:[],zh:[],on:false};run(.25);
   const o1=[lost(A),lost(B)],s1=P.srX&&P.srX.s;D.q=.15;run(1,()=>!P.srX);heroOk('throw');return{o1,s1,B:lost(B),home:!P.srX}},w=go(true),l=go(false);out.data.aura={w,l};
  rec('14. the axe flying through water shocks a foe it passes, once; on the way home too, beside the blade\'s own blow',w.s1==='fly'&&near(w.o1[0],W.ad*mu())&&w.o1[1]===0&&near(w.B,(W.ad+SRT.d)*mu())&&w.home,w);
  rec('15. on dry land it shocks nobody it passes, and hurts only with the blade on its way home',l.o1[0]===0&&l.o1[1]===0&&near(l.B,SRT.d*mu())&&l.home,l)});

 /* 16-17: stuck in a foe */
 const stick=wet=>{reset(wet);const a=foe(470);D.q=.15;run(1,()=>P.srX&&P.srX.s==='stuck');const at=lost(a),tm=a.tm;let last=a.hp,ts=[],t=0,stag=0;
  run(5.2,()=>{t+=DT;if(a.hp<last-.01){ts.push([+t.toFixed(2),+(last-a.hp).toFixed(2)]);last=a.hp}if(a.s==='stagger')stag=t});heroOk('stuck');return{at,tm,ts,stag:+stag.toFixed(2),s:P.srX&&P.srX.s}};
 own('16',()=>{const w=stick(true),l=stick(false);out.data.stuck={w,l};
  rec('16. stuck in a foe under water, the axe goes on shocking it: 8 shocks, half a second apart, and it stays stunned 4 s',
   w.s==='stuck'&&near(w.at,(W.ad+SRT.d)*mu())&&Math.abs(w.tm-4)<.03&&w.ts.length===8&&w.ts.every((q,i)=>near(q[1],W.zd*1.6*mu())&&Math.abs(q[0]-(i+1)*.5)<.06)&&w.stag>3.8&&w.stag<4.2,w);
  rec('17. on dry land as before: the blow, a stun of 2 s, no shock',l.s==='stuck'&&near(l.at,SRT.d*mu())&&Math.abs(l.tm-2)<.03&&l.ts.length===0&&l.stag<2.2,l)});

 own('17b',()=>{reset(true);const a=foe(470);D.q=.15;run(1,()=>P.srX&&P.srX.s==='stuck');a.hp=1;let bad=0,s='';run(1,()=>{const x=P.srX;if(x&&x.s==='stuck'&&!foes().includes(x.o))bad++;s=x?x.s:'';return a.hp<=0&&s==='floor'});
  rec('17b. a shock that kills the foe it is stuck in: the axe drops to the sea floor at once, never stuck in nobody',a.hp<=0&&!bad&&s==='floor',{hp:a.hp,bad,s})});

 /* 18-19: a mini boss */
 const mini=()=>{reset(true);const o=mk('warlord',470,G,{});o.mini=1;o.hp=o.mh=5000;o.s='idle';o.tm=9;o.guard=0;o.esh=0;o.inv=0;enemies.push(o);return o};
 own('18',()=>{const o=mini();P.srX=lying();Object.assign(P.srX,{s:'stuck',o,on:false,zn:W.zn,zt:W.zi});let n=0,last=o.hp,st=0;run(4.4,()=>{o.x=470;o.s='idle';o.guard=0;o.inv=0;P.hurt=1;if(o.hp<last-.01){n++;last=o.hp}if(o.s==='stagger')st=1});
  out.data.mini={n,lost:lost(o),st};rec('18. stuck in a mini boss it shocks it as often, for less than a stunned foe takes, without a stun',n===8&&near(lost(o),8*W.zd*mu())&&!st,{n,lost:lost(o),st})});
 own('19',()=>{const o=mini();P.srX=lying();Object.assign(P.srX,{s:'stuck',o,on:false,zn:W.zn,zt:.05});o.hp=1;window.__noCamp=0;scErr='';let sc=0;run(1,()=>{if(SCN)sc=1;return sc});const k=SCN&&SCN.k,x=P.srX;let t=0;while(SCN&&t<9){step(DT);t+=DT}window.__noCamp=1;
  rec('19. a mini boss killed by one of these shocks: its finisher starts, the axe is home, and it plays through with no error',sc===1&&k==='fin'&&x===null&&!SCN&&scErr==='',{sc,k,x:!!x,err:scErr})});

 /* 20-22: what a small shock is */
 own('20',()=>{reset(true);const g0=foe(400);g0.guard=1;const r=Z(g0,8);const a=foe(500);hst=0;const sh0=shake;pops=[];Z(a,8);const h=hst,s1=shake,blue=pops.some(q=>q.c===WP[7].hc);const la=lost(a);P.srChg=5;Z(a,8);const c=+(lost(a)-la).toFixed(3);
  rec('20. a small shock breaks no raised guard, holds no frame, shakes nothing, shows blue, and a storm\'s charge counts for it',r===false&&lost(g0)===0&&g0.guard>0&&h===0&&s1===sh0&&blue&&near(la,8*mu())&&near(c,8*1.35*mu()),{r,g:g0.guard,h,s1,sh0,blue,la,c})});
 own('21',()=>{reset(true);const t=foe(900,G,'totem');P.x=300;srSmash(1);out.data.totem=lost(t);rec('21. a totem standing in the water takes the smash\'s share as the foes do, and no stun',near(lost(t),W.sm*mu())&&t.s!=='stagger',{lost:lost(t),s:t.s})});
 own('22',()=>{reset(true);const seen=[];const look=()=>{const v=hdVar('air');if(!seen.includes(v))seen.push(v)};look();K.w=1;D.w=.15;let top=0;run(1.5,()=>{look();top=Math.max(top,G-P.y)});keys();reset(true,{srX:lying()});const f=hdVar('air');reset(false);const c=hdVar('air');
  rec('22. the Air Smash\'s storm icon stays the same all through a jump out of the water and back in, as on dry land; the plain one with the axe away',seen.join()==='airT'&&top>50&&f==='air'&&c==='airT',{seen,top,f,c})});
 rec('23. none of it ever hurt the hero',hero.length===0,hero);

 /* 24: the sea: everything played, nothing thrown */
 own('24',()=>{window.__oqOn=1;fresh();wetNow=null;setupStage(OQ_AT-1,oqDef(1));cut=null;SCN=null;const sea=oqIn(),E=[];P.w=7;stats();P.hp=P.mh=1e6;P.st=P.ms;
  const go=(n,f,s)=>{try{f();for(let t=0;t<s;t+=DT){P.st=P.ms;P.hp=P.mh=1e6;step(DT);if(!isFinite(P.x)||!isFinite(P.y))throw new Error('place')}}catch(e){E.push(n+': '+String(e&&e.message||e))}keys()};
  go('heavy',()=>{D.r=.15},1.2);go('bolt',()=>{P.cds=P.cds.map(()=>0);D.g=.15},1);go('held',()=>{P.cds=P.cds.map(()=>0);D.g=.15;K.g=1},4);go('throw',()=>{P.srQ=0;D.q=.15},1.5);go('recall',()=>{D.q=.15},1.5);
  const err=oqErr;window.__oqOn=0;rec('24. in the sea: the heavy attack, Thunderbolt, Thunderfall, the throw and the recall play with no error',sea&&!E.length&&!err,{sea,E,err})});
 srBolt=SB;rec('no error',!(window.__errs||[]).length,window.__errs);
}catch(e){rec('threw',false,String(e&&e.stack||e))}window.__srOn=0;window.__oqOn=0;finish()})();
