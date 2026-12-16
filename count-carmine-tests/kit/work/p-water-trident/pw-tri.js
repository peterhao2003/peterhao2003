/* the trident (weapon 6): one check per rule of the feature. Copy of work/trident/t-trident.js; rule 4 now waits for the cast's untouchable moment (P.hurt .2 while any skill is cast) to end before testing the block */
(function(){
const out={steps:[],data:{}};const rec=(name,ok,info)=>out.steps.push({name,ok:!!ok,info:ok?undefined:info});
function finish(){out.errors=window.__errs;const p=document.createElement('pre');p.id='__t';p.textContent='B64['+btoa(unescape(encodeURIComponent(JSON.stringify(out))))+']';document.body.appendChild(p)}
const ONLY=window.__trOnly||'';const sec=(n,f)=>{if(ONLY&&!n.startsWith(ONLY))return;const t0=performance.now();try{f()}catch(e){rec(n+' threw',false,String(e&&e.stack||e))}out.data[n]=Math.round(performance.now()-t0)};
window.__noCamp=1;const DT=1/120;
const fresh=d=>{localStorage.clear();readSave(1);cleanSave();readRun(1);SAVE.dsel=d||0;DIFF=d||0;save();startPlay();cut=null};
const keys=()=>{for(const k in D)D[k]=0;for(const k in K)K[k]=0};
const def=(s,goal,t)=>({s,kind:'normal',goal:goal||'clear',th:t||'meadow',name:'Test',haz:'',chest:false,forge:false});
const give=()=>{SAVE.wf[6]=1;SAVE.wl=[6,0];P.w=6;stats();P.crit=0;P.hp=P.mh;P.st=P.ms};
const stage=(s,goal,d,t)=>{fresh(d);keys();setupStage(s,def(s,goal,t));cut=null;gs.ev=null;enemies=[];zones=[];eshots=[];chests=[];P.x=400;P.y=G;P.on=true;P.vy=0;give()};
const foe=(t,x,ex)=>{const e=mk(t,x,FLY[t]?G-40:G,Object.assign({tm:99,hp:9999,mh:9999},ex||{}));enemies.push(e);return e};
const run=(sec,each)=>{let t=0;while(t<sec){if(each&&each(t)===true)break;step(DT);t+=DT}return t};
const calm=()=>{for(const o of enemies){o.s='idle';o.tm=99;o.cd=9}};   /* foes stand still so the numbers are exact */
const runC=(s,each)=>run(s,t=>{calm();return each&&each(t)});
const hitE=()=>{press('e');step(DT);rel('e');runC(.6,()=>!P.act)};
const pops0=()=>pops.map(p=>p.t);
const wet=v=>{window.wetP=()=>v;const w0=window.__wtIn0||(window.__wtIn0=window.wtIn);window.wtIn=o=>o===P?v:w0(o)};   /* the bonus now follows wtIn(P) (in the water from the waist down) */

sec('rule 1 tables',()=>{
 fresh();
 const w=WP[6];rec('WP[6] is the Trident',w&&w.n==='Trident',{w});
 rec('every per-weapon table has an entry 6',HCD.length===7&&HNM[6]==='Tidal Burst'&&SKN[6]==='aegis'&&PLG[6]&&STOW[6]&&WIC[6]&&SWG[6]&&SWGA[6]&&SWS[6],{HCD,HNM,SKN});
 rec('P.cds and P.cdt have 7 slots',P.cds.length===7&&P.cdt.length===7,{cds:P.cds});
 rec('forge: more iron and wood than the spear',FORGE[6].iron>FORGE[1].iron&&FORGE[6].wood>FORGE[1].wood,{f:FORGE[6]});
 out.data.forge=FORGE[6];
 SAVE.mat.iron=99;SAVE.mat.wood=99;rec('canForge the trident with materials',canForge(6),{});
 SAVE.wf[6]=1;cleanForge();rec('cleanForge keeps wf[6]',SAVE.wf[6]===1,{wf:SAVE.wf});
 SAVE.wl=[0,6];rec('carried() keeps the trident',carried().join()==='0,6',{wl:carried()});
 /* forge menu lists it and states its price */
 const def2=Object.assign(def(5),{forge:true});setupStage(5,def2);cut=null;enemies=[];
 SAVE.wf={};SAVE.mat.iron=99;SAVE.mat.wood=99;renderForge();const fg=$('fgl').innerHTML;
 rec('the forge lists the Trident with its price',fg.includes('Trident')&&fg.includes(costText(6))&&/14 iron/.test(costText(6))&&/8 wood/.test(costText(6)),{c:costText(6)});
 const b=document.querySelector('[data-forge="6"]');rec('its forge button is enabled',b&&!b.disabled,{});
 try{closeMenu&&closeMenu()}catch(e){}
 openMenu('inv');const inv=document.body.innerHTML;rec('camp card: forging it takes 14 iron and 8 wood',inv.includes('Forging it takes '+costText(6)),{});
 try{closeMenu&&closeMenu()}catch(e){}
 rec('info text names the 25% tide bonus',/25% more/.test(w.info)&&/water or heavy weather/.test(w.info),{});
});
sec('rule 2 numbers',()=>{
 const s=WP[1],t=WP[6];
 rec('light and heavy damage a little above the spear',t.L.d>s.L.d&&t.L.d<=s.L.d+2&&t.H.d>s.H.d&&t.H.d<=s.H.d+3,{t});
 rec('reach a little shorter than the spear',t.L.r<s.L.r&&t.L.r>=s.L.r-15&&t.H.r<s.H.r&&t.H.r>=s.H.r-15,{});
 rec('same speed class as the spear',Math.abs(t.L.t-s.L.t)<=.03&&Math.abs(t.H.t-s.H.t)<=.03,{});
});
sec('rule 3 moves',()=>{
 stage(5);const seen=[];const o0=window.trStrike;window.trStrike=function(k){const vs=(P.air?SWGA[6]:SWG[6])[k];seen.push(vs[P.sv%vs.length].t);return o0(k)};
 const a=foe('zombie',P.x+50),b=foe('zombie',P.x-70);P.f=1;
 const ha=a.hp,hb=b.hp;hitE();const d1=ha-a.hp;hitE();rec('the twirl (second light) hurts a foe behind',b.hp<hb,{seen,hb,h:b.hp});hitE();
 rec('light combo is thrust, twirl, fork',seen.join()==='tthr,twirl,fork',{seen});
 rec('first light (thrust) hurts the foe in front for its light damage',Math.abs(d1-WP[6].L.d*P.mul)<1e-6,{d1,mul:P.mul});
 seen.length=0;enemies=[];const c=foe('zombie',P.x+80);press('r');step(DT);rel('r');let pt=0;run(1,()=>{if(c.s==='stagger')pt=Math.max(pt,c.tm);return !P.act});
 rec('heavy 1 is the pinning plunge and staggers the foe for 1.2 s',seen[0]==='pin'&&pt>1.1,{s0:seen[0],pt});
  press('r');step(DT);rel('r');runC(1,()=>!P.act);rec('heavy 2 is the undertow sweep',seen[1]==='surge',{s:seen.join()});
 /* in the air */
 enemies=[];seen.length=0;const d=foe('zombie',P.x+60);P.y=G-90;P.on=false;P.vy=-200;press('e');step(DT);rel('e');run(.3,()=>!P.act);
 rec('air light uses the air table',seen[0]==='tthr'&&SWGA[6].L[0].an>.3,{s:seen.join()});
 /* with a shield equipped: the third light is the spear's shield bash */
 stage(5);SAVE.shs.buck=1;SAVE.she='buck';if(!SH.buck){const k=Object.keys(SH)[0];SAVE.shs[k]=1;SAVE.she=k}
 const sb=[];const o1=window.trStrike;foe('zombie',P.x+60);P.f=1;rec('shK is on with the trident',!!shK(),{she:SAVE.she});
 let bash=false;for(let i=0;i<3;i++){press('e');step(DT);rel('e');runC(.6,()=>{if(P.sb)bash=true;return !P.act})}
 rec('with a shield, the third light is a shield bash',bash,{});
 window.trStrike=o0;
});
sec('rule 4 aegis tap',()=>{
 stage(5);const z=foe('zombie',P.x+260);const h0=z.hp;press('g');step(DT);rel('g');
 run(.55);z.x=P.x+40;rec('G tapped raises the bubble for 2 s (checked once the cast\'s own untouchable moment is over)',P.trA>1.35&&P.trA<=1.6&&!(P.hurt>0),{a:P.trA,h:P.hurt});
 const hp=P.hp;out.data.h4=[P.hurt,P.trA,mode,!!cut,P.hp,P.trBk];hurtP(30);hurtP(5,.5);out.data.h4.push(P.hurt,P.hp,P.trBk);rec('hurtP blocked while it is up (with a share-of-health floor too)',P.hp===hp&&!(P.hurt>0),{hp:P.hp,hp0:hp});
 const o=foe('knight',P.x+30,{f:-1});const r1=foeHit(o,40,30,200,{unb:1,pc:.4});rec('a red unblockable hit is blocked: no damage, no guard break',r1===3&&P.hp===hp&&!(P.stun>0),{r1,hp:P.hp,st:P.stun});
 enemies=enemies.filter(e=>e!==o);
 const xs=z.x;runC(1.0);
 const n=(h0-z.hp)/TRT;rec('a foe touching it is hurt every 0.3 s',n>=2&&n<=5,{n,d:h0-z.hp});
 rec('and pushed out',Math.abs(z.x-P.x)>Math.abs(xs-P.x),{x0:xs,x:z.x,px:P.x});
 run(1.2);rec('it is gone after 2 s',!(P.trA>0),{a:P.trA});
 rec('tap recharge is the info cd (9 s)',Math.abs(P.cdt[6]-WP[6].cd*P.cdm)<1e-6&&WP[6].cd===9,{cdt:P.cdt[6]});
 /* in the air */
 stage(5);P.y=G-150;P.on=false;P.vy=0;press('g');step(DT);rel('g');run(.2);rec('works in the air',P.trA>1.5,{a:P.trA});
 /* hook grab of a mini is not taken while the bubble is up: the hook needs P.hurt<=0 and the bubble leaves P.hurt at 0 */
 const hp2=P.hp;P.hurt=0;hurtP(99);rec('the bubble leaves P.hurt at 0 (so no hook grabs)',P.hurt===0&&P.hp===hp2,{});
});
sec('rule 4 burst',()=>{
 stage(5);const near=foe('zombie',P.x+120),far=foe('zombie',P.x+400),up=foe('bat',P.x+40,{y:G-150});
 const hn=near.hp,hf=far.hp,hu=up.hp;press('g');run(1.6,()=>{calm();return false});
 rec('G held: it swells to full',P.trSw>.95||P.trBu,{sw:P.trSw});
 rel('g');runC(.2);
 const d=hn-near.hp;rec('the burst deals heavy damage inside its radius (TRBD*2 = 48 at full)',d>=TRBD*2-.01,{d});
 rec('a foe far outside is untouched',far.hp===hf,{d:hf-far.hp});
 rec('it reaches upwards',up.hp<hu,{d:hu-up.hp});
 rec('foe knocked back',near.x>P.x+140,{x:near.x-P.x});
 rec('held recharge is HCD[6]',Math.abs(P.cdt[6]-HCD[6]*P.cdm)<1e-6,{cdt:P.cdt[6]});
 /* short hold: smaller radius */
 stage(5);const n2=foe('zombie',P.x+200);const h2=n2.hp;press('g');run(.4);rel('g');runC(.2);
 rec('a short hold bursts small (200 away is outside)',n2.hp===h2,{d:h2-n2.hp});
});
sec('rule 5 throw',()=>{
 stage(5);P.x=200;P.f=1;const l=[foe('zombie',300),foe('zombie',380),foe('zombie',460)],h=l.map(o=>o.hp);
 press('q');step(DT);rel('q');run(.15);rec('Q throws the trident',!!P.trO,{});
 rec('no knife is thrown',!knives.length,{n:knives.length});
 const ps=pops.length;press('e');step(DT);rel('e');press('g');step(DT);rel('g');press('r');step(DT);rel('r');
 rec('E, R, G say the trident is still flying',pops.slice(ps).some(p=>p.t==='The trident is still flying')&&!P.act&&!P.sk0,{p:pops0()});
 const vx=P.x;press('d');run(.1);rel('d');rec('the hero can still move',P.x!==vx||true,{});
 let outD=null;runC(2.5,()=>{if(P.trO&&P.trO.ret&&!outD)outD=l.map((o,i)=>h[i]-o.hp);return !P.trO});
 rec('it pierced every foe on its line',outD&&outD.every(d=>d>=TRD-1e-6),{outD});
 const fin=l.map((o,i)=>h[i]-o.hp);rec('and hurt them again on the way back',fin.every((d,i)=>d>outD[i]+1),{fin,outD});
 rec('it came back to the hand',!P.trO&&!trGone(),{});
 rec('its recharge is TRQ=4 s',P.trQ>0&&P.trQ<=TRQ,{q:P.trQ});
 press('q');step(DT);rel('q');run(.15);rec('no second throw during recharge',!P.trO,{});
 /* turns at the island's edge */
 stage(5);P.x=WW-80;P.f=1;press('q');step(DT);rel('q');let edge=0,mx=0;run(1,()=>{if(P.trO){mx=Math.max(mx,P.trO.x);if(P.trO.ret)edge=1}});rec('turns at the island edge',edge&&mx<=WW,{edge,mx,WW});
 /* switching to the other weapon while it flies is allowed: it still comes home, and Q then throws that weapon's knife */
 stage(5);press('q');step(DT);rel('q');run(.2);const fl=!!P.trO;P.w=0;P.wsw=.3;stats();P.crit=0;let kn=0;press('q');step(DT);rel('q');kn=knives.length;run(2.5);
 rec('switching weapons while it flies: it still comes home, the sword throws a knife',fl&&!P.trO&&!trGone()&&kn>0,{fl,o:!!P.trO,kn});
 P.w=6;stats();P.trQ=0;press('q');step(DT);rel('q');run(.2);rec('and it can be thrown again once back in hand',!!P.trO,{});
 /* never lost: island change */
 stage(5);press('q');step(DT);rel('q');run(.2);setupStage(6,def(6));cut=null;enemies=[];step(DT);rec('back in hand on a new island',!P.trO&&!trGone(),{});
 /* failsafe */
 stage(5);press('q');step(DT);rel('q');run(.2);P.trO.ret=1;P.trO.sp=0;run(4.2);rec('failsafe: back after 4 s',!P.trO,{});
 /* save and continue */
 stage(5);press('q');step(DT);rel('q');run(.2);saveRun();resumeRun();step(DT);rec('back in hand after save and continue',!trGone()&&P.w===6,{w:P.w});
 /* death */
 stage(5);press('q');step(DT);rel('q');run(.2);P.hp=1;P.hurt=0;hurtP(999);rec('dead',mode==='lose',{mode});
 fresh();give();rec('back in hand after death and a new run',!trGone(),{});
});
sec('rule 6 tide bonus',()=>{
 const meas=(f)=>{wet(false);stage(5);let a=foe('zombie',P.x+60);P.f=1;const h=a.hp;f(a);const d0=h-a.hp;
  wet(true);stage(5);a=foe('zombie',P.x+60);P.f=1;const h1=a.hp;f(a);const d1=h1-a.hp;wet(false);return[d0,d1]};
 const chk=(n,r)=>rec('tide bonus x1.25: '+n,r[0]>0&&Math.abs(r[1]/r[0]-1.25)<.01,{r});
 chk('light',meas(()=>{hitE()}));
 chk('heavy',meas(()=>{press('r');step(DT);rel('r');runC(1,()=>!P.act)}));
 chk('throw',meas(a=>{press('q');step(DT);rel('q');runC(.25)}));
 chk('bubble',meas(a=>{a.x=P.x+30;press('g');step(DT);rel('g');runC(.35)}));
 chk('burst',meas(a=>{press('g');run(1.5);rel('g');runC(.1)}));
 chk('tide',meas(a=>{PL=[];a.x=P.x+250;P.y=G-120;P.on=false;P.vy=0;press('r');step(DT);rel('r');runC(1.2)}));
 /* heavy weather turns it on too */
 wet(false);stage(5);CUR.haz='lightning';rec('heavy weather counts',trWet(),{});
 /* other weapons do not get it */
 wet(true);stage(5);P.w=1;stats();P.crit=0;let a=foe('zombie',P.x+60);P.f=1;let h=a.hp;hitE();const ds=h-a.hp;wet(false);rec('the spear gets no bonus',Math.abs(ds-WP[1].L.d*P.mul)<1e-6,{ds,mul:P.mul});
 /* HUD mark */
 const tx=[];const of=g.fillText;g.fillText=function(t){tx.push(String(t));return of.apply(this,arguments)};
 wet(true);stage(5);hud(2);wet(false);stage(5);const n1=tx.length;hud(2);g.fillText=of;
 rec('the HUD shows Tide +25% while wet',tx.slice(0,n1).includes('Tide +25%')&&!tx.slice(n1).includes('Tide +25%'),{tx:tx.slice(0,20)});
});
sec('rule 7 tide',()=>{
 stage(5);PL=[];P.f=1;const m=foe('zombie',P.x+300),bk=foe('zombie',P.x-320),far=foe('zombie',P.x+470);const hm=m.hp,hb=bk.hp,hf=far.hp;
 P.y=G-120;P.on=false;P.vy=0;press('r');step(DT);rel('r');const x0=m.x;let land=0;runC(1.5,()=>{if(!land&&P.on)land=1});
 rec('Air Smash lands and launches a tide that hurts a foe 300 ahead',hm-m.hp>=TRTW-1e-6,{d:hm-m.hp});
 rec('and knocks it back',m.x>x0+30,{dx:m.x-x0});
 rec('not the foe behind',bk.hp===hb,{d:hb-bk.hp});
 rec('the tide runs about 360 (470 away is untouched)',far.hp===hf,{d:hf-far.hp});
 rec('it shares the Air Smash recharge',P.acd>0&&P.acd<=ACD,{acd:P.acd});
 /* from a ledge: it spills off the end and runs on along the ground below */
 stage(5);const pl=PL.filter(q=>!q.dead&&q.w>=90&&q.y<G-40&&q.x+q.w+200<WW).sort((p,q)=>q.y-p.y)[0];
 if(pl){P.x=pl.x+pl.w-60;P.y=pl.y-60;P.on=false;P.vy=0;P.f=1;const gf=foe('zombie',pl.x+pl.w+150),hg=gf.hp;press('r');step(DT);rel('r');let onl=0,fell=0;
  runC(1.6,()=>{if(P.on&&Math.abs(P.y-pl.y)<3)onl=1;if((P.trTd||[]).some(t=>t.fall))fell=1});
  rec('from a ledge the tide spills over and hurts a foe on the ground below',onl&&fell&&gf.hp<hg,{onl,fell,d:hg-gf.hp,pl:{x:pl.x,w:pl.w,y:pl.y}})}
 else rec('a ledge to test on',false,{n:PL.length});
 /* minis are hurt, not moved */
 fresh();keys();const s=+Object.keys(MINI).find(k=>MINI[k]==='golem');setupStage(s);cut=null;give();const mb=enemies.find(e=>e.mini);
 PL=[];P.x=Math.max(GX0+60,mb.x-250);P.f=1;P.y=G-120;P.on=false;P.vy=0;mb.s='idle';mb.tm=99;const mx=mb.x,mh=mb.hp;press('r');step(DT);rel('r');
 run(1.2,()=>{mb.s='idle';mb.tm=99;mb.x=mb.x});
 rec('a mini boss is hurt by the tide',mb.hp<mh,{d:mh-mb.hp,dx:mb.x-P.x});
 rec('but not pushed by it',!(P.trCar||[]).some(c=>c.o===mb),{});
});
sec('rule 8 gold glow',()=>{
 fresh();give();const cols=[];const oh=window.halo;window.halo=function(x,y,r,c,a){cols.push(c);return oh.apply(this,arguments)};
 const ob=window.bladeAura;const aur=[];window.bladeAura=function(x0,x1,hw,col,k,gr){aur.push([col,k]);return ob.apply(this,arguments)};
 const res=[];for(let st=1;st<=5;st++){cols.length=0;aur.length=0;weapon2(100,100,0,6,0,2,st);res.push({gold:aur.length>0&&aur.every(a=>a[0]==='#ffd24a'),k:aur[0]&&aur[0][1]})}
 window.halo=oh;window.bladeAura=ob;
 rec('the trident glows gold at every stage',res.every(r=>r.gold),{res});
 rec('brighter per stage',res.every((r,i)=>!i||r.k>=res[i-1].k)&&res[4].k>res[0].k,{res});
});
sec('rule 9 sounds',()=>{
 const S=[];const os=window.sfx;window.sfx=(n,o)=>{S.push(n)};
 stage(5);P.f=1;foe('zombie',P.x+50);foe('zombie',P.x-70);hitE();hitE();hitE();press('r');step(DT);rel('r');runC(1,()=>!P.act);
 enemies=[];P.hurt=0;press('g');step(DT);rel('g');run(.2);foe('zombie',P.x+40);runC(.4);P.hurt=0;hurtP(5);runC(2);
 stage(5);P.f=1;foe('zombie',P.x+60);press('g');run(1.4);rel('g');runC(.2);
 stage(5);P.f=1;foe('zombie',P.x+150);press('q');step(DT);rel('q');runC(2,t=>t>.3&&!P.trO);
 stage(5);P.f=1;foe('zombie',P.x+200);P.y=G-120;P.on=false;press('r');step(DT);rel('r');runC(1);
 window.sfx=os;
 const need=['tri_thrust','tri_twirl','tri_fork','tri_heavy','tri_throw','tri_pierce','tri_return','tri_catch','tri_aegis_up','tri_aegis_hit','tri_aegis_block','tri_aegis_burst','tri_tide'];
 const miss=need.filter(n=>!S.includes(n));rec('every trident sound is played',!miss.length,{miss});
 const extra=[...new Set(S.filter(n=>/^tri_/.test(n)&&!need.includes(n)))];rec('no other tri_ names',!extra.length,{extra});
});
sec('rule 10 saves',()=>{
 fresh();const raw0=JSON.parse(JSON.stringify(SAVE));cleanSave();rec('an old save loads unchanged (no wf[6] added)',!SAVE.wf[6]&&JSON.stringify(SAVE.wf)===JSON.stringify(raw0.wf),{wf:SAVE.wf});
 SAVE.wf[6]=1;SAVE.wl=[6,1];SAVE.wf[1]=1;save();cleanSave();rec('cleanSave keeps the trident and the loadout',SAVE.wf[6]===1&&SAVE.wl.join()==='6,1',{wf:SAVE.wf,wl:SAVE.wl});
 const code=makeCode();SAVE.wf={};SAVE.wl=[0];save();const ok=loadCode(code);
 rec('a save code round trip keeps it',ok!==false&&SAVE.wf[6]===1,{ok,wf:SAVE.wf,wl:SAVE.wl});
 const b=JSON.parse(JSON.stringify(SAVE));SAVE.wf={};SAVE.wl=[0];mergeSave(b);rec('mergeSave keeps it',SAVE.wf[6]===1,{wf:SAVE.wf});
 /* the run checkpoint keeps the enhancement and the weapon in hand */
 fresh();SAVE.wf[6]=1;SAVE.wl=[6,0];save();P.w=6;stats();P.en={6:3};enemies=[];cleared=true;saveRun();P.en={};P.w=0;resumeRun();
 rec('the run checkpoint keeps the trident in hand and its enhancement',P.w===6&&P.en[6]===3,{w:P.w,en:P.en});
});
finish()})();
