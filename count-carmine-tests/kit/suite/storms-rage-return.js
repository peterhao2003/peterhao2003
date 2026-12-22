/* Storm's Rage (weapon 7, switched on for this test) called back out of a foe hurts what it passes on its way home. The owner, 2026-12-22: "there is also
   a bug where if you return the storm's rage when it is already stuck in a enemy it will not do damage on the way back, please fix it". Before, only an axe
   that came from the floor or out of the air did (x.rh); the one that came out of a foe hurt nobody but that foe, by the yank.
   Checked: a foe that is dragged (the others between are hit once each, the dragged one by the yank only), one too heavy to drag (a mini boss) and the
   Count; two foes in a row; a foe off the way is left alone; from the floor as before; a foe killed by the axe on its way; a mini boss killed by the
   passing axe begins its finisher without an error, the axe back in hand */
(function(){const out={steps:[],data:{}};const rec=(n,ok,info)=>out.steps.push({name:n,ok:!!ok,info:ok?undefined:info});
function finish(){out.errors=window.__errs;const p=document.createElement('pre');p.id='__t';p.textContent='B64['+btoa(unescape(encodeURIComponent(JSON.stringify(out))))+']';document.body.appendChild(p)}
try{window.__noCamp=1;window.__noFast=1;window.requestAnimationFrame=()=>0;window.__srOn=1;const DT=1/60,q0=v=>Math.round(v);
 const keys=()=>{for(const k in D)D[k]=0;for(const k in K)K[k]=0};let F=[];
 const base=()=>{localStorage.clear();readSave(1);cleanSave();SAVE.wf={1:1,2:1,3:1,4:1,5:1,6:1,7:1};SAVE.wl=[7,2];SAVE.she='';save();readRun(1);startPlay();cut=null;SCN=null;keys();fade=0};
 const hero=()=>{P.w=7;stats();P.hp=P.mh=50000;P.x=300;P.y=G;P.on=true;P.vy=0;P.f=1;P.act='';P.sk0='';P.dash=0;P.hurt=0;P.stun=0;P.srX=null;P.srW=0;P.srQ=0;P.srF=0;P.srGs=gs;P.lat=9};
 const flat=()=>{base();setupStage(5,{s:5,kind:'normal',goal:'clear',th:'meadow',name:'T',haz:'',chest:false,forge:false});cut=null;enemies=[];gs.ev=null;PL=[];hero()};
 const add=(x,o)=>{const e=mk((o&&o.t)||'zombie',x,G,{tm:99});e.hp=e.mh=99999;Object.assign(e,o||{});enemies.push(e);const q={o:e,x,fix:1};F.push(q);return q};
 const tk=()=>{for(const q of F)if(q.fix){q.o.x=q.x;q.o.vx=0;if(q.o!==B&&!q.o.mini){q.o.s='stagger';q.o.tm=1e9}else{q.o.s='idle';if(q.o===B)B.t=99;else q.o.tm=99}}P.hp=P.mh;P.hurt=0;eshots=[];zones=[];step(DT)};
 const st=()=>P.srX?P.srX.s:null,till=(f,n)=>{for(let i=0;i<(n||240);i++){if(f())return true;tk()}return f()};
 /* throws the axe into foe a (nobody else in its way yet), then puts the others into the way, calls it back and lets it come home: what each lost from the call on */
 const go=(a,others)=>{const say=[];D.q=.15;tk();if(!till(()=>st()==='stuck'))return{no:'not stuck',s:st()};for(let i=0;i<20;i++)tk();others.forEach(f=>f());const L=F.map(q=>q.o.hp),W=P.srX;let hits=0;
  D.q=.15;a.fix=a.o.mini||a.o===B?1:0;let seen={};const home=till(()=>{seen[st()]=1;return!P.srX},300);return{home,seen:Object.keys(seen).join(' '),lost:F.map((q,i)=>q0(L[i]-q.o.hp)),dead:F.map(q=>!!q.o.dead),x:F.map(q=>q0(q.o.x))}};
 const D1=out.data,one=()=>{const s=F[0].o;return 0};
 {flat();F=[];const a=add(600),r=D1.drag=go(a,[()=>add(430),()=>add(500)]);const d=r.lost&&r.lost[0];
  rec('a dragged foe, two others on the way: each of the two is hit once by the axe on its way home, as hard as the dragged one by the yank',r.home&&/pull/.test(r.seen)&&d>0&&r.lost[1]===d&&r.lost[2]===d,r);
  rec('... and the dragged one, hurt by the yank, is not hit a second time',r.lost&&r.lost[0]===d&&d<2*30*3,r)}
 {flat();F=[];const a=add(600),r=D1.off=go(a,[()=>{const q=add(450);q.o.y=G-150;q.o.on=false;const y=q.o.y;Object.defineProperty(q.o,'y',{get:()=>y,set(){},configurable:true})}]);rec('a foe far above the way home is left alone',r.home&&r.lost[0]>0&&r.lost[1]===0,r)}
 {flat();F=[];const a=add(600);D.q=.15;tk();till(()=>st()==='stuck');enemies=[];F=[];till(()=>st()==='floor');const b=add(450),h=b.o.hp;D.q=.15;till(()=>!P.srX,300);D1.floor=q0(h-b.o.hp);rec('from the floor, as before: the foe on the way is hit once',D1.floor===(D1.drag.lost||[])[1],D1)}
 {flat();F=[];const a=add(600),r=D1.kill=go(a,[()=>{const q=add(450,{t:'goblin'});q.o.hp=5}]);rec('a weak foe on the way is killed by it, and the axe comes home',r.home&&r.dead[1],r)}
 const STG={};for(const k in MINI)STG[MINI[k]]=+k;
 for(const t of ['warlord','golem']){base();setupStage(STG[t]);cut=null;gs.ev=null;PL=[];const m=enemies.find(e=>e.mini);enemies=[m];hero();m.y=G;m.vy=0;m.on=true;m.s='idle';m.tm=99;m.inv=0;m.guard=0;m.noG=1;m.gt=0;m.esh=0;m.hp=m.mh=99999;m.f=-1;F=[{o:m,x:620,fix:1}];
  const r=D1[t]=go(F[0],[()=>add(450)]);rec('stuck in a mini boss too heavy to drag (the '+t+'): the foe on the way home is hit, the boss by the yank only',r.home&&!/pull/.test(r.seen)&&r.lost[0]>0&&r.lost[1]>0,r)}
 {base();setupStage(NS,routeOpts(NS)[0]);cut=null;enemies=[];gs.ev=null;hero();B.x=620;B.y=G-34;B.base=G-34;B.hp=B.mh=99999;B.guard=0;B.f=-1;for(let i=0;i<30;i++){B.s='idle';B.t=99;step(DT)}enemies=[];F=[{o:B,x:620,fix:1}];
  const r=D1.count=go(F[0],[()=>add(450)]);rec('stuck in Count Carmine: the foe on the way home is hit, he by the yank only',r.home&&r.lost[0]>0&&r.lost[1]>0,r)}
 /* a mini boss with little health left stands in the way: the passing axe ends it and its finisher begins; the axe is in the hand again */
 {base();setupStage(STG.warlord);cut=null;gs.ev=null;PL=[];const m=enemies.find(e=>e.mini);enemies=[m];hero();m.y=G;m.on=true;m.s='idle';m.tm=99;m.inv=0;m.guard=0;m.noG=1;m.gt=0;m.esh=0;m.hp=m.mh=99999;m.x=900;F=[{o:m,x:900,fix:1}];const a=add(560);a.x=560;
  D.q=.15;tk();till(()=>st()==='stuck');F[0].x=430;m.x=430;m.hp=1;tk();window.__noCamp=0;scErr='';D.q=.15;a.fix=0;till(()=>!!SCN,200);const r=D1.fin={scene:!!SCN&&SCN.k==='fin'&&SCN.o===m,axe:P.srX,err:scErr};window.__noCamp=1;if(SCN)scEnd(true);tk();
  rec('a mini boss ended by the axe on its way home: its finisher begins, the axe is back in the hand, no error',r.scene&&r.axe===null&&r.err==='',r)}
 rec('no error',!(window.__errs&&window.__errs.length),window.__errs);
}catch(e){rec('threw',false,String(e&&e.stack||e))}finish()})();
