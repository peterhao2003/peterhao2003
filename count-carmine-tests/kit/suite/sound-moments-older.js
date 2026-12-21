/* Six older moments that showed something and asked for no sound (2026-12-22): a boulder of the Golem's Rockslide breaking up, the Necromancer's bone
   cage falling apart, every cut of the Champion's Whirl, an enemy shot going through the water's surface, a chasing skull going out, and the Bell Crab's
   broken claw coming to rest on the sea floor. sfx is wrapped and counted in the wrapper (it returns early without audio). For every moment: the name is
   asked for exactly ONCE for one occurrence (per boulder, per cage, per cut, per crossing, per skull, per claw), in the tick it happens, and not again
   while the game is stepped on for a second (never once per tick); and a recipe exists for it under the heading of its neighbours. */
(function(){const out={steps:[],data:{}};const rec=(n,ok,info)=>out.steps.push({name:n,ok:!!ok,info:ok?undefined:info});
function finish(){window.__noCamp=1;out.errors=window.__errs;const p=document.createElement('pre');p.id='__t';p.textContent='B64['+btoa(unescape(encodeURIComponent(JSON.stringify(out))))+']';document.body.appendChild(p)}
try{window.__noCamp=1;window.__noFast=1;window.requestAnimationFrame=()=>0;window.__oqOn=1;let DT=1/60;
 const own=(n,f)=>{try{return f()}catch(e){rec(n+' (threw)',false,{err:String(e&&e.stack||e).slice(0,400)});return undefined}};
 /* each new name and an older neighbour whose heading in the Sound tab it must share */
 const NEW={m_rock_break:'m_rockslide',m_bone_fall:'m_bone_wall',m_whirl_cut:'m_whirl',water_shot_plip:'water_splash_in',m_skull_out:'m_skulls',oqc_claw_land:'oqc_bell_crack'};
 let C=[],tickN=0;const s0=sfx;sfx=function(n,o){C.push({n,o:o||{},k:tickN});return s0.apply(this,arguments)};
 const of=n=>C.filter(q=>q.n===n),cnt=n=>of(n).length;
 const keys=()=>{for(const k in D)D[k]=0;for(const k in K)K[k]=0};
 const tk=()=>{hst=0;tickN++;step(DT)};
 const fresh=d=>{localStorage.clear();readSave(1);cleanSave();readRun(1);SAVE.dsel=d||0;DIFF=d||0;save();startPlay();cut=null};
 const safe=()=>{P.hp=P.mh;P.st=P.ms;P.stun=0};
 /* a mini boss's island, the boss idle; a move is started by hand the way miniAI does, and miniAI itself lets it go off */
 const miniIsle=s=>{fresh(0);keys();setupStage(s,routeOpts(s)[0]);cut=null;zones=[];eshots=[];P.bo={};stats();safe();P.hurt=0;P.x=400;P.y=G;P.on=true;P.vy=0;P.f=1;const m=enemies.find(e=>e.mini);m.s='idle';m.tm=99;m.ng=0;m.guard=0;C=[];return m};
 const force=(m,id)=>{const mv=MV[id];m.last=id;m.mv=mv;m.s='wind';m.tm=mv.wt;m.tel=mv.tel;m.f=P.x>m.x?1:-1;if(mv.pre)mv.pre(m)};
 /* step for sec seconds; the boss picks nothing new; each(t) may hold the hero. Returns for one kind of shot: on which ticks how many of them ended, and their state then */
 const watch=(m,sec,kind,each)=>{const ends=[];for(let t=0;t<sec-1e-9;t+=DT){safe();if(m&&(m.s==='idle'||m.s==='rec'&&m.tm<.05))m.tm=99;if(each)each(t);const b=eshots.filter(a=>a.kind===kind);tk();
   for(const a of b)if(!eshots.includes(a))ends.push({k:tickN,l:a.l,x:a.x})}return ends};
 const sameTicks=(ends,calls)=>ends.length===calls.length&&ends.every((e,i)=>e.k===calls[i].k);

 /* ---- 0. the recipes ---- */
 own('0',()=>{const bad=[],HID=/Storm(?:'|\u2019)s Rage|Thunderbolt|Thunderfall/;
  for(const n in NEW){const r=SFX[n];if(!r||!Array.isArray(r.L)||!r.L.length||!(typeof r.w==='string'&&r.w.length>12)||!(typeof r.g==='string'&&r.g.length>3)){bad.push([n,'no recipe, no words or no heading']);continue}
   const g=snGroup(n),g0=SFX[NEW[n]]?snGroup(NEW[n]):'?',l=snLen(r);if(g!==g0||g==='More sounds')bad.push([n,'heading '+g+', its neighbour '+NEW[n]+' has '+g0]);
   if(!(l>=.03&&l<=3))bad.push([n,'length '+l]);if(HID.test(r.w+' '+r.g))bad.push([n,'its text names the hidden weapon'])}
  out.data.groups=Object.keys(NEW).map(n=>SFX[n]?n+': '+snGroup(n):n+': -');
  rec('0. the six new names have a recipe with layers, words for the Sound tab, a length of 0.03 to 3 s and the heading of their neighbour (the Golem\'s, the Necromancer\'s, the Champion\'s, Water, the Bell Crab\'s)',!bad.length,{bad})});

 /* ---- 1. Golem, Rockslide: each boulder breaks up where he stood ---- */
 own('1',()=>{const m=miniIsle(12);m.x=500;P.x=300;force(m,'rocks');
  const e1=watch(m,1.2,'rock'),go=cnt('m_rockslide'),made=eshots.filter(a=>a.kind==='rock').length+e1.length,early=cnt('m_rock_break')-e1.length;
  const e2=e1.concat(watch(m,4,'rock')),a=of('m_rock_break'),left=eshots.filter(q=>q.kind==='rock').length;watch(m,1,'rock');const b=cnt('m_rock_break');
  /* a second Rockslide: two more */
  force(m,'rocks');const e3=watch(m,6,'rock'),c=cnt('m_rock_break');
  rec('1. the Golem\'s Rockslide: two boulders roll to where he stood and break up; m_rock_break once per boulder in the tick it breaks, at the boulder, not while it rolls and not again; a second Rockslide asks twice more',
   go===1&&made===2&&early===0&&e2.length===2&&left===0&&sameTicks(e2,a)&&a.every((q,i)=>typeof q.o.x==='number'&&Math.abs(q.o.x-e2[i].x)<1&&Math.abs(q.o.x-500)<8)&&b===2&&e3.length===2&&c===4,{go,made,early,e2,a,left,b,e3:e3.length,c})});

 /* ---- 2. Necromancer, Bone Cage: the two walls fall apart, one sound ---- */
 own('2',()=>{const m=miniIsle(15);m.x=1000;P.x=500;force(m,'cage');const hold=()=>{P.hurt=1};
  const e1=watch(m,2.6,'bwall',hold),rise=cnt('m_bone_wall'),up=eshots.filter(a=>a.kind==='bwall'&&!(a.w>0)).length,early=cnt('m_bone_fall');
  const e2=e1.concat(watch(m,1.5,'bwall',hold)),a=of('m_bone_fall');watch(m,1,'bwall',hold);const b=cnt('m_bone_fall');
  force(m,'cage');const e3=watch(m,5,'bwall',hold),c=cnt('m_bone_fall');
  rec('2. the Necromancer\'s Bone Cage: both walls stand, then fall apart in the same tick; m_bone_fall ONCE for the two (as m_bone_wall once for their rising), at a wall, in that tick, not while they stand and not again; a second cage asks once more',
   rise===1&&up===2&&early===0&&e2.length===2&&e2[0].k===e2[1].k&&a.length===1&&a[0].k===e2[0].k&&typeof a[0].o.x==='number'&&e2.some(e=>Math.abs(e.x-a[0].o.x)<1)&&b===1&&e3.length===2&&c===2,{rise,up,early,e2,a,b,e3:e3.length,c})});

 /* ---- 3. Champion, Whirl: every cut ---- */
 own('3',()=>{const R={};
  for(const d of [60,120]){DT=1/d;const m=miniIsle(21);m.x=480;P.x=1100;force(m,'whirl');let cuts=0,cutTicks=[],t0=-1,sec=[];
   for(let t=0;t<4;t+=DT){safe();P.hurt=1;if(m.s==='idle'||m.s==='rec'&&m.tm<.05)m.tm=99;const run0=m.s==='run',sp=m.sp;tk();if(m.s==='run'&&!run0)t0=t;if(run0&&m.sp>sp){cuts++;cutTicks.push(tickN);sec.push(+(t+DT-t0).toFixed(3))}}
   const a=of('m_whirl_cut');R[d]={cuts,calls:a.length,whirl:cnt('m_whirl'),same:cuts===a.length&&a.every((q,i)=>q.k===cutTicks[i]),x:a.every(q=>typeof q.o.x==='number'&&Math.abs(q.o.x-m.x)<120),sec}}
  DT=1/60;out.data.whirl=R;
  rec('3. the Champion\'s Whirl: every cut (the ring and sparks, every 0.35 s) asks for m_whirl_cut once in its own tick, at him, and the move\'s own m_whirl is asked once as before; counted at 60 and at 120 ticks a second ('+R[60].cuts+' and '+R[120].cuts+' cuts), nothing after the whirl',
   [60,120].every(d=>R[d].cuts>=3&&R[d].cuts<=4&&R[d].same&&R[d].whirl===1&&R[d].x),R)});

 /* ---- 4. flooded islands: an enemy shot goes through the surface ---- */
 own('4',()=>{const isle=wet=>{fresh(0);keys();setupStage(5,{s:5,kind:'normal',goal:'clear',th:wet?'lagoon':'meadow',name:'T',haz:wet?'flood':'',chest:false,forge:false});cut=null;enemies=[];gs.ev=null;eshots=[];zones=[];P.x=200;P.y=G;P.on=true;P.vy=0;safe();C=[]};
  const shot=(kind,x,y,vy,o)=>{const a=Object.assign({kind,x,y,vx:0,vy,d:1,c:'#ffffff',rot:0,sz:1},o||{});eshots.push(a);return a};
  const go=(sec,f)=>{for(let t=0;t<sec-1e-9;t+=DT){safe();P.hurt=1;P.x=200;if(f)f(t);tk()}};
  isle(true);const y=wtY();if(y===null)throw new Error('the flood did not take');
  /* an arrow falling in from above the surface */
  const a1=shot('arrow',900,y-40,240);let in1=-1;go(.6,()=>{if(in1<0&&a1.wtW===true)in1=tickN});const c1=of('water_shot_plip'),r1=rings.length;go(1);const c1b=cnt('water_shot_plip');
  /* a bolt made under water, flying up and out */
  C=[];const a2=shot('bolt',1000,y+60,-240);go(1.2);const c2=of('water_shot_plip');
  /* an acid blob that never leaves the water, and one that never reaches it */
  C=[];shot('acid',1100,y+20,0,{vx:60});shot('arrow',1200,y-120,0,{vx:60});go(1);const c3=cnt('water_shot_plip');
  /* three arrows, one after another */
  C=[];for(let i=0;i<3;i++)shot('arrow',800+i*60,y-30-i*40,240);go(1.5);const c4=of('water_shot_plip'),hero=cnt('water_splash_in')+cnt('water_splash_out');
  /* a dry island: nothing */
  isle(false);shot('arrow',900,G-200,240);go(1.2);const c5=cnt('water_shot_plip'),dry=wtY()===null;
  rec('4. a flooded island: an enemy arrow falling through the surface asks for water_shot_plip once in the tick of its splash, at the shot (not water_splash_in, which is the hero\'s), and not again as it sinks; a bolt leaving the water once, a little higher; a blob that stays under, an arrow that stays above and a dry island ask nothing; three arrows ask three times, on three ticks',
   c1.length===1&&c1[0].k===in1&&Math.abs(c1[0].o.x-900)<1&&!(c1[0].o.p>1)&&r1>0&&c1b===1&&c2.length===1&&c2[0].o.p>1&&c2[0].o.p<=1.3&&c3===0&&c4.length===3&&new Set(c4.map(q=>q.k)).size===3&&hero===0&&dry&&c5===0,{c1,in1,r1,c1b,c2,c3,c4,hero,dry,c5})});

 /* ---- 5. Necromancer, Skulls: a skull that caught nothing goes out ---- */
 own('5',()=>{const m=miniIsle(15);m.x=700;P.x=400;force(m,'skulls');const away=()=>{P.hurt=1};
  const e1=watch(m,2.5,'skull',away),fly=eshots.filter(a=>a.kind==='skull').length,early=cnt('m_skull_out');
  const e2=e1.concat(watch(m,2,'skull',away)),a=of('m_skull_out');watch(m,1,'skull',away);const b=cnt('m_skull_out');
  /* skulls that find the hero end on him and do not also "go out" */
  const m2=miniIsle(15);m2.x=700;P.x=400;force(m2,'skulls');const e4=watch(m2,5,'skull'),hit=e4.filter(e=>e.l>0).length,outs=e4.filter(e=>!(e.l>0)).length,c=cnt('m_skull_out');
  rec('5. the Necromancer\'s skulls: three chase for 3 s and catch nothing, then each goes out in sparks and asks for m_skull_out once, at the skull, in that tick (none while they fly, none after); a skull that hits the hero asks nothing',
   fly===3&&early===0&&e2.length===3&&e2.every(e=>!(e.l>0))&&sameTicks(e2,a)&&a.every((q,i)=>Math.abs(q.o.x-e2[i].x)<1)&&b===3&&e4.length===3&&hit>=1&&c===outs,{fly,early,e2,a,b,hit,outs,c})});

 /* ---- 6. Bell Crab: the broken claw comes to rest ---- */
 own('6',()=>{fresh(2);keys();setupStage(OQ_AT-1,oqDef(1));cut=null;P.x=400;P.y=G;P.on=true;P.vy=0;safe();const b=gs.oqB,st=b.st,o=b.oqcO;st.cd=1e9;C=[];
  const hold=()=>{safe();st.cd=1e9},clawY=()=>{const q=clamp(1-(st.crk-.4),0,1);return Math.min(G-17,G-80+q*q*70)};   /* where oqcDraw puts the claw */
  for(let i=0;i<30;i++){hold();tk()}const before=cnt('oqc_claw_land')+cnt('oqc_bell_crack');
  o.hp=o.mh*.5-1;let tc=-1,tl=-1,yb=0,ya=0,t=0;for(;t<3;t+=DT){hold();o.hp=Math.max(o.hp,o.mh*.3);const y0=st.ph>1?clawY():-1,n0=cnt('oqc_claw_land');tk();if(tc<0&&st.ph>1)tc=t;if(tl<0&&cnt('oqc_claw_land')>n0){tl=t;yb=y0;ya=clawY()}}
  const a=of('oqc_claw_land'),crack=cnt('oqc_bell_crack');for(let u=0;u<2;u+=DT){hold();tk()}const c=cnt('oqc_claw_land');
  rec('6. the Bell Crab at half health: its bell cracks (oqc_bell_crack once) and the broken claw sinks; oqc_claw_land once, in the tick the drawn claw reaches the sea floor (about 0.95 s after the crack), where the claw lies, and not again while it lies there',
   before===0&&crack===1&&tc>=0&&a.length===1&&tl-tc>.85&&tl-tc<1.05&&yb<G-17&&ya>=G-17-2.5&&yb>=G-17-6&&Math.abs(a[0].o.x-st.bcx)<1&&c===1&&st.crk<=0,{before,crack,dt:tl-tc,yb:G-yb,ya:G-ya,a,c,crk:st.crk})});

 /* a name nobody has stays harmless */
 own('7',()=>{rec('7. sfx still returns quietly for a name nobody has (a missing recipe stays harmless)',(()=>{try{sfx('zz_nobody_has_this');return !SFX.zz_nobody_has_this}catch(e){return false}})(),{})});
 sfx=s0;
}catch(e){rec('threw',false,String(e&&e.stack||e))}
finish()})();
