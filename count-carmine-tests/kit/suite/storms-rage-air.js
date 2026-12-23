/* Storm's Rage, step 3c of its build (the owner's secret thunder axe, weapon 7, switched on for this test): its air attack. The owner: "the ariel
   will be you taking the axe pointing down and blasting a big thunderbolt on the ground and jumping down". It is the Air Smash (same cost and
   recharge, the same drop and landing blow) with its own second part ('sr'): the axe swung down to point at the floor, a big bolt from its spike
   straight down to the floor the hero will land on, bursting there, then the drop. Each foe on the bolt's line or in its burst takes the part's
   share (SRA.sh of the smash since live131, the owner: "you nerfed the areil smash ... unerf it"; DZX before) once, blue, and is left as it was (no stun, a raised guard stops the bolt), so the whole move hurts a little more than the axe's
   does. Pressed low, no bolt is drawn under the floor but the burst comes; a ledge under the feet takes the burst (not while dropping through
   it, and kept on the ledge at its end); over a pit, no burst; on a flooded island it is the plain Air Smash (wider where it lands in the water: storms-rage-water.js); the axe's own wave is unchanged;
   none of it is a storm zone; its own HUD icon. */
(function(){const out={steps:[],data:{}};const rec=(n,ok,info)=>out.steps.push({name:n,ok:!!ok,info:ok?undefined:info});
function finish(){out.errors=window.__errs;const p=document.createElement('pre');p.id='__t';p.textContent='B64['+btoa(unescape(encodeURIComponent(JSON.stringify(out))))+']';document.body.appendChild(p)}
try{window.__noCamp=1;window.__noFast=1;window.requestAnimationFrame=()=>0;window.__srOn=1;const DT=1/60;
 localStorage.clear();readSave(1);cleanSave();SAVE.wf={1:1,2:1,3:1,4:1,5:1,6:1,7:1};SAVE.wl=[7,2];SAVE.she='';save();readRun(1);startPlay();cut=null;enemies=[];
 setupStage(5,{s:5,kind:'normal',goal:'clear',th:'meadow',name:'T',haz:'',chest:false,forge:false});cut=null;enemies=[];gs.ev=null;eshots=[];zones=[];PL=[];fade=0;   /* one flat island every run */
 const SA=typeof SRA==='object'?SRA:{hg:0,ang:0,off:0,br:-1,w:0};   /* its numbers (none before step 3c: each check then fails on its own) */
 const keys=()=>{for(const k in D)D[k]=0;for(const k in K)K[k]=0};
 const foe=(x,y)=>{const e=mk('zombie',x,y===undefined?G:y,{tm:99});e.hp=e.mh=900;enemies.push(e);return e};
 const reset=(w,o)=>{keys();enemies=[];bolts=[];blasts=[];zones=[];pops=[];cracks=[];timers=[];pw=[];knives=[];PL=[];P.w=w;stats();P.hp=P.mh;P.st=P.ms;P.x=500;P.y=G-120;P.on=false;P.vy=0;P.f=1;P.act='';P.sk0='';P.hk=0;P.gh=0;P.blk=0;P.dash=0;P.hurt=0;P.stun=0;P.e=0;P.did=0;P.dzk='';P.dzs=0;
  P.cds=P.cds.map(()=>0);P.cdt=P.cdt.map(()=>0);P.acd=0;P.drop=0;Object.assign(P,o||{})};
 /* press R in the air and play up to max s: the frame the bolt came (and the foes' health then), the new bolts, blasts and zones */
 const air=(max,pin)=>{const r={bolt:null,hp:null,bolts:[],big:[],brk:[],zb:0,end:null,dzk:'',st0:P.st,y:[]};const seen=new Set();let t=0;D.r=.15;const hp0=enemies.map(o=>o.hp);
  while(t<max){step(DT);t+=DT;if(pin)pin();if(r.acd0===undefined)r.acd0=P.acd;if(P.dzk)r.dzk=P.dzk;r.y.push(P.y);
   for(const b of bolts)if(b.ft&&!seen.has(b)){seen.add(b);r.bolts.push(Object.assign({t},b));if(b.hd&&!r.bolt)r.bolt=Object.assign({t},b)}
   for(const q of blasts)if(!seen.has(q)){seen.add(q);r.big.push({t,x:q.x,y:q.y,r:q.r,c:q.c})}
   for(const q of cracks)if(!seen.has(q)){seen.add(q);r.brk.push({t,x:q.x,y:q.y,r:q.r,z:q.z,b:q.c===AKW[7][0]?1:0})}   /* where the floor breaks (zgSmash), and whether lightning runs in it */
   if(P.dzs&&r.hp===null){r.hp=enemies.map((o,i)=>+(hp0[i]-o.hp).toFixed(3));r.cut=enemies.map(o=>P.hs.includes(o));r.tb=t;r.st=enemies.map(o=>o.s)}   /* cut: the Air Smash's own cut on the way down struck it in that same moment */
   r.zb=Math.max(r.zb,zones.filter(z=>z.bolt).length);if(!P.sk0&&r.end===null){r.end=t;break}}
  keys();r.acd=P.acd;r.sk0=P.sk0;return r};
 const share=()=>plungeHit().d*(SA.sh||DZX)*P.mul,cutD=()=>plungeHit().d*.5*P.mul;
 const own=(n,f)=>{try{f()}catch(e){rec(n,0,'missing before step 3c: '+String(e&&e.message||e))}};   /* a check that calls step 3c's own functions straight: on an older build it fails alone */

 /* 1. the whole move, 120 px up, a foe right under the hero, one 40 px past the burst, one 130 px away */
 reset(7);const fU=foe(511),fN=foe(551),fF=foe(640);const R1=air(3,()=>{fU.x=511;fN.x=551;fF.x=640});out.data.full=R1;const t=srTip(SA.ang,SA.off);
 rec('R in the air: the Air Smash with its own second part',R1.dzk==='sr',{dzk:R1.dzk});
 rec('one big bolt from the axe\'s spike straight down to the ground',!!R1.bolt&&Math.abs(R1.bolt.x-R1.bolt.x0)<1e-6&&R1.bolt.y===G&&R1.bolt.y0<G-20&&R1.bolts.filter(b=>b.hd).length===1&&R1.bolt.w>=1.5,{bolt:R1.bolt,n:R1.bolts.filter(b=>b.hd).length});
 rec('it starts where the axe\'s spike is drawn, pointed down (srTip, ahead of the hero and below the feet)',!!R1.bolt&&Math.abs(R1.bolt.x0-(500+t[0]))<1.5&&t[1]>20&&SA.ang>1.3,{bolt:R1.bolt,t});
 rec('it breaks the ground open, in blue, with lightning in the cracks',R1.brk.some(q=>q.b&&q.z&&q.y===G&&q.r===SA.br&&Math.abs(q.x-R1.bolt.x)<1e-6),R1.brk);
 const sh=share();out.data.share=sh;
 rec('the foe under the hero and the one in the burst each take the part\'s share (SRA.sh of the smash) when it strikes; the one 130 px away nothing',!!R1.hp&&!R1.cut.some(Boolean)&&Math.abs(R1.hp[0]-sh)<.01&&Math.abs(R1.hp[1]-sh)<.01&&R1.hp[2]===0,{hp:R1.hp,cut:R1.cut,share:sh});
 rec('then the drop and the landing: it ends on the ground, with the Air Smash\'s recharge',R1.end!==null&&R1.sk0===''&&Math.abs(P.y-G)<1&&R1.acd>0,{end:R1.end,sk0:R1.sk0,y:P.y,acd:R1.acd});
 rec('the hang before the bolt is a little longer than the plain Air Smash\'s (the axe is turned down), and the bolt comes at its end',!!R1.bolt&&SA.hg>.09&&Math.abs(R1.bolt.t-SA.hg)<DT*1.5,{t:R1.bolt&&R1.bolt.t,hg:SA.hg});
 rec('none of it is a storm zone',R1.zb===0,{zb:R1.zb});
 /* 2. the same cost and recharge as the axe's Air Smash */
 reset(2);const R2=air(3);
 rec('the axe\'s own Air Smash is unchanged: its wave, the same recharge, no bolt',R2.dzk==='ax'&&!R2.bolt&&Math.abs(R2.acd0-R1.acd0)<1e-9&&WP[7].H.s===WP[2].H.s,{dzk:R2.dzk,acd0:[R1.acd0,R2.acd0]});   /* read right after the press: Storm's Rage's longer hang leaves less of it by the end */
 /* 2b. the whole move against the axe's, on the same foes held in place: one under the hero, one 34 px off, one 34 px off with its guard up.
    The bolt strikes before the landing, so it must leave each foe as it found it (no stun: a staggered foe takes 1.6 times the cut and the
    landing; a raised guard stops it, and the landing breaks it as for every weapon): each foe's total is the axe's (the wave's share, after the
    landing, against the bolt's), and never more on the guarded one */
 const whole=w=>{reset(w);const X=[511,545,545],o=X.map(x=>foe(x));o[2].guard=9;o[2].f=-1;const h0=o.map(e=>e.hp);air(3,()=>o.forEach((e,i)=>e.x=X[i]));for(let i=0;i<40;i++){step(DT);o.forEach((e,j)=>e.x=X[j])}keys();
  return o.map((e,i)=>+(h0[i]-e.hp).toFixed(3))};
 const T7=whole(7),T2=whole(2);out.data.whole={T7,T2};
 {const more=plungeHit().d*(SA.sh-DZX)*P.mul;reset(7);rec('the whole move hurts the foe under the hero and the one beside it more than the axe\'s Air Smash does: by what its bolt has over the axe\'s wave',more>0&&Math.abs(T7[0]-T2[0]-more)<.01&&Math.abs(T7[1]-T2[1]-more)<.01&&T7[0]>0&&T7[1]>0,[out.data.whole,more])}
 rec('a foe with its guard up takes no more than from the axe\'s Air Smash (the bolt does not break the guard before the landing)',T7[2]<=T2[2]+.01&&T7[2]>0,out.data.whole);
 /* 3. pressed low (25 px up): no bolt under the floor, the foe there still takes its share once */
 reset(7,{y:G-25});const fL=foe(511);const R3=air(2,()=>{fL.x=511});out.data.low=R3;
 rec('pressed 25 px up: no bolt drawn under the floor, the burst on the ground, and the foe there takes its share once (with the Air Smash\'s own cut, which reaches it in that same moment)',R3.bolts.every(b=>b.y0<=G&&b.y<=G)&&R3.brk.some(q=>q.b&&q.y===G&&q.r===SA.br)&&!!R3.hp&&Math.abs(R3.hp[0]-(share()+(R3.cut[0]?cutD():0)))<.01,{bolts:R3.bolts.map(b=>({y0:b.y0,y:b.y,hd:b.hd})),big:R3.big,hp:R3.hp,cut:R3.cut,share:share(),cutD:cutD()});
 /* 4. a ledge 20 px under the feet, the ground below: the burst on the ledge */
 {reset(7,{y:G-170});const L={x:400,y:G-150,w:200,dead:0,warn:0,x0:400};PL=[L];const R4=air(2);out.data.ledge=R4;
  rec('a ledge 20 px under the feet: the burst on the ledge, not the ground under it, and the hero lands on the ledge',R4.brk.some(q=>q.b&&q.y===L.y&&q.r===SA.br)&&!R4.brk.some(q=>q.y===G)&&Math.abs(P.y-L.y)<1,{brk:R4.brk,y:P.y})}
 /* 5. high above a ledge: the bolt stops at the ledge */
 {reset(7,{y:G-300});const L={x:400,y:G-150,w:200,dead:0,warn:0,x0:400};PL=[L];const R5=air(2);
  rec('high above a ledge: the bolt ends on the ledge',!!R5.bolt&&R5.bolt.y===L.y,{bolt:R5.bolt})}
 /* 5b. the floor, called straight: over a pit there is none, and the bolt runs off the bottom with no burst; dropping through a ledge it
    bursts on the ground below; at a ledge's end the burst stays on the ledge */
 own('over a pit (no ground under the hero): no floor, and the bolt runs off the bottom with no burst',()=>{reset(7,{x:WW+60});const fl=srFloor(P.x,P.y);bolts=[];cracks=[];srDiveBolt();const b=bolts.find(q=>q.hd);
  rec('over a pit (no ground under the hero): no floor, and the bolt runs off the bottom with no burst',fl===null&&!!b&&b.y>H&&!cracks.length,{fl,b})});
 own('dropping through a ledge (held down): the burst is on the ground below, where the hero will land',()=>{reset(7,{y:G-170});const L={x:400,y:G-150,w:200,dead:0,warn:0,x0:400};PL=[L];P.drop=.3;bolts=[];cracks=[];try{srDiveBolt()}finally{P.drop=0}const bl=cracks.slice();
  rec('dropping through a ledge (held down): the burst is on the ground below, where the hero will land',bl.length===1&&bl[0].y===G,{bl})});
 own('at a ledge\'s end the burst stays on the ledge (the spike is past its end)',()=>{reset(7,{y:G-170,x:604});const L={x:400,y:G-150,w:200,dead:0,warn:0,x0:400};PL=[L];bolts=[];cracks=[];srDiveBolt();const bl=cracks.slice();
  rec('at a ledge\'s end the burst stays on the ledge (the spike is past its end)',bl.length===1&&bl[0].y===L.y&&bl[0].x<=L.x+L.w+1e-6&&604+srTip(SA.ang,SA.off)[0]>L.x+L.w,{bl})});
 /* 6. on a flooded island: the plain Air Smash */
 const flood=f=>{const hz=CUR.haz;try{CUR.haz='flood';return f()}finally{CUR.haz=hz}};   /* a real flood (its water stands at wtLv) */
 {reset(7);let R6=flood(()=>{if(wtY()===null)throw new Error('the flood did not take');return air(2.5)});
  rec('on a flooded island it is the plain Air Smash: no second part, no bolt',R6.dzk===''&&!R6.bolt,{dzk:R6.dzk,bolt:R6.bolt})}
 /* 7. the HUD icon */
 {reset(7);const a7=hdVar('air');reset(2);const a2=hdVar('air');reset(7);const a7w=flood(()=>hdVar('air'));
  rec('its own air icon (a bolt down to the floor); the axe keeps the plain one; the same on a flooded island (its smash shocks the water there)',a7==='airT'&&typeof HDG.airT==='function'&&a2==='air'&&a7w==='airT',{a7,a2,a7w})}
 rec('no error',!(window.__errs||[]).length,window.__errs);
}catch(e){rec('no error',0,String(e&&e.stack||e))}window.__srOn=0;finish()})();
