/* crab-moves (2.10.0): the Bell Crab picks better attacks. The owner, 2026-12-28: "give crab more effective move and remove the ones that are no".
The pick table (never snap, spin or pounce), the leap-snap nip (blue, follows the hero, a parry staggers the crab), the charge that comes back
in phase 2, and that the slowest hero can answer both. Section 6 (the owner, 2026-12-29: "the problem with these low dashes is it never hits the
player,"): the charge's lane is 90 high and the Crab ducks claw first; who starts to swim up 0.25 s after the warning gets over it, who starts
0.45 s after it, or never, is hit. Fails on 2.9.1. */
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
/* crab-moves (2.10.0): the Bell Crab's new pick table, the leap-snap 'nip' (blue, follows the hero, a parry staggers the crab), the charge that comes back in
   phase 2, the charge's lane as high as the raised claw (90 px), and that the slowest hero can answer both. Fails on 2.9.1 (snap, spin and pounce are still picked, there is no nip). */
size(560,3);
const DT=1/120,has=typeof OQC!=='undefined'&&!!OQC.nip;
const crab=(d,w,p2)=>{fresh({d:d===undefined?2:d,w:[w||0,(w||0)===1?0:1]});const b=sea(1),st=b.st;st.cd=1e9;if(p2){b.oqcO.hp=b.oqcO.mh*.5;st.ph=2;st.crk=0}P.x=400;P.y=G;ticks(.3);P.hp=P.mh;P.st=P.ms;return b};
const force=(b,k)=>{const st=b.st;st.cd=1e9;st.k=st.last=k;st.tc=k==='nip'||k==='slam'||k==='snap'?'w':k==='toll'?'r':'s';st.f=P.x<st.x?-1:1;st.v2=0;st.stg=0;oqcWind(b);return st.w};
const slow=()=>{P.spd=97.1/wtSpd()};
/* ---- 1. the pick table: which attacks the crab chooses, by where the hero is, in both phases ---- */
{const got={},pick=(lab,p2,hx,hy)=>{const b=crab(2,0,p2),st=b.st,s={};for(let i=0;i<160;i++){st.s='idle';st.x=700;st.y=G-OQC.hy;st.n=10;st.tn=10;st.last=i%2?'bub':'';P.x=hx;P.y=hy;gs.oqW.length=0;oqcPick(b);s[st.k]=1}gs.oqW.length=0;got[lab]=Object.keys(s).sort().join()};
 for(const p2 of [0,1]){const q='phase '+(p2+1)+' ';pick(q+'near',p2,640,G);pick(q+'far',p2,300,G);pick(q+'mid water',p2,640,G-90);pick(q+'high',p2,640,G-200)}
 note('picked',got);const all=Object.values(got).join();
 rec('snap, spin and pounce are never picked any more',!/snap|spin|pnc/.test(all),got);
 rec('near the floor: nip, slam, bubbles, charge; far away: charge, bubbles, nip; a swimming hero: bubbles and nip only (both phases)',
  [0,1].every(p=>{const q='phase '+(p+1)+' ';return got[q+'near']==='bub,chg,nip,slam'&&got[q+'far']==='bub,chg,nip'&&got[q+'mid water']==='bub,nip'&&got[q+'high']==='bub,nip'}),got);
 const b=crab(2,0,0),st=b.st;st.n=20;st.tn=10;st.s='idle';oqcPick(b);rec('the toll still comes every sixth attack',st.k==='toll',{k:st.k})}
if(!has)rec('there is a leap-snap (OQC.nip)',false,'no OQC.nip');
else{const N=OQC.nip;
 /* ---- 2. the leap-snap: blue, follows the hero until N.lock before it goes off, also up; the claw ends on the circle ---- */
 {const b=crab(2,0,0),st=b.st;P.x=560;P.y=G;const w=force(b,'nip');
  rec('nip is a blue warning of '+N.t+' s: longer than the longest heavy swing under water (1.3 s), and no shorter than the old snap',w&&w.k==='w'&&!w.unb&&w.m===N.t&&N.t>=1.5&&N.t>=OQC.snap.t,{k:w&&w.k,m:w&&w.m});
  let far=0;K.a=1;K.w=1;ticks(N.t-N.lock-.02,()=>{far=Math.max(far,Math.hypot(w.x-P.x,w.y-(P.y-26)))});const moved=Math.hypot(P.x-560,P.y-G);
  rec('its circle follows a swimming hero, sideways and up, never more than 40 px ahead of them',moved>120&&far<=40&&w.y<G-100,{moved,far,y:w.y});
  ticks(.04);const lx=w.x,ly=w.y;keysUp();K.d=1;ticks(N.lock-.06);rec('it stands still '+N.lock+' s before it goes off',w.x===lx&&w.y===ly&&!w.done,{lx,x:w.x});keysUp()}
 for(const [lab,hx,hy,p2] of [['floor',400,G,0],['mid water',430,G-130,0],['ceiling',610,OQ_TOP,0],['left corner',24,G-60,0],['right corner',WW-22,G-200,1],['phase 2, floor',420,G,1]]){
  const b=crab(2,0,p2),st=b.st,hold=()=>{P.x=hx;P.y=hy;P.vy=0;P.hp=P.mh};hold();frames(1.2,hold);const w=force(b,'nip');let lo=1e9,hi=-1e9;ticks(N.t-.02,()=>{hold();lo=Math.min(lo,st.x);hi=Math.max(hi,st.x)});
  hold();frames(1/60,hold);at('nip lands: '+lab,w.x,w.y,300);ticks(.06,()=>{P.x=hx;P.y=hy;P.vy=0});const cx=st.x+st.f*N.ox,cy=st.y+st.ndy;
  rec('nip, hero at the '+lab+': the claw ends on the circle, the circle on the hero, and it hurts; the crab stays inside the level',Math.hypot(cx-w.x,cy-w.y)<4&&w.done&&w.res===1&&Math.abs(w.x-hx)<=8&&Math.abs(w.y-(hy-26))<=8&&lo>=90&&hi<=WW-90&&st.y>=OQ_TOP,{cx,cy,wx:w.x,wy:w.y,res:w.res,lo,hi,y:st.y});
  frames(.12,()=>{P.x=hx;P.y=hy;P.vy=0});at('just after: '+lab,w.x,w.y,300);
  let t=0;ticks(4,()=>{t+=DT;return st.s==='idle'});rec('after it ('+lab+') the crab is back on the sea floor',st.s==='idle'&&st.y===G-OQC.hy,{s:st.s,y:st.y,t})}
 /* ---- 3. guard and parry; a parry staggers the crab ---- */
 for(const hy of [G,G-140]){const lab=hy===G?'on the floor':'swimming';let b=crab(2,0,0),st=b.st;const hold=()=>{P.y=hy;P.vy=0};P.x=560;hold();let w=force(b,'nip');K.f=1;ticks(w.m+.05,hold);const r1=w.res,h1=P.hp===P.mh;keysUp();
  b=crab(2,0,0);st=b.st;P.x=560;hold();w=force(b,'nip');ticks(w.m-.06,hold);K.f=1;ticks(.12,hold);const r2=w.res,h2=P.hp===P.mh;keysUp();
  rec('nip, hero '+lab+': a held guard stops it (stamina only), a guard raised in the last moment parries it',r1===3&&h1&&r2===2&&h2,{r1,r2,h1,h2});
  rec('a parried nip staggers the crab ('+lab+')',st.s!=='wind'&&st.stg>1,{s:st.s,stg:st.stg});
  let t=0;ticks(8,()=>{t+=DT;return st.s==='idle'});rec('and the opening after it is more than a second longer than the plain pause ('+lab+')',t>OQC.rest[0]+1,{t})}
 /* ---- 4. fair: the slowest hero (97 px a second), who began a heavy swing the moment the warning began, still answers it: the guard goes up when the swing ends.
         Axe, bow (the longest swing), sword; Hard and God; standing, swimming on, swimming up; floor, open water, ceiling, corners, beside a pillar ---- */
 {const bad=[];let n=0,slack=9;
  for(const d of [2,3])for(const wp of [2,3,0])for(const [hx,hy] of [[514,G],[430,G-130],[610,OQ_TOP+4],[24,G],[WW-24,G-80],[520,G-40]])for(const mo of ['still','on','up']){
   const b=crab(d,wp,d===3),st=b.st;weapon(wp);slow();P.x=hx;P.y=hy;P.vy=0;ticks(.05,()=>{P.x=hx;P.y=hy;P.vy=0});P.hp=P.mh;P.st=P.ms;
   const w=force(b,'nip');D.r=.1;let t=0,sw=0,up=0,brk=0;
   ticks(w.m+.3,()=>{t+=DT;if(P.act)sw=1;if(sw&&!P.act&&!P.sk0){keysUp();K.f=1;if(!up&&P.blk)up=t}else if(mo==='on')K.d=1;else if(mo==='up')K.w=1;if(P.stun>0)brk=1;return w.done&&t>w.m+.1});keysUp();n++;
   if(up)slack=Math.min(slack,w.m-up);if(P.hp<P.mh||!sw||brk||!(w.res===2||w.res===3))bad.push([DIFN[d],wp,hx,hy,mo,w.res,sw,brk])}
  note('nip: least time between the guard going up and the claw',r2(slack));
  rec('fair: the slowest hero, at the start of a heavy swing, guards every nip ('+n+' cases), with at least 0.2 s to spare',bad.length===0&&slack>=.2,{bad:bad.slice(0,8),slack})}
 /* the same with every weapon there is (floor, Hard): 0 sword 1 spear 2 axe 3 bow 4 daggers 5 rapier 6 trident 7 the hidden one, and bare fists */
 {const bad=[];for(const wp of [0,1,2,3,4,5,6,7,'fists']){const b=crab(2,wp==='fists'?4:wp,0),st=b.st;weapon(wp);slow();P.x=514;P.y=G;ticks(.05);P.hp=P.mh;P.st=P.ms;const w=force(b,'nip');D.r=.1;let t=0,sw=0;
   ticks(w.m+.3,()=>{t+=DT;if(P.act)sw=1;if(sw&&!P.act&&!P.sk0){keysUp();K.f=1}return w.done&&t>w.m+.1});keysUp();if(P.hp<P.mh||!sw||w.res!==3)bad.push([wp,w.res,sw])}
  rec('fair: with each of the nine weapons the slowest hero, at the start of a heavy swing, guards the nip',bad.length===0,bad)}
 /* for the record: a hero who is not in a swing gets out without the guard by turning back when the circle stands still */
 {let out=0,n=0;for(const dir of [-1,1]){const b=crab(2,0,0),st=b.st;P.x=500;P.y=G;const w=force(b,'nip');ticks(w.m+.1,()=>{keysUp();K[(w.t>N.lock?dir>0:dir<0)?'d':'a']=1});keysUp();n++;if(P.hp===P.mh)out++}
  note('a hero who swims on and turns back when the circle stops gets out without a guard (of '+n+')',out)}
 /* ---- 5. phase 2: a charge that missed comes back once, with a whole warning; phase 1: it does not ---- */
 {const one=(p2,esc,wp,d)=>{const b=crab(d||2,wp||0,p2),st=b.st;if(wp!==undefined){weapon(wp);slow()}st.x=560;b.oqcO.oqx=560;P.x=514;P.y=G;ticks(.2);P.hp=P.mh;const w1=force(b,'chg');if(esc)D.r=.1;let w2=null,t=0,hurts=0,hp=P.hp,sn=0;
   ticks(8,()=>{t+=DT;if(esc){K.w=P.y>G-100?1:0}if(st.w&&st.w!==w1&&!w2){w2=st.w;if(esc)D.r=.1;if(!sn&&!esc){sn=1}}if(P.hp<hp){hurts++;hp=P.hp}return st.s==='rest'});keysUp();return{w2,hurts,m:w2&&w2.m,loss:(P.mh-P.hp)/P.mh,b}};
  const a=one(1,1),c=one(0,1),e=one(1,0);
  rec('phase 2: a charge the hero swam over turns and comes once more, warned for the whole '+OQC.chg.t+' s, purple, and then it rests',!!a.w2&&a.m>=OQC.chg.t&&a.w2.k==='s'&&a.b.st.v2===2,{m:a.m});
  rec('phase 1: a charge that missed does not come back',!c.w2,{});
  rec('a charge that hit does not come back: one use never hurts twice',!e.w2&&e.hurts===1,{hurts:e.hurts,w2:!!e.w2});
  const bad=[];for(const d of [2,3])for(const wp of [2,3,0]){const r=one(1,1,wp,d);if(r.hurts||!r.w2)bad.push([d,wp,r.hurts])}
  rec('fair: the slowest hero, in a heavy swing at each of the two warnings, swims over the charge and its return (3 weapons, Hard and God)',bad.length===0,bad);
  /* ---- 6. the charge has teeth (the owner, 2026-12-29: "the problem with these low dashes is it never hits the player,"): the lane is as high as the ducked crab's raised claw ---- */
  {const up=(R,slowH,wp,swing,p2,dist)=>{const b=crab(2,wp||0,p2),st=b.st;if(wp!==undefined)weapon(wp);if(slowH)slow();st.x=560;b.oqcO.oqx=560;P.x=560-(dist||150);P.y=G;ticks(.2);P.hp=P.mh;const w=force(b,'chg');if(swing)D.r=.1;let t=0;ticks(w.m+.6,()=>{t+=DT;K.w=t>=R?1:0;return st.s==='rest'});keysUp();return{hurt:P.hp<P.mh?1:0,h:w.h-10,w}};
   const a=up(.25),c=up(.45),n=up(99);
   rec('the charge\'s lane is OQC.chg.h = 90 px high (60 until now), still purple and warned for 1.2 s',OQC.chg.h===90&&a.h===90&&a.w.k==='s'&&a.w.m>=1.2,{h:a.h,m:a.w.m});
   rec('a hero who starts to swim up 0.25 s after the warning gets over it; one who starts after 0.45 s, or never, is hit',!a.hurt&&c.hurt&&n.hurt,{a:a.hurt,c:c.hurt,n:n.hurt});
   const bad=[];for(const d of [150,250,400])for(const p2 of [0,1])for(const wp of [2,3,0])for(const lag of [0,.2]){const r=up(lag,1,wp,1,p2,d);if(r.hurt)bad.push([d,p2,wp,lag])}
   rec('fair: the slowest hero, in a heavy swing from the start of the warning, swims over it even when they begin 0.2 s late (near, middle, far; both phases; axe, bow, sword)',bad.length===0,bad);
   /* at the wall and in the corner: up is the way out there too */
   const bw=[];for(const [cx,hx] of [[90,40],[WW-90,WW-40],[300,30],[700,WW-30]])for(const lag of [0,.2]){const b=crab(2,2,0),st=b.st;weapon(2);slow();st.x=cx;b.oqcO.oqx=cx;P.x=hx;P.y=G;ticks(.2);P.hp=P.mh;const w=force(b,'chg');D.r=.1;let t=0;ticks(w.m+.6,()=>{t+=DT;K.w=t>=lag?1:0;return st.s==='rest'});keysUp();if(P.hp<P.mh)bw.push([cx,hx,lag])}
   rec('fair: pinned at a wall or in a corner the slowest hero in a heavy swing still swims over it',bw.length===0,bw);
   /* picture: the ducked crab, its claw raised and open, and the edge of what hurts painted over it */
   {const b=crab(2,0,0),st=b.st;st.x=640;const hold=()=>{P.x=330;P.y=G-96;P.vy=0;P.hp=P.mh};hold();frames(1,hold);const w=force(b,'chg'),B={x:w.x,y:w.y,w:w.w,h:w.h};
    const edge=()=>{const k=cv.width/W;g.save();g.setTransform(k,0,0,k,0,0);g.strokeStyle='#ffffff';g.lineWidth=1.5;g.setLineDash([6,4]);g.strokeRect(B.x-cam,B.y-camY,B.w,B.h);g.restore()};
    frames(1.19,hold);edge();at('charge: just before it runs, with the edge of what hurts',st.x-40,G-80,340);frames(.14,hold);edge();at('charge: running, with the edge of what hurts',st.x-40,G-80,340);
    rec('while it charges the crab is ducked by OQC.chg.sq',OQC.chg.sq>=20,{})}}
  /* picture: the return under way */
  {const b=crab(2,0,1),st=b.st;st.x=560;P.x=514;P.y=G-200;frames(.1,()=>{P.y=G-200;P.vy=0});const w1=force(b,'chg');frames(OQC.chg.t+OQC.chg.ad+.1,()=>{P.y=G-140;P.vy=0;P.hp=P.mh;return st.w!==w1&&st.s==='wind'});P.y=G-140;frames(.7,()=>{P.y=G-140;P.vy=0});snap('phase 2: the charge missed, it has turned and warns again')}}
}
rec('no error',!errs().length,errs());
}catch(e){rec('THE TEST THREW',false,String(e&&e.stack||e).slice(0,900))}
{const out={steps:BH.steps,data:BH.data,errors:errs()};window.__noCamp=1;const p=document.createElement('pre');p.id='__t';p.textContent='B64['+btoa(unescape(encodeURIComponent(JSON.stringify(out))))+']';document.body.appendChild(p)}
})();
