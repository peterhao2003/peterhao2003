/* The Hydra's heads in the dive into her hall have necks (2.10.0). The owner, 2026-12-28, with a picture of the scene: "for this animation where
   is the hydra's neck": three skulls and jaws hung in the dark with nothing behind them. Each head now has her own neck, painted by the neck painter
   of the fight, from behind the skull in an arch out of the picture; and the closing eyes ride with the heads as these draw back (they stayed behind
   in mid-air). On the game before, the first check fails: there were no necks. */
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
size(800,2);
const E3=[[372,104,.8],[676,236,1.05],[330,338,1.4]];
const go=()=>{fresh({d:2,w:[6,0]});setupStage(OQ_AT-1,oqDef(2));cut=null;scenes(1);oqDive(3);return cut};
const s=go();rec('the dive into the Hydra\'s hall begins (a journey of 6.6 s)',!!s&&s.kind==='journey'&&s.jn==='oqDive'&&Math.abs(s.dur-6.6)<.05,s&&[s.kind,s.jn,s.dur]);
let laid=[],eyes=[];const p0=dqPut,e0=dqhEyes;
dqPut=function(c,x,y){if(c&&s&&s.lay)for(const k in s.lay)if(s.lay[k]===c&&/^dq[hn]\d$/.test(k))laid.push([k,x,y]);return p0.apply(this,arguments)};
dqhEyes=function(x,y,sc,op,i){eyes[i]=[x,y,op];return e0.apply(this,arguments)};
const one=t=>{frames(20,()=>!cut||cut!==s||s.t>=t);laid=[];eyes=[];frames(1/60);return{t:s.t,laid:laid.slice(),eyes:eyes.slice()}};
try{
 const a=one(4.3);snap('at 4.3 s: every head has its neck');
 const nk=a.laid.filter(q=>q[0][2]==='n'),hd=a.laid.filter(q=>q[0][2]==='h'),ord=a.laid.map(q=>q[0]).join(' ');
 rec('all three heads are painted, and under them a neck for each: the three necks are laid first, then the three heads',ord==='dqn0 dqn1 dqn2 dqh0 dqh1 dqh2',ord);
 rec('every neck is laid at its own head\'s place',nk.length===3&&hd.length===3&&[0,1,2].every(i=>nk[i][1]===hd[i][1]&&nk[i][2]===hd[i][2]),{nk,hd});
 /* the shape: it begins behind the skull and leaves the picture */
 const G3=[0,1,2].map(i=>{const hz=2.36*E3[i][2],q=dqhNkC(i,hz),o=hd[i]||[0,0,0],n=q.C.length-1,sx=p=>o[1]+p.x*q.k,sy=p=>o[2]+p.y*q.k,hx=sx(q.C[n]),hy=sy(q.C[n]),rx=sx(q.C[0]),ry=sy(q.C[0]);
  return{i,hx:r2(hx),hy:r2(hy),rx:r2(rx),ry:r2(ry),near:r2(Math.hypot(hx-o[1],hy-o[2])/hz),thick:r2(q.C[n].w*q.k*2),len:r2(Math.hypot(rx-hx,ry-hy)),lay:s.lay['dqn'+i]&&[s.lay['dqn'+i].width,s.lay['dqn'+i].height]}});
 note('necks',G3);
 rec('each neck begins behind its skull (within 17 of the head\'s own units from its middle) and is as thick there as her neck in the fight (45 to 48 of her own units, times the head\'s size)',
  G3.every(q=>q.near<=17&&q.thick>=45*2.36*E3[q.i][2]/1.5*.98&&q.thick<=53*2.36*E3[q.i][2]/1.5),G3);
 rec('each neck leaves the picture: its far end lies beyond the right edge or under the floor edge, so no cut end is ever seen',G3.every(q=>q.rx>W+20||q.ry>H+20),G3);
 /* the paint: along its whole middle line the picture is there, and as dark as the heads */
 const dark=[0,1,2].map(i=>{const c=s.lay['dqn'+i],q=dqhNkC(i,2.36*E3[i][2]),x=c.getContext('2d'),z=c.width/c.lw;let bad=0,mx=0;
  for(const j of [3,8,14,20,26]){const p=q.C[j],d=x.getImageData(Math.round((p.x*q.k-q.x)*z),Math.round((p.y*q.k-q.y)*z),1,1).data,l=d[0]+d[1]+d[2];if(d[3]<250||l>120)bad++;mx=Math.max(mx,l)}return{i,bad,mx}});
 rec('each neck is painted along its whole length, as dark as the heads (five points on its middle line: solid, and no brighter than 120 of 765)',dark.every(q=>!q.bad),dark);
 /* the eyes ride with their heads as these draw back */
 const eye0=a.eyes.map((e,i)=>e&&hd[i]?[r2(e[0]-hd[i][1]),r2(e[1]-hd[i][2])]:null);
 const b=one(4.7);snap('at 4.7 s: the heads draw back, necks and closing eyes with them');
 const hd2=b.laid.filter(q=>q[0][2]==='h'),nk2=b.laid.filter(q=>q[0][2]==='n'),eye1=b.eyes.map((e,i)=>e&&hd2[i]?[r2(e[0]-hd2[i][1]),r2(e[1]-hd2[i][2])]:null),mv=hd2.map((q,i)=>r2(q[1]-hd[i][1]));
 rec('drawing back, the heads have moved (each more than 30 to the right at 4.7 s) and their necks with them',mv.length===3&&mv.every(v=>v>30)&&[0,1,2].every(i=>nk2[i]&&nk2[i][1]===hd2[i][1]&&nk2[i][2]===hd2[i][2]),{mv,nk2,hd2});
 rec('the eyes stay on their heads: as far from the head\'s place as before it moved (within 0.5)',[0,1,2].every(i=>!b.eyes[i]||(eye0[i]&&Math.abs(eye1[i][0]-eye0[i][0])<=.5&&Math.abs(eye1[i][1]-eye0[i][1])<=.5))&&b.eyes.filter(Boolean).length>=1,{eye0,eye1});
 /* the scene ends as before */
 const t9=frames(20,()=>!cut||cut!==s);
 rec('the dive ends as before: the game goes on in the Hydra\'s hall, the hero at 70 on the sea floor',!cut&&mode==='play'&&P.x===70&&P.y===G&&gs.oqB&&gs.oqB.L===3,{cut:cut&&cut.kind,x:P.x,y:P.y});
}catch(e){rec('THE TEST THREW',false,String(e&&e.stack||e).slice(0,600))}
dqPut=p0;dqhEyes=e0;
note('errors',errs());rec('no error',!errs().length,errs());
}catch(e){rec('THE TEST THREW',false,String(e&&e.stack||e).slice(0,900))}
{const out={steps:BH.steps,data:BH.data,errors:errs()};window.__noCamp=1;const p=document.createElement('pre');p.id='__t';p.textContent='B64['+btoa(unescape(encodeURIComponent(JSON.stringify(out))))+']';document.body.appendChild(p)}
})();
