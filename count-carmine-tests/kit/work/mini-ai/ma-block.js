/* ---------- smarter mini bosses: they read the hero, punish one who camps in the air or on the ledges, and reward one who parries and dashes ----------
   maSee(o,dt) runs every step for a mini boss (from upE, in every state but 'down') and keeps o.maK, its record of the hero:
   b: seconds spent in the air or on a ledge in each tenth of a second of the last 4 s, js: jump times of the last 4 s,
   lp/lb/ld/la: seconds since the last parry, block, dash and attack, sw: the hero is in a swing or a skill, ls: his stamina is too low to dash,
   and the hero's last heavy blows and skills.
   A hero who camps (MAJ of the last 4 s in the air or on a ledge, or MAJN jumps in 4 s; .4 and 3 when under 40% health) is answered
   nearly always by a move that reaches the air and the ledges, aimed where he will land; a jump during that answer brings a second one,
   warned MAW2 s instead of MAW s. Every boss has a punisher of his own (MAP), beaten on the ground by a parry (blue) or by staying down or dashing (red) */
const MAJ=.55,MAJN=4,MAW=.7,MAW2=.45,MAGAP=[.85,.75,.7,.7],MASPD=1.2,MAST=1.4,MATH=200,MAHV=900,MASV=480;
const MAP={warlord:'maHook',archmage:'maScythe',golem:'maGeyser',necro:'maGrasp',duelist:'maFlurry',champion:'maSky'};
const maLow=()=>P.hp<P.mh*.4;
/* where the hero will be in t s: in the air he keeps his drift and falls onto the floor or a ledge; once down (or already down) he stays there */
function maLead(t){let x=P.x,y=P.y,vy=P.vy,on=P.on&&!(P.vy<0);const vx=P.ivx||0;
 for(let e=0;e<t&&!on;e+=1/60){const py=y;vy+=1500/60;y+=vy/60;x=clamp(x+vx/60,30,WW-30);
  if(vy>=0){if(y>=G){y=G;on=true}else for(const p of PL)if(!p.dead&&x>p.x-6&&x<p.x+p.w+6&&py<=p.y+1&&y>=p.y){y=p.y;on=true;break}}}
 return{x,y,on}}
function maCamp(o){const k=o.maK;if(!k)return false;const lo=maLow();return k.b.reduce((a,b)=>a+b,0)/4>(lo?.4:MAJ)||k.js.length>=(lo?3:MAJN)}
function maSee(o,dt){
 let k=o.maK;if(!k)k=o.maK={b:new Array(40).fill(0),i:0,u:0,t:0,js:[],jt:P.jt,pk:P.pok,lp:9,lb:9,ld:9,la:9,act:'',hit:0,hf:0,rp:'',rn:0,op:0,ps:o.s,cw:0,cj:0,ch:0,pn:0};
 const dx=P.x-o.x,ad=Math.abs(dx);
 k.t+=dt;k.lp+=dt;k.lb+=dt;k.ld+=dt;k.la+=dt;if(k.op>0)k.op-=dt;
 k.b[k.i]+=(!P.on||P.y<G-40)?dt:0;k.u+=dt;if(k.u>=.1){k.u-=.1;k.i=(k.i+1)%40;k.b[k.i]=0}
 k.jmp=P.jt<k.jt;k.jt=P.jt;if(k.jmp)k.js.push(k.t);while(k.js.length&&k.js[0]<k.t-4)k.js.shift();
 const pf=!!P.pok&&!k.pk;k.pk=P.pok;if(pf)k.lp=0;if(P.blk)k.lb=0;if(P.dash>0)k.ld=0;if(P.act||P.sk0)k.la=0;
 k.sw=!!(P.act||P.sk0);k.ls=P.st<P.dcost;
 if((o.hf||0)>Math.max(0,k.hf-dt)+1e-6)k.hit=1;k.hf=o.hf||0;   /* o.hf only grows when a blow lands on him */
 /* a parry staggers him 40% longer than the move itself says */
 if(o.s==='stagger'&&k.ps!=='stagger'&&k.lp<.05)o.tm*=MAST;
 /* the hero's blows: a light one breaks a run of heavy ones; the third heavy blow (or skill) of the same kind in a row is read and sidestepped,
    and a heavy blow or skill that ends without touching him, close by, leaves an opening for his fastest blue move */
 const a=P.sk0?'S'+P.sk0:P.act||'',la=k.act;
 if(a&&a!==la){k.hit=0;if(a==='L'){k.rp='';k.rn=0}else{k.rn=a===k.rp?k.rn+1:1;k.rp=a;
  if(k.rn>=3&&ad<240&&o.on&&(o.s==='idle'||o.s==='rec')){k.rn=0;maDodge(o)}}}
 if(la&&la!=='L'&&a!==la&&!k.hit&&ad<230)k.op=.6;
 k.act=a;
 if(o.s==='idle'){k.cw=k.ch=0;if(k.op>0&&o.tm>0)o.tm=0}
 /* a first answer to camping warns at least MAW s, whatever move it is */
 if(k.fw){if(o.s==='wind')o.tm=Math.max(o.tm,MAW-dt);k.fw=0}
 /* he turns to face a hero who crosses over him, while he recovers and while he winds up (not in the last 0.12 s, nor in the riposte stance) */
 if(o.s==='rec'||o.s==='wind'&&o.tm>.12&&o.mv!==MV.riposte)o.f=dx>0?1:-1;
 /* an answer to a camping hero darts him under the spot it aims at */
 if(o.maGx!==undefined){if(o.s==='wind'){const st=600*dt;o.x=clamp(o.x+clamp(o.maGx-o.x,-st,st),30,WW-30)}else delete o.maGx}
 /* a jump during an answer to camping brings a second answer straight after it */
 if(k.cw&&k.jmp&&(o.s==='wind'||o.s==='run'||o.s==='rec'))k.cj=1;
 if(o.s==='rec'&&k.cw&&k.cj&&!k.ch){k.ch=1;k.cj=0;maStart(o,k.fp?maAlt(o,ad):MAP[o.t])}   /* the punisher, or another reaching move when the first answer was the punisher */
 else if(o.s==='rec'&&k.ch&&k.ps!=='rec')k.cw=k.ch=0;
 k.ps=o.s}
/* the boss starts move id at once, the way miniAI does */
function maStart(o,id){const m=MV[id];o.last=id;o.mv=m;o.s='wind';o.tm=m.wt*(o.ph>1?.82:1);o.tel=m.tel;o.run=null;if(m.pre)m.pre(o)}
const maUse=(o,id)=>{(o.dk=o.dk||{})[id]=1;(o.mu=o.mu||{})[id]=1};
/* his choice before the usual one (pickMove): an opening gets his fastest blue move that reaches; a camping hero gets an answer that reaches the air
   (an air move of this round when the hero will still be up when it bursts, or else his own punisher). Null leaves the choice to pickMove */
function maPick(o,ad){const k=o.maK,M=MB[o.t];if(!k)return null;
 if(k.op>0){k.op=0;const l=M.mv.filter(m=>m[1]<=o.ph&&MV[m[0]].tel==='w'&&ad>=(m[2]||0)&&ad<=(m[3]||9999)).sort((a,b)=>MV[a[0]].wt-MV[b[0]].wt);
  if(l.length){maUse(o,l[0][0]);return l[0][0]}}
 if(M.melee&&P.camp>2.2&&o.last!=='shatter'&&PL.some(p=>!p.dead&&Math.abs(p.y-P.y)<3&&P.x>p.x-8&&P.x<p.x+p.w+8))return null;   /* the ledge he sits on shatters first */
 if(!maCamp(o)||rnd()>(maLow()?.97:.9))return null;
 k.cw=1;k.cj=0;k.ch=0;
 /* his punisher about half the time (always when it was not among his last two answers), else one of his own moves that reach up there, one not used in this round first */
 const dk=o.dk||{},a=M.mv.filter(m=>m[1]<=o.ph&&MAA[o.t].includes(m[0])&&m[0]!==o.last&&ad>=(m[2]||0)),f=a.filter(m=>!dk[m[0]]),l=f.length?f:a;
 k.fp=!l.length||k.pn<1||rnd()<.35;if(k.fp){k.pn=2;return MAP[o.t]}
 k.pn--;k.fw=1;return maAlt(o,ad)}
/* one of his reaching moves (MAA), one not used in this round first; his punisher when he has none */
function maAlt(o,ad){const M=MB[o.t],dk=o.dk||{},a=M.mv.filter(m=>m[1]<=o.ph&&MAA[o.t].includes(m[0])&&m[0]!==o.last&&ad>=(m[2]||0)),f=a.filter(m=>!dk[m[0]]),l=f.length?f:a;
 if(!l.length)return MAP[o.t];const id=l[Math.floor(rnd()*l.length)][0];maUse(o,id);o.maK.aim=1;return id}
/* his moves besides the punisher that reach a hero in the air or on a ledge: air bursts, the tall leap and pillars, a ray or a fan aimed at him, rain, chasing skulls, a brand that bursts in the air too */
const MAA={warlord:['upcut','leap'],archmage:['stars','ray','rain'],golem:['flare','pillars'],necro:['stars','skulls'],duelist:['upcut','fan'],champion:['upcut','leap','brand']};
/* the gap between his moves: shorter on harder difficulties, shorter still against a low or camping hero */
function maGap(o){return MAGAP[DIFF|0]*(maLow()?.6:1)*(maCamp(o)?.8:1)*(o.maK&&o.maK.ls?.85:1)}
/* walking: 20% faster than before, closer in against a low hero, and never into one of his own warned circles */
function maWalk(o,dt,ad,sl){const M=MB[o.t],k1=maLow()&&M.melee?Math.max(M.keep[0]+30,M.keep[1]*.6):M.keep[1];let v=0;
 if(ad>k1)v=o.f*M.spd*MASPD*sl*(o.ph>1?1.2:1);else if(ad<M.keep[0])v=-o.f*M.spd*MASPD*sl;
 const nx=clamp(o.x+v*dt,30,WW-30);if(v&&zones.some(z=>!z.done&&!z.air&&z.r<300&&Math.abs(nx-z.x)<z.r+8&&Math.abs(o.x-z.x)>=z.r+8))return;o.x=nx}
/* a sidestep: a quick hop away from the blow, then his fastest blue move */
function maDodge(o){const sd=P.x<o.x?1:-1;o.s='run';o.f=-sd;o.vy=-430;o.on=false;o.e=0;o.run=(o,dt)=>{o.e+=dt;o.x=clamp(o.x+sd*360*dt,30,WW-30);if(o.on&&o.e>.15||o.e>1.2){o.rt=.2;o.maK.op=.6;return true}return false};
 spark(o.x,o.y-30,'#ffffff',10);pops.push({x:o.x,y:o.y-70,t:'Sidestep!',l:.8,c:'#ffffff'});sfx('mini_sidestep',{x:o.x});
 hintOnce('madg','He saw the same blow three times in a row and stepped out of it. Mix up your attacks')}
/* every punisher starts here: at least MAW s of warning, MAW2 s for the second answer to a hero who jumped again */
function maPre(o){const k=o.maK||{};o.tm=k.ch?MAW2:Math.max(o.tm,MAW);sfx('mini_punish',{x:o.x});
 hintOnce('mapun','Jumping and ledge camping get punished! Keep your feet on the ground: parry the blue attacks, dash out of the red ones')}
/* a reticle on the spot he reads you will be at */
const maMark=(o,t)=>eshots.push({kind:'maMark',own:o,lt:t,x:P.x,y:P.y-30,vx:0,vy:0,c:TELC[o.tel]||TELC.w});
/* a red column over the last ground circle, h high (the circle hits feet less than 36 above the floor, the column the rest of that height) */
function maTall(h){const z=zones[zones.length-1];if(z&&!z.air&&!z.done)eshots.push({kind:'maTall',x:z.x,y:G,vx:0,vy:0,r:Math.min(z.r,WW),h:h||MATH,w:z.t,m:z.t||1,d:z.d,pc:z.pc,c:z.c||ZRED,z})}
/* a strike that reaches from the floor up to top above it: the hero is met at his own height, then parried, blocked, dashed past or hit as foeHit decides */
function maReach(o,top,d,cost,reach,opt){if(P.y<G-top||P.y-52>Math.max(o.y,G)+4)return 0;const y0=o.y;o.y=P.y;const r=P.dash>0?0:foeHit(o,d,cost,reach,opt);o.y=y0;return r}
/* the air moves aimed at the hero's landing spot when they answer a camping hero: stars shift there, an upcut or a flare is cast there and he darts under it */
for(const id of ['upcut','flare','stars']){const p0=MV[id].pre;MV[id].pre=function(o){const n=zones.length;p0.call(this,o);const k=o.maK;if(!k||!k.aim)return;k.aim=0;
 const L=maLead(o.tm),sh=L.x-P.x;
 for(const z of zones.slice(n)){if(!z.air)continue;if(id==='stars')z.x=clamp(z.x+sh,50,WW-50);else z.x=clamp(L.x,50,WW-50);z.y=Math.min(z.y,L.y-30)}
 if(id!=='stars'){const s=L.x>=o.x?1:-1;o.maGx=clamp(L.x-s*(id==='upcut'?60:70),30,WW-30);o.f=s}}}
/* red blows that stand tall (the column drawn shows their true height, MATH above the floor): the slam's quake, the leap's landing and the Golem's pillars.
   A hop on the spot does not clear them: walk or dash out of the circle */
{const p0=MV.slam.pre;MV.slam.pre=function(o){p0.call(this,o);maTall()}}
{const g0=MV.leap.go;MV.leap.go=function(o){const r=g0.call(this,o);maTall();return r}}
{const g0=MV.pillars.go;MV.pillars.go=function(o){const r=g0.call(this,o),r0=o.run;o.run=(o,dt)=>{const n=zones.length,d=r0(o,dt);if(zones.length>n)maTall(110);return d};return r}}
Object.assign(MV,{
 /* Warlord: flings his hook on its chain at where you will be; a hero it catches in the air or on a ledge is dragged down to his feet. Parry or block it, or dash past the chain */
 maHook:{wt:.75,tel:'w',maPun:1,pre(o){maPre(o);maMark(o,.3)},go(o){o.af=.2;const hx=o.x+o.f*24,hy=o.y-30;let L=maLead(.25);L=maLead(Math.hypot(L.x-hx,L.y-26-hy)/MAHV);
  const an=Math.atan2(L.y-26-hy,L.x-hx);o.f=Math.cos(an)>=0?1:-1;
  eshots.push({kind:'maHook',x:o.x+o.f*24,y:hy,vx:Math.cos(an)*MAHV,vy:Math.sin(an)*MAHV,dir:o.f,tr:0,d:dm(o,14),own:o,c:MB[o.t].col});sfx('mini_hook',{x:o.x});return 1.1}},
 /* Archmage: an arcane scythe rises from her and sweeps across the arena, from the top of the sky down to 58 above the floor. It passes over a hero on the floor and through one who dashes */
 maScythe:{wt:.75,tel:'r',maPun:1,pre(o){maPre(o);const s=P.x>=o.x?1:-1;eshots.push({kind:'maSweep',x:clamp(o.x+s*30,20,WW-20),y:G-120,vx:0,vy:0,dir:s,w:o.tm,m:o.tm,v:MASV*(o.ph>1?1.15:1),d:dm(o,16),c:MB[o.t].col,sd:0})},
  go(o){o.af=.2;sfx('mini_scythe',{x:o.x});return 1}},
 /* Golem: a geyser of molten rock from the floor to the sky where you will land (and, in his second phase, a second one where you stand). Walk or dash out of the column */
 maGeyser:{wt:.8,tel:'r',maPun:1,pre(o){maPre(o);const L=maLead(o.tm),x=clamp(L.x,40,WW-40);mkZone(x,60,o.tm,dm(o,20),foeCol(o),MPC);maTall(2000);
   if(o.ph>1&&Math.abs(P.x-x)>140){mkZone(clamp(P.x,40,WW-40),60,o.tm,dm(o,20),foeCol(o),MPC);maTall(2000)}},
  go(o){o.af=.25;shake=Math.max(shake,14);debris(o.x,G,'#777777',10);sfx('mini_geyser',{x:o.x});return 1.1}},
 /* Necromancer: spectral hands rise in a column where you will land, then close. Parry or block them, or dash out; a hero they catch off the floor is dragged down */
 maGrasp:{wt:.75,tel:'w',maPun:1,pre(o){maPre(o);const L=maLead(o.tm);eshots.push({kind:'maHand',x:clamp(L.x,40,WW-40),y:G-30,vx:0,vy:0,r:52,w:o.tm,m:o.tm,d:dm(o,16),c:MB[o.t].col,own:o})},
  go(o){o.af=.2;return .9}},
 /* Duelist: darts under where you will be and rises in three cuts that reach 230 above the floor. Parry or block them (a parry staggers him), or dash past */
 maFlurry:{wt:.7,tel:'w',maPun:1,pre(o){maPre(o);maMark(o,.25)},go(o){const L=maLead(.25),s=L.x>=o.x?1:-1;o.maTx=clamp(L.x-s*36,30,WW-30);o.f=s;o.s='run';o.e=0;o.maCn=0;sfx('mini_flurry',{x:o.x});
  o.run=(o,dt)=>{o.e+=dt;
   if(o.maCn===0){const st=900*dt;o.x=clamp(o.x+clamp(o.maTx-o.x,-st,st),30,WW-30);if(Math.abs(o.maTx-o.x)<2||o.e>.4){o.maCn=1;o.e=0;o.vy=-560;o.on=false;o.f=P.x>o.x?1:-1}return false}
   if(o.maCn<=3&&o.e>=(o.maCn-1)*.14){o.af=.12;o.maCn++;spark(o.x+o.f*30,o.y-40,'#ffffff',6);if(maReach(o,230,dm(o,10),12,o.reach+16)===2){o.s='stagger';o.tm=1.6+frz();o.run=null;return false}return false}
   if(o.maCn>3&&o.on){o.rt=.9;return true}return o.e>2}}},
 /* Champion: leaps through the spot where you will be with his blade out, then drops. Parry or block the cut (a parry staggers him), or dash past */
 maSky:{wt:.75,tel:'w',maPun:1,pre(o){maPre(o);maMark(o,.4)},go(o){const L=maLead(.4);o.s='run';o.e=0;o.hitd=0;o.maSx=o.x;o.maSy=o.y;o.maTx=clamp(L.x,30,WW-30);o.maTy=Math.min(G,L.y+10);o.f=L.x>=o.x?1:-1;sfx('mini_skybreak',{x:o.x});
  o.run=(o,dt)=>{o.e+=dt;const u=Math.min(1,o.e/.4);o.x=lerp(o.maSx,o.maTx,u);o.y=lerp(o.maSy,o.maTy,u)-60*Math.sin(u*PI);o.vy=0;o.on=false;o.af=.12;
   if(rnd()<dt*40)fx.push({x:o.x-o.f*10,y:o.y-30,vx:-o.f*60,vy:0,l:.25,c:MB[o.t].col,s:4,rd:1,gl:1,nog:1});
   if(!o.hitd&&Math.abs(P.x-o.x)<48&&Math.abs((P.y-26)-(o.y-30))<60){const r=maReach(o,400,dm(o,20),30,60,{pc:MPC});if(r)o.hitd=1;if(r===2){o.s='stagger';o.tm=2+frz();o.run=null;o.vy=0;return false}}
   if(u>=1){o.vy=60;o.rt=1;return true}return false}}}});
Object.assign(MSK,{
 /* the reticle: where he reads the hero will be when the move lands (lt s after its wind-up ends) */
 maMark:{up(a){const o=a.own;if(o.dead||o.s!=='wind')return false;const L=maLead(Math.max(0,o.tm)+a.lt);a.x+=(L.x-a.x)*.35;a.y+=(L.y-30-a.y)*.35;return true},
  dr(a,c){const pu=.5+.5*Math.sin(T*16),r=15+3*pu;g.strokeStyle=hexA(c,.55+.4*pu);g.lineWidth=2;circ(a.x,a.y,r);g.stroke();g.beginPath();
   for(const [ux,uy] of [[1,0],[-1,0],[0,1],[0,-1]]){g.moveTo(a.x+ux*(r-5),a.y+uy*(r-5));g.lineTo(a.x+ux*(r+7),a.y+uy*(r+7))}g.stroke();halo(a.x,a.y,r+8,c,.35)}},
 /* the Warlord's flung hook: out up to 620, bending after you, then back to his hand; a hero it caught comes along and is set down on the floor in front of him */
 maHook:{up(a,dt){const o=a.own;if(o.dead)return false;
   if(!a.back){a.tr+=MAHV*dt;if((P.x-a.x)*a.vx+(P.y-26-a.y)*a.vy>0){const an=Math.atan2(a.vy,a.vx);let d=Math.atan2(P.y-26-a.y,P.x-a.x)-an;d=Math.atan2(Math.sin(d),Math.cos(d));const tr=(P.on?2.2:6)*dt,na=an+clamp(d,-tr,tr);a.vx=Math.cos(na)*MAHV;a.vy=Math.sin(na)*MAHV}   /* it bends after you (2.2 a second, 6 while you are off the ground) until it has passed you */
    if(a.tr>620||a.x<20||a.x>WW-20||a.y>G-4||a.y<-60)a.back=1;
    else if(P.hurt<=0&&!cut&&Math.abs(a.x-P.x)<18&&Math.abs(a.y-(P.y-26))<30){
     if(P.dash>0)return true;
     if(P.blk&&P.bt<=pwin())parryFx(a.x,a.y);else if(P.blk){P.st=Math.max(0,P.st-10*sm());spark(a.x,a.y,'#8fdcff',6)}else if(ducks())return true;
     else{const up=!P.on||P.y<G-40;hurtP(a.d);a.pull=P.hurt>0;if(a.pull&&up){sfx('mini_drag',{x:P.x});spark(P.x,P.y-30,a.c,12)}}
     a.back=1}
    return true}
   const hx=o.x+a.dir*24,hy=o.y-30,ex=hx-a.x,ey=hy-a.y,d=Math.hypot(ex,ey)||1;a.vx=ex/d*MAHV;a.vy=ey/d*MAHV;
   if(a.pull&&!cut){P.x=clamp(a.x,30,WW-30);P.y=Math.min(G,a.y+26);P.vy=0;P.drop=.25}
   if(d<MAHV*dt+4){if(a.pull&&!cut){P.x=clamp(o.x+a.dir*48,30,WW-30);debris(P.x,G,'#999988',8)}return false}return true},
  dr(a,c){MSK.hook.dr(a,c)}},
 /* the Archmage's scythe: waits w s as a warning, then sweeps on; it meets the hero once, as it passes him */
 maSweep:{up(a,dt){if(a.w>0){a.w-=dt;if(a.w<=0){a.vx=a.dir*a.v;spark(a.x,G-120,a.c,16)}return true}
   if(a.x<14||a.x>WW-14)return false;const s=sgn(a.x-P.x);
   if(!a.sd)a.sd=s;else if(s!==a.sd||Math.abs(a.x-P.x)<6){a.sd=s;if(!a.hit){a.hit=1;
    if(P.hurt<=0&&!cut&&P.y<G-6&&!(P.dash>0)){hurtP(a.d);spark(P.x,P.y-30,a.c,12)}}}
   if(rnd()<dt*40)fx.push({x:a.x,y:20+rnd()*(G-90),vx:-a.vx*.15,vy:(rnd()-.5)*40,l:.35,c:a.c,s:3,rd:1,gl:1,nog:1});return true},
  dr(a,c){const yb=G-58,wt=a.w>0,p=wt?1-a.w/a.m:1,pu=.5+.5*Math.sin(T*18);
   if(wt){g.fillStyle=hexA(TELC.r,.08+.14*p);g.fillRect(a.x-14,-20,28,yb+20);g.strokeStyle=hexA(TELC.r,.5+.4*pu);g.lineWidth=2;g.setLineDash([8,7]);g.lineDashOffset=-T*40;
    g.beginPath();g.moveTo(a.x-14,-20);g.lineTo(a.x-14,yb);g.lineTo(a.x+14,yb);g.lineTo(a.x+14,-20);g.stroke();g.setLineDash([]);g.lineDashOffset=0;
    g.fillStyle=hexA(TELC.r,.6+.3*pu);for(const k of [0,1]){const ax=a.x+a.dir*(24+k*14);g.beginPath();g.moveTo(ax+a.dir*8,yb-40);g.lineTo(ax,yb-48);g.lineTo(ax,yb-32);g.closePath();g.fill()}return}
   g.save();g.globalCompositeOperation='lighter';const gr=g.createLinearGradient(a.x-22,0,a.x+22,0);gr.addColorStop(0,hexA(c,0));gr.addColorStop(.5,hexA(c,.55));gr.addColorStop(1,hexA(c,0));
   g.fillStyle=gr;g.fillRect(a.x-22,-20,44,yb+20);g.fillStyle=hexA('#ffffff',.75);g.fillRect(a.x-2,-20,4,yb+20);g.restore();
   g.strokeStyle=hexA(TELC.r,.8);g.lineWidth=2;g.beginPath();g.moveTo(a.x-18,yb);g.lineTo(a.x+18,yb);g.stroke();halo(a.x,yb,26,c,.8)}},
 /* a red column over a ground circle: it hits a hero whose feet are higher than the circle reaches (36) and lower than h above the floor */
 maTall:{up(a,dt){if(a.w>0){a.w-=dt;a.x=a.z.x;if(a.w>0)return true;
    if(!cut&&mode==='play'&&P.hurt<=0&&P.y<=G-36&&P.y>G-a.h&&Math.abs(P.x-a.x)<a.r)hurtP(a.d,a.pc);a.fl=.3;return true}
   a.fl-=dt;return a.fl>0},
  dr(a,c){const top=Math.max(G-a.h,-20),hh=G-top,r=a.r;
   if(a.w>0){const p=1-a.w/a.m,pu=.5+.5*Math.sin(T*18);g.fillStyle=hexA(c,.05+.12*p);g.fillRect(a.x-r,G-hh*p,r*2,hh*p);
    g.strokeStyle=hexA(c,.35+.4*pu);g.lineWidth=2;g.setLineDash([7,7]);g.lineDashOffset=-T*30;g.beginPath();g.moveTo(a.x-r,G);g.lineTo(a.x-r,top);if(a.h<1000)g.lineTo(a.x+r,top);else g.moveTo(a.x+r,top);g.lineTo(a.x+r,G);g.stroke();g.setLineDash([]);g.lineDashOffset=0;return}
   const u=clamp(a.fl/.3,0,1);pillar(a.x,G+2,r*2,hh,c,.9*u);pillar(a.x,G+2,r*.6,hh,'#ffffff',.6*u)}},
 /* the Necromancer's hands: a column that warns w s, then closes once on whoever stands in it */
 maHand:{up(a,dt){if(a.w>0){a.w-=dt;if(a.w>0)return true;a.fl=.35;
    if(!cut&&mode==='play'&&P.hurt<=0&&Math.abs(P.x-a.x)<a.r&&!(P.dash>0)){
     if(P.blk&&P.bt<=pwin())parryFx(P.x,P.y-30);else if(P.blk){P.st=Math.max(0,P.st-16*sm());spark(P.x,P.y-30,'#8fdcff',8)}else if(!ducks()){const up=!P.on||P.y<G-40;hurtP(a.d);
      if(P.hurt>0&&up){P.vy=1300;P.drop=.3;sfx('mini_drag',{x:P.x})}}}
    spark(a.x,G-30,a.c,14);return true}
   a.fl-=dt;return a.fl>0},
  dr(a,c){const r=a.r,cl=TELC.w;
   if(a.w>0){const p=1-a.w/a.m,pu=.5+.5*Math.sin(T*16);g.fillStyle=hexA(c,.06+.1*p);g.fillRect(a.x-r,-20,r*2,G+20);
    g.strokeStyle=hexA(cl,.45+.4*pu);g.lineWidth=2;g.setLineDash([6,8]);g.lineDashOffset=T*30;g.beginPath();g.moveTo(a.x-r,G);g.lineTo(a.x-r,-20);g.moveTo(a.x+r,G);g.lineTo(a.x+r,-20);g.stroke();g.setLineDash([]);g.lineDashOffset=0;
    g.strokeStyle=hexA(c,.7);g.lineWidth=3;g.lineCap='round';for(let i=0;i<5;i++){const hx=a.x+(i-2)*r*.4,hy=G-8-p*(60+30*((i*37)%3))-6*Math.sin(T*6+i);g.beginPath();g.moveTo(hx,G);g.lineTo(hx,hy);g.moveTo(hx,hy);g.lineTo(hx-5,hy-8);g.moveTo(hx,hy);g.lineTo(hx+5,hy-8);g.stroke()}
    halo(a.x,G-20,r,c,.3+.3*p);return}
   const u=clamp(a.fl/.35,0,1);pillar(a.x,G+2,r*2,G+20,c,.8*u);pillar(a.x,G+2,r*.5,G+20,'#ffffff',.5*u)}}});
