/* Storm's Rage, step 6 of its build (the owner's secret thunder axe): how it is found, and its black card. The owner: unlock every other weapon,
   then be "hit by storm weather lightning 10 times in one level"; before it is yours its card is "pure black, no description, obtain: unknown".
   Checked with the game's own lightning: the weather's real strikes (hazStep) on a storm island whose goal check is switched off (a cleared island
   has no lightning, and an island with no foes would be cleared at once), the "lightning strikes four spots" event, and single strikes made through
   the game's own zone code on an island with no weather. Switched on with window.__srOn=1; where it checks the switch off it sets SR_ON (the players'
   switch) to 0 as well, and puts both back at the end.
   Also measures, for the owner, how long ten strikes take for a hero who stands still in the storm and what they cost (out.data.trials, .hold) */
(function(){const out={steps:[],data:{}};const rec=(n,ok,info)=>out.steps.push({name:n,ok:!!ok,info:ok?undefined:info});
function finish(){out.errors=window.__errs;const p=document.createElement('pre');p.id='__t';p.textContent='B64['+btoa(unescape(encodeURIComponent(JSON.stringify(out))))+']';document.body.appendChild(p)}
const GS0=goalStep,SR0=SR_ON;
try{window.__noCamp=1;window.__noFast=1;window.requestAnimationFrame=()=>0;window.__srOn=1;const DT=1/60;
 const keys=()=>{for(const k in D)D[k]=0;for(const k in K)K[k]=0};
 const ALL={1:1,2:1,3:1,4:1,5:1,6:1},BL=AUC[7][1];
 /* a new save with these weapons and this carried list, saved and read back as a player's would be, then a new run */
 const fresh=(wf,wl)=>{localStorage.clear();readSave(1);cleanSave();SAVE.oq|=4;SAVE.wf=Object.assign({},wf);SAVE.wl=(wl||[0]).slice();save();readSave(1);cleanSave();readRun(1);save();startPlay();cut=null;enemies=[];keys()};
 /* island s: a storm island with its weather (lightning) by default, else a meadow with none; no foes, chest or event; its goal check off;
    the hero in the middle at full health */
 const isle=(s,th)=>{th=th||'storm';goalStep=()=>{};keys();setupStage(s,{s,kind:'normal',goal:'clear',th,name:'Test',haz:th==='storm'?'lightning':'',chest:false,forge:false});
  cut=null;gs.ev=null;enemies=[];zones=[];eshots=[];chests=[];P.x=WW/2;P.y=G;P.on=true;P.vy=0;P.hp=P.mh;P.st=P.ms;P.hurt=0};
 /* the game runs until n strikes are counted, the axe is given, the hero falls or sec seconds pass; top: health back to full every step */
 const until=(n,sec,top)=>{let t=0;while(t<sec&&(gs.srz|0)<n&&!forged(7)&&mode==='play'){if(top)P.hp=P.mh;P.x=WW/2;keys();step(DT);t+=DT}return t};
 /* one strike where the hero stands, through the game's own zone code, with the hero's health set to hp first (full by default);
    gives the blue sparks on screen in the step it struck */
 const strike=hp=>{P.hp=hp===undefined?P.mh:hp;P.hurt=0;zones.push({bolt:1,x:P.x,r:44,t:.05,m:1.05,d:12/DIFM[DIFF]});let t=0,b=-1;
  while(t<1.2){step(DT);t+=DT;if(b<0&&zones.some(z=>z.done))b=fx.filter(p=>p.c===BL).length;if(!zones.length)break}P.hurt=0;return b};
 const said=fn=>{const l=[],f=g.fillText;g.fillText=function(t){l.push(String(t));return f.apply(this,arguments)};try{fn()}finally{g.fillText=f}return l};
 const seen=()=>{const c=document.body.cloneNode(true);c.querySelectorAll('script').forEach(e=>e.remove());return c.innerHTML};
 const NAME=/Storm(?:'|&#39;|&#x27;|’)s Rage|Thunderbolt|Thunderfall/;
 const owned=h=>{const m=h.match(/(\d+) of (\d+) · \d of 2 equipped/);return m?[+m[1],+m[2]]:null};
 const lum=c=>{const v=(c.match(/[\d.]+/g)||[]).slice(0,3).map(x=>{x=+x/255;return x<=.03928?x/12.92:Math.pow((x+.055)/1.055,2.4)});return .2126*v[0]+.7152*v[1]+.0722*v[2]};
 const ratio=(a,b)=>{const x=lum(a),y=lum(b);return(Math.max(x,y)+.05)/(Math.min(x,y)+.05)};

 /* 1-3. the weather's real strikes */
 fresh(ALL,[1,0]);isle(5);
 rec('1 the test island is a storm island (weather lightning, not cleared); the axe is not yours, every other weapon is',
  CUR.haz==='lightning'&&!cleared&&!forged(7)&&[0,1,2,3,4,5,6].every(forged),{haz:CUR.haz,cleared,wf:SAVE.wf});
 const ta=until(9,500,1),z9=gs.srz|0;
 rec('2 nine strikes of the storm are counted and give nothing yet',z9===9&&!forged(7)&&!SAVE.wf[7]&&!newSR,{z9,ta,wf:SAVE.wf});
 const tb=until(10,300,1);
 const gave={own:forged(7),wf:SAVE.wf[7],newSR,msg:msg.t,blue:bolts.some(b=>b.ft),z:gs.srz};
 readSave(1);cleanSave();gave.kept=SAVE.wf[7];
 rec('3 the tenth gives it: yours, saved at once (read back from storage), a blue bolt on the hero, a banner that names it, newSR for the end screens',
  gave.own&&gave.wf===1&&gave.kept===1&&gave.newSR===1&&/^The storm chose you! Storm's Rage is yours/.test(gave.msg)&&gave.blue&&gave.z===10,gave);
 out.data.first={t:+(ta+tb).toFixed(1)};

 /* 4. for the owner: a hero who stands still in the storm, health topped up (time and damage for ten strikes), then with nothing but the
    game's own healing (1 a second after 2.5 s unhurt) */
 const trials=[];for(let i=0;i<6;i++){fresh(ALL,[1,0]);isle(5);const t=until(10,500,1);trials.push({t:+t.toFixed(1),dmg:Math.round(SS.taken),got:forged(7),mh:P.mh})}
 const hold=[];for(let i=0;i<6;i++){fresh(ALL,[1,0]);isle(5);let lo=P.hp;const z0=()=>gs.srz|0;let t=0;
  while(t<500&&!forged(7)&&mode==='play'){P.x=WW/2;keys();step(DT);t+=DT;lo=Math.min(lo,P.hp)}hold.push({t:+t.toFixed(1),z:z0(),got:forged(7),fell:mode!=='play',low:Math.round(lo),mh:P.mh})}
 out.data.trials=trials;out.data.hold=hold;
 rec('4 standing still in the storm, ten strikes always come (6 runs, health topped up), each of them 12 damage at Peril 0',
  trials.every(r=>r.got&&r.t<500&&r.dmg===120),trials);

 /* 5. only a strike that hurts counts */
 fresh(ALL,[1,0]);isle(5,'meadow');gs.qfArr=SS.time+99;const h5=P.mh;const b5=[strike(),strike(),strike()];
 const r5={z:gs.srz|0,hp:P.hp,h5,b5,haz:CUR.haz};gs.qfArr=0;const b5b=strike();r5.z2=gs.srz;r5.b5b=b5b;
 rec('5 strikes the hero is safe from (just arrived) count nothing; then one that hurts counts, with its blue sparks',
  r5.z===0&&r5.hp===h5&&b5.every(b=>b===0)&&r5.z2===1&&b5b>=5&&r5.haz==='',r5);

 /* 6. the count is per island */
 fresh(ALL,[1,0]);isle(5,'meadow');for(let i=0;i<9;i++)strike();const a9=gs.srz;isle(6,'meadow');const a0=gs.srz|0;strike();const a1=gs.srz,g1=forged(7);
 for(let i=0;i<9;i++)strike();
 rec('6 the ten must fall on one island: 9 here, then a new island starts again from 0, and it takes 10 there',a9===9&&a0===0&&a1===1&&!g1&&forged(7)&&gs.srz===10,{a9,a0,a1,g1,z:gs.srz});

 /* 7. every other weapon first */
 const miss=[];for(const w of [1,2,3,4,5,6]){const wf=Object.assign({},ALL);delete wf[w];fresh(wf,[0]);isle(5,'meadow');for(let i=0;i<12;i++)strike();miss.push({w,z:gs.srz|0,got:forged(7),wf7:SAVE.wf[7]})}
 rec('7 without any one of the other weapons (1 to 6, each left out in turn) twelve strikes count nothing and give nothing',miss.every(m=>m.z===0&&!m.got&&!m.wf7),miss);

 /* 8. switched off, and already yours */
 window.__srOn=0;SR_ON=0;fresh(ALL,[0]);isle(5,'meadow');const b8=[];for(let i=0;i<12;i++)b8.push(strike());const r8={z:gs.srz|0,wf:SAVE.wf[7],newSR,b8};window.__srOn=1;SR_ON=SR0;
 rec('8 switched off (SR_ON=0): twelve strikes count nothing, give nothing, and leave no blue sparks',r8.z===0&&!r8.wf&&!r8.newSR&&b8.every(b=>b===0),r8);
 fresh(Object.assign({7:1},ALL),[7,0]);isle(5,'meadow');for(let i=0;i<12;i++)strike();
 rec('9 already yours: strikes count nothing and say nothing',(gs.srz|0)===0&&!newSR&&!/Storm's Rage/.test(msg.t||''),{z:gs.srz,newSR,msg:msg.t});

 /* 10. the event's strikes are the storm's too */
 fresh(ALL,[0]);isle(5,'meadow');gs.ev={k:'bolts',t:.5,ph:0,on:0,dir:1,w:0,list:null};let t10=0;
 while(t10<3&&!(gs.srz>0)){P.hp=P.mh;P.x=WW/2;keys();step(DT);t10+=DT}
 rec('10 the "lightning strikes four spots" event is the storm\'s lightning too: its strike on the hero counts',gs.srz===1,{z:gs.srz,t:t10});

 /* 11. a tenth strike that kills */
 fresh(ALL,[0]);isle(5,'meadow');for(let i=0;i<9;i++)strike();strike(1);
 const r11={mode,own:forged(7),newSR,hp:P.hp};r11.lines=said(()=>draw()).filter(l=>/Storm/.test(l));readSave(1);cleanSave();r11.kept=SAVE.wf[7];
 rec('11 a tenth strike that kills still gives it for good, and the Defeated screen says so',r11.mode==='lose'&&r11.own&&r11.newSR===1&&r11.kept===1&&
  r11.lines.some(l=>/^Storm's Rage is yours forever/.test(l)),r11);

 /* 12. the Victory screen */
 fresh(ALL,[0]);newSR=1;if(!castleCv){setupStage(NS,routeOpts(NS)[0]);cut=null}mode='win';fade=0;g.setTransform(S,0,0,S,0,0);
 const w12=said(()=>drawWin()).filter(l=>/[Ss]torm/.test(l));mode='play';newSR=0;const n12=(()=>{mode='win';const l=said(()=>drawWin()).filter(l=>/[Ss]torm/.test(l));mode='play';return l})();
 rec('12 the Victory screen says it was found on this run, and says nothing of it on a run without it',w12.includes('The storm chose you')&&w12.includes("Storm's Rage")&&n12.length===0,{w12,n12});

 /* 13-15. the camp */
 fresh(ALL,[0]);setupStage(5);cut=null;enemies=[];clearStage();openMenu('inv');
 const look=()=>{const c=[...document.querySelectorAll('.card.srk')],e=c[0];if(!e)return{n:0};const cs=getComputedStyle(e),ic=e.querySelector('.ic'),b=e.querySelector('b'),sm=e.querySelector('small'),tg=e.querySelector('.tg');
  return{n:c.length,bg:cs.backgroundColor,bd:cs.borderTopColor,op:cs.opacity,lk:e.classList.contains('lk'),ic:ic&&getComputedStyle(ic).backgroundColor,title:b&&b.textContent,small:sm&&sm.textContent,tag:tg&&tg.textContent,
   cr:[b,sm,tg].map(x=>x?+ratio(getComputedStyle(x).color,'rgb(0,0,0)').toFixed(2):0),name:NAME.test(e.innerHTML),img:!!e.querySelector('img'),det:!!e.querySelector('details')}};
 const L={};for(const hud of ['simple','full']){SG.pref.hud=hud;mtab='inv';render();L[hud]=look();L[hud].own=owned(seen())}delete SG.pref.hud;out.data.card=L;
 for(const hud of ['simple','full']){const c=L[hud];
  rec('13 '+hud+': one black card for it in the camp: pure black (card, edge and icon box), not dimmed, "???", no description, "Obtain: unknown", not its name, 8 weapons counted',
   c.n===1&&c.bg==='rgb(0, 0, 0)'&&c.bd==='rgb(0, 0, 0)'&&c.ic==='rgb(0, 0, 0)'&&c.op==='1'&&!c.lk&&c.title==='???'&&c.small==='Obtain: unknown'&&!c.name&&!c.img&&!c.det&&
   !!c.own&&c.own[1]===8,c);
  rec('14 '+hud+': its words are readable on the black (contrast at least 4.5 to 1)',c.cr&&c.cr.every(x=>x>=4.5),c.cr)}
 SAVE.wf[7]=1;save();mtab='inv';render();const h15=seen(),o15=owned(h15);
 rec('15 once it is yours the black card is gone and its own card shows, named, with 8 of 8 weapons owned',!document.querySelector('.card.srk')&&NAME.test(h15)&&!!o15&&o15[0]===8&&o15[1]===8,{o15});
 closeMenu();

 rec('no error',!window.__errs||!window.__errs.length,window.__errs);
}catch(e){rec('no error',0,String(e&&e.stack||e))}finally{goalStep=GS0;window.__srOn=0;SR_ON=SR0}finish()})();
