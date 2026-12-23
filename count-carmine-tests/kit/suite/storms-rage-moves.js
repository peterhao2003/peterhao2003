/* Storm's Rage, step 3a of its build (the owner's secret thunder axe, weapon 7, switched on for this test): its skill, Thunderbolt, and its
   blows in blue thunder. G raises the axe and thrusts it at the aim, and a bolt leaps from its spike: it strikes the first foe ahead (34, stunned)
   and leaves a foe behind alone; a foe at point-blank range too, with the spike kept above the ground; with no foe it runs on ahead into the
   ground, and stops at the island's end; with mouse aim it flies at the pointer; in the air the hero hangs
   while casting. A tap is one bolt with the short recharge (held G, Thunderfall, is step 3b's test). The axe still makes its Quake Slam. A light blow that
   lands throws an arc of lightning at the foe; the heavy calls a bolt from the sky and bursts in blue, where the axe's bursts in orange. None of
   it is a storm zone (the weather's lightning is what counts towards finding the axe). Out of a pose made by hand both hands are on the haft at
   once. The HUD shows its own skill icon. */
(function(){const out={steps:[],data:{}};const rec=(n,ok,info)=>out.steps.push({name:n,ok:!!ok,info:ok?undefined:info});
function finish(){out.errors=window.__errs;const p=document.createElement('pre');p.id='__t';p.textContent='B64['+btoa(unescape(encodeURIComponent(JSON.stringify(out))))+']';document.body.appendChild(p)}
try{window.__noCamp=1;window.__noFast=1;window.requestAnimationFrame=()=>0;window.__srOn=1;const DT=1/60;
 localStorage.clear();readSave(1);cleanSave();SAVE.wf={1:1,2:1,3:1,4:1,5:1,6:1,7:1};SAVE.wl=[7,2];SAVE.she='';save();readRun(1);startPlay();cut=null;enemies=[];
 setupStage(5,{s:5,kind:'normal',goal:'clear',th:'meadow',name:'T',haz:'',chest:false,forge:false});cut=null;enemies=[];gs.ev=null;eshots=[];zones=[];PL=[];fade=0;   /* one flat island every run (setupStage(5) alone picks one at random) */
 const keys=()=>{for(const k in D)D[k]=0;for(const k in K)K[k]=0};
 const foe=(x,y)=>{const e=mk('zombie',x,y===undefined?G:y,{tm:99});e.hp=e.mh=500;enemies.push(e);return e};
 const reset=(w,o)=>{keys();enemies=[];bolts=[];blasts=[];zones=[];pops=[];cracks=[];P.w=w;stats();P.hp=P.mh;P.st=P.ms;P.x=300;P.y=G;P.on=true;P.vy=0;P.f=1;P.act='';P.sk0='';P.hk=0;P.gh=0;P.blk=0;P.dash=0;P.hurt=0;P.stun=0;P.e=0;P.did=0;
  P.cds=P.cds.map(()=>0);P.acd=0;Object.assign(P,o||{})};
 const run=(sec,each)=>{for(let i=0;i<Math.round(sec/DT);i++){step(DT);if(each)each(i)}};
 const fb=()=>bolts.filter(b=>b.ft);
 const ang=b=>Math.atan2(b.y-b.y0,(b.x-b.x0)*P.f);

 /* 1. a foe ahead and one behind (both beyond the 170 px within which an attack first turns the hero to the nearest foe) */
 reset(7);const A=foe(500),Bk=foe(90);const hA=A.hp,hB=Bk.hp;D.g=.15;step(DT);const sk=P.sk0,cdt=P.cdt[7];let bo=null,zb=0;
 run(.5,()=>{const b=fb().find(q=>q.hd);if(b&&!bo)bo=Object.assign({},b);zb=Math.max(zb,zones.filter(z=>z.bolt).length)});
 out.data.ahead={sk,cdt,bo,dA:hA-A.hp,dB:hB-Bk.hp,sA:A.s,end:P.sk0};
 rec('G with Storm\'s Rage starts its own skill (Thunderbolt) on its own short recharge',sk==='srbolt'&&WP[7].ab==='Thunderbolt'&&Math.abs(cdt-WP[7].cd*P.cdm)<1e-9,{sk,cdt,ab:WP[7].ab});
 rec('the bolt leaves from in front of the hero at chest height and ends on the foe ahead',!!bo&&bo.x0>P.x+40&&bo.y0<G-20&&bo.y0>G-60&&Math.abs(bo.x-A.x)<30&&Math.abs(bo.y-cy(A))<30,{bo,ax:A.x,ay:cy(A)});
 rec('it hurts the foe ahead (34 or more) and stuns it, leaves the foe behind alone, and the skill is over within half a second',hA-A.hp>=34&&A.s==='stagger'&&hB===Bk.hp&&P.sk0==='',out.data.ahead);
 /* 1b. point-blank: a foe under the haft is struck too, and the spike never dips under the ground (keys, and mouse aim at the foe) */
 const near=[25,40,55].map(d=>{reset(7);const o=foe(300+d),h=o.hp;D.g=.15;let b=null;run(.5,()=>{o.x=300+d;const q=fb().find(z=>z.hd);if(q&&!b)b=Object.assign({},q)});return{d,dmg:h-o.hp,st:o.s,y0:b&&b.y0,y:b&&b.y}});
 out.data.near=near;rec('a foe at point-blank range (25, 40 and 55 px) is struck and stunned, and the bolt starts above the ground',near.every(r=>r.dmg>=34&&r.st==='stagger'&&r.y0!==null&&r.y0<G-2&&r.y<=G),{near});
 {reset(7);const o=foe(340),h=o.hp;SG.aim=true;SG.pin=true;SG.px=o.x-cam;SG.py=cy(o)-camY;D.g=.15;run(.5,()=>{o.x=340});SG.aim=false;SG.pin=false;
  rec('with mouse aim a foe at point-blank range under the pointer is struck',h-o.hp>=34,{dmg:h-o.hp})}
 /* 2. no foe: ahead and down into the ground */
 reset(7);D.g=.15;bo=null;run(.5,()=>{const b=fb().find(q=>q.hd);if(b&&!bo)bo=Object.assign({},b)});
 rec('with no foe the bolt runs on ahead and down into the ground',!!bo&&bo.x>P.x+200&&Math.abs(bo.y-G)<2,{bo});
 reset(7,{x:WW-150});D.g=.15;bo=null;run(.5,()=>{const b=fb().find(q=>q.hd);if(b&&!bo)bo=Object.assign({},b)});
 rec('near the end of the island the bolt stops at its edge',!!bo&&bo.x<=WW-10+1e-6,{bo,WW});
 /* 3. mouse aim: at the pointer */
 reset(7);SG.aim=true;SG.pin=true;SG.px=P.x+200-cam;SG.py=P.y-35-200-camY;const want=Math.atan2(-200,187);D.g=.15;bo=null;run(.5,()=>{const b=fb().find(q=>q.hd);if(b&&!bo)bo=Object.assign({},b)});SG.aim=false;SG.pin=false;
 rec('with mouse aim the bolt flies at the pointer',!!bo&&Math.abs(ang(bo)-want)<.05,{bo,a:bo&&ang(bo),want});
 /* 3b. mouse aim into the dirt just ahead, on the ground itself: the aim keeps its limit, so the bolt still starts above the ground (step 3b lifts
    the limit only on a ledge, for a foe below it) */
 reset(7);SG.aim=true;SG.pin=true;SG.px=P.x+100-cam;SG.py=G+50-camY;D.g=.15;bo=null;run(.5,()=>{const b=fb().find(q=>q.hd);if(b&&!bo)bo=Object.assign({},b)});SG.aim=false;SG.pin=false;
 rec('with mouse aim into the dirt just ahead, the aim keeps its limit and the bolt starts above the ground',P.srA<=SRK.lo+1e-9&&!!bo&&bo.y0<G-2,{srA:P.srA,lo:SRK.lo,bo});
 /* 4. in the air the hero hangs while casting */
 reset(7,{on:false,y:G-160,vy:0});const y0=P.y;D.g=.15;let fired=null;run(.3,()=>{if(fired===null&&fb().length)fired=P.y-y0});
 rec('in the air the hero hangs while casting (falls less than 12 px before the bolt)',fired!==null&&fired<12,{fired});
 /* 5. a tap (G let go at once): one bolt, the short recharge, no held skill (held G is Thunderfall since step 3b: storms-rage-held.js) */
 reset(7);foe(520);D.g=.15;let nb=0,seen=new Set(),hk=0;run(2,()=>{for(const b of fb())if(b.hd&&!seen.has(b)){seen.add(b);nb++}if(P.hk)hk=1});keys();
 const pe=pops.filter(p=>/Earthshaker|Thunderfall/.test(p.t)).length;out.data.held={nb,hk,cdt:P.cdt[7],sk0:P.sk0,pe};
 rec('a tap is one bolt with the short recharge: no held skill, its name never shown',nb===1&&!hk&&Math.abs(P.cdt[7]-WP[7].cd*P.cdm)<1e-9&&P.sk0===''&&!pe,out.data.held);
 /* 6. the axe still makes its Quake Slam */
 reset(2);D.g=.15;step(DT);const s2=P.sk0;run(.5);
 rec('the axe still makes its Quake Slam (and no bolt of Storm\'s Rage)',s2==='slam'&&cracks.some(k=>k.r>190)&&!fb().length,{s2,cr:cracks.length,fb:fb().length});
 /* 7. blows in blue thunder */
 reset(7);const L=foe(360);D.e=.15;let arc=0;run(.5,()=>{if(L.gxlz)arc=1});
 rec('a light blow that lands wraps the foe in lightning (since live131; a small arc before)',arc===1&&L.hp<L.mh&&!fb().length,{arc,hp:L.hp});
 reset(7);foe(360);D.r=.15;let sky=null,bl=[],bk=[];run(1.2,()=>{const b=fb().find(q=>q.y0<G-200);if(b&&!sky)sky=Object.assign({},b);for(const q of blasts)if(!bl.includes(q.c))bl.push(q.c);for(const k of cracks)if(!bk.includes(k))bk.push(k)});
 rec('its heavy calls a bolt from above the top of the screen and breaks the floor open in blue, with lightning in it, not in the axe\'s orange',!!sky&&sky.y0<=-10&&bk.some(k=>k.c===AKW[7][0]&&k.z&&k.r>60)&&!bl.includes('#ffa040'),{sky,bl,n:bk.length});
 reset(2);foe(360);D.r=.15;let bl2=[];run(1.2,()=>{for(const q of blasts)if(!bl2.includes(q.c))bl2.push(q.c)});
 rec('the axe\'s heavy still bursts in orange, with no lightning',bl2.includes('#ffa040')&&!fb().length,{bl2});
 rec('none of it is a storm zone (only the weather\'s lightning counts towards finding the axe)',zb===0&&!zones.some(z=>z.bolt),{zb});
 /* 8. out of a pose made by hand, both hands on the haft at once (in the game loop, where poses blend) */
 {reset(7);let ts=1e6;const fr=()=>{ts+=1000/60;frame(ts)};T=100;last=ts;delete P.psm;for(let n=0;n<20;n++){fr();enemies=[]}
  PZ={legs:[-.9,1.4,.5,1.2],ang:1.1,nb:1};fr();fr();PZ=null;fr();const u=P.srHd&&P.srHd.u;out.data.pz=u;
  rec('out of a pose made by hand both hands are on the haft at once (no glide)',u===1,{u})}
 /* 9. its own skill icon */
 reset(7);const v=hdVar('sk');reset(2);const v2=hdVar('sk');
 rec('the HUD shows its own skill icon (and the axe its own)',v==='sk7'&&typeof HDG.sk7==='function'&&v2==='sk2',{v,v2});
 rec('no error',!(window.__errs||[]).length,window.__errs);
}catch(e){rec('no error',0,String(e&&e.stack||e))}window.__srOn=0;finish()})();
