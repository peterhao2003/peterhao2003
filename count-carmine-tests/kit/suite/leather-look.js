/* leather armor, its look on the knight (release 2.18.0): arSt gives 5 to 8 for a place that wears leather, every painter of the hero splits that number once, only leather painters paint a leather place (six races, four stages, from the side and on the throne), the plate's and the bare knight's painting are untouched, and each piece by itself has a picture of its own that can be made part by part. On a game without the look the first check fails by name. */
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
/* leather-look (2.18.0): the leather armor has its own look on the knight, by itself and on the throne, for every race and stage, and the plate's
   and the bare knight's painting is untouched. arSt gives 5..8 for a place that wears leather; every painter of the hero splits that once. */
const PLK=['helm','chest','legs','boots'],LTK=['lhelm','lchest','llegs','lboots'],RACES=['human','vampire','wolfkin','goblin','sylph','fish'];
const go=(keys,st,race)=>{fresh({w:[0],all:0,race:race||'human',armor:keys,save(){SAVE.al={};for(const k of keys)SAVE.al[k]=st-1}});empty();T=.4;P.wt=0;stats()};
const wrap=names=>{const n={},o={};for(const k of names){if(typeof window[k]!=='function')continue;o[k]=window[k];n[k]=0;window[k]=function(){n[k]++;return o[k].apply(this,arguments)}}return{n,off(){for(const k in o)window[k]=o[k]}}};
const paint=fn=>{const c=document.createElement('canvas');c.width=300;c.height=350;const x=c.getContext('2d'),S0=S;S=5;T=.4;try{x.setTransform(5,0,0,5,0,0);onto(x,fn)}finally{S=S0}return c};
const hash=c=>{const d=c.getContext('2d').getImageData(0,0,c.width,c.height).data;let h=2166136261>>>0,n=0;for(let i=0;i<d.length;i+=4){if(d[i+3])n++;h^=d[i]+(d[i+1]<<8)+(d[i+2]<<16);h=Math.imul(h,16777619)>>>0}return h+':'+n};
const side=()=>paint(()=>jnHero(27,62,{f:1,on:1,sh:false})),seat=()=>paint(()=>{g.translate(30,66);vtHero(0,0,1)});
/* the painters a leather piece takes the place of (plate and the bare knight share them), and the plate's own ornaments */
const OWN={helm:['hxHelm','hxFrontH'],chest:['hxTorso','hxPaul','hxGaunt','hxFrontT'],legs:['axThigh','axGreave','axKnee'],boots:['axBoot']},
 ORN=['axSeam','axWard','axGem','axThorn','axFeath','rvThorn','rvFe','rvFeF','rvHelm','rvHelmF','rvVHelm','rvVHelmF','rvEars','rvEarsF','rvCollar','rvPaul','rvTorso','rvGreave','rvBoot','rvFrontT'],
 LX={helm:['lxCap','lxVBand','lxFrontH','lxFrontV'],chest:['lxTorso','lxPaul','lxBracer','lxFlaps','lxFrontT'],legs:['lxThigh','lxShin','lxKnee'],boots:['lxBoot']},
 ALLLX=[].concat(...Object.values(LX),['lxStrap','lxSt','lxLace','lxPiece']),ALLOWN=[].concat(...Object.values(OWN));
const LOOK=typeof LXT==='object'&&typeof lxCap==='function'&&typeof lxPiece==='function'&&typeof pxS==='function';
rec('this build has the leather look (LXT, lxCap, lxPiece, pxS)',LOOK,'none: a build without the leather armor\'s look; the rest is skipped');
if(LOOK){
/* 1. arSt: 0 bare, 1..4 plate, 5..8 leather, by the place on the body */
{const r=[];go([],1);r.push(PLK.map(arSt).join(''));for(const st of [1,4]){go(PLK,st);r.push(PLK.map(arSt).join(''));go(LTK,st);r.push(PLK.map(arSt).join(''))}go(['helm','lchest','legs','lboots'],3);r.push(PLK.map(arSt).join(''));
 rec('arSt: 0 for a bare place, 1 to 4 for plate, 5 to 8 for leather (4 + its stage), place by place',r.join()==='0000,1111,5555,4444,8888,3737',r);
 rec('pxS and lxS split a stage once: plate 0..4 stays and has no leather, 5..8 is leather 1..4 and no plate',[0,1,4,5,8].map(v=>pxS(v)+''+lxS(v)).join()==='00,10,40,01,04',{})}
/* 2. the full set, every race and stage: no painter of the plate or of the bare knight's own pieces runs, none of the plate's ornaments, and every
      leather painter does; from the side and on the throne. The pictures of the four stages all differ, and differ from the bare knight and the plate */
{const bad=[],same=[];for(const rc of RACES){const H={};go([],1,rc);H.bare=[hash(side()),hash(seat())];go(PLK,2,rc);H.plate=[hash(side()),hash(seat())];
  for(const st of [1,2,3,4]){go(LTK,st,rc);const w=wrap(ALLOWN.concat(ORN,ALLLX));let a,b;try{a=side();b=seat()}finally{w.off()}H['l'+st]=[hash(a),hash(b)];
   const ran=k=>w.n[k]>0,vp=rc==='vampire';
   for(const k of ALLOWN.concat(ORN))if(ran(k))bad.push(rc+' '+st+': '+k+' ran '+w.n[k]+' times');
   for(const k of ['lxTorso','lxPaul','lxBracer','lxFlaps','lxFrontT','lxThigh','lxShin','lxKnee','lxBoot',vp?'lxVBand':'lxCap',vp?'lxFrontV':'lxFrontH'])if(!ran(k))bad.push(rc+' '+st+': '+k+' did not run');
   if(ran(vp?'lxCap':'lxVBand')||ran(vp?'lxFrontH':'lxFrontV'))bad.push(rc+' '+st+': the wrong head piece')}
  for(const v of [0,1]){const L=Object.keys(H).map(k=>H[k][v]);if(new Set(L).size!==L.length)same.push(rc+(v?' throne ':' side ')+L.join(' '))}}
 rec('the full leather set, 6 races x 4 stages, side and throne: only leather painters paint the four places, none of the plate\'s ornaments',!bad.length,bad.slice(0,12));
 rec('bare, plate and the four leather stages are six different pictures, for every race, from the side and on the throne',!same.length,same.slice(0,6))}
/* 3. one leather piece alone: only its own place changes hands; the three other places are painted as on the bare knight */
{const bad=[];for(const [i,k] of LTK.entries()){const pl=PLK[i];go([k],2);const w=wrap(ALLOWN.concat(ORN,ALLLX));try{side();seat()}finally{w.off()}
  for(const q of PLK){const own=OWN[q].filter(n=>n in w.n),lx=LX[q].filter(n=>n in w.n&&!/VBand|FrontV/.test(n));
   if(q===pl){if(own.some(n=>w.n[n]>0))bad.push(k+': '+own.filter(n=>w.n[n]>0)+' still ran');if(lx.some(n=>!w.n[n]))bad.push(k+': '+lx.filter(n=>!w.n[n])+' did not run')}
   else{if(lx.some(n=>w.n[n]>0))bad.push(k+': '+lx.filter(n=>w.n[n]>0)+' ran for '+q);
    /* the bare knight's helmet and body are painted by the plate's own painters (stage 0); his legs and boots are not: there no plate painter may run */
    if(q==='helm'||q==='chest'){if(own.some(n=>!w.n[n]))bad.push(k+': '+own.filter(n=>!w.n[n])+' did not run for '+q)}else if(own.some(n=>w.n[n]>0))bad.push(k+': '+own.filter(n=>w.n[n]>0)+' ran for the bare '+q)}}}
 rec('one leather piece alone: its place is leather, the three other places are the bare knight\'s',!bad.length,bad.slice(0,12))}
/* 4. plate and leather mixed, one piece per place: each place by its own painters; the plate's ornaments belong to the plate places only */
{go(['helm','lchest','legs','lboots'],4);const w=wrap(ALLOWN.concat(ORN,ALLLX));try{side();seat()}finally{w.off()}
 const ok=w.n.hxHelm>0&&w.n.hxFrontH>0&&!w.n.lxCap&&!w.n.lxFrontH&&w.n.lxTorso>0&&!w.n.hxTorso&&!w.n.hxPaul&&!w.n.hxGaunt&&w.n.axThigh>0&&w.n.axKnee>0&&!w.n.lxThigh&&w.n.lxBoot>0&&!w.n.axBoot&&w.n.axWard>0&&w.n.axGem>0;
 rec('plate helmet and leggings with the leather jerkin and boots: each place by its own painters',ok,w.n)}
/* 5. a hero without leather: not one leather painter runs (bare and plate, every race) */
{const bad=[];for(const rc of RACES)for(const keys of [[],PLK]){go(keys,3,rc);const w=wrap(ALLLX);try{side();seat()}finally{w.off()}for(const k in w.n)if(w.n[k])bad.push(rc+(keys.length?' plate ':' bare ')+k+' '+w.n[k])}
 rec('without leather no leather painter ever runs (bare and plate, 6 races, side and throne)',!bad.length,bad.slice(0,12))}
/* 6. the pieces by themselves (the forge's stand, the old bench): every leather piece is its own picture at every stage, not the plate piece of its place,
      painted by the leather painters alone; and it comes together in parts (o.n) */
{const bad=[],pic=(k,st,o)=>hash(paint(()=>{g.translate(30,36);g.scale(1.4,1.4);axPiece(k,st,o)})),H={};
 for(const [i,k] of LTK.entries()){const L=[1,2,3,4].map(st=>pic(k,st)),p=[1,2,3,4].map(st=>pic(PLK[i],st));H[k]=L;if(new Set(L.concat(p)).size!==8)bad.push(k+': stages alike, or like the plate');if(L.some(h=>+h.split(':')[1]<1500))bad.push(k+': nearly nothing painted '+L);
  const w=wrap(ALLOWN.concat(ORN));try{paint(()=>{g.translate(30,36);axPiece(k,4)})}finally{w.off()}for(const q in w.n)if(w.n[q])bad.push(k+' alone: '+q+' ran');
  const parts=[1,2,3,99].map(n=>pic(k,3,{n}));if(new Set(parts).size<3)bad.push(k+': does not come together in parts '+parts)}
 rec('the four leather pieces by themselves: 4 stages each, none like the plate piece, no plate painter, made in parts',!bad.length,bad.slice(0,10))}
/* 7. the pictures kept for speed and the book's drawing ask for a new picture when leather is put on or raised */
{const keys=()=>[cwKey('x'),tmLook()],K=[];go([],1);K.push(keys());go(PLK,1);K.push(keys());go(LTK,1);K.push(keys());go(LTK,2);K.push(keys());go(['lhelm'],1);K.push(keys());
 rec('the picture caches and the book\'s drawing have a key of their own for leather, by piece and stage',[0,1].every(i=>new Set(K.map(k=>k[i])).size===K.length),K)}
/* 8. the forge may show a place as it will be (FG.av, set while a piece is made): 5..8 there paints leather, 0 the bare place */
{go(LTK,2);const f0=FG;try{FG={av:{}};const a=hash(side());FG={av:{helm:0}};const b=hash(side());FG={av:{helm:8}};const c=hash(side());FG={av:{helm:6}};const d=hash(side());
  rec('FG.av: while a piece is made its place can be shown bare or at another leather stage',b!==a&&c!==a&&c!==b&&d===a,{a,b,c,d})}finally{FG=f0}}
}
rec('no error',!errs().length,errs());
}catch(e){rec('THE TEST THREW',false,String(e&&e.stack||e).slice(0,900))}
{const out={steps:BH.steps,data:BH.data,errors:errs()};window.__noCamp=1;const p=document.createElement('pre');p.id='__t';p.textContent='B64['+btoa(unescape(encodeURIComponent(JSON.stringify(out))))+']';document.body.appendChild(p)}
})();
