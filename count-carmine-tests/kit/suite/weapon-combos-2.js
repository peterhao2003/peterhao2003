/* weapon combos, part 2: the rule and the places. Only while a held skill runs and G is down; the other weapon's skill must be ready (else one short banner and the held
   skill goes on); no combo with a dagger-less hand, a thrown Storm's Rage or in the tutorial; in the air, on a ledge, on a flooded island and in the deep sea, as a human
   and as a vampire (whose rapier holds the Bat Swarm), he hangs or stands where he is, cannot be hurt and is free and visible afterwards; a new island, Enter or a
   finishing scene in the middle of one never leaves him hidden or stuck; the trident's water tornado and Thunderfall's leap are broken off clean */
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

rec('the build has the combos',typeof cboGo==='function');
const bad=[],fail=(tag,w,i)=>bad.push([tag,w,i]);
const prep=(a,b)=>{SAVE.wl=[a,b];P.w=a;stats();P.dg=2;P.srX=null;P.cds=P.cds.map(()=>0);P.cdt=P.cdt.map(()=>0);if(typeof bqFill==='function')bqFill();P.crit=0;heldTip=1;cboTip=1};
const hold=(max)=>{down('g');let n=0;while(!P.hk&&n++<(max||240))frames(1/60);return !!P.hk};
const press=()=>{hit(carried()[0]===P.w?'2':'1');let n=0;while(P.sk0!=='cbo'&&n++<12)frames(1/60);return P.sk0==='cbo'};
const play=(tag,each)=>{let t=0,lost=0;while(P.sk0==='cbo'&&t<4.5){if(each)each(t);const h0=P.hp;frames(1/60);t+=1/60;if(P.hp<h0-.001)lost+=h0-P.hp;if(t>.4&&t<.5&&P.sk0==='cbo'){const h=P.hp;hurtP(30);if(P.hp<h)fail(tag,'a blow got through',P.hp)}}up('g');frames(.2);
 if(P.sk0||CBO.on)fail(tag,'did not end',P.sk0);if(lost>0)fail(tag,'lost health while it ran',lost);if(cboDrawP()!==false||cboPose())fail(tag,'still posed',1);return t};
fresh({d:1,w:[0,1],armor:[]});
/* in the air: he hangs where he is, then falls and lands */
for(let a=0;a<8;a++){const b=(a+3)%8,tag='air '+a+'>'+b;empty();PL=[];prep(a,b);foe('zombie',P.x+120).hp=1e6;frames(.1);if(!hold()){fail(tag,'no held skill',P.sk0);up('g');continue}
 P.y=G-150;P.on=false;P.vy=0;frames(1/60);if(P.sk0&&P.hk){if(!press()){fail(tag,'no start',P.sk0);up('g');continue}const y0=P.y;let dy=0;play(tag,()=>{dy=Math.max(dy,Math.abs(P.y-y0))});if(dy>3)fail(tag,'did not hang',dy);
  let n=0;while(!P.on&&n++<240)frames(1/60);if(!P.on)fail(tag,'did not land',P.y)}else up('g')}   /* on the floor or on a ledge under him (the mushroom ledges throw him up again first) */
/* on a ledge: he stays on it */
for(let a=0;a<8;a++){const b=(a+5)%8,tag='ledge '+a+'>'+b;empty();prep(a,b);const p=PL.find(q=>!q.dead&&q.w>90&&q.y<G-40);if(!p){fail(tag,'no ledge',0);break}P.x=p.x+p.w/2;P.y=p.y;P.on=true;P.vy=0;foe('skeleton',P.x+130).hp=1e6;frames(.1);
 if(a===1||a===0)P.f=1;if(!hold()){fail(tag,'no held skill',P.sk0);up('g');continue}if(!P.on||Math.abs(P.y-p.y)>2){up('g');frames(.5);continue}   /* the held skill itself took him off the ledge: not this check's matter */
 if(!press()){fail(tag,'no start',P.sk0);up('g');continue}const x0=P.x-p.x;play(tag);   /* measured against the ledge: some ledges move and carry him */
 if(!p.dead&&(Math.abs(P.y-p.y)>2||Math.abs(P.x-p.x-x0)>3))fail(tag,'left the ledge',{y:P.y,py:p.y,x:P.x-p.x,x0})}
/* a flooded island */
for(let a=0;a<8;a++){const b=(a+2)%8,tag='flood '+a+'>'+b;isle(5,{th:'lagoon',haz:'flood'});gs.ev=null;enemies=[];zones=[];eshots=[];P.x=400;P.y=G;P.on=true;P.vy=0;prep(a,b);let n=0;while(wtY()===null&&n++<900)frames(1/60);
 if(wtY()===null){fail(tag,'the flood did not take',0);break}const e=foe('zombie',P.x+110);e.hp=1e6;frames(.1);if(!hold()){fail(tag,'no held skill',P.sk0);up('g');continue}if(!press()){fail(tag,'no start',{sk:P.sk0,to:!!P.trTo});up('g');continue}
 play(tag);if(P.trTo||enemies.some(o=>o.trZ&&o.trZ.c&&!o.trZ.c.go))fail(tag,'the water tornado still holds somebody',1)}
/* the deep sea, the crab as the target */
for(let a=0;a<8;a++){const b=(a+1)%8,tag='sea '+a+'>'+b;sea(1);prep(a,b);frames(.3);if(!oqIn()){fail(tag,'not in the deep sea',0);break}if(!hold(300)){up('g');frames(.3);continue}if(!press()){fail(tag,'no start',P.sk0);up('g');continue}
 const y0=P.y,x0=P.x;let dy=0;play(tag,()=>{P.hp=P.mh;dy=Math.max(dy,Math.abs(P.y-y0)+Math.abs(P.x-x0))});if(dy>4)fail(tag,'did not hang',dy)}
rec('air, ledge, flooded island and deep sea: every pattern starts, holds him, ends clean',!bad.length,bad.slice(0,8));bad.length=0;
/* the rule */
{empty();prep(0,3);foe('zombie',P.x+90).hp=1e6;P.cds[3]=5;hold();const ok=!press();rec('the other skill not ready: no combo, the held skill goes on, one banner names it with its seconds',ok&&P.sk0==='whirl'&&P.hk===1&&/^Bow is ready in \d+ s\. A combo needs both skills$/.test(msg.t||''),{sk:P.sk0,m:msg.t});up('g');frames(3.5)}
{empty();prep(0,3);hold();up('g');frames(1/60);const s=P.sk0;hit('2');frames(.1);rec('G let go: the key changes nothing but the weapon, later',P.sk0!=='cbo',{s,now:P.sk0});frames(3.5)}
{empty();prep(0,4);hold();P.dg=0;const ok=!press();rec('no dagger in hand: no combo',ok,P.sk0);up('g');P.dg=2;frames(3.5)}
{empty();prep(0,1);down('g');frames(.1);hit('2');frames(.1);rec('a tapped skill (not held yet): no combo',P.sk0!=='cbo',P.sk0);up('g');frames(1)}
{empty();prep(2,3);foe('zombie',P.x+90).hp=1e6;hold();press();const a=P.cds[2],b=P.cds[3];rec('both recharges are 1.3 times the held ones',Math.abs(a-HCD[2]*P.cdm*1.3)<.2&&Math.abs(b-HCD[3]*P.cdm*1.3)<.2,{a,b});
 frames(.5);isle(6);up('g');frames(.2);rec('a new island in the middle: over, he is seen and free',!P.sk0&&!CBO.on&&!cboOn(),{sk:P.sk0,on:CBO.on});rec('and nothing of it is drawn there',cboDrawP()===false&&!cboPose(),1);frames(.5)}
{empty();prep(7,0);foe('zombie',P.x+90).hp=1e6;hold();let n=0;while(!(P.srJ>0)&&n++<400)frames(1/60);const j=P.srJ;const ok=press();play('leap');rec('Thunderfall broken off in its leap: the combo runs and ends, no leap left',(!j||ok)&&!P.srJ&&!P.sk0,{j,ok,sj:P.srJ});frames(1)}
{fresh({d:1,w:[5,0],race:'vampire',armor:[]});empty();prep(5,0);foe('zombie',P.x+140).hp=1e6;const h=hold();const sw=P.sk0;const ok=press();play('vamp');rec('a vampire: out of the Bat Swarm into the combo, and out of it clean',h&&ok&&!P.sk0,{sw,ok});
 for(const b of [1,3,6]){empty();prep(5,b);foe('zombie',P.x+140).hp=1e6;if(hold()&&press())play('vamp 5>'+b);else{fail('vamp 5>'+b,'no start',P.sk0);up('g')}}
 for(const a of [0,4,7]){empty();prep(a,5);foe('zombie',P.x+140).hp=1e6;if(hold()&&press())play('vamp '+a+'>5');else{fail('vamp '+a+'>5','no start',P.sk0);up('g')}}
 rec('a vampire: more pairs with the rapier',!bad.length,bad.slice(0,6));bad.length=0}
/* a mini boss falls to a combo with the scenes on: the finishing scene plays, nothing of the combo is left */
{fresh({d:1,w:[2,3],armor:[]});const m=mini('warlord');prep(2,3);P.x=m.x-120;P.f=1;frames(.3);let n=0;while((m.s==='roar'||cut||SCN)&&n++<900)frames(1/60);scenes(1);P.x=m.x-120;P.hp=P.mh;m.hp=1e5;m.guard=0;const h=hold();const ok=press();m.hp=10;let t=0,sc=0;while(t<40&&(P.sk0==='cbo'||SCN||cut)){if(SCN){sc=1;if(Math.floor(t*60)%30===0)hit('e')}frames(1/60);t+=1/60}up('g');frames(.5);
 rec('a mini boss finished by a combo: after the scene he is free, nothing left',h&&ok&&sc&&!P.sk0&&!CBO.on&&cboDrawP()===false,{h,ok,sc,sk:P.sk0,scn:!!SCN,t,dead:m.dead,hp:m.hp});scenes(0)}

/* without any enemy every pattern plays in front of him */
for(let a=0;a<8;a++){const b=(a+1)%8,tag='alone '+a+'>'+b;fresh({d:1,w:[a,b],armor:[]});empty();prep(a,b);frames(.1);if(!hold()){fail(tag,'no held skill',P.sk0);up('g');continue}if(!press()){fail(tag,'no start',P.sk0);up('g');continue}if(CBO.L.length)fail(tag,'found somebody',CBO.L.length);const d=ST.dealt;play(tag);if(ST.dealt!==d)fail(tag,'dealt',ST.dealt-d)}
rec('without any enemy: all eight patterns play and end',!bad.length,bad.slice(0,6));bad.length=0;
/* the climb: at the foot of the rock it runs as anywhere; where its step does not run (as on the rock) it is over at once and he is seen */
{fresh({d:1,w:[0,3],armor:[]});isle(6,{goal:'climb',tall:true});enemies=[];eshots=[];zones=[];if(gs.ck){gs.ck.rk=[];gs.ck.rt=1e9;gs.ck.wx=null;gs.ck.tip=1}P.x=400;P.y=G;P.on=true;P.vy=0;prep(0,3);frames(.2);
 const h=hold(),ok=h&&press();if(ok)play('climb');rec('the climb, at the foot of the rock: it runs and ends',!!gs.ck&&ok&&!P.sk0&&!bad.length,{ck:!!gs.ck,h,ok,bad});bad.length=0;frames(3.2);
 prep(2,5);const h2=hold(),ok2=h2&&press();frames(.4);CBO.st=ST.time-1;const seen=cboDrawP()===false&&!cboPose();frames(2/60);up('g');rec('its step did not run for a while (the rock, a scene): he is seen at once, and free with the next step',ok2&&seen&&!P.sk0&&!CBO.on,{ok2,seen,sk:P.sk0});frames(.5)}
/* the Count and a sea beast as targets; the Count falls to a combo */
{fresh({d:1,w:[0,7],armor:[]});const b=castle();prep(0,7);P.x=clamp(b.x-150,60,WW-60);frames(.2);const h=hold(),ok=h&&press();if(ok)play('count');rec('the Count as its target: it runs and ends',ok&&!P.sk0&&!bad.length,{h,ok,bad,bs:B&&B.s});bad.length=0;
 for(let i=0;i<210;i++){P.hp=P.mh;P.hurt=1;frames(1/60)}   /* the Count does not get him while the test waits */
 prep(0,7);if(B&&mode==='play'){P.x=clamp(B.x-150,60,WW-60);P.hp=P.mh;P.hurt=3;const h2=hold(),ok2=h2&&press();if(B)B.hp=1;let t=0;while(t<30&&(P.sk0==='cbo'||SCN||cut)){frames(1/60);t+=1/60}up('g');frames(.5);
  rec('the Count falls to a combo: nothing of it is left',ok2&&!CBO.on&&P.sk0!=='cbo'&&cboDrawP()===false,{h2,ok2,sk:P.sk0,mode,bs:B&&B.s})}}
{fresh({d:1,w:[6,3],armor:[]});sea(2);prep(6,3);frames(.3);const h=hold(300),ok=h&&press();if(ok)play('serpent');rec('the sea serpent as its target: it runs and ends',ok&&!P.sk0&&!bad.length,{h,ok,bad});bad.length=0}
/* the other weapon's key pressed a little early, before the skill counts as held (.33 s for the spear, .93 s for the axe), is remembered; G let go before that: no combo, and no change of weapons */
{const E=[];for(const [a,b] of [[1,0],[2,3],[5,6],[6,7]])for(const let1 of [0,1]){fresh({d:1,w:[a,b],armor:[]});empty();const e=foe('skeleton',470);e.hp=e.mh=1e6;prep(a,b);frames(.2);down('g');frames(.1);hit('2');const early=P.sk0!=='cbo'&&!P.hk;if(let1)up('g');let ran=0;for(let i=0;i<150&&!ran;i++){P.hp=P.mh;frames(1/60);if(P.sk0==='cbo')ran=1}up('g');
  if(!early||ran!==(let1?0:1)||P.w!==a)E.push([a,b,let1?'G let go':'G held',{early,ran,w:P.w}]);let n=0;while(P.sk0&&n++<400)frames(1/60)}
 rec('the key pressed .1 s after G: the combo starts as soon as the skill counts as held; with G let go before that nothing happens',!E.length,E)}
rec('every sound of the combos has a recipe',[...CBOSA,...CBOSS,...CBOSF].every(n=>!!SFX[n]),[...CBOSA,...CBOSS,...CBOSF].filter(n=>!SFX[n]));
rec('no error',!errs().length,errs());

}catch(e){rec('THE TEST THREW',false,String(e&&e.stack||e).slice(0,900))}

{const out={steps:BH.steps,data:BH.data,errors:errs()};window.__noCamp=1;const p=document.createElement('pre');p.id='__t';p.textContent='B64['+btoa(unescape(encodeURIComponent(JSON.stringify(out))))+']';document.body.appendChild(p)}
})();
