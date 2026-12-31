/* title-count-hair: the Count's hair on the title page, as of 2.17.1.
   The owner, 2026-12-31, with the title picture of the project's front page: "improve his hair.." and "no i mean the count".
   On the title page the Count is only a black shadow with two glowing red eyes (tlCount), and what one sees of a face is the light of his eyes
   on his brow (tlCoGl). Until 2.17.0 the top of his head was an even dome with waves one to five units deep: at the size of a screen it read as
   a helmet, not as hair. Now his hair is combed back and to one side and the wind that takes the knight's cape takes it too: it rises steeply
   on the far side, leans to the left and ends in one lock over the temple, which sways with the scene's clock. The peak over his forehead is
   sharper, and the light of his eyes lies on the combed hair in thin crescents side by side (TLCOH), never beside him in the sky.
   The test paints him alone on a clear sheet with his own two painters and measures, in the units of his head:
   - the outline: it leans to the left by more than his head is wide on the right (a dome does not), the lock stands free of his temple on
     several rows, the top falls from the far side to the lock, and the lock's tip moves with the clock;
   - the gap of light between his head and the two points of his collar, the thing that makes him the Count at a glance (game-notes): it stays,
     on every row from crown to cheek, at both ends of the sway, and at the narrowest moment of all: his head nods too (the collar does not),
     and the test looks through the whole pattern of nod and sway for the moment both are furthest to the lock's side (measured over the
     whole pattern: 4.5 to 9 units of light on the lock's side, 11.5 to 13.25 on the other);
   - the light: every crescent lies on his hair from end to end, the hair is redder there with open eyes and has the shadow's own colour with
     shut eyes, and the light covers not one dot outside him; the light on his brow ends in a peak;
   - what must not change: the two places of his eyes (eyes-where-they-are.js pins the fires on them), no dice, no reading of dots.
   A build before 2.17.1 fails the first check by name. Two broken builds were tried against this test: the new light on the old outline fails
   four checks (lean, free lock, sway, crescents on the hair), and the light without its limit to him, one crescent pushed past the crown,
   fails two (crescents on the hair, light only on him). */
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
const NEW=typeof TLCOH!=='undefined'&&Array.isArray(TLCOH);
rec('this build has the Count\'s combed hair on the title page (TLCOH: where the light of his eyes lies on it)',NEW,'none: the build before 2.17.1');
if(NEW){
 /* the Count alone on a clear sheet, K times as large, the way tlVis paints him: first his shape (tlCount), then the light of his eyes (tlCoGl).
    u: seconds into his turn (4.3: he stands, eyes open; 2.2: he has come up, eyes still shut); t: the scene's clock, which only sways him.
    at(hx,hy): the dot at a place given in the measure of his head (the measure its own path is written in) */
 const K=4,X0=470,Y0=90,CW=250,CH=220;
 const paint=(u,t,light)=>{const c=document.createElement('canvas');c.width=CW*K;c.height=CH*K;const x=c.getContext('2d',{willReadFrequently:true}),g0=g,w=tlWho(7*TLD+u);let m=null,eyes=null;
  try{g=x;g.setTransform(K,0,0,K,-X0*K,-Y0*K);TLE=[];tlCount(w,t);eyes=TLE;TLE=null;g.save();tlCoM(w,t);tlCoHd(t);m=g.getTransform();g.restore();if(light){g.save();g.translate(TLX,TLY);tlCoGl(w,t);g.restore()}}finally{g=g0;TLE=null}
  const d=x.getImageData(0,0,c.width,c.height).data,at=(hx,hy)=>{const p=m.transformPoint(new DOMPoint(hx,hy)),px=Math.round(p.x),py=Math.round(p.y);if(px<0||py<0||px>=c.width||py>=c.height)return[0,0,0,0];const i=(py*c.width+px)*4;return[d[i],d[i+1],d[i+2],d[i+3]]};
  return{at,eyes,c,d}};
 /* along one height of his head: the stretches that are painted, from left to right */
 const runs=(P,hy)=>{const r=[];let on=0,x0=0;for(let hx=-75;hx<=75;hx+=.25){const a=P.at(hx,hy)[3]>128;if(a&&!on){on=1;x0=hx}else if(!a&&on){on=0;r.push([x0,hx-.25])}}if(on)r.push([x0,75]);return r};
 const TS=Math.PI/2/1.3,TB=3*Math.PI/2/1.3;   /* the scene's clock at the two ends of the lock's sway */
 /* his head between the two points of his collar, measured on every row from the crown down to his cheek: where the hair begins on the left
    (the lock's tip may stand free of the head on a row), where the head ends on the right, the least light to the collar on each side, and
    on how many rows the lock stands free (light between it and the head) */
 const shape=P=>{let left=0,right=0,gl=99,gr=99,free=0,bad=0;for(let hy=-40;hy<=-12;hy+=.5){const r=runs(P,hy),hi=r.findIndex(q=>q[0]<=0&&q[1]>=0);if(hi<1||hi>=r.length-1||r[0][0]>-55){bad++;continue}
   const first=r[1],hd=r[hi];left=Math.min(left,first[0]);right=Math.max(right,hd[1]);gl=Math.min(gl,first[0]-r[0][1]);gr=Math.min(gr,r[hi+1][0]-hd[1]);if(hi>1)free++}
  return{left,right,gl:r2(gl),gr:r2(gr),free,bad}};
 const P0=paint(4.3,0,0),Z=shape(P0);
 note('his head, measured (left edge of the hair, right edge of the head, least light to the collar left and right, rows on which the lock stands free)',Z);
 rec('from his crown to his cheek every row shows collar, light, head, light, collar',Z.bad===0,Z);
 rec('his hair leans with the wind: it reaches 3 units further to the left of his face than his head does to the right (a dome did not)',-Z.left-Z.right>=3,Z);
 rec('light stays between hair and collar: 4 units at least on the windward side, 6 on the other',Z.gl>=4&&Z.gr>=6,Z);
 rec('the lock stands free of his temple: on some rows there is light between it and his head',Z.free>=3,Z);
 /* the top is not level: it rises on the far side and falls to the lock */
 {const top=hx=>{for(let hy=-70;hy<0;hy+=.25)if(P0.at(hx,hy)[3]>128)return hy;return 0},a=top(-18),b=top(14);rec('the top of his hair is higher on the far side than over the lock (by 3 units at least)',a-b>=3,{left:a,right:b})}
 /* the lock sways, and at both ends of the sway the light beside it stays */
 {const A=shape(paint(4.3,TS,0)),B=shape(paint(4.3,TB,0));
  note('the same at the two ends of the sway',{a:A,b:B});
  rec('the lock sways with the scene\'s clock (its tip moves by a unit at least)',Math.abs(A.left-B.left)>=1,{a:A.left,b:B.left});
  rec('and never closes the light beside it (4 units at both ends of the sway)',A.gl>=4&&B.gl>=4&&A.bad===0&&B.bad===0,{a:A,b:B})}
 /* his head nods as well (tlCoHd: sin .9t) while the lock sways (sin 1.3t), and his collar does not nod with it. The pair of the two repeats every
    20*PI seconds, and the title page can stand open for hours: the narrowest light beside the lock is at the moment the head nods furthest to
    the lock's side while the lock is furthest out. That moment is looked for here in the pattern itself, not written down as a number */
 {let tw=0,b=-9;for(let t=0;t<20*Math.PI;t+=.01){const v=Math.sin(t*1.3)-Math.sin(t*.9);if(v>b){b=v;tw=t}}
  const N=shape(paint(4.3,tw,0));note('the narrowest moment of the whole pattern of nod and sway',{t:r2(tw),nod:r2(-.04+.02*Math.sin(tw*.9)),sway:r2(Math.sin(tw*1.3)),...N});
  rec('such a moment exists in the pattern (nod and sway nearly at their ends together)',b>1.9,r2(b));
  rec('and even then light stays beside the lock (4 units) and beside the far side (6)',N.gl>=4&&N.gr>=6&&N.bad===0,N)}
 /* the light of his eyes on the hair */
 const mid=q=>[.25*q[0]+.5*q[2]+.25*q[4],.25*q[1]+.5*q[3]+.25*q[5]];
 rec('three crescents of light at least, each one with a width',TLCOH.length>=3&&TLCOH.every(q=>q.length===7&&q[6]>=.8&&q[6]<=2.5),TLCOH.length);
 {const bad=TLCOH.filter(q=>P0.at(q[0],q[1])[3]<250||P0.at(q[4],q[5])[3]<250||P0.at(...mid(q))[3]<250).map(q=>q.slice(0,2));rec('every crescent lies on his hair from end to end',!bad.length,bad)}
 {const L=paint(4.3,0,1),D=paint(2.2,0,1),lit=TLCOH.map(q=>L.at(...mid(q))),dk=TLCOH.map(q=>D.at(...mid(q)));
  rec('eyes open: the hair is redder along every crescent than his shadow is',lit.every(c=>c[3]>250&&c[0]>c[2]&&c[0]>=22),lit);
  rec('eyes shut: no light on his hair (the shadow\'s own colour)',dk.every(c=>c[3]>250&&c[0]<20&&c[0]<c[2]),dk);
  let out=0;for(let i=3;i<L.d.length;i+=4)if(L.d[i]!==P0.d[i])out++;
  rec('the light paints only on him: not one dot of the sheet is more or less covered than without it',out===0,{dots:out});
  /* the peak over his forehead: lit on the brow beside it, hair above it */
  rec('the light on his brow ends in a peak: brow lit at both sides of it, hair dark over it',L.at(-9,-17)[0]>40&&L.at(8,-17)[0]>40&&L.at(-.8,-20)[0]<24,{l:L.at(-9,-17),r:L.at(8,-17),up:L.at(-.8,-20)})}
 /* what did not change */
 rec('his two eyes are where they were',!!P0.eyes&&P0.eyes.length===2&&P0.eyes[0].x===-11.4&&P0.eyes[0].y===-4.6&&P0.eyes[1].x===10.8&&P0.eyes[1].y===-4.6,P0.eyes&&P0.eyes.map(e=>[e.x,e.y]));
 rec('the painters of his shadow roll no dice and read no dots',![tlCount,tlCoGl].some(f=>/rnd\(|Math\.random|getImageData|shadowBlur/.test(String(f))));
 BH.sn.push({c:paint(4.3,0,1).c,label:'the Count alone, eyes open (what the checks measure)'});
}
rec('no errors',!errs().length,errs());
}catch(e){rec('THE TEST THREW',false,String(e&&e.stack||e).slice(0,900))}
{const out={steps:BH.steps,data:BH.data,errors:errs()};window.__noCamp=1;const p=document.createElement('pre');p.id='__t';p.textContent='B64['+btoa(unescape(encodeURIComponent(JSON.stringify(out))))+']';document.body.appendChild(p)}
})();
