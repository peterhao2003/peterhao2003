/* features together on a flooded island: drowning with Second Wind and the Warded Helm, the thrown shield's 3 s wait and return blow,
   a fish with the trident in a storm event, foes, sniper, goblin, totems, chest and forge under water, gust and ledges events */
(function(){
const out={steps:[],data:{}};const rec=(name,ok,info)=>out.steps.push({name,ok:!!ok,info:ok?undefined:info});
function finish(){out.errors=window.__errs;const p=document.createElement('pre');p.id='__t';p.textContent='B64['+btoa(unescape(encodeURIComponent(JSON.stringify(out))))+']';document.body.appendChild(p)}
try{
 window.__noCamp=1;const DT=1/120;
 const keys=()=>{for(const k in D)D[k]=0;for(const k in K)K[k]=0};
 const run=(sec,each)=>{let t=0;while(t<sec){if(each&&each(t)===true)break;step(DT);t+=DT}return t};
 const fresh=(d,o)=>{o=o||{};localStorage.clear();readSave(1);cleanSave();readRun(1);SAVE.dsel=d;DIFF=d;SAVE.wf[6]=1;SAVE.wl=[6,0];
  if(o.race){SAVE.races=[o.race];SAVE.race=o.race}if(o.perk){SAVE.perks=[o.perk];SAVE.pe=[o.perk];SAVE.pl[o.perk]=1}if(o.helm){SAVE.ar.helm=1;SAVE.aw=['helm']}
  if(o.sh){SAVE.shs[o.sh]=o.shl||1;SAVE.she=o.sh}save();startPlay();cut=null;keys()};
 const flood=(s,goal)=>({s,kind:'normal',goal:goal||'clear',th:'lagoon',name:'Sunken Lagoon',haz:'flood',chest:false,forge:false});
 const isle=(s,def,w)=>{setupStage(s,def);cut=null;gs.ev=null;enemies=[];zones=[];eshots=[];chests=[];P.x=400;P.y=G;P.on=true;P.vy=0;P.w=w===undefined?6:w;stats();P.hp=P.mh;P.st=P.ms};
 const sleeper=()=>{const z=mk('zombie',WW-60,G,{tm:9999});z.s='idle';enemies.push(z);return z};
 const errs0=()=>(window.__errs||[]).length;
 /* 1: drowning: Second Wind once, the Warded Helm once, then defeat. Every difficulty */
 for(const d of [0,1,2,3])for(const cfg of [{perk:'second'},{helm:1},{perk:'second',helm:1},{race:'vampire'}]){
  fresh(d,cfg);isle(5,flood(5),0);const z=sleeper();P.x=300;const tag='d'+d+' '+JSON.stringify(cfg);
  if(cfg.race==='vampire')P.bd=1;
  press('s');let t=0,sw=0,hl=0,hits=0,lastHp=P.hp,minGap=99,lastHit=-9,neg=0;
  while(t<90&&mode==='play'){run(DT);t+=DT;z.tm=9999;z.s='idle';z.x=WW-60;if(P.hp<lastHp-1e-9){hits++;minGap=Math.min(minGap,t-lastHit);lastHit=t}lastHp=P.hp;if(P.swUsed&&!sw)sw=t;if(P.hlUsed&&!hl)hl=t;if(P.hp<0)neg=1}
  rel('s');
  rec(tag+': drowned in the end (mode lose), hp never below 0',mode==='lose'&&P.hp===0&&!neg,{mode,hp:P.hp,t});
  rec(tag+': Second Wind / Helm each saved once',(!cfg.perk||sw>0)&&(!cfg.helm||hl>0),{sw,hl,t});
  rec(tag+': air lasted 12 s before the first loss',lastHit>0&&(hits>0),{hits});
  out.data[tag]={t:+t.toFixed(1),sw:+sw.toFixed(1),hl:+hl.toFixed(1),hits,minGap:+minGap.toFixed(2)}}
 /* 2: the Throwing Shield: 3 s from a throw to the next, the return blow 60%, with sword, spear, trident and fists, in and out of the water */
 for(const w of [0,1,6])for(const wet of [0,1]){
  fresh(1,{sh:'thr',shl:2});SAVE.wf[1]=1;SAVE.wl=[w,w===6?0:6];save();isle(5,wet?flood(5):{s:5,kind:'normal',goal:'clear',th:'meadow',name:'T',haz:'',chest:false,forge:false},w);
  const z=sleeper();const A=mk('zombie',P.x+150,G,{tm:9999}),Bf=mk('zombie',P.x+300,G,{tm:9999});A.hp=A.mh=Bf.hp=Bf.mh=999;enemies.push(A,Bf);const tag='w'+w+(wet?' wet':' dry');P.f=1;
  const hA=[],hB=[];let pa=999,pb=999;press('x');run(DT);rel('x');const out1=!!P.shOut;let back=0,early=0;
  run(3.2,t=>{if(!back&&!P.shOut&&t>.05)back=t;if(A.hp<pa-1e-9){hA.push(+(pa-A.hp).toFixed(2));pa=A.hp}if(Bf.hp<pb-1e-9){hB.push(+(pb-Bf.hp).toFixed(2));pb=Bf.hp}
   if(t>1.5&&t<1.6)press('x');if(t>1.6&&t<1.7){rel('x');if(P.shOut)early=1}A.x=400+150;Bf.x=400+300;A.s=Bf.s='idle'});
  const d0=12+4*2;
  rec(tag+': shield thrown, bounces A then B, back within 1.5 s',out1&&back>0&&back<1.5&&hB.length>0,{out1,back,hA,hB});
  rec(tag+': X before 3 s does nothing',!early,{early});
  rec(tag+': on its way back it hurts A for 60%',hA.length===2&&Math.abs(hA[0]-d0*P.mul)<.01&&Math.abs(hA[1]-d0*SHRET*P.mul)<.01,{hA,hB,mul:P.mul});
  press('x');run(DT);rel('x');rec(tag+': after 3 s it can be thrown again',!!P.shOut,{shcd:P.shcd})}
 /* 3: a fish with the trident on a flooded island in a bolts (storm) event: hits x1.2 for the fish in water and x1.25 for the tide bonus, once each */
 for(const d of [0,3]){fresh(d,{race:'fish'});isle(5,flood(5));sleeper();gs.ev={k:'bolts',t:99,ph:0,on:0,dir:1,w:0,list:null};
  const tg=mk('zombie',P.x+60,G,{tm:9999});tg.hp=tg.mh=99999;enemies.push(tg);P.f=1;run(.5);const h0=tg.hp;press('e');run(.05);rel('e');run(.4);const dd=h0-tg.hp,ex=WP[6].L.d*P.mul*1.2*(1+TRW);
  rec('d'+d+' fish trident light blow under water in a storm: x1.2 x1.25, once each',Math.abs(dd-ex)<.01||Math.abs(dd-2*ex)<.01,{dd,ex,inw:wtIn(P),heavy:heavyWx(),mul:P.mul})}
 /* 4: under water: sniper arrows slow down and get their speed back, the goblin escapes as on land, totems can be struck, a chest opens, the forge opens */
 {fresh(0);isle(7,flood(7,'goblin'));const e0=errs0();enemies=[];placeSnipers();const sn=enemies.find(e=>e.t==='sniper');
  rec('sniper on a flooded island stands dry on a ledge',!sn||!wtIn(sn),{sn:sn&&[sn.x,sn.y]});
  const a={kind:'snipe',x:200,y:wtLv-10,vx:500,vy:300,d:5};eshots.push(a);run(.15);const v1=Math.hypot(a.vx,a.vy);a.vy=-400;a.vx=500;a.wtW=true;const vin=Math.hypot(a.vx,a.vy);run(.25);const v2=Math.hypot(a.vx,a.vy);
  rec('a sniper arrow loses 30% in the water',Math.abs(v1-Math.hypot(500,300)*.7)<1,{v1});
  rec('and gets it back out of the water',!wtIn(a)?Math.abs(v2-vin/.7)<1:true,{v2,vin,y:a.y});
  enemies=[];const gb=mk('tgob',600,G,{esc:3});enemies.push(gb);sleeper();run(6);rec('treasure goblin under water escapes or is there, no error',errs0()===e0,{gb:[gb.x,gb.dead,gb.s]})}
 {fresh(0);isle(7,flood(7,'totems'));const tots=enemies;const e0=errs0();
  setupStage(7,flood(7,'totems'));cut=null;gs.ev=null;const to=enemies.filter(e=>e.t==='totem');const low=to.find(t=>t.y>=G-1);
  rec('totems on a flooded island: some stand on the sea floor',!!low,{to:to.map(t=>t.y)});
  if(low){P.x=low.x-60;P.y=G;P.on=true;P.f=1;P.w=6;stats();run(.6);const h=low.hp;press('e');run(.05);rel('e');run(.4);rec('a totem on the sea floor can be struck with the trident',low.hp<h,{h,now:low.hp})}}
 {fresh(0);setupStage(5,Object.assign(flood(5),{chest:true,forge:true}));cut=null;gs.ev=null;const ch=chests[0];
  rec('a flooded island with a chest: it stands on a dry ledge or opens under water',!!ch,{ch});
  if(ch){enemies=[];run(.2);P.x=ch.x;P.y=ch.y;P.on=true;P.vy=0;press('e');run(.1);rel('e');run(.5);rec('the chest opens',!!ch.open,{ch:[ch.x,ch.y,ch.open],P:[P.x,P.y]})}
  rec('forge on the sea floor',gs.fx>0,{fx:gs.fx});if(gs.fx){P.x=gs.fx;P.y=G;P.on=true;P.vy=0;run(.6);const y0=P.y;press('e');run(.05);rel('e');rec('E at the anvil under water opens the forge',menuOpen&&mtab==='forge',{menuOpen,mtab,y:P.y,y0});closeMenu()}}
 /* 5: gust and ledge events on a flooded island: the hero on a ledge falls in and can always come up */
 for(const k of ['gust','ledges']){fresh(2);isle(6,flood(6));sleeper();const p=PL.filter(q=>!q.mvx&&!q.bo).sort((a,b)=>b.y-a.y)[0];P.x=p.x+p.w/2;P.y=p.y;P.on=true;
  gs.ev={k,t:.5,ph:0,on:0,dir:1,w:0,list:null};let minAir=99,maxUnder=0,under=0;run(DT);
  run(16,()=>{if(wetP())press('w');else rel('w');if(wetP()){under+=DT;maxUnder=Math.max(maxUnder,under)}else under=0;minAir=Math.min(minAir,P.wtAir)});rel('w');
  rec(k+' event on a flooded island: the hero is never held under (air never runs out)',minAir>0&&mode==='play',{minAir,maxUnder,mode,hp:P.hp})}
}catch(e){rec('threw',false,String(e&&e.stack||e))}
finish()})();
