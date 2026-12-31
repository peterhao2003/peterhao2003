/* leather armor, rules 7 of 11 (release 2.18.0): a robot clicks about 3,500 random buttons of the camp book (Inventory, Skills, Forge, Merchant, Debug and more), seeds 7101 to 7108, and after every click the rules must hold: one piece a place, perks and relics within what the jerkin and the leggings allow, the hero and the save agree, no stale numbers, health never above its maximum, no error. Leather-rules-8 is the same robot with eight other seeds (each takes over a minute, so they are two tests). */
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
const NEW=typeof LTH==='object'&&typeof ltNum==='function'&&typeof AR==='object'&&!!AR.lhelm&&typeof arPut==='function';
rec('this build has the leather armor (AR.lhelm, LTH, ltNum, arPut)',NEW,'none: the build before 2.18.0');
if(NEW){
 const PL4=['helm','chest','legs','boots'],LT4=['lhelm','lchest','llegs','lboots'],ALL8=PL4.concat(LT4),near=(a,b,e)=>Math.abs(a-b)<=(e||1e-9);
 const stored=()=>{try{return JSON.parse(localStorage.getItem('cc_save3'))}catch(e){return null}};
 /* rule c: at most one piece for each place, every worn piece owned, none twice */
 const ruleC=aw=>{aw=aw||SAVE.aw;for(let i=0;i<4;i++)if(aw.includes(PL4[i])&&aw.includes(LT4[i]))return 'both '+PL4[i]+' and '+LT4[i];if(new Set(aw).size!==aw.length)return 'twice '+aw.join();for(const k of aw)if(!SAVE.ar[k])return 'worn, not owned: '+k;return ''};
 /* rule f: perks 2 (3 with the jerkin), relics 2 (+1 plate leggings, +1 jerkin); the hero and the save agree */
 const capP=aw=>2+(aw.includes('lchest')?1:0),capR=aw=>2+(aw.includes('legs')?1:0)+(aw.includes('lchest')?1:0);
 const ruleF=()=>{const aw=SAVE.aw,b=[];if(P.pk.length>capP(aw))b.push('P.pk '+P.pk.length+'>'+capP(aw));if(P.eq.length>capR(aw))b.push('P.eq '+P.eq.length+'>'+capR(aw));
  if(SAVE.pe.length>capP(aw))b.push('SAVE.pe '+SAVE.pe.length+'>'+capP(aw));if(SAVE.eq.length>capR(aw))b.push('SAVE.eq '+SAVE.eq.length+'>'+capR(aw));
  if(P.pk.join()!==SAVE.pe.join())b.push('P.pk '+P.pk.join()+' != SAVE.pe '+SAVE.pe.join());if(P.eq.join()!==SAVE.eq.join())b.push('P.eq '+P.eq.join()+' != SAVE.eq '+SAVE.eq.join());return b.join('; ')};
 /* the same of the save as it is written in the browser's store */
 const ruleS=()=>{const s=stored();if(!s)return 'no stored save';const aw=(s.aw||[]).filter(k=>s.ar&&s.ar[k]),b=[];for(let i=0;i<4;i++)if(aw.includes(PL4[i])&&aw.includes(LT4[i]))b.push('stored both '+PL4[i]+'+'+LT4[i]);
  if((s.pe||[]).length>capP(aw))b.push('stored pe '+s.pe.length+'>'+capP(aw));if((s.eq||[]).length>capR(aw))b.push('stored eq '+s.eq.length+'>'+capR(aw));return b.join('; ')};
 const LTF=['ltn','ltc','ltj','ltd','ltg'],ltFields=()=>LTF.filter(k=>k in P);
 /* the camp on a rest island with a forge and a merchant; a click on a button of a camp page (false: no such button, or it is greyed) */
 const unfold=()=>{if(typeof cfFold==='function'){cfFold('blh');for(const q in CFT)CFO[q]=false}};
 const camp=()=>{unfold();isle(5,{kind:'rest',goal:'rest',th:'dusk',name:'Rest',forge:true});for(const o of enemies)o.dead=1;cleared=true;FG=null;return CUR};
 const clk=(tab,sel)=>{if(menuOpen)closeMenu();openMenu(tab);showMenu();const b=document.querySelector('#tab-'+tab+' '+sel);if(!b||b.disabled){closeMenu();return false}b.click();if(menuOpen)closeMenu();return true};
 /* own every piece in the list and wear those of the second */
 const wear=(own,on)=>{for(const k of own)SAVE.ar[k]=1;SAVE.aw=(on||own).slice();stats()};
 /* the forge's work by the rules, scenes off: startForge, then the taps until it has paid (false: it did not begin) */
 const forgeDo=(k,enh)=>{FG=null;if(menuOpen)closeMenu();startForge(P.w,enh?1:0,k);if(!FG)return false;const d=draw;noDraw(1);let n=0;while(FG&&!(FG.done>0)&&n++<200){hit('e');frames(.03)}const paid=!!(FG&&FG.done>0);FG=null;keysUp();draw=d;return paid};
 /* j. a robot: random clicks on the buttons of the camp's pages, leather and all pieces owned. After every click: rules c and f, the stored save, the hero's numbers */
 {const SEEDS=[7101,7102,7103,7104,7105,7106,7107,7108],PER=900;
  const rng=s=>()=>{s|=0;s=s+0x6D2B79F5|0;let t=Math.imul(s^s>>>15,1|s);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296};
  const TABS=['inv','inv','skills','run','next','race','forge','forge','shop','admin','admin'],V={},CT={};let trail=[],clicks=0,seed=0;const by={};
  const viol=(k,i)=>{CT[k]=(CT[k]||0)+1;(V[k]=V[k]||[]).length<3&&V[k].push({seed,click:clicks,trail:trail.slice(-5),i})};
  window.confirm=()=>true;window.alert=()=>{};window.prompt=()=>'';noDraw(1);
  const seen=b=>{if(b.disabled)return false;const r=b.getBoundingClientRect();return r.width>2&&r.height>2};
  const dat=b=>[...b.attributes].filter(a=>/^data-/.test(a.name)).map(a=>a.name.slice(5)+'='+a.value).join(',');
  const banned=b=>{const d=b.dataset;if(d.sv!==undefined||d.ws!==undefined||d.sgk!==undefined||d.route!==undefined||d.dgo!==undefined||d.k!==undefined)return true;
   if(d.adm!==undefined&&/^(unlock|lock|tp|sea)/.test(d.adm))return true;if(d.snp!==undefined||d.sng!==undefined||d.so!==undefined||d.sd!==undefined)return true;if(d.tab!==undefined&&(d.tab==='sound'||d.tab==='save'||R()<.6))return true;if(d.adm==='rem:all'&&R()<.8)return true;if(/^(sl-|ws-|sv-|ad-pw)/.test(b.id||''))return true;return /delete|passw|online|slot/i.test(b.textContent||'')};
  const t0=performance.now();let stop=0,R=null;
  for(const sd of SEEDS){if(stop)break;seed=sd;R=rng(sd);const pick=a=>a[Math.floor(R()*a.length)];trail=[];
   fresh({d:pick([0,1,2,3]),w:[0,pick([1,2,3,4,5,6])],race:pick(['human','human','vampire','wolfkin','goblin','sylph','fish']),save(){SAVE.perks=Object.keys(PK);for(const k of SAVE.perks)SAVE.pl[k]=1+Math.floor(R()*5);SAVE.relics=Object.keys(RL);
    for(const k of ALL8)if(R()<.8)SAVE.ar[k]=1;for(const k of ALL8)if(SAVE.ar[k]&&R()<.5)SAVE.al[k]=Math.floor(R()*4);SAVE.aw=ALL8.filter(k=>SAVE.ar[k]&&R()<.5);for(const k of PL4)if(R()<.5)SAVE.bp[k]=1;
    SAVE.mat={iron:Math.floor(R()*40),wood:Math.floor(R()*40),leather:Math.floor(R()*40)};SAVE.pe=SAVE.perks.filter(()=>R()<.3);SAVE.eq=SAVE.relics.filter(()=>R()<.3);SAVE.shs.std=2;SAVE.shs.thr=1}});
   ADM=true;unfold();isle(5,{kind:'rest',goal:'rest',th:'dusk',name:'Rest',forge:true});for(const o of enemies)o.dead=1;cleared=true;P.sp=Math.floor(R()*300);frames(.2);openMenu(pick(TABS));
   {const c=ruleC(),f=ruleF();if(c)viol('START rule c',c);if(f)viol('START rule f',f)}
   for(let i=0;i<PER;i++){if(performance.now()-t0>78000){stop=1;break}
    if(mode!=='play'){viol('left the run',mode);break}
    if(FG){hit(' ');frames(.1);if(FG&&R()<.5){hit('Enter');frames(.1)}if(FG)continue}
    if(!menuOpen||R()<.12){if(menuOpen)closeMenu();if(R()<.3)P.sp+=Math.floor(R()*40);if(R()<.1)cleared=true;openMenu(pick(TABS));if($('menu').hidden)showMenu()}
    const Bs=[...document.querySelectorAll('#menu button')].filter(b=>seen(b)&&Object.keys(b.dataset).length&&!banned(b));if(!Bs.length){closeMenu();continue}
    /* buttons that have to do with armor, perks and relics are clicked more often */
    const hot=Bs.filter(b=>{const d=b.dataset;return d.arw||d.arf||d.aru||d.p||d.r||d.buy!==undefined||(d.adm&&/:(ar|pk|rl):|^(all|max|mat|add|rem)/.test(d.adm))});
    const b=hot.length&&R()<.6?pick(hot):pick(Bs),l=dat(b);trail.push(mtab+' '+l);clicks++;const kind=l.split('=')[0]+(b.dataset.adm?':'+b.dataset.adm.split(':').slice(0,2).join(':').replace(/:(?!ar|pk|rl|bp|leather|iron|wood|all).*/,''):'');by[kind]=(by[kind]||0)+1;const e0=errs().length;
    b.click();frames(R()<.9?.034:.2);
    if(errs().length>e0){viol('an error after a click',errs().slice(-1)[0].slice(0,300));scErr='';oqErr=''}
    {const c=ruleC(),f=ruleF(),s=ruleS();if(c)viol('rule c: two pieces in one place, or worn and not owned',c);if(f)viol('rule f: more perks or relics than the caps, or the hero and the save differ',f);if(s)viol('the stored save breaks c or f',s)}
    if(P){const a=[P.mh,P.spd,P.mul,P.red,P.ms];stats();const z=[P.mh,P.spd,P.mul,P.red,P.ms];if(a.join()!==z.join())viol('the hero\'s numbers were stale (stats() not called after the click)',{was:a,now:z});
     if(!(P.hp<=P.mh+1e-9)||!(P.mh>=1)||!(P.sp>=0)||!Number.isInteger(SAVE.mat.leather)||SAVE.mat.leather<0||SAVE.mat.leather>9999)viol('impossible numbers',{hp:P.hp,mh:P.mh,sp:P.sp,leather:SAVE.mat.leather});
     const n=LT4.filter(k=>SAVE.ar[k]&&SAVE.aw.includes(k)).length,lf=ltFields();if(!n&&lf.length)viol('no leather worn, but leather fields on the hero',lf);if(n&&(P.ltn!==n||lf.length!==5))viol('leather worn, fields wrong',{n,ltn:P.ltn,lf});
     if(P.ltg>0&&!SAVE.aw.includes('lhelm'))viol('a grudge without the cap',P.ltg);
     for(const k of ALL8){const v=SAVE.al[k];if(v!==undefined&&(!(v>=0&&v<=3)||!SAVE.ar[k]))viol('a stage out of range or of a piece not owned',[k,v])}
     const m=(($('menu').textContent||'')).match(/.{0,30}(undefined|NaN|\[object).{0,30}/);if(m)viol('a bad word in a menu',m[0])}}
   if(menuOpen)closeMenu();FG=null;keysUp()}
  noDraw(0);note('clicks',clicks);note('seconds',r2((performance.now()-t0)/1000));note('seeds',SEEDS);note('clicks by kind',by);
  rec(clicks+' random clicks on the camp\'s buttons (seeds '+SEEDS.join(' ')+'): rules c and f held after every one, no error, no stale numbers',!Object.keys(V).length&&clicks>=1200/* was 2000 (helper t3); the robot stops by the clock (78 s) and makes about 3,900 clicks alone, fewer when the Mac is busy with the whole suite */,{clicks,kinds:Object.keys(V)});
  for(const k of Object.keys(V))rec(k+' ('+CT[k]+' times)',false,V[k])}

}
rec('no error',!errs().length,errs());
}catch(e){rec('THE TEST THREW',false,String(e&&e.stack||e).slice(0,900))}
{const out={steps:BH.steps,data:BH.data,errors:errs()};window.__noCamp=1;const p=document.createElement('pre');p.id='__t';p.textContent='B64['+btoa(unescape(encodeURIComponent(JSON.stringify(out))))+']';document.body.appendChild(p)}
})();
