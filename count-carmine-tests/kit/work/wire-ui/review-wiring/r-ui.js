/* reviewer: real DOM clicks and frame() flows for the menus-and-progress sound wiring; records every name per situation */
(function(){
const out={steps:[],data:{}};const rec=(name,ok,info)=>out.steps.push({name,ok:!!ok,info:ok?undefined:info});
function finish(){out.errors=window.__errs;const p=document.createElement('pre');p.id='__t';p.textContent='B64['+btoa(unescape(encodeURIComponent(JSON.stringify(out))))+']';document.body.appendChild(p)}
const D_=out.data;
try{
 window.__noCamp=1;
 let REC=[];window.sfx=function(n,o){REC.push(n)};sfx=window.sfx;
 const take=()=>{const r=REC.slice();REC=[];return r.join(',')};
 const keys=()=>{for(const k in D)D[k]=0;for(const k in K)K[k]=0};
 let TS0=1000;const frames=sec=>{const n=Math.round(sec*60);for(let i=0;i<n;i++){TS0+=1000/60;frame(TS0)}};
 const fresh=d=>{localStorage.clear();readSave(1);cleanSave();readRun(1);SAVE.dsel=d||0;DIFF=d||0;save();startPlay();cut=null};
 const def=(s,goal,t)=>({s,kind:'normal',goal:goal||'clear',th:t||'meadow',name:'Test',haz:'',chest:false,forge:false});
 const stage=(s,goal,d)=>{fresh(d);keys();setupStage(s,def(s,goal));cut=null;gs.ev=null;enemies=[];zones=[];eshots=[];chests=[];P.x=400;P.y=G;P.on=true;P.vy=0;P.hp=P.mh;P.st=P.ms};
 const title=()=>{localStorage.clear();readSave(1);cleanSave();readRun(1);init();mode='title';lastMode='title';TS.view='menu';TS.act='';TS.msg='';TS.ask=0;menuOpen=false;$('menu').hidden=true;keys();TSIG='';frames(.05)};
 const tb=sel=>$('title').querySelector(sel);
 const clickT=sel=>{const b=tb(sel);if(!b)return 'NOBUTTON('+sel+')'+[...$('title').querySelectorAll('button')].map(x=>JSON.stringify(x.dataset)).join(' ');REC=[];b.click();const r=take();frames(.05);return r};
 const clickM=sel=>{render();const b=$('menu').querySelector(sel);if(!b)return 'NOBUTTON('+sel+')';if(b.disabled)return 'DISABLED('+sel+')';REC=[];b.click();return take()};

 /* ---- title screen through the real click listener ---- */
 title();
 D_.titleButtons=[...$('title').querySelectorAll('button')].map(x=>JSON.stringify(x.dataset)).join(' ');
 const T={};
 T.how=clickT('[data-t="how"]');T.back=clickT('[data-t="back"]');T.saves=clickT('[data-t="saves"]');T.back2=clickT('[data-t="back"]');
 T.newNoRun=clickT('[data-t="new"]');T.view1=TS.view;
 if(TS.view==='first')T.skip=clickT('[data-t="first-skip"]');
 T.view2=TS.view;
 /* the run start, scenes on (no __noCamp) so the arrival really happens: everything for 8 s */
 window.__noCamp=0;REC=[];const b=tb('[data-dgo="1"]');if(b)b.click();T.dgoClick=take();frames(8);T.after8s=take();T.modeAfter=mode;
 window.__noCamp=1;
 D_.title=T;
 rec('title: difficulty click = exactly ui_pick+ui_start',T.dgoClick==='ui_pick,ui_start',T);

 /* ---- continue a saved run from the title (cleared island) ---- */
 stage(3,'clear');arrived();clearStage();frames(.1);toTitle();keys();REC=[];frames(.05);take();
 const c1=clickT('[data-t="cont"]');frames(3);D_.cont={click:c1,next3s:take(),mode};

 /* ---- camp clicks ---- */
 stage(3,'clear');clearStage();P.sp=500;frames(.1);take();
 openMenu('skills');frames(.1);take();
 const C={};
 C.skill=clickM('#sl [data-s]');
 openMenu('inv');mtab='inv';SAVE.perks=['vamp',...Object.keys(PK).slice(0,3)];Object.keys(PK).forEach(k=>SAVE.pl[k]=1);render();
 C.perk=clickM('[data-p]:not(.on)');C.perkOff=clickM('[data-p].on');
 C.race=(SAVE.races.push('wolfkin'),mtab='race',render(),clickM('[data-race="wolfkin"]'));
 C.raceHuman=clickM('[data-race="human"]');
 /* close: what plays when the camp closes after these changes */
 REC=[];closeMenu();C.close=take();frames(1);C.after1s=take();
 D_.camp=C;

 /* ---- boon and route by keys, with the camp open at the exit ---- */
 stage(4,'clear');clearStage();frames(2.5);take();
 const ids=BOFF&&BOFF.ids.slice();pending=true;openMenu('next');frames(.1);take();
 press('1');frames(.5);const k1=take();rel('1');frames(.1);
 press('1');frames(.5);const k2=take();rel('1');frames(3);const k3=take();
 D_.keys={ids,boon:k1,route:k2,after:k3,mode,wv};
 rec('boon key held .5 s: one boon_pick',k1.split(',').filter(n=>n==='boon_pick').length===1,{k1});

 /* ---- island clear: names in the same tick ---- */
 stage(5,'clear');frames(3);take();clearStage();D_.clearTick=take();

 /* ---- iron and wood sliding over after a clear ---- */
 stage(5,'clear');clearStage();frames(3);take();
 for(let i=0;i<20;i++)mats.push({k:i%2?'iron':'wood',x:600+i*35,y:G,vy:0,on:true,a:0});
 frames(8);const mt=REC.slice();D_.mats={names:take(),left:mats.length};

 /* ---- a chest with a new perk, and one with a relic ---- */
 stage(5,'clear');frames(3);take();SAVE.perks=SAVE.perks.filter(k=>k!=='heavy');
 const pk=Object.keys(PK).find(k=>!SAVE.perks.includes(k)&&k!=='vamp'),rl=Object.keys(RL).find(k=>!SAVE.relics.includes(k));
 openChest({x:500,y:G,item:pk});frames(.2);D_.chestPerk={pk,names:take()};
 frames(3);take();openChest({x:500,y:G,item:rl});frames(.2);D_.chestRelic={rl,names:take()};
 const sk=Object.keys(SH).find(k=>!SAVE.shs[k]);if(sk){frames(3);take();openChest({x:500,y:G,item:'sh:'+sk});frames(.2);D_.chestShield={sk,names:take()}}

 /* ---- lose: defeat once, then the keys ---- */
 stage(3,'clear');frames(.2);take();P.hp=0;mode='lose';frames(4);const L={lose4s:take()};
 press('enter');frames(.3);rel('enter');L.enter=take();L.view=TS.view;press('2');frames(.5);rel('2');L.two=take();L.mode=mode;
 D_.lose=L;
 rec('lose: exactly one defeat in 4 s',L.lose4s==='defeat',L);

 /* ---- win on Hard: victory and the Count's unlocks once ---- */
 fresh(2);keys();setupStage(NS,routeOpts(NS)[0]);cut=null;frames(.5);take();
 B.hp=0;frames(5);const Wn={first:take(),mode};
 press('e');frames(.3);rel('e');Wn.endless=take();Wn.mode2=mode;frames(3);Wn.endless3s=take();
 /* a second win: no unlock sounds, just victory */
 setupStage(NS,routeOpts(NS)[0]);cut=null;mode='play';frames(.5);take();B.hp=0;frames(5);Wn.second=take();
 press('m');frames(.3);rel('m');Wn.m=take();Wn.mode3=mode;
 D_.win=Wn;

 /* ---- Save tab: Save now twice in a row, and quitting to the title ---- */
 stage(3,'clear');clearStage();frames(3);take();openMenu('save');frames(.1);take();
 const S1={now1:(REC=[],menuAct({sv:'now'},''),take())};S1.now2=(menuAct({sv:'now'},''),take());
 closeMenu();frames(.1);take();S1.quit=(toTitle(),take());
 D_.save=S1;

 /* ---- one minute of quiet play with the autosave ---- */
 stage(3,'clear');frames(.5);take();const AT=[];let tt=0;window.sfx=sfx=function(n){AT.push(n+'@'+tt.toFixed(1))};
 for(let i=0;i<70*60;i++){TS0+=1000/60;tt+=1/60;P.hp=P.mh;frame(TS0)}
 D_.minute=AT.join(' ');
}catch(e){rec('threw',false,String(e&&e.stack||e))}
finish()})();
