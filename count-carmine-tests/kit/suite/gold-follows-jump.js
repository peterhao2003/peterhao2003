/* gold-follows-jump (2.10.0): a golden blow comes to where a jumping hero will be, and gold can always be parried. The owner, 2026-12-28:
"also make it so that parries atck is hard to dodge by jumping"; 2026-12-29: "the problem with these low dashes is it never hits the player,".
Each jump in here got clear of the blow until 2.10.0 (measured on a grid of timings): two jumps over the three heavy cuts, one jump over Sable's
lunge, the casters' lance, the Count's thrust and his Fleche, two jumps over the phantoms. A parry in the air stops each of them; a dash away still
gets out of the three heavy cuts; nobody leaves the floor for a hero who stands on it. Phase 3's quick thrusts warn 0.42 s or more; a golden blow
is parried even in the moment after a hit, and a golden hit does not lock the next parry; the words. All of it also with the hero on the OTHER
side of the enemy, and the Fleche from both sides at 110, 260 and 420 (a build of 2026-12-29 passed every one-sided check while its Fleche no longer
reached a hero who stood far to the left). The Mirror Duel's tip and lane say what is true (the lane rises with the phantom). Fails on 2.9.1. */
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
/* GOLD FOLLOWS A JUMP, AND GOLD CAN ALWAYS BE PARRIED (2.10.0). The owner, 2026-12-28: "also make it so that parries atck is hard to dodge by jumping";
   2026-12-29: "the problem with these low dashes is it never hits the player,".
   Each jump below got clear of the blow until 2.10.0 (measured on the build before, on a grid of timings); now the blow comes to where the hero will be.
   The answer that always works is the parry, in the air as on the floor; a dash still gets out of the three heavy cuts.
   guard(2): a parry (the guard went up this very moment); guard(0): no guard */
const has=n=>{try{return eval('typeof '+n)!=='undefined'}catch(e){return false}};
const guard=k=>{K.f=k?1:0;P.blk=k?1:0;P.bt=k===2?0:1;P.pcd=0;P.pok=0;if(k)P.st=P.ms};
/* the golden blows of bodies are counted where the rule is asked: foeHit with par (1: it hurt, 2: parried) */
let GH=[];{const f0=window.foeHit;window.foeHit=function(o,dm,c,r,opt){const q=f0.apply(this,arguments);if(opt&&opt.par)GH.push(q);return q}}
const jump=(tt,q)=>{if(q.j1<0)return;if(q.st===0&&tt>=q.j1){D.w=.1;q.st=1}else if(q.st===1&&q.two&&!P.on&&P.vy>=0){D.w=.1;q.st=2}};
/* one golden move of a mini boss against a hero dist in front of him. j1: when he jumps (-1: never), two: a second jump at the top; g: parry all the time; dash: when he dashes away */
const runM=(t,id,dist,j1,two,x)=>{x=x||{};fresh({d:2,w:[0,1]});const o=mini(t);gs.ev=null;enemies=[o];eshots=[];zones=[];hint.gold=1;hint.gold0=1;P.x=o.x-dist;P.y=G;P.f=1;o.f=-1;if(x.mir){if(o.x+dist>WW-60)o.x=WW-60-dist;P.x=o.x+dist;P.f=-1;o.f=1}ticks(.1);P.mh=P.hp=1e6;P.hurt=0;GH=[];
 maStart(o,id);const q={j1,two,st:0};let lost=0,top=0,gone=0,end=-1,stg=0,dd=0,up=0;
 ticks(5,tt=>{jump(tt,q);if(x.dash!==undefined){if(!dd&&tt>=x.dash-.02){K.a=1;dd=1}if(dd===1&&tt>=x.dash){D.c=.1;dd=2}if(dd===2&&tt>=x.dash+.3){K.a=0;dd=3}}
  if(x.g)guard(2);if(x.safe)P.hurt=.5;
  lost=Math.max(lost,P.mh-P.hp);top=Math.max(top,G-o.y);up=Math.max(up,G-P.y);if(o.s==='stagger')stg=1;if(lost>0)P.hurt=9;
  if(o.s!=='wind')gone=1;if(gone&&end<0&&o.s!=='run'&&!eshots.some(a=>a.par))end=tt;if(end>=0&&tt>end+.12)return true});
 K.a=0;guard(0);ticks(1.2,()=>{P.hurt=9});
 return{hit:GH.includes(1)||lost>0?1:0,par:GH.includes(2)||stg?1:0,lost:r2(lost),top:Math.round(top),up:Math.round(up),down:o.y>=G?1:0,hp:r2(o.mh-o.hp)}};
/* one move of the Count against a hero dist in front of him */
const runC=(start,ph,j1,two,x)=>{x=x||{};fresh({d:2,w:[0,1]});castle();B.ph=ph;B.hp=B.mh*[0,.99,.7,.45][ph];B.guard=0;eshots=[];zones=[];enemies=[];P.x=B.x-(x.dist||110);P.y=G;P.f=1;if(x.mir){B.x=300;P.x=B.x+(x.dist||110);P.f=-1;B.f=1}ticks(.05);P.mh=P.hp=1e6;P.hurt=0;
 hint.gold=1;hint.fleche=1;hint.cahawk=1;GH=[];B.s='idle';B.t=9;start();const q={j1,two,st:0};let lost=0,rise=0,n=0,stg=0,end=-1,col='';
 ticks(6,tt=>{if(x.when){if(q.st===0&&x.when()){D.w=.1;q.st=1}}else jump(tt,q);if(x.g)guard(2);lost=Math.max(lost,P.mh-P.hp);rise=Math.max(rise,G-34-B.base);if(B.s==='stagger')stg=1;if(lost>0)P.hurt=9;B.hp=Math.max(B.hp,B.mh*.3);
  if(B.s==='fl2'&&has('tbDash')){const d=tbDash();if(d)col=d[2]}
  if(n++>30&&(B.s==='idle'||B.s==='recover'||B.s==='stagger')&&!eshots.some(a=>a.par)){if(end<0)end=tt;if(tt>end+.1)return true}});
 guard(0);ticks(.6,()=>{P.hurt=9;B.hp=Math.max(B.hp,B.mh*.3);if(B.s==='idle')B.t=9});
 return{hit:lost>0?1:0,par:stg,lost:r2(lost),rise:Math.round(rise),base:Math.round(G-34-B.base),col}};

/* ---- 1. the mini bosses: a jump that got clear until now is caught */
const J={warlord:['gCleave',80,.2,1],golem:['gFist',80,.3,1],champion:['gVerdict',80,.2,1],duelist:['gCoup',200,.4,0],archmage:['gLance',200,1.2,0],necro:['gLance',200,1.2,0]};
{const bad=[],info={};
 for(const t in J){const [id,dist,j1,two]=J[t],a=runM(t,id,dist,j1,two),b=runM(t,id,dist,j1,two,{g:1}),c=runM(t,id,dist,-1,0);info[t]={jumped:a,parried:b,stood:c};
  if(!(a.up>80))bad.push(t+': the test hero did not leave the floor ('+a.up+')');
  if(!a.hit)bad.push(t+': '+(two?'two jumps':'one jump')+' at '+j1+' s got clear of '+id);
  if(b.lost!==0||!b.par)bad.push(t+': a parry in the air did not stop '+id+' (lost '+b.lost+', parried '+b.par+')');
  if(!c.hit)bad.push(t+': '+id+' missed a hero who stands there');
  if(c.top!==0)bad.push(t+': he left the floor for a hero who stands on it ('+c.top+')');
  if(!a.down)bad.push(t+': he did not come back to the floor')}
 note('mini bosses',info);
 rec('each mini boss\'s golden move catches a hero who jumps (two jumps over the three heavy cuts, one jump over Sable\'s lunge and the lance): until 2.10.0 each of these jumps got clear',!bad.some(b=>/got clear|did not leave/.test(b)),bad);
 rec('a parry in the air stops each of them and makes him reel, and none of them leaves the floor for a hero who stands on it',!bad.some(b=>/parry in the air|missed a hero|left the floor|come back/.test(b)),bad);
 rec('the three who cut leap to do it, and Sable\'s lunge flies: they are more than 30 above the floor when the blow lands',info.warlord.jumped.top>30&&info.golem.jumped.top>30&&info.champion.jumped.top>30&&info.duelist.jumped.top>30,{warlord:info.warlord.jumped.top,golem:info.golem.jumped.top,champion:info.champion.jumped.top,duelist:info.duelist.jumped.top})}
/* ---- 2. hard is not impossible: a dash away still gets out of the three heavy cuts */
{const w=runM('warlord','gCleave',80,-1,0,{dash:.3}),gm=runM('golem','gFist',80,-1,0,{dash:.4}),c=runM('champion','gVerdict',80,-1,0,{dash:.3});
 rec('a dash away still gets out of the Warlord\'s, the Golem\'s and the Champion\'s golden cut',!w.hit&&!gm.hit&&!c.hit,{warlord:w,golem:gm,champion:c})}
/* ---- 3. the Count */
{const th=()=>{B.combo=0;B.last='thrust';wind()};
 const a=runC(th,1,.15,0),b=runC(th,1,.15,0,{g:1}),c=runC(th,1,-1,0),f=runC(()=>bossStart('fleche',1),2,.2,0),fg=runC(()=>bossStart('fleche',1),2,.2,0,{g:1}),m=runC(()=>bossStart('mirror',1),2,.8,1);
 note('the Count',{thrust:a,thrustParried:b,thrustStood:c,fleche:f,flecheParried:fg,mirror:m});
 rec('the Count rises with a hero who jumps over his thrust and hits him (until 2.10.0 he stayed on the floor and the jump got clear), and he is back on the floor 0.6 s later',a.hit===1&&a.rise>40&&a.base===0,a);
 rec('a parry in the air stops that thrust and makes him reel; a hero who stands on the floor meets him on the floor',b.lost===0&&b.par===1&&c.hit===1&&c.rise===0,{parried:b,stood:c});
 rec('his Fleche follows a hero who jumps 0.2 s after the sign (until 2.10.0 the line was laid on the floor and held for the last 0.45 s), and a parry in the air stops it',f.hit===1&&fg.lost===0&&fg.par===1,{fleche:f,parried:fg});
 rec('the Fleche shows gold along his flight, as his sign does',f.col===TELC.p,{col:f.col});
 rec('the phantoms of the Mirror Duel run at the height of a hero who jumps twice (0.8 s after the sign, a jump that got clear until 2.10.0)',m.hit===1,m)}
/* ---- 3b. the same from the other side and from farther away. Every check above has the hero LEFT of the enemy and near him: the whole suite found a Fleche
   that no longer reached a hero who stood more than 120 to the LEFT of the Count (a flat lunge to the left ended in its first frame) while this test passed */
{const bad=[],info={};
 for(const t in J){const [id,dist,j1,two]=J[t],a=runM(t,id,dist,j1,two,{mir:1}),b=runM(t,id,dist,j1,two,{g:1,mir:1}),c=runM(t,id,dist,-1,0,{mir:1});info[t]={jumped:a,parried:b,stood:c};
  if(!(a.up>80))bad.push(t+': the test hero did not leave the floor ('+a.up+')');
  if(!a.hit)bad.push(t+': the jump got clear of '+id);
  if(b.lost!==0||!b.par)bad.push(t+': a parry in the air did not stop '+id);
  if(!c.hit)bad.push(t+': '+id+' missed a hero who stands there');
  if(c.top!==0)bad.push(t+': he left the floor for a hero who stands on it ('+c.top+')')}
 note('mini bosses, the hero on the other side',info);
 rec('with the hero on the other side of each mini boss it is the same: the jump is caught, the parry in the air stops it, a hero who stands is hit and nobody leaves the floor for him',bad.length===0,bad);
 const th=()=>{B.combo=0;B.last='thrust';wind()},fl=()=>bossStart('fleche',P.x-B.x),cb=[],ci={};
 const a=runC(th,1,.15,0,{mir:1}),b=runC(th,1,.15,0,{mir:1,g:1}),c=runC(th,1,-1,0,{mir:1});ci.thrust={jumped:a,parried:b,stood:c};
 if(!(a.hit===1&&a.rise>40))cb.push('thrust, the hero on the right: the jump got clear');if(!(b.lost===0&&b.par===1))cb.push('thrust, the hero on the right: the parry in the air did not stop it');if(!(c.hit===1&&c.rise===0))cb.push('thrust, the hero on the right: a hero who stands');
 /* the jump that got clear of the Fleche until 2.10.0: begun 0.37 s before he arrives (his blade reaches 90 before him, he comes 900 a second) */
 const late=()=>(B.s==='fl1'||B.s==='fl2')&&(B.s==='fl1'?B.t:0)+Math.max(0,Math.abs(P.x-B.x)-90)/900<=.37;
 for(const mir of [0,1])for(const dist of [110,260,420]){const k=(mir?'right ':'left ')+dist,s=runC(fl,2,-1,0,{mir,dist}),j=runC(fl,2,0,0,{mir,dist,when:late}),g=runC(fl,2,0,0,{mir,dist,when:late,g:1});ci['fleche '+k]={stood:s,jumped:j,parried:g};
  if(s.hit!==1)cb.push('Fleche, the hero '+k+': a hero who stands is not hit');if(j.hit!==1)cb.push('Fleche, the hero '+k+': a jump 0.37 s before he arrives got clear');if(!(g.lost===0&&g.par===1))cb.push('Fleche, the hero '+k+': the parry in the air did not stop it')}
 note('the Count, both sides',ci);
 rec('the Count\'s thrust from the other side, and his Fleche from both sides at 110, 260 and 420: a hero who stands is hit, a jump in the last moment is caught, a parry in the air stops it',cb.length===0,cb)}
/* ---- 4. the quick thrusts of phase 3 can be answered: they warn for 0.42 s or more */
{fresh({d:2,w:[0,1]});castle();B.ph=3;eshots=[];zones=[];enemies=[];let lo=9,hi=0;for(let i=0;i<60;i++){B.s='idle';B.combo=2;B.last='thrust';wind();if(B.kind==='thrust'){lo=Math.min(lo,B.t);hi=Math.max(hi,B.t)}}B.s='idle';B.t=9;
 rec('a quick thrust of his phase 3 warns for 0.42 to 0.47 s (0.24 to 0.32 until 2.10.0: too short to answer the sign)',lo>=.42-1e-9&&hi<=.47+1e-9,{lo:r2(lo),hi:r2(hi)})}
/* ---- 5. gold can always be parried: also in the moment after a hit, and a golden hit does not lock the next parry */
{const set=()=>{fresh({d:2,w:[0,1]});empty();const o=foe('knight',P.x+40);o.f=-1;P.f=1;ticks(.05);P.mh=P.hp=1e6;P.hurt=0;P.st=P.ms;return o};
 let o=set();P.hurt=.4;guard(2);const r1=foeHit(o,20,30,80,{par:1}),l1=P.mh-P.hp;
 o=set();P.hurt=.4;guard(1);const r2_=foeHit(o,20,30,80,{par:1}),l2=P.mh-P.hp;
 o=set();P.hurt=.4;guard(2);const r3=foeHit(o,20,30,80,{}),r4=foeHit(o,20,30,80,{unb:1});
 rec('a golden blow that arrives while the hero cannot be hurt is still parried by a guard raised in time (until 2.10.0 the well-timed press was thrown away and then counted as a miss)',r1===2&&l1===0,{r1,l1});
 rec('in that moment a guard that is only held is not hurt and not parried, and blue and red blows pass as before',r2_===0&&l2===0&&r3===0&&r4===0,{r2_,l2,r3,r4});
 /* a golden hit, then a press that parries nothing: within the grace it does not lock the parry; later it does */
 o=set();guard(0);K.f=0;const r5=foeHit(o,20,30,80,{par:1});o.x=P.x+600;let a=-1,b=-1;
 ticks(.2,()=>{P.st=P.ms});K.f=1;ticks(.3,()=>{P.st=P.ms});K.f=0;ticks(.05);a=P.pcd;
 ticks(1.2,()=>{P.st=P.ms});K.f=1;ticks(.3,()=>{P.st=P.ms});K.f=0;ticks(.05);b=P.pcd;
 rec('a golden hit does not lock the next parry: a press that parries nothing within 0.75 s of it costs nothing, the same press later locks the parry as before',r5===1&&a<=0&&b>.5,{r5,a:r2(a),b:r2(b)})}
/* ---- 6. the lance: a shot is parried in that moment too, and what it costs the caster when it comes back */
{const a=runM('archmage','gLance',200,-1,0,{g:1,safe:1}),b=runM('archmage','gLance',200,-1,0,{g:1});
 rec('a golden lance that arrives while the hero cannot be hurt is parried by a guard raised in time',a.par===1&&a.lost===0,a);
 rec('a parried lance flies back, makes the caster reel and costs him less than half of what it did until 2.10.0 (its blow is 14, it was 30; a reeling foe takes 1.6 times that)',b.par===1&&b.hp>0&&b.hp<30,b)}
/* ---- 7. what the player is told */
{const tx=document.body.textContent.replace(/\s+/g,' ');
 rec('How to play says that gold follows you into the air',/Gold can only be parried: a block does not stop it, and it follows you into the air\./.test(tx),tx.slice(tx.indexOf('Warnings in a fight'),tx.indexOf('Warnings in a fight')+260));
 rec('the hints say "press block just before", not "tap"',has('GOLDH')&&/Press block just before it lands/.test(GOLDH)&&has('GOLD0')&&/parry only: press block just before the blow lands/.test(GOLD0),{GOLDH:has('GOLDH')?GOLDH:0});
 fresh({d:2,w:[0,1]});if(has('TIPS'))delete TIPS.gold0;   /* a tip is shown on three islands only: this page has seen it more often by now */
 const o=mini('warlord');gs.ev=null;enemies=[o];P.x=o.x-300;const h0=hint.gold0;ticks(.4,()=>{P.hp=P.mh});
 rec('the rule of gold is said as a mini boss fight begins, not only with his first golden sign',!h0&&hint.gold0===1&&o.gd0===1,{h0,h1:hint.gold0})}
/* ---- 8. the Mirror Duel says what is true: its tip told to jump over the phantoms and its golden lane stayed on the floor while the phantom rose after a jumper */
{let tip='';const h0=window.hintOnce;window.hintOnce=function(k,tx){if(k==='mirror')tip=tx;return h0.apply(this,arguments)};
 fresh({d:2,w:[0,1]});castle();B.ph=2;B.hp=B.mh*.7;B.guard=0;eshots=[];zones=[];enemies=[];P.x=B.x-220;P.y=G;P.f=1;ticks(.05);P.mh=P.hp=1e6;P.hurt=0;B.s='idle';B.t=9;
 bossStart('mirror',P.x-B.x);window.hintOnce=h0;const fl=has('goldLane')?goldLane()[0]:-1;let st=0,up=0,gap=999,ph=0;
 ticks(2.2,tt=>{P.hp=P.mh;P.hurt=0;if(st===0&&tt>=.8){D.w=.1;st=1}else if(st===1&&!P.on&&P.vy>=0){D.w=.1;st=2}
  const c=eshots.filter(q=>q.kind==='clone'&&(P.x-q.x)*(sgn(q.vx)||1)>0).sort((p,q)=>Math.abs(p.x-P.x)-Math.abs(q.x-P.x))[0];
  if(c&&B.s==='mirror'&&has('goldLane')){const ly=goldLane()[0];ph=Math.max(ph,G-(c.y+30));up=Math.max(up,G-ly);gap=Math.abs(ly-(c.y+30))}});
 rec('the Mirror Duel: its tip says to parry and no longer to jump over the phantoms; its golden lane lies on the floor as it begins and rises with the phantom that comes at a hero who jumped',/parry them/.test(tip)&&!/jump over/.test(tip)&&fl===G&&ph>40&&up>40&&gap<16,{tip,fl,phantomUp:Math.round(ph),laneUp:Math.round(up),gap:Math.round(gap)})}
rec('no error',!errs().length,errs());
}catch(e){rec('THE TEST THREW',false,String(e&&e.stack||e).slice(0,900))}
{const out={steps:BH.steps,data:BH.data,errors:errs()};window.__noCamp=1;const p=document.createElement('pre');p.id='__t';p.textContent='B64['+btoa(unescape(encodeURIComponent(JSON.stringify(out))))+']';document.body.appendChild(p)}
})();
