/* A/B regression test: runs the SAME scripted normal play on base-seeded.html and core-seeded.html and records state + canvas hashes.
   Compare the two outputs with cmp.py. Needs a page made by seed.py (window.__seed). */
(function(){const out={steps:[],data:{}};const rec=(n,ok,info)=>out.steps.push({name:n,ok:!!ok,info:ok?undefined:info});
function finish(){out.errors=window.__errs;const p=document.createElement('pre');p.id='__t';p.textContent='B64['+btoa(unescape(encodeURIComponent(JSON.stringify(out))))+']';document.body.appendChild(p)}
window.requestAnimationFrame=()=>0;window.__noFast=1;
let FTS=1000;function frames(n,fn){for(let i=0;i<n;i++){FTS+=1000/60;frame(FTS);if(fn&&fn(i)===false)return i}return n}
const ctx=cv.getContext('2d');
function hash(){const d=ctx.getImageData(0,0,cv.width,cv.height).data;let h=2166136261;for(let i=0;i<d.length;i+=1){h^=d[i];h=Math.imul(h,16777619)}return(h>>>0).toString(16)}
const thk=()=>Object.keys(TH).find(k=>TH[k]===th)||(th===TTH?'TTH':'?');
const r2=v=>typeof v==='number'?Math.round(v*100)/100:v;
function snap(){return{wv,mode,cut:cut?cut.kind:'',th:thk(),cam:r2(cam),camY:r2(camY),P:[r2(P.x),r2(P.y),r2(P.hp),r2(P.st),P.f,P.on,P.act||'',P.sk0||'',P.w,r2(P.vy)],
 E:enemies.filter(e=>!e.dead).map(e=>[e.t||e.k||'',r2(e.x),r2(e.y),r2(e.hp)]),B:B?[B.s,r2(B.x),r2(B.hp)]:null,msg:msg&&msg.l>0?msg.t:'',cleared,stones:stones.length,FG:FG?[FG.kind,r2(FG.p),FG.n]:null,CAMPA:CAMPA?r2(CAMPA.t):null}}
/* make both pages identical after anything that is allowed to differ (the arrive path, the hops' dust, the frames they took) */
function norm(seed){__seed(seed||7);T=100;DT=1/60;P.wt=0;P.ln=0;P.lt=0;fade=0;fx=[];cam=camP=clamp(P.x-W/2,0,Math.max(0,WW-W));camY=0;ST.time=0;SS.time=0;initAmb();
 FPS=60;fpsN=0;fpsT0=FTS;hudT=-1;shake=0;flash=0;for(const k in D)D[k]=0;for(const k in K)K[k]=0;svT=0;autoT=0}
function newRun(o){o=o||{};__seed(o.seed||1);window.__noCamp=1;localStorage.clear();readSave(1);cleanSave();
 const w=o.w|0,w2=o.w2;SAVE.wf={};for(const q of [w,w2])if(q)SAVE.wf[q]=1;SAVE.wl=w2===undefined||w2===w?[w]:[w,w2|0];
 SAVE.race=o.race||'human';SAVE.races=SAVE.race==='human'?[]:[SAVE.race];
 if(o.armor){const l=Object.keys(AR);SAVE.ar={};l.forEach(q=>SAVE.ar[q]=1);SAVE.aw=l.slice()}
 if(o.shield){SAVE.shs={};SAVE.shs[o.shield]=1;SAVE.she=o.shield}
 readRun(1);startPlay()}
function stage(s,def){setupStage(s,def);cut=null;stones=[];P.x=def&&def.px||200;P.y=G;P.vy=0;P.on=true;norm(s+11)}
const L=out.data.log={};
function trace(name,n,every,keys){const a=L[name]=[];for(let i=0;i<n;i++){if(keys)keys(i);frames(1);if(i%every===every-1)a.push([i,hash(),snap()])}}
/* a scripted fight: walk, attacks, heavy, guard, jump attack, dash, knife, skill, shield, lock */
function fightKeys(i){const t=i;
 if(t===0)press('d');if(t===30)rel('d');
 if(t>=30&&t<120&&t%12===0)press('e');if(t>=30&&t<120&&t%12===2)rel('e');
 if(t===125)press('r');if(t===127)rel('r');
 if(t===160)press('f');if(t===190)rel('f');
 if(t===200)press('w');if(t===206){rel('w');press('e')}if(t===208)rel('e');
 if(t===230)press('c');if(t===232)rel('c');
 if(t===245)press('a');if(t===260)rel('a');
 if(t===270)press('q');if(t===272)rel('q');
 if(t===290)press('g');if(t===292)rel('g');
 if(t===320)press('x');if(t===322)rel('x');
 if(t===340)press('v');if(t===342)rel('v');
 if(t>=350&&t<420&&t%10===0)press('e');if(t>=350&&t<420&&t%10===2)rel('e')}
try{
 /* ---- title screen ---- */
 __seed(3);toTitle();T=50;norm(3);T=50;frames(20);L.title=[[0,hash(),snap(),($('title').innerText||'').length]];
 /* ---- fights with several loadouts ---- */
 const loads=[{n:'sword',w:0},{n:'bow+spear shield armour',w:3,w2:1,shield:'std',armor:1},{n:'daggers goblin',w:4,race:'goblin'},{n:'rapier sylph shield',w:5,race:'sylph',shield:'std'},{n:'axe wolfkin armour',w:2,race:'wolfkin',armor:1}];
 for(const lo of loads){newRun(lo);stage(3);P.x=250;trace('fight '+lo.n,440,20,fightKeys)}
 /* ---- clearing an island, then the camp opening ---- */
 newRun({w:0});stage(2);enemies=[];clearStage();out.data.clearMsg=msg.t;out.data.clearStones=stones.length;out.data.sp=P.sp;out.data.boff=BOFF&&BOFF.ids;
 window.__noCamp=0;P.on=true;openMenu();const ca=L.camp=[];for(let i=0;i<80;i++){frames(1);if(i%8===7)ca.push([i,hash(),snap()])}
 out.data.campMenuShown=$('menu').hidden===false;closeMenu();window.__noCamp=1;
 /* ---- the forge: sharpen a sword, restring a bow ---- */
 for(const lo of [{n:'temper',w:0},{n:'string',w:3}]){newRun(lo);const d=Object.assign({},routeOpts(3)[0],{goal:'clear',forge:true,haz:'',kind:'normal'});stage(3,d);enemies=[];clearStage();msg.l=0;
  P.x=gs.fx-46;norm(5);startForge(P.w,true);const fg=L['forge '+lo.n]=[[-1,FG?FG.kind:'none',gs.fx]];
  for(let i=0;i<360;i++){if(i%5===0)press('w');if(i%5===1)rel('w');frames(1);if(i%24===23)fg.push([i,hash(),snap()])}}
 /* ---- arrivals: messages, where the hero stands, the saved run ---- */
 const ar=L.arrive=[];const defs=[];for(let s=1;s<=NS;s+=2)for(const d of routeOpts(s))defs.push([s,d]);
 for(const [s,d] of defs.slice(0,40)){newRun({w:0});setupStage(s,Object.assign({},d));let n=frames(900,()=>cut?undefined:false);const m0=msg.t,x=P.x,y=P.y,wsw=r2(P.wsw),on=P.on;
  const ls=localStorage.getItem(rKey(SLOT));let sv=null;try{const o=JSON.parse(ls);delete o.rt;if(o.run)o.run.t=0;sv=JSON.stringify(o)}catch(e){sv=String(ls)}
  const ms=[m0];norm(s+3);frames(330,()=>{if(msg.t&&msg.t!==ms[ms.length-1])ms.push(msg.t)});
  ar.push({s,goal:d.goal,haz:d.haz||'',ev:gs.ev?gs.ev.k:'',x,y,on,wsw,msgs:ms,save:sv,cka:CKA?Object.assign({},CKA,{t:0}):null,th:thk(),WW,PL:PL.length})}
 /* ---- the boss fight starts ---- */
 {newRun({w:0});const d=routeOpts(NS)[0];setupStage(NS,d);let n=frames(900,()=>cut?undefined:false);L.bossArrive=[msg.t,P.x,P.y,B&&B.s,thk(),cam];norm(9);trace('boss',300,20)}
 /* ---- the castle arrival and the tower (climb) island arrival ---- */
 {newRun({w:0});const d=Object.assign({},routeOpts(6)[0],{goal:'climb',tall:true});setupStage(6,d);frames(900,()=>cut?undefined:false);L.towerArrive=[msg.t,P.x,P.y,thk(),!!gs.top]}
 /* ---- Continue on a cleared island ('b' save) ---- */
 {newRun({w:0});stage(4);enemies=[];clearStage();P.x=900;saveRun(true);const r=JSON.parse(localStorage.getItem(rKey(SLOT)));toTitle();readRun(1);resumeRun();norm(4);frames(30);
  L.cont=[r.run&&r.run.st,hash(),snap(),P.x,P.y]}
 /* ---- a whole island to island trip through the real frame loop (the leave, whatever comes between, the arrival) ---- */
 {newRun({w:0});stage(1);enemies=[];clearStage();P.x=WW-70;pending=true;NEXT=routeOpts(1)[0];menuOpen=false;closeMenu();const seen={};let n=frames(1500,()=>{if(cut)seen[cut.kind]=(seen[cut.kind]||0)+1;else return false});
  const ls=JSON.parse(localStorage.getItem(rKey(SLOT)));if(ls.run)ls.run.t=0;delete ls.rt;L.trip=[n,seen,wv,thk(),P.x,P.y,msg.t,JSON.stringify(ls),CUR.name,WW];norm(2);frames(20);L.tripAfter=[hash(),snap()]}
 /* ---- lose and win screens ---- */
 {newRun({w:0});stage(3);P.hp=0;hurtP(999);frames(60);L.lose=[mode,hash()]}
 out.data.globals=Object.getOwnPropertyNames(window).sort();
}catch(e){rec('threw',false,String(e.stack||e))}
rec('done',true);finish()})();
