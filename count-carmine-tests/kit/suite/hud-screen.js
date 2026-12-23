/* the Simple / Full detail screen */
(function(){const out={steps:[],data:{}};const rec=(n,ok,info)=>out.steps.push({name:n,ok:!!ok,info:ok?undefined:info});
function finish(){out.errors=window.__errs;const p=document.createElement('pre');p.id='__t';p.textContent='B64['+btoa(unescape(encodeURIComponent(JSON.stringify(out))))+']';document.body.appendChild(p)}
try{window.__noCamp=1;window.__oqOn=1;
 const fresh=(pre)=>{const st=localStorage.getItem('cc_set1');localStorage.clear();if(st)localStorage.setItem('cc_set1',st);readSave(1);cleanSave();readRun(1);SAVE.dsel=2;DIFF=2;if(pre)pre();cleanSave();save();startPlay();cut=null};
 const def=o=>Object.assign({s:5,kind:'normal',goal:'clear',th:'meadow',name:'Test',haz:'',chest:false,forge:false},o||{});
 const isle=(o,pre)=>{fresh(pre);setupStage(5,def(o));cut=null;gs.ev=null;enemies=[mk('zombie',P.x+300,G,{tm:99})];P.on=true};
 /* what hud(k) writes and which icons it draws */
 const look=k=>{const tx=[],ic=[],f=g.fillText,i0=window.hdIcon;let bd=0,bq=0;const b0=window.bdHud,q0=window.bqHud;
  g.fillText=function(t){tx.push(String(t));return f.apply(this,arguments)};window.hdIcon=function(x,y,v,c,gl){ic.push({x,y,v,c,gl});return i0.apply(this,arguments)};
  window.bdHud=function(){bd++;return b0.apply(this,arguments)};window.bqHud=function(){bq++;return q0.apply(this,arguments)};
  try{hud(k)}finally{g.fillText=f;window.hdIcon=i0;window.bdHud=b0;window.bqHud=q0}return{tx,ic,bd,bq,all:tx.join(' | ')}};
 const set=m=>{sgSet('hud',m);hudT=-1};
 /* 1. the setting */
 rec('nothing stored at first, and the default is simple',localStorage.getItem('cc_set1')===null&&hdOn()===true&&sgGet('hud','simple')==='simple',{});
 isle();
 const row=SGROWS.find(r=>r.label==='Screen');rec('a Screen row in SGROWS with Simple and Full detail',!!row&&row.kind==='choice'&&row.opts.map(o=>o[1]).join('/')==='Simple/Full detail'&&row.get()==='simple',{});
 openMenu('sound');const bts=[...document.querySelectorAll('#sg-game button')].filter(b=>/Simple|Full detail/.test(b.textContent));
 rec('the Settings tab shows the two choices, Simple chosen',bts.length===2&&bts[0].className.includes('on')&&!bts[1].className.includes('on'),{n:bts.length});
 bts[1].click();const st=JSON.parse(localStorage.getItem('cc_set1')||'{}');
 rec('a click on Full detail switches and is kept on this device',hdOn()===false&&st.prefs&&st.prefs.hud==='full',{st});
 rec('the choice is not a save field',!('hud' in SAVE)&&!JSON.stringify(SAVE).includes('"hud"'),{});
 sgLoad();rec('it survives a reload of the settings',hdOn()===false,{});
 [...document.querySelectorAll('#sg-game button')].filter(b=>/^Simple$/.test(b.textContent))[0].click();rec('and back to Simple',hdOn()===true,{});closeMenu();
 row.set('garbage');rec('an unknown value means Simple',hdOn()===true&&sgGet('hud')==='simple',{});
 /* 2. top left */
 set('full');let F=look(0);set('simple');SG.fine=true;let S=look(0);
 rec('full detail: the labels with their keys',['Health','Stamina','Knife (Q)','Dash (C)','Air smash (R)'].every(t=>F.tx.includes(t))&&F.tx.some(t=>/SP \d/.test(t))&&F.ic.length===0,{tx:F.tx});
 rec('simple: no words but the key under each of its four icons (with a mouse)',S.tx.join()===['g','c','r','q'].map(a=>SG.tiny[a]).join()&&S.ic.map(i=>i.gl).join()==='sk,da,air,th',{tx:S.tx,ic:S.ic});
  {SG.fine=false;const T=look(0);SG.fine=true;rec('simple on a touch screen: no words at all',T.tx.length===0&&T.ic.length===4,{tx:T.tx})}
 rec('simple: every icon is ready (1) on arrival',S.ic.every(i=>i.v===1),{ic:S.ic});
 rec('one colour per meaning',S.ic[0].c===HDC.sk&&S.ic[1].c===HDC.da&&S.ic[2].c===HDC.air&&S.ic[3].c===HDC.th&&new Set(S.ic.map(i=>i.c)).size===4,{});
 P.dcd=P.dcdM;P.acd=ACD/2;P.cds[P.w]=WP[P.w].cd*P.cdm;P.ktk=(P.ktkM||P.kd+4)/4;S=look(0);
 rec('an icon empties when used and fills as it recharges',S.ic[1].v===0&&Math.abs(S.ic[2].v-.5)<1e-9&&S.ic[0].v<.01&&Math.abs(S.ic[3].v-.75)<.01,{ic:S.ic});
 rec('icons, their ready rings and their keys stay inside the cached picture',S.ic.every(i=>i.x-HDIR-9>=0&&i.x+HDIR+9<=HUDP[0][2]&&i.y+HDIR+16<=HUDP[0][3]),{});
 /* colours of the bars are the same in both modes */
 {const hb=m=>{set(m);const L=[],h0=window.hbar;window.hbar=function(x,y,w,h,v,c0,c1){L.push([c0,c1,v]);return h0.apply(this,arguments)};try{hud(0)}finally{window.hbar=h0}return L};
  P.hp=P.mh*.5;P.st=P.ms*.5;const a=hb('full'),b=hb('simple');rec('health and stamina have the same colours and values in both modes',JSON.stringify(a.slice(0,2))===JSON.stringify(b.slice(0,2))&&b.length===2&&b[0][0]===HDC.hp[0]&&b[1][1]===HDC.st[1]&&b[0][2]===.5,{a:a.slice(0,2),b})}
 /* the thrown shield */
 isle({},()=>{SAVE.shs.thr=1;SAVE.she='thr'});stats();set('simple');S=look(0);set('full');F=look(0);
 rec('with a Throwing Shield: a fifth icon, and the Shield row in full',S.ic.map(i=>i.gl).join()==='sk,da,air,th,sh'&&S.ic[4].c===HDC.sh&&new Set(S.ic.map(i=>i.c)).size===5&&F.tx.includes('Shield (X)'),{ic:S.ic.map(i=>i.gl),tx:F.tx});
 P.shcd=SHCD;set('simple');S=look(0);rec('the shield icon is empty right after a throw',S.ic[4].v===0,{});
 /* both screens count from the throw, also while the shield flies */
 {P.shcd=0;P.cds[P.w]=0;throwShield();const thrown=!!P.shOut;P.shcd=SHCD*.5;set('simple');S=look(0);set('full');F=look(0);
  rec('in flight both screens count from the throw: the icon half back, the seconds after the Shield bar',thrown&&Math.abs(S.ic[4].v-.5)<1e-9&&F.tx.includes('Shield (X)')&&F.tx.includes(Math.ceil(SHCD*.5)+'s'),{thrown,v:S.ic[4].v,tx:F.tx});
  P.shOut=null;P.shcd=0}
 /* vampire and bow */
 isle({},()=>{SAVE.races=['vampire'];SAVE.race='vampire'});set('simple');S=look(0);rec('a vampire keeps the blood bar in simple',P.vamp&&S.bd===1,{bd:S.bd});
 isle({},()=>{SAVE.wf[3]=1;SAVE.wl=[3,0]});P.w=3;stats();set('simple');S=look(2);set('full');F=look(2);rec('the bow keeps its quiver pips in both modes',S.bq===1&&F.bq===1,{});
 /* 3. top right */
 isle({kind:'elite',haz:'lightning'});set('full');F=look(1);set('simple');S=look(1);
 rec('full: island of, name, goal and the line with the kind, the danger and the mode',F.tx.length===3&&/^Island 6 of \d+  ·  Test$/.test(F.tx[0])&&F.tx[1]===goalLine()&&/Elite island/.test(F.tx[2])&&/Watch out: lightning/.test(F.tx[2])&&/Hard mode/.test(F.tx[2]),{tx:F.tx});
 rec('simple: the island number and the goal line only',S.tx.length===2&&S.tx[0]==='Island 6'&&S.tx[1]===goalLine(),{tx:S.tx});
 /* boss and mini boss */
 fresh();setupStage(NS,routeOpts(NS)[0]);cut=null;set('full');F=look(1);set('simple');S=look(1);
 rec('the Count: bar and name in both, the phase name only in full',F.tx.join()==='Count Carmine, the Velvet Vampire,The Duel'&&S.tx.join()==='Count Carmine, the Velvet Vampire',{F:F.tx,S:S.tx});
 fresh();setupStage(+Object.keys(MINI).find(k=>MINI[k]==='warlord'));cut=null;set('full');F=look(1);set('simple');S=look(1);
 rec('a mini boss: "Phase 1 of n" only in full',F.tx.length===2&&/^Phase 1 of \d$/.test(F.tx[1])&&S.tx.length===1&&S.tx[0]===F.tx[0],{F:F.tx,S:S.tx});
 /* 4. weapon bar */
 isle({forge:true},()=>{SAVE.mat.iron=7;SAVE.mat.wood=4});P.en=P.en||{};P.en[0]=2;set('full');F=look(2);set('simple');S=look(2);
 rec('full: +20% and Iron/Wood',F.tx.includes('+20%')&&F.tx.includes('Iron 7')&&F.tx.includes('Wood 4'),{tx:F.tx});
 rec('simple with foes left: the slot number and the enhance percent, no Iron/Wood',S.tx.join()==='1,+20%',{tx:S.tx});
 {const e0=P.en;P.en={};const r=['full','simple'].map(m=>{set(m);return look(2).tx.some(q=>/%/.test(q))});P.en=e0;set('simple');rec('a weapon not enhanced shows no percent on either screen',!r[0]&&!r[1],{r})}
 enemies=[];cleared=true;S=look(2);rec('simple, forge island cleared: Iron and Wood show, and +20% stays',S.tx.includes('Iron 7')&&S.tx.includes('Wood 4')&&S.tx.includes('+20%'),{tx:S.tx});
 isle();enemies=[];cleared=true;S=look(2);rec('simple, cleared island without a forge: no Iron/Wood',S.tx.join()==='1',{tx:S.tx});
 isle({},()=>{SAVE.wf[1]=1;SAVE.wl=[0,1]});P.en={0:1,1:4};S=look(2);rec('two carried weapons: each slot shows its own percent',S.tx.join()==='1,+10%,2,+40%',{tx:S.tx});
 fresh(()=>{SAVE.mat.iron=7;SAVE.mat.wood=4});{let dR=null;for(let i=2;i<=NS&&!dR;i++){const o=routeOpts(i);for(const d of o)if(d.goal==='rest'||d.kind==='rest')dR=[i,d]}
  /* routeOpts keeps its answer per island, so one look is all a run gives; about 1 run in 6 has no rest stop on the way, then one is made as mkDef makes it */
  if(!dR)dR=[5,{s:5,kind:'rest',goal:'rest',th:'meadow',name:'Rest',haz:'',tall:false,forge:true,chest:false}];{setupStage(dR[0],dR[1]);cut=null;for(let i=0;i<60;i++)step(1/120);set('simple');S=look(2);rec('simple, at a rest stop (its forge is usable): Iron and Wood show',!!CUR.forge&&cleared&&S.tx.includes('Iron 7')&&S.tx.includes('Wood 4'),{tx:S.tx,forge:CUR.forge,cleared,goal:CUR.goal})}}
 /* 5. frames per second, banner, save notice */
 set('simple');hudLayer();const o3=hudOn[3];set('full');hudLayer();rec('fps picture only in full',!o3&&!!hudOn[3],{o3});
 set('simple');say('Hello there');const B4=look(4);svT=1;const B5=look(5);rec('the banner and Game saved stay in simple',B4.tx.includes('Hello there')&&B5.tx.includes('Game saved'),{B4:B4.tx});
 /* 6. the ocean: no air attack in either mode, the ocean box stays */
 fresh(()=>{SAVE.shs.thr=1;SAVE.she='thr'});setupStage(OQ_AT-1,oqDef(1));cut=null;P.on=true;stats();
 set('full');F=look(0);const F1=look(1);set('simple');S=look(0);const S1=look(1);
 rec('ocean, full: no air row, the shield row moves up',oqIn()&&!F.tx.some(t=>/smash|Sky shot/.test(t))&&F.tx.includes('Shield (X)')&&F.tx.includes('Dash (C)'),{tx:F.tx});
 rec('ocean, simple: no air icon',S.ic.map(i=>i.gl).join()==='sk,da,th,sh',{ic:S.ic.map(i=>i.gl)});
 rec('the ocean box is the same in both modes',F1.tx.length>1&&JSON.stringify(F1.tx)===JSON.stringify(S1.tx),{F1:F1.tx,S1:S1.tx});
 /* 7. the player's own keys */
 isle();sgBind('q',0,'p');sgBind('c',0,'mouse2');set('full');F=look(0);
 rec('full detail names the player\'s own keys',F.tx.includes('Knife (P)')&&F.tx.includes('Dash (RMB)'),{tx:F.tx});sgReset();
 /* 8. weapons whose throw is not a knife */
 isle({},()=>{SAVE.wf[4]=1;SAVE.wf[6]=1;SAVE.wl=[4,6]});P.w=4;stats();set('simple');P.dg=1;S=look(0);const dv=S.ic.find(i=>i.gl==='th').v;P.w=6;P.trQ=TRQ;S=look(0);
 rec('the throw icon follows daggers in hand and the trident\'s wait',dv===.5&&S.ic.find(i=>i.gl==='th').v===0,{dv});
 /* 9. the real frame loop draws both modes without an error */
 isle();window.requestAnimationFrame=()=>0;let ts=1e6;for(const m of ['simple','full'])for(let i=0;i<30;i++){if(i===0)set(m);ts+=1000/60;frame(ts)}rec('frames run in both modes',mode==='play',{});
 rec('an unknown sound name is silent and harmless',(()=>{try{sfx('hd_details');sfx('hd_less');return true}catch(e){return false}})(),{});
}catch(e){rec('threw',false,String(e.stack||e))}finish()})();
