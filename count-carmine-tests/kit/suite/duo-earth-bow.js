/* The hidden weapon with axe and bow: four duo attacks of earth, fire and the bow (2.11.0) */
/* (the helpers below are the photo kit's, bh/lib.js, copied in so the test stands alone) */
(function(){
/* bh/lib.js: stands in front of your test, inside the same function: every name here is yours to use, and none can clash with the game's.
   The page's own loop stands still. Your test moves the game: ticks() = rules only (fast), frames() = the whole loop (input, rules, effects, camera, drawing). */
window.requestAnimationFrame=()=>0;window.__noFast=1;window.__noCamp=1;
const BH={steps:[],data:{},sn:[],ts:1e6,cw:400,cols:4};
/* results: rec('what must hold', truth, {numbers shown when it fails}); note('name', value) is always shown */
const rec=(name,ok,info)=>{BH.steps.push({name:String(name),ok:!!ok,info:ok?undefined:info});return !!ok},note=(k,v)=>{BH.data[k]=v},r2=v=>typeof v==='number'?Math.round(v*100)/100:v;
/* scenes(1): journeys, finishing moves, a boss's execution of the hero ... are played (as for a player); scenes(0), the default: skipped at once */
const scenes=on=>{window.__noCamp=on?0:1};
/* ---------- real input: what a keyboard and a mouse send. down('e') up('e') hit('e') (one frame long); mdown(0,x,y) mup(0) mmove(x,y) in game units (the screen is 800 x 450); btn 0 left, 2 right */
const kev=(t,k,o)=>document.body.dispatchEvent(new KeyboardEvent(t,Object.assign({key:k,bubbles:true,cancelable:true},o||{})));
const down=k=>kev('keydown',k),up=k=>kev('keyup',k);
const mev=(t,b,x,y,to)=>{const r=cv.getBoundingClientRect(),e={button:b,buttons:t==='mousedown'?1:0,clientX:r.left+(x===undefined?SG.px:x)*r.width/800,clientY:r.top+(y===undefined?SG.py:y)*r.height/450,bubbles:true,cancelable:true,pointerType:'mouse'};(to||cv).dispatchEvent(/^(click|pointer|aux)/.test(t)?new PointerEvent(t,e):new MouseEvent(t,e))};
const mmove=(x,y)=>mev('mousemove',0,x,y),mdown=(b,x,y)=>{mev('pointerdown',b,x,y);mev('mousedown',b,x,y)},mup=(b,x,y)=>{mev('pointerup',b,x,y);mev('mouseup',b,x,y);mev(b===0?'click':b===2?'contextmenu':'auxclick',b,x,y)};
/* mouse aim on or off, as the Settings tab does it */
const mouseAim=on=>{SG.fine=true;sgSet('ctl',on?'mouse':'keys');sgMode()};
const keysUp=()=>{for(const k in D)D[k]=0;for(const k in K)K[k]=0};
/* ---------- time */
const ticks=(sec,each)=>{let t=0;while(t<sec-1e-9){if(each&&each(t)===true)break;step(1/120);t+=1/120}return t};
const frames=(sec,each,fps)=>{const d=1/(fps||60);let t=0;while(t<sec-1e-9){if(each&&each(t)===true)break;BH.ts+=1000*d;frame(BH.ts);t+=d}return t};
const hit=(k,sec)=>{down(k);frames(sec||1/60);up(k)};      /* press, hold for sec, let go */
const until=(cond,max)=>{const t=frames(max||10,()=>cond()===true);return cond()?t:-1};      /* frames until it is true: the seconds it took, or -1 */
/* noDraw(1): frames() do not paint (about ten times faster; errors in the drawing code are not found then) */
const draw0=draw,noDraw=on=>{draw=on?()=>{}:draw0};
/* ---------- a new game. o = difficulty 0..3, or {d, w:[weapon in hand, second], race, perks:[], relics:[], sh:'std'|'thr'|'lng', shl:1..5, armor:['helm',...], pl: perk level, tier, oq (sea flags), save(){...} more changes before the start} */
const fresh=o=>{o=typeof o==='number'?{d:o}:o||{};localStorage.clear();readSave(1);cleanSave();readRun(1);const w=o.w||[0,1];
 for(const k of [1,2,3,4,5,6,7])if(o.all!==0||w.includes(k))SAVE.wf[k]=1;SAVE.oq=o.oq===undefined?7:o.oq;SAVE.wl=w.slice(0,2);SAVE.race=o.race||'human';if(SAVE.race!=='human')SAVE.races=[SAVE.race];
 for(const p of o.perks||[]){SAVE.perks.push(p);SAVE.pe.push(p);SAVE.pl[p]=o.pl||1}for(const r of o.relics||[]){SAVE.relics.push(r);SAVE.eq.push(r)}
 if(o.sh){SAVE.shs[o.sh]=o.shl||1;SAVE.she=o.sh}for(const a of o.armor||[]){SAVE.ar[a]=1;SAVE.aw.push(a)}SAVE.dsel=o.d||0;SAVE.tier=SAVE.tsel=o.tier||0;if(o.save)o.save();cleanSave();save();
 keysUp();scErr='';oqErr='';startPlay();cut=null;fade=0;lastMode=mode;P.w=carried()[0];stats();P.hp=P.mh;P.st=P.ms;return P};
/* weapon(w): put weapon w (0 sword 1 spear 2 axe 3 bow 4 daggers 5 rapier 6 trident 7 Storm's Rage, 'fists') into the hand, everything ready */
const weapon=w=>{P.w=w==='fists'?4:w;if(!carried().includes(P.w)){SAVE.wl=[P.w,carried()[0]===P.w?0:carried()[0]];}stats();P.dg=w==='fists'?0:2;if(w==='fists')P.srX=null;P.srX=null;P.srGs=gs;P.cds=P.cds.map(()=>0);P.cdt=P.cdt.map(()=>0);if(typeof bqFill==='function')bqFill()};
/* isle(s, def): the real isle number s (0 = first; mini bosses 4 8 12 15 18 21; the castle 22 = NS), or with def {goal, th, haz, chest, forge, ...} your own */
const isle=(s,def)=>{setupStage(s,def?Object.assign({s,kind:'normal',goal:'clear',th:'meadow',name:'Test',haz:'',chest:false,forge:false},def):undefined);cut=null;fade=0;P.hp=P.mh;P.st=P.ms;P.hurt=0;return gs};
/* empty(): a quiet meadow: no foe, no event, no shot; the hero in the middle, healthy. Extra fields go to its definition */
const empty=(def,s)=>{isle(s===undefined?5:s,Object.assign({goal:'clear'},def||{}));gs.ev=null;enemies=[];zones=[];eshots=[];chests=[];P.x=400;P.y=G;P.on=true;P.vy=0;P.f=1;return P};
const foe=(t,x,ex)=>{const e=mk(t,x,FLY[t]?G-40:G,ex||{});enemies.push(e);return e};
/* mini('warlord') ... : his isle, him standing there; castle(): the Count in his hall, awake; sea(L): level 1 crab, 2 serpent, 3 Hydra */
const mini=t=>{isle(+Object.keys(MINI).find(k=>MINI[k]===t));return enemies.find(e=>e.mini)};
const castle=()=>{setupStage(NS,routeOpts(NS)[0]);cut=null;fade=0;P.hp=P.mh;P.st=P.ms;let n=0;while(B&&B.s==='intro'&&n++<600)step(1/120);P.hp=P.mh;return B};
const sea=L=>{setupStage(OQ_AT-1,oqDef(L));cut=null;gs.ev=null;fade=0;P.hp=P.mh;P.st=P.ms;return gs.oqB};
/* a last blow by the rules: the foe falls as if struck by you (a finishing move begins when scenes are on) */
const finish=o=>{if(o===B){B.hp=1}else o.hp=1;hurtFoe(o,9999,'H')};
/* ---------- pictures: snap('label') takes the whole screen, snap('label',x,y,w,h) a part of it (screen units); at('label',wx,wy,w) a part round a point of the WORLD. All land on one sheet <your test>.png */
const snap=(label,x,y,w,h)=>{x=x||0;y=y||0;w=w||W;h=h||w*9/16;const k=cv.width/W,c=document.createElement('canvas');c.width=BH.cw;c.height=Math.round(BH.cw*h/w);c.getContext('2d').drawImage(cv,x*k,y*k,w*k,h*k,0,0,c.width,c.height);BH.sn.push({c,label:String(label===undefined?'':label)})};
const at=(label,wx,wy,w)=>{w=w||200;const h=w*9/16;snap(label,clamp(wx-cam-w/2,0,W-w),clamp(wy-camY-h/2,0,H-h),w,h)};
const size=(cw,cols)=>{BH.cw=cw;if(cols)BH.cols=cols};
/* every error seen so far: the page's, and those the scenes and the sea bosses caught and swallowed */
const errs=()=>(window.__errs||[]).concat(scErr?['scene: '+scErr]:[],oqErr?['sea: '+oqErr]:[]);
try{
/* duo-earth-bow: Storm's Rage with axe and bow, four attacks of their own (eb, 2.11.0): Thunder Wedge 7>2, Storm Boulder 2>7, Storm Bow 7>3, Cloud Catcher 3>7.
   Each is started through the real keys on the floor (three enemies), with no enemy, with eight enemies, in the deep sea on its floor and swimming above it; every frame is painted. */
const PR=[[7,2,'Thunder Wedge'],[2,7,'Storm Boulder'],[7,3,'Storm Bow'],[3,7,'Cloud Catcher']],bad=[];let ran=0;
rec('the four pairs have an attack of their own (CBOX2, k:1) and their names',PR.every(([a,b,n])=>CBOX2[a*8+b]&&CBOX2[a*8+b].k===1&&typeof CBOX2[a*8+b].p==='function'&&CBONM[a][b]===n),PR.map(([a,b])=>CBONM[a][b]));
const prep=(a,b)=>{SAVE.wl=[a,b];P.w=a;stats();P.dg=2;P.srX=null;P.cds=P.cds.map(()=>0);P.cdt=P.cdt.map(()=>0);if(typeof bqFill==='function')bqFill();P.crit=0;heldTip=1;cboTip=1};
const run=(a,b,sc)=>{const tag=a+'>'+b+' '+sc,fail=(w,i)=>bad.push([tag,w,i]);let es=[];
 if(sc==='sea'||sc==='swim'){sea(1);prep(a,b);frames(.3);if(!oqIn()){fail('not in the deep sea',0);return}}
 else{empty();prep(a,b);P.x=500;frames(.1);es=(sc==='none'?[]:sc==='eight'?[95,170,-110,-200,240,300,-290,-60]:[95,170,-110]).map((x,i)=>{const e=foe(i===4||i===7?'bat':i&1?'skeleton':'zombie',P.x+x);e.hp=e.mh=1e6;e.ng=99;e.dx0=x;return e})}
 const calm=()=>{P.crit=0;if(sc==='sea'||sc==='swim'){P.hp=P.mh;return}for(const e of es){e.tm=9;e.s='idle';e.x=500+e.dx0}eshots=[];zones=[]};
 down('g');let n=0;while(!P.hk&&n++<300){calm();frames(1/60)}if(!P.hk){fail('no held skill',P.sk0);up('g');frames(.3);return}calm();frames(.05);if(sc==='swim'){P.y=G-150;P.on=false;P.vy=0;frames(1/60);if(cqFloor()===G)fail('not above the sea floor',P.y)}
 const x0=P.x,y0=P.y;hit(carried()[0]===P.w?'2':'1');n=0;while(P.sk0!=='cbo'&&n++<12)frames(1/60);if(P.sk0!=='cbo'){fail('did not start',{sk:P.sk0,hk:P.hk});up('g');return}ran++;
 knives=[];if(typeof RAA!=='undefined')RAA.length=0;pw=[];   /* (what the held skill left in the air still lands, as the rules say: not this check's matter; the bow's arrows are in RAA) */
 const c=CBO,D=c.D,tf=c.tf,X=cboX(c),plan=CBOK*(CBOH[a]+CBOH[b]),d0=ST.dealt,hp0=P.hp,dp=c.pts.filter(p=>p.d>0),first=dp.length?Math.min(...dp.map(p=>p.t)):9,nL=c.L.length,fx0=fx.length;
 if(!X||X.k!==1)fail('no attack of its own',0);if(!(D>=1.8&&D<=2.85))fail('length',D);if(Math.abs(c.tot-plan)>.01)fail('plan',c.tot);
 if(nL&&new Set(c.L.map(cboWho)).size!==new Set(dp.map(p=>cboWho(p.o))).size)fail('an enemy without a strike',nL);if(dp.some(p=>p.t>tf-.04))fail('a strike after the great moment',dp.map(p=>p.t));
 if(new Set(dp.map(p=>p.t)).size>4)fail('more than four moments of blows',[...new Set(dp.map(p=>p.t))]);
 let t=0,early=0,atf=-1,dy=0;while(P.sk0==='cbo'&&t<5){calm();const bd=ST.dealt;frames(1/60);t+=1/60;dy=Math.max(dy,Math.abs(P.y-y0)+Math.abs(P.x-x0));
  if(ST.dealt>bd&&CBO.on&&CBO.t>.15&&CBO.t<first-.03)early++;   /* (the first tenth is left out: the bow's held skill still lands a late arrow by its own timer, the same with the old attack) */
  if(atf<0&&CBO.on&&CBO.t>=tf-.035&&CBO.t<tf)atf=(ST.dealt-d0)/P.mul/3;if(t>.5&&t<.6&&sc!=='sea'&&sc!=='swim'){hurtP(40);if(P.hp<hp0)fail('was hurt',P.hp)}if(P.act)fail('acted',P.act)}
 up('g');const got=(ST.dealt-d0)/P.mul/3;
 if(P.sk0||CBO.on)fail('did not end',{sk:P.sk0,t});if(t<D-.05||t>D+.5)fail('ended at',{t,D});if(early)fail('damage before a strike',early);
 if(sc==='floor'){if(Math.abs(got-plan)>plan*.1)fail('damage',{got,plan});if(Math.abs(atf-plan*2/3)>plan*.1)fail('before the great moment',{atf,want:plan*2/3})}
 if(sc==='none'&&got>0)fail('damage without an enemy',got);if((sc==='sea'||sc==='swim')&&!(got>0))fail('the sea beast was not struck',got);
 if(dy>4)fail('moved',dy);if(P.w!==a)fail('weapon',P.w);if(String(SAVE.wl)!==String([a,b]))fail('carried weapons',SAVE.wl);if(CBO.pts.length||CBO.cp.length||CBO.L.length)fail('left behind',CBO.pts.length);if(cboDrawP()!==false||cboPose())fail('still posed',1);
 frames(.3);if(P.sk0||P.act)fail('busy afterwards',P.sk0);if(fx.length>fx0+60||pops.length>80)fail('lists grew',{fx:fx.length,pops:pops.length})};
fresh({d:1,w:[0,1],armor:[]});
for(const [a,b] of PR)for(const sc of ['floor','none','eight'])run(a,b,sc);
rec('all twelve runs started',ran===12,ran);ran=0;
rec('floor, no enemy, eight enemies: each starts by the keys, lasts 1.8 to 2.85 s, strikes only at its moments and as planned, ends where it began, nothing left',!bad.length,bad.slice(0,8));bad.length=0;
for(const [a,b] of PR)run(a,b,'sea');
rec('the deep sea: each runs, strikes the beast, holds him and ends clean',!bad.length&&ran===4,[ran,bad.slice(0,8)]);bad.length=0;ran=0;
for(const [a,b] of PR)run(a,b,'swim');
rec('swimming above the sea floor (no ground under him): the same',!bad.length&&ran===4,[ran,bad.slice(0,8)]);bad.length=0;
/* enemies that die of the first strikes (as in play): it runs to its end, the pictures keep their places, no error */
{let n=0;for(const [a,b] of PR){empty();prep(a,b);P.x=500;frames(.1);const es=[95,170,-110,-200].map((x,i)=>{const e=foe('skeleton',P.x+x);e.hp=e.mh=20;return e});   /* (a zombie gets up again: not this check's matter) */
 down('g');let k=0;while(!P.hk&&k++<300){for(const e of es)if(e.hp>0)e.hp=20;P.hp=P.mh;frames(1/60)}hit(carried()[0]===P.w?'2':'1');k=0;while(P.sk0!=='cbo'&&k++<12)frames(1/60);if(P.sk0!=='cbo'){bad.push([a+'>'+b,'did not start']);up('g');continue}
 const D=CBO.D;let t=0;while(P.sk0==='cbo'&&t<5){P.hp=P.mh;frames(1/60);t+=1/60}up('g');if(es.some(e=>e.hp>0&&!e.dead))bad.push([a+'>'+b,'somebody lived',es.map(e=>e.hp)]);if(t<D-.05||t>D+.5||P.sk0||CBO.on)bad.push([a+'>'+b,'end',t]);n++;frames(.3)}
 rec('four weak enemies who die of the first strike: each runs to its end',n===4&&!bad.length,[n,bad])}
/* the Hydra is ONE enemy: one target; and drawing never writes her books (b.hx: no foes(1) in a painter) */
{const hy=[];for(const [a,b] of PR){fresh({d:2,w:[a,b]});const B0=sea(3);P.x=1000;frames(.2);B0.st.in=1;B0.st.cd=1e7;P.x=1280;P.y=G-60;frames(.3,()=>{gs.oqT=1e6});for(const o of B0.tg)o.hp=o.mh=1e7;
  let hx=1,n=0;P.f=1;cboGo(a,b);const nT=CBO.q&&CBO.q.T?CBO.q.T.length:-1,nL=CBO.L.length;frames(6,()=>{P.hp=P.mh;gs.oqT=1e6;if(CBO.on){const mark={m:1};B0.hx=mark;cboDraw(0);cboDraw(1);if(B0.hx!==mark)hx=0;B0.hx=null;n++}return P.sk0!=='cbo'});
  if(nT!==1||!hx||P.sk0==='cbo')hy.push([a+'>'+b,{places:nL,targets:nT,hx,n}])}
 rec('against the Hydra: one target for all her places, and drawing leaves her books alone',!hy.length,hy)}
{const src=PR.flatMap(([a,b])=>{const X=CBOX2[a*8+b]||{};return[X.p,X.m,X.d]}).concat(typeof ebSee==='function'?[ebOn,ebSee,ebAd,ebLava,ebAF,ebAK,ebARocks,ebAPlate,ebBLump,ebRock,ebShot,ebCp,ebCh,ebDy,ebCloud,ebDIm]:[]).map(String).join('\n');
 rec('no rnd(), Math.random, getImageData or shadowBlur in them',src.length>2000&&!/\brnd\(|Math\.random|getImageData|shadowBlur/.test(src),src.length)}
/* the painters ask nobody for the list of enemies and leave what he carries alone: the lists are made in the way (ebSee) */
{const pics=PR.map(([a,b])=>String((CBOX2[a*8+b]||{}).d||'')).join('\n');rec('no painter calls foes(), cboAll(), cboFoes() or eaEv(), none writes P.w or SAVE.wl',pics.length>2000&&!/\bfoes\(|cboAll\(|cboFoes\(|eaEv\(|P\.w\s*=[^=]|SAVE\.wl\s*=[^=]/.test(pics),pics.length)}
/* what is painted ahead is in the store that kbHeal frees (cwIm, cboSk): each w-entry gives a canvas */
{let ok=1,n=0;for(const [a,b] of PR)for(const f of (CBOX2[a*8+b]||{}).w||[]){const im=f();n++;if(!im||!im.getContext||!(Object.values(cwIm).includes(im)||Object.values(cboSk).includes(im)))ok=0}rec('pictures painted ahead lie in cwIm or cboSk',ok&&n>=5,n)}
rec('no error',!errs().length,errs());
}catch(e){rec('THE TEST THREW',false,String(e&&e.stack||e).slice(0,900))}
{const out={steps:BH.steps,data:BH.data,errors:errs()};window.__noCamp=1;const p=document.createElement('pre');p.id='__t';p.textContent='B64['+btoa(unescape(encodeURIComponent(JSON.stringify(out))))+']';document.body.appendChild(p)}
})();
