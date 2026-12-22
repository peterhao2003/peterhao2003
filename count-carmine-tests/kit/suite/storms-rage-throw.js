/* Storm's Rage, step 4a of its build (the owner's secret thunder axe, weapon 7, switched on for this test): Q throws it. The owner: Q throws the
   axe in a lightning aura and it does not come back by itself; a hit stuns the foe 2 s and the axe stays stuck in it until the foe dies (then it
   drops to the floor and can be called back) or Q is pressed again (the recall); without the axe the hero fights with the daggers' fists.
   Checked: the wind-up, then the flight (no knife); the first foe in its path (point-blank too) taking its blow, blue, and the stun, and carrying
   the axe as it moves and turns; the recall and the catch (since 2026-12-21, the owner:
   "the enemy that the axe is stuck with gets pulled towards you", "if there is no enemy returning the axe will do damage on the way back", "enemy
   being pulled towards you also does damage": out of a foe it yanks it, hurting it and dragging it to just in front of the hero, staggered; the Count
   or a heavy mini boss is hurt but not dragged (the three slight ones are: storms-rage-pull.js); from the floor it hurts each foe on its way, once, without a stun); the recharge (longer than the stun); a kill dropping it to the floor, and the recall
   from there; a throw at nothing lying at its reach; a ledge below catching it and letting it fall when the ledge breaks; the island's end (a
   pit) sending it home; a raised guard broken; an elite shield glancing it off (no stun, nothing stuck); the Count vanishing with it in him
   letting it drop where it was; a new island, a walk and a finisher bringing it home (the finisher the axe's, not the fists'); a weapon change
   leaving it where it is; fists meanwhile, the daggers' own blow for blow (damage, the tick each lands and ends, stamina) with no lightning; no
   Thunderbolt and no shield without it; nothing started during the wind-up, a weapon change waiting for the throw; a catch in mid-punch ending as a punch; the hand drawn empty
   (standing, blocking, dashing, punching, the other weapon in hand) while the axe is drawn in the world; the HUD; and on every tick one known
   state, a finite place, and a foe it is stuck in still in the fight. */
(function(){const out={steps:[],data:{}};const rec=(n,ok,info)=>out.steps.push({name:n,ok:!!ok,info:ok?undefined:info});
function finish(){out.errors=window.__errs;const p=document.createElement('pre');p.id='__t';p.textContent='B64['+btoa(unescape(encodeURIComponent(JSON.stringify(out))))+']';document.body.appendChild(p)}
try{window.__noCamp=1;window.__noFast=1;window.requestAnimationFrame=()=>0;window.__srOn=1;const DT=1/60;
 const own=(n,f)=>{try{return f()}catch(e){rec(n,false,{err:String(e&&e.message||e)});return undefined}};
 const T4=typeof SRT==='object'?SRT:{q:0,w:0,v:0,r:0,d:-1,st:0};   /* its numbers (none before step 4a: each check then fails on its own) */
 const flat=()=>{setupStage(5,{s:5,kind:'normal',goal:'clear',th:'meadow',name:'T',haz:'',chest:false,forge:false});cut=null;enemies=[];gs.ev=null;eshots=[];zones=[];PL=[];fade=0};
 const fresh=()=>{localStorage.clear();readSave(1);cleanSave();SAVE.wf={1:1,2:1,3:1,4:1,5:1,6:1,7:1};SAVE.wl=[7,2];SAVE.she='';save();readRun(1);startPlay();cut=null;SCN=null;flat()};
 const keys=()=>{for(const k in D)D[k]=0;for(const k in K)K[k]=0};
 const foe=(x,y)=>{const e=mk('zombie',x,y===undefined?G:y,{tm:99});e.hp=e.mh=900;e.s='idle';e.tm=99;e.rev=1;enemies.push(e);return e};   /* rev: it dies for good, no rising again */
 const reset=(w,o,keep)=>{keys();if(!keep)enemies=[];bolts=[];blasts=[];zones=[];pops=[];cracks=[];timers=[];knives=[];eshots=[];drops=[];if(!keep)PL=[];P.w=w;stats();P.hp=P.mh=5000;P.st=P.ms;P.x=300;P.y=G;P.on=true;P.vy=0;P.f=1;
  P.act='';P.sk0='';P.hk=0;P.gh=0;P.blk=0;P.dash=0;P.hurt=0;P.stun=0;P.e=0;P.did=0;P.dzk='';P.dg=2;P.cds=P.cds.map(()=>0);P.cdt=P.cdt.map(()=>0);P.acd=0;P.drop=0;P.ktk=0;P.kt=0;
  P.srX=null;P.srW=0;P.srQ=0;P.srF=0;P.srGs=gs;P.cmb=0;P.hv=0;P.sv=0;P.lat=9;Object.assign(P,o||{})};
 /* the axe lying on the floor far behind, as a throw leaves it */
 const lying=x=>({s:'floor',h:1,x:x===undefined?60:x,y:G,a:1.05,sd:1,vx:0,vy:0,on:true,t:0,dd:0,hit:[],o:null,f0:1,dx:0,dy:0,el:0});
 /* every tick: one known state, a finite place, and a foe it is stuck in still in the fight */
 const bad=[],SS4=['fly','fall','floor','stuck','pull','back'];
 const tk=n=>{for(let i=0;i<(n||1);i++){step(DT);const x=P.srX;if(x){const why=!SS4.includes(x.s)?'state':!isFinite(x.x)||!isFinite(x.y)?'place':(x.s==='stuck'||x.s==='pull')&&!foes().includes(x.o)?'foe':'';if(why&&bad.length<8)bad.push({why,s:x.s,x:x.x,y:x.y})}}};
 const run=(s,f)=>{for(let t=0,i=0;t<s-1e-9;t+=DT,i++){if(f)f(i);tk(1)}};
 const S=()=>P.srX?P.srX.s:null,q=()=>{D.q=.15};
 fresh();

 /* 1-3: the throw, the hit, the axe carried by its foe */
 own('1-3',()=>{reset(7);const z=foe(520),hp0=z.hp;q();tk(1);const w1={srW:+(P.srW||0).toFixed(3),out:!!P.srX,kn:knives.length};run(.1);const w2={s:S(),kn:knives.length,q:P.srQ};
  rec('1. Q winds the axe up (still in hand), then throws it, with a recharge of its own; no knife',w1.srW>0&&!w1.out&&w1.kn===0&&w2.s==='fly'&&w2.kn===0&&P.srQ>T4.q-.3&&P.srQ<=T4.q,{w1,w2});
  let blue=false;run(.6,()=>{if(pops.some(p=>p.c===WP[7].hc))blue=true});const d=+(hp0-z.hp).toFixed(4);out.data.hit={s:S(),d,zs:z.s,tm:z.tm};
  rec('2. it strikes the first foe in its path, blue, stuns it 2 s and sticks in it',S()==='stuck'&&P.srX.o===z&&Math.abs(d-T4.d*P.mul)<1e-6&&blue&&z.s==='stagger'&&z.tm>1.2,{s:S(),d,want:T4.d*P.mul,blue,zs:z.s,tm:z.tm});
  const dx0=P.srX.x-z.x;z.x+=40;tk(1);const dx1=P.srX.x-z.x;z.f=-(z.f||1);tk(1);const dx2=P.srX.x-z.x;
  rec('3. stuck, it moves with its foe and turns with it',S()==='stuck'&&dx0!==0&&Math.abs(dx1-dx0)<1e-6&&Math.abs(dx2+dx1)<1e-6,{dx0,dx1,dx2});
  /* 4: the recall, 5: the recharge */
  /* the yank: the game's own bonus on a staggered foe (1.6) counts, as for any blow on one */
  const h4=z.hp,x4=z.x;let blue4=false,pull4=0,stag4=true;pops=[];q();tk(1);const b1=S(),d4=+(h4-z.hp).toFixed(4);let caught=-1,zc='';
  run(1.6,i=>{if(pops.some(p=>p.c===WP[7].hc))blue4=true;if(S()==='pull'){pull4++;if(z.s!=='stagger')stag4=false}if(caught<0&&!P.srX){caught=i;zc=z.s}});out.data.yank={d4,x4,x5:z.x,pull4,caught};
  rec('4. Q again yanks it out of the foe: the foe hurt by the yank (blue), dragged staggered to just in front of the hero, then the axe flies home and is caught',
   b1==='pull'&&Math.abs(d4-T4.d*P.mul*1.6)<1e-6&&blue4&&pull4>3&&stag4&&Math.abs(Math.abs(z.x-P.x)-T4.pd)<2&&z.x>P.x&&caught>=0&&!P.srX&&zc==='stagger',{b1,d4,want:T4.d*P.mul*1.6,blue4,pull4,stag4,zx:z.x,px:P.x,caught,s:S(),zc});
  const rq=P.srQ;keys();q();tk(2);const n1=!!(P.srX||P.srW>0);P.srQ=0;keys();q();tk(1);const n2=P.srW>0;run(.3);
  rec('5. it is thrown again only when its recharge is over (the recharge is longer than the stun)',rq>0&&!n1&&n2&&T4.q>T4.st,{rq,n1,n2,q:T4.q,st:T4.st})});

 /* 6-7: a kill drops it, Q calls it back from the floor */
 own('6-7',()=>{reset(7);const k=foe(480);q();run(.5);const s1=S();k.hp=1;hurtFoe(k,50,'L');tk(1);const s2=S();run(1.2);const r={s1,s2,s3:S(),x:P.srX&&P.srX.x,y:P.srX&&P.srX.y,dead:!!k.dead};run(2);r.s4=S();out.data.kill=r;
  rec('6. the foe it is stuck in dies: it drops to the floor there, and stays',r.dead&&s1==='stuck'&&s2==='fall'&&r.s3==='floor'&&Math.abs(r.y-G)<1e-6&&Math.abs(r.x-480)<70&&r.s4==='floor',r);
  q();tk(1);const b=S();let c=-1;run(1.6,i=>{if(c<0&&!P.srX)c=i});rec('7. Q calls it back from the floor',b==='back'&&c>=0,{b,c,s:S()})});

 /* 8: thrown at nothing */
 own('8',()=>{reset(7);q();run(1.6);const r={s:S(),x:P.srX&&P.srX.x,y:P.srX&&P.srX.y,want:318+T4.r};out.data.reach=r;
  rec('8. thrown at nothing it flies its reach, then drops and lies on the floor',r.s==='floor'&&Math.abs(r.y-G)<1e-6&&r.x>r.want-5&&r.x<r.want+120,r)});

 /* 9: a ledge below catches it; broken, it lets it fall */
 own('9',()=>{reset(7,{y:G-150});const A={x:240,y:G-150,w:120,dead:0,warn:0,x0:240},L={x:318+T4.r-60,y:G-60,w:260,dead:0,warn:0,x0:318+T4.r-60};PL=[A,L];q();run(1.6);const r={s1:S(),y1:P.srX&&P.srX.y};
  L.dead=1;run(1.2);r.s2=S();r.y2=P.srX&&P.srX.y;out.data.ledge=r;
  rec('9. a ledge below catches it, and when that ledge breaks it falls to the ground',r.s1==='floor'&&Math.abs(r.y1-L.y)<1e-6&&r.s2==='floor'&&Math.abs(r.y2-G)<1e-6,r)});

 /* 10: past the island's end */
 own('10',()=>{reset(7,{x:WW-90});q();run(2.5);rec('10. past the island\'s end it falls into the pit and comes home',P.srQ>0&&!P.srX&&!(P.srW>0),{s:S(),x:P.srX&&P.srX.x,y:P.srX&&P.srX.y,q:P.srQ})});

 /* 11: a raised guard; 12: an elite shield */
 own('11',()=>{reset(7);const o=foe(480);o.guard=9;q();run(.5);rec('11. it breaks a raised guard and sticks',S()==='stuck'&&P.srX.o===o&&!(o.guard>0)&&o.s==='stagger',{s:S(),g:o.guard,os:o.s})});
 own('12',()=>{reset(7);const o=foe(480);o.esh=500;const hp=o.hp;q();run(.5);const s1=S();run(1.2);const r={s1,s2:S(),x:P.srX&&P.srX.x,os:o.s,hp:hp-o.hp};
  rec('12. a throw that does not land (an elite shield) glances off and falls before the foe: no stun, nothing stuck',(s1==='fall'||s1==='floor')&&r.s2==='floor'&&r.x<480&&o.s!=='stagger'&&r.hp===0,r)});

 /* 13: point-blank */
 own('13',()=>{reset(7);const o=foe(325);q();run(.12);rec('13. point-blank: a foe right in front is struck at once',S()==='stuck'&&P.srX.o===o,{s:S()})});

 /* 14: nothing starts during the wind-up; the key waits and comes out as a punch */
 own('14',()=>{reset(7);foe(345);q();tk(1);D.e=.15;tk(2);const a=P.act,w=P.srW;run(.1);rec('14. nothing else starts while it is wound up; a key pressed then comes out after the throw, as a punch',w>0&&a===''&&!!P.srX&&P.act==='L'&&P.fst===true,{a,w,act:P.act,fst:P.fst})});

 /* 15: fists, blow for blow the daggers' own (none in hand), with no lightning */
 own('15',()=>{const seq=w=>{reset(w);if(w===7)P.srX=lying();else{P.dg=0;drops=[{x:30,y:G,vy:0,on:true},{x:40,y:G,vy:0,on:true}]}const o=foe(345),r=[];   /* the daggers lie far off, so none comes back */
   const play=(k,air)=>{if(air){P.y=G-60;P.on=false;P.vy=-40}const hp0=o.hp,st0=P.st,b0=bolts.length,l0=blasts.length;let hit=-1,end=-1;D[k]=.15;
    for(let i=0;i<120;i++){tk(1);if(hit<0&&o.hp<hp0)hit=i;if(i>0&&!P.act&&P.sk0!=='plunge'){end=i;break}}
    r.push([k+(air?'a':''),+(hp0-o.hp).toFixed(4),hit,end,+(st0-P.st).toFixed(3),bolts.length-b0,blasts.length-l0,blasts.slice(l0).filter(q=>q.c===AUC[7][0]||q.c==='#ffa040').length,P.dg]);o.hp=900;o.s='idle';o.tm=99;P.st=P.ms;P.acd=0;for(let i=0;i<40&&!P.on;i++)tk(1);tk(2)};
   play('e');play('e');play('e');play('r');play('e',1);play('r',1);return r};
  const a=seq(7),b=seq(4);out.data.fists={a,b};
  rec('15. without the axe it fights with the daggers\' fists, blow for blow (damage, the tick each lands and ends, stamina), with no lightning',JSON.stringify(a.map(m=>m.slice(0,8)))===JSON.stringify(b.map(m=>m.slice(0,8)))&&a.every(m=>m[1]>0&&m[2]>=0&&m[5]===0&&m[7]===0)&&a[0][1]===2*P.mul&&b.every(m=>m[8]===0),{a,b})});

 /* 16: no Thunderbolt without it; 17: no shield */
 own('16',()=>{reset(7,{srX:lying()});D.g=.15;tk(1);const pp=pops.map(p=>p.t);rec('16. without the axe there is no Thunderbolt: G says it needs the axe',P.sk0===''&&pp.includes('Thunderbolt needs the axe in hand')&&!(P.cds[7]>0),{sk0:P.sk0,pp,cd:P.cds[7]})});
 own('17',()=>{SAVE.shs.thr=1;SAVE.she='thr';reset(7,{srX:lying()});const a=shK();reset(7);const b=shK();reset(4,{dg:0});const c=shK();SAVE.she='';
  rec('17. no shield with it, the axe in hand or away; the daggers\' bare hands still take one',a===''&&b===''&&c==='thr',{a,b,c})});

 /* 18: a weapon change leaves it where it is */
 own('18',()=>{reset(7);const o=foe(480);q();run(.5);const s1=S();D['2']=.15;tk(1);const w1=P.w,s2=S();q();run(.2);const kn=knives.length,s3=S();D['1']=.15;tk(1);const w2=P.w,fw=mvW();q();tk(1);const s4=S();
  rec('18. changing weapons leaves it stuck where it is (the other weapon\'s Q is its own); back to Storm\'s Rage, fists, and Q yanks it back',s1==='stuck'&&w1===2&&s2==='stuck'&&kn>0&&s3==='stuck'&&w2===7&&fw===4&&s4==='pull',{s1,w1,s2,kn,s3,w2,fw,s4})});

 /* 19: a catch in mid-punch ends as a punch (the axe hurts the foe it passes on its way home, 30, as any foe on its way) */
 own('19',()=>{reset(7,{srX:lying(700)});const o=foe(345),hp=o.hp;q();tk(1);let i=0;while(P.srX&&Math.hypot(P.srX.x-P.x,P.srX.y-P.y)>130&&i++<90)tk(1);D.e=.15;tk(1);const f0=P.fst,a0=P.act;let c=null;
  for(let j=0;j<60&&P.act;j++){tk(1);if(!P.srX&&c===null)c={act:P.act,mv:mvW(),b:bolts.length}}const d=+(hp-o.hp).toFixed(4);tk(1);
  rec('19. caught in mid-punch, the punch ends as a punch (the fists\' blow, no lightning, beside the axe\'s own blow on its way home); then the axe is in hand',f0===true&&a0==='L'&&!!c&&c.act==='L'&&c.mv===4&&c.b===0&&Math.abs(d-(T4.d+2)*P.mul)<1e-6&&!P.srX&&mvW()===7,{f0,a0,c,d,want:(T4.d+2)*P.mul})});

 /* 20: the hand drawn empty while it is away; the axe drawn in the world */
 own('20',()=>{reset(7,{srX:lying(150)});foe(600);let hand=0,world=0,inP=0;const w0=weapon2,d0=drawP;let ts=performance.now();last=ts;const fr=n=>{for(let i=0;i<n;i++){ts+=1000/60;frame(ts)}};
  weapon2=function(x,y,a,w){if(w===7){if(inP)hand++;else world++}return w0.apply(this,arguments)};drawP=function(){inP=1;try{return d0.apply(this,arguments)}finally{inP=0}};
  const r={};try{fr(3);K.f=1;fr(6);K.f=0;fr(2);D.c=.15;fr(8);D.e=.15;fr(14);r.away=hand;r.world=world;D['2']=.15;fr(4);r.other=hand;
   P.srX=null;hand=0;fr(3);r.back=hand;D['1']=.15;fr(4);hand=0;fr(3);r.home=hand}finally{weapon2=w0;drawP=d0}out.data.draw=r;
  rec('20. while it is away the hands are drawn empty (standing, blocking, dashing, punching) and it is not on the back with the other weapon in hand; it is drawn in the world',r.away===0&&r.other===0&&r.world>0&&r.back>0&&r.home>0,r)});

 /* 21: the HUD */
 own('21',()=>{reset(7);const a=[hdVar('th'),hdVar('air'),hdVar('sk'),hdCd('th')];P.srX=lying();const b=[hdVar('th'),hdVar('air'),hdVar('sk'),hdCd('th'),hdLeft('th')];P.srX=null;P.srQ=2;const c=[hdCd('th'),hdLeft('th')];
  rec('21. its HUD: a throw icon of its own in hand; away, the recall icon, full (Q calls it back), and the fists\' skill and air icons',a[0]==='thA'&&a[1]==='airT'&&a[2]==='sk7'&&a[3]===1&&b[0]==='thR'&&b[1]==='air'&&b[2]==='sk'&&b[3]===1&&b[4]===0&&Math.abs(c[0]-(1-2/T4.q))<1e-6&&c[1]===2,{a,b,c})});

 /* 22: a new island, 23: a walk, 24: a finisher */
 own('22',()=>{reset(7);foe(480);q();run(.5);const s1=S();flat();tk(1);rec('22. a new island: it is back in hand',s1==='stuck'&&!P.srX,{s1,s:S()})});
 own('23',()=>{reset(7);foe(480);q();run(.5);const s1=S();startCut('leave');tk(1);const r={s1,s:S(),cut:!!cut};cut=null;rec('23. a walk off the island: it is back in hand',s1==='stuck'&&r.cut&&!r.s,r)});
 own('24',()=>{fresh();setupStage(4);cut=null;gs.ev=null;const o=enemies.find(e=>e.mini);enemies=[o];o.x=520;o.y=G;o.s='idle';o.tm=9;o.inv=0;o.guard=0;o.esh=0;eshots=[];zones=[];reset(7,{},1);
  q();run(.5);const s1=S(),in1=!!(P.srX&&P.srX.o===o);window.__noCamp=0;o.hp=1;hurtFoe(o,999,'H');const r={s1,in1,scn:!!SCN,k:SCN&&SCN.k,w:SCN&&SCN.c&&SCN.c.w,s:S()};window.__noCamp=1;SCN=null;
  rec('24. a finisher: it is back in hand first, so the scene is the axe\'s, not the fists\'',s1==='stuck'&&in1&&r.scn&&r.k==='fin'&&r.w===7&&!r.s,r)});

 /* 25: the Count vanishes with it in him */
 own('25',()=>{fresh();setupStage(NS,routeOpts(NS)[0]);cut=null;enemies=[];zones=[];eshots=[];reset(7,{},1);B.s='idle';B.t=9;B.ph=1;B.guard=0;B.x=650;B.y=G-34;B.base=G-34;const hp=B.hp;
  q();run(.7);const r={s1:S(),inB:!!(P.srX&&P.srX.o===B),d:hp-B.hp,bs:B.s};B.s='tp';B.t=9;tk(1);r.s2=S();r.x2=P.srX&&P.srX.x;B.x=200;run(1.2);r.s3=S();r.x3=P.srX&&P.srX.x;out.data.count=r;
  rec('25. stuck in the Count (no stun on him), it drops where it was when he vanishes, and does not follow him',r.s1==='stuck'&&r.inB&&r.d>0&&r.bs!=='stagger'&&r.s2==='fall'&&r.s3==='floor'&&Math.abs(r.x3-r.x2)<80,r)});

 /* 26: Q on the very first tick of a new island (the island's check comes first, so the throw is not lost) */
 own('26',()=>{fresh();reset(7);flat();P.srQ=0;q();tk(1);const r={w:+(P.srW||0).toFixed(3),s:S()};run(.3);r.s2=S();rec('26. Q on the very first tick of a new island throws',r.w>0&&r.s2==='fly',r)});
 own('27',()=>{reset(7);q();tk(1);D['2']=.15;tk(1);const r={w1:P.w,ww:+(P.srW||0).toFixed(3)};let i=0;while(P.srW>0&&i++<30)tk(1);r.s0=S();tk(1);r.w2=P.w;r.s2=S();keys();
  rec('27. 1 or 2 pressed while it is wound up waits: the axe leaves its own hands, then the weapon changes',r.w1===7&&r.ww>0&&r.s0==='fly'&&r.w2===2&&r.s2==='fly',r)});
 /* 29-34: the recall (2026-12-21) */
 own('29',()=>{fresh();setupStage(NS,routeOpts(NS)[0]);cut=null;enemies=[];zones=[];eshots=[];reset(7,{},1);B.s='idle';B.t=9;B.ph=1;B.guard=0;B.x=650;B.y=G-34;B.base=G-34;B.hp=B.mh=99999;
  /* mv: how far he is moved in the 4 ticks after Q (a drag moves a foe 12 px a tick, 47 in all; his own walk 2 or 3 px a tick) */
  q();run(.7);const s1=S(),x0=B.x,h0=B.hp;q();tk(1);const s2=S(),d=+(h0-B.hp).toFixed(4);tk(3);const mv=Math.abs(B.x-x0);let c=-1;run(1.6,i=>{if(c<0&&!P.srX)c=i});
  rec('29. stuck in the Count, Q hurts him but does not drag him; the axe comes straight home',s1==='stuck'&&s2==='back'&&Math.abs(d-T4.d*P.mul)<1e-6&&mv<20&&c>=0,{s1,s2,d,want:T4.d*P.mul,mv,c})});
 own('30',()=>{fresh();const s=+Object.keys(MINI)[0];setupStage(s);cut=null;gs.ev=null;const o=enemies.find(e=>e.mini);enemies=[o];o.x=560;o.y=G;o.s='idle';o.tm=9;o.a=2;o.inv=0;o.guard=0;o.esh=0;o.hp=o.mh=99999;eshots=[];zones=[];
  reset(7,{x:300},1);q();run(.7);const s1=S(),x0=o.x,h0=o.hp;q();tk(1);const s2=S(),d=+(h0-o.hp).toFixed(4);tk(3);const mv=Math.abs(o.x-x0);let c=-1;run(1.6,i=>{if(c<0&&!P.srX)c=i});
  rec('30. stuck in a mini boss ('+(o.t||'?')+'), Q hurts it but does not drag it; the axe comes straight home',s1==='stuck'&&s2==='back'&&d>0&&mv<20&&c>=0,{s1,s2,d,mv,c,t:o.t})});
 own('31',()=>{fresh();reset(7,{srX:lying(620)});const a=foe(420),b=foe(520),far=foe(700),h=[a.hp,b.hp,far.hp];q();tk(1);const s1=S();let c=-1,st=false;run(1.6,i=>{if(a.s==='stagger'||b.s==='stagger')st=true;if(c<0&&!P.srX)c=i});
  const d=[h[0]-a.hp,h[1]-b.hp,h[2]-far.hp].map(v=>+v.toFixed(4));out.data.home=d;
  rec('31. called back from the floor it flies home hurting each foe on its way once (30, blue), without a stun, and nobody beyond it',s1==='back'&&Math.abs(d[0]-T4.d*P.mul)<1e-6&&Math.abs(d[1]-T4.d*P.mul)<1e-6&&d[2]===0&&!st&&c>=0,{s1,d,want:T4.d*P.mul,st,c})});
 own('32',()=>{fresh();reset(7);const a=foe(520);q();run(.6);const s1=S();const b=foe(325),hb=b.hp;q();run(1.6);
  rec('32. yanked out of a foe, the axe hurts another one on its way home, once (30; storms-rage-return.js has the rest)',s1==='stuck'&&Math.abs(hb-b.hp-T4.d*P.mul)<1e-6&&!P.srX&&a.hp>0,{s1,lost:hb-b.hp,want:T4.d*P.mul,s:S()})});
 own('33',()=>{fresh();reset(7);const a=foe(520);q();run(.6);const h0=a.hp;P.srChg=5;q();tk(1);const d=+(h0-a.hp).toFixed(4);P.srChg=0;
  rec('33. a storm\'s charge counts for the yank (35% more)',Math.abs(d-T4.d*P.mul*1.6*1.35)<1e-3,{d,want:T4.d*P.mul*1.6*1.35})});
 own('34',()=>{fresh();reset(7);const a=foe(560);q();run(.6);q();tk(1);const s1=S(),x1=a.x;keys();q();tk(2);const s2=S();run(1.6);
  const near=foe(332);reset(7,{},1);q();run(.4);const s3=S(),x3=near.x;keys();q();run(1.2);
  rec('34. Q pressed again while it is dragged does nothing more; a foe already beside the hero is hurt but not pushed away',s1==='pull'&&s2==='pull'&&a.x<x1&&s3==='stuck'&&Math.abs(near.x-x3)<2&&!P.srX,{s1,s2,x1,ax:a.x,s3,x3,nx:near.x})});
 rec('28. on every tick: one known state, a finite place, and a foe it is stuck in still in the fight',!bad.length,bad);
}catch(e){rec('no error',false,{err:String(e&&e.stack||e)})}finish()})();
