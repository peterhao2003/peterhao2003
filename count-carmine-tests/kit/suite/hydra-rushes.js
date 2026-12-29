/* hydra-rushes (2.10.0): the Hydra moves more and has two rush moves. The owner, 2026-12-28: "give crab more effective move and remove the ones
that are no give that to hydra", "alalso make hydra move more and have more rush moves". Tail, whirl and sweep are in no loop any more; the ram
(purple) and the dart (blue: a head shoots out along a line) took their places; bite, bash, frenzy and dart aim at where the hero will be; she
backs off and comes again. The ram AIMS since the second round (the owner, 2026-12-29: "the problem with these low dashes is it never hits the
player,"): while she draws back her head and the marked lane follow the height the hero will have, 1 s before she runs the lane stands still,
then the head's band at that height and her chest on the floor hurt where they are drawn. Its fairness is measured here and replaces the old
rule for purple shapes for this attack: from every place there is a way out by swimming once the lane stands (up, or down from under the
surface), who hangs there or swims straight on is hit. Who is hit, her bounds and the pillars, how far she travels. Fails on 2.9.1. */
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
/* hydra-rushes (2.10.0): the Hydra moves more and has two rush moves. The owner, 2026-12-28: "give crab more effective move and remove the ones that are no
   give that to hydra", "alalso make hydra move more and have more rush moves".
   The loops: tail, whirl and sweep are out, ram and dart are in. The ram: purple, she draws back and runs along the floor, never past OQM.LIM, three pillars stay,
   it hurts where her head and chest are and nowhere else, and the sand she ploughs up runs on. The dart: blue, the head flies along a line through the hero's place.
   Both can be answered by the slowest hero (97 px a second) who has just begun the longest heavy swing. Bite and bash aim at where a swimming hero will be.
   She travels clearly more per minute than in 2.9.1. No error, no "not a number". */
size(800,2);
const DTT=1/120,over=w=>!!w.done&&!(w.last>0),M=OQM,slowW=WP.map((q,i)=>[q.H.t,i]).filter(q=>q[1]!==3).sort((m,n)=>n[0]-m[0])[0][1];
const safe=()=>{P.hp=P.mh;gs.oqT=999};
/* stage i+1 (head i awake), she stands at x, the hero at hx, hy; slow: the slowest hero there is with the slowest weapon; quiet: she does nothing by herself */
const at=(i,x,hx,hy,slow)=>{fresh({d:2,w:[slow?slowW:0,1]});const b=sea(3);b.st.in=1;b.st.cd=1e9;ticks(.1,safe);for(let j=0;j<i;j++){b.tg[j].hp=1;hurtFoe(b.tg[j],5,'X');ticks(3.4,safe);gs.oqDr=[]}
 for(const h of b.st.hd)h.rr=h.wk=0;b.st.wa.rc=null;oqmPut(b,x,0,0);b.st.wa.far=x;b.st.wa.v=M.v=0;for(const f of b.st.wa.ft){f.x=x;f.s=f.l=f.air=0}oqmCrush(b);
 if(slow){P.w=slowW;stats();P.spd=97.1/wtSpd()}P.x=hx;P.y=hy===undefined?G:hy;P.vy=0;P.hp=P.mh;P.st=P.ms;P.hurt=0;ticks(.5,()=>{safe();P.x=hx;P.y=hy===undefined?G:hy;P.vy=0});P.hurt=0;return b};
const awake=b=>b.st.hd.find(h=>h.m===1),go=(b,k)=>{const h=awake(b);oqhGo(b,h,k);return h.a};
const swingH=()=>{press('r');ticks(.05);rel('r')},upOut=w=>{if(P.act)return;K.w=1;if(P.y>w.y-6&&!(D.w>0)&&P.vy>-60)D.w=.15};

/* ---- 1. the loops ---- */
{const L=[...(OQH.PAT||[]),OQH.RAGE||[]],all=new Set([].concat(...L));
 rec('ram and dart are in every loop; tail, whirl and sweep are in none',L.length===4&&L.every(p=>p.includes('ram')&&p.includes('dart'))&&!['tail','whirl','sweep'].some(k=>all.has(k)),L);
 rec('every loop still has the roar to hide from, the Biter still begins with a bite, and no attack repeats at once (also from the end to the beginning)',L.every(p=>p.includes('hide')&&p.every((k,i)=>k!==p[(i+1)%p.length]))&&OQH.PAT[0][0]==='bite',L);
 rec('every attack of a loop has its numbers, the distance she wants, two sounds; the two new ones a first-time hint',[...all].every(k=>OQH.A[k]&&M.GD[k]>0&&SFX['oqh_'+k+'_wind']&&SFX['oqh_'+k+'_hit'])&&!!OQH.A.ram&&!!OQH.A.dart&&typeof OQHSAY!=='undefined'&&!!OQHSAY.ram&&!!OQHSAY.dart,[...all]);
 rec('the attacks that left the loops are still there for the scenes and the Debug tab (numbers, sounds)',['tail','whirl','sweep'].every(k=>OQH.A[k]&&SFX['oqh_'+k+'_wind']&&SFX['oqh_'+k+'_hit']));
 rec('a new attack takes a share of health like its neighbours (.18 to .26), and every blue warning is longer than 1.3 s',OQH.A.ram&&OQH.A.dart&&[OQH.A.ram.pc,OQH.A.dart.pc].every(p=>p>=.18&&p<=.26)&&OQH.A.dart.t>1.3&&OQH.A.bite.t===1.5&&OQH.A.bash.t===1.6,{})}
if(!OQH.A.ram||!OQH.A.dart)throw new Error('this page has no ram and no dart: the rest of the test cannot run');
const AR=OQH.A.ram,AD=OQH.A.dart;

/* ---- 2. the ram: what it marks, where she goes, where it hurts ---- */
{const b=at(0,-150,900,G),a=go(b,'ram'),W0=a.ws.slice(),w=W0[0],wc=W0[1],l=a.l,x0=M.x;let back=0,lo=0,bad=0,head=0,n=0,vmax=0,px=M.x;
 rec('the ram is purple, cannot be blocked, a pillar does not help; for a hero on the floor its lane is the old one, as high as the stomp\'s landing',[w,wc].every(q=>q.k==='s'&&q.unb&&!q.hide&&q.own&&q.m===AR.t&&q.h===AR.h+12&&q.y===G-AR.h)&&AR.lk>=.35,{k:w.k,h:w.h,y:w.y,lk:AR.lk});
 rec('the lane that is marked: from where her head will stop to her chest when she has drawn back',Math.abs(w.x-(M.BX+l.x1-AR.nr))<.01&&Math.abs(w.x+w.w-(M.BX+l.xb+34))<.01&&wc.x<-9e4&&l.x1>=M.LIM[0]&&l.xb<=0,{x:w.x,w:w.w,cx:wc.x,cw:wc.w,l});
 ticks(8,()=>{safe();P.hurt=1;P.x=900;P.y=G;P.vy=0;back=Math.max(back,M.x-x0);lo=Math.min(lo,M.x);if(dtOk())vmax=Math.max(vmax,Math.abs(M.x-px)/DTT);px=M.x;
  if(w.done&&w.last>0){n++;if(Math.abs(wc.x+wc.w-(OQH.BX+34))>9||Math.abs(w.x+w.w-wc.x)>.01)bad++;const h=awake(b);if(h.x<w.x-2||h.x>w.x+w.w||h.y<w.y-4||h.y>w.y+w.h+4)head++}return !awake(b).a});
 function dtOk(){return true}
 note('ram',{from:x0,back:Math.round(back),to:Math.round(M.x),fastest:Math.round(vmax),dur:+l.dur.toFixed(2)});
 rec('she draws back first ('+Math.round(back)+' px), then runs to the place that was marked and stops there, never past her bound',back>60&&Math.abs(M.x-l.x1)<.5&&lo>=M.LIM[0]-.5&&x0-M.x>150,{back,x:M.x,x1:l.x1,lo});
 rec('while she runs, what hurts is where her head and her chest are in the picture',n>20&&bad===0&&head===0,{n,bad,head});
 rec('the ram does not count as ground gained: she may walk back from it',b.st.wa.far>M.x+100,{far:b.st.wa.far,x:M.x})}
{/* who is hit */
 const hitAt=(hx,hy,x)=>{const b=at(0,x===undefined?-60:x,hx,hy),a=go(b,'ram'),w=a.ws[0];let t=null,hits=0,hp=P.mh,wx=null,xr=1e9;ticks(8,()=>{gs.oqT=999;xr=Math.min(xr,OQH.XR);P.x=Math.min(hx,OQH.XR);P.y=hy;P.vy=0;if(P.hp<hp-1e-6){hits++;if(t===null){t=+(b.t-a.t0-AR.t).toFixed(2);wx=[Math.round(a.ws[0].x),Math.round(a.ws[0].x+a.ws[0].w)]}}P.hp=hp;P.hurt=0;return !awake(b).a});return{hx,hits,t,wx,W:a.ws,a}};
 const n1=hitAt(1360,G),n2=hitAt(1200,G),up=hitAt(1300,G-AR.h-8),far=hitAt(900,G),farUp=hitAt(900,G-AR.wh-8),out=hitAt(1056-AR.far-60,G);
 note('ramHits',{n1:[n1.hits,n1.t],n2:[n2.hits,n2.t,n2.wx],up:up.hits,far:[far.hits,far.t],farUp:farUp.hits,out:out.hits});
 rec('a hero on the floor in the lane is hit when her head gets there (the nearer one sooner), once',n1.hits===1&&n2.hits===1&&n1.t>=0&&n2.t>n1.t&&n2.wx[0]<=1210&&n2.wx[1]>=1190,{n1:[n1.hits,n1.t],n2:[n2.hits,n2.t,n2.wx]});
 rec('a hero who hangs in the water above the old lane is hit now: her head came to his height',up.hits===1,{up:up.hits});
 rec('the sand she ploughs up runs on along the floor: a hero beyond the lane is hit later, one above it or beyond its reach is not',far.hits===1&&far.t>n2.t&&farUp.hits===0&&out.hits===0,{far:[far.hits,far.t],farUp:farUp.hits,out:out.hits})}
{/* the pillars the roar needs */
 const P3=[];for(const [i,x] of [[0,0],[0,-200],[0,M.LIM[0]],[1,-300],[1,M.LIM[1]],[2,-450],[2,M.LIM[2]]]){const b=at(i,x,300,G-200),a=go(b,'ram');let lo=0;ticks(8,()=>{safe();P.x=300;P.y=G-200;P.vy=0;lo=Math.min(lo,M.x-M.LIM[i]);return !awake(b).a});
   /* and the roar right after it: the slowest hero in the longest heavy swing at her chest still reaches a pillar */
   P3.push([i,x,Math.round(M.x),gs.oqPil.length,+lo.toFixed(1)])}
 rec('wherever she starts, a ram ends inside her bound and three pillars stand',P3.every(q=>q[3]>=3&&q[4]>=-.5),P3);
 const bad=[];for(const [i,x] of [[0,-150],[2,-450]]){const b=at(i,x,0,G,1);P.x=OQH.XR;go(b,'ram');ticks(8,()=>{safe();P.x=Math.min(P.x,OQH.XR);P.y=G-200;P.vy=0;return !awake(b).a});P.x=OQH.XR;P.y=G;P.hurt=0;P.hp=P.mh;
   const a=go(b,'hide'),w=a.ws[0];swingH();const a0=P.act;ticks(9,()=>{gs.oqT=999;if(over(w))return true;const p=gs.oqPil.slice().sort((m,q)=>Math.abs(m.x-P.x)-Math.abs(q.x-P.x))[0];K.a=K.d=0;if(P.oqHid)return;if(Math.abs(p.x-P.x)<OQ_HIDR-6){if(!K.h)press('h');else rel('h')}else K[p.x>P.x?'d':'a']=1});keysUp();
   if(a0!=='H'||w.res!==4||P.hp!==P.mh)bad.push([i,x,a0,w.res,Math.round(P.x)])}
 rec('the roar right after a ram: the slowest hero, in the longest heavy swing at her chest, still hides in time',!bad.length,bad)}
{/* ---- 2b. the ram aims: the band follows the hero's height, stands still lk before she runs, and who escapes (measured: this replaces the old rule for purple shapes, for the ram only) ---- */
 {const b=at(0,-60,1150,G-60),a=go(b,'ram'),w=a.ws[0],wc=a.ws[1];const yb=hy=>clamp(hy-26-AR.h/2,OQ_TOP,G-AR.h);let f1=null,f2=null,lockY=null,moved=0,hy=G-60,cst=0;
  ticks(8,()=>{gs.oqT=999;P.hp=P.mh;P.hurt=1;const t=b.t-a.t0;hy=t<.8?G-60:t<AR.t-AR.lk+.01?G-170:G-90;P.x=1150;P.y=hy;P.vy=0;if(Math.abs(wc.y-(G-AR.h))>.01)cst++;
   if(t>.7&&t<.8)f1=w.y;if(t>AR.t-AR.lk-.1&&t<AR.t-AR.lk-.02)f2=w.y;if(t>AR.t-AR.lk+.03&&lockY===null)lockY=w.y;if(lockY!==null&&Math.abs(w.y-lockY)>.01)moved++;return !awake(b).a});
  note('ramAim',{f1,f2,lockY,want:[yb(G-60),yb(G-170)]});
  rec('while she draws back the head\'s band follows the hero\'s height; '+AR.lk+' s before she runs it stands still, also when he swims on; her chest\'s box stays on the floor',Math.abs(f1-yb(G-60))<3&&Math.abs(f2-yb(G-170))<3&&Math.abs(lockY-yb(G-170))<3&&moved===0&&cst===0,{f1,f2,lockY,moved,cst})}
 /* what a hero does -> hit or not. still: he hangs where he is until the lane stands, then swims; on: he swims one way all the time; none: he hangs there */
 const esc=(slow,i,x,dd,hy,mode)=>{const b=at(i,x,0,hy,slow);P.x=OQH.XR-dd;P.y=hy;const hx=P.x,a=go(b,'ram'),W0=a.ws.slice(),w=W0[0];
  ticks(9,()=>{gs.oqT=999;if(W0.every(over))return true;const lock=w.done||w.t<=AR.lk;K.w=K.s=0;if(mode==='none'||mode!=='onUp'&&mode!=='onDown'&&!lock){P.x=Math.min(hx,OQH.XR);P.y=hy;P.vy=0;return}
   if(mode==='onUp'||mode==='up'){K.w=1;if(P.on&&!(D.w>0))D.w=.15}else if(mode==='onDown')K.s=1;else if(P.y<w.y+w.h+52+8)K.s=1;else if(P.y>w.y+w.h+52+30)K.w=1});keysUp();return P.hp<P.mh?1:0};
 const HY=[['floor',G,'up'],['low',G-70,'up'],['middle',G-140,'up'],['high',G-190,'up'],['under the surface',OQ_TOP+50,'down'],['top',OQ_TOP+2,'down']],bad=[],idle=[],T={};
 for(const slow of [0,1])for(const dd of [0,150,300])for(const [nm,hy,way] of HY){const e=esc(slow,0,-60,dd,hy,way),n=slow?1:esc(0,0,-60,dd,hy,'none'),o=slow||nm==='floor'&&way==='up'?1:esc(0,0,-60,dd,hy,way==='up'?'onUp':'onDown');
  T[(slow?'slow ':'fast ')+dd+' '+nm]=[way,e,n,o];if(e)bad.push([slow,dd,nm,way]);if(!n||!o)idle.push([slow,dd,nm,n,o])}
 note('escape table: place -> [way out, hit if he takes it when the lane stands, hit if he hangs there, hit if he swims on that way all the time]',T);
 rec('from every place in her run there is at least one way out for a hero who starts to swim when the lane stands still: up from the floor to high in the water, down from under the surface (unarmoured and the slowest hero, 36 places)',!bad.length,bad);
 rec('a hero who hangs where he is, or swims on one way without turning, is hit',!idle.length,idle);
 {const e3=[esc(0,2,M.LIM[2],0,G-140,'up'),esc(0,2,M.LIM[2],100,G,'up'),esc(0,2,M.LIM[2],0,OQ_TOP+2,'down'),esc(0,2,M.LIM[2],60,G-140,'none')];rec('the same with the third head at her farthest place',e3.join()==='0,0,0,1',e3)}
 /* under a raised head nothing hurts until her chest is there */
 {const b=at(0,-60,0,G-200),a=go(b,'ram'),w=a.ws[0],wc=a.ws[1];let tb=null,th=null,hp=P.mh;const hx=1300;ticks(8,()=>{gs.oqT=999;const lock=w.done||w.t<=AR.lk;P.x=Math.min(hx,OQH.XR);P.y=lock?G:G-200;P.vy=0;if(w.done&&tb===null&&w.x<=hx+10)tb=b.t;if(P.hp<hp&&th===null)th=b.t;return !awake(b).a});
  rec('a hero on the floor under her raised head is not hurt by the head\'s band, only when her chest gets there',w.res===0&&wc.res===1&&tb!==null&&th!==null&&th>tb+.03,{band:w.res,chest:wc.res,d:th-tb})}
 rec('the words say the new answer: the first-time hint and How to play',/follows you/.test(OQHSAY.ram)&&/stands still/.test(OQHSAY.ram)&&/Its head follows you, then it charges along the purple lane: swim out of the lane when it stands still\./.test(oqHelpHTML(OQ_AT,OQ_DIFF)),OQHSAY.ram)}

/* ---- 3. the dart ---- */
{const b=at(0,-100,1000,G-60),a=go(b,'dart'),w=a.ws[0],n=OQH.NK[0];let off=0,k=0,far=0;
 const d0=Math.abs((1000-n[0])*a.uy-(G-86-(G+n[1]))*a.ux);
 rec('the dart is blue (block or parry), warned longer than 1.3 s; its line runs from the neck through the hero\'s place',w.k==='w'&&!w.unb&&w.m===AD.t&&w.m>1.3&&d0<3&&Math.hypot(w.x-1000,w.y-(G-86))<3,{k:w.k,m:w.m,d0,x:w.x,y:w.y});
 ticks(4,()=>{safe();P.x=1000;P.y=G-60;P.vy=0;P.hurt=1;if(w.done&&w.last>0){k++;const h=awake(b);off=Math.max(off,Math.hypot(h.x-w.x,h.y-w.y));far=Math.max(far,Math.hypot(w.x-n[0],w.y-(G+n[1])))}return !awake(b).a});
 rec('while it flies the head is where the circle is ('+off.toFixed(0)+' px apart at most), and it flies no farther than the neck reaches',k>10&&off<=18&&far<=AD.len+1&&far>AD.len-60,{k,off,far})}
{const one=(hx,hy,f)=>{const b=at(0,-100,hx,hy),a=go(b,'dart'),w=a.ws[0];let hp=P.mh;ticks(4,t=>{gs.oqT=999;if(f)f(w,a,b);else{P.x=hx;P.y=hy;P.vy=0}return over(w)});keysUp();return{res:w.res,hurt:P.hp<hp,a,w,b}};
 const s=one(1000,G-60),bey=one(1250,G-40),sideOut=one(1000,G-60,(w,a)=>{if(w.t<=AD.lk){P.x=1000;P.y=G-60-(AD.r+62);P.vy=0}else{P.x=1000;P.y=G-60;P.vy=0}});
 rec('a hero who stays on the line is hit; one who is beside it by more than the head\'s size when it flies is not',s.res===1&&s.hurt&&bey.res===1&&sideOut.res===0&&!sideOut.hurt,{s:s.res,bey:bey.res,side:sideOut.res});
 const blk=one(1000,G,(w)=>{P.x=1000;K.f=1}),par=one(1000,G,(w)=>{P.x=1000;if(w.done&&!K.f)K.f=1});
 note('dart',{block:blk.res,parry:par.res,daze:+par.b.st.hd[0].daze.toFixed(2)});
 rec('a held shield takes it, and the head stops there',blk.res===3&&!blk.hurt,{res:blk.res});
 const b=at(0,-100,1000,G,1),a=go(b,'dart'),w=a.ws[0];swingH();const a0=P.act;K.f=1;ticks(5,()=>{gs.oqT=999;K.f=1;return over(w)});keysUp();
 rec('fair: begun together with the longest heavy swing, the slowest hero\'s held shield still takes it',a0==='H'&&(w.res===2||w.res===3)&&P.hp===P.mh,{a0,res:w.res});
 /* a parry in the right moment dazes the head: try the moments around its arrival */
 let pr=null;for(let lead=0;lead<.3&&!pr;lead+=.02){const bb=at(0,-100,1000,G),aa=go(bb,'dart'),ww=aa.ws[0],T0=AD.t+(Math.hypot(1000-aa.px,G-26-aa.py)-AD.r-20)/AD.v-lead;ticks(4,()=>{gs.oqT=999;P.x=1000;if(bb.t-aa.t0>=T0)K.f=1;return over(ww)});keysUp();if(ww.res===2)pr={lead:+lead.toFixed(2),daze:bb.st.hd[0].daze}}
 rec('a parry dazes the head, as with a bite',!!pr&&pr.daze>OQH.DAZE-.6,pr);
 const sw=one(1000,G-60,(w,a)=>{if(w.t<=AD.lk)K.w=1;else{P.x=1000;P.y=G-60;P.vy=0}});
 rec('an unarmoured hero swims out of its way once the line stands ('+AD.lk+' s before it flies)',sw.res===0&&!sw.hurt,{res:sw.res,y:P.y})}

/* ---- 4. bite and bash aim at where a swimming hero will be ---- */
{const R={};for(const k of ['bite','bash']){let hit=0,turn=0;for(const v of [-80,80]){
   {const b=at(k==='bash'?2:0,-100,1220,G-80),a=go(b,k),w=a.ws[0];let x=1220;ticks(4,()=>{gs.oqT=999;x+=v*DTT;P.x=x;P.y=G-80;P.vy=0;return !!w.done});if(w.res===1)hit++}
   {const b=at(k==='bash'?2:0,-100,1220,G-80),a=go(b,k),w=a.ws[0];let x=1220;ticks(4,()=>{gs.oqT=999;x+=(w.t>OQH.A[k].fz?v:-v)*DTT;P.x=x;P.y=G-80;P.vy=0;return !!w.done});if(w.res===0)turn++}}
  R[k]=[hit,turn]}
 rec('a hero who swims on at 80 px a second is bitten and bashed; one who turns when the mark stands is missed (the bash, 70 px wide, at least from one side)',R.bite[0]===2&&R.bash[0]===2&&R.bite[1]===2&&R.bash[1]>=1,R)}

/* ---- 5. whole fights: she travels, stays inside her bounds, nothing breaks ---- */
{const T={},seen=new Set();let nan=0,brk=0,pil=9;const R=RNG(31);
 for(let i=0;i<3;i++){const b=at(i,0,1150,G);b.st.cd=.5;let tr=0,px=M.x,t0=20,go2=0,dir=1,trm=0,pm=M.x;
  /* a hero who stands (as in the measurement of 2.9.1), 80 s; the first 20 do not count: she walks in */
  ticks(80,t=>{safe();P.hurt=1;P.x=Math.min(1150,OQH.XR);P.y=G;P.vy=0;const h=awake(b);if(h&&h.a)seen.add(h.a.f);if(t>=t0)tr+=Math.abs(M.x-px);px=M.x;
   if(![M.x,M.y,M.a,OQH.XR,OQH.BX].every(Number.isFinite)||b.st.hd.some(q=>!Number.isFinite(q.x)||!Number.isFinite(q.y)))nan++;if(M.x<M.LIM[b.st.stg-1]-.5||M.x>.01)brk++;pil=Math.min(pil,gs.oqPil.length)});
  /* and one who swims about */
  const b2=at(i,0,1150,G);b2.st.cd=.5;px=M.x;ticks(50,t=>{safe();P.hurt=1;if((go2-=DTT)<=0){go2=.5+R()*1.3;dir=R()<.5?-1:1;P.y=G-R()*200}P.x=clamp(P.x+dir*150*DTT,300,OQH.XR);P.vy=0;const h=awake(b2);if(h&&h.a)seen.add(h.a.f);if(t>=10)trm+=Math.abs(M.x-px);px=M.x;
   if(![M.x,M.y,M.a,OQH.XR,OQH.BX].every(Number.isFinite)||b2.st.hd.some(q=>!Number.isFinite(q.x)||!Number.isFinite(q.y)))nan++;if(M.x<M.LIM[b2.st.stg-1]-.5||M.x>.01)brk++;pil=Math.min(pil,gs.oqPil.length)});
  T['stage '+(i+1)]=[Math.round(tr),Math.round(trm*60/40)]}
 note('travel px per minute [hero stands, hero swims about]',T);note('attacks seen',[...seen]);
 rec('she travels more than 900 px in a minute of fight in every stage, whether the hero stands or swims about (2.9.1: 0 to 300)',Object.values(T).every(q=>q[0]>900&&q[1]>900),T);
 rec('in these fights every attack of the loops came',[].concat(...OQH.PAT).every(k=>seen.has(k)),[...seen]);
 rec('she keeps inside her bounds, three pillars stand, and none of her numbers is "not a number"',brk===0&&nan===0&&pil>=3,{brk,nan,pil})}

/* ---- 6. pictures: each rush as it is marked and as it lands ---- */
{const hold=(hx,hy)=>()=>{P.x=Math.min(hx,OQH.XR);P.y=hy;P.vy=0;P.hp=P.mh;P.hurt=1;gs.oqT=999};
 {const b=at(0,-60,960,G-150),a=go(b,'ram');for(const t of [1.3,2.5]){frames(t-(b.t-a.t0),hold(960,G-150));snap('ram, marked: '+t+' s (she draws back)')}
  for(const t of [2.8,3.1,3.45,3.58]){frames(t-(b.t-a.t0),hold(960,G-150));snap('ram, '+(t-AR.t).toFixed(2)+' s after it went off (she is at '+Math.round(M.x)+')')}}
 {const b=at(1,-200,1000,G-150),a=go(b,'dart');for(const t of [1.0,1.6]){frames(t-(b.t-a.t0),hold(1000,G-150));snap('dart, marked: '+t+' s')}
  for(const t of [1.76,1.86,2.0,2.4]){frames(t-(b.t-a.t0),hold(1000,G-150));snap('dart, '+(t-AD.t).toFixed(2)+' s after it went off')}}
 {const b=at(2,-300,1250,G),a=go(b,'dart');frames(1.5,hold(1250,G));snap('dart of the Roarer at a hero on the floor, marked');frames(.3,hold(1250,G));snap('and flying')}}
/* the two rushes sound like the rest of her: a recipe from recordings, their own words in the Sound tab, the drawn-up sound as the fallback */
{const N=['oqh_ram_wind','oqh_ram_hit','oqh_dart_wind','oqh_dart_hit'],R={};for(const k of N){const q=SFX[k];R[k]=q?{rec:(q.L||[]).some(l=>l.smp),own:/Hydra/.test(q.w||'')&&q.g==='The ocean quest: the Hydra',alt:!!q.A&&!(q.A.L||[]).some(l=>l.smp)}:null}
 rec('ram and dart play recorded sounds like her other attacks, keep their own words and a drawn-up fallback',N.every(k=>R[k]&&R[k].rec&&R[k].own&&R[k].alt),R)}
rec('no error, also none that a sea boss swallowed',!errs().length,errs());
}catch(e){rec('THE TEST THREW',false,String(e&&e.stack||e).slice(0,900))}
{const out={steps:BH.steps,data:BH.data,errors:errs()};window.__noCamp=1;const p=document.createElement('pre');p.id='__t';p.textContent='B64['+btoa(unescape(encodeURIComponent(JSON.stringify(out))))+']';document.body.appendChild(p)}
})();
