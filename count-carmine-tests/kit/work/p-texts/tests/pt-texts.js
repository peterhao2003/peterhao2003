/* p-texts: every text a player reads about the 1.5.0 features, checked against the game's own constants.
   Run: KIT/run.sh <this file> <absolute work dir> <page.html> */
(function(){
const out={steps:[],data:{}};const rec=(name,ok,info)=>out.steps.push({name,ok:!!ok,info:ok?undefined:info});
function finish(){out.errors=window.__errs;const p=document.createElement('pre');p.id='__t';p.textContent='B64['+btoa(unescape(encodeURIComponent(JSON.stringify(out))))+']';document.body.appendChild(p)}
const has=(s,t)=>String(s).includes(t);
const txt=h=>String(h).replace(/<[^>]*>/g,'').replace(/&amp;/g,'&').replace(/&nbsp;/g,' ');
try{
 window.__noCamp=1;const DT=1/120;
 const fresh=d=>{localStorage.clear();readSave(1);cleanSave();readRun(1);SAVE.dsel=d||0;DIFF=d||0;save();startPlay();cut=null};
 const keys=()=>{for(const k in D)D[k]=0;for(const k in K)K[k]=0};
 const run=(sec,each)=>{let t=0;while(t<sec){if(each&&each(t)===true)break;step(DT);t+=DT}return t};
 const src=[...document.scripts].map(s=>s.textContent).join('\n');
 const pct=x=>Math.round(x*100)+'%';

 /* ---------- 1. banners fit their strip ---------- */
 {g.font='700 17px '+FD;const lim=600,w=t=>g.measureText(t).width;
  const re=/hintOnce\('(wt|wtair|cajump|cahawk|madg|mapun)','((?:[^'\\]|\\.)*)'/g;
  rec('the touch pad\'s Q button says Throw (a dagger, the trident or blood orbs, not only knives)',!!document.querySelector('#pad button[data-k="q"]')&&document.querySelector('#pad button[data-k="q"]').textContent==='Throw',{});let m;const L={};while((m=re.exec(src)))L[m[1]]=m[2];
  for(const k of ['wt','wtair','cajump','cahawk','madg','mapun'])rec('the 1.5.0 hint "'+k+'" is short enough for the banner (under '+lim+' px at 17 px, room for the wider Cinzel)',L[k]&&w(L[k])<lim,{t:L[k],w:L[k]&&w(L[k])});
  /* the longest banner of all is drawn inside the 720 px strip (x 40 to 760) at a smaller font */
  fresh(0);const T0='Touching a foe hurts. Keep your distance, or dash through when your dash makes you untouchable, and a few more words to be sure';
  msg={t:T0,l:3,m:3};let font='',box=null;const ofT=g.fillText,orr=rr;
  g.fillText=function(t,x,y,mw){if(t===T0){font=g.font;box=box||{};box.x=x;box.mw=mw;box.w=g.measureText(t).width}return ofT.apply(g,arguments)};
  rr=function(x,y,w,h,r){if(y===152&&!box)box={bx:x,bw:w};else if(y===152&&box&&box.bx===undefined){box.bx=x;box.bw=w}return orr(x,y,w,h,r)};
  try{hud(4)}finally{g.fillText=ofT;rr=orr}
  rec('a banner too wide for its strip is drawn smaller and stays inside x 40 to 760',box&&box.bx>=40&&box.bx+box.bw<=760&&box.mw<=box.bw&&/1[1-6]px/.test(font),{box,font});
  msg={t:'Short banner',l:3,m:3};font='';g.fillText=function(t){if(t==='Short banner')font=g.font;return ofT.apply(g,arguments)};try{hud(4)}finally{g.fillText=ofT}
  rec('a short banner keeps its 17 px font',/17px/.test(font),font);msg={t:'',l:0,m:1}}

 /* ---------- 2. arriving on a flooded island ---------- */
 {fresh(0);keys();const def={s:5,kind:'normal',goal:'clear',th:'lagoon',name:'Sunken Lagoon',haz:'flood',chest:false,forge:false};
  setupStage(5,def);gs.ev={k:'bolts',t:9,ph:0,on:0,dir:1,w:0,list:null};startCut('arrive');const log=[];let last='',t=0;
  while(t<9){step(DT);t+=DT;if(msg.t!==last){last=msg.t;log.push([+t.toFixed(2),msg.t])}}
  const hz=log.find(l=>/^Hazard:/.test(l[1])),ev=log.find(l=>/^Event:/.test(l[1]));
  rec('the flooded hazard banner is shown and names the W key',hz&&/\bW\b/.test(hz[1])&&/air/.test(hz[1]),log);
  rec('the Event banner comes after the Hazard banner, not on top of it, and before the first strike',hz&&ev&&ev[0]-hz[0]>=2.75&&ev[0]-hz[0]<2.9,log);
  g.font='700 17px '+FD;rec('the hazard banner is short enough',g.measureText('Hazard: '+HZN.flood).width<600,g.measureText('Hazard: '+HZN.flood).width);
  rec('the island card keeps the capital W',/Hazard: the ground lies under water, so hold W/.test(isleDesc(def)),isleDesc(def));
  rec('the other hazards read as before on the card',/Hazard: lightning strikes the marked spots\./.test(isleDesc(Object.assign({},def,{haz:'lightning'}))),isleDesc(Object.assign({},def,{haz:'lightning'})));
  rec('the journey card has the hazard line too',jnCardTxt()[2]==='Hazard: '+HZN.flood,jnCardTxt())}

 /* ---------- 3. the How-to-play paragraph, number by number against the game ---------- */
 {const H=txt($('helptx').innerHTML);out.data.helpLen=H.length;
  rec('the title screen shows the same How to play',HOWTX===$('helptx').innerHTML,{});
  rec('no "New in 1.5" block is left: it is folded in',!/New in 1\.5/.test(H),{});
  rec('the old rules are gone (armour, knives only for Q, a shield throw without its wait)',!/armour/.test(H)&&/Q throw knives \(with daggers: a dagger; with the trident: the trident itself; with Carmine's rapier, as a vampire: blood orbs\)/.test(H)&&has(H,'X throw the Throwing Shield (with the sword, spear or trident; again '+SHCD+' s after a throw)'),H.slice(0,700));
  {const s0=SAVE.she,h0=SAVE.shs.thr,w0=P.w,o0=P.shOut;SAVE.she='thr';SAVE.shs.thr=1;P.shOut=null;const ok=[0,1,2,3,5,6].map(w=>{P.w=w;return shK()==='thr'});SAVE.she=s0;SAVE.shs.thr=h0;P.w=w0;P.shOut=o0;
   rec('the shield works with the sword, spear and trident only (shK), as the help says',ok.join()==='true,true,false,false,false,true',ok)}
  rec('the Air Smash and Sky Shot wait is the game\'s ('+ACD+' s)',has(H,'every '+ACD+' s)'),{});
  {const on0=SN.on;dispatchEvent(new KeyboardEvent('keydown',{key:'o'}));const on1=SN.on;dispatchEvent(new KeyboardEvent('keydown',{key:'o'}));
   rec('the O key really switches the sound (help, Sound tab and the bar button\'s title say so)',on1===!on0&&SN.on===on0&&/Press O/.test(SNTX())&&/\(O\)/.test($('snb').title),{on0,on1})}
  rec('both the mini bosses (dm) and the Count (bd) apply AI2PD to their answers, as the help says',/\(o\.maK&&o\.maK\.cw\?AI2PD:1\)/.test(src)&&/\(B&&B\.caP\?AI2PD:1\)/.test(src),{});
  rec('O and Enter are named',has(H,'O sound on or off')&&has(H,'Enter skip a journey or a scene'),{});
  /* the trident */
  rec('trident price = FORGE[6]',has(H,'The trident takes '+FORGE[6].iron+' iron and '+FORGE[6].wood+' wood'),FORGE[6]);
  rec('trident throw wait = TRQ, bubble = TRA, bonus = TRW',has(H,'ready again '+TRQ+' s after the throw')&&has(H,'blocks every attack for '+TRA+' s')&&has(H,'every trident hit deals '+pct(TRW)+' more'),{TRQ,TRA,TRW});
  /* the trident's bonus weather is heavyWx: rain, a lightning or wind hazard, a gust or a lightning event */
  {const th0=th,c0=CUR,ev0=gs.ev,w=[];th={amb:'rain'};CUR={haz:''};gs.ev=null;w.push(heavyWx());th={amb:''};CUR={haz:'wind'};w.push(heavyWx());CUR={haz:'lightning'};w.push(heavyWx());CUR={haz:'ice'};w.push(heavyWx());th=th0;CUR=c0;gs.ev=ev0;
   rec('"rain, wind or lightning" is heavyWx (and ice is not)',w.join()==='true,true,true,false'&&has(H,'In the water, rain, wind or lightning'),w)}
  /* the run */
  rec('difficulty numbers = DIFM, DIFH, DROPM',has(H,'Normal (foes deal '+DIFM[1]+' times the damage and have '+DIFH[1]+' times the health)')&&has(H,'Hard ('+DIFM[2]+' times the damage and '+DIFH[2]+' times the health, and foes drop '+pct(1-DROPM[2])+' less iron and wood)')&&has(H,'God (Hard with '+DIFH[3]+' times the health as well)')&&DIFM[3]===DIFM[2],{DIFM,DIFH,DROPM});
  rec('the mini boss share = MPC, Iron Heart = a quarter',has(H,pct(MPC)+' for a mini boss, and')&&RL.iron.pcr===.25&&has(H,'Iron Heart relic makes these shares a quarter smaller'),{MPC});
  rec('the bosses\' reading of the hero is explained, and the punishers\' extra damage is AI2PD',has(H,'stay in the air or on the ledges too long and they answer with a move that reaches you there and hurts '+pct(AI2PD-1)+' more')&&has(H,'Use the same heavy blow or skill three times in a row and a mini boss sidesteps it'),{AI2PD});
  /* the sidestep: the third heavy blow, or the third skill of the same kind, in a row (maSee keeps k.rn) */
  rec('the sidestep counts heavy blows and skills alike (maSee: a = S+skill or the act)',/const a=P\.sk0\?'S'\+P\.sk0:P\.act\|\|'',la=k\.act;/.test(src)&&/k\.rn>=3&&ad<240/.test(src),{});
  /* every weapon has its own finisher and every boss its own execution (no fallback is reached) */
  {const miss=[];for(let w=0;w<WP.length;w++)if(typeof FIN[w]!=='function')miss.push('FIN'+w);if(typeof FIN.fists!=='function')miss.push('fists');
   for(const t of Object.keys(MB).concat(['count']))if(typeof EXE[t]!=='function')miss.push('EXE.'+t);
   rec('every weapon has a finishing move and every boss an execution of its own (the help says so)',!miss.length&&has(H,'Every weapon has its own finishing move for a beaten boss, and every boss has its own way of finishing you'),miss)}
  rec('no 1.6 sentence is lost in the fold (O key, scenes, Enter)',has(H,'O sound on or off')&&has(H,'Enter skip a journey or a scene')&&!/New in 1\.6/.test(H),{});
  rec('the help says the trident goes through a raised guard, not a boss\'s',has(H,'even through a raised guard (not a boss\'s)')&&/q!==B&&!q\.mini&&q\.guard>0/.test(src),{});
  /* water, measured on a flooded island */
  fresh(0);keys();const fd={s:5,kind:'normal',goal:'clear',th:'lagoon',name:'T',haz:'flood',chest:false,forge:false};setupStage(5,fd);cut=null;gs.ev=null;enemies=[mk('zombie',WW-60,G,{tm:99})];zones=[];eshots=[];
  P.x=400;P.y=G;P.on=true;P.vy=0;step(DT);
  const sp0=wtSpd();SAVE.ar.helm=1;SAVE.aw=['helm'];const sp1=wtSpd();SAVE.ar={};SAVE.aw=[];
  const dm=/P\.dsp=[^;]*wtIn\(P\)\?(?:P\.fish\?[\d.]+:)?([\d.]+):1/.exec(src);
  rec('under water: '+pct(1-sp0)+' slower, '+pct(1-sp1/sp0)+' more in armor, dash x'+(dm&&dm[1])+' (the text says so)',has(H,'you move '+pct(1-sp0)+' slower ('+pct(1-sp1/sp0)+' slower still in any armor) and your dash is '+pct(1-(dm?+dm[1]:0))+' shorter'),{sp0,sp1,dm:dm&&dm[1]});
  rec('air = wtAirMax() s',has(H,'are your air: '+wtAirMax()+' s of it'),wtAirMax());
  /* refill: head out of the water for 1 s from no air */
  P.wtAir=0;let t=0;while(t<1-1e-9){P.x=400;P.y=wtLv+30;P.vy=0;P.on=true;step(DT);t+=DT}
  const full=wtAirMax()/P.wtAir;rec('the air is full again '+full.toFixed(2)+' s after the head comes out (text: 2 s)',Math.abs(full-2)<.05&&has(H,'full again 2 s after your head comes out'),{air:P.wtAir});
  /* drowning: no air, head under, 3 s */
  P.hp=P.mh;P.wtAir=0;P.wtDt=0;P.hurt=0;const h0=P.hp;t=0;while(t<3.05){P.x=400;P.y=G;P.vy=0;P.on=true;P.hurt=0;step(DT);t+=DT}
  const per=(h0-P.hp)/P.mh/3;rec('drowning takes '+pct(per)+' of max health a second (text: 8%)',Math.abs(per-.08)<.004&&has(H,'you lose 8% of your max health every second'),{per});
  /* flooded islands start at isle 4: route options of island index 2 never flood, of index 3 they can */
  {const mkO=s=>[{s,kind:'normal',goal:'clear',th:'meadow',name:'a',haz:''},{s,kind:'normal',goal:'clear',th:'meadow',name:'b',haz:''}];let a=0,b=0;
   for(let i=0;i<200;i++){const o2=mkO(2);wtRoute(o2,2);if(o2.some(d=>d.haz==='flood'))a++;const o3=mkO(3);wtRoute(o3,3);if(o3.some(d=>d.haz==='flood'))b++}
   rec('"From isle 4 on" (route index 3 = isle 4)',a===0&&b>0&&has(H,'From isle 4 on, an island may be flooded'),{a,b})}
  /* races */
  rec('the blood bar heals below bdLow',has(H,'your health is below '+pct(bdLow)),bdLow);
  rec('the title\'s "Twenty-two sky islands, then the castle" = NS',NS===22&&/Twenty-two sky islands, then the castle/.test(src),NS);
  const fu=/SAVE\.fiN>=(\d+)\)unlockRace\('fish'\)/.exec(src);rec('the fish race unlocks after that many flooded islands',fu&&has(H,'Clear '+fu[1]+' flooded islands to unlock the Osteichthyes')&&RC.fish.lock==='clear '+fu[1]+' flooded islands',fu&&fu[1])}

 /* ---------- 4. the cards: trident, Knife Mastery, vampire, rapier, fish, armor, shield, forge, HUD ---------- */
 {const I=WP[6].info;
  rec('trident card: a little more damage than the spear, a little less reach',WP[6].L.d>WP[1].L.d&&WP[6].H.d>WP[1].H.d&&WP[6].L.r<WP[1].L.r&&WP[6].H.r<WP[1].H.r&&has(I,'a little more damage than the spear and a little less reach'),{});
  rec('trident card: TRQ, TRA, TRH, TRW',has(I,'ready again '+TRQ+' s after a throw')&&has(I,'a bubble for '+TRA+' seconds')&&has(I,'for up to '+TRH+' seconds')&&has(I,'every trident hit deals '+pct(TRW)+' more'),{TRQ,TRA,TRH,TRW});
  /* the throw goes through a raised guard, but not a mini boss's */
  {fresh(0);keys();setupStage(5,{s:5,kind:'normal',goal:'clear',th:'meadow',name:'T',haz:'',chest:false,forge:false});cut=null;gs.ev=null;zones=[];eshots=[];
   const z=mk('zombie',500,G,{tm:99});z.hp=z.mh=1e4;z.guard=2;enemies=[z];const h0=z.hp,ok1=pwThrowHit(z,10);
   rec('trident card: the throw goes through a raised guard and the guard stays up ("raised guards too (not a boss\'s)")',ok1&&z.hp<h0&&z.guard===2&&has(I,'raised guards too (not a boss\'s)'),{ok1,hp:z.hp,g:z.guard})}
  rec('trident card names the weather (and keeps the builders\' words)',has(I,'In water or heavy weather (rain, wind or lightning)'),I.slice(-120));
  rec('the forge asks FORGE[6] for it',costText(6)===FORGE[6].iron+' iron and '+FORGE[6].wood+' wood',costText(6));
  /* the forge's job texts: the trident's tines are ground, a blade's edge */
  {const fj=w=>{fresh(0);keys();SAVE.wf={6:1};SAVE.wl=[0,6];stats();setupStage(5,{s:5,kind:'normal',goal:'clear',th:'meadow',name:'T',haz:'',chest:false,forge:true});cut=null;gs.ev=null;enemies=[];clearStage();FG=null;msg={t:'',l:0,m:1};startForge(w,true);const r={say:msg.t,hint:FG?forgeHint(FG):''};FG=null;return r};
   const t6=fj(6),t0=fj(0);
   rec('enhancing the trident grinds its tines, the sword its edge (banner and hint)',/Grind its tines keener on the whetstone/.test(t6.say)&&t6.hint==='Grind the tines! Tap Space'&&/Grind a keener edge on the whetstone/.test(t0.say)&&t0.hint==='Grind the edge! Tap Space',{t6,t0})}
  /* while it flies, E, R and G wait */
  fresh(0);keys();setupStage(5,{s:5,kind:'normal',goal:'clear',th:'meadow',name:'T',haz:'',chest:false,forge:false});cut=null;gs.ev=null;enemies=[mk('zombie',WW-60,G,{tm:99})];zones=[];eshots=[];
  SAVE.wf={6:1};SAVE.wl=[0,6];P.w=6;P.sk.kni=2;stats();P.x=300;P.y=G;P.on=true;P.st=P.ms;
  const kn0=knives.length;press('q');run(.02);rel('q');run(.15);const fl=!!P.trO,dd=P.trO&&P.trO.d;
  rec('Q with the trident throws the trident itself and no knife (the help says so)',fl&&knives.length===kn0&&has(txt($('helptx').innerHTML),'with the trident: the trident itself'),{fl,kn:knives.length-kn0});
  press('e');run(.05);rel('e');const busy=P.act;press('r');run(.05);rel('r');const busy2=P.act;press('g');run(.05);rel('g');const busy3=P.sk0;
  rec('while the trident flies E, R and G do nothing (the card says they wait)',fl&&!busy&&!busy2&&!busy3&&has(I,'until it is back E, R and G wait for it'),{fl,busy,busy2,busy3});
  rec('Knife Mastery makes the throw harder: TRD + 2 a level, and its text says so',dd===TRD+4&&/harder dagger and trident throws/.test(SK.find(s=>s.k==='kni').d),{dd,TRD});
  run(4.5);rec('the trident came back',!trGone(),{});
  /* the vampire's blood bar */
  const rd=RC.vampire.d,ri=WP[5].info;
  rec('vampire card: '+Math.round(1/bdGain(1,0))+' damage fill the bar, '+pct(bdGain(1,1)/bdGain(1,0)-1)+' faster with the rapier, below '+pct(bdLow)+', '+pct(bdRate)+' a second',
   has(rd,Math.round(1/bdGain(1,0))+' damage fills it')&&has(rd,pct(bdGain(1,1)/bdGain(1,0)-1)+' faster with the rapier')&&has(rd,'below '+pct(bdLow))&&has(rd,pct(bdRate)+' of your max health a second')&&has(ri,'blood bar '+pct(bdGain(1,1)/bdGain(1,0)-1)+' faster'),{rd});
  fresh(0);SAVE.race='vampire';stats();const z=mk('zombie',WW-60,G,{tm:99});z.hp=z.mh=1e6;enemies=[z];P.bd=0;bdHit(z,10,1);const half=P.bd/bdGain(10,0);P.bd=0;bdHit(z,10);const whole=P.bd/bdGain(10,0);
  rec('bleeding and burning count half (the card says so)',Math.abs(half-.5)<1e-6&&Math.abs(whole-1)<1e-6&&has(rd,'bleeding and burning count half'),{half,whole});
  rec('a full bar is worth all of max health: it drains at the healing pace',has(rd,'a full bar is worth all of your health')&&(()=>{P.hp=P.mh*.3;P.bd=1;P.bdOn=0;const h0=P.hp;for(let i=0;i<60;i++)bdStep(1/60);return Math.abs((P.hp-h0)/P.mh-(1-P.bd))<1e-6})(),{});
  rec('no old vampire rule is left (12% of the damage)',!/12%|regenerat/i.test(rd+ri),{});
  /* the fish folk */
  const fd=RC.fish.d,fm=/if\(P\.fish&&wtIn\(P\)\)a\*=([\d.]+)/.exec(src);
  fresh(0);SAVE.race='fish';stats();setupStage(5,{s:5,kind:'normal',goal:'clear',th:'lagoon',name:'T',haz:'flood',chest:false,forge:false});cut=null;gs.ev=null;enemies=[mk('zombie',WW-60,G,{tm:99})];P.x=400;P.y=G;P.on=true;step(DT);
  {const dm=/P\.dsp=[^;]*wtIn\(P\)\?P\.fish\?([\d.]+):/.exec(src),dv=/else if\(K\.s&&free\)v\+=\(230\*\(P\.fish\?([\d.]+):1\)/.exec(src);
   rec('fish card: the dash and the dive are '+pct(dm&&+dm[1]-1)+' faster too',dm&&dv&&+dm[1]===+dv[1]&&Math.abs(+dm[1]-wtSpd())<1e-9&&has(fd,'you move '+pct(+dm[1]-1)+' faster than on land; your dash and your dive gain '+pct(+dm[1]-1)+' too'),{dm:dm&&dm[1],dv:dv&&dv[1]})}
  rec('fish card: '+pct(fm&&+fm[1]-1)+' more damage, air never runs out, '+pct(wtSpd()-1)+' faster',fm&&has(fd,pct(+fm[1]-1)+' more damage')&&wtAirMax()===Infinity&&has(fd,'your air never runs out')&&has(fd,'you move '+pct(wtSpd()-1)+' faster than on land'),{fd,sp:wtSpd()});
  /* armor under water, for everyone */
  fresh(0);SAVE.ar={helm:1};SAVE.aw=['helm'];SAVE.race='vampire';stats();
  rec('the armor cards end with the water rule; a vampire\'s card says armor does not slow him on land, and in the water it does',has(armorDesc('helm'),wtArmTx)&&has(armorDesc('helm'),'Vampires are not slowed by armor on land')&&has(armorDesc('legs'),'Vampires are not slowed by armor on land.')&&/15% slower/.test(wtArmTx)&&wtArm(),armorDesc('helm'));
  {SAVE.race='vampire';stats();fresh(0);SAVE.race='vampire';SAVE.ar={helm:1};SAVE.aw=['helm'];stats();setupStage(5,{s:5,kind:'normal',goal:'clear',th:'lagoon',name:'T',haz:'flood',chest:false,forge:false});cut=null;gs.ev=null;enemies=[];P.x=400;P.y=G;P.on=true;step(DT);
   rec('in the water a vampire in armor is slowed by 15% (wtSpd)',P.vamp&&Math.abs(wtSpd()-.75*.85)<1e-9,{sp:wtSpd()});
   openMenu('inv');const ai=[...document.querySelectorAll('#tab-inv p.info')].map(e=>e.textContent).find(t=>/Worn now/.test(t))||'';closeMenu();
   rec('the Inventory\'s armor line says a vampire is not slowed on land (not "no slowing" at all)',/no slowing on land because you are a vampire/.test(ai),ai)}
  SAVE.ar={};SAVE.aw=[];SAVE.race='human';
  rec('the Throwing Shield card: its way back hurts for SHRET ('+pct(SHRET)+') of its damage, as its level line says',has(SH.thr.d,'flies back to you, hurting the foes in its way for '+pct(SHRET)+' of its damage')&&has(shInfo('thr',1),Math.round(16*SHRET*10)/10+' on its way back'),SH.thr.d);
  rec('Splitting Shots names only what it splits (knives, arrows, blood orbs: not the trident) and Razor Dash\'s extra is the spear\'s (P.w===1)',/Arrows, thrown knives and blood orbs/.test(BOONS.split.d)&&!/trident/i.test(BOONS.split.d+BOONS.trail.d)&&/if\(P\.w===1\|\|bo\('trail'\)\)/.test(src),{});
  rec('the Throwing Shield card waits SHCD s',has(SH.thr.d,'thrown again '+SHCD+' seconds after a throw')&&has(shInfo('thr',1),SHCD+' s between throws'),{});
  /* HUD: the labels of the trident's rows end before their bars (x 84 and x 108) */
  g.font='bold 11px '+FB;const lw=t=>16+g.measureText(t).width;
  rec('HUD labels fit before their bars',lw('In flight')<82&&lw('Trident (Q)')<82&&lw(WP[6].ab+' (G)')<106,{a:lw('In flight'),b:lw('Trident (Q)'),c:lw(WP[6].ab+' (G)')});
  rec('the HUD row says In flight while the trident is away',/lbl\(trGone\(\)\?'In flight':'Trident \(Q\)',57\)/.test(src),{});
  rec('the Sound tab speaks to the player, not to a developer',!/table SFX/.test($('tab-sound').innerHTML)&&/Each sound is listed by the name the game file gives it/.test($('tab-sound').innerHTML),$('tab-sound').innerHTML.slice(0,300));
  rec('the tide mark on the weapon bar quotes TRW',/'Tide \+'\+Math\.round\(TRW\*100\)\+'%'/.test(src),{})}

}catch(e){rec('threw',false,String(e.stack||e))}
finish()})();
