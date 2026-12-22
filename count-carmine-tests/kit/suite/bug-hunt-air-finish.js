/* A mini boss killed in mid-leap is finished, and lies, on the floor (found in the bug hunt of 2026-12-22). The first part is the hunt's small toolbox, then the test */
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
/* C1: a mini boss shot dead in the middle of his leap. The finishing move must happen on the floor under him: his remains lie on it, and the hero
   stands on a floor when the scene ends; watched and skipped. Real input: the bow, aimed with the mouse, a click looses the arrow */
const force=(m,id)=>{const mv=MV[id];m.last=id;m.mv=mv;m.s='wind';m.tm=mv.wt;m.tel=mv.tel;if(mv.pre)mv.pre(m)};   /* the leap begins, as miniAI begins it */
const bot=r=>{let b=-1e9;for(const k of r.gr)b=Math.max(b,r.y+(k.y+r.cs)/r.q);return r2(b)};
size(400,4);
for(const who of ['warlord','champion'])for(const skip of [0,1]){
 hst=0;fresh({d:0,w:[3,0]});scenes(0);const m=mini(who);gs.ev=null;P.x=m.x-200;P.f=1;m.f=-1;force(m,'leap');mouseAim(1);
 ticks(.7,()=>{P.hp=P.mh;P.st=P.ms});scenes(1);m.hp=1;m.guard=0;m.noG=1;   /* nearly dead, his guard down */
 let n=0;frames(1.4,()=>{P.hp=P.mh;mmove(m.x-cam,m.y-30-camY);if(n++%12===0)mdown(0);if(n%12===3)mup(0);return !!SCN});mup(0);mouseAim(0);
 const tag=who+(skip?', skipped':', watched')+': ';
 if(!rec(tag+'the arrow kills him in the air and the finishing move begins',!!SCN&&SCN.k==='fin'&&SCN.o===m,{scn:!!SCN,y:m.y}))continue;
 const yk=r2(SCN.c.py),fl=scFloor(m.x,Math.min(yk,m.y)-2);note(tag+'height of the kill, floor under him',[yk,fl,r2(m.y)]);
 if(skip){frames(.5);hit('Enter')}
 let hy=0,hx=0;frames(12,()=>{if(SCN&&PZ){hx=P.x+(PZ.x||0);hy=P.y+(PZ.y||0)}return !SCN});
 const r=rms[0];frames(.25);snap(tag+'after');
 rec(tag+'his remains lie on the floor under him (its lowest grain from 6 px over it to 20 px in it), not in the air',!!r&&bot(r)>=fl-6&&bot(r)<=fl+20,{remainsBottom:r&&bot(r),floor:fl});
 if(!skip)rec(tag+'the hero stands on a floor at the end of the scene',Math.abs(scFloor(hx,hy-2)-hy)<=3,{heroFeet:r2(hy),floorUnderHero:scFloor(hx,hy-2)});
 rec(tag+'one chest, the island cleared',chests.length===1&&until(()=>cleared,3)>=0,{ch:chests.length,cleared});
}
rec('no error',!errs().length,errs());

}catch(e){rec('THE TEST THREW',false,String(e&&e.stack||e).slice(0,900))}

{const out={steps:BH.steps,data:BH.data,errors:errs()};window.__noCamp=1;
if(BH.sn.length){const cw=BH.cw,cols=Math.min(BH.cols,BH.sn.length),rows=Math.ceil(BH.sn.length/cols),ch=Math.max(...BH.sn.map(q=>q.c.height))+18,s=document.createElement('canvas');s.width=cols*(cw+4);s.height=rows*(ch+4);
 const x=s.getContext('2d');x.fillStyle='#15121c';x.fillRect(0,0,s.width,s.height);x.font='12px sans-serif';BH.sn.forEach((q,i)=>{const cx=(i%cols)*(cw+4),cy=Math.floor(i/cols)*(ch+4);x.drawImage(q.c,cx,cy+16);x.fillStyle='#fff';x.fillText(q.label,cx+4,cy+12)});
 const p=document.createElement('pre');p.id='__png';p.textContent='PNG['+s.toDataURL('image/png').split(',')[1]+']';document.body.appendChild(p)}
const p=document.createElement('pre');p.id='__t';p.textContent='B64['+btoa(unescape(encodeURIComponent(JSON.stringify(out))))+']';document.body.appendChild(p)}
})();