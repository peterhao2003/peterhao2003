/* Storm's Rage charged by the storm (the owner's secret thunder axe, weapon 7, switched on for this test). The owner: "in a thunder storm, the
   lighting that are going to fall will hit the storm's rage and charge it up. when lighting hits the weapon you get a 35% damage boost for all
   storm rage moves and atks for 7 seconds"; asked, the owner chose that every storm bolt bends to the axe while it is held, and that the axe takes
   it (the hero unhurt). Checked: with the axe in hand a storm bolt on the hero, one far off, the storm's own weather and the "lightning strikes four
   spots" event all bend to the axe's spike (as drawn, in real frames, at rest facing either way and guarding): the hero unhurt, nothing hurt at
   the mark, the charge set to SRC.t, said once; with another weapon in
   hand or the axe thrown, the strikes as before; the boost on every Storm's Rage hit (a light and a heavy swing, Thunderbolt, the throw) and on
   nothing else (the fists while it is away, another weapon, the storm's own strike on a foe); the 7 s running down, a new bolt starting them
   again (no stacking), the boost gone after, a new island ending it; the axe in hand glowing while charged (flickering at the end); the marks
   blue while the axe is held; its text; no error. */
(function(){const out={steps:[],data:{}};const rec=(n,ok,info)=>out.steps.push({name:n,ok:!!ok,info:ok?undefined:info});
function finish(){out.errors=window.__errs;const p=document.createElement('pre');p.id='__t';p.textContent='B64['+btoa(unescape(encodeURIComponent(JSON.stringify(out))))+']';document.body.appendChild(p)}
const GS0=goalStep,W2=weapon2;
try{window.__noCamp=1;window.__noFast=1;window.requestAnimationFrame=()=>0;window.__srOn=1;const DT=1/60;
 const own=(n,f)=>{try{return f()}catch(e){rec(n,false,{err:String(e&&e.stack||e)});return undefined}};
 const keys=()=>{for(const k in D)D[k]=0;for(const k in K)K[k]=0};
 const ALL={1:1,2:1,3:1,4:1,5:1,6:1,7:1};
 localStorage.clear();readSave(1);cleanSave();SAVE.wf=Object.assign({},ALL);SAVE.wl=[7,0];SAVE.she='';save();readSave(1);cleanSave();readRun(1);save();startPlay();cut=null;
 /* island 5: a storm island (weather lightning) or a calm meadow, flat (no ledges); no foes, chest or event; its goal check off */
 const isle=th=>{th=th||'storm';goalStep=()=>{};keys();setupStage(5,{s:5,kind:'normal',goal:'clear',th,name:'Test',haz:th==='storm'?'lightning':'',chest:false,forge:false});
  cut=null;SCN=null;gs.ev=null;enemies=[];zones=[];eshots=[];chests=[];bolts=[];pops=[];PL=[];hz.t=1e9;fade=0};   /* PL: no ledges (a random one under the hero caught the Air Smash once) */
 /* the hero holding weapon w (the other carried), in the middle at full health, nothing pressed */
 const hero=(w,o)=>{keys();SAVE.wl=w===7?[7,0]:[w,7];P.w=w;stats();P.hp=P.mh=5000;P.st=P.ms;P.x=WW/2;P.y=G;P.on=true;P.vy=0;P.vx=0;P.f=1;P.act='';P.sk0='';P.blk=0;P.dash=0;P.hurt=0;P.stun=0;
  P.e=0;P.did=0;P.dzk='';P.dg=2;P.cds=P.cds.map(()=>0);P.cdt=P.cdt.map(()=>0);P.acd=0;P.srX=null;P.srW=0;P.srQ=0;P.srGs=gs;P.srBk=0;P.srLit=0;P.srChg=0;P.srTp=null;P.dcd=0;P.crit=0;P.lust=0;P.cbn=0;
  P.en=P.en||{};P.en[7]=0;Object.assign(P,o||{});for(let i=0;i<10;i++)step(DT)};
 const tk=n=>{for(let i=0;i<(n||1);i++)step(DT)};
 /* one storm bolt marked at x, run through the game's own zone code until it has struck */
 const strike=x=>{zones.push({bolt:1,x,r:44,t:.05,m:1.05,d:12/DIFM[DIFF]});let t=0;while(t<.5&&!zones.some(z=>z.bolt&&z.done)){step(DT);t+=DT}const r=zones.find(z=>z.bolt&&z.done);step(DT);return r};
 const spike=()=>{const t=srRestTip();return[P.x+P.f*t[0],P.y+t[1]]};   /* the spike at rest */
 const dummy=(x,o)=>{const z=mk('zombie',x,G,{tm:99});z.hp=z.mh=99999;z.s='idle';z.tm=99;z.rev=1;z.f=x>P.x?-1:1;z.guard=0;z.esh=0;Object.assign(z,o||{});enemies.push(z);return z};
 const S={};

 /* 1-6: the strikes */
 own('1',()=>{isle();hero(7);const h0=P.hp;pops=[];bolts=[];const z=strike(P.x),[sx,sy]=spike(),bs=bolts.filter(b=>b.ft);
  const r={hurt:h0-P.hp,chg:P.srChg,said:pops.filter(p=>p.t==='Charged!').length,bent:bs.length,end:bs.length?[Math.round(bs[bs.length-1].x),Math.round(bs[bs.length-1].y)]:null,spike:[Math.round(sx),Math.round(sy)],
   top:bs.length?Math.round(bs[0].x0):null,mark:z&&z.x,plain:bolts.filter(b=>!b.ft&&b.y===G).length};S.on=r;
  rec('1. a storm bolt marked on the hero bends to the axe\'s spike: the hero unhurt, the charge set to '+SRC.t+' s, "Charged!" said, no bolt on the mark',
   r.hurt===0&&Math.abs(r.chg-SRC.t)<DT*1.5&&r.said===1&&r.bent>=2&&r.end&&Math.hypot(r.end[0]-r.spike[0],r.end[1]-r.spike[1])<2&&r.top===Math.round(r.mark)&&r.plain===0,r)});
 /* 1b. in real frames: the bolt ends on the spike where the main draw drew it (P.srTp). At rest that is where the two-handed hold puts it (srRestTip), facing either way;
    guarding (the axe held another way) it is elsewhere, and the bolt follows. Each point is checked to lie on the drawn axe (pixels round it) */
 own('1b',()=>{isle();hero(7);let ts=performance.now();last=ts;const fr=n=>{for(let i=0;i<n;i++){ts+=1000/60;frame(ts)}};
  let tp=null;const C0=srRodHit;srRodHit=function(z){tp=P.srTp?P.srTp.slice():null;return C0.apply(this,arguments)};
  const on=t=>{if(!t)return 0;const c=document.createElement('canvas');c.width=260;c.height=260;const x=c.getContext('2d'),g0=g;g=x;
    try{x.setTransform(1,0,0,1,130-P.x,190-P.y);PSMD=1;drawP()}finally{PSMD=0;g=g0}
    const d=x.getImageData(Math.round(t[0]-P.x+130)-3,Math.round(t[1]-P.y+190)-3,7,7).data;let n=0;for(let i=3;i<d.length;i+=4)if(d[i]>40)n++;return n};
  const dist=(a,b)=>a&&b?+Math.hypot(a[0]-b[0],a[1]-b[1]).toFixed(2):null,r={};
  try{fr(30);r.sp=spike();r.rest=P.srTp&&P.srTp.slice();r.onRest=on(r.rest);
   P.f=-1;fr(30);r.spL=spike();r.restL=P.srTp&&P.srTp.slice();r.onRestL=on(r.restL);P.f=1;fr(10);
   K.f=1;fr(40);r.guard=P.srTp&&P.srTp.slice();r.onGuard=on(r.guard);
   bolts=[];zones.push({bolt:1,x:P.x+150,r:44,t:.02,m:1.05,d:1});let n=0;while(!tp&&n++<30)fr(1);K.f=0;
   const bs=bolts.filter(b=>b.ft);r.tp=tp;r.end=bs.length?[bs[bs.length-1].x,bs[bs.length-1].y]:null;r.chg=P.srChg}
  finally{srRodHit=C0;keys()}
  r.dRest=dist(r.rest,r.sp);r.dRestL=dist(r.restL,r.spL);r.dGuard=dist(r.guard,r.rest);r.dEnd=dist(r.end,r.tp);r.dTp=dist(r.tp,r.guard);S.tip=r;
  rec('1b. in real frames the bolt ends on the spike as drawn: at rest where the two-handed hold puts it (facing either way), guarding somewhere else, and on the axe each time',
   r.dRest<4&&r.dRestL<4&&r.onRest>=4&&r.onRestL>=4&&r.dGuard>20&&r.onGuard>=4&&r.dEnd<1&&r.dTp<4&&r.chg>0,r)});
 own('2',()=>{isle();hero(7);const z0=dummy(WW/2+200),h0=P.hp;bolts=[];strike(WW/2+200);const bs=bolts.filter(b=>b.ft);
  const r={hurt:h0-P.hp,chg:+P.srChg.toFixed(3),foe:99999-z0.hp,top:bs.length?Math.round(bs[0].x0):null};
  rec('2. one marked 200 px away bends to the axe too (from over its mark), and the foe standing in that mark is not hurt',r.hurt===0&&r.chg>SRC.t-.05&&r.foe===0&&r.top===WW/2+200,r)});
 own('3',()=>{isle();hero(7);hz.t=0;let t=0;const h0=P.hp;while(t<3&&!(P.srChg>0)){P.x=WW/2;step(DT);t+=DT}
  rec('3. the storm island\'s own weather lightning charges it, the hero unhurt',P.srChg>0&&P.hp===h0,{t:+t.toFixed(2),chg:P.srChg,hurt:h0-P.hp})});
 own('4',()=>{isle('meadow');hero(7);gs.ev={k:'bolts',t:.5,ph:0,on:0,dir:1,w:0,list:null};let t=0;const h0=P.hp;while(t<3&&!(P.srChg>0)){P.x=WW/2;step(DT);t+=DT}gs.ev=null;
  rec('4. the "lightning strikes four spots" event\'s bolts charge it too, the hero unhurt',P.srChg>0&&P.hp===h0,{t:+t.toFixed(2),chg:P.srChg,hurt:h0-P.hp})});
 own('5',()=>{isle();hero(0);const z0=dummy(WW/2+20),h0=P.hp;bolts=[];strike(P.x);
  const r={hurt:h0-P.hp,chg:P.srChg,foe:99999-z0.hp,plain:bolts.filter(b=>!b.ft&&b.y===G).length};
  rec('5. with another weapon in hand (Storm\'s Rage on the back) the bolt strikes its mark as before: the hero and a foe there hurt, no charge',r.hurt>0&&r.chg===0&&r.foe===22&&r.plain===1,r)});
 own('6',()=>{isle();hero(7);D.q=.15;let n=0;while(!(P.srX&&P.srX.s==='floor')&&n++<400)tk(1);P.x=WW/2;P.hurt=0;const h0=P.hp;strike(P.x);
  const r={away:!!P.srX,hurt:h0-P.hp,chg:P.srChg};
  /* called back (Q again) it flies home and is caught in hand (srCatch, the throw's own, which srRodHit must not replace); then a bolt comes to it */
  P.hurt=0;D.q=.15;n=0;while(P.srX&&n++<400)tk(1);r.home=!P.srX;r.n=n;tk(30);P.hurt=0;const h1=P.hp;strike(P.x);r.hurt2=h1-P.hp;r.chg2=P.srChg;
  rec('6. with the axe thrown the bolt strikes as before (the hero hurt in its mark), no charge; called back and caught, the next bolt comes to it again',
   r.away&&r.hurt>0&&r.chg===0&&r.home&&r.hurt2===0&&r.chg2>0,r)});

 /* 7-9: the boost. Each hit on a fresh dummy (no crit, nothing else that scales it), charged and not: the health it takes */
 const hit=(w,charged,act,o)=>{isle('meadow');hero(w,o);const z=dummy(WW/2+40);if(charged)P.srChg=SRC.t;const hp0=z.hp;act(z);let n=0;while(z.hp===hp0&&n++<240){if(charged)P.srChg=SRC.t;tk(1)}
  return +(hp0-z.hp).toFixed(4)};
 const pair=(w,act,o)=>{const a=hit(w,false,act,o),b=hit(w,true,act,o);return{plain:a,charged:b,k:a?+(b/a).toFixed(4):null}};
 own('7',()=>{const R={light:pair(7,()=>{D.e=.15}),heavy:pair(7,()=>{D.r=.15}),bolt:pair(7,()=>{D.g=.15}),throw:pair(7,()=>{D.q=.15})};S.boost=R;
  rec('7. charged, every Storm\'s Rage hit does 35% more: a light swing, a heavy swing, Thunderbolt and the throw',Object.values(R).every(r=>r.plain>0&&Math.abs(r.k-(1+SRC.b))<.005),R)});
 /* 7b. whole moves, each part on its own: the damage a dummy takes from each part (tagged by the function that dealt it), plain and charged */
 own('7b',()=>{const H0=hurtFoe,PARTS={srDiveBolt:'smash bolt',plungeCut:'smash cut',plungeLand:'smash landing',srBoltFire:'bolts',srSmash:'the smash',srCrackStrike:'cracks',srPwHit:'ground waves'},F0={};let TAG='',Z=null,dmg={};
  hurtFoe=function(o,a,k){const h=o.hp,r=H0.apply(this,arguments);if(o===Z){const t=TAG||k;dmg[t]=+((dmg[t]||0)+(h-o.hp)).toFixed(4)}return r};
  for(const f in PARTS){F0[f]=window[f];window[f]=function(){const t0=TAG;TAG=PARTS[f];try{return F0[f].apply(this,arguments)}finally{TAG=t0}}}
  const whole=(charged,dx,setup,act,ticks,each)=>{isle('meadow');hero(7);Z=dummy(WW/2+dx);dmg={};if(setup)setup();const x0=Z.x;act();
    for(let i=0;i<ticks;i++){if(charged)P.srChg=SRC.t;if(each)each(i);Z.x=x0;tk(1)}return dmg};
  const both=(...a)=>{const p=whole(false,...a),c=whole(true,...a),r={};for(const t of new Set([...Object.keys(p),...Object.keys(c)]))r[t]={plain:p[t]||0,charged:c[t]||0,k:p[t]?+((c[t]||0)/p[t]).toFixed(4):null};return r};
  let R;try{R={airSmash:both(20,()=>{P.y=G-140;P.on=false;P.vy=0},()=>{D.r=.15},180),thunderfall:both(60,null,()=>{D.g=.15},420,i=>{K.g=i<200?1:0;
   /* the last smash comes down at the pointer: here where the hero stood, 60 px from the dummy, so that a crack strikes it too */
   const a=P.srJ>0;SG.aim=SG.pin=a;if(a){SG.px=WW/2-cam;SG.py=G-20-camY}})}}
  finally{SG.aim=SG.pin=false;hurtFoe=H0;for(const f in F0)window[f]=F0[f]}
  S.boost2=R;const ok=(m,need)=>need.every(t=>m[t]&&m[t].plain>0)&&Object.values(m).every(v=>v.plain>0&&Math.abs(v.k-(1+SRC.b))<.005);
  rec('7b. whole moves, part by part, do 35% more: the Air Smash (its bolt and its landing) and Thunderfall (its bolts, the smash, its two ground waves and the cracks)',
   ok(R.airSmash,['smash bolt','smash landing'])&&ok(R.thunderfall,['bolts','the smash','cracks','ground waves']),R)});
 own('8',()=>{const fists=(()=>{const f=c=>{isle('meadow');hero(7);D.q=.15;let n=0;while(!(P.srX&&P.srX.s==='floor')&&n++<400)tk(1);P.x=WW/2;P.f=1;const z=dummy(WW/2+30);if(c)P.srChg=SRC.t;
     const hp0=z.hp;D.e=.15;n=0;while(z.hp===hp0&&n++<240){if(c)P.srChg=SRC.t;tk(1)}return{d:+(hp0-z.hp).toFixed(4),fst:!!P.fst}};const a=f(0),b=f(1);return{plain:a.d,charged:b.d,fst:a.fst&&b.fst}})();
  const sword=pair(0,()=>{D.e=.15}),X=(()=>{const f=c=>{isle();hero(0);const z=dummy(WW/2+200);if(c)P.srChg=SRC.t;strike(WW/2+200);return 99999-z.hp};return{plain:f(0),charged:f(1)}})();
  /* the Razor Dash boon's cut (a light hit too) dashing through a foe with the axe in hand */
  const dash=(()=>{const f=c=>{isle('meadow');hero(7);P.bo={trail:1};stats();P.st=P.ms;P.dcd=0;const z=dummy(WW/2+30);if(c)P.srChg=SRC.t;const hp0=z.hp;D.c=.15;let n=0,d=0,sd=0;
     while(n++<30){if(c)P.srChg=SRC.t;tk(1);if(P.dash>0)sd=1;if(z.hp<hp0&&!d)d=hp0-z.hp}P.bo={};stats();return{d:+d.toFixed(4),dashed:!!sd}};const a=f(0),b=f(1);return{plain:a.d,charged:b.d,dashed:a.dashed&&b.dashed}})();
  const R={fists,sword,storm:X,dash};S.none=R;
  rec('8. and nothing else: not the fists while it is away, not another weapon, not the storm\'s own strike on a foe, not the Razor Dash boon\'s cut',
   fists.fst&&fists.plain>0&&fists.plain===fists.charged&&sword.plain>0&&sword.k===1&&X.plain===22&&X.charged===22&&dash.plain>0&&dash.plain===dash.charged,R)});

 /* 9-11: the time */
 own('9',()=>{isle();hero(7);strike(P.x);const c0=P.srChg;tk(180);const c1=P.srChg;strike(P.x);const c2=P.srChg;tk(Math.round(SRC.t/DT)+3);const c3=P.srChg;
  const r={c0:+c0.toFixed(3),after3s:+c1.toFixed(3),again:+c2.toFixed(3),end:c3};
  rec('9. the charge runs down (3 s later 3 s less), a new bolt starts its 7 s again (not 11), and it runs out',Math.abs(c0-SRC.t)<.03&&Math.abs(c1-(SRC.t-3))<.05&&Math.abs(c2-SRC.t)<.03&&c3===0,r)});
 own('10',()=>{isle('meadow');hero(7);P.srChg=.5;tk(40);const left=P.srChg;const z=dummy(WW/2+40),hp0=z.hp;D.e=.15;let n=0;while(z.hp===hp0&&n++<240)tk(1);const d=hp0-z.hp;
  const p=hit(7,false,()=>{D.e=.15});rec('10. once it has run out the boost is gone',left===0&&Math.abs(d-p)<1e-6,{left,d,plain:p})});
 own('11',()=>{isle();hero(7);strike(P.x);const c=P.srChg;isle('meadow');rec('11. a new island ends it',c>0&&P.srChg===0,{before:c,after:P.srChg})});

 /* 12-13: the look */
 const got=[];weapon2=function(x,y,a,w){if(w===7)got.push(+SRLV.toFixed(3));return W2.apply(this,arguments)};
 own('12',()=>{isle('meadow');hero(7);const take=(c,tt)=>{P.srChg=c;P.srLit=0;got.length=0;T=tt;drawP();return got.slice()};
  const r={none:take(0,1.234),full:take(5,1.234),end:[.1,.2,.3,.4].map(tt=>take(1,tt)).flat(),hit:(()=>{P.srLit=1;P.srChg=5;got.length=0;T=1.234;drawP();return got.slice()})()};weapon2=W2;S.glow=r;
  const endV=r.end.filter(v=>v>0);
  rec('12. charged, the axe in hand glows ('+SRC.gl+', flickering in its last 1.5 s), unlit without it, and a lit move still lights it fully',
   r.none.every(v=>v===0)&&r.full.includes(SRC.gl)&&endV.length===4&&Math.max(...endV)-Math.min(...endV)>.03&&Math.max(...endV)<=SRC.gl+1e-9&&r.hit.includes(1),r)});
 weapon2=W2;
 own('13',()=>{const c=document.createElement('canvas');c.width=200;c.height=80;const x=c.getContext('2d');
  const look=w=>{isle('meadow');hero(w);const z={bolt:1,x:100,r:44,t:.5,m:1.05,d:1};x.setTransform(1,0,0,1,0,0);x.fillStyle='#000';x.fillRect(0,0,200,80);const g0=g;g=x;T=1.234;
   try{x.setTransform(1,0,0,1,0,40-G);drawBoltZone(z)}finally{g=g0}const d=x.getImageData(70,38,60,6).data;let r=0,b=0;for(let i=0;i<d.length;i+=4){r+=d[i];b+=d[i+2]}return{r,b}};
  const a=look(7),s=look(0);rec('13. while the axe is held the marks are the axe\'s blue (it will come to the axe); with another weapon the storm\'s yellow',a.b>a.r*1.3&&s.r>s.b*1.3,{axe:a,sword:s})});
 rec('14. its info text tells of it',/In a thunderstorm the lightning comes to the axe in your hands instead of striking you, and each bolt charges it: 35% more damage for all its moves for 7 seconds/.test(WP[7].info),WP[7].info);
 rec('no error',!(window.__errs||[]).length,window.__errs);
}catch(e){rec('no error',0,String(e&&e.stack||e))}weapon2=W2;goalStep=GS0;window.__srOn=0;finish()})();
