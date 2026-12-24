/* the eight foes of 2026-12-24 (the owner: "add more enimey variity"; docs/game-notes.md, "The eight of December"): each does one thing nobody else does, shows it first, and has one clear answer.
   Boar: jump over it. Tortoise: a heavy blow turns it over. Cave spider: look up. Gargoyle: step aside. Salamander: get behind the fire. Yeti: smash its snowball. Spell book: strike while it is open.
   And the chest that is none keeps what was in it. */
(function(){const out={steps:[],data:{}};const rec=(n,ok,info)=>out.steps.push({name:n,ok:!!ok,info:ok?undefined:info});
function finish(){out.errors=window.__errs;const p=document.createElement('pre');p.id='__t';p.textContent='B64['+btoa(unescape(encodeURIComponent(JSON.stringify(out))))+']';document.body.appendChild(p)}
try{window.__noCamp=1;const DT=1/120,near=(a,b,e)=>Math.abs(a-b)<=(e||.01),r2=x=>Math.round(x*100)/100;
 const keys=()=>{for(const k in D)D[k]=0;for(const k in K)K[k]=0};
 const hero=x=>{P.bo={};stats();P.mh=P.hp=9000;P.st=P.ms=9000;P.stun=0;P.hurt=0;P.dash=0;P.x=x;P.y=G;P.on=true;P.vy=0;P.ivx=0;P.f=1;P.act=null;P.blk=0;KLV=0;KLJ=0;hst=0};
 const land=(d,th,x)=>{localStorage.clear();readSave(1);cleanSave();readRun(1);SAVE.dsel=d;DIFF=d;save();startPlay();cut=null;keys();setupStage(5,{s:5,kind:'normal',goal:'clear',th:th||'meadow',name:'Test',haz:'',chest:false,forge:false});
  cut=null;gs.ev=null;enemies=[];zones=[];eshots=[];chests=[];PL=[];hero(x||400);hits=[]};
 let hits=[];const HP0=hurtP;window.hurtP=function(a){if(a>0&&!(P.hurt>0))hits.push([r2(T),a]);return HP0.apply(this,arguments)};
 const run=(sec,each)=>{let t=0;while(t<sec-1e-9){P.hp=P.mh=9000;P.st=P.ms=9000;if(each&&each(t)===true)return t;step(DT);T+=DT;t+=DT}return -1};
 const foe=(t,x,ex)=>{const o=mk(t,x,FLY[t]?G-110:G,ex||{});o.hp=o.mh=1e5;o.tm=.05;enemies.push(o);return o},other=()=>{const q=mk('goblin',1560,G,{s:'stagger',tm:999});enemies.push(q)};   /* somebody else is still about: a statue asleep would wake otherwise */
 const jump=()=>{if(P.on)D.w=.1},lost=(o,f)=>{const h=o.hp;f();return Math.round(h-o.hp)};
 const N=['Easy','Normal','Hard','God'];

 /* ===== the boar ===== */
 {const R={};for(const d of [0,1,2,3]){land(d);const o=foe('boar',680);let t0=-1;const t=run(6,()=>{if(o.s==='crouch'&&t0<0)t0=T;return hits.length>0});const w=T-t0;
   land(d);const b=foe('boar',680);let n=0,was='';const e=run(9,()=>{if(b.s!==was){if(b.s==='lunge')n++;was=b.s}if(b.s==='lunge'&&Math.abs(b.x-P.x)<92&&(P.x-b.x)*b.f>0)jump();return b.s==='stagger'});R[N[d]]=[t>0,r2(w),n,e>0,hits.length];
   if(!(t>0&&w>=EN.boar.wt&&w<EN.boar.wt+.75&&n===(d>1?2:1)&&e>0&&!hits.length))R.bad=1}
  rec('the boar paws the ground for '+EN.boar.wt+' s, then it is upon whoever stands there; a jump clears it, and it stands there dizzy (on Hard and God it turns once and comes again first)',!R.bad,R);out.data.boar=R;
  land(1);const o=foe('boar',680);run(8,()=>{if(o.s==='lunge'&&Math.abs(o.x-P.x)<92)jump();return o.s==='stagger'});const a=lost(o,()=>hurtFoe(o,10,'L'));o.s='idle';o.tm=9;const b=lost(o,()=>hurtFoe(o,10,'L'));
  rec('a dizzy boar takes 1.6 times as much ('+a+' instead of '+b+')',near(a/b,1.6,.12),{a,b});
  land(2);const p=foe('boar',680);let at=0;run(6,()=>{if(p.s==='lunge'&&Math.abs(p.x-P.x)<70)K.f=1;return p.s==='stagger'});keys();at=p.nfl;
  rec('a block at the last moment throws it on its back, and nobody is hurt',p.s==='stagger'&&at===1&&!hits.length,{s:p.s,at,hits})}

 /* ===== the tortoise ===== */
 {land(1);const o=foe('turtle',452);o.s='idle';o.tm=5;run(.05);const a=lost(o,()=>hurtFoe(o,6,'L'));run(.05);const s1=o.s,b=lost(o,()=>hurtFoe(o,6,'L')),c=lost(o,()=>hurtFoe(o,12,'H'));run(.03);const s2=[o.s,o.nfl,o.guard];
  rec('a light blow sends the tortoise into its shell, the next one only rings on it, a heavy blow turns it on its back',a===6&&s1==='shell'&&b===0&&c>=12&&s2[0]==='stagger'&&s2[1]===1&&!s2[2],{a,s1,b,c,s2});
  const R={};for(const d of [1,2,3]){land(d);const q=foe('turtle',620);const t=run(8,()=>hits.length>0),sw=q.s;land(d);const j=foe('turtle',620);let seen=0;const e=run(9,()=>{if(j.s==='lunge')seen=1;if(j.s==='lunge'&&Math.abs(j.x-P.x)<74&&(P.x-j.x)*j.vx>0)jump();return seen&&j.s==='stagger'});R[N[d]]=[t>0,sw,e>0,j.gxdz,hits.length];if(!(t>0&&e>0&&j.gxdz===1&&hits.length<=1))R.bad=1}
  rec('from Normal on it comes at him as a whirling shell; who jumps over it stands beside a dizzy tortoise in the end',!R.bad,R);out.data.turtle=R;
  land(0);const q=foe('turtle',620);let sh=0;run(6,()=>{if(q.s==='shell'||q.s==='lunge')sh=1});rec('on Easy it only does that when it was hurt',sh===0,q.s)}

 /* ===== the cave spider ===== */
 const under=(d,x)=>{land(d,'night',x);PL=[{x:500,y:206,w:190,dead:0,warn:0,x0:500}];const o=mk('spider',600,G,{});o.hp=o.mh=1e5;enemies.push(o);other();nfPlace();return o};
 {const R={};for(const d of [0,1,2,3]){let o=under(d,200);const y0=o.y;run(2.5);const st=[o.s,Math.abs(o.y-y0)<5,o.gxhm&&o.gxhm.p===PL[0]];P.x=o.x;let t0=-1;const t=run(3,()=>{if(o.s==='hwind'&&t0<0)t0=T;return hits.length>0}),w=T-t0;
   o=under(d,200);run(.5);P.x=o.x;run(3,()=>{if(o.s==='hwind'&&o.tm<NFV.hang[d]*.75)P.x=o.x-88;return o.s==='idle'});const miss=hits.length;R[N[d]]=[st,t>0,r2(w),miss];if(!(st[0]==='hang'&&st[1]&&st[2]&&t>0&&w>=NFV.hang[d]&&w<NFV.hang[d]+.4&&!miss))R.bad=1}
  rec('the spider waits under its ledge as long as nobody walks below it; then a shadow on the floor for '+NFV.hang.join('/')+' s, and it is down; who steps aside is not touched',!R.bad,R);out.data.spider=R;
  let o=under(2,200);run(.4);hurtFoe(o,5,'K');run(.05);const s1=o.s;run(1.5,()=>o.s==='stagger');const s2=[o.s,near(o.y,G,1),hits.length];
  rec('shot on its thread it falls on its back and is dazed',s1==='drop'&&s2[0]==='stagger'&&s2[1]&&s2[2]===0,{s1,s2});
  const C={};for(const d of [0,2]){o=under(d,200);run(.4);P.x=600;run(3,()=>o.s==='idle');let up=0,hg=0;run(14,()=>{P.x=60;if(o.s==='climb')up=1;if(up&&o.s==='hang')hg=1;return hg===1});C[d]=[up,hg]}
  rec('after a while on the ground it climbs up again (not on Easy)',!C[0][0]&&C[2][0]===1&&C[2][1]===1,C)}

 /* ===== the gargoyle ===== */
 const statue=(d,x)=>{land(d,'dusk',x);const o=mk('garg',700,G-24,{s:'solid',guard:1,gxas:1e9,on:false});o.hp=o.mh=1e5;enemies.push(o);other();return o};
 {let o=statue(2,320);run(2.5);const s0=o.s,k=lost(o,()=>hurtFoe(o,10,'L'));run(.1);const s1=o.s;o=statue(2,320);run(.2);P.x=500;run(.2);const s2=o.s;
  rec('the gargoyle is a statue until he comes near or knocks on it, and a light blow does nothing to stone',s0==='solid'&&k===0&&s1==='wake'&&s2==='wake',{s0,k,s1,s2});
  const R={};for(const d of [0,1,2,3]){o=statue(d,520);let t0=-1;const t=run(9,()=>{if(o.s==='wind'&&t0<0)t0=T;return hits.length>0}),w=T-t0;
   o=statue(d,520);let sd=0;run(9,()=>{if(o.s==='wind'&&o.tm<.2){if(!sd)sd=P.x<800?1:-1;K.d=sd>0?1:0;K.a=sd<0?1:0;if(P.on&&o.tm<.12)D.c=.1}return sd&&o.s==='solid'});keys();const miss=hits.length,g1=[o.guard,near(o.y,G-24,1)],l=lost(o,()=>hurtFoe(o,10,'L')),h=lost(o,()=>hurtFoe(o,20,'H'));
   R[N[d]]=[t>0,r2(w),miss,g1,l,h,o.s];if(!(t>0&&w>=NFV.frz[d]&&w<NFV.frz[d]+.45&&!miss&&g1[0]===1&&g1[1]&&l===0&&h>=20&&o.s==='stagger'))R.bad=1}
  rec('over his head it turns to stone, and after '+NFV.frz.join('/')+' s it falls; who gets away is not hurt; on the ground it is stone for a while: a light blow rings on it, a heavy one breaks it open',!R.bad,R);out.data.garg=R}

 /* ===== the salamander ===== */
 {const R={};for(const d of [0,1,2,3]){land(d,'sunset');let o=foe('salam',520);let t0=-1;const t=run(5,()=>{if(o.s==='wind'&&t0<0)t0=T;return hits.length>0}),w=T-t0;
   land(d,'sunset');o=foe('salam',520);let b=0;run(6,()=>{if(o.s==='wind'&&o.tm<.18&&!b){b=1;P.x=o.x+70}return b&&o.s==='idle'});const behind=hits.length;
   land(d,'sunset');o=foe('salam',520);b=0;run(6,()=>{if(o.s==='wind'&&o.tm<.1&&!b){b=1;P.x=o.x+o.f*(NFV.fire[d]+60)}return b&&o.s==='idle'});const far=hits.length;
   R[N[d]]=[t>0,r2(w),behind,far];if(!(t>0&&w>=EN.salam.wt&&w<EN.salam.wt+.3&&!behind&&!far))R.bad=1}
  rec('the salamander draws in its breath for '+EN.salam.wt+' s, then the fire is there; behind it and out of its reach nobody is burned',!R.bad,R);out.data.salam=R;
  const late=tm=>{land(1,'sunset');const o=foe('salam',520);run(4,()=>o.s==='wind'&&o.tm<tm);const l=lost(o,()=>{hurtFoe(o,20,'H');run(.02)});return[o.s,l]};const a=late(.75),b=late(.4),c=(()=>{land(1,'sunset');const o=foe('salam',520);run(4,()=>o.s==='wind'&&o.tm<.4);hurtFoe(o,20,'L');run(.02);return o.s})();
  rec('a heavy blow on its glowing throat, and it swallows its own fire: dazed, and burned by it; too early or with a light blow it goes on',a[0]==='wind'&&b[0]==='stagger'&&b[1]>20&&c==='wind',{a,b,c})}

 /* ===== the yeti ===== */
 const ball=(d,x)=>{land(d,'snow',x||400);const o=foe('yeti',690);run(5,()=>eshots.some(a=>a.kind==='snowb'));return[o,eshots.find(a=>a.kind==='snowb')]};
 {let [o,a]=ball(2);const r0=a.r;const t=run(3,()=>hits.length>0),r1=a.r;const q=[];
  [o,a]=ball(2);run(3,()=>{if(Math.abs(a.x-P.x)<74&&a.x>P.x-10)jump();return !eshots.includes(a)});q.push(hits.length);
  [o,a]=ball(2);run(3,()=>{if(a.x-P.x<95)D.e=.1;return !eshots.includes(a)});const cutAt=a.x;q.push(hits.length);
  [o,a]=ball(2);const h0=o.hp;run(3,()=>{if(a.x-P.x<62&&!a.own)K.f=1;else K.f=0;return !eshots.includes(a)});keys();const back=[!!a.own,Math.round(h0-o.hp)];
  rec('the snowball grows as it rolls (from '+r2(r0)+' to '+r2(r1)+') and knocks him down; a jump clears it, a blow breaks it, a block at the last moment sends it back at the yeti',t>0&&r1>r0+2&&q[0]===0&&q[1]===0&&cutAt>P.x&&back[0]&&back[1]>=20&&!hits.length,{t,r0,r1,q,cutAt,back,hits});
  const R={};for(const d of [0,1,2,3]){land(d,'snow');const y=foe('yeti',455);let t0=-1,sp=0;const t=run(4,()=>{if(y.s==='wind'&&t0<0)t0=T;return hits.length>0}),w=T-t0;run(.1,()=>{if(eshots.some(e=>e.kind==='icew'))sp=1});R[N[d]]=[t>0,r2(w),sp];if(!(t>0&&w>=EN.yeti.wt-.02&&w<EN.yeti.wt+.05&&sp===(d>0?1:0)))R.bad=1}
  rec('close by it takes '+EN.yeti.wt+' s to lift both fists; from Normal on ice breaks out of the ground where they fall',!R.bad,R);out.data.yeti=R;
  land(2,'snow',300);eshots.push({kind:'icew',x:420,y:G-10,vx:-240,vy:0,gy:0,d:8,l:.95,q:[],fl:G});const s=run(1.4,()=>hits.length>0);
  land(2,'snow',300);eshots.push({kind:'icew',x:420,y:G-10,vx:-240,vy:0,gy:0,d:8,l:.95,q:[],fl:G});const ic=eshots[0];run(1.4,()=>{if(ic.x-P.x<44)jump()});rec('the spikes run over the ground at him; a jump clears them',s>0&&!hits.length&&ic.q.length>8,{s,hits,n:ic.q.length})}

 /* ===== the spell book ===== */
 {const R={},want=[1,3,3,5];for(const d of [0,1,2,3]){land(d,'night');const o=foe('tome',600);o.tm=.6;run(.2);const a=lost(o,()=>hurtFoe(o,10,'L')),g0=o.guard;run(6,()=>eshots.some(e=>e.kind==='page'));const n=eshots.filter(e=>e.kind==='page').length,b=lost(o,()=>hurtFoe(o,10,'L')),op=o.s;let w=0;run(4,()=>{w+=DT;return o.s!=='open'});
   R[N[d]]=[a,g0,n,op,b,r2(w)];if(!(a===0&&g0===1&&n===want[d]&&op==='open'&&b===10&&near(w,NFV.open[d],.05)))R.bad=1}
  rec('the book is hard leather while it is shut; to throw its sheets ('+want.join('/')+') it opens, and stays open for '+NFV.open.join('/')+' s',!R.bad,R);out.data.tome=R;
  land(1,'night');const o=foe('tome',600);o.tm=.6;run(.2);const h=lost(o,()=>hurtFoe(o,20,'H'));rec('a heavy blow knocks a shut book open',h>=20&&o.s==='stagger'&&!o.guard,{h,s:o.s});
  land(1,'night');const q=foe('tome',600);run(6,()=>hits.length>0);rec('its sheets cut',hits.length>0,q.s)}

 /* ===== the chest that is none ===== */
 const box=(x,it)=>{land(1,'autumn');other();chests.push({x,y:G,vy:0,open:0,item:it||'sh:std',mim:1})};
 {box(440);D.e=.1;run(.05);const o=enemies.find(q=>q.t==='mimic'),n=chests.length,s=o&&o.s;run(4,()=>hits.length>0);const hit=hits.length,sp=P.sp;hurtFoe(o,99999,'H');run(.02);const c=chests[0]||{};
  rec('a hand on its lid wakes it, and it bites; beaten it gives back the chest it had swallowed, with what was in it',!!o&&!n&&s==='wake'&&hit>0&&o.dead&&chests.length===1&&c.item==='sh:std'&&!c.mim&&P.sp>sp,{o:!!o,n,s,hit,c,sp:[sp,P.sp]});
  box(450);strike('L');const b=enemies.find(q=>q.t==='mimic');box(700);P.f=1;strike('L');const f=chests.length;knives=[{x:700,y:G-14}];nfChests();knives=[];const k=enemies.find(q=>q.t==='mimic');
  rec('a blade or an arrow that hits it first wakes it dizzy; out of reach nothing happens',!!b&&b.s==='stagger'&&f===1&&!!k&&k.s==='stagger'&&!chests.length,{b:b&&b.s,f,k:k&&k.s});
  box(440,'sh:wood');D.e=.1;run(.05);cleared=true;exit=true;saveRun();const ch=(RUN||{}).ch||[];
  rec('saved while it is up and about, it is kept as the chest it had swallowed',ch.length===1&&ch[0].item==='sh:wood'&&!ch[0].mim,{ch});
  box(440,'sh:wood');D.e=.1;run(.05);poofAll();rec('when the isle ends and its foes vanish, the chest stays',chests.length===1&&chests[0].item==='sh:wood',chests);
  box(440);chests[0].mim=0;D.e=.1;run(.05);rec('an honest chest opens as ever',!enemies.some(q=>q.t==='mimic')&&(chests[0]||{}).open>0,chests)}

 /* ===== touching ===== */
 {const bad=[];for(const [t,s] of [['garg','solid'],['garg','wake'],['garg','drop'],['spider','hang'],['spider','hwind'],['turtle','shell'],['tome','open'],['salam','breath'],['mimic','wake']])if(!touchOff({t,s,x:0,y:0,f:1}))bad.push(t+' '+s);for(const t in NFU)if(touchOff({t,s:'idle',x:0,y:0,f:1}))bad.push(t+' idle');
  rec('to brush against one of them does not hurt while it is stone, on its thread or busy with a blow; otherwise it does as with every foe',!bad.length,bad)}
 rec('no page errors',!window.__errs.length,window.__errs.slice(0,3));
}catch(e){rec('test crashed',false,String(e&&e.stack||e).slice(0,500))}
finish()})();
