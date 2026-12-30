/* A weapon combo's great moment is painted as wide as it strikes (2.9.0) */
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
/* The great moment of a weapon combo is as wide as its damage. The owner, 2026-12-28: "make duo atks who have small aoe have bigger aoe", "for example sotmr's rage + rapier".
   By the rules of then that moment (CBO.tf) struck everybody on the screen (since 2.14.0: everybody its picture reaches, see combo-reach; along the floor that is still the whole screen, for every order but the Ballista); the picture was one great strike in the middle. In the 44 orders without an attack of their own, one shape of the striking weapon
   now runs along the floor from edge to edge and is whole when the damage falls. Measured on the game's canvas: what the combo's strikes paint (cboDraw alone, without the moving weapon's own picture CBOD[a]) in the frame in which the damage of the great moment fell. */
const part=undefined,XS=[-345,-230,-110,95,175,265,350];
const scene=(a,b,more)=>{fresh({d:2,w:[a,b]});isle(6,{goal:'clear',th:'meadow',name:'T'});enemies=[];cleared=false;P.x=Math.round(WW/2);const L=[];for(const dx of XS){const e=foe('brute',P.x+dx);L.push(e)}
 if(more){L.push(foe('bat',P.x-290));const h=foe('brute',P.x+310);h.y=G-96;h.gxT=1;L.push(h)}for(const e of L){e.hp=e.mh=1e7}
 noDraw(1);frames(.5,()=>{P.hp=P.mh;for(const e of L){e.cd=9;e.s='idle';e.vx=0;if(e.gxT){e.y=G-96;e.vy=0}}});return L};
const hold=L=>()=>{P.hp=P.mh;for(const e of L){e.cd=9;e.s='idle';e.vx=0;if(e.gxT){e.y=G-96;e.vy=0}}};
/* what the combo's strikes paint in this very moment, alone on a canvas of one colour that no weapon has (the game's own canvas and its own painter cboDraw, behind him and in front of him).
   Two whole pictures of one moment cannot be compared: enemies sway from picture to picture */
const px=()=>g.getImageData(0,0,cv.width,cv.height).data;
const alone=a=>{const D0=CBOD[a];CBOD[a]=()=>{};try{g.save();g.setTransform(1,0,0,1,0,0);g.globalAlpha=1;g.fillStyle='#ff00ff';g.fillRect(0,0,cv.width,cv.height);g.setTransform(S,0,0,S,0,0);g.translate(-cam,-camY);cboDraw(0);cboDraw(1);g.restore()}finally{CBOD[a]=D0}const d=px();draw0();return d};
/* the columns (game units) in which something is painted between the heights y0 and y1 of the screen, at least two units high */
const cols=(A,y0,y1)=>{const k=cv.width/W,w=cv.width,C=new Uint8Array(W),m=Math.ceil(2*k);for(let x=0;x<W;x++){const X=Math.floor((x+.5)*k);let n=0;for(let y=Math.max(0,Math.floor(y0*k));y<Math.min(cv.height,Math.ceil(y1*k));y++){const i=(y*w+X)*4;if(Math.abs(A[i]-255)+A[i+1]+Math.abs(A[i+2]-255)>45&&++n>=m)break}C[x]=n>=m?1:0}return C};
const sum=(C,x0,x1)=>{let n=0;for(let x=Math.max(0,Math.round(x0));x<Math.min(W,Math.round(x1));x++)n+=C[x];return n};
const run=(a,b,pic,more)=>{const L=scene(a,b,more),h0=L.map(o=>o.hp);P.f=1;cboGo(a,b);const own=!!CBOX2[a*8+b],c=CBO,r={own,k:WP[a].n+' + '+WP[b].n};
 frames(7,()=>{hold(L)();return c.fd===1||P.sk0!=='cbo'});r.fd=c.fd;
 if(pic&&c.fd){const A=alone(a),gy=c.gy-camY,C=cols(A,gy-60,gy+10);r.wide=sum(C,0,W)/W;
  r.miss=[];L.forEach((o,i)=>{const x=o.x-cam,y=cy(o)-camY,Co=cols(A,y-30,y+30);if(sum(Co,x-9,x+9)<(i<7?9:4))r.miss.push(i)   /* half of his width; a quarter for the two high up, whom one thin tongue reaches */})}
 frames(7,()=>{hold(L)();return P.sk0!=='cbo'});noDraw(0);r.dmg=L.map((o,i)=>Math.round(h0[i]-o.hp));r.end=P.sk0!=='cbo';return r};
const ORD=[];for(let a=0;a<8;a++)for(let b=0;b<8;b++)if(a!==b)ORD.push([a,b]);
const GEN=ORD.filter(([a,b])=>!CBOX2[a*8+b]),OWN=ORD.filter(([a,b])=>CBOX2[a*8+b]);
/* since 2.11.0 all fourteen orders with the hidden weapon are attacks of their own: 32 orders are left with ready-made strikes, of seven striking weapons */
rec('32 orders without an attack of their own, 24 with one',GEN.length===32&&OWN.length===24,[GEN.length,OWN.length]);
rec('no order with ready-made strikes holds or strikes with the hidden weapon',GEN.every(([a,b])=>a!==7&&b!==7),GEN.filter(([a,b])=>a===7||b===7));
/* damage of every order to seven enemies (six of the combo and one more): as measured.
   2.12.0: measured anew, because every combo does a quarter less (1.35 times its two held skills, it was 1.8; the owner, 2026-12-29: "nerf all duo atks damage overall"):
   every number is the one of 2.11.2 times .75, and for Storm's Rage with the trident times .75 times .7/.45 (its own share grew from .45 to .7), rounded.
   2.14.0: one number changed, the seventh enemy of order 11 (Spear + Bow, the Ballista) from 72 to 0. The six he fights stand to the left on average here, so the
   ballista looks left, and the seventh stands 350 to the right: behind it, where neither its bolt nor its tower is (the owner, 2026-12-29: "still make them
   somewhat logical"). Every other number is as it was: on the floor every other order still reaches from edge to edge */
const DMG=/*DMG*/{"1":[231,231,231,231,231,231,115],"2":[396,396,396,396,396,396,198],"3":[267,267,267,267,267,267,134],"4":[312,312,312,312,312,312,156],"5":[366,366,366,366,366,366,183],"6":[275,275,275,275,275,275,138],"7":[459,459,459,459,459,459,230],"8":[231,231,231,231,231,231,115],"10":[273,273,273,273,273,273,136],"11":[144,144,144,144,144,144,0],"12":[189,189,189,189,189,189,95],"13":[243,243,243,243,243,243,122],"14":[153,153,153,153,153,153,76],"15":[336,336,336,336,336,336,168],"16":[396,396,396,396,396,396,198],"17":[273,273,273,273,273,273,136],"19":[309,309,309,309,309,309,155],"20":[354,354,354,354,354,354,177],"21":[408,408,408,408,408,408,204],"22":[317,317,317,317,317,317,159],"23":[501,501,501,501,501,501,250],"24":[267,267,267,267,267,267,134],"25":[144,144,144,144,144,144,72],"26":[309,309,309,309,309,309,155],"28":[225,225,225,225,225,225,113],"29":[279,279,279,279,279,279,140],"30":[189,189,189,189,189,189,95],"31":[373,373,373,373,373,373,186],"32":[312,312,312,312,312,312,156],"33":[189,189,189,189,189,189,95],"34":[354,354,354,354,354,354,177],"35":[225,225,225,225,225,225,113],"37":[324,324,324,324,324,324,162],"38":[234,234,234,234,234,234,117],"39":[417,417,417,417,417,417,209],"40":[366,366,366,366,366,366,183],"41":[243,243,243,243,243,243,122],"42":[408,408,408,408,408,408,204],"43":[279,279,279,279,279,279,140],"44":[324,324,324,324,324,324,162],"46":[288,288,288,288,288,288,144],"47":[471,471,471,471,471,471,236],"48":[275,275,275,275,275,275,138],"49":[153,153,153,153,153,153,76],"50":[317,317,317,317,317,317,159],"51":[189,189,189,189,189,189,95],"52":[234,234,234,234,234,234,117],"53":[288,288,288,288,288,288,144],"55":[266,266,266,266,266,266,133],"56":[459,459,459,459,459,459,230],"57":[336,336,336,336,336,336,168],"58":[501,501,501,501,501,501,250],"59":[373,373,373,373,373,373,186],"60":[417,417,417,417,417,417,209],"61":[471,471,471,471,471,471,236],"62":[266,266,266,266,266,266,133]}/*DMG*/;
const mine=part===undefined?ORD:ORD.filter((o,i)=>i%2===part),thin=[];let least=1;const far=[],dm={},bad=[],stuck=[];
for(const [a,b] of mine){const own=!!CBOX2[a*8+b],r=run(a,b,!own);dm[a*8+b]=r.dmg;if(!r.end||!r.fd)stuck.push(r.k);if(DMG&&String(DMG[a*8+b])!==String(r.dmg))bad.push([r.k,r.dmg,DMG[a*8+b]]);
 if(!own){least=Math.min(least,r.wide);if(!(r.wide>=.7))thin.push([r.k,r2(r.wide)]);if(r.miss.length)far.push([r.k,r.miss])}}
if(!DMG)for(let a=0;a<8;a++){const o={};for(const k in dm)if(k>>3===a)o[k]=dm[k];note('dmg'+a,o)}
note('the narrowest of the orders with ready-made strikes, share of the screen\'s width',r2(least));rec('every combo comes to its great moment and ends',!stuck.length,stuck);
rec('in the great moment the strikes cover at least 70% of the screen\'s width at the enemies\' height, in each of the '+mine.filter(([a,b])=>!CBOX2[a*8+b]).length+' orders',!thin.length,[thin.length,thin.slice(0,12)]);
rec('and reach every one of the seven enemies that are struck then',!far.length,[far.length,far.slice(0,8)]);
rec('damage to each of the seven enemies as recorded, in all '+mine.length+' orders',!!DMG&&!bad.length,DMG?[bad.length,bad.slice(0,4)]:'no table');
if(part===undefined||part===0){
 /* somebody in the air and somebody on a ledge are reached too: one order per striking weapon */
 const hi=[];for(const [a,b] of [[2,0],[2,1],[1,2],[0,3],[1,4],[0,5],[0,6]]){const r=run(a,b,1,1);if(r.miss.length||!(r.wide>=.7))hi.push([r.k,r.miss,r2(r.wide)])}
 rec('a flier and an enemy 96 units above the floor are reached as well, with each of the seven striking weapons that have a ready-made strike',!hi.length,hi);
 /* the twelve attacks of the hidden weapon (2.11.0) have pictures of their own: in the great moment, when everybody on the screen is struck, each picture touches
    every one of the nine (measured as above: half of his width painted at his height, a quarter for the two high up). Needle and Thread missed five of them at first:
    its loops were still open in that instant; the pull leaves a stitch on everybody now */
 const NEW=[[7,0],[0,7],[7,1],[1,7],[7,2],[2,7],[7,3],[3,7],[4,7],[7,4],[7,5],[5,7]],nm=[];for(const [a,b] of NEW)for(const k of [11,44,88]){cboN=k;const r=run(a,b,1,1);if(!r.own||!r.fd||!r.end||r.miss.length)nm.push([CBONM[a][b],k,r.own,r.fd,r.end,r.miss])}   /* cboN: three of the shapes its lightning takes (a long fork to the one high up strayed past him in some: it goes THROUGH him now) */
 rec('the twelve attacks of the hidden weapon touch every enemy in their great moment, the flier and the one 96 units up as well, in three shapes of their lightning',!nm.length,nm);
 /* the attacks of their own: the painter of the ready-made strikes' floor shape (cbwDraw) is never called in them (half a second from the great moment on, painted;
    since 2.14.0 one strike of the weapon may be painted on one of the six whom such a picture does not reach, see combo-reach: none here, all stand on the floor), and the code of the
    twelve older ones is as it was (OLD: the twelve of before 2.11.0; the twelve new blocks stand beside them and override none).
    Two pictures of one moment cannot be compared there: several of them change from picture to picture */
 const diff=[],OLD=[1,2,4,8,11,19,20,24,32,34,55,62];let hs=0;for(const [a,b] of OWN){const X=CBOX2[a*8+b];if(OLD.includes(a*8+b))for(const ch of String(X.p)+String(X.m)+String(X.d))hs=(hs*31+ch.charCodeAt(0))>>>0;
  const L=scene(a,b);P.f=1;cboGo(a,b);frames(7,()=>{hold(L)();return CBO.fd===1||P.sk0!=='cbo'});let n=0;if(typeof cbwDraw==='function'){const f0=cbwDraw;cbwDraw=function(){n++;return f0.apply(this,arguments)};try{noDraw(0);frames(.5,hold(L))}finally{cbwDraw=f0}}if(n)diff.push([WP[a].n+' + '+WP[b].n,n]);frames(7,()=>{hold(L)();return P.sk0!=='cbo'});noDraw(0)}
 rec('the painter of the ready-made strikes\' floor shape is never called in the '+OWN.length+' attacks of their own',!diff.length,diff);
 rec('and the code of the twelve older ones is as it was (plan, way and picture)',hs===/*HS*/3695830902/*HS*/,hs);
 const src=[typeof cbwDraw==='function'?cbwDraw:'',typeof cbwUp==='function'?cbwUp:'',typeof cbwBand==='function'?cbwBand:''].concat(typeof CBW==='undefined'?[]:CBW).map(String).join('\n');
 rec('the new painters throw no dice and read no pixels',!/rnd\(|Math\.random|getImageData|shadowBlur/.test(src),'');}
/* a great beast is ONE enemy for the shape too: against the Hydra (some twenty places a blow can land on) at most one tongue rises from it, not a fan of spikes; and drawing does not touch her books (b.hx) */
{const up0=cbwUp,l0=akLens,z0=zbLine;let IN=0,N=0,MX=0;const bad=[];
 cbwUp=function(c,q){IN=1;N=0;try{return up0(c,q)}finally{IN=0;MX=Math.max(MX,N)}};akLens=function(){if(IN)N++;return l0.apply(this,arguments)};zbLine=function(){if(IN)N++;return z0.apply(this,arguments)};
 try{for(const[a,b]of[[2,0],[2,1],[1,2],[0,3],[1,4],[0,5],[0,6]]){fresh({d:2,w:[a,b]});const B0=sea(3);P.x=1000;frames(.2);B0.st.in=1;B0.st.cd=1e7;P.x=1280;P.y=G-60;frames(.3,()=>{gs.oqT=1e6});for(const o of B0.tg)o.hp=o.mh=1e7;
   MX=0;let hx=1;P.f=1;cboGo(a,b);frames(6,()=>{P.hp=P.mh;gs.oqT=1e6;if(CBO.t>=CBO.tf-.05&&CBO.t<=CBO.tf+.3){const mark={m:1};B0.hx=mark;cboDraw(0);cboDraw(1);if(B0.hx!==mark)hx=0;B0.hx=null}return P.sk0!=='cbo'});
   if(MX>1||!hx)bad.push([WP[a].n+' + '+WP[b].n,MX,hx])}}finally{cbwUp=up0;akLens=l0;zbLine=z0}
 rec('against the Hydra at most one tongue rises from the shape, with each of the seven striking weapons, and drawing leaves her books alone',!bad.length,bad)}
rec('no error',!errs().length,errs());
}catch(e){rec('THE TEST THREW',false,String(e&&e.stack||e).slice(0,900))}
{const out={steps:BH.steps,data:BH.data,errors:errs()};window.__noCamp=1;const p=document.createElement('pre');p.id='__t';p.textContent='B64['+btoa(unescape(encodeURIComponent(JSON.stringify(out))))+']';document.body.appendChild(p)}
})();
