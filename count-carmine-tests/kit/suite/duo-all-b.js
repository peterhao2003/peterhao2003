/* The twelve duo attacks of the hidden weapon (2.11.0), part b: the island is flooded, and he stands on a ledge that crumbles; and a picture never touches the game's state */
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
/* duo-all (b): the twelve duo attacks of the hidden weapon (2.11.0) where the three tests of their blocks (duo-metal, duo-earth-bow, duo-dash) do not go:
   the island is flooded (and there the great moment leaves no wound in the floor), and he stands on a ledge that crumbles: it has warned already and would break
   half a second into the attack; he fell out of the attack's picture, and what he had planted stayed in the air. Such a ledge waits now, and breaks when the attack is over.
   Each is started through the real keys, every frame is painted.
   And while a picture is painted nothing of the game is touched: after EACH half of the picture (behind him, in front of him) the weapon in hand, the carried weapons
   and the bow's way of being painted (SPP) are what they were. One of the first versions took the spear out of the SAVED weapon list for the length of a picture, to
   show him without it; had a picture ever stopped half way, the save would have lost a weapon. Since then a pose says what is on his back (onb), and nothing is swapped.
   And the great moment leaves its wounds in the floor under the two enemies (see duo-marks), wherever he himself is. */
const SC=['flood','crumbling ledge'],NEW=[[7,0],[0,7],[7,1],[1,7],[7,2],[2,7],[7,3],[3,7],[4,7],[7,4],[7,5],[5,7]],bad=[],rode={};let ran=0,swapped=0,frm=0,wet=0;
const prep=(a,b)=>{heldTip=1;cboTip=1;SAVE.wl=[a,b];P.w=a;stats();P.dg=2;P.srX=null;P.cds=P.cds.map(()=>0);P.cdt=P.cdt.map(()=>0);if(typeof bqFill==='function')bqFill();P.crit=0};
const draw1=()=>{const w0=P.w,l0=SAVE.wl,s0=String(SAVE.wl),p0=SPP,same=()=>P.w===w0&&SAVE.wl===l0&&String(SAVE.wl)===s0&&SPP===p0;cboDraw(0);if(!same())swapped++;cboDraw(1);if(!same())swapped++;frm++};
const flood=(a,b)=>{fresh({d:1,w:[a,b],armor:[]});isle(5,{th:'lagoon',haz:'flood'});gs.ev=null;enemies=[];zones=[];eshots=[];P.x=400;P.y=G;P.on=true;P.vy=0;let n=0;while(wtY()===null&&n++<900)frames(1/60);return wtY()!==null};
const run=(a,b,sc,keep)=>{const tag=CBONM[a][b]+', '+sc,fail=(w,i)=>bad.push([tag,w,i]);
 if(sc==='flood'){if(!keep&&!flood(a,b)){fail('no flood',0);return}enemies=[];if(wtY()===null){fail('the water went',0);return}wet++}else{fresh({d:1,w:[a,b],armor:[]});empty()}
 prep(a,b);
 let led=null;if(/ledge/.test(sc)){const p=led=PL.find(q=>!q.dead&&q.w>90&&q.y<G-40);if(!p){fail('no ledge',0);return}
  /* the island's ledges are dealt anew each time: some move, some crumble, some throw him up (a bounce pad). This one is made what the scene needs, in the island's middle, alone */
  PL.forEach(q=>{q.mvx=q.cr=q.bo=0;q.ct=0;if(q!==p)q.x=q.x0=-9000});p.x=p.x0=Math.round(WW/2-p.w/2);   /* (the others are put away: one of the same row can be a bounce pad, and it threw him 239 up) */
  if(sc==='moving ledge'){p.mvx=1;p.spd=2;p.ph=0;p.amp=40;p.tm=0}
  P.x=p.x+p.w/2;P.y=p.y;P.on=true;P.vy=0;
  if(p.mvx){const l0=p.x,h0=P.x;frames(.3);if(!(Math.abs(p.x-l0)>3&&Math.abs((P.x-h0)-(p.x-l0))<.01))fail('a moving ledge does not carry him while no attack runs',[r2(p.x-l0),r2(P.x-h0)])}}else if(sc!=='flood')P.x=500;
 const x0=P.x;frames(.1);const es=[['zombie',120],['skeleton',-150]].map(([t,x])=>{const e=foe(t,x0+x);e.hp=e.mh=1e6;e.ng=99;e.dx0=x;return e});
 const calm=()=>{P.crit=0;P.hp=P.mh;for(const e of es){e.tm=9;e.s='idle';e.x=x0+e.dx0}eshots=[];zones=[]};
 down('g');let n=0;while(!P.hk&&n++<300){calm();frames(1/60)}if(!P.hk){fail('no held skill',P.sk0);up('g');keysUp();return}calm();frames(.05);
 if(sc==='air'){P.y=G-150;P.on=false;P.vy=0;frames(1/60)}
 if(led){P.x=led.x+led.w/2;P.y=led.y;P.on=true;P.vy=0;   /* back to its middle: the held skill may have walked him along it */
  if(sc==='crumbling ledge'){led.cr=1;led.ct=.5}}        /* it has warned already: half a second more and it breaks */
 cracks=[];
 const px=P.x,py=P.y;hit('2');n=0;while(P.sk0!=='cbo'&&n++<12)frames(1/60);if(P.sk0!=='cbo'){fail('did not start',P.sk0);up('g');keysUp();return}ran++;
 const onIt=!!led&&P.on&&onPlat(P,led),tm0=led?led.tm:0,px1=P.x;if(onIt)rode[sc]=(rode[sc]||0)+1;
 const c=CBO,hp0=es.map(e=>e.hp);let t=0,dx=0,dy=0,brk=0;if(!cboX(c)||cboX(c).k!==1)fail('no attack of its own',0);
 while(P.sk0==='cbo'&&t<5){calm();frames(1/60);t+=1/60;dx=Math.max(dx,Math.abs(P.x-px));if(sc!=='flood')dy=Math.max(dy,Math.abs(P.y-py));if(onIt&&led.dead&&!brk)brk=r2(t);if(CBO.on)draw1()}
 up('g');keysUp();
 if(onIt&&sc==='moving ledge'){if(Math.abs(led.tm-tm0)>.04)fail('the ledge under him went on during the attack',r2(led.tm-tm0));if(Math.abs(P.x-px1)>1)fail('he rode away on the ledge',r2(P.x-px1));const t1=led.tm;frames(.3);if(!(led.tm-t1>.25))fail('the ledge does not go on afterwards',r2(led.tm-t1))}
 if(onIt&&sc==='crumbling ledge'){if(brk)fail('the ledge broke under him during the attack',brk);else{if(Math.abs(led.ct-.5)>.04)fail('its time went on during the attack',r2(led.ct));frames(.8);if(!led.dead)fail('the ledge does not break afterwards',r2(led.ct))}}
 if(!(t>1.8&&t<3.2))fail('how long it took',r2(t));if(dx>4||dy>4)fail('he was moved',[r2(dx),r2(dy)]);
 if(es.some((e,i)=>!(hp0[i]-e.hp>0)))fail('an enemy was not struck',es.map((e,i)=>Math.round(hp0[i]-e.hp)));
 {const mk=cracks.filter(k=>k.cb===1),want=sc==='flood'?0:2;if(mk.length!==want||(want&&!es.every(e=>mk.some(k=>Math.abs(k.x-(x0+e.dx0))<45&&k.y===G))))fail('the wounds of the great moment in the floor ('+want+')',mk.map(k=>[Math.round(k.x-x0),k.y]));if(sc==='flood'&&cracks.some(k=>k.cb))fail('a planted thing wounds the floor under water',1)}
 if(P.w!==a||String(SAVE.wl)!==String([a,b]))fail('his weapons afterwards',[P.w,String(SAVE.wl)]);if(CBO.on||CBO.pts.length||CBO.L.length||cboPose())fail('something was left behind',1);
 frames(.4);if(errs().length)fail('error',errs().slice(0,2))};
for(const sc of SC)NEW.forEach(([a,b],i)=>run(a,b,sc,i>0));   /* (the flooded island is made once and kept for all twelve: its water takes fifteen seconds to rise) */
rec('all '+NEW.length*SC.length+' runs started: twelve attacks, '+SC.join(' and '),ran===NEW.length*SC.length,ran);
rec('each lasts its time, strikes both enemies, leaves him where he was, its wounds in the floor and nothing else behind',!bad.length,bad.slice(0,8));
for(const sc of SC)if(/moving|crumbling/.test(sc))rec('on the '+sc+' at least eight of the twelve start while he stands on it (the others start in the air: their held skill had lifted him), and under those it waits',rode[sc]>=8,rode[sc]);
if(SC.includes('flood'))rec('the island was under water in all twelve',wet===12,wet);
rec('after each half of every picture the weapon in hand, the carried weapons and SPP are what they were',frm>NEW.length*SC.length*60&&!swapped,{swapped,pictures:frm});
{const src=NEW.map(([a,b])=>{const X=CBOX2[a*8+b];return String(X.p)+String(X.m)+String(X.d)}).concat([eaCmv,ecBmv,ecCmv].map(String)).join('\n');
 rec('none of the twelve writes the saved game or the weapon in hand, and none throws dice',src.length>40000&&!/\bSAVE\.\w+(\.\w+)*\s*=[^=]|\bSAVE\.\w+\.(push|pop|splice|shift|unshift)\(|\bP\.w\s*=[^=]|\brnd\(|Math\.random/.test(src),src.length)}
rec('no error',!errs().length,errs());
}catch(e){rec('THE TEST THREW',false,String(e&&e.stack||e).slice(0,900))}
{const out={steps:BH.steps,data:BH.data,errors:errs()};window.__noCamp=1;const p=document.createElement('pre');p.id='__t';p.textContent='B64['+btoa(unescape(encodeURIComponent(JSON.stringify(out))))+']';document.body.appendChild(p)}
})();
