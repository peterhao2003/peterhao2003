/* The owner about the leather armor, 2026-12-30: "custom for enchange etc animations", and 2026-12-31: "don't make anything sloppy".
   A leather piece made stronger at a forge (stages 2, 3, 4 for 3, 6, 9 skill points) has a scene of its own, FSJ.ulhelm / ulchest / ullegs / ulboots, not the Sword's:
   Grudge Cap "Whistle the stars down!" / "Stitch them in!", Smuggler's Jerkin "Shake the pockets out!" / "Lace them in!", Courier's Leggings "Run the stars down!" / "Rub them in!",
   Grasshopper Boots "Brush the stars up!" / "Buff them in!". Every scene is played for every race and for the stages 2, 3 and 4 with taps at an even rhythm (one every 10 pictures):
   as many stars come as the stage costs and all go in, the points are paid once, the piece's place on him is bare while it lies on the bench, the bench piece is made of the
   leather painters' pictures (lxPiece; a vampire's cap is his tied band, lxVBand) of the old stage and of the new one, the end lasts 3.5 to 5 s, he puts the piece on in it, his soles
   stay on the floor (the boots: ONE hop straight up, no higher than he is tall), in the end FG is null and he wears the piece at the new stage, scErr stays empty, ten moments of each scene
   differ from the moment before, and no fsBurst (but the engine's own light in fsWornD) and no fsThorns runs.
   On a build without these scenes the leather piece falls back to "Sharpening the Sword" and this test fails by name */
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
scenes(1);
const KS=['lhelm','lchest','llegs','lboots'],RACES=Object.keys(RC),
 ORD={lhelm:['Whistle the stars down!','Stitch them in!'],lchest:['Shake the pockets out!','Lace them in!'],llegs:['Run the stars down!','Rub them in!'],lboots:['Brush the stars up!','Buff them in!']};
/* what is counted while a scene runs */
let C=null,inWorn=0,inPic=0,Q=null;
{const b0=fsBurst,t0=fsThorns,w0=fsWornD,p0=fsPic,x0=lxPiece,v0=lxVBand,d0=drawP,l0=hxLeg;
 fsBurst=function(){if(C&&!inWorn)C.burst++;return b0.apply(this,arguments)};fsThorns=function(){if(C)C.thorns++;return t0.apply(this,arguments)};
 fsWornD=function(){inWorn++;try{return w0.apply(this,arguments)}finally{inWorn--}};
 fsPic=function(){inPic++;try{return p0.apply(this,arguments)}finally{inPic--}};
 lxPiece=function(k,st){if(C&&inPic)C.paint.push(k+st);return x0.apply(this,arguments)};
 lxVBand=function(hy,st){if(C&&inPic)C.paint.push('band'+st);return v0.apply(this,arguments)};
 /* how high his soles are over the floor (as the suite's forge-endings measures it) */
 drawP=function(){const z=PZ;if(!Q||!z)return d0.apply(this,arguments);Q.b=g.getTransform();Q.s=[];try{return d0.apply(this,arguments)}finally{if(Q.s.length===2){const a=Math.max(...Q.s)-P.y;Q.up=Math.max(Q.up,-a);if(a>Q.low){Q.low=a;Q.lowAt=FG?FG.e:-1}Q.n++;const air=-a>1.5;if(air&&!Q.air)Q.hops++;Q.air=air;if(air)Q.dx=Math.max(Q.dx,Math.abs(z.x||0))}Q.b=null}};
 hxLeg=function(hx,hy,t,k,L,fr,vp,al,ab,fx){if(Q&&Q.b){const m=g.getTransform(),a=t+k,ax=hx-Math.sin(t)*11-Math.sin(a)*8.6,ay=hy+Math.cos(t)*11+Math.cos(a)*8.6,b=a+(fx||0),q=(x,y)=>{const u=ax+x*Math.cos(b)-y*Math.sin(b),v=ay+x*Math.sin(b)+y*Math.cos(b);return(m.b*u+m.d*v+m.f-Q.b.f)/Q.b.d};Q.s.push(Math.max(q(10.4,5.4),q(-4.4,5.4)))}return l0.apply(this,arguments)}}
/* a small copy of the screen, to tell two moments apart */
const sc=document.createElement('canvas');sc.width=160;sc.height=90;const sx=sc.getContext('2d',{willReadFrequently:true});
const shot=()=>{sx.drawImage(cv,0,0,160,90);return sx.getImageData(0,16,160,74).data},diff=(a,b)=>{let s=0;for(let i=0;i<a.length;i+=4)s+=Math.abs(a[i]-b[i])+Math.abs(a[i+1]-b[i+1])+Math.abs(a[i+2]-b[i+2]);return s/(a.length/4*3)};
const R={},t00=performance.now();
function run(k,race,lv){const nm=AR[k].n+', '+race+', stage '+(lv+2)+': ',sl=arSlot(k),cost=arCost(lv),o={};R[k+' '+race+' '+(lv+2)]=o;
 fresh({d:0,w:[0,5],race,armor:[k],save(){SAVE.al[k]=lv}});
 setupStage(5,{s:5,kind:'normal',goal:'clear',th:'meadow',name:'Test',haz:'',chest:false,forge:true});cut=null;fade=0;gs.ev=null;enemies=[];cleared=true;P.sp=50;stats();P.x=gs.fx-50;P.y=G;P.on=true;scErr='';
 noDraw(1);frames(.3);noDraw(0);C={burst:0,thorns:0,paint:[]};startForge(0,1,k);const f=FG;
 if(!f||!fsUp()){rec(nm+'the job begins in the close view',false,{fg:!!f});C=null;FG=null;return}
 const J=f.j,own=J===FSJ['u'+k]&&J.t==='Making the '+AR[k].n+' stronger'&&J.did==='The '+AR[k].n+(AXPLU[k]?' are':' is')+' stronger'&&J.st.length===2&&J.st[0][1]===ORD[k][0]&&J.st[1][1]===ORD[k][1]&&J!==FSJ.e0;
 o.t=J.t;rec(nm+'a scene of its own, not the Sword\'s (title, the two orders, what the end says)',own,{t:J.t,did:J.did,orders:J.st.map(q=>q[1])});
 rec(nm+'while it lies on the bench its place on him is bare, the rest is worn as before',arSt(sl)===0&&f.ns===lv+2,{st:arSt(sl),ns:f.ns});
 /* taps at an even rhythm: one every 10 pictures */
 const S=[];let n=0,taps=0,bad=0,maxStars=0,sp0=P.sp;
 frames(40,()=>{if(!FG||FG!==f||f.done>0)return true;if(f.bad)bad=1;if(++n%10===0){D.w=.1;taps++;if([2,5,8,10,13,16].includes(taps))S.push(0)}else if(S.length&&S[S.length-1]===0&&n%10===4)S[S.length-1]=shot();if(f.us)maxStars=Math.max(maxStars,f.us.length)});
 o.taps=taps;o.stars=f.us?f.us.length:-1;o.in=f.ui;
 rec(nm+'taps at an even rhythm finish it ('+taps+'); as many stars came as the stage costs ('+cost+')',FG===f&&f.done>0&&taps>=17&&taps<30&&f.sn===cost&&!!f.us&&f.us.length===cost&&maxStars===cost,{taps,sn:f.sn,us:f.us&&f.us.length,ui:f.ui,done:f.done});
 rec(nm+'the skill points are paid once',P.sp===sp0-cost&&armLv(k)===lv+1,{sp0,sp:P.sp,lv:armLv(k)});
 const old=(lfuV(k,race)?'band':sl)+(lv+1),nw=(lfuV(k,race)?'band':sl)+(lv+2),io=C.paint.indexOf(old),inw=C.paint.indexOf(nw);
 rec(nm+'the piece on the bench is made of the leather painters\' pictures of the old stage and of the new one',io>=0&&inw>=0,{paint:C.paint.slice(0,8)});
 /* the end */
 Q={n:0,up:-9,low:-9,hops:0,air:false,dx:0};const dn=f.done;let wornAt=-1,e0=-1;const marks=[.5,1.5,2.5,3.5];
 frames(8,()=>{if(!FG||FG!==f)return true;if(f.bad)bad=1;if(wornAt<0&&!f.av)wornAt=f.e;if(marks.length&&f.e>=marks[0]){marks.shift();S.push(shot())}});
 o.end=r2(dn);o.up=r2(Q.up);o.low=r2(Q.low);o.lowAt=r2(Q.lowAt);o.worn=r2(wornAt);
 rec(nm+'every star went into the piece',f.ui===cost,{ui:f.ui});
 rec(nm+'the end lasts 3.5 to 5 s ('+r2(dn)+') and he puts the piece on in it',dn>=3.5&&dn<=5&&wornAt>.5&&wornAt<1.3,{dn,wornAt});
 if(k==='lboots')rec(nm+'ONE hop, straight up and down: his soles leave the floor once, no higher than he is tall ('+r2(Q.up)+' of 60), he stays over his place, and they are never in the floor',Q.hops===1&&Q.dx<=.5&&Q.up>12&&Q.up<=60&&Q.low<=2.5&&Q.n>60,{hops:Q.hops,dx:Q.dx,up:Q.up,low:Q.low,n:Q.n});
 else rec(nm+'his feet stay on the floor through the whole end (highest '+r2(Q.up)+', lowest '+r2(Q.low)+')',Q.up<=1.5&&Q.low<=2.5&&Q.n>60,{up:Q.up,low:Q.low,n:Q.n});
 Q=null;
 rec(nm+'in the end the job is gone and he wears the piece at the new stage',!FG&&!FSR&&worn(k)&&armLv(k)===lv+1&&arSt(sl)===5+lv+1&&P.sp===sp0-cost,{fg:!!FG,st:arSt(sl),lv:armLv(k),sp:P.sp});
 rec(nm+'no error in the scene, the close view never closed',!scErr&&!bad&&!errs().length,{scErr,bad,e:errs().slice(0,2)});
 rec(nm+'no fsBurst (but the engine\'s light when he puts it on), no fsThorns',C.burst===0&&C.thorns===0,{burst:C.burst,thorns:C.thorns});
 {const d=[];let ok=S.length===10&&S.every(x=>x&&x.length);if(ok)for(let i=1;i<S.length;i++){const v=diff(S[i-1],S[i]);d.push(r2(v));if(!(v>.5))ok=false}o.diff=d;rec(nm+'at ten moments the picture is another one than at the moment before',ok,{n:S.length,d})}
 C=null;scErr=''}
const lfuV=(k,race)=>k==='lhelm'&&race==='vampire';
for(const race of RACES)for(const k of KS)for(const lv of [0,1,2])run(k,race,lv);
note('seconds',r2((performance.now()-t00)/1000));
{const L=Object.keys(R).map(n=>n+': end '+R[n].end+' s, worn at '+R[n].worn+', soles up '+R[n].up+' low '+R[n].low+' at '+R[n].lowAt+', stars '+R[n].stars);for(let i=0;i<L.length;i+=12)note('runs '+RACES[i/12],L.slice(i,i+12))}
rec('all '+RACES.length*12+' scenes were played (four pieces, three stages, the races '+RACES.join(', ')+')',RACES.length>=6&&['human','vampire','wolfkin'].every(r=>RACES.includes(r))&&Object.keys(R).length===RACES.length*12&&Object.values(R).every(o=>o.end>0),Object.keys(R).length);
rec('no error',!errs().length,errs());
}catch(e){rec('THE TEST THREW',false,String(e&&e.stack||e).slice(0,900))}
{const out={steps:BH.steps,data:BH.data,errors:errs()};window.__noCamp=1;const p=document.createElement('pre');p.id='__t';p.textContent='B64['+btoa(unescape(encodeURIComponent(JSON.stringify(out))))+']';document.body.appendChild(p)}
})();
