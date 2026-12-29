/* A great beast is one enemy for a weapon combo (2.7.3) */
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
/* A great beast is ONE enemy for a weapon combo. The owner, 2026-12-28: "also some duo atks will do a heck ton of damage against large enies could you make it so that
   no mater the hitbox they have a set damage of one enmie". The Hydra is some twenty places a blow can land on; a combo took the six nearest for six enemies and gave her
   up to three and a half times what one enemy gets (Storm's Rage with the rapier: 2,225 in place of 628). */
const pool=()=>{const l=[];if(gs.oqB)for(const o of gs.oqB.tg)l.push(o);for(const e of enemies)if(!l.includes(e))l.push(e);return l};
const run=(a,b,setup)=>{fresh({d:2,w:[a,b]});setup();noDraw(1);const L=pool();for(const o of L){o.hp=o.mh=1e7}if(gs.oqB)gs.oqT=1e6;const hp0=L.map(o=>o.hp);let pops0=pops.length;P.f=1;cboGo(a,b);const tot=CBO.tot,n=CBO.L.length,parts=CBO.L.filter(o=>o.oqPt).length,str=CBO.pts.filter(p=>p.o&&!p.nd).length;
 frames(6,()=>{P.hp=P.mh;if(gs.oqB)gs.oqT=1e6;for(const e of enemies){if(!e.oq){e.cd=9;e.s='idle'}}return P.sk0!=='cbo'});noDraw(0);return{tot,each:L.map((o,i)=>hp0[i]-o.hp),got:L.reduce((s,o,i)=>s+hp0[i]-o.hp,0),n,parts,str}};
const one=()=>{isle(6,{goal:'clear',th:'meadow',name:'T'});enemies=[];cleared=false;frames(.1);foe('brute',P.x+90)},
 two=()=>{isle(6,{goal:'clear',th:'meadow',name:'T'});enemies=[];cleared=false;frames(.1);foe('brute',P.x+90);foe('brute',P.x+210)},
 hyd=x=>()=>{const b=sea(3);P.x=1000;frames(.2);b.st.in=1;b.st.cd=1e7;P.x=x;if(x>1100)P.y=G-60;frames(.3,()=>{gs.oqT=1e6})},
 crab=()=>{const b=sea(1);b.st.cd=1e7;P.x=gs.oqB.tg[0].x-140;frames(.3,()=>{gs.oqT=1e6})};
const near=(a,b)=>Math.abs(a-b)<=Math.max(1.5,b*.012);
/* every weapon strikes once and moves once; four pairs with ready-made strikes and eight with an attack of their own.
   ONE: the attacks of the hidden weapon of 2.11.0 draw ONE figure per enemy (one loop of thread, one line of the signature: never one per place of a great beast), so
   their strikes before the great moment all land on one place of hers; two of them are in this list, and each still strikes her at least twice */
const PAIRS=[[7,5],[5,7],[0,5],[5,0],[0,1],[3,4],[6,7],[2,3],[4,0],[1,6],[0,2],[2,4]],ONE=[7*8+5,5*8+7],bad=[],tab={};
for(const[a,b]of PAIRS){const k=WP[a].n+' + '+WP[b].n,o=run(a,b,one),h=run(a,b,hyd(1280)),f=run(a,b,hyd(1000)),c=run(a,b,crab);tab[k]=[Math.round(o.tot),Math.round(o.got),Math.round(h.got),Math.round(f.got),Math.round(c.got),h.parts,h.str];
 if(!near(o.got,o.tot))bad.push([k,'one enemy',o.got,o.tot]);if(!near(h.got,h.tot))bad.push([k,'the Hydra, close',h.got,h.tot]);if(!near(f.got,f.tot))bad.push([k,'the Hydra, from afar',f.got,f.tot]);if(!near(c.got,c.tot))bad.push([k,'the Bell Crab',c.got,c.tot]);
 if(ONE.includes(a*8+b)?!(h.parts>=3&&h.str>=2):!(h.parts>=3&&h.str>=3))bad.push([k,ONE.includes(a*8+b)?'one figure, and it strikes her at least twice':'the strikes still land all over her',h.parts,h.str])}
note('pair: planned, one enemy, the Hydra close, the Hydra from afar, the crab; places of hers among the six, strikes on her',tab);
rec('a combo gives the Hydra what it gives one enemy, whichever of her places its strikes land on, in twelve pairs',!bad.length,bad);
/* and every one of the 56 orders, against her close up: none has a way of its own past the rule */
{const off=[];for(let a=0;a<8;a++)for(let b=0;b<8;b++)if(a!==b){const h=run(a,b,hyd(1280));if(!near(h.got,h.tot))off.push([WP[a].n+' + '+WP[b].n,Math.round(h.got),Math.round(h.tot)])}
 rec('all 56 orders give the Hydra exactly one enemy\'s damage',!off.length,[off.length,off.slice(0,6)])}
/* two enemies are still two */
{const r=run(7,5,two);rec('two enemies still get one enemy\'s damage each',r.each.length===2&&r.each.every(v=>near(v,r.tot)),r)}
/* her awake head alone takes it: the others sleep on, and the number of heads beaten does not change */
{const r=run(5,7,hyd(1280)),b=gs.oqB;rec('only the head that is awake loses health',near(r.each[0],r.tot)&&r.each.slice(1).every(v=>v===0),r.each)}
/* a light blow on her neck still counts a quarter less, as the owner set it: only the combos share one enemy's damage out themselves */
{fresh({d:2,w:[0,1]});hyd(1280)();const b=gs.oqB,z=b.pz.find(q=>!q.off&&q.oqz),h=b.tg[0];h.hp=h.mh=1e7;hurtFoe(z,100,'L');rec('an ordinary blow on her body still counts '+OQH.PART,near(1e7-h.hp,100*OQH.PART),1e7-h.hp)}
rec('no error',!errs().length,errs());
}catch(e){rec('THE TEST THREW',false,String(e&&e.stack||e).slice(0,900))}
{const out={steps:BH.steps,data:BH.data,errors:errs()};window.__noCamp=1;const p=document.createElement('pre');p.id='__t';p.textContent='B64['+btoa(unescape(encodeURIComponent(JSON.stringify(out))))+']';document.body.appendChild(p)}
})();
