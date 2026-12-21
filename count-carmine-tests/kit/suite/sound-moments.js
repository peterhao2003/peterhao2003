/* Nine moments that showed something and asked for no sound (2026-12-22): the Trident's water tornado, its tide landing below a ledge, the Tidal Aegis
   running out, the text "The trident is still flying" (the old ui_deny, as the axe's twin text), Storm's Rage tearing out of a foe it pulled, a body
   starting to crumble after a finisher (land and sea), the Count's further leaps of the Jump Smash, the climb starting again at the foot, and a dropped
   head of the Hydra dissolving. sfx is wrapped and counted in the wrapper (it returns early without audio). For every moment: the name is asked for
   exactly ONCE for one occurrence, and not again while the game is stepped on for a second (never once per tick); and a recipe exists for it. */
(function(){const out={steps:[],data:{}};const rec=(n,ok,info)=>out.steps.push({name:n,ok:!!ok,info:ok?undefined:info});
function finish(){window.__noCamp=1;out.errors=window.__errs;const p=document.createElement('pre');p.id='__t';p.textContent='B64['+btoa(unescape(encodeURIComponent(JSON.stringify(out))))+']';document.body.appendChild(p)}
try{window.__noCamp=1;window.__noFast=1;window.requestAnimationFrame=()=>0;window.__srOn=1;window.__oqOn=1;const DT=1/60;
 const own=(n,f)=>{try{return f()}catch(e){rec(n+' (threw)',false,{err:String(e&&e.stack||e).slice(0,400)});return undefined}};
 const NEW=['tri_twister','tri_tide_land','tri_aegis_down','sr_tear','rm_crumble','c_smash_leap','ck_reset','oqh_head_fade'];
 let C=[];const s0=sfx;sfx=function(n,o){C.push({n,o:o||{}});return s0.apply(this,arguments)};
 const cnt=n=>C.filter(q=>q.n===n).length,last=n=>{const L=C.filter(q=>q.n===n);return L.length?L[L.length-1].o:null};
 const keys=()=>{for(const k in D)D[k]=0;for(const k in K)K[k]=0};
 const tk=n=>{for(let i=0;i<(n||1);i++){hst=0;step(DT)}},run=(s,f)=>{for(let t=0,i=0;t<s-1e-9;t+=DT,i++){if(f&&f(t)===true)return t;tk(1)}return -1};
 const isle=wet=>{setupStage(5,{s:5,kind:'normal',goal:'clear',th:wet?'lagoon':'meadow',name:'T',haz:wet?'flood':'',chest:false,forge:false});cut=null;enemies=[];gs.ev=null;eshots=[];zones=[];PL=[];fade=0};
 const fresh=(d)=>{localStorage.clear();readSave(1);cleanSave();SAVE.wf={1:1,2:1,3:1,4:1,5:1,6:1,7:1};SAVE.wl=[6,7];SAVE.she='';SAVE.dsel=d||0;DIFF=d||0;save();readRun(1);startPlay();cut=null;SCN=null};
 const reset=(wet,w,o)=>{isle(wet);keys();if(typeof trHome==='function')trHome();enemies=[];bolts=[];blasts=[];zones=[];pops=[];cracks=[];timers=[];knives=[];eshots=[];drops=[];pw=[];PL=[];fx=[];P.w=w;stats();P.hp=P.mh=50000;P.st=P.ms;P.x=700;P.y=G;P.on=true;P.vy=0;P.f=1;
  P.act='';P.sk0='';P.hk=0;P.gh=0;P.blk=0;P.dash=0;P.hurt=0;P.stun=0;P.e=0;P.did=0;P.dzk='';P.dg=2;P.cds=P.cds.map(()=>0);P.cdt=P.cdt.map(()=>0);P.acd=0;P.drop=0;P.hs=[];P.wtAir=99;P.crit=0;P.ktk=0;P.kt=0;
  P.srX=null;P.srW=0;P.srQ=0;P.srF=0;P.srChg=0;P.srGs=gs;P.cmb=0;P.hv=0;P.sv=0;P.lat=9;P.fst=0;hst=0;shake=0;Object.assign(P,o||{});if(wet!==(wtY()!==null))throw new Error('the flood did not take')};
 const foe=(t,x,y,o)=>{const e=mk(t,x,y===undefined?G:y,{tm:99});e.hp=e.mh=90000;e.s='idle';e.f=-1;e.rev=1;Object.assign(e,o||{});enemies.push(e);return e};

 /* ---- the recipes ---- */
 own('0c',()=>{
  const NAME=/Storm(?:'|\u2019)s Rage|Thunderbolt|Thunderfall/,leak=NEW.filter(n=>SFX[n]&&NAME.test(String(SFX[n].w)+' '+String(SFX[n].g)));
  rec('0c. no text of theirs names the hidden weapon or its skills (the Sound tab shows every text to everybody), and each has its own heading g',!leak.length&&NEW.every(n=>SFX[n]&&typeof SFX[n].g==='string'&&SFX[n].g.length>3),{leak,noG:NEW.filter(n=>!(SFX[n]&&typeof SFX[n].g==='string'))})});
 own('0',()=>{const all=Object.keys(SFX),old=new Set(all.filter(n=>!NEW.includes(n)).map(n=>snGroup(n))),bad=[];
  for(const n of NEW){const r=SFX[n];if(!r||!Array.isArray(r.L)||!r.L.length||!(typeof r.w==='string'&&r.w.length>12))bad.push([n,'no recipe or no words']);else{const g=snGroup(n);if(!old.has(g)||g==='More sounds')bad.push([n,'heading '+g]);const l=snLen(r);if(!(l>=.03&&l<=3))bad.push([n,'length '+l])}}
  out.data.count=all.length;out.data.groups=NEW.map(n=>SFX[n]?n+': '+snGroup(n):n+': -');
  rec('0. the eight new names have a recipe with layers, words for the Sound tab, a length of 0.03 to 3 s, and a heading the tab already has; ui_deny has its recipe',!bad.length&&!!SFX.ui_deny&&Array.isArray(SFX.ui_deny.L),{bad})});
 fresh();

 /* ---- 1. the water tornado ---- */
 own('1',()=>{reset(true,6);foe('zombie',900);foe('zombie',500);C=[];D.g=2;K.g=1;let i=0;while(!P.hk&&i++<60)tk(1);const up=cnt('tri_aegis_up');tk(3);const a=cnt('tri_twister'),to=!!P.trTo,o=last('tri_twister');run(.6);const b=cnt('tri_twister'),sw=P.trTo?P.trTo.c:-1;
  run(2);const c=cnt('tri_twister'),lift=cnt('tri_tide'),over=!P.trTo&&!P.sk0;
  /* a second one */
  P.cds=P.cds.map(()=>0);keys();tk(2);foe('zombie',820);D.g=2;K.g=1;i=0;while(!P.hk&&i++<60)tk(1);tk(3);K.g=0;run(2);const d=cnt('tri_twister');
  rec('1. G held with the trident in water: the tornado asks for tri_twister once as it rises (after the wrap\'s tri_aegis_up), not again while it swells, lifts and bursts; a second tornado asks once more',up===1&&to&&a===1&&b===1&&sw>.3&&c===1&&lift===1&&over&&d===2&&o&&typeof o.x==='number',{up,to,a,b,sw,c,lift,over,d,o})});
 /* on land the held G is the swelling bubble: no tornado, no tri_twister */
 own('1b',()=>{reset(false,6);foe('zombie',900);C=[];D.g=2;K.g=1;let i=0;while(!P.hk&&i++<60)tk(1);run(.5);K.g=0;run(.5);
  rec('1b. on dry land the held G is the bubble and its burst: no tornado sound, and a bubble that is burst does not also "run out"',cnt('tri_twister')===0&&cnt('tri_aegis_burst')===1&&cnt('tri_aegis_down')===0,{tw:cnt('tri_twister'),bu:cnt('tri_aegis_burst'),dn:cnt('tri_aegis_down')})});

 /* ---- 2. the tide spills over a ledge's end and lands ---- */
 own('2',()=>{reset(false,6);PL=[mkPlat({x:600,y:G-120,w:200})];C=[];P.f=1;trTide(650,G-120);let fell=0,landed=-1;const t=P.trTd[0];
  run(2,tt=>{if(t.fall)fell=1;if(fell&&!t.fall&&landed<0)landed=tt});const a=cnt('tri_tide_land'),o=last('tri_tide_land');run(1);const b=cnt('tri_tide_land');
  C=[];P.trTd=[];trTide(650,G);run(1.5);const flat=cnt('tri_tide_land');   /* on the floor nothing spills */
  C=[];P.trTd=[];trTide(650,G-120,TRZ.z);run(2);const big=last('tri_tide_land');
  rec('2. an Air Smash tide on a ledge falls off its end and lands (after '+landed.toFixed(2)+' s): tri_tide_land once, at the wave, none for a tide on the floor; the tsunami\'s landing is pitched lower',fell===1&&landed>0&&a===1&&b===1&&flat===0&&o&&Math.abs(o.x-t.x)<400&&o.p===1&&big&&big.p===.8&&cnt('tri_tide_land')===1,{fell,landed,a,b,flat,o,big})});

 /* ---- 3. the Tidal Aegis runs out ---- */
 own('3',()=>{reset(false,6);C=[];D.g=.15;let i=0;while(!P.did&&i++<40)tk(1);const A=P.trA;run(TRA-.3);const early=cnt('tri_aegis_down'),still=P.trA>0;run(.8);const a=cnt('tri_aegis_down'),gone=!(P.trA>0);run(1);const b=cnt('tri_aegis_down');
  rec('3. the bubble of a tapped G lasts '+TRA+' s and runs out by itself: tri_aegis_down once at that moment, not before and not again',A>0&&still&&early===0&&gone&&a===1&&b===1&&cnt('tri_aegis_up')===1,{A,still,early,gone,a,b})});

 /* ---- 4. "The trident is still flying" ---- */
 own('4',()=>{reset(false,6);C=[];D.q=.15;let i=0;while(!trGone()&&i++<30)tk(1);while(!P.trO&&i++<60)tk(1);const away=!!P.trO,d0=cnt('ui_deny');pops=[];D.e=.15;tk(1);const a=cnt('ui_deny'),o=last('ui_deny'),txt=pops.some(p=>p.t==='The trident is still flying');
  D.e=.15;tk(1);D.r=.15;tk(1);const b=cnt('ui_deny');   /* mashing: the text and its sound at most every 0.5 s */
  let n=0;while(P.trO&&n++<400)tk(1);tk(60);const c=cnt('ui_deny');
  rec('4. an attack key while the trident is away: the text, and ui_deny once at v .6 as the axe\'s twin text plays it; not again for keys mashed on the next ticks, nor while it flies home',away&&d0===0&&txt&&a===1&&o&&o.v===.6&&b===1&&c===1,{away,d0,txt,a,o,b,c})});

 /* ---- 5. Storm's Rage tears out of a foe it pulled ---- */
 const q=()=>{D.q=.15},S7=()=>P.srX?P.srX.s:null;
 const pull=(fx0,px)=>{reset(false,7,{x:px||300});const e=foe('zombie',fx0);C=[];q();run(.6);const s1=S7();keys();q();tk(1);const s2=S7(),y=cnt('dagger_pull');let n=0,tn=-1;run(1.6,t=>{if(S7()==='pull')n++;if(tn<0&&cnt('sr_tear'))tn=t});return{s1,s2,y,n,tn,a:cnt('sr_tear'),o:last('sr_tear'),home:!P.srX,x:e.x}};
 own('5',()=>{const r=pull(620),r2=pull(345);out.data.pull=r;out.data.near=r2;
  rec('5. the axe stuck in a foe is called back: the yank sounds as before, the foe is dragged ('+r.n+' ticks), and as the axe tears out sr_tear is asked for once, there, at the axe; not again on its way home',r.s1==='stuck'&&r.s2==='pull'&&r.y===1&&r.n>5&&r.a===1&&r.tn>.2&&r.home&&r.o&&r.o.v===undefined&&typeof r.o.x==='number',r);
  rec('5b. a foe that already stands at the hero is not dragged: the axe tears out in the tick of the yank, under the yank\'s own two sounds, and asks for none of its own',r2.s1==='stuck'&&r2.s2==='back'&&r2.y===1&&r2.n<=2&&r2.a===0&&r2.home,r2)});
 own('5c',()=>{const STG={};for(const k in MINI)STG[MINI[k]]=+k;fresh();setupStage(STG.warlord);cut=null;gs.ev=null;const m=enemies.find(e=>e.mini);enemies=[m];m.x=560;m.y=G;m.vy=0;m.on=true;m.s='idle';m.tm=9;m.a=2;m.inv=0;m.guard=0;m.noG=1;m.gt=0;m.esh=0;m.hp=m.mh=99999;m.ph=1;eshots=[];zones=[];
  keys();P.w=7;stats();P.hp=P.mh=50000;P.x=300;P.y=G;P.on=true;P.vy=0;P.f=1;P.act='';P.sk0='';P.hk=0;P.cds=P.cds.map(()=>0);P.srX=null;P.srW=0;P.srQ=0;P.srF=0;P.srGs=gs;P.hurt=0;P.stun=0;
  C=[];q();run(.5,()=>{m.s='idle';m.tm=9});const s1=S7();keys();q();tk(1);const s2=S7(),y=cnt('dagger_pull');run(1.5,()=>{m.s='idle';m.tm=9});
  rec('5c. a heavy mini boss is not dragged (the yank itself sends the axe home, with its own sounds): no sr_tear',s1==='stuck'&&s2==='back'&&y===1&&cnt('sr_tear')===0,{s1,s2,y,a:cnt('sr_tear')})});

 /* ---- 6. a body begins to crumble ---- */
 own('6',()=>{fresh();reset(false,0);rms=[];C=[];const body=()=>{g.fillStyle='#b03040';g.fillRect(380,G-70,40,70)};
  const r=rmMake({x:400,y:G,h:70,top:G-70},body,RM.t,1);if(!r)throw new Error('no remains');rms.push(r);const t0=RM.t*RM.still;
  run(t0-.1);const early=cnt('rm_crumble'),i0=r.i;run(.4);const a=cnt('rm_crumble'),i1=r.i,o=last('rm_crumble');run(1);const b=cnt('rm_crumble');run(RM.t);const c=cnt('rm_crumble');
  /* the Count's own remains are stepped by upB with the same rmStep: a second body, stepped by hand as upB does */
  const r2=rmMake({x:400,y:G,h:70,top:G-70},body,2.4);let n2=0;for(let i=0;i<60*3;i++){rmStep(r2,DT)}const d=cnt('rm_crumble');
  rec('6. a body left by a finisher lies still, then crumbles: rm_crumble once on the tick its first grain goes (not before, not once per grain or tick), at the body, at its own pitch; a second body asks once more',early===0&&i0===0&&a===1&&i1>0&&b===1&&c===1&&d===2&&o&&Math.abs(o.x-400)<5&&o.p===undefined,{early,i0,a,i1,b,c,d,o,n:r.gr.length})});
 own('6b',()=>{fresh(2);keys();setupStage(OQ_AT-1,oqDef(3));cut=null;P.x=1300;P.y=G;P.on=true;P.vy=0;const b=gs.oqB;b.st.cd=1e9;C=[];oqvRmTake(b);const r=b.oqvRm,two=!!(r&&r.bk&&r.fr),sec=r&&(r.bk||r.fr).d;
  if(!r)throw new Error('no sea remains: '+oqErr);const hold=()=>{P.hp=P.mh;b.st.cd=1e9};run(sec*RM.still-.1,hold);const early=cnt('rm_crumble');run(.5,hold);const a=cnt('rm_crumble'),o=last('rm_crumble');run(1,hold);const c=cnt('rm_crumble');run(sec+2,hold);const e=cnt('rm_crumble');
  out.data.sea={two,sec,o};
  rec('6b. in the sea the Hydra\'s body is two pictures (behind and in front) that crumble together: rm_crumble once for the body, lower (p '+(o&&o.p)+') and softer (v '+(o&&o.v)+') than on land; not again until it is gone',r&&early===0&&a===1&&c===1&&e===1&&o&&o.p<1&&o.v<1&&typeof o.x==='number'&&!b.oqvRm,{two,early,a,c,e,o,left:b.oqvRm})});

 /* ---- 7. the Count's further leaps ---- */
 own('7',()=>{const R={};
  for(const ph of [1,2,3]){fresh();keys();setupStage(NS,routeOpts(NS)[0]);cut=null;enemies=[];zones=[];eshots=[];P.bo={};stats();P.mh=P.hp=50000;P.st=P.ms;P.stun=0;P.hurt=0;P.x=300;P.y=G;P.on=true;P.vy=0;P.f=1;B.s='idle';B.t=1;B.ph=ph;B.guard=0;B.x=650;B.y=G-34;B.base=G-34;
   C=[];bossStart('smash',P.x-B.x);let t=0,jumps=0,s1=B.s;while(t<9&&B.s!=='recover'&&B.s!=='idle'){P.hp=P.mh;step(DT);t+=DT;if(B.s==='sm2'&&s1!=='sm2')jumps++;s1=B.s}
   R[ph]={jumps,leap:cnt('c_smash_leap'),land:cnt('c_smash_land'),p:C.filter(q=>q.n==='c_smash_leap').map(q=>+q.o.p.toFixed(2)),x:C.filter(q=>q.n==='c_smash_leap').every(q=>typeof q.o.x==='number')}}
  out.data.smash=R;const up=p=>p.every((v,i)=>!i||v>p[i-1]);
  rec('7. the Jump Smash: 1, 3 and 5 leaps in his three phases; every leap after the first asks for c_smash_leap once (0, 2 and 4 times), each a little higher than the one before, and every landing sounds as before',
   R[1].jumps===1&&R[1].leap===0&&R[1].land===1&&R[2].jumps===3&&R[2].leap===2&&R[2].land===3&&R[3].jumps===5&&R[3].leap===4&&R[3].land===5&&up(R[2].p)&&up(R[3].p)&&R[3].x&&R[3].p.every(v=>v>=.9&&v<=1.25),R)});

 /* ---- 8. the climb starts again at the foot ---- */
 own('8',()=>{fresh();keys();setupStage(6,{s:6,kind:'normal',goal:'climb',th:'meadow',name:'Test',haz:'',tall:true,chest:true,forge:false});cut=null;enemies=[];eshots=[];zones=[];gs.ck.rk=[];gs.ck.rt=1e9;gs.ck.wx=null;gs.ck.tip=1;P.x=400;P.y=G;P.on=true;P.vy=0;P.hp=P.mh;P.st=P.ms;
  const quiet=()=>{gs.ck.rk=[];gs.ck.rt=1e9;gs.ck.wx=null};press('w');run(2,quiet);rel('w');const up=G-P.y;C=[];P.hurt=0;P.hp=1;hurtP(50);run(.2,quiet);const a=cnt('ck_reset'),rs=cnt('ck_restart'),o=last('ck_reset'),tries=gs.ck.tries,foot=P.y===G&&P.hp===P.mh;
  run(1.5,quiet);const b=cnt('ck_reset');
  rec('8. beaten on the rock ('+up.toFixed(0)+' px up): the hero is put back at the foot, healed, and ck_reset is asked for once there (after ck_restart), not again',up>30&&rs===1&&a===1&&b===1&&tries===1&&foot&&o&&typeof o.x==='number',{up,rs,a,b,tries,foot,o})});

 /* ---- 9. a dropped head of the Hydra dissolves ---- */
 own('9',()=>{fresh(2);keys();setupStage(OQ_AT-1,oqDef(3));cut=null;P.x=1300;P.y=G;P.on=true;P.vy=0;P.hp=P.mh;const b=gs.oqB,st=b.st;st.cd=1e9;const h=st.hd[0],hold=()=>{P.x=1300;P.y=G;P.hp=P.mh;st.cd=1e9};
  C=[];const o1=b.tg[0];o1.hp=1;hurtFoe(o1,5,'X');let tl=-1;run(3,t=>{hold();if(h.ld){tl=t;return true}});const fall=cnt('oqh_head_fall');
  run(OQH.LIE-.15,hold);const early=cnt('oqh_head_fade'),lying=h.al===1;run(.4,hold);const a=cnt('oqh_head_fade'),o=last('oqh_head_fade'),fading=h.al<1&&!h.gone;run(OQH.FADE+1,hold);const c=cnt('oqh_head_fade');
  rec('9. a head that dropped off lands, lies '+OQH.LIE+' s and dissolves in bubbles: oqh_head_fade once as the dissolving begins, at the head, not while it lies and not on every tick of the '+OQH.FADE+' s',tl>0&&fall===1&&lying&&early===0&&a===1&&fading&&c===1&&h.gone===1&&o&&Math.abs(o.x-h.x)<1,{tl,fall,lying,early,a,fading,c,gone:h.gone,o})});

 /* nothing asked for without a recipe during all of the above */
 own('10',()=>{const seen=new Set(),none=[];sfx=function(n,o){seen.add(n);return s0.apply(this,arguments)};
  rec('10. sfx still returns quietly for a name nobody has (a missing recipe stays harmless)',(()=>{try{sfx('zz_nobody_has_this');return !SFX.zz_nobody_has_this}catch(e){return false}})(),{})});
 sfx=s0;
}catch(e){rec('threw',false,String(e&&e.stack||e))}
finish()})();
