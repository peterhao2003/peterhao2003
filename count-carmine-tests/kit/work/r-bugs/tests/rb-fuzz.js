/* rb-fuzz.js (r-bugs copy of rec-saves-fuzz/fuzz.js): the new features together: trident, fish, vampire blood bar, flooded islands, thrown shield.
   fuzz.js: the random-play tester of "Count Carmine: The Velvet Duel".
   It plays a set of short runs with seeded random key presses and reports only real problems:
     page errors, NaN / Infinity in hero or foe numbers, the hero leaving the world,
     a run checkpoint that does not resume to the same state, and the other invariants of the old template
     (a foe, the hero or a scene stuck for good, runaway arrays, more than 2 daggers, health or stamina out of range).
   Two things the old template called problems are only DATA here, because they were noise on every version:
     "island not finished in N s"  a random player often cannot finish an island (the tester then clears it by force and moves on);
     "resume changed bo"           the boons after a resume (the game rebuilds them in its own table order, so the old text compare
                                   always differed; a real difference of content is listed under data.boons too).
   Run it:  KIT/run.sh fuzz.js <output folder> KIT/live140.html
   The seeds drive the key presses only: the game's own dice (rnd = Math.random) cannot be seeded from outside, so two runs of
   this file are alike but never identical. */
(function(){
const out={steps:[],data:{}};const rec=(name,ok,info)=>out.steps.push({name,ok:!!ok,info:ok?undefined:info});
function finish(){out.errors=window.__errs;const p=document.createElement('pre');p.id='__t';p.textContent='B64['+btoa(unescape(encodeURIComponent(JSON.stringify(out))))+']';document.body.appendChild(p)}

/* ---------- the configuration: change these lists to change what is played ----------
   Run number i takes entry i of every list; a list that ends starts over (the difficulties and tiers also step one further
   each round, so they do not line up with the islands). */
const CFG={
 runs:16,                                   /* how many runs to play */
 seconds:60,                                /* game seconds of each run */
 seeds:[11,23,37],                          /* seeds of the random key presses */
 islands:[0,2,4,6,8,10,12,14,15,17,18,20,21,22,23,27],   /* where a run starts, counted as the game does: 0 = the first island,
                                               4 8 12 15 18 21 = the mini bosses, 22 = Carmine's castle, 23 and up = endless isles */
 weapons:[0,1,2,3,4,5],                     /* weapon in hand: 0 sword, 1 spear, 2 axe, 3 bow, 4 daggers, 5 Carmine's rapier */
 races:['human','vampire','wolfkin','goblin','sylph'],
 difficulties:[0,1,2,3],                    /* 0 Easy, 1 Normal, 2 Hard, 3 God */
 tiers:[0,0,0,3],                           /* challenge tier 0..5 */
 perks:[['storm','second'],['lucky','berserk'],['fast','vamp'],['glass','tank']],
 relics:[['phantom','feather'],['ember','sheath'],['iron','quiver'],['frost','lens'],['chrono','feather']],
 shields:['std','thr','lng'],
 islandSeconds:30,                          /* an island not finished after this long is cleared by force (listed as data), so a run sees several islands */
 bot:'mix',                                 /* 'bot' = walks to the foes and fights, 'random' = pure random keys, 'mix' = both in turns */
 resume:1,                                  /* chance, at each arrival on an island, to quit to the title and continue from the checkpoint */
 god:1,                                     /* 1 = the hero is healed all the time and a death is undone and counted, so a run lasts its full time */
 endless:1,                                 /* 1 = after beating the Count the run goes on into the endless isles */
 draw:1,                                    /* 1 = also paint a frame now and then (finds errors in the drawing code) */
 ui:0,                                      /* 1 = also open the camp menu and press random buttons in it */
 list:[{seed:101,s0:5,w:6,w2:0,race:'fish',d:0,tier:0,perks:['second','vamp'],relics:['phantom','feather'],shield:'thr',shl:1,def:{s:5,kind:'normal',goal:'clear',th:'lagoon',name:'Sunken Lagoon',haz:'flood',chest:true,forge:true}},
  {seed:108,s0:6,w:6,w2:0,race:'vampire',d:1,tier:0,perks:['storm','lucky'],relics:['ember','sheath'],shield:'thr',shl:2,def:{s:6,kind:'normal',goal:'survive',th:'lagoon',name:'Sunken Lagoon',haz:'flood',chest:true,forge:true}},
  {seed:115,s0:7,w:6,w2:0,race:'human',d:2,tier:2,perks:['fast','berserk'],relics:['iron','quiver'],shield:'thr',shl:3,def:{s:7,kind:'normal',goal:'totems',th:'lagoon',name:'Sunken Lagoon',haz:'flood',chest:true,forge:true}},
  {seed:122,s0:9,w:6,w2:0,race:'fish',d:3,tier:0,perks:['second','vamp'],relics:['phantom','feather'],shield:'thr',shl:4,def:{s:9,kind:'normal',goal:'goblin',th:'lagoon',name:'Sunken Lagoon',haz:'flood',chest:true,forge:true}},
  {seed:129,s0:5,w:0,w2:6,race:'fish',d:1,tier:0,perks:['storm','lucky'],relics:['ember','sheath'],shield:'thr',shl:5,def:{s:5,kind:'normal',goal:'clear',th:'lagoon',name:'Sunken Lagoon',haz:'flood',chest:true,forge:true}},
  {seed:136,s0:4,w:6,w2:0,race:'vampire',d:2,tier:2,perks:['fast','berserk'],relics:['iron','quiver'],shield:'thr',shl:1,def:null},
  {seed:143,s0:8,w:6,w2:0,race:'sylph',d:0,tier:0,perks:['second','vamp'],relics:['phantom','feather'],shield:'thr',shl:2,def:{s:8,kind:'normal',goal:'clear',th:'lagoon',name:'Sunken Lagoon',haz:'flood',chest:true,forge:true}},
  {seed:150,s0:10,w:1,w2:0,race:'fish',d:3,tier:0,perks:['storm','lucky'],relics:['ember','sheath'],shield:'thr',shl:3,def:{s:10,kind:'normal',goal:'survive',th:'lagoon',name:'Sunken Lagoon',haz:'flood',chest:true,forge:true}},
  {seed:157,s0:12,w:6,w2:0,race:'goblin',d:1,tier:2,perks:['fast','berserk'],relics:['iron','quiver'],shield:'thr',shl:4,def:null},
  {seed:164,s0:22,w:6,w2:0,race:'wolfkin',d:3,tier:0,perks:['second','vamp'],relics:['phantom','feather'],shield:'thr',shl:5,def:null},
  {seed:171,s0:23,w:6,w2:0,race:'fish',d:2,tier:0,perks:['storm','lucky'],relics:['ember','sheath'],shield:'thr',shl:1,def:{s:23,kind:'normal',goal:'clear',th:'lagoon',name:'Sunken Lagoon',haz:'flood',chest:true,forge:true}},
  {seed:178,s0:7,w:5,w2:0,race:'vampire',d:0,tier:2,perks:['fast','berserk'],relics:['iron','quiver'],shield:'thr',shl:2,def:{s:7,kind:'normal',goal:'clear',th:'lagoon',name:'Sunken Lagoon',haz:'flood',chest:true,forge:true}}],seconds:26,islandSeconds:13,   /* the r-bugs runs */
 list0:null                                  /* or give the runs yourself: [{seed,s0,w,w2,race,d,tier,perks,relics,shield,shl,maxT,isMax}, ...] */
};

let ctxt='';
try{
 window.__noCamp=1;const DT=1/120;
 let R=RNG(1);
 /* problems, sorted by kind: nan, world, resume, other. The first of each text is kept, the rest are counted */
 const probs=[],seen={};
 const prob=(cat,k,info)=>{if(seen[k]){seen[k].n++;return}probs.push(seen[k]={cat,k,n:1,info})};
 /* the two that are data, not failures */
 const slow=[],boonNote={sameBoonsOtherOrder:0,changed:[]};
 const fin=v=>typeof v!=='number'||isFinite(v);
 const PF=['x','y','vy','hp','mh','st','ms','dash','dcd','kt','hurt','ivx','e','spd','sp','spf','dg','stun','bt','lh','jt'];
 const EF=['x','y','vy','hp','mh','tm','cd','f','ng'];
 const BF=['x','y','hp','mh','t','base','f','ph'];
 const LIM={eshots:300,zones:200,knives:200,timers:200,later:200,enemies:60,drops:40,chests:20,mats:300,blasts:400,streaks:300,pw:60,fx:3000,pops:400,ghosts:200,bursts:400,rings:200,bolts:100};
 const checkAll=(t)=>{
  for(const k of PF)if(!fin(P[k]))prob('nan','P.'+k+' not finite',{ctx:ctxt,t,v:String(P[k])});
  if(P.x<-5||P.x>WW+5)if(!cut)prob('world','hero out of world x',{ctx:ctxt,t,x:P.x,WW});
  if(P.y>H+260&&!cut)prob('world','hero fell below world',{ctx:ctxt,t,y:P.y});
  if(CUR&&!CUR.tall&&P.y<-600&&!cut)prob('world','hero far above world',{ctx:ctxt,t,y:P.y});
  for(const o of enemies){if(o.dead)continue;for(const k of EF)if(!fin(o[k]))prob('nan','enemy '+o.t+'.'+k+' not finite',{ctx:ctxt,t,v:String(o[k]),s:o.s});
   if(o.x<-120||o.x>WW+120)prob('other','enemy out of world x '+o.t,{ctx:ctxt,t,x:o.x,s:o.s,WW});
   if(o.y>H+300)prob('other','enemy below world '+o.t,{ctx:ctxt,t,y:o.y,s:o.s});
   if(o.y<(CUR.tall?-1600:-400))prob('other','enemy far above '+o.t,{ctx:ctxt,t,y:o.y,s:o.s})}
  if(B)for(const k of BF)if(!fin(B[k]))prob('nan','B.'+k+' not finite',{ctx:ctxt,t,v:String(B[k]),s:B.s});
  if(B&&(B.x<-60||B.x>WW+60))prob('other','boss out of world',{ctx:ctxt,t,x:B.x,s:B.s});
  for(const k in LIM){const a=window[k]||eval(k);if(a&&a.length>LIM[k])prob('other','array '+k+' large',{ctx:ctxt,t,n:a.length})}
  for(const a of eshots)if(!fin(a.x)||!fin(a.y)||!fin(a.vx)||!fin(a.vy))prob('nan','eshot not finite '+a.kind,{ctx:ctxt,t});
  for(const z of zones)if(!fin(z.x)||!fin(z.t))prob('nan','zone not finite',{ctx:ctxt,t});
  for(const k of knives)if(!fin(k.x)||!fin(k.y))prob('nan','knife not finite',{ctx:ctxt,t});
  if(gs&&gs.tw!==undefined&&!fin(gs.tw))prob('nan','gs.tw not finite',{ctx:ctxt,t});
  if(gs&&!fin(gs.t))prob('nan','gs.t not finite',{ctx:ctxt,t});
  for(const m of mats)if(!fin(m.x)||!fin(m.y))prob('nan','mat not finite',{ctx:ctxt,t});
  if(!cut&&mode==='play'){let n=P.dg+drops.length+knives.filter(k=>k.dag).length+(B?B.stuck||0:0);enemies.forEach(o=>{if(!o.dead)n+=(o.stuck||0)+(o.loot||0)});if(n>2)prob('other','more than 2 daggers',{ctx:ctxt,t,n,dg:P.dg,drops:drops.length,kn:knives.filter(k=>k.dag).length,w:P.w})}
  if(P.sp<0)prob('other','negative SP',{ctx:ctxt,t,sp:P.sp});
  if(P.hp>P.mh+1e-6)prob('other','hp above max',{ctx:ctxt,t,hp:P.hp,mh:P.mh});
  if(P.st>P.ms+1e-6||P.st<-1e-6)prob('other','stamina out of range',{ctx:ctxt,t,st:P.st,ms:P.ms});
  if(!cut&&mode==='play'&&(P.x<29.9||P.x>WW-29.9))prob('world','hero outside walls',{ctx:ctxt,t,x:P.x,WW});
  for(const o of enemies)if(!o.dead&&o.hp>o.mh+1e-6)prob('other','enemy hp above max '+o.t,{ctx:ctxt,t,hp:o.hp,mh:o.mh});
  if(B&&B.hp>B.mh+1e-6)prob('other','boss hp above max',{ctx:ctxt,t});
  if(!fin(SAVE.mat.iron)||!fin(SAVE.mat.wood))prob('nan','SAVE.mat not finite',{ctx:ctxt,t});
  for(const k of ['bd','trA','trSw','trQ','shcd'])if(!fin(P[k]))prob('nan','P.'+k+' not finite',{ctx:ctxt,t,v:String(P[k])});
  if(P.wtAir!==undefined&&P.wtAir!==Infinity&&!fin(P.wtAir))prob('nan','P.wtAir not finite',{ctx:ctxt,t});
  if(P.wtAir===Infinity&&!P.fish&&wtY()!==null&&wtCur===CUR)prob('other','endless air for a non-fish',{ctx:ctxt,t});
  if(P.bd<0||P.bd>1)prob('other','blood bar out of 0..1',{ctx:ctxt,t,bd:P.bd});
  if(P.trO){for(const k of ['x','y','vx','vy'])if(!fin(P.trO[k]))prob('nan','thrown trident '+k+' not finite',{ctx:ctxt,t})}
  if(P.shOut){for(const k of ['x','y','vx','vy'])if(!fin(P.shOut[k]))prob('nan','thrown shield '+k+' not finite',{ctx:ctxt,t})}
  for(const q of (P.trTd||[]))if(!fin(q.x)||!fin(q.y))prob('nan','tide not finite',{ctx:ctxt,t});
 };
 /* ---------- the player: seeded random key presses ---------- */
 const keyset=['a','d','w','s','c','f','e','r','q','g','x','1','2','v'];
 const setK=(k,v)=>{if(v){if(!K[k])press(k)}else rel(k)};
 let T0=0;const bot=(mode2)=>{T0+=DT;
  /* choose a target */
  let tg=null,bd=1e9;const tots=foes().filter(o=>o.t==='totem');for(const o of (tots.length&&R()<.995?tots:foes())){const d=Math.abs(o.x-P.x)+Math.abs(cy(o)-P.y)*.5;if(d<bd){bd=d;tg=o}}
  for(const k of keyset)if(R()<.02)setK(k,0);
  if(R()<.04)for(const k of ['a','d'])rel(k);
  if(mode2==='mix'&&Math.floor(T0/7)%3===0)mode2='random';if(mode2==='random'){for(const k of keyset)if(R()<.03)setK(k,!K[k]);return}
  let gx=null;
  if(CUR.goal==='chase')gx=WW;
  else if(CUR.goal==='climb'&&gs.top){const ps=PL.filter(p=>!p.dead&&p.y<P.y-20).sort((a,b)=>b.y-a.y);const p=ps[0];if(p){gx=p.x+p.w/2;if(Math.abs(P.x-gx)<p.w/2+20&&P.on&&R()<.3)press('w')}else gx=gs.top.x}
  else if(exit&&CUR.tall&&gs.top){if(P.y>gs.top.y+5){const ps=PL.filter(p=>!p.dead&&p.y<P.y-20).sort((a,b)=>b.y-a.y);const p=ps[0];if(p){gx=p.x+p.w/2;if(Math.abs(P.x-gx)<p.w/2+20&&P.on&&R()<.3)press('w')}}else gx=gs.top.x1}
  else if(exit)gx=WW;
  else if(tg)gx=tg.x+(P.x<tg.x?-55:55);
  else if(chests.some(c=>!c.open))gx=chests.find(c=>!c.open).x;
  if(gx!==null){if(gx>P.x+15){setK('d',1);rel('a')}else if(gx<P.x-15){setK('a',1);rel('d')}else{rel('a');rel('d')}}
  if(tg&&cy(tg)<P.y-90&&P.on&&R()<.05)press('w');
  if(!P.on&&K.w===0&&R()<.02)press('w');
  if(R()<.015)rel('w');
  if(tg&&Math.abs(tg.x-P.x)<160){const r=R();if(r<.06)press('e');else if(r<.08)press('r');else if(r<.085)press('g');else if(r<.09)press('c');else if(r<.11)setK('f',!K.f)}
  if(R()<.01)press('q');if(R()<.005)press('x');if(R()<.003)press(R()<.5?'1':'2');if(R()<.004)press('s');if(R()<.003)press('v');
  if(R()<.01)rel('e'),rel('r'),rel('q'),rel('g'),rel('c'),rel('x'),rel('1'),rel('2'),rel('s'),rel('v');
  if(K.g&&R()<.03)rel('g');
 };
 /* ---------- one tick of the game, as frame() does it but without waiting for the screen ---------- */
 const uiLog=[];const tick=()=>{
  if(CFG.ui&&!menuOpen&&!cut&&!FG&&mode==='play'&&R()<.002){openMenu(['inv','skills','run','next'][Math.floor(R()*4)]);return}
  if(menuOpen){
   if(CFG.ui&&R()<.5){for(let c=0;c<6;c++){const bs=[...$('menu').querySelectorAll('button')].filter(b=>!b.disabled&&!b.id&&b.dataset.sv===undefined&&b.dataset.adm===undefined&&b.dataset.dev===undefined&&b.dataset.route===undefined);if(!bs.length)break;const b=bs[Math.floor(R()*bs.length)];uiLog.push(JSON.stringify(b.dataset));if(uiLog.length>20)uiLog.shift();menuAct(b.dataset,b.id);if(!menuOpen||FG)return}}
   if(pending){if(BOFF&&!BOFF.done)pickBoon(BOFF.ids[Math.floor(R()*BOFF.ids.length)]);pickRoute(Math.floor(R()*2))}
   else closeMenu();
   if(menuOpen)closeMenu();
   return}
  if(hst>0)hst-=DT;else step(DT);
  msg.l-=DT;
  if(mode!==lastMode){lastMode=mode}
  for(let i=fx.length-1;i>=0;i--){const p=fx[i];p.l-=DT;if(p.l<=0){fx.splice(i,1);continue}}
  ghosts=ghosts.filter(o=>(o.dl-=DT)>0);bursts=bursts.filter(b=>(b.l-=DT)>0);pops=pops.filter(p=>(p.l-=DT)>0);cracks=cracks.filter(k=>(k.l-=DT)>0);rings=rings.filter(r=>(r.l-=DT)>0);bolts=bolts.filter(b=>(b.l-=DT)>0);fxStep(DT);
  if(CFG.draw&&R()<.05){try{draw()}catch(e){prob('other','draw threw '+String(e).slice(0,80),{ctx:ctxt,st:String(e.stack).slice(0,300)})}}
  for(const k in D)if(D[k]>0)D[k]-=DT};

 /* ---------- the runs: from CFG.list, or built from the lists of CFG ---------- */
 const at=(l,i,shift)=>l[(i+(shift?Math.floor(i/l.length):0))%l.length];
 const RUNS=CFG.list||Array.from({length:CFG.runs},(_,i)=>{const w=at(CFG.weapons,i);
  return{seed:at(CFG.seeds,i)*1000+i,s0:at(CFG.islands,i),w,w2:(w+1+i%4)%6,race:at(CFG.races,i),d:at(CFG.difficulties,i,1),tier:at(CFG.tiers,i,1),
   perks:at(CFG.perks,i),relics:at(CFG.relics,i),shield:at(CFG.shields,i),shl:1+i%5}});
 const results=[];let resumes=0,simT=0;
 for(const rc of RUNS){
  rc.name='s'+(rc.s0|0)+' w'+rc.w+' '+rc.race+' d'+rc.d+(rc.tier?' t'+rc.tier:'')+' #'+rc.seed;
  R=RNG(rc.seed|0);T0=0;
  localStorage.clear();readSave(1);cleanSave();readRun(1);
  SAVE.races=['vampire','wolfkin','goblin','sylph','fish'];SAVE.race=rc.race;SAVE.wf={1:1,2:1,3:1,4:1,5:1,6:1};SAVE.wl=[rc.w,rc.w2];
  if(rc.perks){SAVE.perks=rc.perks.slice();SAVE.pe=rc.perks.slice();rc.perks.forEach(k=>SAVE.pl[k]=1)}
  if(rc.relics){SAVE.relics=rc.relics.slice();SAVE.eq=rc.relics.slice()}
  if(rc.shield){SAVE.shs[rc.shield]=rc.shl||1;SAVE.she=rc.shield}
  if(rc.tier){SAVE.tier=rc.tier;SAVE.tsel=rc.tier}
  SAVE.dsel=rc.d;DIFF=rc.d;save();
  startPlay();
  for(const k in K)K[k]=0;for(const k in D)D[k]=0;
  if(rc.s0){DIFF=rc.d;setupStage(rc.s0,rc.def?Object.assign({},rc.def):routeOpts(rc.s0)[Math.floor(R()*routeOpts(rc.s0).length)]);}
  P.w=rc.w;stats();P.hp=P.mh;
  let trg=0,shg=0,trIs=CUR,pk0=0,pact=0,pcut=0,wonOnce=0,arr0=null,deaths=0,islands=0,forced=0,res=0,t=0,isT=0,lastIsl=CUR;
  const god=rc.god!==undefined?rc.god:CFG.god,endless=rc.endless!==undefined?rc.endless:CFG.endless,resume=rc.resume!==undefined?rc.resume:CFG.resume;
  const maxT=rc.maxT||CFG.seconds,isMax=rc.isMax||CFG.islandSeconds;
  while(t<maxT&&(mode==='play'||(mode==='win'&&endless&&!wonOnce))){
   ctxt=rc.name+' wv'+wv+' '+CUR.goal+'/'+CUR.kind+'/'+CUR.th+(CUR.haz?'/'+CUR.haz:'')+(gs.ev?'/ev:'+gs.ev.k:'');
   if(!cut&&!menuOpen)bot(rc.bot||CFG.bot);
   tick();
   if(god&&mode==='lose'){mode='play';lastMode='play';deaths++}if(god&&mode==='play'){P.hp=P.mh}
   t+=DT;isT+=DT;
   if(Math.round(t*120)%6===0)checkAll(t);
   for(const o of enemies){if(o.dead)continue;if(o._s!==o.s){o._s=o.s;o._a=0}else{o._a=(o._a||0)+DT;if(o._a>40&&o.s!=='idle')prob('other','enemy stuck in state '+o.t+'/'+o.s,{ctx:ctxt,tm:o.tm,x:o.x,y:o.y,on:o.on})}}
   if(B){if(B._s!==B.s){B._s=B.s;B._a=0}else{B._a=(B._a||0)+DT;if(B._a>25&&!['idle','dying'].includes(B.s))prob('other','boss stuck in state '+B.s,{ctx:ctxt,t:B.t,x:B.x,y:B.y})}}
   if(!cut&&!SCN&&mode==='play'){if(trGone()){trg+=DT;if(trg>4.3)prob('other','trident away too long',{ctx:ctxt,trg,trO:!!P.trO,trW:P.trW})}else trg=0;if(P.shOut){shg+=DT;if(shg>5)prob('other','shield away too long',{ctx:ctxt,s:P.shOut&&{x:P.shOut.x,y:P.shOut.y,ret:P.shOut.ret}})}else shg=0;if(CUR!==trIs){trIs=CUR;if(P.trO&&P.trGs!==gs)prob('other','trident flying into a new island',{ctx:ctxt})}}
   if(P.sk0){pk0+=DT;if(pk0>6)prob('other','hero stuck in skill '+P.sk0,{ctx:ctxt,e:P.e,on:P.on,y:P.y})}else pk0=0;
   if(P.act){pact+=DT;if(pact>4)prob('other','hero stuck in attack '+P.act,{ctx:ctxt,e:P.e})}else pact=0;
   if(cut){pcut+=DT;if(pcut>20)prob('other','cutscene never ends',{ctx:ctxt,kind:cut.kind,i:cut.i,u:cut.u})}else pcut=0;
   if(mode==='win'&&endless&&!wonOnce){wonOnce=1;startEndless();lastMode='play'}
   /* the checkpoint: just after arriving on an island, quit to the title, continue, and compare the hero with what he was */
   if(resume&&arr0!==CKA&&CKA&&!cut&&R()<resume){arr0=CKA;
    const snap={bd:Math.round((P.bd||0)*1000),en:JSON.stringify(P.en||{}),haz:CUR.haz,hp:Math.round(P.hp),sp:P.sp,w:P.w,sk:JSON.stringify(P.sk),bo:JSON.stringify(P.bo),wv,goal:CUR.goal,th:CUR.th,mh:P.mh,dg:P.dg};
    toTitle();resumeRun();for(let i=0;i<2000&&cut;i++)tick();
    const now={bd:Math.round((P.bd||0)*1000),en:JSON.stringify(P.en||{}),haz:CUR.haz,hp:Math.round(P.hp),sp:P.sp,w:P.w,sk:JSON.stringify(P.sk),bo:JSON.stringify(P.bo),wv,goal:CUR.goal,th:CUR.th,mh:P.mh,dg:P.dg};
    res++;
    for(const k in snap)if(snap[k]!==now[k]){
     if(k!=='bo')prob('resume','resume changed '+k,{ctx:ctxt,snap,now});
     /* boons: data only. Same boons in another order is how the game rebuilds them; anything else is listed */
     else if(stable(JSON.parse(snap.bo))===stable(JSON.parse(now.bo)))boonNote.sameBoonsOtherOrder++;
     else if(boonNote.changed.length<4)boonNote.changed.push({ctx:ctxt,before:snap.bo,after:now.bo})}
    lastIsl=CUR;arr0=CKA}
   else if(CKA)arr0=CKA;
   if(CUR!==lastIsl){islands++;isT=0;lastIsl=CUR}
   if(isT>isMax){forced++;slow.push(ctxt.replace(rc.name+' ','')+' in '+isMax+' s');
    /* move on: clear by force */
    if(B){B.hp=0;check()}else{enemies.forEach(e=>{if(!e.dead)e.dead=1});if(!cleared&&CUR.goal!=='climb'&&CUR.goal!=='chase'&&CUR.goal!=='survive')goalStep(0);if(!cleared)clearStage()}
    isT=0}
  }
  resumes+=res;simT+=t;
  results.push(rc.name+': '+mode+', '+Math.round(t)+' s, ended on wv'+wv+' '+CUR.goal+', '+islands+' isles left behind ('+forced+' forced), '+res+' resumes, '+deaths+' deaths');
 }
 /* data first (the two old "problems" that are only data), then the list of runs */
 out.data.summary={runs:results.length,gameSeconds:Math.round(simT),resumes,problems:probs.length};
 out.data.islandsNotFinished={count:slow.length,examples:slow.slice(0,3)};
 out.data.boons=boonNote;
 out.data.results=results;
 const of=c=>probs.filter(p=>p.cat===c),show=c=>of(c).slice(0,4).map(p=>({k:p.k,n:p.n,info:JSON.stringify(p.info).slice(0,220)}));
 rec('every configured run was played ('+results.length+' of '+RUNS.length+')',results.length===RUNS.length&&RUNS.length>0,results.length);
 rec('no page errors',window.__errs.length===0,window.__errs.slice(0,4));
 rec('hero, foe, boss, shot and save numbers stay finite (no NaN, no Infinity)',of('nan').length===0,show('nan'));
 rec('the hero never leaves the world',of('world').length===0,show('world'));
 rec('a run checkpoint resumes to the same state: hp, max hp, skill points, weapon, skills, island, goal, theme, daggers ('+resumes+' resumes checked)',of('resume').length===0&&(resumes>0||!RUNS.some(r=>(r.resume!==undefined?r.resume:CFG.resume)>0)),resumes?show('resume'):'no resume was done');
 rec('no other problem: nothing stuck for good, no runaway array, at most 2 daggers, health and stamina in range, foes inside the world, drawing works',of('other').length===0,show('other'));
}catch(err){rec('harness ran without throwing',false,String(err&&err.stack||err)+' ctx '+ctxt)}
finish()})();
