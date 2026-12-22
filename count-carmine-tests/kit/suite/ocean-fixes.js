/* the ocean quest's fixes before it is switched on: the card stands at the route choice in front of isle OQ_AT+1 (the owner: "make trident quest
   ilse 16": the Necromancer's isle) and the journey goes on from there; no banner lies over the quest's scenes and the sea has its own words; the
   Hydra's HUD box does not flash up between its two scenes; the dives use a diving pose; the card has its own picture and says that a death in
   the sea ends the run; two help sentences say what was measured. Nothing here holds the isle as a number: it is read from OQ_AT.
   THE ONE NUMBER to change if the owner moves the quest again is WANT below. */
(function(){
const out={steps:[],data:{}};const rec=(name,ok,info)=>out.steps.push({name,ok:!!ok,info:ok?undefined:info});
function finish(){out.errors=window.__errs;const p=document.createElement('pre');p.id='__t';p.textContent='B64['+btoa(unescape(encodeURIComponent(JSON.stringify(out))))+']';document.body.appendChild(p)}
try{
 if(typeof OQF_ON!=='undefined')OQF_ON=0;   /* the beast's own death, without the hero's finishing move that comes before it since 2026-12-22 (ocean-finishers.js) */
 window.__noCamp=1;window.__oqOn=1;const DT=1/120,WANT=16;
 const NB=MINI[OQ_AT]?1:2;   /* route cards without the quest: one in front of a mini boss, two elsewhere */
 const fresh=(d,pre)=>{localStorage.clear();readSave(1);cleanSave();readRun(1);SAVE.dsel=d||0;DIFF=d||0;if(pre)pre();cleanSave();save();startPlay();cut=null};
 const keys=()=>{for(const k in D)D[k]=0;for(const k in K)K[k]=0};
 const def=(s,goal,t)=>({s,kind:'normal',goal:goal||'clear',th:t||'meadow',name:'Test',haz:'',chest:false,forge:false});
 const stage=(s,goal,d,pre)=>{fresh(d,pre);keys();setupStage(s,def(s,goal));cut=null;gs.ev=null;enemies=[];zones=[];eshots=[];chests=[];P.x=400;P.y=G;P.on=true;P.vy=0;P.hp=P.mh;P.st=P.ms};
 const ocean=(L,d,pre,quiet)=>{fresh(d===undefined?2:d,pre);keys();setupStage(OQ_AT-1,oqDef(L));cut=null;P.x=400;P.y=G;P.on=true;P.vy=0;P.hp=P.mh;P.st=P.ms;if(quiet&&gs.oqB)gs.oqB.st.cd=1e9;return gs.oqB};
 /* run: the game's step, and the banner's clock as the frame loop runs it */
 const run=(sec,each)=>{let t=0;while(t<sec){if(each&&each(t)===true)break;step(DT);if(!menuOpen)qfBanT(DT);t+=DT}return t};
 const killAll=()=>{for(const o of gs.oqB.tg.slice()){o.hp=1;o.inv=0;hurtFoe(o,5,'X')}};
 const kill=o=>{o.hp=1;o.inv=0;hurtFoe(o,5,'X')};
 const live=()=>msg.l>0&&msg.t?msg.t:'';

 /* ---------- A. where the card stands ---------- */
 rec('the owner\'s "isle 16": OQ_AT is '+WANT+', the isle the game shows as 16 (the Necromancer\'s, just beaten)',OQ_AT===WANT&&MINI[OQ_AT-1]==='necro',{OQ_AT,m:MINI[OQ_AT-1]});
 stage(OQ_AT-1,'clear',2);run(.2);
 {const ro=routeOpts(wv),land=ro.slice(0,NB);
  rec('Hard: the route choice after isle OQ_AT shows the land\'s cards and then the quest\'s',cleared&&wv===OQ_AT&&ro.length===NB+1&&ro[NB].oq===1&&land.every(q=>!q.oq&&q.s===OQ_AT),{n:ro.length,wv});
  rec('in front of a mini boss the land\'s only card is that mini boss',!MINI[OQ_AT]||(land.length===1&&land[0].kind==='mini'&&land[0].mini===MINI[OQ_AT]),{land});
  const tx=isleDesc(ro[NB]),tg=isleTag(ro[NB]);
  rec('the card: no isle number in its words, and a death in the sea is named',!/isle \d|\b1[0-9]\b(?!%)/.test(tx.replace(/\d:\d\d/g,''))&&!/isle/i.test(tg)&&/A death in the sea ends the run like any other\./.test(tx)&&/washed ashore with \d+% health/.test(tx),{tx,tg});
  const ic=icon('isle','oq'),cross=icon('isle','no such goal'),mini=icon('isle','mini');
  rec('the card has a picture of its own (not the cross of an island without one)',/^data:image\/png/.test(ic)&&ic!==cross&&ic!==mini&&ic.length>800&&icon('isle','oq')===ic,{n:ic.length,same:ic===cross});
  rec('the land\'s pictures are the same as ever through the wrapper',icon('isle','mini')===mini&&icon('isle','clear')!==ic&&/^data:image\/png/.test(icon('weapon',0)),{})}
 for(const d of [0,1]){stage(OQ_AT-1,'clear',d);run(.2);rec(DIFN[d]+': no quest card',routeOpts(wv).length===NB&&!routeOpts(wv).some(q=>q.oq),{n:routeOpts(wv).length})}
 /* the whole way: in, three levels, out to the island behind the route choice */
 stage(OQ_AT-1,'clear',2);run(.2);P.x=WW-60;run(.1);
 rec('the exit opens the route choice with the quest\'s card as the last one',pending&&menuOpen&&document.querySelectorAll('#rtl .card').length===NB+1&&/Drowned Deep/.test(document.querySelectorAll('#rtl .card')[NB].textContent)&&!!document.querySelectorAll('#rtl .card')[NB].querySelector('button[data-route="'+NB+'"]'),{n:document.querySelectorAll('#rtl .card').length});
 if(BOFF)pickBoon(BOFF.ids[0]);pickRoute(NB);run(6,()=>!cut&&CUR.goal==='oq');
 rec('picking it leads to sea level 1 with the isle number unchanged',CUR.oq===1&&wv===OQ_AT&&CUR.s===OQ_AT-1&&oqIn(),{wv,s:CUR.s});
 killAll();run(.1);rec('level 1 won: its own words, not the land\'s',/is beaten! You are healed\. Deeper now/.test(msg.t)&&!/Island|Walk/.test(msg.t),{m:msg.t});
 run(OQ_NEXT+.5,()=>CUR.oq===2);cut=null;killAll();run(.1);run(OQ_NEXT+.5,()=>CUR.oq===3);cut=null;
 rec('levels 2 and 3 keep the isle number',CUR.oq===3&&wv===OQ_AT&&CUR.s===OQ_AT-1,{wv});
 {const sp=P.sp;killAll();run(.1);
  rec('the Hydra won: cleared, the Trident, the skill points of an island of this number',cleared&&exit&&SAVE.wf[6]===1&&(SAVE.oq&4)===4&&P.sp===sp+2+Math.floor(Math.min(wv,40)/6),{sp,now:P.sp});
  rec('scenes off: the reward\'s line is the one that shows, and never the land\'s',/The three parts join/.test(msg.t)&&!/Island cleared/.test(msg.t),{m:msg.t});
  rec('the HUD\'s goal line in the hall speaks of swimming',/is beaten: swim to the right edge/.test(goalLine())&&!/Island|walk/i.test(goalLine()),{g:goalLine()})}
 rec('after the quest: the same route choice, the land\'s cards only',wv===OQ_AT&&routeOpts(wv).length===NB&&!routeOpts(wv).some(q=>q.oq),{n:routeOpts(wv).length});
 P.x=WW-60;P.y=G;P.on=true;run(.1);rec('the right edge opens it',pending&&menuOpen&&document.querySelectorAll('#rtl .card').length===NB,{});
 if(BOFF&&!BOFF.done)pickBoon(BOFF.ids[0]);pickRoute(0);run(8,()=>!cut&&CUR.goal!=='oq');
 rec('and the journey goes on to isle OQ_AT+1'+(MINI[OQ_AT]?', its mini boss':''),wv===OQ_AT+1&&CUR.s===OQ_AT&&!oqIn()&&(!MINI[OQ_AT]||(CUR.goal==='mini'&&CUR.mini===MINI[OQ_AT]&&enemies.some(o=>o.mini&&!o.dead)))&&forged(6),{wv,g:CUR.goal});
 rec('the land\'s goal line is the land\'s',!/swim/.test(goalLine()),{g:goalLine()});
 /* washed ashore: the same way on */
 ocean(1,2,null,1);gs.oqT=.05;run(.2);
 rec('ashore: the same route choice without the card',CUR.oqOut===1&&wv===OQ_AT&&routeOpts(wv).length===NB&&!routeOpts(wv).some(q=>q.oq)&&/walk on to the right/.test(msg.t),{wv});
 P.x=WW-60;run(.1);pickRoute(0);run(8,()=>!cut&&CUR.goal!=='oq');
 rec('ashore: the journey goes on to isle OQ_AT+1',wv===OQ_AT+1&&CUR.s===OQ_AT&&(!MINI[OQ_AT]||CUR.mini===MINI[OQ_AT])&&P.hp<P.mh*.5,{wv,hp:P.hp});
 /* a run saved inside the quest before the number moved: it stays with the isle it was entered from */
 {const S0=OQ_AT>8?6:OQ_AT+3;   /* some other isle than today's */
  fresh(2);keys();const d0=oqDef(1);d0.s=S0;setupStage(S0,d0);endCut();run(.2);
  const j=localStorage.getItem(rKey(1));readSave(1);cleanSave();readRun(1);mode='title';const ok=okRun(RUN)&&!!j;resumeRun();cut=null;run(.1);
  rec('a run saved in level 1 with another isle number continues there',ok&&CUR.oq===1&&wv===S0+1&&CUR.s===S0&&oqIn(),{ok,wv,s:CUR.s});
  killAll();run(.1);run(OQ_NEXT+.5,()=>CUR.oq===2);cut=null;
  rec('its dive keeps that number',CUR.oq===2&&CUR.s===S0&&wv===S0+1,{s:CUR.s,wv});
  killAll();run(.1);run(OQ_NEXT+.5,()=>CUR.oq===3);cut=null;killAll();run(.1);
  rec('and after the Hydra its journey goes on from its own route choice, without the card',cleared&&wv===S0+1&&!routeOpts(wv).some(q=>q.oq)&&routeOpts(wv).every(q=>q.s===S0+1),{wv})}

 /* ---------- E. the two help sentences ---------- */
 fresh(2);sgShow();{const t=document.getElementById('helptx').querySelector('[data-oqh="s"]').textContent;
  rec('help: one more card after isle OQ_AT, no card counted by hand',t.includes('route choice after isle '+OQ_AT+' shows one more card')&&!/third card|second card/.test(t),{t:t.slice(0,160)});
  rec('help: swimming up names holding and tapping',/Hold \S+ to rise steadily, or tap it to rise faster; there is no double jump/.test(t)&&!/to swim up;/.test(t),{});
  rec('help: leaving the hiding place needs a new press',/\S+ again, or a new press of a move key or the dash, brings you out; a key you were already holding does not\./.test(t)&&!/or any move key,/.test(t),{})}
 /* and the game does what they say */
 {const b=ocean(1,2,null,1);const p=gs.oqPil[0];P.x=p.x;P.y=G;run(.3);K.d=1;run(.2);P.x=p.x;D.h=.15;run(.3);const hid=!!P.oqHid;run(.5);const still=!!P.oqHid;K.d=0;run(.1);const st2=!!P.oqHid;K.d=1;D.d=.15;run(.1);const outN=!P.oqHid;keys();
  rec('hiding: a key held before stays without effect, a new press of it brings the hero out',hid&&still&&st2&&outN,{hid,still,st2,outN})}
 {const rise=tapN=>{ocean(1,2,null,1);P.x=500;P.y=G;P.on=true;run(.3);const y0=P.y;let t=0;run(1,()=>{if(tapN){const ph=(t*tapN)%1;K.w=ph<.5?1:0;if(ph<DT*tapN)D.w=.15}else{if(t===0)D.w=.15;K.w=1}t+=DT});keys();return y0-P.y};
  const hold=rise(0),tap_=rise(10);out.data.rise={hold,tap:tap_};
  rec('swimming up: holding rises steadily ('+hold.toFixed(0)+' px in 1 s), tapping is faster ('+tap_.toFixed(0)+' px)',hold>150&&tap_>hold+20,{hold,tap:tap_})}

 /* ---------- B and F. scenes on: no banner over a scene of the quest, the sea's words after it, no HUD box of the Hydra between the two ---------- */
 const texts=fn=>{const f0=g.fillText,L=[];g.fillText=function(t){L.push(String(t))};try{fn()}finally{g.fillText=f0}return L};
 {const b=ocean(3,2);b.st.cd=1e9;P.x=OQH.XR-140;P.y=G-60;run(.3);kill(b.tg[0]);kill(b.tg[1]);run(.3);
  say('Another head falls! The last one wakes',3);   /* a fight's line is up when the last blow lands */
  window.__noCamp=0;kill(b.tg[2]);
  const seen=[],scenes=[];let hudBad=0,hudAsk=0,gap=0,was=null,over=-1,after=[];
  run(30,()=>{if(SCN&&SCN!==was){was=SCN;scenes.push(SCN.d)}
   if(SCN&&live()&&!seen.includes(live()))seen.push(live());
   if(b.dead&&!cleared){hudAsk++;const L=texts(()=>{oqHud()});if(L.some(t=>t===b.nm||/Level 3 of 3/.test(t)))hudBad++;if(!SCN)gap++}
   if(scenes.length>=2&&!SCN){if(over<0)over=0;over+=DT;const m=live();if(m&&after[after.length-1]!==m)after.push(m);return over>12}});
  window.__noCamp=1;
  rec('scenes on: the defeat scene, then the joining scene',scenes.length===2&&scenes[1]>=3&&scenes[1]<=6&&cleared   /* 3.5 s until 2026-12-22, 5.55 s since the hero catches the trident in it */&&!scErr&&!oqErr,{scenes,scErr,oqErr});
  rec('no banner lies over either scene',seen.length===0,{seen});
  rec('after the joining scene: the reward\'s line, then the sea\'s way on; never the land\'s line',after.length===2&&/^The three parts join: the Trident is yours!/.test(after[0])&&after[1]===b.nm+' is beaten! You are healed. Swim to the right edge'&&!after.some(t=>/Island cleared|Walk to/.test(t)),{after});
  rec('the Hydra\'s HUD box is gone from its last blow on, also between the two scenes ('+hudAsk+' steps asked)',hudAsk>100&&hudBad===0,{hudAsk,hudBad,gap});
  rec('once won, the island\'s box takes over with the sea\'s goal line',oqHud()===false&&/swim to the right edge/.test(goalLine()),{})}
 /* a fight's HUD box is still drawn while the Hydra lives, and in levels 1 and 2 */
 {const b=ocean(3,2,null,1);run(.2);const L=texts(()=>{oqHud()});rec('the Hydra alive: its box is drawn',L.includes(b.nm)&&L.some(t=>/Level 3 of 3/.test(t)),{L});
  const c=ocean(1,2,null,1);run(.2);const L1=texts(()=>{oqHud()});rec('the crab alive: its box is drawn',L1.includes(c.nm),{L1})}
 /* the reward for a player who had won before, scenes on: the same order */
 {const b=ocean(3,2,()=>{SAVE.wf[6]=1;SAVE.oq=4});b.st.cd=1e9;P.x=OQH.XR-140;run(.2);kill(b.tg[0]);kill(b.tg[1]);run(.3);window.__noCamp=0;kill(b.tg[2]);const seen=[],after=[];let n=0,was=null,over=-1;
  run(30,()=>{if(SCN&&SCN!==was){was=SCN;n++}if(SCN&&live()&&!seen.includes(live()))seen.push(live());if(n>=2&&!SCN){if(over<0)over=0;over+=DT;const m=live();if(m&&after[after.length-1]!==m)after.push(m);return over>12}});window.__noCamp=1;
  rec('won before, scenes on: no banner over the scenes, then the skill points\' line and the way on',n===2&&!seen.length&&after.length===2&&/The Hydra falls again/.test(after[0])&&/Swim to the right edge/.test(after[1]),{n,seen,after})}
 /* the defeat scene skipped: no joining scene, both lines still come */
 {const b=ocean(3,2);b.st.cd=1e9;run(.2);kill(b.tg[0]);kill(b.tg[1]);run(.3);window.__noCamp=0;kill(b.tg[2]);run(.6);D.enter=.15;const after=[];run(12,()=>{const m=live();if(m&&after[after.length-1]!==m)after.push(m)});window.__noCamp=1;
  rec('the defeat scene skipped: no second scene, the reward\'s line and the way on',cleared&&!SCN&&after.length===2&&/The three parts join/.test(after[0])&&/Swim to the right edge/.test(after[1]),{after})}
 /* washed ashore, scenes on: its line comes when the wave has left */
 {ocean(1,2,null,1);run(.2);window.__noCamp=0;gs.oqT=.05;const seen=[];let sc=0;run(8,()=>{if(SCN){sc++;if(live()&&!seen.includes(live()))seen.push(live())}return sc>0&&!SCN});run(.2);window.__noCamp=1;
  rec('washed ashore, scenes on: the scene plays without a banner, then the shore\'s line',sc>100&&!seen.length&&/The sea throws you back ashore/.test(live())&&CUR.oqOut===1&&!scErr,{sc,seen,m:live()})}
 /* the land's banner and goal line are the land's */
 stage(3,'clear',2);run(.2);rec('a land island still says its own line',msg.t==='Island cleared and healed. Walk to the right edge'&&goalLine()==='Island cleared: walk to the right edge',{m:msg.t,g:goalLine()});
 window.__noCamp=0;stage(3,'clear',2);enemies.push(mk('slime',500,G));run(.3);say('A hint',3);{const s={d:1,beats:[],here:()=>true,over:()=>false,end(){}};scPlay(s);run(.3);rec('a land scene keeps the banner it had (the quest\'s rule is the quest\'s)',!!SCN&&live()==='A hint',{m:live()});run(1.2)}window.__noCamp=1;

 /* ---------- C. the dives: the hero is drawn by the diver, head first, with the swim drawing's stretched pose ---------- */
 {const j0=jnHero;let nJ=0;jnHero=function(){nJ++;return j0.apply(this,arguments)};
  const rots=[];const r0=g.rotate;
  const watchDive=(begin,t0)=>{window.__noCamp=0;begin();nJ=0;rots.length=0;let n=0,errs=0,same=true;const pv=()=>JSON.stringify([P.x,P.y,P.f,P.on,P.dash,P.mv,P.vy,OQPV.on,OQPV.dv|0,OQPV.k,OQPV.s,OQPV.r]);
   g.rotate=function(a){if(Math.abs(a)>.5)rots.push(a);return r0.call(this,a)};
   try{run(6,()=>{if(!cut||cut.kind!=='journey')return true;if(cut.t>=t0){const a=pv();try{jnDraw()}catch(e){errs++}if(pv()!==a||OQPV.on||OQPV.dv)same=false;n++}})}finally{g.rotate=r0}
   window.__noCamp=1;cut=null;return{n,nJ,errs,same,max:Math.max(0,...rots.map(Math.abs))}};
  const d12=watchDive(()=>{ocean(1,2,null,1);oqDive(2)},0),d23=watchDive(()=>{ocean(2,2,null,1);oqDive(3)},0);
  rec('the dive from level 1 to 2: drawn by the diver, turned head down, the hero and the swim state left as they were',d12.n>200&&d12.nJ===0&&d12.max>2.6&&d12.same&&!d12.errs&&!scErr,d12);
  rec('the dive from level 2 to 3: the same',d23.n>200&&d23.nJ===0&&d23.max>2.6&&d23.same&&!d23.errs&&!scErr,d23);
  const din=watchDive(()=>{stage(OQ_AT-1,'clear',2);const jf=CUR;setupStage(OQ_AT-1,oqDef(1));jnBegin(jf,'oqDive')},1.05);
  rec('the way in: after the run down the pier the leap and the fall are the diver\'s',din.n>200&&din.nJ===0&&din.max>2.6&&din.same&&!din.errs&&!scErr,din);
  jnHero=j0;
  /* the pose itself: legs together and trailing, the free arm and the weapon stretched ahead; only while the diver draws */
  ocean(1,2,null,1);const v=OQPV,k=[v.on,v.dv,v.k,v.s,v.ph];v.on=1;v.dv=1;v.k=1;v.s=1;v.ph=1;const L=oqpLegs(.9,.9,-.9,.9,null,'').slice(),arm=oqpBk(null,''),ax=v.ax,ay=v.ay,an=oqpAng(.4,0,null,'');
  v.dv=0;const L2=oqpLegs(.9,.9,-.9,.9,null,'').slice(),an2=oqpAng(.4,0,null,'');[v.on,v.dv,v.k,v.s,v.ph]=k;
  rec('the diver\'s pose: thighs nearly straight and together, arm and weapon ahead of the head; without the flag the swim drawing is as before',Math.abs(L[0])<.4&&Math.abs(L[2])<.4&&L[1]<.4&&L[3]<.4&&arm===true&&ay<-12&&an<-1.3&&(Math.abs(L2[0]-L[0])>.01||Math.abs(L2[1]-L[1])>.01)&&an2>-1.3,{L,ax,ay,an,L2,an2})}
 out.data.oqErr=oqErr||undefined;rec('no error inside an oq hook, no scene error',!oqErr&&!scErr,{oqErr,scErr});
 rec('no page error',!(window.__errs&&window.__errs.length),window.__errs);
}catch(e){rec('threw',false,String(e&&e.stack||e))}
finish()})();
