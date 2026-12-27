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
/* afin, 2026-12-25 ("make it less sloppy", "also try to find bugs and fix them"). What a scene leaves and what it must not paint:
   1 a mini boss's finishing move played to its end is followed by no second blow (no white flash, no held picture, no shaking by 20, no rings out of the lying body),
     the chest and the banner still come; skipped, the old blow is there as before;  2 the hero faces after the scene as in its last picture;
   3 no scene in which a boss wins turns the dark picture into its bright negative;  4 a combo's weapon rammed into the ground is not painted below the floor */
const S2=()=>{S=1;cv.width=800;cv.height=450;dirty=true};
const land=(w,who,px,f)=>{scenes(0);fresh({d:0,w:[w==='fists'?4:w,w===0?1:0]});setupStage(+Object.keys(MINI).find(k=>MINI[k]===who));cut=null;S2();gs.ev=null;eshots=[];zones=[];fade=0;P.x=px;P.y=G;P.on=true;P.vy=0;P.f=f;weapon(w);
 const e=enemies.find(q=>q.mini);enemies=[e];e.x=px+f*85;e.y=G;e.s='idle';e.tm=9;e.inv=0;e.guard=0;e.esh=0;e.f=-f;flash=0;shake=0;hst=0;rings.length=0;scenes(1);scErr='';e.hp=1;e.hf=0;hurtFoe(e,999,'H');hst=0;return e};
const Q=[];
for(const [w,who] of [[0,'warlord'],[1,'golem'],['fists','duelist'],[5,'necro'],[7,'archmage'],[3,'champion']]){land(w,who,440,1);const s=SCN;let pf=0,n=0;const c0=chests.length;noDraw(1);while(SCN===s&&n++<900){if(PZ&&PZ.f&&Math.abs(PZ.x||0)<=1)pf=PZ.f;else pf=0;frames(1/60)}noDraw(0);
 Q.push({w,who,played:!!s&&n<900,flash:r2(flash),hst:r2(hst),shake:r2(shake),rings:rings.length,chest:chests.length-c0,said:/is beaten/.test(String(msg.t||msg.s||'')+JSON.stringify(msg).slice(0,200)),pf,f:P.f})}
note('after a played finisher',Q);
rec('six finishing moves played to their end',Q.every(q=>q.played),Q);
rec('no second blow after the scene: no flash, no held picture, the screen shaken by less than 8, no rings',Q.every(q=>q.flash<.05&&q.hst<.01&&q.shake<8&&q.rings===0),Q.map(q=>[q.who,q.flash,q.hst,q.shake,q.rings]));
rec('the chest still drops and the banner still says he is beaten',Q.every(q=>q.chest===1&&q.said),Q.map(q=>[q.who,q.chest,q.said]));
rec('the hero faces as in the last picture of the scene',Q.every(q=>!q.pf||q.pf===q.f),Q.map(q=>[q.who,q.pf,q.f]));
{land(0,'warlord',440,1);frames(.5);const s=SCN;hit('Enter');frames(2/60);rec('skipped: the old blow of his death is there as before',SCN!==s&&flash>.2,{flash,scn:!!SCN})}
/* 3: brightness of the picture's middle while the dark is deep */
const lc=document.createElement('canvas');lc.width=16;lc.height=9;const lx=lc.getContext('2d',{willReadFrequently:true});
const lum=()=>{lx.drawImage(cv,0,0,16,9);const d=lx.getImageData(0,0,16,9).data;let v=0;for(let i=0;i<d.length;i+=4)v+=(.2126*d[i]+.7152*d[i+1]+.0722*d[i+2])/255;return v/144};
const N={};
for(const who of ['golem','necro','count','warlord']){scenes(0);fresh({d:0,w:[0,1]});const cnt=who==='count';if(cnt){setupStage(NS,routeOpts(NS)[0]);cut=null;enemies=[]}else{setupStage(+Object.keys(MINI).find(k=>MINI[k]===who));cut=null}S2();gs.ev=null;eshots=[];zones=[];fade=0;P.x=440;P.y=G;P.on=true;P.f=1;
 if(cnt){B.x=525;for(let i=0;i<20;i++){B.s='idle';B.t=99;B.x=525;P.x=440;frames(1/60)}}else{const e=enemies.find(q=>q.mini);enemies=[e];e.x=525;e.y=G;e.on=true;e.s='idle';e.tm=9}
 scenes(1);scErr='';P.hp=0;P.hurt=0;scExe();const s=SCN;let mx=0,prev=0,jump=0,n=0;while(SCN===s&&s&&n++<900){frames(1/60);if(SCN!==s)break;const e=s.ep,l=lum();if(e&&e.dk>.6){mx=Math.max(mx,l);jump=Math.max(jump,l-prev)}prev=l}N[who]={played:!!s&&mode==='lose',max:r2(mx),jump:r2(jump)}}
note('a boss wins: brightest dark picture, greatest jump of brightness from one picture to the next',N);
rec('the four scenes play to the defeat',Object.values(N).every(q=>q.played),N);
rec('no picture of the dark is turned into its bright negative (never brighter than .45; the base reaches .5 to .59, the page .32 to .35)',Object.values(N).every(q=>q.max<.45),N);
/* 4: the strip under the hero, below the floor, in the combo's last picture against the picture after it */
const strip=()=>{const k=cv.width/W,x=Math.round((P.x-cam-14)*k),y=Math.round((G-camY+7)*k);return g.getImageData(x,y,Math.round(44*k),Math.round(30*k)).data},R={};
for(const [a,b] of [[1,2],[2,0]]){   /* spear and sword have a combo of their own since 2.4.0 (the carousel) */
 scenes(0);fresh({d:1,w:[a,b]});heldTip=1;cboTip=1;empty();S=2;cv.width=1600;cv.height=900;dirty=true;SAVE.wl=[a,b];P.w=a;stats();P.cds=P.cds.map(()=>0);P.cdt=P.cdt.map(()=>0);P.x=500;frames(.1);
 down('g');let n=0;noDraw(1);while(!P.hk&&n++<240)frames(1/60);noDraw(0);frames(.05);hit('2');n=0;while(P.sk0!=='cbo'&&n++<12)frames(1/60);let last=null,ang=0;
 while(P.sk0==='cbo'&&n++<500){frames(1/60);if(P.sk0==='cbo'&&CBO.pz&&CBO.pz.ang>1.1&&CBO.hy>-1&&CBO.t>CBO.D-.06){pops.length=0;msg.l=0;fx.length=0;draw();last=strip();ang=CBO.pz.ang}}up('g');
 keysUp();P.sk0='';P.hk=0;P.act='';frames(.4);pops.length=0;msg.l=0;fx.length=0;draw();const z=strip();let d=0;if(last)for(let i=0;i<z.length;i+=4)if(Math.abs(z[i]-last[i])+Math.abs(z[i+1]-last[i+1])+Math.abs(z[i+2]-last[i+2])>90)d++;R[a+'>'+b]={seen:!!last,ang:r2(ang),px:d,of:z.length/4}}
note('weapon below the floor (dots of the strip that differ)',R);
rec('spear and axe are rammed into the ground at the end of their combos',Object.values(R).every(q=>q.seen),R);
/* 5%: the flaw painted 8.7% (axe) and 48% (sword) of the strip every time; a speck that drifts through the meadow makes up to 2.5% now and then, on any build */
rec('nothing of the weapon is painted below the floor (under 5% of the strip)',Object.values(R).every(q=>q.seen&&q.px<q.of*.05),R);
rec('no error',!errs().length,errs());

}catch(e){rec('THE TEST THREW',false,String(e&&e.stack||e).slice(0,900))}

{const out={steps:BH.steps,data:BH.data,errors:errs()};window.__noCamp=1;const p=document.createElement('pre');p.id='__t';p.textContent='B64['+btoa(unescape(encodeURIComponent(JSON.stringify(out))))+']';document.body.appendChild(p)}
})();
