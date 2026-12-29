/* What a duo attack leaves on the floor (2.11.0): a wound under everybody the great moment strikes, and where a spear, rods, daggers, a wedge or a boulder went in; all 56 orders */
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
/* duo-marks: what a duo attack leaves on the floor (2.11.0; the owner: "make the atks marks !").
   Every heavy blow wounds the floor it lands on; the duo attacks, the heaviest blows of all, left it untouched. Now the great moment leaves a wound under everybody it
   strikes who has a floor under him, as wide as a heavy blow's (74 to 78) and staying more than twice as long; with the hidden weapon in the pair lightning runs in the
   cracks, its burnt trace lies there and lightning crawls over all it struck. Nothing under a flier high up, nothing in the deep sea.
   What an attack plants (a spear, rods, daggers, a wedge, the pit a boulder leaves) wounds the floor where it goes in, before the great moment.
   All 56 orders, each started through the real keys; the attack itself runs on the rules alone (ticks), which is where the wounds are made. */
const bad=[],PAIRS=[];for(let a=0;a<8;a++)for(let b=0;b<8;b++)if(a!==b)PAIRS.push([a,b]);let ran=0,withSr=0,dents=0,batHit=0;const broke=[];
const prep=(a,b)=>{heldTip=1;cboTip=1;SAVE.wl=[a,b];P.w=a;stats();P.dg=2;P.srX=null;P.cds=P.cds.map(()=>0);P.cdt=P.cdt.map(()=>0);if(typeof bqFill==='function')bqFill();P.crit=0};
const nm=(a,b)=>(typeof CBONM!=='undefined'&&CBONM[a]&&CBONM[a][b])||(WP[a].n+' + '+WP[b].n);
/* what the five attacks that plant something leave where it goes in: how wide (from, to) */
const DENT={[7*8+1]:[58,58],[7*8+0]:[33,37.5],[7*8+4]:[32,32],[2*8+7]:[104,104],[7*8+2]:[66,66]};
const start=(tag,calm)=>{down('g');let n=0;while(!P.hk&&n++<300){calm();frames(1/60)}if(!P.hk){bad.push([tag,'no held skill',P.sk0]);up('g');keysUp();return false}calm();frames(.05);
 hit('2');n=0;while(P.sk0!=='cbo'&&n++<12)frames(1/60);if(P.sk0!=='cbo'){bad.push([tag,'did not start',P.sk0]);up('g');keysUp();return false}return true};
const run=(a,b)=>{const tag=nm(a,b),fail=(w,i)=>bad.push([tag,w,i]),sr=a===7||b===7;
 fresh({d:1,w:[a,b],armor:[]});empty();prep(a,b);P.x=Math.round(WW/2);const x0=P.x;
 /* one ledge of its own, 96 over the floor, to one side of him; the island's other ledges are put away (they are dealt anew each time) */
 const p=PL.find(q=>!q.dead&&q.w>90);if(!p){fail('no ledge',0);return}PL.forEach(q=>{q.mvx=q.cr=q.bo=0;q.ct=0;if(q!==p)q.x=q.x0=-9000});p.x=p.x0=x0+170;p.y=G-96;
 const es=[['zombie',110,0],['skeleton',-150,0],['zombie',170+p.w/2,G-96],['bat',-230,G-170]].map(([t,dx,y])=>{const e=foe(t,x0+dx);e.hp=e.mh=1e6;e.ng=99;e.x1=x0+dx;if(y){e.y=e.y1=y;if(FLY[t])e.hy=y}return e});
 const calm=()=>{P.crit=0;P.hp=P.mh;for(const e of es){e.tm=9;e.s='idle';e.x=e.x1;if(e.y1){e.y=e.y1;e.vy=0;if(!FLY[e.t])e.on=true}}eshots=[];zones=[]};
 frames(.1);if(!start(tag,calm))return;ran++;
 cracks=[];AKG.length=0;for(const e of es)e.gxlz=undefined;
 const c=CBO,hp0=es.map(e=>e.hp);let before=[],t=0;
 t=ticks(5,()=>{if(P.sk0!=='cbo')return true;calm();if(!c.fd)before=cracks.filter(k=>k.cb===2).map(k=>k.r)});
 up('g');keysUp();
 /* (the bat is struck when it is on the screen in the great moment: the daggers' held skill carries him and the picture away from it. The axe's held skill breaks the ledge:
    the one who stood on it hangs for a moment, and the wound is on the floor he will fall on) */
 const hitE=es.map((e,i)=>hp0[i]-e.hp>0),Y2=p.dead?G:G-96;if(p.dead)broke.push(tag);if(hitE[3])batHit++;
 if(!(t<4.9))fail('it does not end',r2(t));if(!(hitE[0]&&hitE[1]&&hitE[2]))fail('a walker was not struck',es.map((e,i)=>Math.round(hp0[i]-e.hp)));
 const gm=cracks.filter(k=>k.cb===1),at=(e,Y)=>gm.filter(k=>Math.abs(k.x-e.x1)<45&&Math.abs(k.y-Y)<1).length;
 if(at(es[0],G)!==1||at(es[1],G)!==1)fail('one wound under each of the two on the floor',gm.map(k=>[Math.round(k.x-x0),k.y]));
 if(at(es[2],Y2)!==1)fail('one wound under the one on the ledge: on the ledge, or on the floor below when the ledge is broken',[p.dead,gm.map(k=>[Math.round(k.x-x0),k.y])]);
 if(gm.some(k=>Math.abs(k.x-es[3].x1)<45)||gm.length!==3)fail('none under the flier, three in all',gm.map(k=>[Math.round(k.x-x0),k.y]));
 if(!gm.every(k=>k.r>=70&&k.l>=6.5))fail('as wide as a heavy blow, and it stays',gm.map(k=>[k.r,r2(k.l)]));
 const burn=AKG.filter(q=>q.k==='burn'&&q.m>3).length,crawl=es.filter(e=>e.gxlz===T).length,nHit=hitE.filter(Boolean).length;
 if(sr){withSr++;if(!gm.every(k=>k.z===1)||burn!==3||crawl!==nHit||es.some((e,i)=>(e.gxlz===T)!==hitE[i]))fail('the hidden weapon: lightning in the cracks, three burnt traces, lightning over exactly those it struck',[gm.map(k=>k.z),burn,crawl,nHit])}
 else if(gm.some(k=>k.z)||burn||crawl)fail('lightning without the hidden weapon',[gm.map(k=>k.z),burn,crawl]);
 const D=DENT[a*8+b];if(D){dents++;if(!(before.length&&before.every(r=>r>=D[0]&&r<=D[1])&&c.zm))fail('what it plants wounds the floor where it goes in, before the great moment',[before.map(r2),c.zm])}
 else if(cracks.some(k=>k.cb===2))fail('a planted thing where nothing is planted',1)};
PAIRS.forEach(([a,b])=>run(a,b));
rec('all 56 orders start',ran===56,ran);
rec('the great moment wounds the floor under everybody it strikes who has a floor under him (two on the floor, one on a ledge), not under the flier; as wide as a heavy blow and it stays; lightning in it only with the hidden weapon; what an attack plants wounds the floor where it goes in',!bad.length,bad.slice(0,40));
rec('fourteen orders have the hidden weapon, five attacks plant something; the flier high up is struck in most (and never has a wound under it)',withSr===14&&dents===5&&batHit>=40,[withSr,dents,batHit]);
note('the ledge was broken by the held skill in',broke);note('the flier was struck in',batHit);
/* a crowd: at most nine wounds, however many are struck */
{const [a,b]=[2,0];fresh({d:1,w:[a,b],armor:[]});empty();prep(a,b);P.x=Math.round(WW/2);const x0=P.x,es=[];for(let i=0;i<14;i++){const e=foe('zombie',x0+(i-6.5)*42);e.hp=e.mh=1e6;e.ng=99;e.x1=e.x;es.push(e)}
 const calm=()=>{P.crit=0;P.hp=P.mh;for(const e of es){e.tm=9;e.s='idle';e.x=e.x1}eshots=[];zones=[]};frames(.1);
 if(start('crowd',calm)){cracks=[];ticks(5,()=>{if(P.sk0!=='cbo')return true;calm()});up('g');keysUp()}
 const n=cracks.filter(k=>k.cb===1).length,hit=es.filter(e=>e.hp<e.mh).length;rec('fourteen enemies in a row are struck, and nine wounds are left: not one for each',hit===14&&n===9,{hit,n})}
/* the deep sea: nothing */
{let left=0,went=0;for(const [a,b] of [[7,6],[6,7],[0,1]]){fresh({d:1,w:[a,b]});sea(1);frames(.4);prep(a,b);const calm=()=>{P.crit=0;P.hp=P.mh};
  if(start(nm(a,b)+', sea',calm)){went++;cracks=[];ticks(5,()=>{if(P.sk0!=='cbo')return true;calm()});up('g');keysUp();left+=cracks.filter(k=>k.cb).length}}
 rec('in the deep sea three attacks run and none leaves a wound',went===3&&left===0,{went,left})}
{const src=[cboMark,cboMarkAt,cboDent,cboFloorY,cboTag].map(String).join('\n');rec('the marks throw none of the fight\'s dice and write nothing of the saved game',src.length>900&&!/\brnd\(|Math\.random|\bSAVE\./.test(src),src.length)}
rec('no error',!errs().length,errs());
}catch(e){rec('THE TEST THREW',false,String(e&&e.stack||e).slice(0,900))}
{const out={steps:BH.steps,data:BH.data,errors:errs()};window.__noCamp=1;const p=document.createElement('pre');p.id='__t';p.textContent='B64['+btoa(unescape(encodeURIComponent(JSON.stringify(out))))+']';document.body.appendChild(p)}
})();
