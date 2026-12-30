/* weapon combos, part 1 (the owner, 2026-12-25: "while holding G press the 2 weapon slot or 1 ... you will perform a combined atk. It will put both weapon's Gs on cooldown
   and the cooldown will be 30% more than normal"): every one of the 56 starts through the keys, runs, cannot be hurt, strikes only when its picture strikes, does the planned
   damage (1.15 times both held skills, a third of it in the great moment), ends by itself where it began with both recharges 1.3 times as long, and leaves nothing behind */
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

rec('the build has the combos',typeof cboGo==='function'&&CBONM.length===8);
fresh({d:1,w:[0,1],armor:[]});heldTip=1;cboTip=1;let dn=0;const bad=[],names=new Set(),times=[];
const run=(a,b)=>{const tag=a+'>'+b,fail=(w,i)=>bad.push([tag,w,i]);empty();SAVE.wl=[a,b];P.w=a;stats();P.dg=2;P.srX=null;P.cds=P.cds.map(()=>0);P.cdt=P.cdt.map(()=>0);if(typeof bqFill==='function')bqFill();P.crit=0;P.x=500;frames(.1);
 const es=[['zombie',95],['skeleton',170],['zombie',-110]].map(([t,x])=>{const e=foe(t,P.x+x);e.hp=e.mh=1e6;e.ng=99;e.dx0=x;return e}),calm=()=>{P.crit=0;for(const e of es){e.tm=9;e.s='idle';if(a!==6)e.x=500+e.dx0}   /* (the trident drags them: also with its two waves) */eshots=[];zones=[]};
 down('g');let n=0;while(!P.hk&&n++<240){calm();frames(1/60)}if(!P.hk){fail('no held skill',P.sk0);up('g');return}calm();frames(.05);
 P.x=clamp(P.x,300,700);for(const e of es)e.x=P.x+e.dx0;const x0=P.x;hit('2');n=0;while(P.sk0!=='cbo'&&n++<12)frames(1/60);if(P.sk0!=='cbo'){fail('did not start',{sk:P.sk0,hk:P.hk});up('g');return}
 knives=[];if(typeof RAA!=='undefined')RAA.length=0;pw=[];const c=CBO,D=c.D,tf=c.tf,plan=CBOK*(CBOH[a]+CBOH[b])*(a+b===13&&a*b===42?.7:1),   /* 2.12.0: the share of Storm's Rage with the trident is .7 (it was .45; the owner, 2026-12-29: "current trident duo atk is nerfed a bit too much") */
 d0=ST.dealt,hp0=P.hp,c0=[P.cds[a],P.cds[b]],first=Math.min(...c.pts.filter(p=>p.d>0).map(p=>p.t));names.add(CBONM[a][b]);if(!(a+b===13&&a*b===42))times.push(D);
 if(Math.abs(c.tot-plan)>.01)fail('plan',c.tot);   /* 2.7.2: Storm's Rage with the trident 55% less, the owner: "nerf it by 55% less damage" */
 if(!(D>=1.8&&D<=(a===7&&b===6?3.4:a===6&&b===7?4:2.85)))fail('length',D);   /* dlg, 2026-12-25: the owner's own two (Storm's Rage with the trident) may be longer: up to 3.4 s, and 4 s for the beam of two seconds */if(Math.abs(c0[0]-HCD[a]*P.cdm*1.3)>.2||Math.abs(c0[1]-HCD[b]*P.cdm*1.3)>.2)fail('recharges',c0);
 let t=0,early=0,atf=-1,hid=0;noDraw(1);while(P.sk0==='cbo'&&t<5.2){calm();const bd=ST.dealt;if(dn++%4===0){noDraw(0);frames(1/60);noDraw(1)}else frames(1/60);t+=1/60;
  if(ST.dealt>bd&&CBO.on&&CBO.t<first-.03)early++;if(atf<0&&CBO.on&&CBO.t>=tf-.035&&CBO.t<tf)atf=(ST.dealt-d0)/P.mul/3;if(t>.5&&t<.6){hurtP(40);if(P.hp<hp0)fail('was hurt',P.hp)}if(CBO.on&&CBO.hide)hid++;if(P.act)fail('acted',P.act)}
 noDraw(0);up('g');const got=(ST.dealt-d0)/P.mul/3;
 if(P.sk0||CBO.on)fail('did not end',{sk:P.sk0,t});if(t<D-.05||t>D+.5)fail('ended at',{t,D});   /* the blows' hit-stop holds the game still for moments: up to half a second in all */if(early)fail('damage before a strike',early);
 if(Math.abs(got-plan)>plan*.1)fail('damage',{got,plan});if(atf>=0&&Math.abs(atf-plan*2/3)>plan*.1)fail('before the great moment',{atf,want:plan*2/3});
 if(Math.abs(P.x-x0)>2)fail('moved',{x:P.x,x0});if(P.w!==a)fail('weapon',P.w);if(CBO.pts.length||CBO.cp.length)fail('left behind',CBO.pts.length);if(cboDrawP()!==false)fail('hero not drawn the usual way',1);if(P.hp<hp0)fail('hurt',P.hp);
 frames(.3);if(P.sk0||P.act)fail('busy afterwards',P.sk0)};
for(let a=0;a<8;a++)for(let b=0;b<8;b++)if(a!==b)run(a,b);
rec('all 56 start, run, do their damage at the right moments and end clean',!bad.length,bad.slice(0,8));
rec('56 names, each its own',names.size===56,names.size);rec('each lasts 1.8 to 2.85 s',Math.min(...times)>=1.8&&Math.max(...times)<=2.85,[Math.min(...times),Math.max(...times)]);
rec('no list grew',fx.length<700&&pops.length<80&&knives.length<40&&timers.length<40&&(typeof THP==='undefined'||THP.length<9),{fx:fx.length,pops:pops.length,kn:knives.length,tm:timers.length});
/* no dice in this block: recorded fights stay as they were */
{const src=[cboKey,cboGo,cboStep,cboEnd,cboDraw,cboDrawP,cboPose,cboPt,cboSt,cboBurst,cboShards,cboRose,cboWp,cboArt,cboCopy,cboPuff,cboBank,...(typeof cboHurt==='function'?[cboHurt,cboWho]:[]),...(typeof cbwDraw==='function'?[cbwDraw,cbwUp,cbwBand,cbwFlat,cbwAt,...CBW]:[]),...CBOP,...CBOM,...CBOD,...CBOS,...Object.values(CBOX2).flatMap(o=>[o.p,o.m,o.d]),...(typeof dlSheet==='function'?[dlSheet,dlCrown,dlRing,dlSurf,dlTwine,dlWave,dlBeam,dlStrand,dlSlabs,dlSky]:[]),...(typeof cqTower==='function'?[cqTower,cqArc,cqWheel,cqShot,cqTh,cqHop,cqCartW,cqLegs,cqWp]:[]),...(typeof cwDisc==='function'?[cwDisc,cwKn,cwShA,cwSil,cwSplit,cwChain,cwCrack,cwVeil,cwAxS,cwBack,cwWp]:[])].map(f=>String(f)).join('\n');
 rec('no rnd(), Math.random, getImageData or shadowBlur in the combos',!/\brnd\(|Math\.random|getImageData|shadowBlur/.test(src),src.length)}
rec('no error',!errs().length,errs());

}catch(e){rec('THE TEST THREW',false,String(e&&e.stack||e).slice(0,900))}

{const out={steps:BH.steps,data:BH.data,errors:errs()};window.__noCamp=1;const p=document.createElement('pre');p.id='__t';p.textContent='B64['+btoa(unescape(encodeURIComponent(JSON.stringify(out))))+']';document.body.appendChild(p)}
})();
