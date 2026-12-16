/* ---------- water: flooded islands (the 'flood' hazard) ----------
   The sea floor is the ground. The surface (wtLv) lies 70 above it, so a hero standing on the ground is fully under water while the low ledges (y 285-290) stay dry.
   Under water the hero swims: 25% slower (any armor piece: 15% slower still), weak gravity and a slow fall, W is a swim stroke that can be repeated without end
   (near the surface it leaps out like a jump), holding W swims up and floats with the head out, S swims down, a dash is 25% shorter.
   Air: 12 s while the head is under (a row of bubbles over the head), back to full 2 s after surfacing; with none left you lose 8% of max health every second.
   The sea race (P.fish, set by stats()) never runs out of air, swims 30% faster than it runs and hits 20% harder in the water.
   Foes: walkers fight on the sea floor 20% slower, flyers stay above the surface and dip in only to attack, arrows and bolts lose 30% of their speed in the water. Nothing drowns */
const wtLv=G-70,wtGoals=['clear','survive','totems','goblin'],wtP=.48;   /* wtP: the chance that the second route option is flooded (about one option in six in all) */
TH.lagoon={sky:['#1488c0','#5ccbe4','#e2faf2'],mt:['#8cc2cc','#64a2b2'],hill:['#58bc9c','#3c9c84'],gr:['#2c7656','#469c74','#98d6b0'],dirt:['#8a8e74','#3a4238'],leaf:['#2a8a56','#4cba6c','#b0ec90'],trunk:'#8a6440',amb:'wtSpray',orb:'#fffbe0',cl:'#ffffff',fl:0,
 wt:['#64e2ee','#1a8ab2','#0a3a64'],wtStone:['#e2e6d6','#b4bcaa','#7c8676']};   /* wt: water from the surface to the deep; wtStone: the drowned columns */
TNAMES.lagoon=['Sunken Lagoon','Drowned Colonnade','Tidewater Ruins','Coral Steps'];   /* added after FREE_TH, so a lagoon is never a random theme: only wtRoute makes one */
HAZ.lagoon='flood';HZN.flood='The ground lies under water, so come up for air before your bubbles run out';
AMB.wtSpray={n:34,vx:[-16,-6],vy:[-8,4],c:'#effcff',s:[1,2],a:.45};
const wtArmTx='Under water, wearing any armor piece makes you a further 15% slower.';
/* the surface y on this island, or null when it has no water (the Admin tab or an old save may build odd islands: only the four fighting goals flood) */
const wtY=()=>CUR.haz==='flood'&&wtGoals.includes(CUR.goal)&&mode!=='title'?wtLv:null;
/* is o in the water: the hero from the waist down (24 above the feet), a walking foe by its body, anything else (a flyer, a shot, a chest, iron) by its own point */
function wtIn(o){const y=wtY();if(y===null||!o||!(o.x>-10&&o.x<WW+10))return false;return(o===P?o.y-24:EN[o.t]&&!FLY[o.t]?o.y-18*(o.sc||1):o.y)>y}
const wtAirMax=()=>P&&P.fish?Infinity:12;
const wtArm=()=>Object.keys(AR).some(worn);
/* the hero's walking speed factor: in the water 0.75 (the sea race 1.3), times 0.85 more with any armor on */
const wtSpd=()=>wtIn(P)?(P.fish?1.3:.75)*(wtArm()?.85:1):1;
/* the cape floats and the legs kick (drawP) */
const wtSw=()=>!!P.wtSw&&wtY()!==null;
let wtCur=null,wtBub=[];
function wtBubble(x,y,n,sp){for(let i=0;i<n&&wtBub.length<150;i++)wtBub.push({x:x+(rnd()-.5)*(sp||8),y:y-rnd()*6,r:1+rnd()*2.4,vy:-(34+rnd()*40),ph:rnd()*6})}
/* a splash where o crosses the surface: droplets, a ring, and bubbles when it goes in. v: how fast it was moving, s: size */
function wtSplash(x,v,into,s){s=s||1;const y=wtLv,n=Math.round(clamp(v/40,3,14)*s);
 if(fx.length<640)for(let i=0;i<n;i++)fx.push({x:x+(rnd()-.5)*18*s,y:y-2,vx:(rnd()-.5)*170*s,vy:-(80+rnd()*Math.min(300,v*.5+90))*s,l:.35+rnd()*.3,c:rnd()<.5?'#effdff':'#9fe8f4',s:2+rnd()*2.5*s,rd:1});
 rings.push({x,y,l:.45,m:.45,R:26+Math.min(44,v*.07)*s,c:'#c4f6ff'});
 if(into)wtBubble(x,y+18,Math.round(5*s),20*s)}
/* route options: from isle 4 on the second option (either one on the endless isles) may become a flooded lagoon. Never a mini boss, the castle, a climb, a chase or a rest stop */
function wtRoute(o,s){
 if(s<3||s===NS||o.some(d=>d.haz==='flood'))return;
 const c=o.filter((d,i)=>(i===1||s>NS)&&d.kind!=='mini'&&d.kind!=='boss'&&d.kind!=='rest'&&!d.tall&&wtGoals.includes(d.goal));
 if(!c.length||rnd()>=wtP)return;
 const d=c[Math.floor(rnd()*c.length)],nm=TNAMES.lagoon;d.th='lagoon';d.name=nm[Math.floor(rnd()*nm.length)];d.haz='flood'}
/* swimming, from upP before its jump: a tap of W is a stroke (a leap out when near the surface), held W swims up and floats with the head out, S swims down.
   Gravity is 420 instead of 1500 and the fall stops at 150 a second; land() adds 1500*dt itself, so it is taken off first. Skills keep their own motion */
function wtSwim(dt,free){
 const y=wtY(),inw=y!==null&&wtIn(P);P.wtSw=inw?1:0;if(!inw)return;
 if(free&&D.w>0){tap('w');const top=P.y<=y+52;P.vy=top?-560:-330;P.on=false;P.jc=1;P.jt=0;P.wtSk=top?.4:.25;wtBubble(P.x,P.y-6,4,14);sfx('water_stroke',{x:P.x,p:top?1.15:1})}
 if(P.sk0)return;
 let v=P.vy;
 if(P.wtSk>0){P.wtSk-=dt;v+=420*dt}
 else if(K.w&&free){const tv=P.y>y+40?-150:clamp((y+40-P.y)*6,-150,80);v+=(tv-v)*Math.min(1,dt*4)}
 else if(K.s&&free)v+=(230-v)*Math.min(1,dt*3);
 else if(v>150)v-=(v-150)*Math.min(1,dt*8);else v=Math.min(150,v+420*dt);
 P.vy=v-1500*dt}
/* the water's rules each step (called by hazStep, cleared or not): splashes, air and drowning, slower walkers, flyers above the surface, slower arrows */
function wtStep(dt){
 const y=wtY();if(y===null)return;
 if(wtCur!==CUR){wtCur=CUR;wtBub=[];P.wtAir=wtAirMax();P.wtDt=0;P.wtLow=0;P.wtBt=1.5;P.wtWet=wtIn(P);for(const l of [enemies,eshots,chests,mats,drops,knives])for(const o of l)o.wtW=wtIn(o)}
 /* the hero going in or out */
 const inw=wtIn(P);if(inw!==!!P.wtWet){P.wtWet=inw;wtSplash(P.x,Math.abs(P.vy),inw,1);sfx(inw?'water_splash_in':'water_splash_out',{x:P.x});if(inw)hintOnce('wt','Under water! Tap W to swim up, hold W to float with your head out. The bubbles over your head are your air')}
 /* air: drains while the head is under, refills in 2 s (and on a cleared island, where the water is calm and the forge stands on the sea floor); with none left, 8% of max health a second (not while untouchable, so the Warded Helm's moment holds) */
 const hd=wetP(),am=wtAirMax();
 if(am===Infinity){P.wtAir=Infinity;P.wtDt=0}
 else{if(!(P.wtAir<=am))P.wtAir=am;
  if(hd&&!cleared){P.wtAir=Math.max(0,P.wtAir-dt);if(P.wtAir<=3&&!P.wtLow){P.wtLow=1;sfx('water_air_low',{x:P.x});hintOnce('wtair','Your air is running out! Swim up with W')}}
  else{P.wtAir=Math.min(am,P.wtAir+am/2*dt);if(P.wtAir>3)P.wtLow=0}
  if(hd&&!cleared&&P.wtAir<=0&&mode==='play'){P.wtDt=(P.wtDt||0)+dt;
   if(P.wtDt>=1&&!(P.hurt>0)){P.wtDt=0;const x=P.mh*.08;P.hp-=x;ST.taken+=x;SS.taken+=x;P.lh=0;hurtV=.35;shake=Math.max(shake,4);impact(P.x,P.y-46,'#ff4d6d',0);
    pops.push({x:P.x,y:P.y-92,t:'-'+Math.max(1,Math.round(x)),l:.8,c:'#ff8a9a'});wtBubble(P.x+P.f*6,P.y-50,7,10);sfx('water_drown_hit',{x:P.x});
    if(P.hp<=0&&!lastStand()){P.hp=0;mode='lose'}}}
  else P.wtDt=0}
 /* breath bubbles now and then while the head is under */
 if(hd){P.wtBt=(P.wtBt||0)-dt;if(P.wtBt<=0){P.wtBt=2.2+rnd()*1.2;wtBubble(P.x+P.f*6,P.y-52,3+Math.floor(rnd()*3),6);sfx('water_bubbles',{v:.5,x:P.x})}}
 /* foes: walkers in the water move 20% slower (o.px is where upE found them this step; a jump of more than 700 a second is a pull or a teleport and is left alone),
    flyers rise back above the surface unless attacking */
 for(const o of enemies){if(o.dead)continue;const w=wtIn(o);
  if(w!==!!o.wtW){if(o.wtW!==undefined){wtSplash(o.x,Math.abs(o.vy||0)+90,w,.7);sfx(w?'water_splash_in':'water_splash_out',{v:.35,x:o.x})}o.wtW=w}
  if(FLY[o.t]){const ad=Math.abs(P.x-o.x),atk=o.t==='bat'?ad<90:o.t==='harpy'?o.s!=='idle':(o.s!=='idle'||ad<110);if(!atk&&o.y>y-10)o.y=Math.max(y-10,o.y-240*dt)}
  else if(w&&o.t!=='totem'&&o.px!==undefined&&Math.abs(o.x-o.px)<=700*dt+.5){o.x=o.px+(o.x-o.px)*.8;if(rnd()<dt*.5)wtBubble(o.x,cy(o)-14*(o.sc||1),2,6)}}
 /* arrows, bolts and sniper arrows lose 30% of their speed in the water and get it back when they leave it; every shot splashes */
 for(const a of eshots){if(a.dl>0)continue;const w=wtIn(a);if(w===!!a.wtW&&a.wtW!==undefined)continue;
  if(a.kind==='arrow'||a.kind==='bolt'||a.kind==='snipe'){const m=w?.7:a.wtW?1/.7:1;a.vx*=m;a.vy*=m}
  if(a.wtW!==undefined)wtSplash(a.x,160,w,.35);a.wtW=w}
 /* chests, iron, wood, dropped daggers and the hero's own shots splash too */
 for(const l of [chests,mats,drops,knives])for(const o of l){const w=wtIn(o);if(w!==!!o.wtW){if(o.wtW!==undefined){wtSplash(o.x,Math.abs(o.vy||0)+60,w,.45);if(w)sfx('water_splash_in',{v:.25,x:o.x})}o.wtW=w}}}
