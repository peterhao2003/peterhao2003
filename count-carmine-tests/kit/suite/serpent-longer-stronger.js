/* The Sea Serpent is longer and its attacks are stronger (2.8.0) */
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
/* The Sea Serpent is longer and its attacks are stronger (the owner, 2026-12-28: "make the sea serpent longer and give it stronger atks").
   Checked: its body is at least 1.4 times the 312 px it had, and what is painted is as long as what the rules know; every attack takes at least a quarter
   more of max health or covers at least a quarter more room than in 2.7.2 (the numbers of that version stand in WAS), with a warning no shorter;
   and every attack can still be answered by the slowest hero of the quest (97 px a second on land, as ocean-serpent-rules.js measures it) who begins the
   longest heavy swing of the game on the step the warning appears, on Hard and God, in both phases; and by a hero in full armor who may dash. */
noDraw(1);
const WAS={len:312,lu:{pc:.2,h:60,t:[1.6,1.35]},co:{pc:.22,r:78,t:[1.9,1.65]},wh:{pc:.15,r:62,t:[.95,.8]},sp:{pc:.09,r:24,t:[.8,.8],n:[3,4]},ro:{pc:.35,t:[3,3]},st:{pc:.2,r:34,n:6,t:[1.5,1.5]}};
const NM={lu:'lunge',co:'coil',wh:'whip',sp:'spit',ro:'roar',st:'storm'},HV=WP.map((w,i)=>[w.H.t,i]).filter(q=>q[1]<5&&q[1]!==3).sort((a,c)=>c[0]-a[0])[0][1];
const hero=(kind,d)=>{fresh({d,w:[HV,0],armor:kind==='armor'?['helm','chest','legs','boots']:[]});const b=sea(2);P.w=HV;stats();if(kind==='slow')P.spd=97/wtSpd();P.hp=P.mh;P.st=P.ms;P.hurt=0;return b};
const put=(x,y)=>{P.x=x;P.y=y;P.on=y>=G;P.vy=0};
const force=(b,k)=>{const st=b.st;if(k==='st'&&st.ph<2)st.ph=2;st.s='cr';st.nx=k;st.cd=0};
/* ---- 1. the length ---- */
{const len=dt=>{fresh({d:2});const b=sea(2),st=b.st;st.cd=1e9;let t=0;while(t<6){step(dt);t+=dt}let L=Math.hypot(OQS_SX[0]-st.hx,OQS_SY[0]-st.hy);for(let i=1;i<OQS_N;i++)L+=Math.hypot(OQS_SX[i]-OQS_SX[i-1],OQS_SY[i]-OQS_SY[i-1]);return L},a=len(1/60),c=len(1/250);
 note('body length (was 312)',[r2(a),r2(c)]);
 rec('the body is at least 1.4 times as long as it was (312 px), at 60 steps a second and at 250',a>=1.4*WAS.len&&c>=1.4*WAS.len&&Math.abs(a-c)<14,{a,c});
 rec('the painter knows every segment: its width table is as long as the body, the thickest part 18, the tail thin and never thinner than 5',BES.w.length===OQS_N&&OQS_SX.length===OQS_N&&Math.abs(oqsRad(3)-18)<.01&&oqsRad(OQS_N-1)>=5&&oqsRad(OQS_N-1)<7&&Array.from({length:OQS_N-4},(_,i)=>oqsRad(i+4)<oqsRad(i+3)).every(Boolean),{n:OQS_N,w:BES.w.length,tail:oqsRad(OQS_N-1)});
 rec('the trail it lies on is longer than the body',OQS_TN*OQS_TD>=OQS_N*OQS_GAP+40,{trail:OQS_TN*OQS_TD,body:OQS_N*OQS_GAP});
 rec('the storm crackles along the whole body: its circles go on to the tail, no more than 48 px apart',OQS_ST[OQS_ST.length-1]>=OQS_N-3&&OQS_ST.every((v,i)=>!i||v-OQS_ST[i-1]===4),OQS_ST)}
/* ---- 2. every attack: what it takes and what it covers, against 2.7.2 ---- */
const T={};
for(const d of [2,3])for(const k of ['lu','co','wh','sp','ro','st']){fresh({d});const b=sea(2),st=b.st;put(500,G);force(b,k);let ws=[],hp=P.mh,mx=0;
 ticks(14,()=>{for(const w of gs.oqW)if(!w.mSeen){w.mSeen=1;ws.push(w)}if(!ws.length)put(500,G);else if(k==='st')put(OQS_SX[12],OQS_SY[12]+26);if(P.hp<hp)mx=Math.max(mx,(hp-P.hp)/P.mh);hp=P.hp;return st.s==='ti'||mode!=='play'});
 const w=ws[0]||{},o=WAS[k],harder=w.pc/o.pc,room=k==='lu'?w.h/o.h:k==='ro'?1:(w.r*w.r)/(o.r*o.r)*(k==='st'?ws.length/o.n:1);
 T[NM[k]+(d===3?' God':' Hard')]={pc:w.pc,takes:r2(mx),r:w.r,h:k==='lu'?w.h:undefined,n:ws.length,warn:r2(w.m),harder:r2(harder),room:r2(room)};
 if(d===2){rec(NM[k]+': takes at least a quarter more of max health, or covers at least a quarter more room (harder x'+r2(harder)+', room x'+r2(room)+')',harder>=1.2499||room>=1.2499,{pc:w.pc,was:o.pc,r:w.r,h:w.h,n:ws.length});
  rec(NM[k]+': its warning is no shorter than it was ('+o.t[0]+' s; second phase '+o.t[1]+' s)',w.m>=o.t[0]-.011&&(k==='sp'||k==='ro'||k==='st'?OQS_K[k].t:OQS_K[k].t[1])>=o.t[1]-.001,{m:w.m});
  rec(NM[k]+': unanswered it takes what its share says ('+r2(Math.min(1,w.pc*3.5))+' of max health on Hard)',Math.abs(mx-Math.min(1,w.pc*3.5))<.04,{mx,pc:w.pc})}}
note('attacks',T);
/* ---- 3. still fair: the slowest hero, out of the longest heavy swing ---- */
const tryA=(k,kind,d,p2,way,o)=>{o=o||{};const b=hero(kind,d),st=b.st,x0=o.x||500,y0=o.y===undefined?G:o.y;put(x0,y0);if(p2){b.oqsHd.hp=b.oqsHd.mh*.4;ticks(.05)}force(b,k);
 const ws=[],res=[];let tW=-1,tOut=0,act=0,tHid=-1,m=0,hp=P.hp,loss=0;
 ticks(14,t=>{for(const w of gs.oqW)if(!w.mSeen){w.mSeen=1;ws.push(w);const f=w.on;w.on=(q,r)=>{res.push(r);if(f)f(q,r)};if(tW<0){tW=t;m=w.m;P.st=P.ms;P.hp=P.mh;hp=P.hp;press('r')}}
  if(tW<0){put(x0,y0);P.st=P.ms}else{const q=t-tW;if(q>.05)rel('r');if(P.act==='H')act=1;
   if(q>.05){if(way==='hide'){if(!P.oqHid){const p=gs.oqPil.slice().sort((m,n)=>Math.abs(m.x-P.x)-Math.abs(n.x-P.x))[0];K.a=K.d=0;if(Math.abs(p.x-P.x)<OQ_HIDR-6){if(!K.h)press('h');else rel('h')}else{K[p.x>P.x?'d':'a']=1;if(o.dash&&!P.act&&P.dcd<=0&&!(P.dash>0)&&Math.abs(p.x-P.x)>90)D.c=.12}}else if(tHid<0)tHid=q}
    else{press(way);if(o.dash&&way!=='f'&&!P.act&&P.dcd<=0&&!(P.dash>0))D.c=.12}}
   if(ws.some(w=>!w.done&&oqOn(w)))tOut=q}
  if(P.hp<hp)loss+=(hp-P.hp)/P.mh;hp=P.hp;return st.s==='ti'||mode!=='play'});keysUp();
 return{res:res.join(''),n:ws.length,spare:r2(way==='hide'?m-tHid:m-tOut),act,loss:r2(loss),mode}};
hero('slow',2);const FX=(()=>{const l=gs.oqPil.map(p=>p.x);let bx=0,bd=0;for(let x=20;x<=WW-20;x+=2){const d=Math.min(...l.map(p=>Math.abs(p-x)));if(d>bd){bd=d;bx=x}}return bx})();
const WAYS=[['lu','w','swims up out of the lane'],['lu','s','at the very top, dives out of the lane',{y:OQ_TOP+4}],['co','d','swims sideways out of the circle'],['st','w','swims up from the body'],['ro','hide','from the place farthest from every pillar (x '+FX+'), reaches one and hides',{x:FX}],['wh','f','holds the shield up'],['sp','f','holds the shield up']];
const SP={};
for(const [kind,ds] of [['slow',[2,3]],['armor',[3]]])for(const d of ds)for(const p2 of [0,1])for(const q of WAYS){if(q[0]==='st'&&!p2)continue;const blue=q[1]==='f',r=tryA(q[0],kind,d,p2,q[1],Object.assign({dash:kind==='armor'},q[3]||{}));
 const ok=r.act===1&&r.n>0&&r.res.length===r.n&&r.loss===0&&r.mode==='play'&&[...r.res].every(c=>blue?c==='2'||c==='3':q[1]==='hide'?c==='4':c==='0');
 SP[[kind,d===3?'God':'Hard',p2+1,q[0],q[1],q[3]&&q[3].y?'top':''].join(' ').trim()]=blue?r.res:r.spare;
 rec((kind==='slow'?'the slowest hero':'a hero in full armor, with the dash')+', '+(d===3?'God':'Hard')+', phase '+(p2+1)+', '+NM[q[0]]+': begins the longest heavy swing as the warning appears, '+q[2]+', and is not hurt',ok,r)}
note('seconds to spare (blue: 3 blocked, 2 parried)',SP);
/* ---- 4. what is seen: the lash of the tail does not pull the body long ---- */
{let m=0;for(const [x,y] of [[500,G],[500,150],[60,G],[720,110]]){fresh({d:2});const b=sea(2),st=b.st;st.cd=1e9;ticks(2.5,()=>put(x,y));force(b,'wh');ticks(9,()=>{put(x,y);P.hp=P.mh;if(st.s==='at')for(let i=1;i<OQS_N;i++)m=Math.max(m,Math.hypot(OQS_SX[i]-OQS_SX[i-1],OQS_SY[i]-OQS_SY[i-1]));return st.s==='ti'})}
 rec('whip: no two neighbours of the body come further apart than 42 px while the tail lashes (12 at rest; 2.7.2: up to 40)',m<=42,{m})}
/* ---- pictures ---- */
noDraw(0);size(800,1);fresh({d:2});{const b=sea(2);b.st.cd=1e9;frames(2.4,()=>put(420,G));snap('swimming past')}
rec('no errors',!errs().length,errs());
}catch(e){rec('THE TEST THREW',false,String(e&&e.stack||e).slice(0,900))}
{const out={steps:BH.steps,data:BH.data,errors:errs()};window.__noCamp=1;const p=document.createElement('pre');p.id='__t';p.textContent='B64['+btoa(unescape(encodeURIComponent(JSON.stringify(out))))+']';document.body.appendChild(p)}
})();
